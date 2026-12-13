@group(0) @binding(13) var gymMirror:texture_2d<f32>;
@group(0) @binding(14) var<storage,read> models:array<mat4x4f>;
@group(0) @binding(15) var movingShadow:texture_depth_2d;
fn roomReflection(p:vec3f,r:vec3f)->vec3f{
    let k=select(0,1,p.x>7.1);
    let center=select(vec3f(0.,1.65,2.5),vec3f(10.8,1.62,0.),k==1);
    let edge=select(vec3f(select(-7.2,7.1,k==1),0.,-12.),vec3f(select(7.1,14.04,k==1),select(6.,4.1,k==1),12.),r>=vec3f(0.));
    let d=(edge-p)/(r+vec3f(.00001));
    let dir=p+r*max(.08,min(min(d.x,d.y),d.z))-center;
    let a=max(abs(dir),vec3f(.0001));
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
 return tap;
}

fn volumeUV(p:vec3f)->vec3f{
  return ((p+vec3f(7.,0.,11.9))/vec3f(21.,5.8,23.8)*vec3f(24.,7.,26.)+.5)/vec3f(25.,8.,27.);
}
fn irradiance(p:vec3f,n:vec3f,id:i32)->vec3f{
  let tc=volumeUV(p+.21*n);
  let ambient=textureSampleLevel(skyLight,linearClamp,tc,0.).rgb;
  let direction=textureSampleLevel(moment,linearClamp,tc,0.).rgb;
  let probe=ambient*clamp(1.+1.88*dot(n,direction)/max(.035,luminance(ambient)),.34,2.);
  var origin=vec2f(0.);
  var dims=vec2f(144.,160.);
  var uv=(p.xz+vec2f(7.2,12.))/vec2f(21.6,24.);
  if(id==16){
    origin=vec2f(144.,80.);
    dims=vec2f(60.,120.);
    uv=p.xz/vec2f(9.,18.)+.5;
  }else if(abs(p.z)>11.94 && abs(p.x)<7.2 && abs(n.z)>.8){
    origin=vec2f(144.,select(0.,40.,p.z>0.));
    dims=vec2f(96.,40.);
    uv=vec2f(p.x/14.4+.5,(p.y-.09)/6.);
  }else if(n.y<.92||abs(p.y-.09)>.033){return probe;}
  let chart=(origin+clamp(uv*dims,vec2f(.5),dims-.5))/256.;
  return mix(probe,textureSampleLevel(atlas,linearClamp,chart,0.).rgb,.86);
}

// Short, dispersive capillary waves over crossed swells. Each floating
// body also contributes a travelling ring wave with a decaying envelope.
fn slope(x:vec2f,t:f32)->vec3f{
  var grad=vec2f(0.);
  var shade=1.;
  var dir=vec2f(.883,.469);
  var freq=5.43;
  var a=.014;
  var p=x;
  for(var j=0;j<13;j++){
    let phase=dot(p,dir)*freq+t*sqrt(9.81*freq)*.416;
    grad+=cos(phase)*dir*a;
    p+=dir*sin(phase)*.074*inverseSqrt(freq);
    dir=vec2f(-.761*dir.x-.648*dir.y,.648*dir.x-.761*dir.y);
    a*=.891;
    freq*=1.336;
  }
  for(var i=1u;i<arrayLength(&models);i++){
    let offset=x-models[i][3].xz;
    let dist=max(.001,length(offset));
    let r=models[i][3].w;
    let edge=max(0.,dist-.63*r);
    let k=exp(-edge*3.7);
    let impulse=models[i][0].w;
    grad+=offset/dist*(.039*k*sin(edge*41.-t*6.2)+impulse*.133*exp(-edge*2.2)*sin(edge*24.-t*10.));
    shade*=1.-.69*k;
  }
  let wake=x-vec2f(models[0][0].w,models[0][1].w);
  let radius=max(.001,length(wake));
  grad+=wake/radius*(.122*models[0][2].w*exp(-1.25*radius)*sin(20.*radius-t*6.4));
  return vec3f(grad,shade);
}
fn rand2(p:vec2f)->vec2f{
  let q=fract(vec3f(p.xyx)*vec3f(.1031,.103,.0973));
  let r=q+dot(q,q.yzx+33.33);
  return fract((r.xx+r.yz)*r.zy);
}
// Moving focal lines on the mosaic, evaluated at the refracted hit point.
fn caustic(uv:vec2f,t:f32)->f32{
  let a=uv*2.71;
  let v=a+.162*sin(a.yx*3.12+t)+.088*sin(a*4.15-a.yx*3.71-.72*t)+.045*sin(a.yx*7.62-1.5*t);
  let base=floor(v);
  var f1=8.;var f2=8.;
  for(var y=-1;y<=1;y++){
    for(var x=-1;x<=1;x++){
      let cell=base+vec2f(f32(x),f32(y));
      let seed=rand2(cell);
      let delta=cell+.5+.409*sin(seed*6.283+t*.85)-v;
      let d=dot(delta,delta);
      f2=max(f1,min(f2,d));
      f1=min(f1,d);
    }
  }
  let gap=sqrt(f2)-sqrt(f1);
  return pow(max(0.,1.-gap*4.8),4.)+.13*exp(-gap*7.);
}
fn water(p:vec3f,view:vec3f,uv:vec2f,rnd:f32,apparentY:f32,tex:vec4f,normal:vec3f,id:i32)->vec3f{
  let t=f.eye.w;
  let waves=slope(p.xz,t);
  let n=normalize(vec3f(waves.x,1.,waves.y));
  let ndv=clamp(dot(n,view),0.,1.);
  let fresnel=.024+.951*pow(1.-ndv,4.85);
  // Snell's law followed by ray/box intersection with the pool lining.
  let dir=refract(-view,n,.75018);
  let side=select(-1.,1.,dir.x>0.);
  let box=vec3f(4.5*side,-1.4,select(-9.,9.,dir.z>0.));
  let dist=(box-p)/(dir+vec3f(.000001));
  let depthM=clamp(min(dist.y,min(dist.x,dist.z)),0.,2.4);
  let q=p+dir*depthM;
  let floorHit=depthM==dist.y;
  let basis=select(vec2f(select(q.x,q.z,depthM==dist.x),q.y),q.xz,floorHit);
  let tile=basis*9.;
  let border=min(.5-abs(fract(tile.x)-.5),.5-abs(fract(tile.y)-.5));
  let glaze=rand2(floor(tile));
  let grout=(1.-smoothstep(.008,.035,border))*(1.-smoothstep(5.,12.,distance(p,f.eye.xyz)));
  let edge=vec2f(4.5,9.)-abs(q.xz);
  let ao=mix(.56,1.,smoothstep(0.,.62,select(q.y+1.4,min(edge.x,edge.y),floorHit)));
  let ripple=caustic(basis,t)+.41*caustic(basis.yx*1.51,-.89*t);
  let sunRay=refract(-f.sun.xyz,vec3f(0.,1.,0.),.75);
  let top=q-sunRay*(q.y/sunRay.y);
  let litAt=lightCoord(top+vec3f(0.,.024,0.));
  let bright=filteredSun(top,vec3f(0.,1.,0.),rnd)*textureSampleCompareLevel(movingShadow,compare,litAt.xy,litAt.z);
  let power=bright*select(.55,1.,floorHit);
  let groutColor=mix(vec3f(.19,.619,.632)*(.64+.66*glaze.x),vec3f(.838,.982,.916),grout);
  let L=irradiance(q,vec3f(0.,1.,0.),16);
  let caustics=(.188+power*1.97)*ripple;
  let source=L*.86+vec3f(.047,.126,.156)+vec3f(1.48,1.14,.732)*(.962*power+caustics*3.36);
  let transmittance=exp(-vec3f(.714,.284,.242)*depthM);
  var bottom=ao*groutColor*source*transmittance*waves.z+vec3f(.008,.103,.139)*(1.-transmittance);
  // The depth buffer contains the refracted rails, steps and toys.
  // Attenuate their radiance only over the distance from the waterline.
  if(id!=16 && id!=12){
    let path=clamp(-apparentY/(.75*max(view.y,.001)),0.,depthM);
    let hit=p+dir*path;
    let tint=exp(-vec3f(1.49,.54,.38)*path);
    let lit=surfaces(hit,normal,-dir,tex,id,uv,rnd);
    let ca=caustic(hit.xz+vec2f(.2,.84)*hit.y,t);
    let steel=select(0.,.127+.26*max(normal.y,0.),id==4);
    let radiance=lit+steel+tex.rgb*ca*(.075+.32*power);
    bottom=radiance*tint+vec3f(.013,.133,.168)*(1.-tint);
  }
  let d=distance(p,f.eye.xyz);

  let aim=reflect(-view,n);
  // Project the perturbed ray into the planar camera to keep ripples
  // aligned when looking along either side of the water.
  let delta=aim-reflect(-view,vec3f(0.,1.,0.));
  let h=f.vp*vec4f(p+delta*vec3f(1.,-1.,1.)*min(d*.58,4.),1.);
  let st=clamp(clipUV(h),vec2f(.001),vec2f(.999));
  var reflected=textureSampleLevel(mirror,linearClamp,st,0.).rgb;
  if(f.settings.x!=0.){reflected=vec3f(.33,.55,.613);}
  let glint=pow(max(0.,dot(aim,f.sun.xyz)),1210.)*lit(lightCoord(p+vec3f(0.,.012,0.)));
  return mix(bottom,reflected,min(.98,fresnel+.113))+honey*glint*24.;
}

fn surfaces(p:vec3f,n:vec3f,view:vec3f,tex:vec4f,id:i32,uv:vec2f,rnd:f32)->vec3f{
  let d=distance(f.eye.xyz,p);
  let isMain=f.settings.x==0.;
  let probe=f.settings.x==2.;
  let albedo=pow(tex.rgb,vec3f(2.2));
  if(id==10){return albedo*6.;}
  if(id==20){return albedo*1.46;}
  if(id==17){
    if(!probe){return textureSampleLevel(gymMirror,linearClamp,uv,0.).rgb*vec3f(.855,.885,.891)+.003;}
    return vec3f(.23,.25,.26);
  }
  var ao=1.;
  if(isMain&&d<27.&&p.y>=0.){ao=occlusion(uv,p,n,rnd,d);}
  let indirect=irradiance(p,n,id);
  let sun=f.sun.xyz;
  let diffuse=max(0.,dot(n,sun));
  let leaf=id==5;
  let vinyl=(id>=7&&id<=9)||id==19;
  let litSun=filteredSun(p,n,rnd);
  var vis=litSun;
  if(vinyl){
    let coords=lightCoord(p+n*.021+sun*.02);
    vis*=textureSampleCompareLevel(movingShadow,compare,coords.xy,coords.z);
  }
  let nv=clamp(dot(n,view),.001,1.);
  let h=normalize(view+sun);
  let nh=max(0.,dot(n,h));
  let a2=max(.00035,pow(tex.a,4.));
  let denom=nh*nh*(a2-1.)+1.;
  let D=a2/(3.14159*denom*denom);
  let k=pow(tex.a+1.,2.)/8.;
  let visibility=.25/(mix(nv,1.,k)*mix(diffuse,1.,k));
  let f0=select(.037,.76,id==4);
  let F=f0+(1.-f0)*pow(1.-clamp(dot(view,h),0.,1.),5.);
  let spec=D*visibility*F;
  let sky=vec3f(.058,.069,.086);
  let transmit=select(0.,.165+.65*max(0.,-dot(n,sun)),leaf);
  let direct=vec3f(1.,.777,.488)*vis*4.62;
  var fill=sky+indirect*1.51;
  if(p.x>6.3){
    let spot=vec2f(min(abs(p.x-8.58),abs(p.x-11.984)),fract(p.z*.5)*2.-1.);
    fill+=vec3f(.591,.447,.266)*(.366+max(0.,n.y))/(.82+dot(spot,spot));
  }
  if(leaf){fill+=select(vec3f(.136,.146,.072),vec3f(.488,.432,.221),p.x< -7.);}
  if(p.x>7.&&id==0){
    let rim=pow(1.-nv,3.);
    fill+=vec3f(.316,.31,.297)+(.32+.35*max(0.,n.y))*rim;
  }
  if(id==3){fill+=vec3f(.135,.144,.172);}
  if(id==2){fill+=vec3f(.15,.127,.092);}
  if(id==11||id==15){fill+=vec3f(.326,.268,.191);}
  if(id==1||id==12||id==13){fill+=vec3f(.089,.078,.065);}
  if(vinyl){fill+=vec3f(.196,.188,.147)+vec3f(.037,.139,.161)*(1.-n.y);}
  if(abs(p.x)<6.65&&abs(p.z)<12.01&&p.y<4. && !vinyl){
    let ca=caustic(vec2f(p.x+p.z,p.y+.08*p.z)*.76,f.eye.w);
    fill+=vec3f(.018,.077,.073)*ca;
  }
  var color=albedo*(fill*ao+(diffuse+transmit)*direct*mix(ao,1.,.69));
  if(id==4){color*=.116;}
  if(p.x>7.&&id==0&&!probe){
    let r=reflect(-view,n);
    let edge=roomReflection(p,r);
    let glint=max(0.,dot(r,normalize(vec3f(.3,.85,.21))));
    color+=ao*(min(edge,vec3f(1.))*(.029+.116*pow(1.-nv,3.))+.125*pow(glint,12.));
  }
  color+=direct*diffuse*min(select(10.,.082,leaf),spec);
  if(!probe&&(id==4||vinyl||id==3||id==11||id==2||leaf)){
    let env=roomReflection(p,reflect(-view,n));
    let weight=select(.1,select(.89,.82,vinyl),vinyl||id==4||id==3);
    let fresnel=f0+(1.-f0)*pow(1.-nv,4.);
    color+=env*ao*fresnel*weight*select(1.,1.82,vinyl);
  }
  if(id==12&&isMain){
    let wet=1.-smoothstep(.07,.44,tex.a);
    let reflectance=.045+.88*pow(1.-nv,4.);
    let reflectUV=clamp(uv+n.xz*.196-vec2f(0.,.079/max(d,.8)),vec2f(0.),vec2f(1.));
    let sample=textureSampleLevel(mirror,linearClamp,reflectUV,0.).rgb;
    color=mix(color,sample,wet*(.146+.71*reflectance));
  }
  // Composite glazing only over visible geometry beyond the window plane.
  if(p.x< -7.27 && !probe){
    let glass=f.eye.xyz+(p-f.eye.xyz)*((-7.2-f.eye.x)/(p.x-f.eye.x));
    color=mix(color,roomReflection(glass,reflect(-view,vec3f(1.,0.,0.))),.093+.31*pow(1.-abs(view.x),3.));
  }
  return color;
}
@fragment fn shade(v:Pixel)->@location(0) vec4f{
  let screen=vec2i(v.position.xy);
  let z=textureLoad(depth,screen,0);
  let p=unproject(v.uv,z);
  var d=distance(p,f.eye.xyz);
  let view=normalize(f.eye.xyz-p);
  let rnd=hash(v.position.xy+f.sun.w*.37);
  var color=sky(-view);
  // Test the ray against the water even along seams in the pool lining.
  let crossing=f.eye.y/max(.00001,view.y);
  let surface=f.eye.xyz-crossing*view;
  let wet=f.eye.y>0. && p.y<0. && all(abs(surface.xz)<vec2f(4.5,9.));
  if(z<.999999 || wet){
    let tex=textureLoad(pigment,screen,0);
    let data=textureLoad(normals,screen,0);
    let id=i32(round(data.w*255.));
    let n=normalize(data.rgb*2.-1.);
    // Resolve the surface after opaque geometry so the water never hides
    // a closer submerged object with a procedural tile lookup.
    if(wet){
      let inside=p.y> -1.4 && all(abs(p.xz)<=vec2f(4.5,9.));
      color=water(surface,view,v.uv,rnd,p.y,tex,n,select(16,id,inside));
      d=crossing;
    }else{
      color=surfaces(p,n,view,tex,id,v.uv,rnd);
    }
  }
  if(f.settings.x==0.){
    color=color*exp(-min(48.,d)*.0035)+blurredFog(v.uv,d)*.324;
  }
  return vec4f(clamp(color,vec3f(0.),vec3f(60.)),min(d,200.));
}
