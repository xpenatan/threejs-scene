struct Vertex{
  @location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @location(3) tint:vec4f
}
struct Surface{
  @builtin(position) pos:vec4f, @location(0) p:vec3f, @location(1) n:vec3f,
  @location(2) uv:vec2f, @location(3) tint:vec4f, @location(4) eye:vec4f
}
@group(0) @binding(6) var<storage,read> models:array<mat4x4f>;
// Locate the air/water crossing along the horizontal eye-to-vertex
// segment with Snell's law. Solve for the fraction in air, then project
// the virtual image. Material coordinates and shadow casters stay physical.
fn throughWater(p:vec3f)->vec3f{
  let h=f.eye.y;
  let v=p.xz-f.eye.xz;
  let a=1.77778*h*h;
  let b=.77778*dot(v,v);
  var u=h/(h-.75*p.y);
  for(var j=0;j<4;j++){
    let q=inverseSqrt(a+b*u*u);
    u-=(u*(1.-p.y*q)-1.)/(1.-p.y*a*q*q*q);
  }
  let y=p.y*h*inverseSqrt(a+b*u*u);
  let crossing=f.eye.xz+v*u;
  let ripple=sin(crossing*13.7+crossing.yx*7.+f.eye.w*3.3)+.52*sin(crossing.yx*25.-f.eye.w*5.1);
  let shifted=p.xz+ripple*min(.014,-p.y*.041);
  return vec3f(shifted.x,y,shifted.y);
}
@vertex fn vertex(v:Vertex)->Surface{
  let slot=u32(v.tint.w)/32u;
  let model=models[slot];
  let p=(model*vec4f(v.p,1.)).xyz;
  let n=(model*vec4f(v.n,0.)).xyz;
  let id=v.tint.w-f32(slot)*32.;
  var projected=p;
  if(p.y<0. && f.eye.y>0. && (slot>0u || id==4. || id==14.)){
    projected=throughWater(p);
  }
  return Surface(f.vp*vec4f(projected,1.),p,n,v.uv,vec4f(v.tint.xyz,id),vec4f(f.eye.xyz,f.settings.x));
}
@vertex fn caster(v:Vertex)->@builtin(position) vec4f{
  let p=(models[u32(v.tint.w)/32u]*vec4f(v.p,1.)).xyz;
  return f.light*vec4f(p,1.);
}
@fragment fn shadow(){}
