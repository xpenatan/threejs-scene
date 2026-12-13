@group(0) @binding(1) var filtered:sampler;
@group(0) @binding(2) var current:texture_2d<f32>;
@group(0) @binding(3) var history:texture_2d<f32>;
@group(0) @binding(4) var glow:texture_2d<f32>;
@group(0) @binding(5) var exposure:texture_2d<f32>;

@fragment fn temporal(v:Pixel)->@location(0) vec4f{
  let coord=vec2i(v.position.xy);
  let now=textureLoad(current,coord,0);
  let ray=normalize(unproject(v.uv,.99)-f.eye.xyz);
  let p=f.eye.xyz+ray*now.w;
  let h=f.lastVP*vec4f(p,1.);
  let uv=clipUV(h);
  let old=textureSampleLevel(history,filtered,uv,0.);
  var weight=.72;
  if(f.settings.y<.5||h.w<=0.||any(abs(uv-.5)>vec2f(.5))||abs(old.a-now.a)>.088+now.a*.04){
    weight=0.;
  }
  var lo=now.rgb;
  var hi=now.rgb;
  for(var i=0;i<4;i++){
    let delta=array<vec2i,4>(vec2i(-1,0),vec2i(1,0),vec2i(0,-1),vec2i(0,1))[i];
    let n=textureLoad(current,clamp(coord+delta,vec2i(0),vec2i(f.size.xy)-1),0).rgb;
    lo=min(lo,n);hi=max(hi,n);
  }
  let margin=.032+.13*(hi-lo);
  let past=clamp(old.rgb,lo-margin,hi+margin);
  return vec4f(mix(now.rgb,past,weight),now.a);
}
@fragment fn bloom(v:Pixel)->@location(0) vec4f{
  let d=.88/f.size.xy;
  let c=.25*(textureSampleLevel(current,filtered,v.uv+d,0.).rgb+
             textureSampleLevel(current,filtered,v.uv-d,0.).rgb+
             textureSampleLevel(current,filtered,v.uv+d*vec2f(1.,-1.),0.).rgb+
             textureSampleLevel(current,filtered,v.uv-d*vec2f(1.,-1.),0.).rgb);
  let l=luminance(c);
  return vec4f(c*smoothstep(.42,2.,l),log(max(.007,l)));
}
@fragment fn mip(v:Pixel)->@location(0) vec4f{
  return textureSampleLevel(current,filtered,v.uv,0.);
}
@fragment fn meter(v:Pixel)->@location(0) vec4f{
  let level=f32(textureNumLevels(glow)-1u);
  let avg=exp(textureSampleLevel(glow,filtered,vec2f(.5),level).a);
  let desired=clamp(.151/pow(avg,.81),.66,1.89);
  let last=textureLoad(exposure,vec2i(0),0).r;
  let gain=select(1.,1.-exp(-f.settings.z*1.33),f.settings.y>.5);
  return vec4f(mix(last,desired,gain),0.,0.,1.);
}
fn emulsion(value:vec3f)->vec3f{
  // Smooth shoulder, lifted blue-black toe, warm print highlights.
  let rgb=max(vec3f(0.),value-.0032);
  let film=(rgb*(2.51*rgb+.03))/(rgb*(2.43*rgb+.59)+.14);
  let c=mix(vec3f(luminance(film)),film,.984);
  return c*vec3f(1.026,.993,.954)+vec3f(.001,.003,.004)*(1.-c);
}
@fragment fn printFilm(v:Pixel)->@location(0) vec4f{
  let r=v.uv-.5;
  let r2=dot(r,r);
  let uv=.5+r*(.985+.033*r2);
  let raw=textureSampleLevel(current,filtered,uv,0.).rgb;
  let d=1.3/f.size.xy;
  let blurred=.25*(textureSampleLevel(current,filtered,uv+d,0.).rgb+textureSampleLevel(current,filtered,uv-d,0.).rgb+
    textureSampleLevel(current,filtered,uv+d*vec2f(-1.,1.),0.).rgb+textureSampleLevel(current,filtered,uv-d*vec2f(-1.,1.),0.).rgb);
  let center=raw+clamp(.68*(raw-blurred),-raw*.31,raw*.57);
  let halo=textureSampleLevel(glow,filtered,uv,1.5).rgb*.023+
           textureSampleLevel(glow,filtered,uv,3.75).rgb*.044+
           textureSampleLevel(glow,filtered,uv,5.15).rgb*.061;
  let gain=textureLoad(exposure,vec2i(0),0).r;
  let light=(center+halo)*gain*(1.07-.91*r2);
  var color=emulsion(light);
  if(f.settings.w>.5){color+=max(light-1.,vec3f(0.))*.26;}
  let grain=(hash(v.position.xy+vec2f(f.sun.w*5.21,0.))-.5)*.014;
  return vec4f(pow(max(vec3f(0.),color),vec3f(1./2.2))+grain,1.);
}
