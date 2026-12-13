struct Vertex{
  @location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @location(3) tint:vec4f
}
struct Surface{
  @builtin(position) pos:vec4f, @location(0) p:vec3f, @location(1) n:vec3f,
  @location(2) uv:vec2f, @location(3) tint:vec4f, @location(4) eye:vec4f
}
@group(0) @binding(6) var<storage,read> models:array<mat4x4f>;
@vertex fn vertex(v:Vertex)->Surface{
  let slot=u32(v.tint.w)/32u;
  let model=models[slot];
  let p=(model*vec4f(v.p,1.)).xyz;
  let n=(model*vec4f(v.n,0.)).xyz;
  return Surface(f.vp*vec4f(p,1.),p,n,v.uv,vec4f(v.tint.xyz,v.tint.w-f32(slot)*32.),vec4f(f.eye.xyz,f.settings.x));
}
@vertex fn caster(v:Vertex)->@builtin(position) vec4f{
  let p=(models[u32(v.tint.w)/32u]*vec4f(v.p,1.)).xyz;
  return f.light*vec4f(p,1.);
}
@fragment fn shadow(){}
