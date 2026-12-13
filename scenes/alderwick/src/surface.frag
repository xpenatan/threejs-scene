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
void main(){
    int id=int(tint.w+.5);
    bool plant=id>=6&&id<=9;
    vec3 N=normalize(normal);
    if(dot(N,eye.xyz-world)<0.) N=-N;
    vec2 coord=uv;
    int layer=id;
    if(id==14)layer=0;
    if(id==5)coord=world.xz*1.31;
    if(id>9&&id!=14)layer=1;
    if(id==17)layer=10;
    if(id==15)coord*=.23;
    vec2 weather=vec2(world.x+.48*world.z,world.z-world.y*1.19+.14*world.x);
    vec3 patchiness=texture(sampler2D(noiseTex,repeatLinear),weather*.056).rgb;
    vec3 fine=texture(sampler2D(noiseTex,repeatLinear),weather*.39).rgb;
    vec4 scan=texture(sampler2DArray(paint,repeatLinear),vec3(coord,layer));
    vec3 nm=texture(sampler2DArray(micro,repeatLinear),vec3(coord,id==17?6:min(5,layer))).rgb;
    vec4 lettering=textureGrad(sampler2D(printSheet,repeatLinear),uv,dFdx(uv)*.68,dFdy(uv)*.68);
    vec2 dx=dFdx(coord),dy=dFdy(coord);
    vec3 px=dFdx(world),py=dFdy(world);
    if(eye.w>.5&&world.y<.012)discard;
    if(plant&&scan.a<(id==6?.394:.483))discard;
    if(id==10&&lettering.a<.5)discard;
    if(id==5&&uv.x>.21+.46*fine.b+.49*nm.b+.09*fine.g)discard;

    vec3 base=tint.rgb*scan.rgb;
    float rough=.78;
    float strength=.59;
    float stain=patchiness.r*.62+fine.b*.38;
    if(id==0){
        // Keep some of the dark, porous mortar exposed above the water.
        float level=patchiness.g*.59+fine.r*.21+patchiness.b*.20;
        float wet=smoothstep(.34,.53,level);
        float pool=smoothstep(.545,.569,level-.147*(nm.b-.53)+.039*(fine.b-.5));
        pool*=smoothstep(.18,.42,nm.b);
        base*=mix(1.06,.66,wet)*mix(.64,1.22,stain);
        rough=mix(.77,.39,wet);
        rough=mix(rough,.038,pool);
        strength=mix(1.13,.078,pool);
        base=mix(base,vec3(.133,.172,.131),smoothstep(.61,.84,patchiness.r)*(1.-nm.b));
    } else if(id==1||id==13){
        float flake=smoothstep(.192,.377,scan.r-scan.b+.19*(fine.g-.5));
        float rust=max(flake,1.-smoothstep(.17,.42,nm.b+.16*patchiness.b));
        vec3 alloy=tint.rgb*(.105+nm.b*1.18);
        float chip=smoothstep(.43,.63,abs(nm.r-.5)+abs(nm.g-.5)+fine.g*.28);
        alloy=mix(alloy,vec3(.72,.635,.52),chip);
        base=mix(alloy,scan.rgb*vec3(.82,.61,.43),rust);
        base*=.49+.85*stain;
        vec2 projection=vec2(world.x+world.z,-world.y);
        vec3 run=textureLod(sampler2D(noiseTex,repeatLinear),projection*vec2(3.1,.117),1.1).rgb;
        float seam=exp(-4.1*abs(world.y-.99))+.75*exp(-3.7*abs(world.y-2.5));
        base*=1.-.54*seam*smoothstep(.33,.75,run.r);
        base=mix(base,vec3(.16,.15,.09),.56*smoothstep(.61,.86,patchiness.b+fine.g*.118));
        rough=clamp((id==13?.31:.49)+.36*rust+.15*stain,.1,.98);
        strength=id==13?.22:.51;
    } else if(plant){
        base*=vec3(.981,.954,1.02)*mix(.59,1.21,patchiness.g);
        if(id==8||id==9)base*=mix(1.02,.57,smoothstep(.41,.96,uv.y));
        if(id==7)base*=vec3(.9,.94,1.04);
        if(id==6){
            // Reduce dark fringes where mip texels include transparent space.
            base/=mix(.48,1.,scan.a);
            base*=vec3(.84,.94,1.11);
            vec3 leaf=normal.y<0.?-normal:normal;
            N=normalize(leaf*.68+vec3(.0,.42,.0)+.51*(fine-.5));
        }else{
            N=normalize(N*.48+vec3(.0,.66,.0)+.32*(fine-.5));
        }
        strength=0.;
    } else if(id==10){
        base=lettering.rgb*(.76+.37*stain)*(.83+.24*nm.b);
        rough=.47;
        strength=.10;
    } else if(id==11||id==12){
        vec2 runoff=vec2(world.x+world.z,-world.y)*vec2(3.3,.21);
        float film=textureLod(sampler2D(noiseTex,repeatLinear),runoff,1.8).r;
        float dust=smoothstep(.39,.71,.36*stain+.32*nm.b+.32*film);
        base=tint.rgb*(.62+.54*nm.b)*(.78+.31*stain);
        base=mix(base,vec3(.52,.46,.36),dust*.16);
        strength=id==11?.025+.075*dust:.043;
        rough=.085+.29*dust;
    } else if(id==17){
        base*=.83+.5*stain;
        float lichen=smoothstep(.60,.79,.32*fine.b+.68*patchiness.g-.12*max(0.,world.y-1.));
        base=mix(base,base*vec3(.62,.92,.41),lichen);
        strength=.98;
        rough=.89;
    } else if(id>=15){
        base=tint.rgb*(.6+.5*nm.b);
        strength=.21;
        if(id==15&&fract(uv.y*25.)<.32&&abs(uv.x-.5)<.387)base*=.51;
    } else {
        base*=.69+.51*stain;
        if(id==3)base*=1.43;
    }
    N=bump(N,px,py,dx,dy,(nm.xy*2.-1.)*strength);
    color=vec4(clamp(base,0.,1.),rough);
    packedNormal=vec4(N*.5+.5,float(id)/255.);
}
