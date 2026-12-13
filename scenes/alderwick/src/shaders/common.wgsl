struct View {
  vp:mat4x4f, inverseVP:mat4x4f, lastVP:mat4x4f, light:mat4x4f,
  eye:vec4f, sun:vec4f, size:vec4f, settings:vec4f,
}
@group(0) @binding(0) var<uniform> f:View;
struct Pixel { @builtin(position) position:vec4f, @location(0) uv:vec2f }
@vertex fn fullscreen(@builtin(vertex_index) i:u32)->Pixel{
  let xy=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Pixel(vec4f(xy*2.-1.,0.,1.),vec2f(xy.x,1.-xy.y));
}
fn clipUV(clip:vec4f)->vec2f{return clip.xy/clip.w*vec2f(.5,-.5)+.5;}
fn unproject(uv:vec2f,z:f32)->vec3f{
  let h=f.inverseVP*vec4f((uv*2.-1.)*vec2f(1.,-1.),z,1.);
  return h.xyz/h.w;
}
fn hash(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn luminance(c:vec3f)->f32{return dot(c,vec3f(.2126,.7152,.0722));}
