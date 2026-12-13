#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec4 tint;
layout(location=4) in vec4 eye;
layout(location=0) out vec4 color;
layout(location=1) out vec4 packedNormal;
layout(set=0,binding=1) uniform sampler repeatLinear;
layout(set=0,binding=2) uniform texture2DArray paint;
layout(set=0,binding=3) uniform texture2DArray micro;
layout(set=0,binding=4) uniform texture2D printSheet;
layout(set=0,binding=5) uniform texture2D noiseTex;

vec3 bump(vec3 N,vec3 dx,vec3 dy,vec2 ux,vec2 uy,vec2 delta){
    vec3 A=cross(dy,N),B=cross(N,dx);
    vec3 T=A*ux.x+B*uy.x;
    vec3 L=A*ux.y+B*uy.y;
    float scale=inversesqrt(max(1.e-16,max(dot(T,T),dot(L,L))));
    return normalize(N+scale*(delta.x*T+delta.y*L));
}

float hash(vec2 v){return fract(sin(dot(v,vec2(41.13,287.7)))*4375.473);}
float line(float d,float width){return 1.-smoothstep(width,width+.004,abs(d));}
vec3 shark(vec2 st,vec3 blue){
    float x=st.x,y=cos(st.y*6.2831853);
    vec3 ink=vec3(.032,.046,.073);
    vec3 base=mix(vec3(.976,.973,.908),blue,smoothstep(.225,.234,y+.084*sin(15.*x)));
    // Printed gill slits and a wraparound smile below the eyes.
    for(int j=0;j<3;j++){
        float g=.596-.027*float(j)+.016*y*y-.021*y+.029*y*y;
        base=mix(base,ink,line(x-g,.0038)*step(abs(y-.005),.299-.018*float(j)));
    }
    float u=clamp((x-.684)/.291,0.,1.);
    float lo=-.021-.343*sin(u*2.17),hi=-.021-.125*sin(u*2.17);
    if(x>.684 && x<.975 && y>lo && y<hi){
        base=ink;
        float stripe=abs(fract(u*8.)-.5);
        if(y<hi-.024&&y>hi-.029-(hi-lo)*stripe*1.46&&y>lo+.03)base=vec3(1.);
    }
    if(abs(x-.683)<.026&&abs(y+.012+145.*pow(abs(x-.683),2.))<.018)base=ink;
    float e=length((vec2(x,y)-vec2(.733,.407))*vec2(5.87,1.));
    if(e<.218)base=ink;
    if(e<.205)base=vec3(1.);
    if(length((vec2(x,y)-vec2(.739,.407))*vec2(5.87,1.))<.173)base=ink;
    if(length((vec2(x,y)-vec2(.749,.483))*vec2(5.87,1.))<.051)base=vec3(1.);
    if(length((vec2(x,y)-vec2(.858,.153))*vec2(6.,1.))<.042)base=ink;
    return base;
}
void main(){
    int id=int(tint.w+.5);
    vec3 n=normalize(normal);
    if(dot(n,eye.xyz-world)<0.) n=-n;
    vec3 axis=abs(n);
    vec2 tile=axis.y>.7?world.xz:vec2(axis.x>axis.z?world.z:world.x,world.y);
    vec2 coord=tile*vec2(.42,.72);
    if(id==2){
      if(axis.y>.7&&abs(world.z-round(world.z/4.)*4.)>.153)coord=tile.yx*vec2(.36,1.56);
      else coord=tile*vec2(.316,1.49);
      coord+=.715*floor(world.y*2.);
    }
    if(id==6)coord=vec2(uv.x,world.y*.585);
    if(id==3)coord=tile*vec2(.57,.68);
    int layer=id==2?1:id==3?2:id==6?3:0;
    vec2 tileSize=id==3?vec2(.164,.324):id==12?vec2(.799,.598):id==14?vec2(.88):vec2(1.29,.587);
    vec2 grid=tile/tileSize;
    float variant=hash(floor(grid));
    vec2 edge=(.5-abs(fract(grid)-.5))*tileSize;
    float d=min(edge.x,edge.y);
    vec2 grain=world.xz+vec2(.271,-.833)*world.y;
    vec3 noise=texture(sampler2D(noiseTex,repeatLinear),grain*.239).rgb;
    vec3 fine=texture(sampler2D(noiseTex,repeatLinear),grain*2.48).rgb;
    coord=1.-abs(2.*fract(coord*.5)-1.);
    vec3 scan=texture(sampler2DArray(paint,repeatLinear),vec3(coord,layer)).rgb;
    vec3 nm=texture(sampler2DArray(micro,repeatLinear),vec3(coord,layer)).rgb;
    float contact=texture(sampler2DArray(micro,repeatLinear),vec3((world.xz+vec2(7.2,12.))/vec2(21.6,24.),4.)).r;
    vec4 ink=textureGrad(sampler2D(printSheet,repeatLinear),uv,dFdx(uv)*.82,dFdy(uv)*.82);
    vec2 dx=dFdx(coord),dy=dFdy(coord);
    float pix=clamp(fwidth(d),.0002,.02);
    vec3 px=dFdx(world),py=dFdy(world);
    if(eye.w>.5 && eye.w<1.5 && (world.y<.001 || id==18 || id==12))discard;
    if(eye.w>2.5 && world.x>14.025)discard;
    if((id==11||id==20)&&ink.a<.43)discard;

    vec3 base=tint.rgb;
    float rough=.55;
    if(id==1||id==12||id==3||id==14||id==13){
      if(id==3){
        base*=mix(scan,vec3(.161,.337,.365),.54)*(.79+variant*.38);
        rough=.134+noise.b*.12;
      }else if(id==14){
        base*=.88+.18*fine.g+.15*(nm.b-.67);
        rough=.73;
      }else{
        base*=scan*(.93+variant*.135);
        rough=.43+.187*nm.b;
      }
      float joint=smoothstep(.003-pix*.3,.003+pix*.3,d);
      float bevel=smoothstep(.0,.009,d);
      if(id==13){joint=1.;bevel=1.;}
      base=mix(base*(id==3?1.36:.758),base,joint);
      vec2 indent=sign(fract(grid)-.5)*(1.-smoothstep(vec2(.001),vec2(.009),edge));
      vec2 gradient=(nm.rg-.502)*(id==3?.22:.39)+.234*indent;
      if(id==12){
        float wet=smoothstep(.442,.566,.47*noise.r+.29*noise.g+.24*noise.b+.087*(fine.b-.5));
        base*=1.-.18*wet;
        rough=mix(rough,.078+.035*fine.r,wet*bevel);
        gradient*=1.-.89*wet*bevel;
      }
      if(id==3)gradient+=vec2(variant-.5,noise.b-.5)*.104;
      n=bump(n,px,py,dx,dy,gradient);
    }else if(id==2||id==6){
      base*=scan*vec3(1.009,1.158,1.148);
      n=bump(n,px,py,dx,dy,(nm.rg-.502)*.39);
      rough=.36+noise.g*.27;
    }else if(id==4){
      rough=.099+fine.r*.05;
    }else if(id==5){
      float veins=.046*sin(uv.y*274.+abs(uv.x-.5)*61.);
      base*=.81+uv.y*.25+veins+noise.r*.219;
      base+=vec3(.168,.12,.037)*line(uv.x-.5,.009);
      rough=.37;
    }else if(id==7||id==8||id==9||id==19){
      rough=.096+.056*fine.b;
      if(id==8){
        int panel=int(floor(uv.x*6.));
        if(panel==1||panel==4)base=vec3(1.,.995,.936);
        if(panel==2)base=vec3(.045,.362,.876);
        if(panel==3)base=vec3(1.,.673,.013);
        if(panel==5)base=vec3(.913,.087,.048);
        base*=.93+.07*smoothstep(0.,.025,abs(fract(uv.x*6.+.5)-.5));
      }
      if(id==9&&fract(uv.x*5.)<.465)base=vec3(1.,.92,.793);
      if(id==19)base=shark(uv,base);
    }else if(id==11||id==20){
      base=ink.rgb;
    }else if(id==15){
      if(abs(uv.y-.164)<.031||abs(uv.y-.105)<.01)base=vec3(.08,.25,.41);
      base*=.91+.16*fine.b;
      rough=.86;
    }
    if((id==12||id==14)&&world.y<.1&&n.y>.8)base*=mix(.34,1.,contact);
    color=vec4(clamp(base,0.,1.),rough);
    packedNormal=vec4(.5+.5*n,float(id)/255.);
}
