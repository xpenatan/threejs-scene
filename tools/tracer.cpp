// Diffuse path tracer for the static station, including cutout foliage.
// All streams are little-endian float32 except the final 512^2 opacity atlas.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <thread>
#include <vector>

using namespace std;
constexpr float PI=3.14159265f;
constexpr int BOUNCES=5;
struct V {
    float x=0,y=0,z=0;
    float operator[](int a)const{return a==0?x:a==1?y:z;}
    V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
    V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
    V operator*(float a)const{return{x*a,y*a,z*a};}
    V operator*(V b)const{return{x*b.x,y*b.y,z*b.z};}
    float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
    V cross(V b)const{return{y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
    V unit()const{return *this*(1.f/sqrtf(max(1e-20f,dot(*this))));}
};
struct Rng {
    uint32_t x;
    float next(){
        x^=x<<13;x^=x>>17;x^=x<<5;
        return (x>>8)*(1.f/16777216.f);
    }
};
struct Ray {
    V o,d,inv;
    Ray(V a,V b):o(a),d(b),inv{1/(b.x+1e-25f),1/(b.y+1e-25f),1/(b.z+1e-25f)}{}
};
struct Box {
    V lo={1e20f,1e20f,1e20f},hi={-1e20f,-1e20f,-1e20f};
    void add(V p){
        lo={min(lo.x,p.x),min(lo.y,p.y),min(lo.z,p.z)};
        hi={max(hi.x,p.x),max(hi.y,p.y),max(hi.z,p.z)};
    }
    bool hit(const Ray& r,float limit)const{
        V a=(lo-r.o)*r.inv,b=(hi-r.o)*r.inv;
        float t=max(max(min(a.x,b.x),min(a.y,b.y)),max(0.f,min(a.z,b.z)));
        float s=min(min(max(a.x,b.x),max(a.y,b.y)),min(limit,max(a.z,b.z)));
        return t<=s;
    }
};
struct Triangle {
    V a,b,c,n,color,center;
    float u[3],v[3];
    int mat;
};
struct Node {Box bounds;int start,count,right,axis;};
struct Hit {float t=1e6f;int id=-1;};
vector<Triangle> mesh;
vector<Node> tree;
unsigned char alpha[512*512];
int build(int l,int r){
    int k=int(tree.size());
    tree.emplace_back();
    Box box,centers;
    for(int i=l;i<r;i++){
        const Triangle& t=mesh[i];
        box.add(t.a);box.add(t.a+t.b);box.add(t.a+t.c);
        centers.add(t.center);
    }
    tree[k]={box,l,r-l,0,0};
    if(r-l<=6)return k;
    V extent=centers.hi-centers.lo;
    int ax=extent.x>extent.y?0:1;
    if(extent.z>extent[ax])ax=2;
    const float split=(centers.hi[ax]+centers.lo[ax])*.5f;
    int mid=int(partition(mesh.begin()+l,mesh.begin()+r,[&](const Triangle& t){
        return t.center[ax]<split;
    })-mesh.begin());
    if(mid<=l+(r-l)/16||mid>=r-(r-l)/16)mid=(l+r)/2;
    build(l,mid);
    int right=build(mid,r);
    tree[k]={box,l,0,right,ax};
    return k;
}
template<bool any>
Hit trace(const Ray& ray,Rng& rng){
    Hit h;
    int stack[96]={0},sp=1;
    while(sp){
        int index=stack[--sp];
        const Node& node=tree[index];
        if(!node.bounds.hit(ray,h.t))continue;
        if(!node.count){
            bool rev=ray.d[node.axis]<0;
            stack[sp++]=rev?index+1:node.right;
            stack[sp++]=rev?node.right:index+1;
            continue;
        }
        for(int j=node.start;j<node.start+node.count;j++){
            const Triangle& t=mesh[j];
            V p=ray.d.cross(t.c);
            float det=t.b.dot(p);
            if(fabsf(det)<1e-9f)continue;
            V s=ray.o-t.a;
            float u=s.dot(p)/det;
            if(u<0||u>1)continue;
            V q=s.cross(t.b);
            float v=ray.d.dot(q)/det;
            if(v<0||u+v>1)continue;
            float dist=t.c.dot(q)/det;
            if(dist<.002f||dist>=h.t)continue;
            if(t.mat==12&&rng.next()<.66f)continue;
            if(t.mat>=6&&t.mat<=9){
                auto texel=[&](const float* uv){
                    return clamp(int((uv[0]*(1-u-v)+uv[1]*u+uv[2]*v)*256),0,255);
                };
                int x=texel(t.u)+256*((t.mat-6)%2),y=texel(t.v)+256*((t.mat-6)/2);
                if(alpha[512*y+x]<104)continue;
            }
            h={dist,j};
            if(any)return h;
        }
    }
    return h;
}
V hemisphere(V n,float u,float v){
    V x=(fabsf(n.x)<.8f?V{1,0,0}:V{0,0,1}).cross(n).unit();
    V y=n.cross(x);
    float t=2*PI*v;
    return n*sqrtf(1-u)+(x*cosf(t)+y*sinf(t))*sqrtf(u);
}
V sun;
V radiance(V p,V d,Rng& rng){
    V result{},weight={1,1,1};
    // Sun is evaluated at secondary surfaces only. The browser supplies
    // direct visibility and the primary cosine at the receiving surface.
    for(int b=0;b<=BOUNCES;b++){
        auto hit=trace<false>(Ray(p,d),rng);
        if(hit.id<0){
            V sky=V{.60f,.74f,.95f}*(.64f+.36f*max(d.y,0.f));
            return result+weight*sky;
        }
        if(b==BOUNCES)break;
        const Triangle& t=mesh[hit.id];
        V n=t.n.dot(d)>0?t.n*(-1):t.n;
        p=p+d*hit.t+n*.003f;
        weight=weight*t.color;
        float cosine=n.dot(sun);
        if(cosine>0&&trace<true>(Ray(p,sun),rng).id<0)
            result=result+weight*V{4.5f,3.28f,1.86f}*cosine;
        const float azimuth=rng.next();
        const float radius2=rng.next();
        d=hemisphere(n,radius2,azimuth);
    }
    return result;
}
struct Job {V p,n;size_t offset;bool volume;};
vector<Job> jobs;
vector<float> output;
int main(int argc,char** argv){
    if(argc!=4)return 1;
    ifstream in(argv[1],ios::binary);
    auto scalar=[&](){float f=0;in.read((char*)&f,4);return f;};
    auto vec=[&](){return V{scalar(),scalar(),scalar()};};
    const int spp=atoi(argv[3]);
    uint32_t seed=uint32_t(scalar());
    sun=vec().unit();
    size_t offset=0;
    int maps=int(scalar());
    for(int m=0;m<maps;m++){
        int w=int(scalar()),h=int(scalar());
        V o=vec(),u=vec(),v=vec(),n=vec();
        for(int y=0;y<h;y++)for(int x=0;x<w;x++){
            V p=o+u*((x+.5f)/w)+v*((y+.5f)/h);
            jobs.push_back({p,n,offset,false});offset+=4;
        }
    }
    V dims=vec(),lo=vec(),hi=vec();
    for(int z=0;z<dims.z;z++)for(int y=0;y<dims.y;y++)for(int x=0;x<dims.x;x++){
        V uvw={x/(dims.x-1),y/(dims.y-1),z/(dims.z-1)};
        jobs.push_back({lo+(hi-lo)*uvw,{},offset,true});offset+=8;
    }
    output.resize(offset);
    mesh.resize(int(scalar()));
    for(auto& t:mesh){
        V pos[3];
        for(int i=0;i<3;i++){
            pos[i]=vec();t.u[i]=scalar();t.v[i]=scalar();
        }
        t.a=pos[0];t.b=pos[1]-t.a;t.c=pos[2]-t.a;
        t.color=vec();t.mat=int(scalar());
        t.n=t.b.cross(t.c).unit();
        t.center=t.a+(t.b+t.c)*(1.f/3);
    }
    in.read((char*)alpha,sizeof alpha);
    if(!in||mesh.empty()||spp<1)return 2;
    build(0,int(mesh.size()));
    fprintf(stderr,"%zu triangles, %zu BVH nodes, %zu receivers x %d samples, %d bounces\n",
        mesh.size(),tree.size(),jobs.size(),spp,BOUNCES);
    atomic<size_t> counter{0};
    auto task=[&](){
        while(true){
            size_t j=counter++;
            if(j>=jobs.size())return;
            if(j%4000==0)fprintf(stderr,"%zu / %zu\n",j,jobs.size());
            const auto& job=jobs[j];
            Rng rng{uint32_t(seed+(j+1)*2654435769u)|1u};
            V sum{},moment{};
            float rot=rng.next();
            for(int k=0;k<spp;k++){
                float u=(k+rng.next())/spp,v=fmodf(k*.618033989f+rot,1.f);
                float r=sqrtf(4*u*(1-u));
                V dir=job.volume?V{r*cosf(2*PI*v),2*u-1,r*sinf(2*PI*v)}:hemisphere(job.n,u,v);
                V L=radiance(job.p,dir,rng);
                sum=sum+L;
                moment=moment+dir*L.dot({.2126f,.7152f,.0722f});
            }
            auto write=[&](size_t off,V value){
                for(int i=0;i<3;i++)output[off+i]=value[i]/spp;
                output[off+3]=1;
            };
            write(job.offset,sum);
            if(job.volume)write(job.offset+4,moment);
        }
    };
    vector<thread> pool;
    for(unsigned i=0;i<max(1u,thread::hardware_concurrency());i++)pool.emplace_back(task);
    for(auto& t:pool)t.join();
    ofstream file(argv[2],ios::binary);
    file.write((const char*)output.data(),output.size()*sizeof(float));
    return file?0:3;
}
