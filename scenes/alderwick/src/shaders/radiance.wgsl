@group(0) @binding(1) var linearClamp:sampler;
@group(0) @binding(2) var depth:texture_depth_2d;
@group(0) @binding(3) var sunMap:texture_depth_2d;
@group(0) @binding(4) var compare:sampler_comparison;
@group(0) @binding(5) var skyLight:texture_3d<f32>;
@group(0) @binding(6) var moment:texture_3d<f32>;
@group(0) @binding(7) var atlas:texture_2d<f32>;
@group(0) @binding(8) var pigment:texture_2d<f32>;
@group(0) @binding(9) var normals:texture_2d<f32>;
@group(0) @binding(10) var mirror:texture_2d<f32>;
@group(0) @binding(11) var haze:texture_2d<f32>;
@group(0) @binding(12) var panorama:texture_2d_array<f32>;
const honey=vec3f(1.,.726,.387);
// Two six-face radiance captures with box projection at the shed walls.
fn stationReflection(p:vec3f,r:vec3f)->vec3f{
  let edge=select(vec3f(-11.95,-.15,-37.),vec3f(11.95,11.8,23.4),r>=vec3f(0.));
  let dist=(edge-p)/(r+vec3f(.000001));
  let q=p+r*max(.1,min(dist.x,min(dist.y,dist.z)));
  var c=vec3f(0.);
  for(var k=0;k<2;k++){
    let dir=q-vec3f(-1.8,1.63,select(7.65,-15.,k==1));
    let a=abs(dir);
    var layer=0;
    var st=vec2f(0.);
    if(a.x>=a.y && a.x>=a.z){
      layer=select(1,0,dir.x>0.);
      st=vec2f(dir.z*sign(dir.x),dir.y)/a.x;
    }else if(a.y>=a.z){
      layer=select(3,2,dir.y>0.);
      st=vec2f(dir.x,dir.z*sign(dir.y))/a.y;
    }else{
      layer=select(5,4,dir.z>0.);
      st=vec2f(-dir.x*sign(dir.z),dir.y)/a.z;
    }
    let uv=st*vec2f(.5,-.5)+.5;
    let tap=textureSampleLevel(panorama,linearClamp,uv,layer+k*6,0.).rgb;
    let far=smoothstep(-9.,1.,p.z);
    c+=tap*select(far,1.-far,k==1);
  }
  return c;
}
fn volumeUV(p:vec3f)->vec3f{
  let u=(p-vec3f(-12.,-.6,-39.))/vec3f(24.,14.,63.);
  return (u*vec3f(16.,8.,40.)+.5)/vec3f(17.,9.,41.);
}
fn gi(p:vec3f,n:vec3f,id:i32)->vec3f{
  let tc=volumeUV(p+.37*n);
  let L0=textureSampleLevel(skyLight,linearClamp,tc,0.).rgb;
  let L1=textureSampleLevel(moment,linearClamp,tc,0.).rgb;
  let L=L0*clamp(1.+2.*dot(n,L1)/max(.03,luminance(L0)),.32,2.5);
  var origin=vec2f(0.);var dims=vec2f(96.,256.);
  var uv=(p.xz+vec2f(12.,39.))/vec2f(24.,63.);
  if(id==0){
    // Horizontal chart
  }else if(id==2 && abs(p.x)>11.7 && p.z> -35.1){
    uv=(p.zy+vec2f(39.,1.))/vec2f(63.,10.);
    dims=vec2f(128.,20.);origin=vec2f(96.,select(20.,0.,p.x<0.));
  }else if(id==2 && p.z>23.2){
    uv=(p.xy+vec2f(12.,0.))/vec2f(24.,13.);
    dims=vec2f(64.,36.);origin=vec2f(96.,40.);
  }else{return L;}
  let chart=(origin+clamp(uv*dims,vec2f(.5),dims-.5))/256.;
  return mix(L,textureSampleLevel(atlas,linearClamp,chart,0.).rgb,.87);
}
fn lightCoord(p:vec3f)->vec3f{
  let s=f.light*vec4f(p,1.);
  return vec3f(clipUV(s),s.z/s.w);
}
fn lit(uvw:vec3f)->f32{
  if(any(abs(uvw.xy-.5)>vec2f(.5))){return 1.;}
  return textureSampleCompareLevel(sunMap,compare,uvw.xy,uvw.z);
}
fn filteredSun(p:vec3f,n:vec3f,rnd:f32)->f32{
  let sc=lightCoord(p+n*sign(dot(n,f.sun.xyz))*.018+f.sun.xyz*.026);
  var value=0.;
  let radius=1.78/f32(textureDimensions(sunMap).x);
  for(var i=0;i<6;i++){
    let phi=2.4*f32(i)+rnd*6.28;
    let offset=vec2f(cos(phi),sin(phi))*sqrt((f32(i)+.5)/6.)*radius;
    value+=lit(sc+vec3f(offset,0.));
  }
  return value/6.;
}
fn sky(dir:vec3f)->vec3f{
  let a=max(dot(dir,f.sun.xyz),0.);
  let daylight=mix(vec3f(1.71,1.97,2.03),vec3f(.21,.539,.95),smoothstep(-.09,.78,dir.y));
  return daylight+honey*(1.75*pow(a,8.)+8.*pow(a,140.)+28.*smoothstep(.9997,.99999,a));
}
fn zAt(uv:vec2f)->f32{
  let dim=vec2i(textureDimensions(depth));
  return textureLoad(depth,clamp(vec2i(uv*vec2f(dim)),vec2i(0),dim-1),0);
}
@fragment fn shafts(v:Pixel)->@location(0) vec4f{
  let vector=unproject(v.uv,zAt(v.uv))-f.eye.xyz;
  let dir=normalize(vector);
  let d=min(55.,length(vector));
  let rand=fract(hash(v.position.xy)+f.sun.w*.618);
  let count=48.;
  let step=d/count;
  let start=lightCoord(f.eye.xyz);
  let delta=lightCoord(f.eye.xyz+dir*step)-start;
  let align=max(dot(dir,f.sun.xyz),0.);
  var shaft=0.;
  var ambient=vec3f(0.);
  for(var i=0;i<i32(count);i++){
    let t=f32(i)+rand;
    let sc=start+delta*t;
    let dist=t*step;
    let p=f.eye.xyz+dir*dist;
    let falloff=exp(-dist*.052-max(p.y-3.,0.)*.079)*smoothstep(1.,5.8,dist);
    shaft+=lit(sc)*falloff;
    if(i%4==0){
      ambient+=textureSampleLevel(skyLight,linearClamp,volumeUV(p),0.).rgb*falloff*4.;
    }
  }
  let scatter=shaft*honey*(.008+.075*pow(align,5.))+.005*ambient;
  return vec4f(scatter*step,d);
}
fn occlusion(uv:vec2f,p:vec3f,n:vec3f,rnd:f32,d:f32)->f32{
  let dims=f.size.xy;
  let px=clamp(.63*dims.y/max(d,.7),3.,123.);
  var obscured=0.;
  for(var i=0;i<12;i++){
    let angle=f32(i)*2.4+rnd*6.28;
    let q=uv+vec2f(cos(angle),sin(angle))*px*(.04+pow((f32(i)+.2)/12.,2.))/dims;
    let delta=unproject(q,zAt(q))-p;
    let len=length(delta);
    obscured+=max(0.,(dot(n,delta)-.012)/max(.001,len)-.068)*(1.-smoothstep(.13,.83,len));
  }
  return pow(clamp(1.-obscured*.157,.18,1.),1.45);
}
fn blurredFog(uv:vec2f,d:f32)->vec3f{
  let size=vec2f(textureDimensions(haze));
  let coord=uv*size-.5;
  var accum=vec4f(0.);
  for(var j=0;j<2;j++){for(var i=0;i<2;i++){
    let xy=floor(coord)+vec2f(f32(i),f32(j));
    let w=1.-abs(xy-coord);
    let sample=textureLoad(haze,clamp(vec2i(xy),vec2i(0),vec2i(size)-1),0);
    let weight=max(.001,w.x*w.y)/(.05+abs(sample.a-min(55.,d)));
    accum+=vec4f(sample.rgb,1.)*weight;
  }}
  return accum.xyz/accum.w;
}
@fragment fn shade(v:Pixel)->@location(0) vec4f{
  let screen=vec2i(v.position.xy);
  let z=textureLoad(depth,screen,0);
  let p=unproject(v.uv,z);
  let d=distance(p,f.eye.xyz);
  let view=normalize(f.eye.xyz-p);
  let reflecting=f.settings.x>.5;
  let angle=max(0.,dot(-view,f.sun.xyz));
  var color=sky(-view);
  let rnd=hash(v.position.xy+f.sun.w*.37);
  if(z<.999999){
    let tex=textureLoad(pigment,screen,0);
    let data=textureLoad(normals,screen,0);
    let id=i32(round(data.w*255.));
    let foliage=(id>=6 && id<=9)||id==16;
    let gloss=tex.a;
    let albedo=pow(tex.rgb,vec3f(2.2));
    let n=normalize(data.rgb*2.-1.);
    let s=f.sun.xyz;
    let ndl=dot(n,s);
    var light=filteredSun(p,n,rnd);
    var ao=1.;
    if(!reflecting && d<38.){
      ao=occlusion(v.uv,p,n,rnd,d);
    }
    let indirect=gi(p,n,id);
    let diffuse=max(0.,ndl);
    let transmission=select(0.,.43*max(0.,-ndl)+.15*pow(angle,3.)+.08,foliage);
    let direct=honey*4.92*light;
    let bounce=vec3f(.056,.063,.072)+indirect*1.55;
    color=albedo*((diffuse+transmission)*direct*mix(ao,1.,.68)+ao*bounce);
    // GGX normal distribution and approximate Smith visibility.
    let h=normalize(s+view);
    let nv=clamp(dot(n,view),.001,1.);
    let nh=max(dot(n,h),0.);
    let a2=max(.00065,pow(gloss,4.));
    let denom=nh*nh*(a2-1.)+1.;
    let D=a2/(3.14159*denom*denom);
    let k=pow(gloss+1.,2.)/8.;
    let visibility=.25/(mix(nv,1.,k)*mix(diffuse,1.,k));
    let f0=select(.035,.19,id==13);
    let F=f0+(1.-f0)*pow(1.-max(dot(view,h),0.),5.);
    let specular=select(6.,.061,foliage);
    color+=direct*diffuse*min(specular,D*F*visibility);
    let reflected=reflect(-view,n);
    if((id==11 || id==13) && f.settings.x<1.5){
      let image=stationReflection(p,reflected);
      let reflectivity=select(.046,.137,id==11)+.34*pow(1.-nv,3.);
      color=color*select(.94,.41,id==11)+image*reflectivity*(1.-gloss)*ao;
    }
    if(id==12){
      color=sky(-view)*(.12+.45*tex.rgb)*(.52+.43*tex.g);
    }
    if(id==0 && !reflecting){
      let fresnel=.047+.953*pow(1.-nv,4.);
      let water=1.-smoothstep(.07,.45,gloss);
      let q=clamp(v.uv+vec2f(n.x,n.z)*(.137*water+.023),vec2f(.002),vec2f(.998));
      let reflection=textureSampleLevel(mirror,linearClamp,q,0.).rgb;
      color=mix(color,reflection,clamp((.22+.82*fresnel)*water+.092*fresnel,0.,.91));
    }
  }
  let transmittance=exp(-min(95.,d)*.012);
  if(reflecting){
    color=mix(vec3f(.18,.19,.21),color,transmittance);
  }else{
    color=color*transmittance+blurredFog(v.uv,d)+vec3f(.063,.077,.092)*(1.-transmittance);
  }
  return vec4f(color,min(d,200.));
}
