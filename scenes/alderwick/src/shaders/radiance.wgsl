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
