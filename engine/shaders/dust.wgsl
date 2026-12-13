struct Mote{
  @builtin(position) clip:vec4f,@location(0) corner:vec2f,@location(1) intensity:f32
}
@group(0) @binding(1) var sunDepth:texture_depth_2d;
@group(0) @binding(2) var visibility:sampler_comparison;

@vertex fn pollen(@builtin(vertex_index) vert:u32,@builtin(instance_index) j:u32)->Mote{
  let i=f32(j);
  let offset=vec2f(f32((vert<<1u)&2u),f32(vert&2u))*2.-1.;
  let n=hash(vec2f(i,.386));
  let m=hash(vec2f(i,.684));
  let o=hash(vec2f(i,.251));
  let t=f.eye.w;
  let pos=vec3f((n-.5)*14.+.565*sin(i+t*.43),m*7.+.21*sin(i+t*.7),o*64.-40.+.18*cos(i+t*.9));
  let screen=f.vp*vec4f(pos,1.);
  let d=distance(pos,f.eye.xyz);
  let sc=f.light*vec4f(pos,1.);
  let sunlit=textureSampleCompareLevel(sunDepth,visibility,clipUV(sc),sc.z);
  let size=clamp(.0072/d,.00067,.0034)*mix(.48,1.73,hash(vec2f(i,14.)));
  let xy=offset*size*vec2f(f.size.y/f.size.x,1.);
  let power=(.093+sunlit*1.52)*(1.-smoothstep(7.,18.,d))*smoothstep(.22,1.2,d);
  return Mote(screen+vec4f(xy*screen.w,0.,0.),offset,power);
}
@fragment fn dust(m:Mote)->@location(0) vec4f{
  let a=1.-smoothstep(.1,1.,length(m.corner));
  return vec4f(vec3f(1.,.8,.46)*a*m.intensity,0.);
}
