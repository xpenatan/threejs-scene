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
