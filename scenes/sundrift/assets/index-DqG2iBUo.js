(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1006,i=1008,a=1009,o=1015,s=1023,c=2300,l=2301,u=2302,d=2303,f=2400,p=2401,m=2402,h=`srgb`,g=`srgb-linear`,_=`linear`,v=`srgb`,y=35044,b=2e3,x=2001;function S(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function C(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function w(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var T={};function E(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function D(...e){e=E(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function O(...e){e=E(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function k(...e){let t=e.join(` `);t in T||(T[t]=!0,D(...e))}var A=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},j=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ee=1234567,te=Math.PI/180,M=180/Math.PI;function ne(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(j[e&255]+j[e>>8&255]+j[e>>16&255]+j[e>>24&255]+`-`+j[t&255]+j[t>>8&255]+`-`+j[t>>16&15|64]+j[t>>24&255]+`-`+j[n&63|128]+j[n>>8&255]+`-`+j[n>>16&255]+j[n>>24&255]+j[r&255]+j[r>>8&255]+j[r>>16&255]+j[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function re(e,t){return(e%t+t)%t}function ie(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ae(e,t,n){return e===t?0:(n-e)/(t-e)}function oe(e,t,n){return(1-n)*e+n*t}function se(e,t,n,r){return oe(e,t,1-Math.exp(-n*r))}function ce(e,t=1){return t-Math.abs(re(e,t*2)-t)}function le(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ue(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function de(e,t){return e+Math.floor(Math.random()*(t-e+1))}function fe(e,t){return e+Math.random()*(t-e)}function pe(e){return e*(.5-Math.random())}function me(e){e!==void 0&&(ee=e);let t=ee+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function he(e){return e*te}function ge(e){return e*M}function _e(e){return!(e&e-1)&&e!==0}function ve(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function ye(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function be(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:D(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function xe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function P(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var Se={DEG2RAD:te,RAD2DEG:M,generateUUID:ne,clamp:N,euclideanModulo:re,mapLinear:ie,inverseLerp:ae,lerp:oe,damp:se,pingpong:ce,smoothstep:le,smootherstep:ue,randInt:de,randFloat:fe,randFloatSpread:pe,seededRandom:me,degToRad:he,radToDeg:ge,isPowerOfTwo:_e,ceilPowerOfTwo:ve,floorPowerOfTwo:ye,setQuaternionFromProperEuler:be,normalize:P,denormalize:xe},F=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},I=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:D(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(we.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(we.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ce.copy(this).projectOnVector(e),this.sub(Ce)}reflect(e){return this.sub(Ce.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ce=new L,we=new I,Te=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return k(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ee.makeScale(e,t)),this}rotate(e){return k(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ee.makeRotation(-e)),this}translate(e,t){return k(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ee.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ee=new Te,De=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oe=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R(){let e={enabled:!0,workingColorSpace:g,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=B(e.r),e.g=B(e.g),e.b=B(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ke(e.r),e.g=ke(e.g),e.b=ke(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return k(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return k(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[g]:{primaries:t,whitePoint:r,transfer:_,toXYZ:De,fromXYZ:Oe,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:h},outputColorSpaceConfig:{drawingBufferColorSpace:h}},[h]:{primaries:t,whitePoint:r,transfer:v,toXYZ:De,fromXYZ:Oe,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:h}}}),e}var z=R();function B(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ke(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ae,je=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ae===void 0&&(Ae=w(`canvas`)),Ae.width=e.width,Ae.height=e.height;let t=Ae.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ae}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=w(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=B(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(B(t[e]/255)*255):t[e]=B(t[e]);return{data:t,width:e.width,height:e.height}}return D(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Me=0,Ne=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Me++}),this.uuid=ne(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pe(r[t].image)):e.push(Pe(r[t]))}else e=Pe(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?je.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(D(`Texture: Unable to serialize Texture.`),{})}var Fe=0,Ie=new L,Le=class o extends A{constructor(e=o.DEFAULT_IMAGE,n=o.DEFAULT_MAPPING,c=t,l=t,u=r,d=i,f=s,p=a,m=o.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fe++}),this.uuid=ne(),this.name=``,this.source=new Ne(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=c,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ie).x}get height(){return this.source.getSize(Ie).y}get depth(){return this.source.getSize(Ie).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){D(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?D(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null,Le.DEFAULT_MAPPING=300,Le.DEFAULT_ANISOTROPY=1,class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var V=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Re.setFromMatrixColumn(e,0).length(),i=1/Re.setFromMatrixColumn(e,1).length(),a=1/Re.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Be,e,Ve)}lookAt(e,t,n){let r=this.elements;return H.subVectors(e,t),H.lengthSq()===0&&(H.z=1),H.normalize(),He.crossVectors(n,H),He.lengthSq()===0&&(Math.abs(n.z)===1?H.x+=1e-4:H.z+=1e-4,H.normalize(),He.crossVectors(n,H)),He.normalize(),Ue.crossVectors(H,He),r[0]=He.x,r[4]=Ue.x,r[8]=H.x,r[1]=He.y,r[5]=Ue.y,r[9]=H.y,r[2]=He.z,r[6]=Ue.z,r[10]=H.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Re.set(r[0],r[1],r[2]).length(),o=Re.set(r[4],r[5],r[6]).length(),s=Re.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ze.copy(this);let c=1/a,l=1/o,u=1/s;return ze.elements[0]*=c,ze.elements[1]*=c,ze.elements[2]*=c,ze.elements[4]*=l,ze.elements[5]*=l,ze.elements[6]*=l,ze.elements[8]*=u,ze.elements[9]*=u,ze.elements[10]*=u,t.setFromRotationMatrix(ze),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=b,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=b,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Re=new L,ze=new V,Be=new L(0,0,0),Ve=new L(1,1,1),He=new L,Ue=new L,H=new L,We=new V,Ge=new I,Ke=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:D(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return We.makeRotationFromQuaternion(e),this.setFromRotationMatrix(We,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ge.setFromEuler(this),this.setFromQuaternion(Ge,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER=`XYZ`;var qe=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Je=0,Ye=new L,Xe=new I,Ze=new V,Qe=new L,$e=new L,et=new L,tt=new I,nt=new L(1,0,0),rt=new L(0,1,0),it=new L(0,0,1),at={type:`added`},ot={type:`removed`},st={type:`childadded`,child:null},ct={type:`childremoved`,child:null},lt=class e extends A{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Je++}),this.uuid=ne(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new Ke,r=new I,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new Te}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qe,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xe.setFromAxisAngle(e,t),this.quaternion.multiply(Xe),this}rotateOnWorldAxis(e,t){return Xe.setFromAxisAngle(e,t),this.quaternion.premultiply(Xe),this}rotateX(e){return this.rotateOnAxis(nt,e)}rotateY(e){return this.rotateOnAxis(rt,e)}rotateZ(e){return this.rotateOnAxis(it,e)}translateOnAxis(e,t){return Ye.copy(e).applyQuaternion(this.quaternion),this.position.add(Ye.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nt,e)}translateY(e){return this.translateOnAxis(rt,e)}translateZ(e){return this.translateOnAxis(it,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ze.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qe.copy(e):Qe.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$e.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ze.lookAt($e,Qe,this.up):Ze.lookAt(Qe,$e,this.up),this.quaternion.setFromRotationMatrix(Ze),r&&(Ze.extractRotation(r.matrixWorld),Xe.setFromRotationMatrix(Ze),this.quaternion.premultiply(Xe.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(O(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(at),st.child=e,this.dispatchEvent(st),st.child=null):O(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ot),ct.child=e,this.dispatchEvent(ct),ct.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ze.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ze.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ze),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(at),st.child=e,this.dispatchEvent(st),st.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($e,e,et),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($e,tt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};lt.DEFAULT_UP=new L(0,1,0),lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dt={h:0,s:0,l:0},ft={h:0,s:0,l:0};function pt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=h){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,z.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=z.workingColorSpace){return this.r=e,this.g=t,this.b=n,z.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=z.workingColorSpace){if(e=re(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pt(i,r,e+1/3),this.g=pt(i,r,e),this.b=pt(i,r,e-1/3)}return z.colorSpaceToWorking(this,r),this}setStyle(e,t=h){function n(t){t!==void 0&&parseFloat(t)<1&&D(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:D(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);D(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=h){let n=ut[e.toLowerCase()];return n===void 0?D(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=B(e.r),this.g=B(e.g),this.b=B(e.b),this}copyLinearToSRGB(e){return this.r=ke(e.r),this.g=ke(e.g),this.b=ke(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=h){return z.workingToColorSpace(U.copy(this),e),Math.round(N(U.r*255,0,255))*65536+Math.round(N(U.g*255,0,255))*256+Math.round(N(U.b*255,0,255))}getHexString(e=h){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=z.workingColorSpace){z.workingToColorSpace(U.copy(this),t);let n=U.r,r=U.g,i=U.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=z.workingColorSpace){return z.workingToColorSpace(U.copy(this),t),e.r=U.r,e.g=U.g,e.b=U.b,e}getStyle(e=h){z.workingToColorSpace(U.copy(this),e);let t=U.r,n=U.g,r=U.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dt),this.setHSL(dt.h+e,dt.s+t,dt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dt),e.getHSL(ft);let n=oe(dt.h,ft.h,t),r=oe(dt.s,ft.s,t),i=oe(dt.l,ft.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},U=new mt;mt.NAMES=ut;var ht=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_t):_t.fromBufferAttribute(r,t),_t.applyMatrix4(e.matrixWorld),this.expandByPoint(_t);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vt.copy(e.boundingBox)),vt.applyMatrix4(e.matrixWorld),this.union(vt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_t),_t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tt),Et.subVectors(this.max,Tt),yt.subVectors(e.a,Tt),bt.subVectors(e.b,Tt),xt.subVectors(e.c,Tt),St.subVectors(bt,yt),Ct.subVectors(xt,bt),wt.subVectors(yt,xt);let t=[0,-St.z,St.y,0,-Ct.z,Ct.y,0,-wt.z,wt.y,St.z,0,-St.x,Ct.z,0,-Ct.x,wt.z,0,-wt.x,-St.y,St.x,0,-Ct.y,Ct.x,0,-wt.y,wt.x,0];return!kt(t,yt,bt,xt,Et)||(t=[1,0,0,0,1,0,0,0,1],!kt(t,yt,bt,xt,Et))?!1:(Dt.crossVectors(St,Ct),t=[Dt.x,Dt.y,Dt.z],kt(t,yt,bt,xt,Et))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gt=[new L,new L,new L,new L,new L,new L,new L,new L],_t=new L,vt=new ht,yt=new L,bt=new L,xt=new L,St=new L,Ct=new L,wt=new L,Tt=new L,Et=new L,Dt=new L,Ot=new L;function kt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ot.fromArray(e,a);let o=i.x*Math.abs(Ot.x)+i.y*Math.abs(Ot.y)+i.z*Math.abs(Ot.z),s=t.dot(Ot),c=n.dot(Ot),l=r.dot(Ot);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var At=jt();function jt(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Mt(e){Math.abs(e)>65504&&D(`DataUtils.toHalfFloat(): Value out of range.`),e=N(e,-65504,65504),At.floatView[0]=e;let t=At.uint32View[0],n=t>>23&511;return At.baseTable[n]+((t&8388607)>>At.shiftTable[n])}function Nt(e){let t=e>>10;return At.uint32View[0]=At.mantissaTable[At.offsetTable[t]+(e&1023)]+At.exponentTable[t],At.floatView[0]}var Pt=class{static toHalfFloat(e){return Mt(e)}static fromHalfFloat(e){return Nt(e)}},W=new L,Ft=new F,It=0,Lt=class extends A{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:It++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=y,this.updateRanges=[],this.gpuType=o,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXY(t,Ft.x,Ft.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)W.fromBufferAttribute(this,t),W.applyMatrix3(e),this.setXYZ(t,W.x,W.y,W.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)W.fromBufferAttribute(this,t),W.applyMatrix4(e),this.setXYZ(t,W.x,W.y,W.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)W.fromBufferAttribute(this,t),W.applyNormalMatrix(e),this.setXYZ(t,W.x,W.y,W.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)W.fromBufferAttribute(this,t),W.transformDirection(e),this.setXYZ(t,W.x,W.y,W.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xe(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=P(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xe(t,this.array)),t}setX(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xe(t,this.array)),t}setY(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xe(t,this.array)),t}setZ(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xe(t,this.array)),t}setW(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array),r=P(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array),r=P(r,this.array),i=P(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},Rt=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},zt=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bt=new ht,Vt=new L,Ht=new L,Ut=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Bt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vt.subVectors(e,this.center);let t=Vt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Vt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ht.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vt.copy(e.center).add(Ht)),this.expandByPoint(Vt.copy(e.center).sub(Ht))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wt=0,Gt=new V,Kt=new lt,qt=new L,Jt=new ht,Yt=new ht,K=new L,Xt=class e extends A{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=ne(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(S(e)?zt:Rt)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Te().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Kt.lookAt(e),Kt.updateMatrix(),this.applyMatrix4(Kt.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qt).negate(),this.translate(qt.x,qt.y,qt.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&D(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)O(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jt.setFromBufferAttribute(n),this.morphTargetsRelative?(K.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(K),K.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(K)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&O(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)O(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Yt.setFromBufferAttribute(n),this.morphTargetsRelative?(K.addVectors(Jt.min,Yt.min),Jt.expandByPoint(K),K.addVectors(Jt.max,Yt.max),Jt.expandByPoint(K)):(Jt.expandByPoint(Yt.min),Jt.expandByPoint(Yt.max))}Jt.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)K.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(K));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)K.fromBufferAttribute(a,t),o&&(qt.fromBufferAttribute(e,t),K.add(qt)),r=Math.max(r,n.distanceToSquared(K))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&O(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){O(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let c=new L,l=new L,u=new L,d=new F,f=new F,p=new F,m=new L,h=new L;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new L,y=new L,b=new L,x=new L;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)K.fromBufferAttribute(e,t),K.normalize(),e.setXYZ(t,K.x,K.y,K.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Lt(a,r,i)}if(this.index===null)return D(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zt=new L,Qt=new L,$t=new Te,en=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Zt.subVectors(n,t).cross(Qt.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Zt),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$t.getNormalMatrix(e),r=this.coplanarPoint(Zt).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tn=new Ut,nn=new F(.5,.5),rn=new L,an=class{constructor(e=new en,t=new en,n=new en,r=new en,i=new en,a=new en){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=b,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],x=i[15];if(r[0].setComponents(c-a,f-l,g-p,x-_).normalize(),r[1].setComponents(c+a,f+l,g+p,x+_).normalize(),r[2].setComponents(c+o,f+u,g+m,x+v).normalize(),r[3].setComponents(c-o,f-u,g-m,x-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,x-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,x-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,x+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tn)}intersectsSprite(e){return tn.center.set(0,0,0),tn.radius=.7071067811865476+nn.distanceTo(e.center),tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(tn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rn.x=r.normal.x>0?e.max.x:e.min.x,rn.y=r.normal.y>0?e.max.y:e.min.y,rn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},on=class e extends Xt{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sn=class e extends Xt{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new F,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){D(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new F:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ln=class extends cn{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},un=class extends ln{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function dn(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fn=new L,pn=new L,mn=new dn,hn=new dn,gn=new dn,_n=class extends cn{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(pn.subVectors(r[0],r[1]).add(r[0]),c=pn);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(fn.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=fn),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mn.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),hn.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),gn.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(mn.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),hn.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),gn.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(mn.calc(s),hn.calc(s),gn.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vn(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yn(e,t){let n=1-e;return n*n*t}function bn(e,t){return 2*(1-e)*e*t}function xn(e,t){return e*e*t}function Sn(e,t,n,r){return yn(e,t)+bn(e,n)+xn(e,r)}function Cn(e,t){let n=1-e;return n*n*n*t}function wn(e,t){let n=1-e;return 3*n*n*e*t}function Tn(e,t){return 3*(1-e)*e*e*t}function En(e,t){return e*e*e*t}function Dn(e,t,n,r,i){return Cn(e,t)+wn(e,n)+Tn(e,r)+En(e,i)}var On=class extends cn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Dn(e,r.x,i.x,a.x,o.x),Dn(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kn=class extends cn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Dn(e,r.x,i.x,a.x,o.x),Dn(e,r.y,i.y,a.y,o.y),Dn(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},An=class extends cn{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jn=class extends cn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mn=class extends cn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sn(e,r.x,i.x,a.x),Sn(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nn=class extends cn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sn(e,r.x,i.x,a.x),Sn(e,r.y,i.y,a.y),Sn(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pn=Object.freeze({__proto__:null,ArcCurve:un,CatmullRomCurve3:_n,CubicBezierCurve:On,CubicBezierCurve3:kn,EllipseCurve:ln,LineCurve:An,LineCurve3:jn,QuadraticBezierCurve:Mn,QuadraticBezierCurve3:Nn,SplineCurve:class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(vn(o,s.x,c.x,l.x,u.x),vn(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}}}),Fn=class e extends Xt{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=N(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new F,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},In=class e extends Xt{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ln=class e extends Xt{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Rn=class e extends Xt{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},zn=class e extends Xt{constructor(e=new Nn(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new F,l=new L,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Pn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Bn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Vn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Hn=class extends Vn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:f,endingEnd:f}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case p:i=e,o=2*t-n;break;case m:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case p:a=e,s=2*n-t;break;case m:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Un=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wn=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class extends Vn{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Kn=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Bn(t,this.TimeBufferType),this.values=Bn(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bn(e.times,Array),values:Bn(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Un(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gn(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case c:t=this.InterpolantFactoryMethodDiscrete;break;case l:t=this.InterpolantFactoryMethodLinear;break;case u:t=this.InterpolantFactoryMethodSmooth;break;case d:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return D(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return c;case this.InterpolantFactoryMethodLinear:return l;case this.InterpolantFactoryMethodSmooth:return u;case this.InterpolantFactoryMethodBezier:return d}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(O(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(O(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){O(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){O(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&C(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){O(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===u,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Kn.prototype.ValueTypeName=``,Kn.prototype.TimeBufferType=Float32Array,Kn.prototype.ValueBufferType=Float32Array,Kn.prototype.DefaultInterpolation=l;var qn=class extends Kn{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName=`bool`,qn.prototype.ValueBufferType=Array,qn.prototype.DefaultInterpolation=c,qn.prototype.InterpolantFactoryMethodLinear=void 0,qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Kn{constructor(e,t,n,r){super(e,t,n,r)}};Jn.prototype.ValueTypeName=`color`;var Yn=class extends Kn{constructor(e,t,n,r){super(e,t,n,r)}};Yn.prototype.ValueTypeName=`number`;var Xn=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)I.slerpFlat(i,0,a,c-o,a,c,s);return i}},Zn=class extends Kn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xn(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName=`quaternion`,Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Kn{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName=`string`,Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=c,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Kn{constructor(e,t,n,r){super(e,t,n,r)}};$n.prototype.ValueTypeName=`vector`;var er=new L,tr=new I,nr=new L,rr=class extends lt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=b,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(er,tr,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,tr,nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(er,tr,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,tr,nr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ir=new L,ar=new F,or=new F,sr=class extends rr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=M*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(te*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return M*2*Math.atan(Math.tan(te*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,ar,or),t.subVectors(or,ar)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(te*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=class extends rr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lr=`\\[\\]\\.:\\/`,ur=RegExp(`[\\[\\]\\.:\\/]`,`g`),dr=`[^\\[\\]\\.:\\/]`,fr=`[^`+lr.replace(`\\.`,``)+`]`,pr=`((?:WC+[\\/:])*)`.replace(`WC`,dr),mr=`(WCOD+)?`.replace(`WCOD`,fr),hr=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dr),gr=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dr),_r=RegExp(`^`+pr+mr+hr+gr+`$`),vr=[`material`,`materials`,`bones`,`map`],yr=class{constructor(e,t,n){let r=n||q.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},q=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ur,``)}static parseTrackName(e){let t=_r.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vr.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){D(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){O(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){O(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){O(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){O(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){O(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){O(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){O(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){O(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){O(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){O(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};q.Composite=yr,q.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},q.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},q.prototype.GetterByBindingType=[q.prototype._getValue_direct,q.prototype._getValue_array,q.prototype._getValue_arrayElement,q.prototype._getValue_toArray],q.prototype.SetterByBindingTypeAndVersioning=[[q.prototype._setValue_direct,q.prototype._setValue_direct_setNeedsUpdate,q.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[q.prototype._setValue_array,q.prototype._setValue_array_setNeedsUpdate,q.prototype._setValue_array_setMatrixWorldNeedsUpdate],[q.prototype._setValue_arrayElement,q.prototype._setValue_arrayElement_setNeedsUpdate,q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[q.prototype._setValue_fromArray,q.prototype._setValue_fromArray_setNeedsUpdate,q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?D(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);var br=12,xr=[{arrayStride:48,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`},{shaderLocation:3,offset:32,format:`float32x4`}]}];function Sr(e,t){function n(n,r){let i=t.reduce((e,t)=>e+t[n].byteLength,0);return e.createBuffer({label:n,size:i,usage:r,mappedAtCreation:!0})}let r=n(`vertices`,GPUBufferUsage.VERTEX),i=n(`indices`,GPUBufferUsage.INDEX),a=new Float32Array(r.getMappedRange()),o=new Uint32Array(i.getMappedRange()),s=0,c=0,l=t.map(e=>{a.set(e.vertices,s),o.set(e.indices,c);let{min:t,max:n}=e.bounds,r=new ht(new L().copy(t),new L().copy(n)).expandByScalar(.08),i={box:r,sphere:r.getBoundingSphere(new Ut),base:s/br,start:c,count:e.indices.length,kind:e.kind};return s+=e.vertices.length,c+=e.indices.length,i});return r.unmap(),i.unmap(),(e,t,n,a)=>{e.setVertexBuffer(0,r),e.setIndexBuffer(i,`uint32`);let o=0;for(let r of l)a===`moving`&&r.kind!==`moving`||a===`static`&&(r.kind===`moving`||r.kind===`noncasting`)||t&&r.kind!==`moving`&&!t.intersectsBox(r.box)||n&&r.kind===`detail`&&r.sphere.distanceToPoint(n)>46||(e.drawIndexed(r.count,1,r.start,r.base),o+=r.count/3);return o}}async function Cr(e,{bake:t,charts:n}){let r=await fetch(`./media/indirect.bin`);if(!r.ok)throw Error(`Could not load the scene lighting`);let i=new Float32Array(await r.arrayBuffer()),a=Uint16Array.from(i,Pt.toHalfFloat);function o(t,n=`2d`){return e.createTexture({size:t,dimension:n,format:`rgba16float`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING})}let s=o([256,256]),c=0;for(let[r,{w:i,h:o}]of t.maps.entries())e.queue.writeTexture({texture:s,origin:n[r]},a,{offset:c*2,bytesPerRow:i*8},[i,o]),c+=i*o*4;let[l,u,d]=t.volume.dims;if(c+l*u*d*8!==i.length)throw Error(`The light bake has the wrong layout`);return[...[0,4].map(t=>{let n=new Uint16Array(l*u*d*4);for(let e=0;e<n.length;e+=4)n.set(a.subarray(c+e*2+t,c+e*2+t+4),e);let r=o([l,u,d],`3d`);return e.queue.writeTexture({texture:r},n,{bytesPerRow:l*8,rowsPerImage:u},[l,u,d]),r.createView()}),s.createView()]}async function wr(e,t,n){let r=await t(async e=>{let t=await fetch(`./media/`+e);if(!t.ok)throw Error(`Missing surface scan `+e);return createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}),i=e.createCommandEncoder();function a(t){let{width:r,height:a}=t[0],o=Math.floor(Math.log2(Math.max(r,a)))+1,s=e.createTexture({size:[r,a,t.length],format:`rgba8unorm`,mipLevelCount:o,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});return t.forEach((t,c)=>{e.queue.copyExternalImageToTexture({source:t},{texture:s,origin:[0,0,c]},[r,a]),t.close?.();let l=e=>s.createView({baseMipLevel:e,mipLevelCount:1,dimension:`2d`,baseArrayLayer:c,arrayLayerCount:1});for(let e=1;e<o;e++)n(i,l(e-1),l(e))}),s.createView()}let o=r.map(a);return e.queue.submit([i.finish()]),o}function Tr(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).map(([e,t])=>({binding:Number(e),resource:t}))})}function Er(e,t,n,r=!1){return e.beginRenderPass({colorAttachments:t.map(e=>({view:e,loadOp:r?`load`:`clear`,storeOp:`store`})),depthStencilAttachment:n?{view:n,depthLoadOp:r?`load`:`clear`,depthClearValue:1,depthStoreOp:`store`}:void 0})}function Dr(e,t,n,r){let i=Er(e,[t]);i.setPipeline(n),i.setBindGroup(0,r),i.draw(3),i.end()}var Or=`struct View {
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
`,kr=`@group(0) @binding(1) var linearClamp:sampler;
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
`,Ar=`@group(0) @binding(1) var filtered:sampler;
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
  // At leaf silhouettes a subpixel jitter can change depth by tens of
  // metres. Accumulate coverage on stationary edges but reject a displaced
  // foreground when the camera moves across it.
  let motion=length((uv-v.uv)*f.size.xy);
  let mismatch=abs(old.a-now.a)>.075+now.a*.033;
  var weight=mix(.746,.62,smoothstep(1.,9.,motion));
  if(mismatch){weight*=.91*(1.-smoothstep(1.4,3.,motion));}
  if(f.settings.y<.5||h.w<=0.||any(abs(uv-.5)>vec2f(.5))){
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
  let contrast=abs(luminance(raw)-luminance(blurred))/max(.03,luminance(raw)+luminance(blurred));
  let edge=mix(.72,.39,smoothstep(.24,.7,contrast));
  let center=raw+clamp(edge*(raw-blurred),-raw*.21,raw*.38);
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
`,jr=`struct Mote{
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
`,Mr=`rgba16float`,Nr=`rgba8unorm`,Pr=`depth32float`,Fr=[[0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.0556],[.125,.2778],[-.125,-.2778],[.375,.0556],[-.4375,.3889]],Ir=new V().makeScale(1,-1,1);async function Lr(e,t,n,r,i){let{sun:a,center:o,extent:s,geometryCode:c,surface:l,lightCode:u,mirrorX:d,motion:f}=i,p=new L(...a).normalize(),m=new cr(-s[0],s[0],s[1],-s[1],1,145);m.coordinateSystem=x,m.position.copy(p).multiplyScalar(73).add(new L(...o)),m.lookAt(...o),m.updateMatrixWorld(),m.updateProjectionMatrix();let h=new V().multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);if(!navigator.gpu)throw Error(`WebGPU requires HTTPS or localhost and a compatible browser.`);let g=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!g)throw Error(`No WebGPU graphics adapter is available. Enable hardware acceleration and reload.`);let _=await g.requestDevice();_.addEventListener(`uncapturederror`,e=>r(e.error)),_.lost.then(e=>r(Error(`Graphics device lost. `+e.message)));let v=e.getContext(`webgpu`),y=n.has(`hdr`)&&matchMedia(`(dynamic-range: high)`).matches,b=()=>v.configure({device:_,format:y?Mr:navigator.gpu.getPreferredCanvasFormat(),alphaMode:`opaque`,toneMapping:{mode:y?`extended`:`standard`}});try{b()}catch{y=!1,b()}let S=y?Mr:navigator.gpu.getPreferredCanvasFormat(),C=Sr(_,t),w=_.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`}),T=_.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4}),E=_.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),D=(e,t)=>Tr(_,e,t),O=(e,t,n=Or)=>_.createShaderModule({label:e,code:n+`
`+t}),k=O(`geometry`,c),A=O(`weathering`,l,``),j=O(`radiance`,kr+`
`+u),ee=O(`film`,Ar),te=O(`dust`,jr);for(let e of[k,A,j,ee,te]){let t=(await e.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(t.length)throw Error(e.label+` `+t.map(e=>`line `+e.lineNum+` `+e.message).join(`
`))}function M(e,t,n=[Mr],r=`fullscreen`,i=!1,a=e,o=[]){return _.createRenderPipelineAsync({label:t,layout:`auto`,vertex:{module:a,entryPoint:r,buffers:o},fragment:{module:e,entryPoint:t,targets:n.map(e=>typeof e==`string`?{format:e}:e)},depthStencil:i?{format:Pr,depthWriteEnabled:r!==`pollen`,depthCompare:`less`}:void 0})}let ne={srcFactor:`one`,dstFactor:`one`,operation:`add`},[N,re,ie,ae,oe,se,ce,le,ue,de,fe]=await Promise.all([M(k,`shadow`,[],`caster`,!0,k,xr),M(A,`main`,[Nr,Nr],`vertex`,!0,k,xr),M(j,`shafts`),M(j,`shade`),M(te,`dust`,[{format:Mr,blend:{color:ne,alpha:ne}}],`pollen`,!0),M(ee,`temporal`),M(ee,`bloom`),M(ee,`mip`,[Nr]),M(ee,`mip`),M(ee,`meter`),M(ee,`printFilm`,[S])]),[pe,me]=await Promise.all([wr(_,i.materials,(e,t,n)=>Dr(e,n,le,D(le,{1:w,2:t}))),Cr(_,i)]),he=n.has(`ultra`)?8192:4096;function ge(e,t,n,r=1){return _.createTexture({size:[e,t],format:n,mipLevelCount:r,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING})}let _e=ge(he,he,Pr).createView(),ve=f?{buffer:_.createBuffer({size:f.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})}:null,ye=f?{6:ve}:{},be=f?ge(2048,2048,Pr).createView():null,xe=new V().makeScale(-1,1,1).setPosition(2*(d||0),0,0),P=e=>({...d==null?{}:{13:e},...f?{14:ve,15:be}:{}}),Se=d==null?[0,1]:[0,1,2],F=Se.slice().reverse(),I=Se.map(()=>{let e={buffer:_.createBuffer({size:320,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})};return{uniform:e,frustum:new an,vp:new V,eye:new L,surface:D(re,{0:e,1:T,2:pe[0],3:pe[1],4:pe[2],5:pe[3],...ye})}}),Ce=I[0].uniform,we=_.createTexture({label:`Local specular probes`,size:[384,384,12],format:Mr,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),Te=we.createView({dimension:`2d-array`});function Ee(e){let t=ge(1,1,Mr),n=t.createView(),r=ge(384,384,Pr).createView(),a=ge(384,384,Nr).createView(),o=ge(384,384,Nr).createView(),s=new sr(90,1,.055,145);s.coordinateSystem=x,s.updateProjectionMatrix();let c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(let l=0;l<12;l++){let u=new L(...c[l%6]);s.position.set(...i.probes[l<6?0:1]),s.up.set(0,+(u.y===0),u.y),s.lookAt(s.position.clone().add(u)),s.updateMatrixWorld();let d=new V().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f=new Float32Array([...d.elements,...d.clone().invert().elements,...d.elements,...h.elements,...s.position.toArray(),0,...p.toArray(),0,384,384,.055,145,2,0,0,0]),m={buffer:_.createBuffer({size:320,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})};_.queue.writeBuffer(m.buffer,0,f);let g=Er(e,[a,o],r);g.setPipeline(re),g.setBindGroup(0,D(re,{0:m,1:T,2:pe[0],3:pe[1],4:pe[2],5:pe[3],...ye})),C(g,new an().setFromProjectionMatrix(d,x),s.position),g.end(),Dr(e,we.createView({dimension:`2d`,baseArrayLayer:l,arrayLayerCount:1}),ae,D(ae,{0:m,1:w,2:r,3:_e,4:E,5:me[0],6:me[1],7:me[2],8:a,9:o,10:n,11:n,12:t.createView({dimension:`2d-array`}),...P(n)}))}}let De=D(N,{0:Ce,...f?ye:{1:T,2:pe[0]}}),Oe=D(oe,{0:Ce,1:_e,2:E}),R=new sr(57,1,.046,173);R.coordinateSystem=x;let z=new V,B=0,ke=!1,Ae=[],je;function Me(t,r){for(let e of Ae)e.destroy();Ae=[],B=0,e.width=t,e.height=r;function a(e,t,n=Mr,r=1){let i=ge(e,t,n,r);return Ae.push(i),i}let o=(e,t,n)=>a(e,t,n).createView(),s=o(Math.ceil(t/3),Math.ceil(r/3)),c=o(1,1);for(let e of F){let a=I[e],l=e===2?.58:e?n.has(`ultra`)?.6:i.reflectionScale||.4:1;a.w=Math.ceil(t*l),a.h=Math.ceil(r*l),a.color=o(a.w,a.h,Nr),a.normal=o(a.w,a.h,Nr),a.depth=o(a.w,a.h,Pr),a.result=o(a.w,a.h);let u={0:a.uniform,1:w,2:a.depth,3:_e,4:E,5:me[0]};e||(a.shafts=D(ie,u)),a.lighting=D(ae,{...u,6:me[1],7:me[2],8:a.color,9:a.normal,10:e?c:I[1].result,11:s,12:Te,...P(e===2?c:I[2]?.result)})}let l=[o(t,r),o(t,r)],u=[o(1,1),o(1,1)],d=1+Math.floor(Math.log2(Math.max(t>>2,r>>2))),f=a(t>>2,r>>2,Mr,d),p=f.createView(),m=Array.from({length:d},(e,t)=>f.createView({baseMipLevel:t,mipLevelCount:1})),h=m.slice(1).map((e,t)=>D(ue,{1:w,2:m[t]}));je={passes:[0,1].map(e=>({history:l[e],gain:u[e],accumulation:D(se,{0:Ce,1:w,2:I[0].result,3:l[1-e]}),bright:D(ce,{0:Ce,1:w,2:l[e]}),adapt:D(de,{0:Ce,1:w,4:p,5:u[1-e]}),output:D(fe,{0:Ce,1:w,2:l[e],4:p,5:u[e]})})),haze:s,mip:m,down:h}}function Ne(t,n,r,a=!1){a&&(B=0);let{width:o,height:s}=e;R.fov=t.fov||57,R.aspect=o/s,R.position.copy(t.position),R.rotation.set(t.pitch,t.yaw,t.roll||0,`YXZ`),R.updateProjectionMatrix(),R.updateMatrixWorld();let c=Fr[B%Fr.length];R.projectionMatrix.elements[8]+=c[0]*2/o,R.projectionMatrix.elements[9]+=c[1]*2/s;let l=_.createCommandEncoder();for(let[e,t]of I.entries()){t.vp.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),t.eye.copy(R.position),e===2?(t.vp.multiply(xe),t.eye.x=2*d-t.eye.x):e&&(t.vp.multiply(Ir),t.eye.y*=-1),t.frustum.setFromProjectionMatrix(t.vp,x);let i=new Float32Array([...t.vp.elements,...t.vp.clone().invert().elements,...z.elements,...h.elements,...t.eye.toArray(),n,...p.toArray(),B%64,t.w,t.h,R.near,R.far,e===2?3:e,+!!B,r,+!!y]);_.queue.writeBuffer(t.uniform.buffer,0,i)}if(f){_.queue.writeBuffer(ve.buffer,0,f);let e=Er(l,[],be);e.setPipeline(N),e.setBindGroup(0,De),C(e,null,null,`moving`),e.end()}if(!ke){let e=Er(l,[],_e);e.setPipeline(N),e.setBindGroup(0,De),C(e,null,null,`static`),e.end(),Ee(l),ke=!0}let u=0;for(let e of F){let t=I[e],n=Er(l,[t.color,t.normal],t.depth);n.setPipeline(re),n.setBindGroup(0,t.surface),u=C(n,t.frustum,t.eye),n.end(),e||Dr(l,je.haze,ie,t.shafts),Dr(l,t.result,ae,t.lighting)}if(i.particles){let e=Er(l,[I[0].result],I[0].depth,!0);e.setPipeline(oe),e.setBindGroup(0,Oe),e.draw(3,8300),e.end()}let{passes:m,mip:g,down:b}=je,S=m[B%2];Dr(l,S.history,se,S.accumulation),Dr(l,g[0],ce,S.bright);for(let e=0;e<b.length;e++)Dr(l,g[e+1],ue,b[e]);return Dr(l,S.gain,de,S.adapt),Dr(l,v.getCurrentTexture().createView(),fe,S.output),_.queue.submit([l.finish()]),z.copy(I[0].vp),B++,u}return{render:Ne,resize:Me,ready:()=>_.queue.onSubmittedWorkDone(),extended:y,gpu:[g.info.vendor,g.info.architecture,g.info.description].filter(Boolean).join(` `)}}function Rr(e){return(t=0,n=1)=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0,t+(n-t)*(e/4294967296))}var J=48e3,zr=Math.PI*2;function Br(e){let t=Rr(16775+e),n=Rr(33),r=new Float32Array(J*20),i=0,a=0,o=0;for(let e=0;e<r.length;e++){let n=t(-1,1),s=e/J;i+=(n-i)*.009,a+=(n-a)*.041,o+=(n-o)*.28;let c=.5+.22*Math.sin(s*.866)+.135*Math.cos(s*2.6);r[e]=(.29*i+.064*a+.009*o)*c}function s(e,t,n,i,a=0,o=0,s=4){let c=Math.floor(e*J),l=0;for(let e=0;e<t*48e3&&e+c<r.length;e++){let u=e/J,d=u/t;l+=zr/J*(n+a*d+o*Math.sin(u*31));let f=Math.min(1,d*56)*Math.exp(-d*s)*(1-d);r[e+c]+=i*f*(Math.sin(l)+.115*Math.sin(2.003*l))}}for(let t of[1.76,6.41,13.28,17.88]){let r=n(1560,2380);for(let i=0;i<3;i++){let a=n(.009,.032)*(e===1?.77:1),o=t+i*.184;s(o,.195,r+i*94,a,i%2?-719:605,94,1.54),s(o+.147,.28,r+i*94,a*.29,i%2?-719:605,94)}}for(let e=0;e<17;e++){let e=n(.25,19),t=n(421,828),r=n(.012,.05);s(e,.076,t,r,740),s(e+.033,.62,t*1.68,r*.34,121)}for(let e=0;e<r.length;e++)r[e]*=Math.min(1,e/(.35*J),(r.length-e)/(.5*J));return r}function Vr(e){let t=Rr(311+e),n=new Float32Array(J*.39),r=0,i=0,a=0;for(let e=0;e<n.length;e++){let o=e/J,s=t(-1,1);r+=(s-r)*.021,i+=(s-i)*.079,a+=(s-a)*.48;let c=Math.max(0,o-.081),l=Math.sin(Math.min(1,o*119)*1.57)*Math.exp(-28*o)+.52*Math.sin(Math.min(1,c*90)*1.57)*Math.exp(-32*c);n[e]=(.78*r+.242*i+.078*a)*l}return n}function Hr(){let e,t,n,r,i=!1;function a(...t){let n=e.createBuffer(t.length,t[0].length,J);return t.forEach((e,t)=>n.copyToChannel(e,t)),n}function o(n,r=!1){let i=e.createBufferSource();i.buffer=n,i.loop=r,i.connect(t),i.start()}return{start(){window.AudioContext&&(e||(e=new AudioContext,t=e.createGain(),t.connect(e.destination),t.gain.value=i?0:.8,n=[1,2,3,4].map(e=>a(Vr(e))),r=[40,41,42,43].map(e=>a(Ur(e))),o(a(Br(0),Br(1)),!0)),e.resume())},mute(){i=!i,e&&t.gain.setTargetAtTime(i?0:.8,e.currentTime,.05)},stop(){e?.suspend()},walk(e,t){n&&o((t?r:n)[e%n.length])}}}function Ur(e){let t=Rr(e),n=new Float32Array(J*.7),r=0;for(let e=0;e<n.length;e++){let i=e/J;r+=(t(-1,1)-r)*(.16+.09*Math.cos(15*i)),n[e]=r*.26*Math.min(i*12,1)*Math.exp(-7*i)}for(let e=0;e<25;e++){let e=Math.floor(t(.03,.32)*J),r=t(190,1100);for(let t=0;t<J*.19;t++){let i=t/J;n[e+t]+=.016*Math.sin(6.283*r*i*(1+1.6*i))*Math.exp(-42*i)}}return n}function Wr(e,t){let n=document.querySelector(`#status`),r=document.createElement(`strong`),i=document.createElement(`small`);n.setAttribute(`aria-live`,`off`),n.hidden=!0,n.append(r,` fps`,i);let a=t?`details`:`fps`,o,s,c,l=0;function u(){n.hidden=a===`hidden`||s===void 0,n.hidden||(r.textContent=s,i.textContent=a===`details`?`\n${e.width} × ${e.height}\n${Math.round(c/1e3)}k triangles`:``)}function d(){o=void 0,l=0}return document.addEventListener(`visibilitychange`,d),{reset:d,cycle(){a={fps:`details`,details:`hidden`,hidden:`fps`}[a],u()},sample(e,t){if(o===void 0){o=e;return}l++;let n=e-o;n<500||(s=Math.round(l*1e3/n),c=t,u(),o=e,l=0)}}}function Gr(e,t){let n=new URLSearchParams(location.search),r=document.querySelector(`canvas`),i=document.querySelector(`button`),a=matchMedia(`(pointer:coarse)`).matches,o=new Set,s=new Map,c=!1,l=0,u=0,d=!1,f=!1;function p(e){if(f)return;f=!0,console.error(e);let t=document.querySelector(`#error`);t.hidden=!1,t.textContent=e.message,i.textContent=`Unable to open`,window.failed=e.message}async function m(){let{player:m,cells:h,config:g,studio:_,update:v,action:y}=await t(),b=await Lr(r,h,n,p,g),x=Wr(r,n.has(`stats`)),S=Math.min(1,Math.max(.25,Number(n.get(`scale`))||1));function C(){x.reset();let e=Math.min(devicePixelRatio,3840/innerWidth,2160/innerHeight)*S;b.resize(Math.max(16,Math.round(innerWidth*e)),Math.max(16,Math.round(innerHeight*e)))}if(C(),addEventListener(`resize`,C),n.has(`capture`)){document.body.classList.add(`playing`),window.studio={engine:b,player:m,canvas:r,..._?.()};return}a&&(document.querySelector(`#controls`).textContent=y?`Left to move · Right to look · Tap to push · Three fingers to pause`:`Drag left to walk · Drag right to look · Tap with three fingers to pause`);let w=Hr();function T(){document.pointerLockElement===r&&document.exitPointerLock(),w.stop(),d=!1,c=!1,o.clear(),s.clear(),l=u=0,document.body.classList.remove(`playing`),i.textContent=y?`Resume`:`Resume walk`}function E(){c=!0,document.body.classList.add(`playing`),r.focus(),w.start(),a||r.requestPointerLock?.()?.catch(()=>{document.querySelector(`#controls`).textContent=`Drag to look · WASD to walk`})}i.onclick=E,r.addEventListener(`click`,()=>{!a&&!c&&E()}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement||T()}),addEventListener(`blur`,T),addEventListener(`keydown`,e=>{e.code===`Escape`&&T(),e.code===`KeyM`&&!e.repeat&&w.mute(),e.code===`Enter`&&!c&&!e.target.closest(`a, button`)&&E(),e.code===`KeyP`&&!e.repeat&&x.cycle(),e.code===`KeyR`&&!e.repeat&&(S=S===1?.75:1,C()),c&&e.code===`Space`&&!e.repeat&&y?.(),c&&o.add(e.code)}),addEventListener(`keyup`,e=>o.delete(e.code)),addEventListener(`mousemove`,e=>{c&&(document.pointerLockElement||d)&&m.turn(e.movementX,e.movementY)}),r.onpointerdown=e=>{e.pointerType===`mouse`?(c&&e.button===0&&(document.pointerLockElement?y?.():y?.(e.x,e.y)),d=!0):c&&(r.setPointerCapture(e.pointerId),s.set(e.pointerId,{x:e.x,y:e.y,move:e.x<innerWidth*.5,x0:e.x,y0:e.y,start:e.timeStamp}),s.size>=3&&T())},r.onpointermove=e=>{let t=s.get(e.pointerId);t&&(t.move?(l=(e.x-t.x)/55,u=(e.y-t.y)/55):(m.turn((e.x-t.x)*2,(e.y-t.y)*2),t.x=e.x,t.y=e.y))},r.onpointercancel=r.onpointerup=e=>{let t=s.get(e.pointerId);c&&t&&e.type===`pointerup`&&e.timeStamp-t.start<330&&Math.hypot(e.x-t.x0,e.y-t.y0)<10&&y?.(e.x,e.y),t?.move&&(l=u=0),s.delete(e.pointerId),d=!1};let D=e=>Number(o.has(e)),O=performance.now();function k(e){if(f)return;let t=Math.min(.1,(e-O)/1e3);O=e;let n=e*.001;if(c){let e=D(`KeyD`)-D(`KeyA`)+l,n=D(`KeyS`)-D(`KeyW`)+u;m.turn(850*t*(D(`ArrowRight`)-D(`ArrowLeft`)),800*t*(D(`ArrowDown`)-D(`ArrowUp`)));let r=Math.floor(m.stride/Math.PI);m.step(t,{x:e,z:n,fast:D(`ShiftLeft`)||D(`ShiftRight`),low:D(`KeyC`)}),r!==Math.floor(m.stride/Math.PI)&&w.walk(r,m.swimming)}v?.(n,t);let r=b.render(m.pose(n),n,t);x.sample(e,r),requestAnimationFrame(k)}i.textContent=e,i.disabled=!1,requestAnimationFrame(k)}m().catch(p)}var Kr=new L;function qr(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Kr.copy(t),Kr[r]=0,Kr.normalize();let l=.5*o/(o+s),u=1-Kr.angleTo(e)/c;return Math.sign(Kr[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Jr=class e extends on{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=qr(m,c,`z`,`y`,i,n),f[a+1]=1-qr(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-qr(m,c,`z`,`y`,i,n),f[a+1]=1-qr(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-qr(m,c,`x`,`z`,i,e),f[a+1]=qr(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-qr(m,c,`x`,`z`,i,e),f[a+1]=1-qr(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-qr(m,c,`x`,`y`,i,e),f[a+1]=1-qr(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=qr(m,c,`x`,`y`,i,e),f[a+1]=1-qr(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Y={paint:0,stone:1,teak:2,glaze:3,steel:4,leaf:5,bark:6,vinyl:7,ball:8,ring:9,light:10,print:11,deck:12,pot:13,rubber:14,towel:15,mosaic:16,mirror:17,shark:19,display:20},Yr=(...e)=>new L(...e),X=Math.PI,Xr=2*X,Zr=Yr(0,1,0),Qr=new on,$r=new In,ei=new Ln(1,28,18),ti=Yr(),ni=Yr(),ri=new mt,ii=new Te,ai=(e,t,n)=>new V().compose(Yr(...e),t?.isQuaternion?t:new I().setFromEuler(new Ke(...t)),Yr(...n)),oi=class{constructor(e){this.kind=e,this.vertices=new Float32Array(12288),this.indices=new Uint32Array(2048),this.bounds=new ht,this.count=this.size=0}append(e,t,n,r,i){let{position:a,normal:o,uv:s}=e.attributes,c=this.count,l=e.index?.count??a.count;if((c+a.count)*12>this.vertices.length){let e=new Float32Array(Math.max(this.vertices.length*2,(c+a.count)*12));e.set(this.vertices),this.vertices=e}if(this.size+l>this.indices.length){let e=new Uint32Array(Math.max(this.indices.length*2,this.size+l));e.set(this.indices),this.indices=e}ii.getNormalMatrix(t),ri.setHex(n).convertLinearToSRGB();let u=this.vertices;for(let e=0;e<a.count;e++){ti.fromBufferAttribute(a,e).applyMatrix4(t),ni.fromBufferAttribute(o,e).applyNormalMatrix(ii),this.bounds.expandByPoint(ti);let n=this.count++*12;ti.toArray(u,n),ni.toArray(u,n+3),u[n+6]=s.getX(e),u[n+7]=s.getY(e),ri.toArray(u,n+8),u[n+11]=r+32*i}for(let t=0;t<l;t++)this.indices[this.size++]=c+(e.index?e.index.array[t]:t)}finish(){return{kind:this.kind,bounds:this.bounds,vertices:this.vertices.subarray(0,this.count*12),indices:this.indices.subarray(0,this.size)}}},si=class{batches=new Map;solids=[];slot=0;frame=new V;group(e,t,n,r=[1,1,1]){let i=this.frame;this.frame=i.clone().multiply(ai(e,t,r)),n(),this.frame=i}solid(e,t,n,r){let i=new ht(Yr(e-n/2,0,t-r/2),Yr(e+n/2,1,t+r/2)).applyMatrix4(this.frame),a=i.getCenter(Yr()),o=i.getSize(Yr());this.solids.push({x:a.x,z:a.z,w:o.x,l:o.z})}mesh(e,t,n,r=0,i=[],a=[1,1,1]){let o=this.frame.clone().multiply(ai(t,i,a)),s=this.slot?`moving`:[Y.print,Y.display].includes(r)?`noncasting`:`static`,c=s===`moving`?s:[s,Math.floor(o.elements[12]/4),Math.floor(o.elements[14]/4)].join(`/`),l=this.batches.get(c);l||this.batches.set(c,l=new oi(s)),l.append(e,o,n,r,this.slot)}box(e,t,n,r=0,i=[],a=0){a?this.mesh(new Jr(...t,1,a),e,n,r,i):this.mesh(Qr,e,n,r,i,t)}oval(e,t,n,r=0,i=[]){this.mesh(ei,e,n,r,i,t)}tube(e,t,n,r=0,i=10,a=e.length*4){let o=new _n(e.map(e=>Yr(...e)));this.mesh(new zn(o,a,t,i,!1),[0,0,0],n,r)}rod(e,t,n,r,i=0,a=n,o=14){let s=Yr(...e),c=Yr(...t).sub(s),l=new I().setFromUnitVectors(Zr,c.clone().normalize());this.mesh(new sn(a,n,c.length(),o),s.addScaledVector(c,.5).toArray(),r,i,l)}hoop(e,t,n,r,i=0,a=[],o=48){this.mesh(new Rn(t,n,14,o),e,r,i,a)}lathe(e,t,n,r=0,i=36){this.mesh(new Fn(t.map(e=>new F(...e)),i),e,n,r)}sheet(e,t,n,r,i=[],a=Y.print,o=0,s=1){let c=$r.clone(),l=c.attributes.uv;for(let e=0;e<4;e++)l.setXY(e,(o+l.getX(e))/s,(r+1-l.getY(e))/8);this.mesh(c,e,0xffffff,a,i,[t,n,1])}finish(){return{cells:Array.from(this.batches.values(),e=>e.finish()),solids:this.solids}}};function ci(e,t,n){let r=[],i=[],a=[];for(let o=0;o<=t;o++)for(let s=0;s<=e;s++){let c=s/e,l=o/t,u=o*(e+1)+s;r.push(...n(c,l)),i.push(c,l),s<e&&o<t&&a.push(u,u+1,u+e+1,u+1,u+e+2,u+e+1)}let o=new Xt;return o.setAttribute(`position`,new G(r,3)),o.setAttribute(`uv`,new G(i,2)),o.setIndex(a),o.computeVertexNormals(),o}var li=48673,ui=[-.93,.71,.35],di={x:4.5,z:9,depth:1.4},fi=[[-1,7.13],[1,-6.46],[-1,-5.9]],pi=.36,mi=.238,hi=[-3.88,1.65,9.85],gi=14.04,_i={maps:[{w:144,h:160,origin:[-7.2,.112,-12],u:[21.6,0,0],v:[0,0,24],n:[0,1,0]},{w:96,h:40,origin:[-7.2,.09,-11.93],u:[14.4,0,0],v:[0,6,0],n:[0,0,1]},{w:96,h:40,origin:[-7.2,.09,11.93],u:[14.4,0,0],v:[0,6,0],n:[0,0,-1]},{w:60,h:120,origin:[-4.5,-1.38,-9],u:[9,0,0],v:[0,0,18],n:[0,1,0]}],volume:{dims:[25,8,27],min:[-7,0,-11.9],max:[14,5.8,11.9]}},vi=[[0,0],[144,0],[144,40],[144,80]],{sin:yi,cos:bi,pow:xi}=Math,Si=[5535264,4485669,7441956,3430186,3170357,6916410,2581043,6324525];function Ci(e,t,n,r,i){for(let a=0;a<i;a++){let o=a*2.4+t(-.3,.3),s=(a+.5)/i,c=n*(1-s*.61)*t(.88,1.1),l=r*(.2+s)*t(.77,1.02),u=t(.112,.187)*Math.sqrt(n),d=[0,c*.44,l*.29],f=t(-.68,.68);e.group([0,0,0],[0,o,0],()=>{e.rod([0,-.13,t(.01,.16)],d,.015,8163644,Y.paint,.009,6);let n=Array.from({length:3},()=>[t(.2,.84),t()<.5?1:-1]),r=ci(6,26,(e,t)=>{let r=e*2-1,i=u*xi(yi(t*X),.64)*(1+.055*yi(29*t));for(let[e,a]of n)a*r>.55&&Math.abs(e-t)<.02&&(i*=.31);return[i*r+t*t*.13*f,d[1]+c*.56*t+yi(t*X)*l*.32+i*(.29*r*r+r*f+.12*yi(t*24+r)),d[2]+l*t*.71]});e.mesh(r,[0,0,0],Si[Math.floor(t(0,Si.length))],Y.leaf)})}}function wi(e,t,n,r,i,a,o){let s=n+t(-.65,.65),c=r+t(-.6,.6);e.rod([n,-.22,r],[s,i,c],i*.034,0xd6c3ac,Y.bark,i*.019);for(let n=0;n<o;n++){let r=a*t(.69,1.12),l=2.4*n+t(-.3,.3),u=1-n/o*1.8,d=e=>Yr(0,r*(yi(2.3*e)*.48+e*u-.54*e*e),e*r);e.group([s,i,c],[0,l,0],()=>{let n=Array.from({length:6},(e,t)=>d(t/5).toArray());e.tube(n,.018,7831597,0,4,8);let i=o>10?27:15,a=Si[Math.floor(t(0,Si.length))];for(let n=1;n<=i;n++)for(let o of[-1,1]){let s=.058+.925*(n+t(-.4,.4))/i,c=d(s),l=r*t(.147,.282)*yi(X*(s*.75+.22))**.58,f=t(.59,1.3),p=t(.2,.72),m=ci(1,4,(e,t)=>{let n=(e-.5)*r/i*1.28*(1-t**3);return[o*t*l,c.y+l*(.34*t-f*t*t)+n*(u-t),c.z+p*l*t+n]});e.mesh(m,[0,0,0],a,Y.leaf)}})}}function Ti(e,t,n,r,i,a=0){let o=Rr(li+Math.floor(t*100+n*53)+a);e.solid(t,n,.81,.81),e.group([t,.09,n],[0,o(0,Xr),0],()=>{e.lathe([0,0,0],[[.01,0],[.28,0],[.32,.018],[.418,.24],[.432,.38],[.409,.51],[.36,.61],[.355,.64],[.324,.64],[.32,.565]],0xf0e0cf,Y.pot),e.rod([0,.54,0],[0,.577,0],.33,3482138),e.hoop([0,.638,0],.34,.011,0xf6ede0,Y.stone,[X/2,0,0]),e.group([0,.565,0],[],()=>Ci(e,o,r,i,17))})}function Ei(e){let t=Rr(li);e.box([-14,-.27,0],[13,.3,48],6583860),e.box([-18.8,1.48,0],[.38,3.4,42],0xdbcba4,Y.stone);for(let t of[-17,17])e.box([-13,1.9,t],[13,4,.45],0xd8cb9f,Y.stone);for(let n=0;n<15;n++){let r=-15+n*2.1+t(-.8,.8);wi(e,t,t(-17,-12.5),r,t(4.4,10.8),t(2.6,4),12)}for(let[n,r,i]of[[-9.3,-9.8,5.1],[-10,-4.8,6.55],[-10.4,2,4.5],[-9.6,10.2,6.4]])wi(e,t,n,r,i,3.18,14);for(let n=0;n<42;n++){let n=t(-15.4,-8.75),r=t(-14,14);e.group([n,-.1,r],[0,t(0,Xr),0],()=>Ci(e,t,t(1.7,4.12),t(1.1,1.72),11))}for(let n=0;n<19;n++)e.group([t(-20,-18.99),2.1,n*1.84-17],[0,t(0,Xr),0],()=>Ci(e,t,t(3.2,6.4),1.69,9));for(let n=0;n<24;n++){let r=-12+n+t(-.45,.45);wi(e,t,t(-9.2,-8.06),r,t(.41,1.08),t(.8,1.29),7)}}var Z=1382683,Q=3554370,Di=0xb0b5b9,Oi=6910583,ki=0xd66027,Ai=0xffeee2;function ji(e,t){e.group([8.86,.09,t],[],()=>{e.solid(0,0,2.24,1.018);for(let t of[-.84,.85])e.rod([t,.055,-.464],[t,.055,.464],.056,Z);e.box([0,.14,0],[2.24,.16,.94],Q,0,[],.063),e.box([.165,.208,0],[1.86,.039,.638],Z,Y.rubber,[],.018),e.box([-.867,.237,0],[.517,.208,.91],Z,0,[],.086);for(let t of[-1,1]){e.box([.158,.217,.405*t],[1.82,.071,.149],Oi,0,[],.024),e.box([.158,.258,.343*t],[1.72,.008,.011],0xd9dce1);for(let n=0;n<36;n++)e.box([n*.046-.647,.258,.403*t],[.023,.005,.07],Q);e.box([-.693,.703,.427*t],[.139,1.173,.105],Q,0,[0,0,-.24],.038),e.box([-.693,.704,.481*t],[.06,1.086,.007],Oi,0,[0,0,-.24]),e.tube([[-.64,1.177,.432*t],[-.52,1.09,.448*t],[-.28,1.05,.451*t],[.046,1.021,.451*t],[.168,.952,.444*t]],.041,Z),e.rod([-.27,1.05,.45*t],[-.173,1.041,.45*t],.044,Di,Y.steel),e.box([-.585,1.214,.376*t],[.178,.146,.196],Z,0,[],.037),e.rod([-.585,1.28,.376*t],[-.585,1.293,.376*t],.065,526345)}e.box([-.612,1.169,0],[.231,.18,.899],Q,0,[],.04),e.rod([-.38,1.151,-.375],[-.38,1.151,.375],.028,Z),e.rod([-.38,1.16,0],[-.38,1.2,0],.036,0xec3939),e.group([-.681,1.438,0],[0,X/2,0],()=>{e.box([0,0,0],[.598,.408,.102],Z,0,[-.354,0,0],.035),e.sheet([0,.022,.055],.522,.226,3,[-.354,0,0],Y.display);for(let t=-4;t<=4;t++)e.oval([t*.05,-.122,.096],[.015,.01,.01],t===0?ki:Oi)})})}function Mi(e,t){e.group([8.6,.09,t],[],()=>{e.solid(0,0,1.41,.729);for(let t of[-.549,.54]){e.rod([t,.062,-.334],[t,.062,.334],.046,Q);for(let n of[-.302,.302])e.rod([t,.017,n],[t,.083,n],.052,Z)}e.box([0,.117,0],[1.201,.107,.116],Z,0,[],.027),e.rod([-.48,.39,-.042],[-.48,.39,.042],.272,Di,Y.steel,.272,48),e.rod([-.48,.39,-.049],[-.48,.39,.049],.241,Q,0,.241,48);for(let t of[-1,1])e.hoop([-.48,.39,t*.048],.207,.007,ki),e.rod([-.57,.15,t*.078],[-.413,.748,t*.078],.037,Q),e.rod([.063,.4,t*.123],[.146*t,.4+t*.164,t*.131],.021,Di,Y.steel),e.box([.146*t,.4+t*.164,.181*t],[.122,.031,.13],Z);e.rod([.066,.392,-.12],[.066,.392,.12],.151,Z),e.rod([.396,.15,0],[-.41,.73,0],.061,Q),e.rod([.016,.152,0],[.237,.807,0],.067,Q),e.rod([.234,.762,0],[.297,1.001,0],.035,Di,Y.steel),e.oval([.299,.99,0],[.191,.056,.119],Z),e.rod([-.401,.616,0],[-.518,1.116,0],.037,Di,Y.steel),e.tube([[-.28,1.17,-.309],[-.534,1.144,-.322],[-.601,1.104,0],[-.534,1.144,.322],[-.28,1.17,.309]],.029,Z),e.rod([-.581,1.101,0],[-.604,1.223,0],.022,Q),e.box([-.6,1.26,0],[.051,.14,.21],Z,0,[0,0,-.56],.018),e.group([-.569,1.281,0],[0,X/2,0],()=>{e.sheet([0,0,0],.175,.08,3,[-.56,0,0],Y.display)})})}function Ni(e,t,n,r){e.group([t,.09,n],[0,r,0],()=>{e.solid(0,0,3.19,.812);for(let t of[-1.42,1.42])e.box([t,.071,0],[.125,.136,.804],Q),e.box([t,.583,0],[.086,1.113,.119],Oi,0,[-.288,0,0]);for(let t=0;t<3;t++){let n=.301+t*.375,r=.15-t*.181;for(let t of[-1,1])e.box([0,n,r+.131*t],[3.14,.07,.122],Q,0,[-.2,0,0]);for(let i=0;i<10;i++){let a=(i-4.5)*.308,o=.117-.019*t+.004*Math.floor(i*.5);e.rod([a,n+o+.024,r-.218],[a,n+o+.024,r+.218],.024,Di,Y.steel);for(let s of[-1,1]){e.rod([a,n+o+.024,r+.093*s],[a,n+o+.024,r+.215*s],o,Z,0,o,8),e.rod([a,n+o+.024,r+.215*s],[a,n+o+.024,r+.218*s],o*.67,Q,0,o*.67,8);let c=10-t*5+Math.floor(i/2);e.sheet([a,n+o+.024,r+.219*s],o*1.02,o*1.02,6+Math.floor(c/8),[0,s===1?0:X,0],Y.print,c%8,8)}}}})}function Pi(e){e.box([10.75,-.012,0],[7.1,.204,24],4473665,Y.rubber),e.box([7.179,.093,0],[.05,.016,24],Di,Y.steel),e.box([10.8,4.47,0],[7.32,.724,24],Ai,Y.teak);for(let t of[-1,1])e.box([10.68,2.16,12.143*t],[7.41,4.32,.286],0xffffff,Y.stone),Ti(e,8.13,10.99*t,2.56,1.016),e.sheet([10.94,3.1,11.978*t],3.31,.8275,4,[0,t<0?0:X,0]);e.box([14.29,2.12,0],[.27,4.24,24],Ai,Y.teak);for(let t=0;t<12;t++){let n=(t-5.5)*1.8;e.box([gi+.022,1.954,n],[.044,3.16,1.794],0xffffff,Y.mirror),e.box([14.027,1.954,n+.898],[.043,3.18,.014],Oi,Y.steel)}for(let t of[.34,3.596])e.box([14.006,t,0],[.166,.12,21.7],Z),e.box([13.92,t,0],[.015,.023,21.65],0xffbd69,Y.light);for(let t=-11;t<12;t+=2)for(let n of[8.58,11.984])e.rod([n,4.09,t],[n,4.111,t],.156,Z),e.rod([n,4.082,t],[n,4.09,t],.116,0xffdc9b,Y.light);for(let t of[-5.64,-4.06,-2.48,-.9])ji(e,t);for(let t of[1.51,3,4.49,5.98])Mi(e,t);Ni(e,9.47,-9.42,0);for(let t of[-5.98,-2.29])Ni(e,13.275,t,-X/2);for(let t of[-6.06,-2.76,2.7]){e.solid(11.53,t,1.71,.657);for(let n of[-.616,.625])e.box([11.53+n,.161,t],[.098,.142,.635],Q),e.box([11.53+n,.309,t],[.085,.411,.116],Oi);e.box([11.53,.43,t],[1.529,.082,.148],Q),e.box([12.11,.54,t],[.409,.128,.483],Z,0,[],.055),e.box([11.252,.64,t],[1.225,.143,.496],Z,0,[0,0,-.166],.052),e.rod([11.753,.518,t-.147],[11.753,.518,t+.147],.06,Q),e.rod([11.753,.518,t-.152],[11.753,.518,t+.152],.035,Di,Y.steel,.035,6),e.rod([11.42,.416,t],[10.894,.65,t],.032,Oi);for(let n of[-1,1]){e.box([11.247,.661,t+n*.243],[1.126,.006,.009],Oi,0,[0,0,-.166]);for(let r of[10.914,12.155])e.box([r,.147,t+n*.281],[.115,.161,.121],Z,0,[],.01)}}for(let[t,n,r]of[[12.28,3.22,8957867],[11.95,-5.58,0xbf744d],[8.299,8.114,0xe9e2cc]])e.lathe([t,.09,n],[[0,0],[.044,0],[.049,.01],[.049,.21],[.041,.233],[.027,.24],[.027,.248]],r),e.rod([t,.338,n],[t,.373,n],.031,Z),e.rod([t,.334,n],[t,.338,n],.033,Di,Y.steel),e.hoop([t,.371,n],.023,.005,Z);for(let t=0;t<3;t++){let n=8.82+t*1.74,r=[2385e3,0xaa5538,5461097][t];e.box([n,.105,8.72],[.829,.028,2.021],r,Y.rubber,[],.012),e.rod([n-.421,.193,9.73],[n+.421,.193,9.73],.101,r,Y.rubber,.101,32),e.oval([13.18,.541,7.59+t*1.17],[.45,.45,.45],r,Y.vinyl),e.solid(13.18,7.59+t*1.17,.8,.8)}}var Fi=2698028,Ii=0xd0d6db,Li=0xfffdfa,Ri=0xf2cd9e;function zi(e,t,n,r,i=0,a=!1){e.group([t,.09,n],[0,i,0],()=>{e.solid(0,0,r,.54);let t=Math.floor(r/.075);for(let n=0;n<t;n++)e.box([(n+.5)*r/t-r/2,.411,0],[r/t-.008,.083,.55],Ri,Y.teak);for(let t=0;t<=Math.ceil(r/1.5);t++){let n=(r-.38)*(t/Math.ceil(r/1.5)-.5);for(let t of[-1,1])e.box([n,.186,.19*t],[.064,.37,.061],0xc2aba2,Y.teak);e.box([n,.34,0],[.073,.08,.55],4407090)}if(a){for(let t=0;t<3;t++){let n=r*.22+.015*Math.sin(t*12);e.box([n,.5+t*.084,.025],[.54,.09,.406],Li,Y.towel,[0,.036*t,0],.04),e.box([n-.135,.499+t*.084,.227],[.032,.068,.005],804956,Y.towel)}Bi(e,-r*.22,.46,.25,.432)}})}function Bi(e,t,n,r,i){let a=ci(36,26,(e,t)=>{let n=X*Math.min(.5,t*4),r=e-.5;return[r*(.5-.21*t)+.03*Math.sin(4*t),t*i+.035*Math.sin(r*6)*(1-t)**5+.02*Math.sin(t*31)*r,.075*Math.cos(n)+(.026*Math.sin(e*18)+.016*Math.sin(39*e+t*3))*(.96-t*.57)]});e.mesh(a,[t,n-i,r],Li,Y.towel)}function Vi(e,t,n){let r=pi*2,i=e=>mi-.33*e,a=1848122;e.group([di.x*t,0,n],[0,t<0?0:X,0],()=>{for(let t of[-1,1]){let n=t*pi;e.solid(-.16,n,.94,.068),e.lathe([-.604,.09,n],[[.01,0],[.091,0],[.091,.011],[.086,.017],[.055,.029],[.042,.043],[.041,.079],[.026,.081]],Ii,Y.steel),e.hoop([-.604,.098,n],.09,.004,Fi,0,[X/2,0,0],32);for(let t of[0,2*X/3,4*X/3]){let r=-.604+.073*Math.cos(t),i=n+.073*Math.sin(t);e.rod([r,.107,i],[r,.116,i],.009,0xa5aeaf,Y.steel,.009,6)}e.tube([[-.604,.14,n],[-.604,.57,n],[-.576,.774,n],[-.438,.934,n],[-.258,.984,n],[-.068,.942,n],[.066,.81,n],[.121,.588,n],[.179,.22,n],[mi,0,n],[i(-.49),-.49,n],[i(-.945),-.945,n],[.578,-1.055,n],[.539,-1.132,n],[.425,-1.16,n],[.05,-1.16,n]],.029,Ii,Y.steel,20,94),e.rod([.004,-1.16,n],[.082,-1.16,n],.062,a,Y.rubber,.038,20),e.rod([.067,-1.16,n],[.096,-1.16,n],.04,Ii,Y.steel,.04,24)}for(let t=0;t<4;t++){let n=-.068-t*.285,o=i(n);e.box([o,n,0],[.199,.056,r-.038],Ii,Y.steel,[],.012),e.box([o,n+.03,0],[.167,.013,r-.089],a,Y.rubber,[],.005);for(let t=-3;t<=3;t++)e.box([o+t*.021,n+.038,0],[.01,.005,r-.102],5399656,Y.rubber);for(let t of[-1,1]){let r=t*pi;e.rod([o,n,t*(pi-.04)],[o,n,r+t*.025],.042,Ii,Y.steel,.042,16),e.rod([o,n,r+t*.024],[o,n,r+t*.039],.02,0xa8aeae,Y.steel,.02,6),e.rod([o+.097,n,r*.79],[o+.102,n,r*.79],.009,4608852,Y.steel,.009,10)}}})}function Hi(e,t,n,r){e.box([t,n,r],[.078,.43,.155],Fi,Y.steel);for(let i of[-1,1])e.box([t,n+i*.218,r],[.074,.02,.143],0xffc888,Y.light)}function Ui(e){for(let t of[-1,1]){e.box([t*5.85,-.07,0],[2.7,.32,24],Li,Y.deck),e.box([0,-.07,t*10.5],[9,.32,3],Li,Y.deck),e.box([t*4.58,-.7,0],[.16,1.39,18],8771031,Y.mosaic),e.box([0,-.7,t*9.08],[9,1.4,.16],8771031,Y.mosaic);for(let n=0;n<18;n++)e.box([t*4.674,.072,n-8.5],[.36,.064,.995],0xfff4e0,Y.stone,[],.008),n>=9||e.box([n-4,.072,t*9.174],[.995,.064,.36],0xfff4e0,Y.stone,[],.008);for(let n=0;n<6;n++)e.box([t*(4.92+n*.014),.091,0],[.007,.002,18.98],6311735),e.box([0,.091,t*(9.42+n*.014)],[9.84,.002,.007],6311735)}e.box([0,-1.46,0],[9,.12,18],6601918,Y.mosaic);for(let[t,n]of fi)Vi(e,t,n)}function Wi(e){for(let t=-12;t<=12;t+=4){e.box([-.14,5.74,t],[14.66,.64,.25],Li,Y.teak),e.box([-.14,5.444,t],[14.66,.084,.286],Ri,Y.teak);for(let n of[-6.97,6.97]){e.box([n,5.7,t],[.47,.72,.296],Fi,Y.steel);for(let r of[-.115,.115])for(let i of[5.52,5.88])e.rod([n+r,i,t-.165],[n+r,i,t+.165],.031,0xc9baa2,Y.steel,.031,6)}e.box([-7.175,2.79,t],[.216,5.63,.204],Fi,Y.steel),e.box([6.91,2.35,t],[.56,4.66,.58],Li,Y.stone),e.solid(6.91,t,.56,.58),Math.abs(t)<12&&Hi(e,6.596,2.37,t)}for(let[t,n]of[[-4.99,4.56],[4.79,4.8]]){e.box([t,6.25,0],[n,.24,24],5716776);for(let r=0;r<n/.102;r++)e.box([t-n/2+.053+r*.102,6.06,0],[.07,.15,24],r%3?Li:Ri,Y.teak)}for(let t of[-2.71,2.39])e.box([t,6.085,0],[.12,.28,24],Ri,Y.teak);for(let t of[-2.6,-.14,2.3])e.box([t,6.16,0],[.056,.16,24],Fi,Y.steel);for(let t=-11;t<12;t+=1)e.box([-.14,6.16,t],[4.95,.079,.049],Fi,Y.steel);for(let t=-11;t<12;t++)e.box([-7.19,3.05,t],[.078,6.1,.052],Fi,Y.steel);for(let t of[.155,4.11,5.62])e.box([-7.16,t,0],[.147,.119,24],Fi,Y.steel);e.box([6.91,5.12,0],[.566,1.982,24],Li,Y.stone),e.box([6.91,4.108,0],[.61,.05,24],9469798)}function Gi(e){e.box([0,3,-12.13],[14.4,6.25,.26],Li,Y.glaze),e.box([0,3,12.13],[14.4,6.25,.26],Li,Y.stone);for(let t of[-11.97,11.97])e.box([0,.183,t],[14.4,.181,.06],0xac8663,Y.steel);e.sheet([0,3.36,-11.936],6.08,1.52,0),e.sheet([0,3.307,-11.982],6.08,1.52,1),e.rod([4.92,3.48,-11.985],[4.92,3.48,-11.843],.486,Fi,0,.486,64),e.rod([4.92,3.48,-11.842],[4.92,3.48,-11.822],.446,0xfff6df,0,.446,64);for(let t=0;t<60;t++){let n=X*t/30;e.box([4.92+.38*Math.sin(n),3.48+.38*Math.cos(n),-11.814],[t%5?.008:.026,t%5?.033:.085,.009],Fi,0,[0,0,-n])}for(let[t,n]of[[-1.02,.135],[.8,.178],[2.7,.205]])e.box([4.92+n*Math.sin(t),3.48+n*Math.cos(t),-11.797+n*.12],[t===2.7?.009:.028,n*2,.009],t===2.7?0xe5512d:Fi,0,[0,0,-t]);e.rod([4.92,3.48,-11.82],[4.92,3.48,-11.745],.036,Fi),zi(e,0,-11.21,5.2,0,!0);for(let t of[-1,1]){e.box([t*4.72,1.96,-11.955],[1.46,.185,.09],Ri,Y.teak);for(let n=-1;n<=1;n++)e.rod([t*4.72+n*.49,1.96,-11.937],[t*4.72+n*.49,2,-11.801],.024,Ii,Y.steel),n!==t&&Bi(e,t*4.72+n*.49,2.02,-11.805,1.05+n*.12);Ti(e,t*5.85,-10.72,3.34,1.41),Ti(e,t*5.43,10.81,2.76,1.29)}for(let t of[-1,1])for(let n of[-3,3])e.sheet([n,.106,9.176*t],.701,.175,5,[-X/2,0,t>0?0:X]);e.box([0,2.22,11.93],[6,4.42,.15],6374957,Y.teak);for(let t=-30;t<=30;t++)e.box([t*.098,2.22,11.806],[.062,4.42,.103],Li,Y.teak);e.box([0,1.51,11.727],[2.635,2.89,.076],Fi);for(let t of[-1,1]){let n=t*.612;e.box([n,1.48,11.642],[1.21,2.77,.123],1528920,Y.glaze);for(let t=0;t<19;t++)e.box([n,.27+t*.129,11.555],[1.032,.083,.07],2317143,0,[.38,0,0]);e.rod([t*.193,1.06,11.454],[t*.193,1.72,11.454],.024,0xffbf79,Y.steel);for(let n of[1.11,1.67])e.rod([t*.193,n,11.454],[t*.193,n,11.58],.02,Ii,Y.steel)}e.box([0,3.471,11.709],[2.94,.512,.091],1391680),e.sheet([0,3.471,11.65],3.19,.7975,2,[0,X,0]),e.solid(0,11.8,6,.6);for(let t of[-3.98,3.98])e.hoop([t,1.829,11.81],.405,.105,0xf85724,Y.ring),e.box([t,2.318,11.898],[.12,.126,.2],Ii,Y.steel)}function Ki(){let e=new si;Ui(e),Wi(e),Gi(e);for(let t of[-4,3.8])zi(e,-6.483,t,3.61,X/2,!0);for(let t of[-7.42,-.43,7.42])Ti(e,-6.38,t,t===7.42?1.48:2.19,1.03);return Pi(e),Ei(e),e.finish()}var{clamp:qi}=Se,{sin:Ji,cos:Yi}=Math,Xi=1.4,Zi={shark:{radius:1.046,lift:.121,mass:3.6,heave:7.4,righting:5.8},ring:{radius:.633,lift:.055,mass:1.8,heave:8.8,righting:7.4},duck:{radius:.244,lift:.026,mass:.48,heave:11.6,righting:8.5},ball:{radius:1,lift:.505,mass:1,heave:9.7,righting:0}},Qi=[[-.831,.206,0,.184],[-.806,-.127,0,.194],[-.562,0,0,.195],[-.316,0,0,.244],[-.018,0,0,.316],[.293,0,0,.343],[.557,0,0,.288],[.714,0,0,.182],[-.168,-.093,.477,.205],[-.168,-.093,-.477,.205]],$i=[{x:0,z:0}],ea={vx:0,vz:0,invMass:0},ta=fi.flatMap(([e,t])=>[-pi,pi].map(n=>({x:e*(di.x-mi),z:t+n,r:.041,...ea}))),na=new I,ra=new L,ia=new L,aa=new L;function oa(e,t){if(e)for(let n of e)aa.copy(n.center).applyQuaternion(t),n.x=aa.x,n.z=aa.z}function sa(e,t,n,r,i,a){let o=Zi[e],s=r*o.radius,c=e===`ball`?s/.32:r,l=new I().setFromAxisAngle(ra.set(0,1,0),i);e===`ball`&&l.multiply(na.setFromAxisAngle(ra.set(1,0,0),1.03+a*1.31));let u=o.lift*r,d=e===`shark`?Qi.map(([e,t,n,i])=>({center:new L(e,t,n).multiplyScalar(r),r:i*r,x:0,z:0})):null;return oa(d,l),{kind:e,scale:r,x:t,z:n,r:s,rest:u,y:u,vx:0,vy:0,vz:0,orientation:l,hull:d,omega:new L,invMass:1/(o.mass*c*c),heave:o.heave/Math.sqrt(c),righting:o.righting,wake:0}}function ca(e,t,n,r,i){let a=Math.hypot(t,n),o=e.righting?.84:.79/e.r;e.vx+=t,e.vz+=n,e.vy=Math.max(-1.64,e.vy-i*a),e.omega.x+=n*o,e.omega.z-=t*o,e.omega.y+=Xi*r/(e.r*e.r),e.omega.clampLength(0,e.righting?4.4:12),e.wake=Math.min(1,e.wake+.66*a)}function la(e,t,n,r,i){let a=qi(2.28*e.invMass**.12,1.72,2.8);if(e.kind===`shark`||e.kind===`duck`){let i=ra.set(1,0,0).applyQuaternion(e.orientation);r+=.17*e.r*(n*i.x-t*i.z)}ca(e,t*a,n*a,a*qi(r,-e.r,e.r),.45+.33*i);let o=Math.max(1,Math.hypot(e.vx,e.vz)/3.6);e.vx/=o,e.vz/=o}function ua(e,t,n){let{x:r,z:i,omega:a}=e,o=1.62*r+.83*i-2.52*t,s=2.14*i-.78*r-3.61*t,c=2.91*r-1.92*i-4.9*t,l=.021*Ji(o)+.014*Ji(s)+.009*Ji(c),u=e.heave,d=u*u*(e.rest+l-e.y)-.52*u*e.vy;e.vy+=Math.max(-9.81,d)*n,e.y+=e.vy*n;let f=Math.exp(-.82*n);e.vx=(e.vx+.049*n*Ji(.72*i-.52*t))*f,e.vz=(e.vz+.052*n*Yi(.93*r+.34*t))*f,e.x+=e.vx*n,e.z+=e.vz*n;let p=.174*Yi(.78*r+.39*i+.116*t)+.093*Ji(.67*i-.34*r-.211*t);if(a.y+=(p-a.y)*n*.88,e.righting){ia.set(-.034*Yi(o)+.011*Yi(s)-.026*Yi(c),1,-.017*Yi(o)-.03*Yi(s)+.017*Yi(c)).normalize(),ra.set(0,1,0).applyQuaternion(e.orientation).cross(ia);let t=e.righting;a.x+=(ra.x*t*t-.55*t*a.x)*n,a.z+=(ra.z*t*t-.55*t*a.z)*n}else a.x+=(.7*e.vz/e.r+.19*Yi(s*.29)-a.x)*n*1.36,a.z+=(-.7*e.vx/e.r+.17*Ji(o*.37)-a.z)*n*1.36;na.set(.5*n*a.x,.5*n*a.y,.5*n*a.z,1),e.orientation.premultiply(na).normalize(),oa(e.hull,e.orientation),e.wake*=Math.exp(-2.3*n)}function da(e,t,n,r,i,a,o,s,c){let l=e.invMass+t.invMass;e.invMass&&(e.x-=n*i*e.invMass/l,e.z-=r*i*e.invMass/l),t.x+=n*i*t.invMass/l,t.z+=r*i*t.invMass/l;let u=e.omega?.y??0,d=e.vx+u*o-t.vx-t.omega.y*c,f=e.vz-u*a-t.vz+t.omega.y*s,p=d*n+f*r;if(p<=0)return;let m=e.invMass?(o*n-a*r)/e.r:0,h=(c*n-s*r)/t.r,g=l+Xi*(e.invMass*m*m+t.invMass*h*h),_=1.48*p/g,v=qi(.24*(f*n-d*r)/l,-.32*_,.32*_),y=_*n-v*r,b=_*r+v*n;e.invMass&&ca(e,-y*e.invMass,-b*e.invMass,(a*b-o*y)*e.invMass,.27),ca(t,y*t.invMass,b*t.invMass,(c*y-s*b)*t.invMass,.27)}function fa(e,t){let n=t.x-e.x,r=t.z-e.z,i=e.r+t.r;if(n*n+r*r>=i*i)return;let a=0,o,s,c,l,u,d;for(let i of e.hull??$i)for(let f of t.hull??$i){let p=n+f.x-i.x,m=r+f.z-i.z,h=i.r??e.r,g=f.r??t.r;if(p*p+m*m>=(h+g)*(h+g))continue;let _=Math.hypot(p,m);h+g-_<=a||(a=h+g-_,o=_?p/_:1,s=_?m/_:0,c=i.x+o*h,l=i.z+s*h,u=f.x-o*g,d=f.z-s*g)}a&&da(e,t,o,s,a,c,l,u,d)}function pa(e,t){let n=di[t]-.035;if(Math.abs(e[t])+e.r<=n)return;let r=-Math.sign(e[t]),i=t===`x`?r:0,a=t===`z`?r:0,o=0,s,c;for(let r of e.hull??$i){let l=r.r??e.r,u=Math.abs(e[t]+r[t])+l-n;u<=o||(o=u,s=r.x-i*l,c=r.z-a*l)}o&&da(ea,e,i,a,o,0,0,s,c)}function ma(e,t,n,r){let i=Math.max(1,Math.ceil(n*120)),a=n/i;for(let o=0;o<i;o++){let i=t-n+(o+1)*a;for(let t of e)ua(t,i,a);for(let t=0;t<3;t++)for(let t=0;t<e.length;t++){let n=e[t];for(let e of ta)fa(e,n);r&&fa(r,n);for(let r=t+1;r<e.length;r++)fa(n,e[r]);pa(n,`x`),pa(n,`z`)}}}var{sin:$,cos:ha,pow:ga}=Math,_a=0xfff9e6,va=1054241;function ya(e,t){let n=ci(72,52,(e,t)=>{let n=Xr*t,r=.28*ga(Math.max(0,$(X*e)),.41)*(.32+e*.91+.183*$(e*X));return[1.73*e-.86,(e-.5)*.036+r*ha(n),r*1.14*$(n)]});e.mesh(n,[0,0,0],t,Y.shark);function r(n,r,i,a,o=0){let s=ci(20,18,(e,t)=>{let s=Xr*e,c=t*(1.33-.33*t),l=ga(1-t,.62)*(.84+.36*$(X*t));return[n[0]+(r[0]-n[0])*t*t+i*ha(s)*l,n[1]+(r[1]-n[1])*c+(o?a*$(s)*l:0),n[2]+(r[2]-n[2])*c+(o?0:a*$(s)*l)]});e.mesh(s,[0,0,0],t,Y.vinyl)}r([.075,.211,0],[-.154,.557,0],.198,.071),r([-.762,.005,0],[-1.022,.331,0],.127,.075),r([-.762,0,0],[-.986,-.219,0],.12,.076);for(let n of[-1,1])r([.085,-.026,n*.244],[-.264,-.131,n*.645],.156,.061,n),e.oval([-.261,.183,n*.091],[.127,.021,.048],t,Y.vinyl),e.tube([[-.363,.178,.095*n],[-.339,.238,.095*n],[-.302,.248,.095*n],[-.192,.248,.095*n],[-.165,.189,.095*n]],.014,va)}function ba(e,t){let n=ci(120,44,(e,t)=>{let n=1-.018*Math.cos(e*Xr*3)**24*$(X*t);return[n*ha(Xr*e)*$(X*t),n*ha(X*t),n*$(Xr*e)*$(X*t)]});e.mesh(n,[0,0,0],t,Y.ball);for(let t of[-1,1])e.oval([0,.991*t,0],[.164,.019,.164],_a,Y.vinyl);e.rod([0,1.006,0],[0,1.027,0],.041,0xc8cccc,Y.vinyl)}function xa(e){let t=0xffbb04;e.oval([-.026,0,0],[.16,.11,.127],t,Y.vinyl),e.oval([.068,.117,0],[.105,.108,.101],t,Y.vinyl),e.oval([-.146,.044,0],[.085,.052,.088],t,Y.vinyl,[0,0,-.55]),e.oval([.166,.111,0],[.081,.036,.071],0xff5812,Y.vinyl);for(let t of[-1,1])e.oval([.111,.159,t*.084],[.015,.019,.012],va,Y.vinyl),e.oval([-.062,.026,t*.104],[.084,.043,.039],0xffcf13,Y.vinyl,[0,0,-.31])}function Sa(e,t){let n=ci(160,32,(e,t)=>{let n=Xr*t,r=e*Xr,i=1-.043*ga(ha(r*16),10),a=.484+.142*ha(n)*i;return[a*ha(r),.141*$(n)*i,a*$(r)]});e.mesh(n,[0,0,0],t,Y.ring),e.hoop([0,0,0],.624,.004,t,Y.vinyl,[X/2,0,0],92),e.rod([0,.13,.476],[0,.148,.476],.016,_a,Y.vinyl)}var Ca=[[`shark`,-2.805,6.71,1.04,-.102,1142722],[`ball`,.492,5.85,.328,.2,0xe8321b],[`ring`,.56,1.2,1,0,0xf2573d],[`duck`,-1.38,4.035,.91,2.73],[`ball`,-2.84,-.34,.361,-1,0xffae11],[`ball`,2.696,-5.87,.288,.32,36240],[`shark`,-1.5,-5.392,.84,-2.83,823193],[`ring`,2.582,-2.213,.832,1,0xfba413],[`duck`,2.876,3.18,.874,-1.76],[`duck`,-2.836,-3.208,1.08,-.25],[`ball`,2.611,7.496,.245,1,156100]];function wa(){let e=new si,t=Ca.map(([t,n,r,i,a,o],s)=>(e.slot=s+1,e.group([0,0,0],[],()=>({ball:ba,shark:ya,duck:xa,ring:Sa})[t](e,o),[i,i,i]),sa(t,n,r,i,a,s))),n=new Float32Array((1+t.length)*16),r=new V;r.toArray(n);function i(e,i,a){n[3]=a?.position.x??0,n[7]=a?.position.z??0,n[11]=a?.swimming?Math.min(1,a.velocity.length()*.43+.18):0;let o=a?.swimming?{x:a.position.x,z:a.position.z,vx:a.velocity.x,vz:a.velocity.z,r:.33,invMass:0}:null;ma(t,e,i,o);for(let[e,i]of t.entries())r.makeRotationFromQuaternion(i.orientation),r.setPosition(i.x,i.y,i.z),r.toArray(n,16*(e+1)),n[16*(e+1)+3]=i.wake,n[16*(e+1)+15]=i.r}function a(e,n=0,r=0){let{position:i}=e,a=e.yaw-Math.atan2(n,ha(e.pitch)-r*$(e.pitch)),o=e.pitch+Math.atan(r),s=-$(a),c=-ha(a),l=5,u=0,d;for(let e of t){let t=e.x-i.x,n=e.z-i.z,r=s*t+c*n;r<0||r>l||Math.abs(c*t-s*n)>e.r+.32||e.hull&&!e.hull.some(e=>Math.abs(c*(t+e.x)-s*(n+e.z))<=e.r+.32)||Math.abs(i.y+r*Math.tan(o)-e.y)>e.r+.55||(u=c*t-s*n,l=r,d=e)}return d&&la(d,s,c,u,Math.max(0,-$(o))),d}return i(0,0),{bodies:t,cells:e.finish().cells,motion:n,update:i,push:a}}var{clamp:Ta,damp:Ea}=Se,Da=class{velocity=new L;roll=0;stride=0;bob=0;constructor(e,t,n,r){this.position=new L(...t),this.height=this.eyeHeight=t[1],this.yaw=this.lookY=n,this.pitch=this.lookX=r,this.solids=e}valid(e,t){let n=.21;return!this.solids.some(r=>Math.abs(e-r.x)<r.w/2+n&&Math.abs(t-r.z)<r.l/2+n)}targetHeight(e){return e?1.07:this.eyeHeight}turn(e,t){this.lookY-=e*.0021,this.lookX=Ta(this.lookX-t*.0021,-1.38,1.38)}step(e,t){e=Math.min(e,.1),this.yaw=Ea(this.yaw,this.lookY,27,e),this.pitch=Ea(this.pitch,this.lookX,27,e);let n=t.low?1.14:t.fast?3.91:1.87,r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=n/Math.max(1,Math.hypot(t.x,t.z)),o=this.velocity,s=this.position;o.x=Ea(o.x,(t.x*r+t.z*i)*a,11,e),o.z=Ea(o.z,(t.z*r-t.x*i)*a,11,e);let c=Math.ceil(e*120),l=s.x,u=s.z;for(let t=0;t<c;t++){let t=s.x+o.x*e/c,n=s.z+o.z*e/c;this.valid(t,s.z)?s.x=t:o.x=0,this.valid(s.x,n)?s.z=n:o.z=0}let d=Math.hypot(s.x-l,s.z-u);this.stride+=d*4.36,this.bob=Ea(this.bob,Math.min(d/Math.max(e,.001)*.58,1.35),13,e),this.height=Ea(this.height,this.targetHeight(t.low),9,e),s.y=this.height+Math.sin(this.stride*2)*this.bob*.02,this.roll=Ea(this.roll,Ta((this.lookY-this.yaw)*.19-t.x*.016,-.052,.052),8,e)}pose(e){let t=this.position.clone();return t.y+=.006*Math.sin(e*1.79),{position:t,yaw:this.yaw,pitch:this.pitch+this.bob*.0027*Math.cos(this.stride*2),roll:this.roll+.0048*this.bob*Math.cos(this.stride)}}},Oa=class extends Da{constructor(e){super(e,hi,-.313,-.167),this.fov=57}valid(e,t){return e>=-6.85&&e<=14.04-.32&&Math.abs(t)<=11.62&&super.valid(e,t)}get swimming(){return Math.abs(this.position.x)<di.x-.14&&Math.abs(this.position.z)<di.z-.14}targetHeight(e){if(this.swimming){let{x:t,z:n}=this.position,r=e?.237:.535;for(let[i,a]of fi){if(Math.abs(n-a)>.36||i*t<di.x-.88)continue;let o=(i*t-di.x+.88)/.74;return r+(super.targetHeight(e)-r)*o}return r}return super.targetHeight(e)}step(e,t){super.step(e,this.swimming?{...t,fast:!1}:t)}pose(e){let t=super.pose(e);return t.fov=this.fov,this.swimming&&(t.position.y+=.023*Math.sin(e*2.14)),t}};function ka(e){let t=document.createElement(`canvas`);return t.width=e,t.height=e,t.getContext(`2d`)}function Aa(){let e=ka(2048);e.textAlign=`center`,e.textBaseline=`middle`;function t(t,n,r,i,a){e.font=`600 `+i+`px Arial`;let o=Array.from(t),s=n-(e.measureText(t).width+a*(o.length-1))/2;for(let t of o){let n=e.measureText(t).width;e.fillText(t,s+n*.5,r),s+=n+a}}for(let n=0;n<2;n++){e.fillStyle=e.strokeStyle=n?`#112925`:`#fff4d7`,e.lineWidth=17,e.lineCap=`round`,e.beginPath();for(let t=0;t<3;t++){let r=51+t*33+256*n;e.moveTo(663,r),e.bezierCurveTo(915,r-64,1093,r+58,1357,r)}e.stroke(),e.save(),e.translate(0,197+256*n),e.scale(1,.49),t(`SUNDRIFT`,1024,0,193,88),e.restore()}e.fillStyle=`#fff2d3`,e.save(),e.translate(0,643),e.scale(1,.51),t(`CHANGING ROOMS`,1024,0,129,25),e.restore(),e.fillStyle=`#06171d`,e.fillRect(0,768,2048,256),e.fillStyle=`#c6ffd5`,e.save(),e.translate(0,895),e.scale(1,.51),t(`0.0     00:00     0.0`,1024,0,172,20),e.restore(),e.fillStyle=`#123934`,e.save(),e.translate(0,1156),e.scale(1,.51),t(`FITNESS STUDIO`,1024,0,136,43),e.restore(),e.save(),e.translate(0,1408),e.scale(1,.5),t(`1.40 m`,1024,0,220,30),e.restore();for(let t=0;t<15;t++){e.fillStyle=`#f1e8cc`;let n=t%8*256+128,r=1664+256*Math.floor(t/8);e.font=`bold 102px Arial`,e.fillText(String(2+t*2),n,r-10),e.font=`bold 37px Arial`,e.fillText(`KG`,n,r+53)}return e.canvas}function ja(){let e=ka(512),t=Rr(178),n=e.createImageData(512,512),r=n.data;for(let e=0;e<3;e++)for(let n=4<<e;n<=512;n*=2){let i=Array.from({length:n*n},()=>t(-1,1)),a=(e,t)=>i[e%n+t%n*n],o=e=>e*e*(3-2*e);for(let t=0;t<512;t++)for(let i=0;i<512;i++){let s=i*n/512,c=t*n/512,l=Math.floor(s),u=Math.floor(c),d=o(s-l),f=o(c-u),p=(a(l,u)*(1-d)+a(l+1,u)*d)*(1-f)+(a(l,u+1)*(1-d)+a(l+1,u+1)*d)*f,m=4*(t*512+i);r[m+e]=(n===4<<e?128:r[m+e])+p*95*(4*(1<<e)/n)**.68,r[m+3]=255}}return e.putImageData(n,0,0),e.canvas}async function Ma(e){let t=[`stone`,`wood`,`tile`,`palm`],n=await Promise.all([``,`-bump`].flatMap(n=>t.map(t=>e(t+n+`.webp`))));return[n.slice(0,4),[...n.slice(4),await e(`contact.webp`)],[Aa()],[ja()]]}var Na=`struct Vertex{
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
`,Pa=`struct FragmentOutput {
    @location(0) color: vec4<f32>,
    @location(1) packedNormal: vec4<f32>,
}

var<private> world_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> tint_1: vec4<f32>;
var<private> eye_1: vec4<f32>;
var<private> color: vec4<f32>;
var<private> packedNormal: vec4<f32>;
@group(0) @binding(1) 
var repeatLinear: sampler;
@group(0) @binding(2) 
var paint: texture_2d_array<f32>;
@group(0) @binding(3) 
var micro: texture_2d_array<f32>;
@group(0) @binding(4) 
var printSheet: texture_2d<f32>;
@group(0) @binding(5) 
var noiseTex: texture_2d<f32>;

fn bump(N: vec3<f32>, dx: vec3<f32>, dy: vec3<f32>, ux: vec2<f32>, uy: vec2<f32>, delta: vec2<f32>) -> vec3<f32> {
    var N_1: vec3<f32>;
    var dx_1: vec3<f32>;
    var dy_1: vec3<f32>;
    var ux_1: vec2<f32>;
    var uy_1: vec2<f32>;
    var delta_1: vec2<f32>;
    var A: vec3<f32>;
    var B: vec3<f32>;
    var T: vec3<f32>;
    var L: vec3<f32>;
    var scale: f32;

    N_1 = N;
    dx_1 = dx;
    dy_1 = dy;
    ux_1 = ux;
    uy_1 = uy;
    delta_1 = delta;
    let _e24 = dy_1;
    let _e25 = N_1;
    A = cross(_e24, _e25);
    let _e28 = N_1;
    let _e29 = dx_1;
    B = cross(_e28, _e29);
    let _e32 = A;
    let _e33 = ux_1;
    let _e36 = B;
    let _e37 = uy_1;
    T = ((_e32 * _e33.x) + (_e36 * _e37.x));
    let _e42 = A;
    let _e43 = ux_1;
    let _e46 = B;
    let _e47 = uy_1;
    L = ((_e42 * _e43.y) + (_e46 * _e47.y));
    let _e53 = T;
    let _e54 = T;
    let _e56 = L;
    let _e57 = L;
    scale = inverseSqrt(max(0.0000000000000001f, max(dot(_e53, _e54), dot(_e56, _e57))));
    let _e63 = N_1;
    let _e64 = scale;
    let _e65 = delta_1;
    let _e67 = T;
    let _e69 = delta_1;
    let _e71 = L;
    return normalize((_e63 + (_e64 * ((_e65.x * _e67) + (_e69.y * _e71)))));
}

fn hash(v: vec2<f32>) -> f32 {
    var v_1: vec2<f32>;

    v_1 = v;
    let _e14 = v_1;
    return fract((sin(dot(_e14, vec2<f32>(41.13f, 287.7f))) * 4375.473f));
}

fn line(d: f32, width: f32) -> f32 {
    var d_1: f32;
    var width_1: f32;

    d_1 = d;
    width_1 = width;
    let _e17 = width_1;
    let _e18 = width_1;
    let _e21 = d_1;
    return (1f - smoothstep(_e17, (_e18 + 0.004f), abs(_e21)));
}

fn shark(st: vec2<f32>, blue: vec3<f32>) -> vec3<f32> {
    var st_1: vec2<f32>;
    var blue_1: vec3<f32>;
    var x: f32;
    var y: f32;
    var ink: vec3<f32> = vec3<f32>(0.032f, 0.046f, 0.073f);
    var base: vec3<f32>;
    var j: i32 = 0i;
    var g: f32;
    var u: f32;
    var lo: f32;
    var hi: f32;
    var stripe: f32;
    var e: f32;

    st_1 = st;
    blue_1 = blue;
    let _e16 = st_1;
    x = _e16.x;
    let _e19 = st_1;
    y = cos((_e19.y * 6.2831855f));
    let _e34 = blue_1;
    let _e37 = y;
    let _e40 = x;
    base = mix(vec3<f32>(0.976f, 0.973f, 0.908f), _e34, vec3(smoothstep(0.225f, 0.234f, (_e37 + (0.084f * sin((15f * _e40)))))));
    loop {
        let _e51 = j;
        if !((_e51 < 3i)) {
            break;
        }
        {
            let _e60 = j;
            let _e65 = y;
            let _e67 = y;
            let _e71 = y;
            let _e75 = y;
            let _e77 = y;
            g = ((((0.596f - (0.027f * f32(_e60))) + ((0.016f * _e65) * _e67)) - (0.021f * _e71)) + ((0.029f * _e75) * _e77));
            let _e81 = base;
            let _e82 = ink;
            let _e83 = x;
            let _e84 = g;
            let _e87 = line((_e83 - _e84), 0.0038f);
            let _e88 = y;
            let _e94 = j;
            base = mix(_e81, _e82, vec3((_e87 * step(abs((_e88 - 0.005f)), (0.299f - (0.018f * f32(_e94)))))));
        }
        continuing {
            let _e55 = j;
            j = (_e55 + 1i);
        }
    }
    let _e102 = x;
    u = clamp(((_e102 - 0.684f) / 0.291f), 0f, 1f);
    let _e114 = u;
    lo = (-0.021f - (0.343f * sin((_e114 * 2.17f))));
    let _e124 = u;
    hi = (-0.021f - (0.125f * sin((_e124 * 2.17f))));
    let _e131 = x;
    let _e134 = x;
    let _e138 = y;
    let _e139 = lo;
    let _e142 = y;
    let _e143 = hi;
    if ((((_e131 > 0.684f) && (_e134 < 0.975f)) && (_e138 > _e139)) && (_e142 < _e143)) {
        {
            let _e146 = ink;
            base = _e146;
            let _e147 = u;
            stripe = abs((fract((_e147 * 8f)) - 0.5f));
            let _e155 = y;
            let _e156 = hi;
            let _e160 = y;
            let _e161 = hi;
            let _e164 = hi;
            let _e165 = lo;
            let _e167 = stripe;
            let _e174 = y;
            let _e175 = lo;
            if (((_e155 < (_e156 - 0.024f)) && (_e160 > ((_e161 - 0.029f) - (((_e164 - _e165) * _e167) * 1.46f)))) && (_e174 > (_e175 + 0.03f))) {
                base = vec3(1f);
            }
        }
    }
    let _e182 = x;
    let _e188 = y;
    let _e192 = x;
    if ((abs((_e182 - 0.683f)) < 0.026f) && (abs(((_e188 + 0.012f) + (145f * pow(abs((_e192 - 0.683f)), 2f)))) < 0.018f)) {
        let _e204 = ink;
        base = _e204;
    }
    let _e205 = x;
    let _e206 = y;
    e = length(((vec2<f32>(_e205, _e206) - vec2<f32>(0.733f, 0.407f)) * vec2<f32>(5.87f, 1f)));
    let _e218 = e;
    if (_e218 < 0.218f) {
        let _e221 = ink;
        base = _e221;
    }
    let _e222 = e;
    if (_e222 < 0.205f) {
        base = vec3(1f);
    }
    let _e227 = x;
    let _e228 = y;
    if (length(((vec2<f32>(_e227, _e228) - vec2<f32>(0.739f, 0.407f)) * vec2<f32>(5.87f, 1f))) < 0.173f) {
        let _e241 = ink;
        base = _e241;
    }
    let _e242 = x;
    let _e243 = y;
    if (length(((vec2<f32>(_e242, _e243) - vec2<f32>(0.749f, 0.483f)) * vec2<f32>(5.87f, 1f))) < 0.051f) {
        base = vec3(1f);
    }
    let _e258 = x;
    let _e259 = y;
    if (length(((vec2<f32>(_e258, _e259) - vec2<f32>(0.858f, 0.153f)) * vec2<f32>(6f, 1f))) < 0.042f) {
        let _e272 = ink;
        base = _e272;
    }
    let _e273 = base;
    return _e273;
}

fn main_1() {
    var id: i32;
    var n: vec3<f32>;
    var axis: vec3<f32>;
    var local: f32;
    var local_1: vec2<f32>;
    var tile: vec2<f32>;
    var coord: vec2<f32>;
    var local_2: i32;
    var local_3: i32;
    var local_4: i32;
    var layer: i32;
    var local_5: vec2<f32>;
    var local_6: vec2<f32>;
    var local_7: vec2<f32>;
    var tileSize: vec2<f32>;
    var grid: vec2<f32>;
    var variant: f32;
    var edge: vec2<f32>;
    var d_2: f32;
    var grain: vec2<f32>;
    var noise: vec3<f32>;
    var fine: vec3<f32>;
    var scan: vec3<f32>;
    var nm: vec3<f32>;
    var contact: f32;
    var ink_1: vec4<f32>;
    var dx_2: vec2<f32>;
    var dy_2: vec2<f32>;
    var pix: f32;
    var px: vec3<f32>;
    var py: vec3<f32>;
    var base_1: vec3<f32>;
    var rough: f32 = 0.55f;
    var joint: f32;
    var bevel: f32;
    var local_8: f32;
    var indent: vec2<f32>;
    var local_9: f32;
    var gradient: vec2<f32>;
    var wet: f32;
    var veins: f32;
    var panel: i32;

    let _e12 = tint_1;
    id = i32((_e12.w + 0.5f));
    let _e18 = normal_1;
    n = normalize(_e18);
    let _e21 = n;
    let _e22 = eye_1;
    let _e24 = world_1;
    if (dot(_e21, (_e22.xyz - _e24)) < 0f) {
        let _e29 = n;
        n = -(_e29);
    }
    let _e31 = n;
    axis = abs(_e31);
    let _e34 = axis;
    if (_e34.y > 0.7f) {
        let _e38 = world_1;
        local_1 = _e38.xz;
    } else {
        let _e40 = axis;
        let _e42 = axis;
        if (_e40.x > _e42.z) {
            let _e45 = world_1;
            local = _e45.z;
        } else {
            let _e47 = world_1;
            local = _e47.x;
        }
        let _e50 = local;
        let _e51 = world_1;
        local_1 = vec2<f32>(_e50, _e51.y);
    }
    let _e55 = local_1;
    tile = _e55;
    let _e57 = tile;
    coord = (_e57 * vec2<f32>(0.42f, 0.72f));
    let _e63 = id;
    if (_e63 == 2i) {
        {
            let _e66 = axis;
            let _e70 = world_1;
            let _e72 = world_1;
            if ((_e66.y > 0.7f) && (abs((_e70.z - (round((_e72.z / 4f)) * 4f))) > 0.153f)) {
                let _e84 = tile;
                coord = (_e84.yx * vec2<f32>(0.36f, 1.56f));
            } else {
                let _e90 = tile;
                coord = (_e90 * vec2<f32>(0.316f, 1.49f));
            }
            let _e95 = coord;
            let _e97 = world_1;
            coord = (_e95 + vec2((0.715f * floor((_e97.y * 2f)))));
        }
    }
    let _e105 = id;
    if (_e105 == 6i) {
        let _e108 = uv_1;
        let _e110 = world_1;
        coord = vec2<f32>(_e108.x, (_e110.y * 0.585f));
    }
    let _e115 = id;
    if (_e115 == 3i) {
        let _e118 = tile;
        coord = (_e118 * vec2<f32>(0.57f, 0.68f));
    }
    let _e123 = id;
    if (_e123 == 2i) {
        local_4 = 1i;
    } else {
        let _e127 = id;
        if (_e127 == 3i) {
            local_3 = 2i;
        } else {
            let _e131 = id;
            if (_e131 == 6i) {
                local_2 = 3i;
            } else {
                local_2 = 0i;
            }
            let _e137 = local_2;
            local_3 = _e137;
        }
        let _e139 = local_3;
        local_4 = _e139;
    }
    let _e141 = local_4;
    layer = _e141;
    let _e143 = id;
    if (_e143 == 3i) {
        local_7 = vec2<f32>(0.164f, 0.324f);
    } else {
        let _e149 = id;
        if (_e149 == 12i) {
            local_6 = vec2<f32>(0.799f, 0.598f);
        } else {
            let _e155 = id;
            if (_e155 == 14i) {
                local_5 = vec2(0.88f);
            } else {
                local_5 = vec2<f32>(1.29f, 0.587f);
            }
            let _e164 = local_5;
            local_6 = _e164;
        }
        let _e166 = local_6;
        local_7 = _e166;
    }
    let _e168 = local_7;
    tileSize = _e168;
    let _e170 = tile;
    let _e171 = tileSize;
    grid = (_e170 / _e171);
    let _e174 = grid;
    let _e176 = hash(floor(_e174));
    variant = _e176;
    let _e179 = grid;
    let _e187 = tileSize;
    edge = ((vec2(0.5f) - abs((fract(_e179) - vec2(0.5f)))) * _e187);
    let _e190 = edge;
    let _e192 = edge;
    d_2 = min(_e190.x, _e192.y);
    let _e196 = world_1;
    let _e202 = world_1;
    grain = (_e196.xz + (vec2<f32>(0.271f, -0.833f) * _e202.y));
    let _e207 = grain;
    let _e210 = textureSample(noiseTex, repeatLinear, (_e207 * 0.239f));
    noise = _e210.xyz;
    let _e213 = grain;
    let _e216 = textureSample(noiseTex, repeatLinear, (_e213 * 2.48f));
    fine = _e216.xyz;
    let _e221 = coord;
    coord = (vec2(1f) - abs(((2f * fract((_e221 * 0.5f))) - vec2(1f))));
    let _e232 = coord;
    let _e233 = layer;
    let _e237 = vec3<f32>(_e232.x, _e232.y, f32(_e233));
    let _e241 = textureSample(paint, repeatLinear, _e237.xy, i32(_e237.z));
    scan = _e241.xyz;
    let _e244 = coord;
    let _e245 = layer;
    let _e249 = vec3<f32>(_e244.x, _e244.y, f32(_e245));
    let _e253 = textureSample(micro, repeatLinear, _e249.xy, i32(_e249.z));
    nm = _e253.xyz;
    let _e256 = world_1;
    let _e265 = ((_e256.xz + vec2<f32>(7.2f, 12f)) / vec2<f32>(21.6f, 24f));
    let _e269 = vec3<f32>(_e265.x, _e265.y, 4f);
    let _e273 = textureSample(micro, repeatLinear, _e269.xy, i32(_e269.z));
    contact = _e273.x;
    let _e276 = uv_1;
    let _e277 = uv_1;
    let _e278 = dpdx(_e277);
    let _e281 = uv_1;
    let _e282 = dpdy(_e281);
    let _e285 = textureSampleGrad(printSheet, repeatLinear, _e276, (_e278 * 0.82f), (_e282 * 0.82f));
    ink_1 = _e285;
    let _e287 = coord;
    let _e288 = dpdx(_e287);
    dx_2 = _e288;
    let _e290 = coord;
    let _e291 = dpdy(_e290);
    dy_2 = _e291;
    let _e293 = d_2;
    let _e294 = fwidth(_e293);
    pix = clamp(_e294, 0.0002f, 0.02f);
    let _e299 = world_1;
    let _e300 = dpdx(_e299);
    px = _e300;
    let _e302 = world_1;
    let _e303 = dpdy(_e302);
    py = _e303;
    let _e305 = eye_1;
    let _e309 = eye_1;
    let _e314 = world_1;
    let _e318 = id;
    if (((_e305.w > 0.5f) && (_e309.w < 1.5f)) && ((_e314.y < 0.001f) || (_e318 == 12i))) {
        discard;
    }
    let _e323 = eye_1;
    let _e327 = world_1;
    if ((_e323.w > 2.5f) && (_e327.x > 14.025f)) {
        discard;
    }
    let _e332 = id;
    let _e335 = id;
    let _e339 = ink_1;
    if (((_e332 == 11i) || (_e335 == 20i)) && (_e339.w < 0.43f)) {
        discard;
    }
    let _e344 = tint_1;
    base_1 = _e344.xyz;
    let _e349 = id;
    let _e352 = id;
    let _e356 = id;
    let _e360 = id;
    let _e364 = id;
    if (((((_e349 == 1i) || (_e352 == 12i)) || (_e356 == 3i)) || (_e360 == 14i)) || (_e364 == 13i)) {
        {
            let _e368 = id;
            if (_e368 == 3i) {
                {
                    let _e371 = base_1;
                    let _e372 = scan;
                    let _e381 = variant;
                    base_1 = (_e371 * (mix(_e372, vec3<f32>(0.161f, 0.337f, 0.365f), vec3(0.54f)) * (0.79f + (_e381 * 0.38f))));
                    let _e388 = noise;
                    rough = (0.134f + (_e388.z * 0.12f));
                }
            } else {
                let _e393 = id;
                if (_e393 == 14i) {
                    {
                        let _e396 = base_1;
                        let _e399 = fine;
                        let _e404 = nm;
                        base_1 = (_e396 * ((0.88f + (0.18f * _e399.y)) + (0.15f * (_e404.z - 0.67f))));
                        rough = 0.73f;
                    }
                } else {
                    {
                        let _e412 = base_1;
                        let _e413 = scan;
                        let _e415 = variant;
                        base_1 = (_e412 * (_e413 * (0.93f + (_e415 * 0.135f))));
                        let _e423 = nm;
                        rough = (0.43f + (0.187f * _e423.z));
                    }
                }
            }
            let _e428 = pix;
            let _e433 = pix;
            let _e437 = d_2;
            joint = smoothstep((0.003f - (_e428 * 0.3f)), (0.003f + (_e433 * 0.3f)), _e437);
            let _e442 = d_2;
            bevel = smoothstep(0f, 0.009f, _e442);
            let _e445 = id;
            if (_e445 == 13i) {
                {
                    joint = 1f;
                    bevel = 1f;
                }
            }
            let _e450 = base_1;
            let _e451 = id;
            if (_e451 == 3i) {
                local_8 = 1.36f;
            } else {
                local_8 = 0.758f;
            }
            let _e457 = local_8;
            let _e459 = base_1;
            let _e460 = joint;
            base_1 = mix((_e450 * _e457), _e459, vec3(_e460));
            let _e463 = grid;
            let _e474 = edge;
            indent = (sign((fract(_e463) - vec2(0.5f))) * (vec2(1f) - smoothstep(vec2(0.001f), vec2(0.009f), _e474)));
            let _e480 = nm;
            let _e485 = id;
            if (_e485 == 3i) {
                local_9 = 0.22f;
            } else {
                local_9 = 0.39f;
            }
            let _e491 = local_9;
            let _e494 = indent;
            gradient = (((_e480.xy - vec2(0.502f)) * _e491) + (0.234f * _e494));
            let _e498 = id;
            if (_e498 == 12i) {
                {
                    let _e504 = noise;
                    let _e508 = noise;
                    let _e513 = noise;
                    let _e518 = fine;
                    wet = smoothstep(0.442f, 0.566f, ((((0.47f * _e504.x) + (0.29f * _e508.y)) + (0.24f * _e513.z)) + (0.087f * (_e518.z - 0.5f))));
                    let _e526 = base_1;
                    let _e529 = wet;
                    base_1 = (_e526 * (1f - (0.18f * _e529)));
                    let _e533 = rough;
                    let _e536 = fine;
                    let _e540 = wet;
                    let _e541 = bevel;
                    rough = mix(_e533, (0.078f + (0.035f * _e536.x)), (_e540 * _e541));
                    let _e544 = gradient;
                    let _e547 = wet;
                    let _e549 = bevel;
                    gradient = (_e544 * (1f - ((0.89f * _e547) * _e549)));
                }
            }
            let _e553 = id;
            if (_e553 == 3i) {
                let _e556 = gradient;
                let _e557 = variant;
                let _e560 = noise;
                gradient = (_e556 + (vec2<f32>((_e557 - 0.5f), (_e560.z - 0.5f)) * 0.104f));
            }
            let _e568 = n;
            let _e569 = px;
            let _e570 = py;
            let _e571 = dx_2;
            let _e572 = dy_2;
            let _e573 = gradient;
            let _e574 = bump(_e568, _e569, _e570, _e571, _e572, _e573);
            n = _e574;
        }
    } else {
        let _e575 = id;
        let _e578 = id;
        if ((_e575 == 2i) || (_e578 == 6i)) {
            {
                let _e582 = base_1;
                let _e583 = scan;
                base_1 = (_e582 * (_e583 * vec3<f32>(1.009f, 1.158f, 1.148f)));
                let _e590 = n;
                let _e591 = px;
                let _e592 = py;
                let _e593 = dx_2;
                let _e594 = dy_2;
                let _e595 = nm;
                let _e602 = bump(_e590, _e591, _e592, _e593, _e594, ((_e595.xy - vec2(0.502f)) * 0.39f));
                n = _e602;
                let _e604 = noise;
                rough = (0.36f + (_e604.y * 0.27f));
            }
        } else {
            let _e609 = id;
            if (_e609 == 4i) {
                {
                    let _e613 = fine;
                    rough = (0.099f + (_e613.x * 0.05f));
                }
            } else {
                let _e618 = id;
                if (_e618 == 5i) {
                    {
                        let _e622 = uv_1;
                        let _e626 = uv_1;
                        veins = (0.046f * sin(((_e622.y * 274f) + (abs((_e626.x - 0.5f)) * 61f))));
                        let _e637 = base_1;
                        let _e639 = uv_1;
                        let _e644 = veins;
                        let _e646 = noise;
                        base_1 = (_e637 * (((0.81f + (_e639.y * 0.25f)) + _e644) + (_e646.x * 0.219f)));
                        let _e652 = base_1;
                        let _e657 = uv_1;
                        let _e662 = line((_e657.x - 0.5f), 0.009f);
                        base_1 = (_e652 + (vec3<f32>(0.168f, 0.12f, 0.037f) * _e662));
                        rough = 0.37f;
                    }
                } else {
                    let _e666 = id;
                    let _e669 = id;
                    let _e673 = id;
                    let _e677 = id;
                    if ((((_e666 == 7i) || (_e669 == 8i)) || (_e673 == 9i)) || (_e677 == 19i)) {
                        {
                            let _e683 = fine;
                            rough = (0.096f + (0.056f * _e683.z));
                            let _e687 = id;
                            if (_e687 == 8i) {
                                {
                                    let _e690 = uv_1;
                                    panel = i32(floor((_e690.x * 6f)));
                                    let _e697 = panel;
                                    let _e700 = panel;
                                    if ((_e697 == 1i) || (_e700 == 4i)) {
                                        base_1 = vec3<f32>(1f, 0.995f, 0.936f);
                                    }
                                    let _e708 = panel;
                                    if (_e708 == 2i) {
                                        base_1 = vec3<f32>(0.045f, 0.362f, 0.876f);
                                    }
                                    let _e715 = panel;
                                    if (_e715 == 3i) {
                                        base_1 = vec3<f32>(1f, 0.673f, 0.013f);
                                    }
                                    let _e722 = panel;
                                    if (_e722 == 5i) {
                                        base_1 = vec3<f32>(0.913f, 0.087f, 0.048f);
                                    }
                                    let _e729 = base_1;
                                    let _e734 = uv_1;
                                    base_1 = (_e729 * (0.93f + (0.07f * smoothstep(0f, 0.025f, abs((fract(((_e734.x * 6f) + 0.5f)) - 0.5f))))));
                                }
                            }
                            let _e748 = id;
                            let _e751 = uv_1;
                            if ((_e748 == 9i) && (fract((_e751.x * 5f)) < 0.465f)) {
                                base_1 = vec3<f32>(1f, 0.92f, 0.793f);
                            }
                            let _e763 = id;
                            if (_e763 == 19i) {
                                let _e766 = uv_1;
                                let _e767 = base_1;
                                let _e768 = shark(_e766, _e767);
                                base_1 = _e768;
                            }
                        }
                    } else {
                        let _e769 = id;
                        let _e772 = id;
                        if ((_e769 == 11i) || (_e772 == 20i)) {
                            {
                                let _e776 = ink_1;
                                base_1 = _e776.xyz;
                            }
                        } else {
                            let _e778 = id;
                            if (_e778 == 15i) {
                                {
                                    let _e781 = uv_1;
                                    let _e788 = uv_1;
                                    if ((abs((_e781.y - 0.164f)) < 0.031f) || (abs((_e788.y - 0.105f)) < 0.01f)) {
                                        base_1 = vec3<f32>(0.08f, 0.25f, 0.41f);
                                    }
                                    let _e800 = base_1;
                                    let _e803 = fine;
                                    base_1 = (_e800 * (0.91f + (0.16f * _e803.z)));
                                    rough = 0.86f;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e809 = id;
    let _e812 = id;
    let _e816 = world_1;
    let _e821 = n;
    if ((((_e809 == 12i) || (_e812 == 14i)) && (_e816.y < 0.1f)) && (_e821.y > 0.8f)) {
        let _e826 = base_1;
        let _e829 = contact;
        base_1 = (_e826 * mix(0.34f, 1f, _e829));
    }
    let _e832 = base_1;
    let _e837 = clamp(_e832, vec3(0f), vec3(1f));
    let _e838 = rough;
    color = vec4<f32>(_e837.x, _e837.y, _e837.z, _e838);
    let _e845 = n;
    let _e848 = (vec3(0.5f) + (0.5f * _e845));
    let _e849 = id;
    packedNormal = vec4<f32>(_e848.x, _e848.y, _e848.z, (f32(_e849) / 255f));
    return;
}

@fragment 
fn main(@location(0) world: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>, @location(3) tint: vec4<f32>, @location(4) eye: vec4<f32>) -> FragmentOutput {
    world_1 = world;
    normal_1 = normal;
    uv_1 = uv;
    tint_1 = tint;
    eye_1 = eye;
    main_1();
    let _e35 = color;
    let _e37 = packedNormal;
    return FragmentOutput(_e35, _e37);
}
`,Fa=`@group(0) @binding(13) var gymMirror:texture_2d<f32>;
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
`;Gr(`Enter club`,async()=>{let{solids:e,cells:t}=Ki(),n=new Oa(e),r=wa();return{config:{sun:ui,bake:_i,charts:vi,geometryCode:Na,surface:Pa,lightCode:Fa,materials:Ma,motion:r.motion,center:[2.4,1.9,0],extent:[17.5,16.5],probes:[[0,1.65,2.5],[10.8,1.62,0]],mirrorX:gi,reflectionScale:.68},player:n,cells:t.concat(r.cells),studio:()=>({toys:r}),update:(e,t)=>{n.fov=innerWidth/innerHeight<.75?72:57,r.update(e,t,n)},action:(e=innerWidth/2,t=innerHeight/2)=>{let i=Math.tan(n.fov*Math.PI/360);r.push(n,2*(e-innerWidth*.5)*i/innerHeight,(1-2*t/innerHeight)*i)}}});