struct Vertex{
  @location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @location(3) tint:vec4f
}
struct Surface{
  @builtin(position) pos:vec4f, @location(0) p:vec3f, @location(1) n:vec3f,
  @location(2) uv:vec2f, @location(3) tint:vec4f, @location(4) eye:vec4f
}
@vertex fn vertex(v:Vertex)->Surface{
  var p=v.p;
  if(v.tint.w>=6. && v.tint.w<=9.){
    let tip=select(1.-v.uv.y,v.uv.y,v.tint.w==7.);
    let a=sin(f.eye.w*1.14+v.p.x*1.2+v.p.z*.62);
    p.x+=.038*tip*(a+.27*sin(f.eye.w*2.+v.p.y));
    p.z+=.015*tip*a;
  }
  return Surface(f.vp*vec4f(p,1.),p,v.n,v.uv,v.tint,vec4f(f.eye.xyz,select(0.,1.,f.settings.x==1.)));
}
struct Caster {
  @builtin(position) pos:vec4f, @location(0) uv:vec2f, @location(1) tint:vec4f
}
@vertex fn caster(v:Vertex)->Caster{return Caster(f.light*vec4f(v.p,1.),v.uv,v.tint);}
@group(0) @binding(1) var tiles:sampler;
@group(0) @binding(2) var scans:texture_2d_array<f32>;
@fragment fn shadow(v:Caster){
  let id=i32(v.tint.w+.5);
  if(id==12 && v.tint.r>.65){discard;}
  if(id>=6 && id<=9 && textureSampleLevel(scans,tiles,v.uv,id,1.).a<.42){discard;}
  if(id==10){discard;}
}
