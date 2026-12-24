var Uf=0,ph=1,zf=2;var Js=1,Of=2,Gr=3,Bi=0,kn=1,cn=2,Hi=0,Vr=1,Zs=2,mh=3,gh=4,Wr=5;var $s=100,kf=101,Bf=102,Hf=103,Gf=104,As=200,Vf=201,Wf=202,qf=203,xh=204,vh=205,Xf=206,jf=207,Kf=208,Yf=209,Jf=210,Zf=211,$f=212,Qf=213,ed=214,Xo=0,jo=1,Ko=2,Ar=3,Yo=4,Jo=5,Zo=6,$o=7,bh=0,td=1,nd=2,ai=0,yh=1,_h=2,Mh=3,wh=4,Sh=5,Eh=6,Th=7,nh="attached",id="detached",Ah=300,Rs=301,Qs=302,qr=303,gc=304,qa=306,ri=1e3,Gn=1001,Rr=1002,nn=1003,xc=1004;var er=1005;var Tt=1006,Xr=1007;var Wn=1008;var zn=1009,Rh=1010,Ch=1011,jr=1012,vc=1013,oi=1014,xn=1015,Mn=1016,bc=1017,yc=1018,Kr=1020,Ph=35902,Ih=35899,Lh=1021,Dh=1022,vn=1023,Di=1026,Cs=1027,Ps=1028,_c=1029,Is=1030,Mc=1031;var wc=1033,Xa=33776,ja=33777,Ka=33778,Ya=33779,Sc=35840,Ec=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Pc=37496,Ic=37488,Lc=37489,Ja=37490,Dc=37491,Fc=37808,Nc=37809,Uc=37810,zc=37811,Oc=37812,kc=37813,Bc=37814,Hc=37815,Gc=37816,Vc=37817,Wc=37818,qc=37819,Xc=37820,jc=37821,Kc=36492,Yc=36494,Jc=36495,Zc=36283,$c=36284,Za=36285,Qc=36286;var Hs=2300,Gs=2301,Vo=2302,ih=2303,sh=2400,rh=2401,ah=2402,sd=2500;var Fh=0,$a=1,Yr=2,rd=3200,Qa=3201;var el=0,ad=1,Si="",Xt="srgb",yn="srgb-linear",ya="linear",Ot="srgb";var Wo=7680;var od=519,cd=512,ld=513,hd=514,tl=515,ud=516,fd=517,nl=518,dd=519,Nh=35044;var Uh="300 es",yi=2e3,Cr=2001;function Bp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Hp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Pr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pd(){let r=Pr("canvas");return r.style.display="block",r}var $u={},Ir=null;function _a(...r){let e="THREE."+r.shift();Ir?Ir("log",e,...r):console.log(e,...r)}function md(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Xe(...r){r=md(r);let e="THREE."+r.shift();if(Ir)Ir("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function tt(...r){r=md(r);let e="THREE."+r.shift();if(Ir)Ir("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Bs(...r){let e=r.join(" ");e in $u||($u[e]=!0,Xe(...r))}function gd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var xd={[Xo]:jo,[Ko]:Zo,[Yo]:$o,[Ar]:Jo,[jo]:Xo,[Zo]:Ko,[$o]:Yo,[Jo]:Ar},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,va=Math.PI/180,Vs=180/Math.PI;function _i(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function gt(r,e,t){return Math.max(e,Math.min(t,r))}function zh(r,e){return(r%e+e)%e}function Gp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Vp(r,e,t){return r!==e?(t-r)/(e-r):0}function ba(r,e,t){return(1-t)*r+t*e}function Wp(r,e,t,n){return ba(r,e,1-Math.exp(-t*n))}function qp(r,e=1){return e-Math.abs(zh(r,e*2)-e)}function Xp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function jp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Kp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Yp(r,e){return r+Math.random()*(e-r)}function Jp(r){return r*(.5-Math.random())}function Zp(r){r!==void 0&&(Qu=r);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $p(r){return r*va}function Qp(r){return r*Vs}function em(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function tm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function nm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function im(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*u,c*f,c*h,o*l);break;case"YZY":r.set(c*h,o*u,c*f,o*l);break;case"ZXZ":r.set(c*f,c*h,o*u,o*l);break;case"XZX":r.set(o*u,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*u,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*u,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Oh={DEG2RAD:va,RAD2DEG:Vs,generateUUID:_i,clamp:gt,euclideanModulo:zh,mapLinear:Gp,inverseLerp:Vp,lerp:ba,damp:Wp,pingpong:qp,smoothstep:Xp,smootherstep:jp,randInt:Kp,randFloat:Yp,randFloatSpread:Jp,seededRandom:Zp,degToRad:$p,radToDeg:Qp,isPowerOfTwo:em,ceilPowerOfTwo:tm,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:Gt,denormalize:bi},Ke=class r{static{r.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],h=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(f!==x||c!==h||l!==p||u!==m){let g=c*h+l*p+u*m+f*x;g<0&&(h=-h,p=-p,m=-m,x=-x,g=-g);let d=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);d=Math.sin(d*v)/b,o=Math.sin(o*v)/b,c=c*d+h*o,l=l*d+p*o,u=u*d+m*o,f=f*d+x*o}else{c=c*d+h*o,l=l*d+p*o,u=u*d+m*o,f=f*d+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=v,l*=v,u*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=s[a],h=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*f+c*p-l*h,e[t+1]=c*m+u*h+l*f-o*p,e[t+2]=l*m+u*p+o*h-c*f,e[t+3]=u*m-o*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),f=o(s/2),h=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=h*u*f+l*p*m,this._y=l*p*f-h*u*m,this._z=l*u*m+h*p*f,this._w=l*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+l*p*m,this._y=l*p*f-h*u*m,this._z=l*u*m-h*p*f,this._w=l*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-l*p*m,this._y=l*p*f+h*u*m,this._z=l*u*m+h*p*f,this._w=l*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-l*p*m,this._y=l*p*f+h*u*m,this._z=l*u*m-h*p*f,this._w=l*u*f+h*p*m;break;case"YZX":this._x=h*u*f+l*p*m,this._y=l*p*f+h*u*m,this._z=l*u*m-h*p*f,this._w=l*u*f-h*p*m;break;case"XZY":this._x=h*u*f-l*p*m,this._y=l*p*f-h*u*m,this._z=l*u*m+h*p*f,this._w=l*u*f+h*p*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-s*c,this._y=i*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{static{r.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-s*i),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=i+c*f+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new k,ef=new It,st=class r{static{r.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],m=n[8],x=i[0],g=i[3],d=i[6],v=i[1],b=i[4],y=i[7],M=i[2],w=i[5],S=i[8];return s[0]=a*x+o*v+c*M,s[3]=a*g+o*b+c*w,s[6]=a*d+o*y+c*S,s[1]=l*x+u*v+f*M,s[4]=l*g+u*b+f*w,s[7]=l*d+u*y+f*S,s[2]=h*x+p*v+m*M,s[5]=h*g+p*b+m*w,s[8]=h*d+p*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*s,p=l*s-a*c,m=t*f+n*h+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(i*l-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=h*x,e[4]=(u*t-i*c)*x,e[5]=(i*s-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new st,tf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ot&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),r}var pt=sm();function is(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Tr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var fr,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Pr("canvas")),fr.width=e.width,fr.height=e.height;let i=fr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=is(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Fl(i[a].image)):s.push(Fl(i[a]))}else s=Fl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var am=0,Nl=new k,_n=class r extends Fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Gn,i=Gn,s=Tt,a=Wn,o=vn,c=zn,l=r.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=_i(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ah;_n.DEFAULT_ANISOTROPY=1;var _t=class r{static{r.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],m=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(p+1)/2,M=(d+1)/2,w=(u+h)/4,S=(f+x)/4,_=(m+g)/4;return b>y&&b>M?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=w/n,s=S/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=_/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=S/s,i=_/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new _n(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class r{static{r.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,c,l,u,f,h,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,u,f,h,p,m,x,g)}set(e,t,n,i,s,a,o,c,l,u,f,h,p,m,x,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*f,m=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+m*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,p=c*f,m=l*u,x=l*f;t[0]=h+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,p=c*f,m=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,p=a*f,m=o*u,x=o*f;t[0]=c*u,t[4]=m*l-p,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=m*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*f+m,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,cm)}lookAt(e,t,n){let i=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),xs.crossVectors(n,ii),xs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),xs.crossVectors(n,ii)),xs.normalize(),vo.crossVectors(ii,xs),i[0]=xs.x,i[4]=vo.x,i[8]=ii.x,i[1]=xs.y,i[5]=vo.y,i[9]=ii.y,i[2]=xs.z,i[6]=vo.z,i[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],v=n[3],b=n[7],y=n[11],M=n[15],w=i[0],S=i[4],_=i[8],E=i[12],A=i[1],C=i[5],F=i[9],L=i[13],I=i[2],O=i[6],V=i[10],W=i[14],ee=i[3],N=i[7],Y=i[11],te=i[15];return s[0]=a*w+o*A+c*I+l*ee,s[4]=a*S+o*C+c*O+l*N,s[8]=a*_+o*F+c*V+l*Y,s[12]=a*E+o*L+c*W+l*te,s[1]=u*w+f*A+h*I+p*ee,s[5]=u*S+f*C+h*O+p*N,s[9]=u*_+f*F+h*V+p*Y,s[13]=u*E+f*L+h*W+p*te,s[2]=m*w+x*A+g*I+d*ee,s[6]=m*S+x*C+g*O+d*N,s[10]=m*_+x*F+g*V+d*Y,s[14]=m*E+x*L+g*W+d*te,s[3]=v*w+b*A+y*I+M*ee,s[7]=v*S+b*C+y*O+M*N,s[11]=v*_+b*F+y*V+M*Y,s[15]=v*E+b*L+y*W+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],x=e[7],g=e[11],d=e[15],v=c*p-l*h,b=o*p-l*f,y=o*h-c*f,M=a*p-l*u,w=a*h-c*u,S=a*f-o*u;return t*(x*v-g*b+d*y)-n*(m*v-g*M+d*w)+i*(m*b-x*M+d*S)-s*(m*y-x*w+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+i*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],x=e[13],g=e[14],d=e[15],v=t*o-n*a,b=t*c-i*a,y=t*l-s*a,M=n*c-i*o,w=n*l-s*o,S=i*l-s*c,_=u*x-f*m,E=u*g-h*m,A=u*d-p*m,C=f*g-h*x,F=f*d-p*x,L=h*d-p*g,I=v*L-b*F+y*C+M*A-w*E+S*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*L-c*F+l*C)*O,e[1]=(i*F-n*L-s*C)*O,e[2]=(x*S-g*w+d*M)*O,e[3]=(h*w-f*S-p*M)*O,e[4]=(c*A-a*L-l*E)*O,e[5]=(t*L-i*A+s*E)*O,e[6]=(g*y-m*S-d*b)*O,e[7]=(u*S-h*y+p*b)*O,e[8]=(a*F-o*A+l*_)*O,e[9]=(n*A-t*F-s*_)*O,e[10]=(m*w-x*y+d*v)*O,e[11]=(f*y-u*w-p*v)*O,e[12]=(o*E-a*C-c*_)*O,e[13]=(t*C-n*E+i*_)*O,e[14]=(x*b-m*M-g*v)*O,e[15]=(u*M-f*b+h*v)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,f=o+o,h=s*l,p=s*u,m=s*f,x=a*u,g=a*f,d=o*f,v=c*l,b=c*u,y=c*f,M=n.x,w=n.y,S=n.z;return i[0]=(1-(x+d))*M,i[1]=(p+y)*M,i[2]=(m-b)*M,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(h+d))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(m+b)*S,i[9]=(g-v)*S,i[10]=(1-(h+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),c=dr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),mi.copy(this);let l=1/a,u=1/o,f=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,a,o=yi,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===yi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Cr)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=yi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),p=-(n+i)/(n-i),m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===yi)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Cr)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new k,mi=new qe,om=new k(0,0,0),cm=new k(1,1,1),xs=new k,vo=new k,ii=new k,sf=new qe,rf=new It,Kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lm=0,af=new k,pr=new It,Ji=new qe,bo=new k,ha=new k,hm=new k,um=new It,of=new k(1,0,0),cf=new k(0,1,0),lf=new k(0,0,1),hf={type:"added"},fm={type:"removed"},mr={type:"childadded",child:null},Ul={type:"childremoved",child:null},St=class r extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new Kn,n=new It,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new st}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ha,bo,this.up):Ji.lookAt(bo,ha,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(Ji),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hf),mr.child=e,this.dispatchEvent(mr),mr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new k(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},yo={h:0,s:0,l:0};function zl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=zh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=zl(a,s,e+1/3),this.g=zl(a,s,e),this.b=zl(a,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return pt.workingToColorSpace(Hn.copy(this),e),Math.round(gt(Hn.r*255,0,255))*65536+Math.round(gt(Hn.g*255,0,255))*256+Math.round(gt(Hn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,i=Hn.g,s=Hn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Xt){pt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,i=Hn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(yo);let n=ba(vs.h,yo.h,t),i=ba(vs.s,yo.s,t),s=ba(vs.l,yo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Fe;Fe.NAMES=vd;var Sa=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new k,Zi=new k,Ol=new k,$i=new k,gr=new k,xr=new k,uf=new k,kl=new k,Bl=new k,Hl=new k,Gl=new _t,Vl=new _t,Wl=new _t,ws=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gi.subVectors(i,t),Zi.subVectors(n,t),Ol.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Zi),c=gi.dot(Ol),l=Zi.dot(Zi),u=Zi.dot(Ol),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*c-o*u)*h,m=(a*u-o*c)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Gl,s.x),a.addScaledVector(Vl,s.y),a.addScaledVector(Wl,s.z),a}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Zi.subVectors(e,t),gi.cross(Zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;gr.subVectors(i,n),xr.subVectors(s,n),kl.subVectors(e,n);let c=gr.dot(kl),l=xr.dot(kl);if(c<=0&&l<=0)return t.copy(n);Bl.subVectors(e,i);let u=gr.dot(Bl),f=xr.dot(Bl);if(u>=0&&f<=u)return t.copy(i);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(gr,a);Hl.subVectors(e,s);let p=gr.dot(Hl),m=xr.dot(Hl);if(m>=0&&p<=m)return t.copy(s);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(xr,o);let g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return uf.subVectors(s,i),o=(f-u)/(f-u+(p-m)),t.copy(i).addScaledVector(uf,o);let d=1/(g+x+h);return a=x*d,o=h*d,t.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Mo.subVectors(this.max,ua),vr.subVectors(e.a,ua),br.subVectors(e.b,ua),yr.subVectors(e.c,ua),bs.subVectors(br,vr),ys.subVectors(yr,br),Us.subVectors(vr,yr);let t=[0,-bs.z,bs.y,0,-ys.z,ys.y,0,-Us.z,Us.y,bs.z,0,-bs.x,ys.z,0,-ys.x,Us.z,0,-Us.x,-bs.y,bs.x,0,-ys.y,ys.x,0,-Us.y,Us.x,0];return!ql(t,vr,br,yr,Mo)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,vr,br,yr,Mo))?!1:(wo.crossVectors(bs,ys),t=[wo.x,wo.y,wo.z],ql(t,vr,br,yr,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new k,new k,new k,new k,new k,new k,new k,new k],xi=new k,_o=new Dn,vr=new k,br=new k,yr=new k,bs=new k,ys=new k,Us=new k,ua=new k,Mo=new k,wo=new k,zs=new k;function ql(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){zs.fromArray(r,s);let o=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ns=pm();function pm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function mm(r){Math.abs(r)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),r=gt(r,-65504,65504),ns.floatView[0]=r;let e=ns.uint32View[0],t=e>>23&511;return ns.baseTable[t]+((e&8388607)>>ns.shiftTable[t])}function gm(r){let e=r>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[e]+(r&1023)]+ns.exponentTable[e],ns.floatView[0]}var Mi=class{static toHalfFloat(e){return mm(e)}static fromHalfFloat(e){return gm(e)}},pn=new k,So=new Ke,xm=0,Ce=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ea=class extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=new Dn,fa=new k,Xl=new k,Kt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(Xl)),this.expandByPoint(fa.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bm=0,ui=new qe,jl=new St,_r=new k,si=new Dn,da=new Dn,In=new k,rt=class r extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?Ta:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(si.min,da.min),si.expandByPoint(In),In.addVectors(si.max,da.max),si.expandByPoint(In)):(si.expandByPoint(da.min),si.expandByPoint(da.max))}si.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)In.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(In));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)In.fromBufferAttribute(o,l),c&&(_r.fromBufferAttribute(e,l),In.add(_r)),i=Math.max(i,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new k,c[_]=new k;let l=new k,u=new k,f=new k,h=new Ke,p=new Ke,m=new Ke,x=new k,g=new k;function d(_,E,A){l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),h.fromBufferAttribute(s,_),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),u.sub(l),f.sub(l),p.sub(h),m.sub(h);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(C),o[_].add(x),o[E].add(x),o[A].add(x),c[_].add(g),c[E].add(g),c[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,E=v.length;_<E;++_){let A=v[_],C=A.start,F=A.count;for(let L=C,I=C+F;L<I;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new k,y=new k,M=new k,w=new k;function S(_){M.fromBufferAttribute(i,_),w.copy(M);let E=o[_];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),y.crossVectors(w,E);let C=y.dot(c[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,C)}for(let _=0,E=v.length;_<E;++_){let A=v[_],C=A.start,F=A.count;for(let L=C,I=C+F;L<I;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new k,s=new k,a=new k,o=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let d=0;d<u;d++)h[m++]=l[p++]}return new Ce(h,u,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},jn=new k,Nr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ce(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kl=new k,ym=new k,_m=new st,vi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Kl.subVectors(n,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_m.getNormalMatrix(e),i=this.coplanarPoint(Kl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,Qn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Vr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new k,Yl=new k,Eo=new k,To=new k,qs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yl.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Yl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=To.dot(this.direction),c=-To.dot(Eo),l=To.lengthSq(),u=Math.abs(1-a*a),f,h,p,m;if(u>0)if(f=a*c-o,h=a*o-c,m=s*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,p=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Yl).addScaledVector(Eo,h),p}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),i=es.dot(es)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,d=n.x-a.x,v=n.y-a.y,b=n.z-a.z,y=Math.abs(c),M=Math.abs(l),w=Math.abs(u),S,_,E,A,C,F,L,I,O,V,W,ee;if(y>=M&&y>=w?(E=c,F=f,O=m,ee=d,c>=0?(S=l,_=u,A=h,C=p,L=x,I=g,V=v,W=b):(S=u,_=l,A=p,C=h,L=g,I=x,V=b,W=v)):M>=w?(E=l,F=h,O=x,ee=v,l>=0?(S=u,_=c,A=p,C=f,L=g,I=m,V=b,W=d):(S=c,_=u,A=f,C=p,L=m,I=g,V=d,W=b)):(E=u,F=p,O=g,ee=b,u>=0?(S=c,_=l,A=f,C=h,L=m,I=x,V=d,W=v):(S=l,_=c,A=h,C=f,L=x,I=m,V=v,W=d)),E===0)return null;let N=S/E,Y=_/E,te=1/E,me=A-N*F,ve=C-Y*F,Qe=L-N*O,Ye=I-Y*O,Je=V-N*ee,Z=W-Y*ee,ie=Je*Ye-Z*Qe,ye=me*Z-ve*Je,Ne=Qe*ve-Ye*me;if(i){if(ie<0||ye<0||Ne<0)return null}else if((ie<0||ye<0||Ne<0)&&(ie>0||ye>0||Ne>0))return null;let ge=ie+ye+Ne;if(ge===0)return null;let xe=te*(ie*F+ye*O+Ne*ee);return(ge>0?xe<0:xe>0)?null:this.at(xe/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new qe,Os=new qs,Ao=new Kt,df=new k,Ro=new k,Co=new k,Po=new k,Jl=new k,Io=new k,pf=new k,Lo=new k,$e=class extends St{constructor(e=new rt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],f=s[c];u!==0&&(Jl.fromBufferAttribute(f,e),a?Io.addScaledVector(Jl,u):Io.addScaledVector(Jl.sub(t),u))}t.add(Io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Os.copy(e.ray).recast(e.near),!(Ao.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ao,df)===null||Os.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(ff.copy(s).invert(),Os.copy(e.ray).applyMatrix4(ff),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let w=o.getX(y),S=o.getX(y+1),_=o.getX(y+2);i=Do(this,d,e,n,l,u,f,w,S,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);i=Do(this,a,e,n,l,u,f,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let w=y,S=y+1,_=y+2;i=Do(this,d,e,n,l,u,f,w,S,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=g,b=g+1,y=g+2;i=Do(this,a,e,n,l,u,f,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function wm(r,e,t,n,i,s,a,o){let c;if(e.side===kn?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Bi,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Lo);return l<t.near||l>t.far?null:{distance:l,point:Lo.clone(),object:r}}function Do(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Ro),r.getVertexPosition(c,Co),r.getVertexPosition(l,Po);let u=wm(r,e,t,n,Ro,Co,Po,pf);if(u){let f=new k;ws.getBarycoord(pf,Ro,Co,Po,f),i&&(u.uv=ws.getInterpolatedAttribute(i,o,c,l,f,new Ke)),s&&(u.uv1=ws.getInterpolatedAttribute(s,o,c,l,f,new Ke)),a&&(u.normal=ws.getInterpolatedAttribute(a,o,c,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new k,materialIndex:0};ws.getNormal(Ro,Co,Po,h.normal),u.face=h,u.barycoord=f}return u}var pa=new _t,mf=new _t,gf=new _t,Sm=new _t,xf=new qe,Fo=new k,Zl=new Kt,vf=new qe,$l=new qs,Aa=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zl.copy(this.boundingSphere),Zl.applyMatrix4(i),e.ray.intersectsSphere(Zl)!==!1&&(vf.copy(i).invert(),$l.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&$l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===id?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;mf.fromBufferAttribute(i.attributes.skinIndex,e),gf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(pa.copy(t),t.set(0,0,0,0)):(pa.set(...t,1),t.set(0,0,0)),pa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=gf.getComponent(s);if(a!==0){let o=mf.getComponent(s);xf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Sm.copy(pa).applyMatrix4(xf),a)}}return t.isVector4&&(t.w=pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ur=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fn=class extends _n{constructor(e=null,t=1,n=1,i,s,a,o,c,l=nn,u=nn,f,h){super(null,a,o,c,l,u,i,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new qe,Em=new qe,Ra=class r{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Em;bf.multiplyMatrices(o,t[s]),bf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fn(t,e,e,vn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Xe("Skeleton: No bone found with UUID:",s),a=new Ur),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},sn=class extends Ce{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new qe,yf=new qe,No=[],_f=new Dn,Tm=new qe,ma=new $e,ga=new Kt,Jn=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),_f.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ga.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),yf.multiplyMatrices(n,Mr),ma.matrixWorld=yf,ma.raycast(e,No);for(let a=0,o=No.length;a<o;a++){let c=No[a];c.instanceId=s,c.object=this,t.push(c)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(i*this.count),i,this.count,Ps,xn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new Kt,Am=new Ke(.5,.5),Uo=new k,zr=class{constructor(e=new vi,t=new vi,n=new vi,i=new vi,s=new vi,a=new vi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],m=s[8],x=s[9],g=s[10],d=s[11],v=s[12],b=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-a,p-u,d-m,M-v).normalize(),i[1].setComponents(l+a,p+u,d+m,M+v).normalize(),i[2].setComponents(l+o,p+f,d+x,M+b).normalize(),i[3].setComponents(l-o,p-f,d-x,M-b).normalize(),n)i[4].setComponents(c,h,g,y).normalize(),i[5].setComponents(l-c,p-h,d-g,M-y).normalize();else if(i[4].setComponents(l-c,p-h,d-g,M-y).normalize(),t===yi)i[5].setComponents(l+c,p+h,d+g,M+y).normalize();else if(t===Cr)i[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Am.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Uo.x=i.normal.x>0?e.max.x:e.min.x,Uo.y=i.normal.y>0?e.max.y:e.min.y,Uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ni=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new k,ic=new k,Mf=new qe,xa=new qs,zo=new Kt,Ql=new k,wf=new k,Xs=class extends St{constructor(e=new rt,t=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)nc.fromBufferAttribute(t,i-1),ic.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new vt(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;Mf.copy(i).invert(),xa.copy(e.ray).applyMatrix4(Mf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let d=u.getX(x),v=u.getX(x+1),b=Oo(this,e,xa,c,d,v,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(p),d=Oo(this,e,xa,c,x,g,m-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let d=Oo(this,e,xa,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Oo(this,e,xa,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Oo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(nc.fromBufferAttribute(o,i),ic.fromBufferAttribute(o,s),t.distanceSqToSegment(nc,ic,Ql,wf)>n)return;Ql.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Ql);if(!(l<e.near||l>e.far))return{distance:l,point:wf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Sf=new k,Ef=new k,ss=class extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Sf.fromBufferAttribute(t,i),Ef.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sf.distanceTo(Ef);e.setAttribute("lineDistance",new vt(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends Xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tf=new qe,oh=new qs,ko=new Kt,Bo=new k,Pa=class extends St{constructor(e=new rt,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;Tf.copy(i).invert(),oh.copy(e.ray).applyMatrix4(Tf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=h,x=p;m<x;m++){let g=l.getX(m);Bo.fromBufferAttribute(f,g),Af(Bo,g,c,i,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=h,x=p;m<x;m++)Bo.fromBufferAttribute(f,m),Af(Bo,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Af(r,e,t,n,i,s,a){let o=oh.distanceSqToPoint(r);if(o<t){let c=new k;oh.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends _n{constructor(e=[],t=Rs,n,i,s,a,o,c,l,u){super(e,t,n,i,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends _n{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends _n{constructor(e,t,n=oi,i,s,a,o=nn,c=nn,l,u=Di,f=1){if(u!==Di&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sc=class extends Ui{constructor(e,t=oi,n=Rs,i,s,a=nn,o=nn,c,l=Di){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,p=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function m(x,g,d,v,b,y,M,w,S,_,E){let A=y/S,C=M/_,F=y/2,L=M/2,I=w/2,O=S+1,V=_+1,W=0,ee=0,N=new k;for(let Y=0;Y<V;Y++){let te=Y*C-L;for(let me=0;me<O;me++){let ve=me*A-F;N[x]=ve*v,N[g]=te*b,N[d]=I,l.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[d]=w>0?1:-1,u.push(N.x,N.y,N.z),f.push(me/S),f.push(1-Y/_),W+=1}}for(let Y=0;Y<_;Y++)for(let te=0;te<S;te++){let me=h+te+O*Y,ve=h+te+O*(Y+1),Qe=h+(te+1)+O*(Y+1),Ye=h+(te+1)+O*Y;c.push(me,ve,Ye),c.push(ve,Qe,Ye),ee+=6}o.addGroup(p,ee,E),p+=ee,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kr=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],h=[],p=[],m=0,x=[],g=n/2,d=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function v(){let y=new k,M=new k,w=0,S=(t-e)/n;for(let _=0;_<=s;_++){let E=[],A=_/s,C=A*(t-e)+e;for(let F=0;F<=i;F++){let L=F/i,I=L*c+o,O=Math.sin(I),V=Math.cos(I);M.x=C*O,M.y=-A*n+g,M.z=C*V,f.push(M.x,M.y,M.z),y.set(O,S,V).normalize(),h.push(y.x,y.y,y.z),p.push(L,1-A),E.push(m++)}x.push(E)}for(let _=0;_<i;_++)for(let E=0;E<s;E++){let A=x[E][_],C=x[E+1][_],F=x[E+1][_+1],L=x[E][_+1];(e>0||E!==0)&&(u.push(A,C,L),w+=3),(t>0||E!==s-1)&&(u.push(C,F,L),w+=3)}l.addGroup(d,w,0),d+=w}function b(y){let M=m,w=new Ke,S=new k,_=0,E=y===!0?e:t,A=y===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,g*A,0),h.push(0,A,0),p.push(.5,.5),m++;let C=m;for(let F=0;F<=i;F++){let I=F/i*c+o,O=Math.cos(I),V=Math.sin(I);S.x=E*V,S.y=g*A,S.z=E*O,f.push(S.x,S.y,S.z),h.push(0,A,0),w.x=O*.5+.5,w.y=V*.5*A+.5,p.push(w.x,w.y),m++}for(let F=0;F<i;F++){let L=M+F,I=C+F;y===!0?u.push(I,I+1,L):u.push(I+1,I,L),_+=3}l.addGroup(d,_,y===!0?1:2),d+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class r extends kr{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class r extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),l(n),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new k,y=new k,M=new k;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],y),p(t[w+2],M),c(b,y,M,v)}function c(v,b,y,M){let w=M+1,S=[];for(let _=0;_<=w;_++){S[_]=[];let E=v.clone().lerp(y,_/w),A=b.clone().lerp(y,_/w),C=w-_;for(let F=0;F<=C;F++)F===0&&_===w?S[_][F]=E:S[_][F]=E.clone().lerp(A,F/C)}for(let _=0;_<w;_++)for(let E=0;E<2*(w-_)-1;E++){let A=Math.floor(E/2);E%2===0?(h(S[_][A+1]),h(S[_+1][A]),h(S[_][A])):(h(S[_][A+1]),h(S[_+1][A+1]),h(S[_+1][A]))}}function l(v){let b=new k;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(v),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function u(){let v=new k;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let y=g(v)/2/Math.PI+.5,M=d(v)/Math.PI+.5;a.push(y,1-M)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],M=a[v+4],w=Math.max(b,y,M),S=Math.min(b,y,M);w>.9&&S<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function p(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){let v=new k,b=new k,y=new k,M=new k,w=new Ke,S=new Ke,_=new Ke;for(let E=0,A=0;E<s.length;E+=9,A+=6){v.set(s[E+0],s[E+1],s[E+2]),b.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),w.set(a[A+0],a[A+1]),S.set(a[A+2],a[A+3]),_.set(a[A+4],a[A+5]),M.copy(v).add(b).add(y).divideScalar(3);let C=g(M);x(w,A+0,v,C),x(S,A+2,b,C),x(_,A+4,y,C)}}function x(v,b,y,M){M<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Na=class r extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Nn=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,f=e/o,h=t/c,p=[],m=[],x=[],g=[];for(let d=0;d<u;d++){let v=d*h-a;for(let b=0;b<l;b++){let y=b*f-s;m.push(y,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let b=v+l*d,y=v+l*(d+1),M=v+1+l*(d+1),w=v+1+l*d;p.push(b,y,w),p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ua=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new k,h=new k,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let v=[],b=d/n,y=a+b*o,M=e*Math.cos(y),w=Math.sqrt(e*e-M*M),S=0;d===0&&a===0?S=.5/t:d===n&&c===Math.PI&&(S=-.5/t);for(let _=0;_<=t;_++){let E=_/t,A=i+E*s;f.x=-w*Math.cos(A),f.y=M,f.z=w*Math.sin(A),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(E+S,1-b),v.push(l++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let b=u[d][v+1],y=u[d][v],M=u[d+1][v],w=u[d+1][v+1];(d!==0||a>0)&&p.push(b,y,w),(d!==n-1||c<Math.PI)&&p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},za=class r extends Fa{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};function tr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Rf(i))i.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Rf(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function qn(r){let e={};for(let t=0;t<r.length;t++){let n=tr(r[t]);for(let i in n)e[i]=n[i]}return e}function Rf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Rm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function kh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var bd={clone:tr,merge:qn},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Es=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function qo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Im(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Lm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:s=e,o=2*t-n;break;case ah:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:a=e,c=2*n-t;break;case ah:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,d=-h*g+2*h*x-h*m,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,b=(-1-p)*g+(1.5+p)*x+.5*m,y=p*g-p*x;for(let M=0;M!==o;++M)s[M]=d*a[u+M]+v*a[l+M]+b*a[c+M]+y*a[f+M];return s}},cc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*f+a[c+h]*u;return s}},lc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends zi{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(i-t),x=1-m;for(let g=0;g!==o;++g)s[g]=a[l+g]*x+a[c+g]*m;return s}let h=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],d=p*h+m*2,v=f[d],b=f[d+1],y=e*h+m*2,M=u[y],w=u[y+1],S=Fm(n,t,v,M,i);s[m]=yd(S,x,b,w,g)}return s}};function yd(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Dm(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Fm(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=yd(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let c=Dm(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ei=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),qo(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;qo(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Hp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let f=o*n,h=f-n,p=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[h+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,qo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Pf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Gs;var rs=class extends ei{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Hs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Oa.prototype.ValueTypeName="color";var as=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};as.prototype.ValueTypeName="number";var uc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)It.slerpFlat(s,0,a,l-o,a,l,c);return s}},os=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends ei{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Hs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Ts.prototype.ValueTypeName="vector";var ka=class{constructor(e="",t=-1,n=[],i=sd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Um(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(ei.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=Im(c);c=Cf(c,1,u),l=Cf(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new as(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Nm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return Oa;case"quaternion":return os;case"bool":case"boolean":return rs;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Um(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Nm(r.type);if(r.times===void 0){let n=[],i=[];Lm(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),qo(r.settings)&&(t.settings={inTangents:Ms(r.settings.inTangents,Float32Array),outTangents:Ms(r.settings.outTangents,Float32Array)}),t}var Li={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(If(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!If(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function If(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fc=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new fc,wi=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},js=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Li.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:i});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ts[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,m=p!==0,x=0,g=new ReadableStream({start(d){v();function v(){f.read().then(({done:b,value:y})=>{if(b)d.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let w=0,S=u.length;w<S;w++){let _=u[w];_.onProgress&&_.onProgress(M)}d.enqueue(y),v()}},b=>{d.error(b)})}}});return new Response(g)}else throw new ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{Li.add(`file:${e}`,l);let u=ts[e];delete ts[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=ts[e];if(u===void 0)throw this.manager.itemError(e),l;delete ts[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=new WeakMap,dc=class extends wi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=wr.get(a);f===void 0&&(f=[],wr.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=Pr("img");function c(){u(),t&&t(this);let f=wr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}wr.delete(this),s.manager.itemEnd(e)}function l(f){u(),i&&i(f),Li.remove(`image:${e}`);let h=wr.get(this)||[];for(let p=0;p<h.length;p++){let m=h[p];m.onError&&m.onError(f)}wr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Ba=class extends wi{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Fn,o=new js(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(u){i!==void 0?i(u):tt(u);return}s._applyTexData(a,l),t&&t(a,l)},n,i),a}createDataTexture(e){let t=new Fn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Gn,e.wrapT=t.wrapT!==void 0?t.wrapT:Gn,e.magFilter=t.magFilter!==void 0?t.magFilter:Tt,e.minFilter=t.minFilter!==void 0?t.minFilter:Tt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Wn),t.mipmapCount===1&&(e.minFilter=Tt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Ks=class extends wi{constructor(e){super(e)}load(e,t,n,i){let s=new _n,a=new dc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Br=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var eh=new qe,Lf=new k,Df=new k,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;e.coordinateSystem===Cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new k,Go=new It,Ii=new k,Ha=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Go,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ho,Go,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new k,Ff=new Ke,Nf=new Ke,mn=class extends Ha{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Nf),t.subVectors(Nf,Ff)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lh=class extends Hr{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Br{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends Hr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Va=class extends Br{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oi=class extends Ha{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Hr{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ki=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var th=new WeakMap,Wa=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Li.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{th.has(a)===!0?(i&&i(th.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),th.set(c,l),Li.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=-90,Er=1,pc=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(Sr,Er,e,t);i.layers=this.layers,this.add(i);let s=new mn(Sr,Er,e,t);s.layers=this.layers,this.add(s);let a=new mn(Sr,Er,e,t);a.layers=this.layers,this.add(a);let o=new mn(Sr,Er,e,t);o.layers=this.layers,this.add(o);let c=new mn(Sr,Er,e,t);c.layers=this.layers,this.add(c);let l=new mn(Sr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},mc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bh="\\[\\]\\.:\\/",zm=new RegExp("["+Bh+"]","g"),Hh="[^"+Bh+"]",Om="[^"+Bh.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Bm=/(WCOD+)?/.source.replace("WCOD",Om),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Vm=new RegExp("^"+km+Bm+Hm+Gm+"$"),Wm=["material","materials","bones","map"],fh=class{constructor(e,t,n){let i=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=fh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var dh=class r{static{r.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Gh(r,e,t,n){let i=qm(n);switch(t){case Lh:return r*e;case Ps:return r*e/i.components*i.byteLength;case _c:return r*e/i.components*i.byteLength;case Is:return r*e*2/i.components*i.byteLength;case Mc:return r*e*2/i.components*i.byteLength;case Dh:return r*e*3/i.components*i.byteLength;case vn:return r*e*4/i.components*i.byteLength;case wc:return r*e*4/i.components*i.byteLength;case Xa:case ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Ac:return Math.max(r,16)*Math.max(e,8)/4;case Sc:case Tc:return Math.max(r,8)*Math.max(e,8)/2;case Rc:case Cc:case Ic:case Lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Ja:case Dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Yc:case Jc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zc:case $c:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Za:case Qc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(r){switch(r){case zn:case Rh:return{byteLength:1,components:1};case jr:case Ch:case Mn:return{byteLength:2,components:1};case bc:case yc:return{byteLength:2,components:4};case oi:case vc:case xn:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Vd(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function jm(r){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(r.bindBuffer(l,o),f.length===0)r.bufferSubData(l,0,u);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){let m=f[h],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){let x=f[p];r.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,o0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,X0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,j0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ix=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:Km,alphahash_pars_fragment:Ym,alphamap_fragment:Jm,alphamap_pars_fragment:Zm,alphatest_fragment:$m,alphatest_pars_fragment:Qm,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:b0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:M0,emissivemap_pars_fragment:w0,colorspace_fragment:S0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:B0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:F0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:U0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:O0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:q0,lights_physical_pars_fragment:X0,lights_fragment_begin:j0,lights_fragment_maps:K0,lights_fragment_end:Y0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:cg,morphnormal_vertex:lg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:_g,opaque_fragment:Mg,packing:wg,premultiplied_alpha_fragment:Sg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Fg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:zg,specularmap_fragment:Og,specularmap_pars_fragment:kg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:qg,uv_vertex:Xg,worldpos_vertex:jg,background_vert:Kg,background_frag:Yg,backgroundCube_vert:Jg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Qg,depth_vert:ex,depth_frag:tx,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:vx,meshphysical_frag:bx,meshtoon_vert:yx,meshtoon_frag:_x,points_vert:Mx,points_frag:wx,shadow_vert:Sx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Vi={basic:{uniforms:qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:qn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:qn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:qn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:qn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:qn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:qn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:qn([Ae.common,Ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:qn([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Vi.physical={uniforms:qn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var il={r:0,b:0,g:0},Rx=new qe,Wd=new st;Wd.set(-1,0,0,0,1,0,0,0,1);function Cx(r,e,t,n,i,s){let a=new Fe(0),o=i===!0?0:1,c,l,u=null,f=0,h=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=p(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===qa)?(l===void 0&&(l=new $e(new Vn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:tr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wd),l.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ot,(u!==y||f!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new Nn(2,2),new gn({name:"BackgroundMaterial",uniforms:tr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(il,kh(r)),t.buffers.color.setClear(il.r,il.g,il.b,b,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:d}}function Px(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,a=!1;function o(C,F,L,I,O){let V=!1,W=f(C,I,L,F);s!==W&&(s=W,l(s.object)),V=p(C,I,L,O),V&&m(C,I,L,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(C,F,L,I),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function u(C){return r.deleteVertexArray(C)}function f(C,F,L,I){let O=I.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let W=C.isInstancedMesh===!0?C.id:0,ee=V[W];ee===void 0&&(ee={},V[W]=ee);let N=ee[L.id];N===void 0&&(N={},ee[L.id]=N);let Y=N[O];return Y===void 0&&(Y=h(c()),N[O]=Y),Y}function h(C){let F=[],L=[],I=[];for(let O=0;O<t;O++)F[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,F,L,I){let O=s.attributes,V=F.attributes,W=0,ee=L.getAttributes();for(let N in ee)if(ee[N].location>=0){let te=O[N],me=V[N];if(me===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(me=C.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;W++}return s.attributesNum!==W||s.index!==I}function m(C,F,L,I){let O={},V=F.attributes,W=0,ee=L.getAttributes();for(let N in ee)if(ee[N].location>=0){let te=V[N];te===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));let me={};me.attribute=te,te&&te.data&&(me.data=te.data),O[N]=me,W++}s.attributes=O,s.attributesNum=W,s.index=I}function x(){let C=s.newAttributes;for(let F=0,L=C.length;F<L;F++)C[F]=0}function g(C){d(C,0)}function d(C,F){let L=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;L[C]=1,I[C]===0&&(r.enableVertexAttribArray(C),I[C]=1),O[C]!==F&&(r.vertexAttribDivisor(C,F),O[C]=F)}function v(){let C=s.newAttributes,F=s.enabledAttributes;for(let L=0,I=F.length;L<I;L++)F[L]!==C[L]&&(r.disableVertexAttribArray(L),F[L]=0)}function b(C,F,L,I,O,V,W){W===!0?r.vertexAttribIPointer(C,F,L,O,V):r.vertexAttribPointer(C,F,L,I,O,V)}function y(C,F,L,I){x();let O=I.attributes,V=L.getAttributes(),W=F.defaultAttributeValues;for(let ee in V){let N=V[ee];if(N.location>=0){let Y=O[ee];if(Y===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let te=Y.normalized,me=Y.itemSize,ve=e.get(Y);if(ve===void 0)continue;let Qe=ve.buffer,Ye=ve.type,Je=ve.bytesPerElement,Z=Ye===r.INT||Ye===r.UNSIGNED_INT||Y.gpuType===vc;if(Y.isInterleavedBufferAttribute){let ie=Y.data,ye=ie.stride,Ne=Y.offset;if(ie.isInstancedInterleavedBuffer){for(let ge=0;ge<N.locationSize;ge++)d(N.location+ge,ie.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ge=0;ge<N.locationSize;ge++)g(N.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Qe);for(let ge=0;ge<N.locationSize;ge++)b(N.location+ge,me/N.locationSize,Ye,te,ye*Je,(Ne+me/N.locationSize*ge)*Je,Z)}else{if(Y.isInstancedBufferAttribute){for(let ie=0;ie<N.locationSize;ie++)d(N.location+ie,Y.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ie=0;ie<N.locationSize;ie++)g(N.location+ie);r.bindBuffer(r.ARRAY_BUFFER,Qe);for(let ie=0;ie<N.locationSize;ie++)b(N.location+ie,me/N.locationSize,Ye,te,me*Je,me/N.locationSize*ie*Je,Z)}}else if(W!==void 0){let te=W[ee];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(N.location,te);break;case 3:r.vertexAttrib3fv(N.location,te);break;case 4:r.vertexAttrib4fv(N.location,te);break;default:r.vertexAttrib1fv(N.location,te)}}}}v()}function M(){E();for(let C in n){let F=n[C];for(let L in F){let I=F[L];for(let O in I){let V=I[O];for(let W in V)u(V[W].object),delete V[W];delete I[O]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let L in F){let I=F[L];for(let O in I){let V=I[O];for(let W in V)u(V[W].object),delete V[W];delete I[O]}}delete n[C.id]}function S(C){for(let F in n){let L=n[F];for(let I in L){let O=L[I];if(O[C.id]===void 0)continue;let V=O[C.id];for(let W in V)u(V[W].object),delete V[W];delete O[C.id]}}}function _(C){for(let F in n){let L=n[F],I=C.isInstancedMesh===!0?C.id:0,O=L[I];if(O!==void 0){for(let V in O){let W=O[V];for(let ee in W)u(W[ee].object),delete W[ee];delete O[V]}delete L[I],Object.keys(L).length===0&&delete n[F]}}}function E(){A(),a=!0,s!==i&&(s=i,l(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Ix(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(r.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Lx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==vn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let _=S===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==zn&&S!==xn&&!_&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:w}}function Dx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new vi,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?u(null):l();else{let v=s?0:n,b=v*4,y=d.clippingState||null;c.value=y,y=u(m,h,b,p);for(let M=0;M!==b;++M)y[M]=t[M];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let d=p+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Zr=4,Fx=6,Nx=20,Ux=256,eo=new Oi,Md=new Fe,Vh=null,Wh=0,qh=0,Xh=!1,zx=new k,nr=new k,rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=zx}=s;Vh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vh,Wh,qh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Mn,format:vn,colorSpace:yn,depthBuffer:!1},i=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ox(s)),this._blurMaterial=Bx(s,e,t),this._ggxMaterial=kx(s,e,t)}return i}_compileMaterial(e){let t=new $e(new rt,e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,n,i,s){let c=new mn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Md),f.toneMapping=ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Vn,new Yn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,d=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,d=!0):(g.color.copy(Md),d=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));let M=this._cubeSize;Jr(i,y*M,b>2?M:0,M,M),f.setRenderTarget(i),d&&f.render(x,c),f.render(e,c)}f.toneMapping=p,f.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Rs||e.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Jr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),h=l*1.25,p=f*h,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Zr?n-m+Zr:0),d=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=m-t,Jr(s,g,d,3*x,2*x),i.setRenderTarget(s),i.render(o,eo),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-n,Jr(e,g,d,3*x,2*x),i.setRenderTarget(e),i.render(o,eo)}_blur(e,t,n,i){let s=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,i,s){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[i],f=3*u*(i>this._lodMax-Zr?i-this._lodMax+Zr:0),h=4*(this._cubeSize-u);Jr(t,f,h,3*u,2*u),a.setRenderTarget(t),a.render(c,eo)}};function Ox(r){let e=[],t=[],n=r,i=r-Zr+1+Fx;for(let s=0;s<i;s++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,h=6,p=3,m=new Float32Array(p*h*f),x=new Float32Array(p*h*f);for(let d=0;d<f;d++){let v=d%3*2/3-1,b=d>2?0:-1,y=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];m.set(y,p*h*d);for(let M=0;M<h;M++){let w=u[M*2]*2-1,S=u[M*2+1]*2-1;d===0?nr.set(1,S,w):d===1?nr.set(-w,1,-S):d===2?nr.set(-w,S,1):d===3?nr.set(-1,S,-w):d===4?nr.set(-w,-1,S):nr.set(w,S,-1),nr.toArray(x,(d*h+M)*p)}}let g=new rt;g.setAttribute("position",new Ce(m,p)),g.setAttribute("outputDirection",new Ce(x,p)),t.push(new $e(g,null)),n>Zr&&n--}return{lodMeshes:t,sizeLods:e}}function wd(r,e,t){let n=new Ln(r,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function kx(r,e,t){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ux,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Bx(r,e,t){return new gn({name:"SphericalGaussianBlur",defines:{SAMPLES:Nx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:cl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Sd(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Ed(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function cl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var al=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ia(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Vn(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Hi});s.uniforms.tEquirect.value=t;let a=new $e(i,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Tt),new pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}};function Hx(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===qr||p===gc)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new al(m.height);return x.fromEquirectangularTexture(r,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,m=p===qr||p===gc,x=p===Rs||p===Qs;if(m||x){let g=t.get(h),d=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new rl(r)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new rl(r)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===qr?h.mapping=Rs:p===gc&&(h.mapping=Qs),h}function c(h){let p=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&p++;return p===m}function l(h){let p=h.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Gx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Bs("WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(r,e,t,n){let i={},s=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete i[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)e.update(h[p],r.ARRAY_BUFFER)}function l(f){let h=[],p=f.index,m=f.attributes.position,x=0;if(m===void 0)return;if(p!==null){let v=p.array;x=p.version;for(let b=0,y=v.length;b<y;b+=3){let M=v[b+0],w=v[b+1],S=v[b+2];h.push(M,w,w,S,S,M)}}else{let v=m.array;x=m.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let M=b+0,w=b+1,S=b+2;h.push(M,w,w,S,S,M)}}let g=new(m.count>=65535?Ta:Ea)(h,1);g.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,g)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Wx(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,h){r.drawElements(n,h,s,f*a),t.update(h,n,1)}function l(f,h,p){p!==0&&(r.drawElementsInstanced(n,h,s,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let x=0;for(let g=0;g<p;g++)x+=h[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Xx(r,e,t){let n=new WeakMap,i=new _t;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*f),S=new Ma(w,y,M,f);S.type=xn,S.needsUpdate=!0;let _=b*4;for(let A=0;A<f;A++){let C=g[A],F=d[A],L=v[A],I=y*M*4*A;for(let O=0;O<C.count;O++){let V=O*_;p===!0&&(i.fromBufferAttribute(C,O),w[I+V+0]=i.x,w[I+V+1]=i.y,w[I+V+2]=i.z,w[I+V+3]=0),m===!0&&(i.fromBufferAttribute(F,O),w[I+V+4]=i.x,w[I+V+5]=i.y,w[I+V+6]=i.z,w[I+V+7]=0),x===!0&&(i.fromBufferAttribute(L,O),w[I+V+8]=i.x,w[I+V+9]=i.y,w[I+V+10]=i.z,w[I+V+11]=L.itemSize===4?i.w:1)}}h={count:f,texture:S,size:new Ke(y,M)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function jx(r,e,t,n,i){let s=new WeakMap;function a(l){let u=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Kx={[yh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function Yx(r,e,t,n,i,s){let a=new Ln(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new rt;l.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new $e(l,u),h=new Oi(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,d=null,v=[],b=!1;this.setSize=function(y,M){a.setSize(y,M),o!==null&&o.setSize(y,M),c!==null&&c.setSize(y,M);for(let w=0;w<v.length;w++){let S=v[w];S.setSize&&S.setSize(y,M)}},this.setEffects=function(y){v=y,b=v.length>0&&v[0].isRenderPass===!0;let M=a.width,w=a.height;v.length>0&&o===null&&(o=new Ln(M,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(M,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<v.length;S++){let _=v[S];_.setSize&&_.setSize(M,w)}},this.begin=function(y,M){if(x||y.toneMapping===ai&&v.length===0)return!1;if(d=M,M!==null){let w=M.width,S=M.height;(a.width!==w||a.height!==S)&&this.setSize(w,S)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=ai,!0},this.hasRenderPass=function(){return b},this.end=function(y,M){y.toneMapping=g,x=!0;let w=a,S=o;for(let _=0;_<v.length;_++){let E=v[_];E.enabled!==!1&&(E.render(y,S,w,M),E.needsSwap!==!1&&(w=S,S=S===o?c:o))}if(p!==y.outputColorSpace||m!==y.toneMapping){p=y.outputColorSpace,m=y.toneMapping,u.defines={},pt.getTransfer(p)===Ot&&(u.defines.SRGB_TRANSFER="");let _=Kx[m];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(d),y.render(f,h),d=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var qd=new _n,Yh=new Ui(1,1),Xd=new Ma,jd=new tc,Kd=new Ia,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function Qr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Td[i];if(s===void 0&&(s=new Float32Array(i),Td[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function wn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Sn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ll(r,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Jx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;r.uniform2fv(this.addr,e),Sn(t,e)}}function $x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;r.uniform3fv(this.addr,e),Sn(t,e)}}function Qx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;r.uniform4fv(this.addr,e),Sn(t,e)}}function ev(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;Pd.set(n),r.uniformMatrix2fv(this.addr,!1,Pd),Sn(t,n)}}function tv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;Cd.set(n),r.uniformMatrix3fv(this.addr,!1,Cd),Sn(t,n)}}function nv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;Rd.set(n),r.uniformMatrix4fv(this.addr,!1,Rd),Sn(t,n)}}function iv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function sv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;r.uniform2iv(this.addr,e),Sn(t,e)}}function rv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;r.uniform3iv(this.addr,e),Sn(t,e)}}function av(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;r.uniform4iv(this.addr,e),Sn(t,e)}}function ov(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function cv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;r.uniform2uiv(this.addr,e),Sn(t,e)}}function lv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;r.uniform3uiv(this.addr,e),Sn(t,e)}}function hv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;r.uniform4uiv(this.addr,e),Sn(t,e)}}function uv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Yh.compareFunction=t.isReversedDepthBuffer()?nl:tl,s=Yh):s=qd,t.setTexture2D(e||s,i)}function fv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jd,i)}function dv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Kd,i)}function pv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xd,i)}function mv(r){switch(r){case 5126:return Jx;case 35664:return Zx;case 35665:return $x;case 35666:return Qx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return cv;case 36295:return lv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(r,e){r.uniform1fv(this.addr,e)}function xv(r,e){let t=Qr(e,this.size,2);r.uniform2fv(this.addr,t)}function vv(r,e){let t=Qr(e,this.size,3);r.uniform3fv(this.addr,t)}function bv(r,e){let t=Qr(e,this.size,4);r.uniform4fv(this.addr,t)}function yv(r,e){let t=Qr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _v(r,e){let t=Qr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mv(r,e){let t=Qr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function wv(r,e){r.uniform1iv(this.addr,e)}function Sv(r,e){r.uniform2iv(this.addr,e)}function Ev(r,e){r.uniform3iv(this.addr,e)}function Tv(r,e){r.uniform4iv(this.addr,e)}function Av(r,e){r.uniform1uiv(this.addr,e)}function Rv(r,e){r.uniform2uiv(this.addr,e)}function Cv(r,e){r.uniform3uiv(this.addr,e)}function Pv(r,e){r.uniform4uiv(this.addr,e)}function Iv(r,e,t){let n=this.cache,i=e.length,s=ll(t,i);wn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Yh:a=qd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Lv(r,e,t){let n=this.cache,i=e.length,s=ll(t,i);wn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jd,s[a])}function Dv(r,e,t){let n=this.cache,i=e.length,s=ll(t,i);wn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Kd,s[a])}function Fv(r,e,t){let n=this.cache,i=e.length,s=ll(t,i);wn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Xd,s[a])}function Nv(r){switch(r){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return bv;case 35674:return yv;case 35675:return _v;case 35676:return Mv;case 5124:case 35670:return wv;case 35667:case 35671:return Sv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Fv}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Id(r,e){r.seq.push(e),r.map[e.id]=e}function Uv(r,e,t){let n=r.name,i=n.length;for(jh.lastIndex=0;;){let s=jh.exec(n),a=jh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Id(t,l===void 0?new Jh(o,r,e):new Zh(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new $h(o),Id(t,f)),t=f}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Uv(o,c,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ld(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var zv=37297,Ov=0;function kv(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dd=new st;function Bv(r){pt._getMatrix(Dd,pt.workingColorSpace,r);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case ya:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Fd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+kv(r.getShaderSource(e),o)}else return s}function Hv(r,e){let t=Bv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Gv={[yh]:"Linear",[_h]:"Reinhard",[Mh]:"Cineon",[wh]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[Sh]:"Custom"};function Vv(r,e){let t=Gv[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new k;function Wv(){pt.getLuminanceCoefficients(sl);let r=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Xv(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jv(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function no(r){return r!==""}function Nd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(r){return r.replace(Kv,Jv)}var Yv=new Map;function Jv(r,e){let t=ot[e];if(t===void 0){let n=Yv.get(e);if(n!==void 0)t=ot[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Qh(t)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(r){return r.replace(Zv,$v)}function $v(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Od(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qv={[Js]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function eb(r){return Qv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tb={[Rs]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE",[qa]:"ENVMAP_TYPE_CUBE_UV"};function nb(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":tb[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var ib={[Qs]:"ENVMAP_MODE_REFRACTION"};function sb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rb={[bh]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function ab(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":rb[r.combine]||"ENVMAP_BLENDING_NONE"}function ob(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cb(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=eb(t),l=nb(t),u=sb(t),f=ab(t),h=ob(t),p=qv(t),m=Xv(s),x=i.createProgram(),g,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),d.length>0&&(d+=`
`)):(g=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),d=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?ot.tonemapping_pars_fragment:"",t.toneMapping!==ai?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),a=Qh(a),a=Nd(a,t),a=Ud(a,t),o=Qh(o),o=Nd(o,t),o=Ud(o,t),a=zd(a),o=zd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=v+g+a,y=v+d+o,M=Ld(i,i.VERTEX_SHADER,b),w=Ld(i,i.FRAGMENT_SHADER,y);i.attachShader(x,M),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",L=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(w)||"",O=F.trim(),V=L.trim(),W=I.trim(),ee=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ee=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,w);else{let Y=Fd(i,M,"vertex"),te=Fd(i,w,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Y+`
`+te)}else O!==""?Xe("WebGLProgram: Program Info Log:",O):(V===""||W==="")&&(N=!1);N&&(C.diagnostics={runnable:ee,programLog:O,vertexShader:{log:V,prefix:g},fragmentShader:{log:W,prefix:d}})}i.deleteShader(M),i.deleteShader(w),_=new $r(i,x),E=jv(i,x)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,zv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var lb=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=lb++,this.code=e,this.usedTimes=0}};function hb(r){return r===Is||r===Ja||r===Za}function ub(r,e,t,n,i,s){let a=new wa,o=new eu,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,E,A,C,F,L){let I=C.fog,O=F.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ee=e.get(_.envMap||V,W),N=ee&&ee.mapping===qa?ee.image.height:null,Y=p[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=te!==void 0?te.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let Qe,Ye,Je,Z;if(Y){let Dt=Vi[Y];Qe=Dt.vertexShader,Ye=Dt.fragmentShader}else{Qe=_.vertexShader,Ye=_.fragmentShader;let Dt=o.getVertexShaderStage(_),Ve=o.getFragmentShaderStage(_);o.update(_,Dt,Ve),Je=Dt.id,Z=Ve.id}let ie=r.getRenderTarget(),ye=r.state.buffers.depth.getReversed(),Ne=F.isInstancedMesh===!0,ge=F.isBatchedMesh===!0,xe=!!_.map,Ut=!!_.matcap,U=!!ee,Oe=!!_.aoMap,dt=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,Lt=!!_.normalMap,Vt=!!_.displacementMap,kt=!!_.emissiveMap,at=!!_.metalnessMap,Rt=!!_.roughnessMap,B=_.anisotropy>0,et=_.clearcoat>0,bt=_.dispersion>0,D=_.retroreflectivity>0,T=_.iridescence>0,X=_.sheen>0,J=_.transmission>0,Q=B&&!!_.anisotropyMap,pe=et&&!!_.clearcoatMap,_e=et&&!!_.clearcoatNormalMap,ae=et&&!!_.clearcoatRoughnessMap,se=T&&!!_.iridescenceMap,Me=T&&!!_.iridescenceThicknessMap,Be=X&&!!_.sheenColorMap,Se=X&&!!_.sheenRoughnessMap,be=!!_.specularMap,He=!!_.specularColorMap,Ze=!!_.specularIntensityMap,it=J&&!!_.transmissionMap,z=J&&!!_.thicknessMap,fe=!!_.gradientMap,oe=!!_.alphaMap,we=_.alphaTest>0,Re=!!_.alphaHash,ce=!!_.extensions,je=ai;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(je=r.toneMapping);let ke={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:Ye,defines:_.defines,customVertexShaderID:Je,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ge,batchingColor:ge&&F._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&F.instanceColor!==null,instancingMorph:Ne&&F.morphTexture!==null,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:Ut,envMap:U,envMapMode:U&&ee.mapping,envMapCubeUVHeight:N,aoMap:Oe,lightMap:dt,bumpMap:nt,normalMap:Lt,displacementMap:Vt,emissiveMap:kt,normalMapObjectSpace:Lt&&_.normalMapType===ad,normalMapTangentSpace:Lt&&_.normalMapType===el,packedNormalMap:Lt&&_.normalMapType===el&&hb(_.normalMap.format),metalnessMap:at,roughnessMap:Rt,anisotropy:B,anisotropyMap:Q,clearcoat:et,clearcoatMap:pe,clearcoatNormalMap:_e,clearcoatRoughnessMap:ae,dispersion:bt,retroreflection:D,iridescence:T,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:X,sheenColorMap:Be,sheenRoughnessMap:Se,specularMap:be,specularColorMap:He,specularIntensityMap:Ze,transmission:J,transmissionMap:it,thicknessMap:z,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Vr&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:we,alphaHash:Re,combine:_.combine,mapUv:xe&&m(_.map.channel),aoMapUv:Oe&&m(_.aoMap.channel),lightMapUv:dt&&m(_.lightMap.channel),bumpMapUv:nt&&m(_.bumpMap.channel),normalMapUv:Lt&&m(_.normalMap.channel),displacementMapUv:Vt&&m(_.displacementMap.channel),emissiveMapUv:kt&&m(_.emissiveMap.channel),metalnessMapUv:at&&m(_.metalnessMap.channel),roughnessMapUv:Rt&&m(_.roughnessMap.channel),anisotropyMapUv:Q&&m(_.anisotropyMap.channel),clearcoatMapUv:pe&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(_.sheenRoughnessMap.channel),specularMapUv:be&&m(_.specularMap.channel),specularColorMapUv:He&&m(_.specularColorMap.channel),specularIntensityMapUv:Ze&&m(_.specularIntensityMap.channel),transmissionMapUv:it&&m(_.transmissionMap.channel),thicknessMapUv:z&&m(_.thicknessMap.channel),alphaMapUv:oe&&m(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Lt||B),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(xe||oe),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Lt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:je,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function g(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)E.push(A),E.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(d(E,_),v(E,_),E.push(r.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function d(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function v(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let E=p[_.type],A;if(E){let C=Vi[E];A=bd.clone(C.uniforms)}else A=_.uniforms;return A}function y(_,E){let A=u.get(E);return A!==void 0?++A.usedTimes:(A=new cb(r,E,_,i),l.push(A),u.set(E,A)),A}function M(_){if(--_.usedTimes===0){let E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:S}}function fb(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function db(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function kd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Bd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,x,g,d){let v=r[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:d},r[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=m,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=d),e++,v}function c(h,p,m,x,g,d,v){v.reversedDepth===!0&&(g=-g);let b=o(h,p,m,x,g,d);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function l(h,p,m,x,g,d){let v=o(h,p,m,x,g,d);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,p){t.length>1&&t.sort(h||db),n.length>1&&n.sort(p||kd),i.length>1&&i.sort(p||kd)}function f(){for(let h=e,p=r.length;h<p;h++){let m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:f,sort:u}}function pb(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Bd,r.set(n,[a])):i>=s.length?(a=new Bd,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function mb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Fe};break;case"SpotLight":t={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function gb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var xb=0;function vb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function bb(r){let e=new mb,t=gb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,s=new qe,a=new qe;function o(l){let u=0,f=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,b=0,y=0,M=0,w=0,S=0,_=0,E=0,A=0;l.sort(vb);for(let F=0,L=l.length;F<L;F++){let I=l[F],O=I.color,V=I.intensity,W=I.distance,ee=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Is?ee=I.shadow.map.texture:ee=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*V,f+=O.g*V,h+=O.b*V;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],V);A++}else if(I.isSunLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=ee;let me=Y.getViewportCount();for(let ve=0;ve<me;ve++)n.sunShadowMatrix[x+ve]=Y.getMatrix(ve),n.sunShadowCascade[x+ve]=Y._cascadeData[ve];x+=me,m++}n.sun[p]=N,p++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=ee,n.directionalShadowMatrix[g]=I.shadow.matrix,M++}n.directional[g]=N,g++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(O).multiplyScalar(V),N.distance=W,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;let Y=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,Y.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ee,S++}v++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(O).multiplyScalar(V),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=N,b++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,n.pointShadow[d]=te,n.pointShadowMap[d]=ee,n.pointShadowMatrix[d]=I.shadow.matrix,w++}n.point[d]=N,d++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(V),N.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[y]=N,y++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==d||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==S||C.numSpotMaps!==_||C.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=d,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.sunLength=p,C.directionalLength=g,C.pointLength=d,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=S,C.numSpotMaps=_,C.numLightProbes=A,n.version=xb++)}function c(l,u){let f=0,h=0,p=0,m=0,x=0,g=0,d=u.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let y=l[v];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),f++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(d),h++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:o,setupView:c,state:n}}function Hd(r){let e=new bb(r),t=[],n=[],i=[];function s(h){f.camera=h,t.length=0,n.length=0,i.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){i.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function yb(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Hd(r),e.set(i,[o])):s>=a.length?(o=new Hd(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Sb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Gd=new qe,to=new k,Kh=new k;function Eb(r,e,t){let n=new zr,i=new Ke,s=new Ke,a=new _t,o=new Es,c=new ac,l={},u=t.maxTextureSize,f={[Bi]:kn,[kn]:Bi,[cn]:cn},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:_b,fragmentShader:Mb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let d=this.type;this.render=function(w,S,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Of&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let E=r.getRenderTarget(),A=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=d!==this.type;L&&S.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=w.length;I<O;I++){let V=w[I],W=V.shadow;if(W===void 0){Xe("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ee=W.getFrameExtents();i.multiply(ee),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ee.x),i.x=s.x*ee.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ee.y),i.y=s.y*ee.y,W.mapSize.y=s.y));let N=r.state.buffers.depth.getReversed();if(W.camera._reversedDepth=N,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Gr){if(V.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ln(i.x,i.y,{format:Is,type:Mn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new Ui(i.x,i.y,xn),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=Di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn}else V.isPointLight?(W.map=new al(i.x),W.map.depthTexture=new sc(i.x,oi)):(W.map=new Ln(i.x,i.y),W.map.depthTexture=new Ui(i.x,i.y,oi)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=Di,this.type===Js?(W.map.depthTexture.compareFunction=N?nl:tl,W.map.depthTexture.minFilter=Tt,W.map.depthTexture.magFilter=Tt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,_);for(let te=0;te<Y;te++){let me=W.getCamera(te);if(V.isPointLight){let ve=W.camera,Qe=W.matrix,Ye=V.distance||ve.far;Ye!==ve.far&&(ve.far=Ye,ve.updateProjectionMatrix()),to.setFromMatrixPosition(V.matrixWorld),ve.position.copy(to),Kh.copy(ve.position),Kh.add(wb[te]),ve.up.copy(Sb[te]),ve.lookAt(Kh),ve.updateMatrixWorld(),Qe.makeTranslation(-to.x,-to.y,-to.z),Gd.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Gd,ve.coordinateSystem,ve.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)r.setRenderTarget(W.map,te),r.clear();else{te===0&&(r.setRenderTarget(W.map),r.clear());let ve=W.getViewport(te);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),F.viewport(a)}n=W.getFrustum(te),y(S,_,me,V,this.type)}W.isPointLightShadow!==!0&&this.type===Gr&&v(W,_),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,r.setRenderTarget(E,A,C)};function v(w,S){let _=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(i.x,i.y,{format:Is,type:Mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,_,h,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,_,p,x,null)}function b(w,S,_,E){let A=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=_.isPointLight===!0?c:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let F=A.uuid,L=S.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let O=I[L];O===void 0&&(O=A.clone(),I[L]=O,S.addEventListener("dispose",M)),A=O}if(A.visible=S.visible,A.wireframe=S.wireframe,E===Gr?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:f[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=r.properties.get(A);F.light=_}return A}function y(w,S,_,E,A){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Gr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let L=e.update(w),I=w.material;if(Array.isArray(I)){let O=L.groups;for(let V=0,W=O.length;V<W;V++){let ee=O[V],N=I[ee.materialIndex];if(N&&N.visible){let Y=b(w,N,E,A);w.onBeforeShadow(r,w,S,_,L,Y,ee),r.renderBufferDirect(_,null,L,Y,w,ee),w.onAfterShadow(r,w,S,_,L,Y,ee)}}}else if(I.visible){let O=b(w,I,E,A);w.onBeforeShadow(r,w,S,_,L,O,null),r.renderBufferDirect(_,null,L,O,w,null),w.onAfterShadow(r,w,S,_,L,O,null)}}let F=w.children;for(let L=0,I=F.length;L<I;L++)y(F[L],S,_,E,A)}function M(w){w.target.removeEventListener("dispose",M);for(let _ in l){let E=l[_],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Tb(r,e){function t(){let z=!1,fe=new _t,oe=null,we=new _t(0,0,0,0);return{setMask:function(Re){oe!==Re&&!z&&(r.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){z=Re},setClear:function(Re,ce,je,ke,Dt){Dt===!0&&(Re*=ke,ce*=ke,je*=ke),fe.set(Re,ce,je,ke),we.equals(fe)===!1&&(r.clearColor(Re,ce,je,ke),we.copy(fe))},reset:function(){z=!1,oe=null,we.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,oe=null,we=null,Re=null;return{setReversed:function(ce){if(fe!==ce){let je=e.get("EXT_clip_control");ce?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),fe=ce;let ke=Re;Re=null,this.setClear(ke)}},getReversed:function(){return fe},setTest:function(ce){ce?ie(r.DEPTH_TEST):ye(r.DEPTH_TEST)},setMask:function(ce){oe!==ce&&!z&&(r.depthMask(ce),oe=ce)},setFunc:function(ce){if(fe&&(ce=xd[ce]),we!==ce){switch(ce){case Xo:r.depthFunc(r.NEVER);break;case jo:r.depthFunc(r.ALWAYS);break;case Ko:r.depthFunc(r.LESS);break;case Ar:r.depthFunc(r.LEQUAL);break;case Yo:r.depthFunc(r.EQUAL);break;case Jo:r.depthFunc(r.GEQUAL);break;case Zo:r.depthFunc(r.GREATER);break;case $o:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}we=ce}},setLocked:function(ce){z=ce},setClear:function(ce){Re!==ce&&(Re=ce,fe&&(ce=1-ce),r.clearDepth(ce))},reset:function(){z=!1,oe=null,we=null,Re=null,fe=!1}}}function i(){let z=!1,fe=null,oe=null,we=null,Re=null,ce=null,je=null,ke=null,Dt=null;return{setTest:function(Ve){z||(Ve?ie(r.STENCIL_TEST):ye(r.STENCIL_TEST))},setMask:function(Ve){fe!==Ve&&!z&&(r.stencilMask(Ve),fe=Ve)},setFunc:function(Ve,En,Et){(oe!==Ve||we!==En||Re!==Et)&&(r.stencilFunc(Ve,En,Et),oe=Ve,we=En,Re=Et)},setOp:function(Ve,En,Et){(ce!==Ve||je!==En||ke!==Et)&&(r.stencilOp(Ve,En,Et),ce=Ve,je=En,ke=Et)},setLocked:function(Ve){z=Ve},setClear:function(Ve){Dt!==Ve&&(r.clearStencil(Ve),Dt=Ve)},reset:function(){z=!1,fe=null,oe=null,we=null,Re=null,ce=null,je=null,ke=null,Dt=null}}}let s=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},f={},h={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,b=null,y=null,M=null,w=null,S=null,_=new Fe(0,0,0),E=0,A=!1,C=null,F=null,L=null,I=null,O=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=ee>=1):N.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=ee>=2);let Y=null,te={},me=r.getParameter(r.SCISSOR_BOX),ve=r.getParameter(r.VIEWPORT),Qe=new _t().fromArray(me),Ye=new _t().fromArray(ve);function Je(z,fe,oe,we){let Re=new Uint8Array(4),ce=r.createTexture();r.bindTexture(z,ce),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let je=0;je<oe;je++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,we,0,r.RGBA,r.UNSIGNED_BYTE,Re):r.texImage2D(fe+je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Re);return ce}let Z={};Z[r.TEXTURE_2D]=Je(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Je(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Je(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Je(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(r.DEPTH_TEST),a.setFunc(Ar),nt(!1),Lt(ph),ie(r.CULL_FACE),Oe(Hi);function ie(z){u[z]!==!0&&(r.enable(z),u[z]=!0)}function ye(z){u[z]!==!1&&(r.disable(z),u[z]=!1)}function Ne(z,fe){return h[z]!==fe?(r.bindFramebuffer(z,fe),h[z]=fe,z===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=fe),z===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function ge(z,fe){let oe=m,we=!1;if(z){oe=p.get(fe),oe===void 0&&(oe=[],p.set(fe,oe));let Re=z.textures;if(oe.length!==Re.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let ce=0,je=Re.length;ce<je;ce++)oe[ce]=r.COLOR_ATTACHMENT0+ce;oe.length=Re.length,we=!0}}else oe[0]!==r.BACK&&(oe[0]=r.BACK,we=!0);we&&r.drawBuffers(oe)}function xe(z){return x!==z?(r.useProgram(z),x=z,!0):!1}let Ut={[$s]:r.FUNC_ADD,[kf]:r.FUNC_SUBTRACT,[Bf]:r.FUNC_REVERSE_SUBTRACT};Ut[Hf]=r.MIN,Ut[Gf]=r.MAX;let U={[As]:r.ZERO,[Vf]:r.ONE,[Wf]:r.SRC_COLOR,[xh]:r.SRC_ALPHA,[Jf]:r.SRC_ALPHA_SATURATE,[Kf]:r.DST_COLOR,[Xf]:r.DST_ALPHA,[qf]:r.ONE_MINUS_SRC_COLOR,[vh]:r.ONE_MINUS_SRC_ALPHA,[Yf]:r.ONE_MINUS_DST_COLOR,[jf]:r.ONE_MINUS_DST_ALPHA,[Zf]:r.CONSTANT_COLOR,[$f]:r.ONE_MINUS_CONSTANT_COLOR,[Qf]:r.CONSTANT_ALPHA,[ed]:r.ONE_MINUS_CONSTANT_ALPHA};function Oe(z,fe,oe,we,Re,ce,je,ke,Dt,Ve){if(z===Hi){g===!0&&(ye(r.BLEND),g=!1);return}if(g===!1&&(ie(r.BLEND),g=!0),z!==Wr){if(z!==d||Ve!==A){if((v!==$s||M!==$s)&&(r.blendEquation(r.FUNC_ADD),v=$s,M=$s),Ve)switch(z){case Vr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zs:r.blendFunc(r.ONE,r.ONE);break;case mh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:tt("WebGLState: Invalid blending: ",z);break}else switch(z){case Vr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",z);break}b=null,y=null,w=null,S=null,_.set(0,0,0),E=0,d=z,A=Ve}return}Re=Re||fe,ce=ce||oe,je=je||we,(fe!==v||Re!==M)&&(r.blendEquationSeparate(Ut[fe],Ut[Re]),v=fe,M=Re),(oe!==b||we!==y||ce!==w||je!==S)&&(r.blendFuncSeparate(U[oe],U[we],U[ce],U[je]),b=oe,y=we,w=ce,S=je),(ke.equals(_)===!1||Dt!==E)&&(r.blendColor(ke.r,ke.g,ke.b,Dt),_.copy(ke),E=Dt),d=z,A=!1}function dt(z,fe){z.side===cn?ye(r.CULL_FACE):ie(r.CULL_FACE);let oe=z.side===kn;fe&&(oe=!oe),nt(oe),z.blending===Vr&&z.transparent===!1?Oe(Hi):Oe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;o.setTest(we),we&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),kt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):ye(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(z){C!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),C=z)}function Lt(z){z!==Uf?(ie(r.CULL_FACE),z!==F&&(z===ph?r.cullFace(r.BACK):z===zf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ye(r.CULL_FACE),F=z}function Vt(z){z!==L&&(W&&r.lineWidth(z),L=z)}function kt(z,fe,oe){z?(ie(r.POLYGON_OFFSET_FILL),(I!==fe||O!==oe)&&(I=fe,O=oe,a.getReversed()&&(fe=-fe),r.polygonOffset(fe,oe))):ye(r.POLYGON_OFFSET_FILL)}function at(z){z?ie(r.SCISSOR_TEST):ye(r.SCISSOR_TEST)}function Rt(z){z===void 0&&(z=r.TEXTURE0+V-1),Y!==z&&(r.activeTexture(z),Y=z)}function B(z,fe,oe){oe===void 0&&(Y===null?oe=r.TEXTURE0+V-1:oe=Y);let we=te[oe];we===void 0&&(we={type:void 0,texture:void 0},te[oe]=we),(we.type!==z||we.texture!==fe)&&(Y!==oe&&(r.activeTexture(oe),Y=oe),r.bindTexture(z,fe||Z[z]),we.type=z,we.texture=fe)}function et(){let z=te[Y];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function bt(){try{r.compressedTexImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function D(){try{r.compressedTexImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function T(){try{r.texSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function X(){try{r.texSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function J(){try{r.compressedTexSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Q(){try{r.compressedTexSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function pe(){try{r.texStorage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function _e(){try{r.texStorage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function ae(){try{r.texImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function se(){try{r.texImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function Me(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function Be(z,fe){f[z]!==fe&&(r.pixelStorei(z,fe),f[z]=fe)}function Se(z){Qe.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),Qe.copy(z))}function be(z){Ye.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Ye.copy(z))}function He(z,fe){let oe=l.get(fe);oe===void 0&&(oe=new WeakMap,l.set(fe,oe));let we=oe.get(z);we===void 0&&(we=r.getUniformBlockIndex(fe,z.name),oe.set(z,we))}function Ze(z,fe){let we=l.get(fe).get(z);c.get(fe)!==we&&(r.uniformBlockBinding(fe,we,z.__bindingPointIndex),c.set(fe,we))}function it(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,te={},h={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,b=null,y=null,M=null,w=null,S=null,_=new Fe(0,0,0),E=0,A=!1,C=null,F=null,L=null,I=null,O=null,Qe.set(0,0,r.canvas.width,r.canvas.height),Ye.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:ye,bindFramebuffer:Ne,drawBuffers:ge,useProgram:xe,setBlending:Oe,setMaterial:dt,setFlipSided:nt,setCullFace:Lt,setLineWidth:Vt,setPolygonOffset:kt,setScissorTest:at,activeTexture:Rt,bindTexture:B,unbindTexture:et,compressedTexImage2D:bt,compressedTexImage3D:D,texImage2D:ae,texImage3D:se,pixelStorei:Be,getParameter:Me,updateUBOMapping:He,uniformBlockBinding:Ze,texStorage2D:pe,texStorage3D:_e,texSubImage2D:T,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:Q,scissor:Se,viewport:be,reset:it}}function Ab(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,u=new WeakMap,f=new Set,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return m?new OffscreenCanvas(D,T):Pr("canvas")}function g(D,T,X){let J=1,Q=bt(D);if((Q.width>X||Q.height>X)&&(J=X/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pe=Math.floor(J*Q.width),_e=Math.floor(J*Q.height);h===void 0&&(h=x(pe,_e));let ae=T?x(pe,_e):h;return ae.width=pe,ae.height=_e,ae.getContext("2d").drawImage(D,0,0,pe,_e),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+pe+"x"+_e+")."),ae}else return"data"in D&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function d(D){return D.generateMipmaps}function v(D){r.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(D,T,X,J,Q,pe=!1){if(D!==null){if(r[D]!==void 0)return r[D];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _e;J&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=T;if(T===r.RED&&(X===r.FLOAT&&(ae=r.R32F),X===r.HALF_FLOAT&&(ae=r.R16F),X===r.UNSIGNED_BYTE&&(ae=r.R8),X===r.UNSIGNED_SHORT&&_e&&(ae=_e.R16_EXT),X===r.SHORT&&_e&&(ae=_e.R16_SNORM_EXT)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(ae=r.R8UI),X===r.UNSIGNED_SHORT&&(ae=r.R16UI),X===r.UNSIGNED_INT&&(ae=r.R32UI),X===r.BYTE&&(ae=r.R8I),X===r.SHORT&&(ae=r.R16I),X===r.INT&&(ae=r.R32I)),T===r.RG&&(X===r.FLOAT&&(ae=r.RG32F),X===r.HALF_FLOAT&&(ae=r.RG16F),X===r.UNSIGNED_BYTE&&(ae=r.RG8),X===r.UNSIGNED_SHORT&&_e&&(ae=_e.RG16_EXT),X===r.SHORT&&_e&&(ae=_e.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(ae=r.RG8UI),X===r.UNSIGNED_SHORT&&(ae=r.RG16UI),X===r.UNSIGNED_INT&&(ae=r.RG32UI),X===r.BYTE&&(ae=r.RG8I),X===r.SHORT&&(ae=r.RG16I),X===r.INT&&(ae=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(ae=r.RGB8UI),X===r.UNSIGNED_SHORT&&(ae=r.RGB16UI),X===r.UNSIGNED_INT&&(ae=r.RGB32UI),X===r.BYTE&&(ae=r.RGB8I),X===r.SHORT&&(ae=r.RGB16I),X===r.INT&&(ae=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(ae=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(ae=r.RGBA16UI),X===r.UNSIGNED_INT&&(ae=r.RGBA32UI),X===r.BYTE&&(ae=r.RGBA8I),X===r.SHORT&&(ae=r.RGBA16I),X===r.INT&&(ae=r.RGBA32I)),T===r.RGB&&(X===r.UNSIGNED_SHORT&&_e&&(ae=_e.RGB16_EXT),X===r.SHORT&&_e&&(ae=_e.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(ae=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(ae=r.R11F_G11F_B10F)),T===r.RGBA){let se=pe?ya:pt.getTransfer(Q);X===r.FLOAT&&(ae=r.RGBA32F),X===r.HALF_FLOAT&&(ae=r.RGBA16F),X===r.UNSIGNED_BYTE&&(ae=se===Ot?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&_e&&(ae=_e.RGBA16_EXT),X===r.SHORT&&_e&&(ae=_e.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(ae=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(ae=r.RGB5_A1)}return(ae===r.R16F||ae===r.R32F||ae===r.RG16F||ae===r.RG32F||ae===r.RGBA16F||ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function M(D,T){let X;return D?T===null||T===oi||T===Kr?X=r.DEPTH24_STENCIL8:T===xn?X=r.DEPTH32F_STENCIL8:T===jr&&(X=r.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===Kr?X=r.DEPTH_COMPONENT24:T===xn?X=r.DEPTH_COMPONENT32F:T===jr&&(X=r.DEPTH_COMPONENT16),X}function w(D,T){return d(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==Tt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}function _(D){let T=D.target;T.removeEventListener("dispose",_),C(T)}function E(D){let T=n.get(D);if(T.__webglInit===void 0)return;let X=D.source,J=p.get(X);if(J){let Q=J[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(D),Object.keys(J).length===0&&p.delete(X)}n.remove(D)}function A(D){let T=n.get(D);r.deleteTexture(T.__webglTexture);let X=D.source,J=p.get(X);delete J[T.__cacheKey],a.memory.textures--}function C(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Q=0;Q<T.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)r.deleteFramebuffer(T.__webglFramebuffer[J]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=D.textures;for(let J=0,Q=X.length;J<Q;J++){let pe=n.get(X[J]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(D)}let F=0;function L(){F=0}function I(){return F}function O(D){F=D}function V(){let D=F;return D>=i.maxTextures&&Xe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,D}function W(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ee(D,T){let X=n.get(D);if(D.isVideoTexture&&B(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let J=D.image;if(J===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(X,D,T);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function N(D,T){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){ye(X,D,T);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function Y(D,T){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){ye(X,D,T);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function te(D,T){let X=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&X.__version!==D.version){Ne(X,D,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let me={[ri]:r.REPEAT,[Gn]:r.CLAMP_TO_EDGE,[Rr]:r.MIRRORED_REPEAT},ve={[nn]:r.NEAREST,[xc]:r.NEAREST_MIPMAP_NEAREST,[er]:r.NEAREST_MIPMAP_LINEAR,[Tt]:r.LINEAR,[Xr]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},Qe={[cd]:r.NEVER,[dd]:r.ALWAYS,[ld]:r.LESS,[tl]:r.LEQUAL,[hd]:r.EQUAL,[nl]:r.GEQUAL,[ud]:r.GREATER,[fd]:r.NOTEQUAL};function Ye(D,T){if(T.type===xn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tt||T.magFilter===Xr||T.magFilter===er||T.magFilter===Wn||T.minFilter===Tt||T.minFilter===Xr||T.minFilter===er||T.minFilter===Wn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,me[T.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,me[T.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,me[T.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ve[T.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==er&&T.minFilter!==Wn||T.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Je(D,T){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let J=T.source,Q=p.get(J);Q===void 0&&(Q={},p.set(J,Q));let pe=W(T);if(pe!==D.__cacheKey){Q[pe]===void 0&&(Q[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),Q[pe].usedTimes++;let _e=Q[D.__cacheKey];_e!==void 0&&(Q[D.__cacheKey].usedTimes--,_e.usedTimes===0&&A(T)),D.__cacheKey=pe,D.__webglTexture=Q[pe].texture}return X}function Z(D,T,X){return Math.floor(Math.floor(D/X)/T)}function ie(D,T,X,J){let pe=D.updateRanges;if(pe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,X,J,T.data);else{pe.sort((Be,Se)=>Be.start-Se.start);let _e=0;for(let Be=1;Be<pe.length;Be++){let Se=pe[_e],be=pe[Be],He=Se.start+Se.count,Ze=Z(be.start,T.width,4),it=Z(Se.start,T.width,4);be.start<=He+1&&Ze===it&&Z(be.start+be.count-1,T.width,4)===Ze?Se.count=Math.max(Se.count,be.start+be.count-Se.start):(++_e,pe[_e]=be)}pe.length=_e+1;let ae=t.getParameter(r.UNPACK_ROW_LENGTH),se=t.getParameter(r.UNPACK_SKIP_PIXELS),Me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Be=0,Se=pe.length;Be<Se;Be++){let be=pe[Be],He=Math.floor(be.start/4),Ze=Math.ceil(be.count/4),it=He%T.width,z=Math.floor(He/T.width),fe=Ze,oe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,it),t.pixelStorei(r.UNPACK_SKIP_ROWS,z),t.texSubImage2D(r.TEXTURE_2D,0,it,z,fe,oe,X,J,T.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ae),t.pixelStorei(r.UNPACK_SKIP_PIXELS,se),t.pixelStorei(r.UNPACK_SKIP_ROWS,Me)}}function ye(D,T,X){let J=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=r.TEXTURE_3D);let Q=Je(D,T),pe=T.source;t.bindTexture(J,D.__webglTexture,r.TEXTURE0+X);let _e=n.get(pe);if(pe.version!==_e.__version||Q===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=pt.getPrimaries(pt.workingColorSpace),we=T.colorSpace===Si?null:pt.getPrimaries(T.colorSpace),Re=T.colorSpace===Si||oe===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let se=g(T.image,!1,i.maxTextureSize);se=et(T,se);let Me=s.convert(T.format,T.colorSpace),Be=s.convert(T.type),Se=y(T.internalFormat,Me,Be,T.normalized,T.colorSpace,T.isVideoTexture);Ye(J,T);let be,He=T.mipmaps,Ze=T.isVideoTexture!==!0,it=_e.__version===void 0||Q===!0,z=pe.dataReady,fe=w(T,se);if(T.isDepthTexture)Se=M(T.format===Cs,T.type),it&&(Ze?t.texStorage2D(r.TEXTURE_2D,1,Se,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,Se,se.width,se.height,0,Me,Be,null));else if(T.isDataTexture)if(He.length>0){Ze&&it&&t.texStorage2D(r.TEXTURE_2D,fe,Se,He[0].width,He[0].height);for(let oe=0,we=He.length;oe<we;oe++)be=He[oe],Ze?z&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,be.width,be.height,Me,Be,be.data):t.texImage2D(r.TEXTURE_2D,oe,Se,be.width,be.height,0,Me,Be,be.data);T.generateMipmaps=!1}else Ze?(it&&t.texStorage2D(r.TEXTURE_2D,fe,Se,se.width,se.height),z&&ie(T,se,Me,Be)):t.texImage2D(r.TEXTURE_2D,0,Se,se.width,se.height,0,Me,Be,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ze&&it&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Se,He[0].width,He[0].height,se.depth);for(let oe=0,we=He.length;oe<we;oe++)if(be=He[oe],T.format!==vn)if(Me!==null)if(Ze){if(z)if(T.layerUpdates.size>0){let Re=Gh(be.width,be.height,T.format,T.type);for(let ce of T.layerUpdates){let je=be.data.subarray(ce*Re/be.data.BYTES_PER_ELEMENT,(ce+1)*Re/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,ce,be.width,be.height,1,Me,je)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,se.depth,Me,be.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,Se,be.width,be.height,se.depth,0,be.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?z&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,se.depth,Me,Be,be.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,Se,be.width,be.height,se.depth,0,Me,Be,be.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ze&&it&&t.texStorage2D(r.TEXTURE_2D,fe,Se,He[0].width,He[0].height);for(let oe=0,we=He.length;oe<we;oe++)be=He[oe],T.format!==vn?Me!==null?Ze?z&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,Se,be.width,be.height,0,be.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?z&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,be.width,be.height,Me,Be,be.data):t.texImage2D(r.TEXTURE_2D,oe,Se,be.width,be.height,0,Me,Be,be.data)}else if(T.isDataArrayTexture)if(Ze){if(it&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Se,se.width,se.height,se.depth),z)if(T.layerUpdates.size>0){let oe=Gh(se.width,se.height,T.format,T.type);for(let we of T.layerUpdates){let Re=se.data.subarray(we*oe/se.data.BYTES_PER_ELEMENT,(we+1)*oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,we,se.width,se.height,1,Me,Be,Re)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,Be,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Se,se.width,se.height,se.depth,0,Me,Be,se.data);else if(T.isData3DTexture)Ze?(it&&t.texStorage3D(r.TEXTURE_3D,fe,Se,se.width,se.height,se.depth),z&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,Be,se.data)):t.texImage3D(r.TEXTURE_3D,0,Se,se.width,se.height,se.depth,0,Me,Be,se.data);else if(T.isFramebufferTexture){if(it)if(Ze)t.texStorage2D(r.TEXTURE_2D,fe,Se,se.width,se.height);else{let oe=se.width,we=se.height;for(let Re=0;Re<fe;Re++)t.texImage2D(r.TEXTURE_2D,Re,Se,oe,we,0,Me,Be,null),oe>>=1,we>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let oe=r.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),se.parentNode!==oe){oe.appendChild(se),f.add(T),oe.onpaint=we=>{let Re=we.changedElements;for(let ce of f)Re.includes(ce.image)&&(ce.needsUpdate=!0)},oe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,se);else{let Re=r.RGBA,ce=r.RGBA,je=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Re,ce,je,se)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ze&&it){let oe=bt(He[0]);t.texStorage2D(r.TEXTURE_2D,fe,Se,oe.width,oe.height)}for(let oe=0,we=He.length;oe<we;oe++)be=He[oe],Ze?z&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Me,Be,be):t.texImage2D(r.TEXTURE_2D,oe,Se,Me,Be,be);T.generateMipmaps=!1}else if(Ze){if(it){let oe=bt(se);t.texStorage2D(r.TEXTURE_2D,fe,Se,oe.width,oe.height)}z&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,Be,se)}else t.texImage2D(r.TEXTURE_2D,0,Se,Me,Be,se);d(T)&&v(J),_e.__version=pe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ne(D,T,X){if(T.image.length!==6)return;let J=Je(D,T),Q=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+X);let pe=n.get(Q);if(Q.version!==pe.__version||J===!0){t.activeTexture(r.TEXTURE0+X);let _e=pt.getPrimaries(pt.workingColorSpace),ae=T.colorSpace===Si?null:pt.getPrimaries(T.colorSpace),se=T.colorSpace===Si||_e===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Me=T.isCompressedTexture||T.image[0].isCompressedTexture,Be=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let ce=0;ce<6;ce++)!Me&&!Be?Se[ce]=g(T.image[ce],!0,i.maxCubemapSize):Se[ce]=Be?T.image[ce].image:T.image[ce],Se[ce]=et(T,Se[ce]);let be=Se[0],He=s.convert(T.format,T.colorSpace),Ze=s.convert(T.type),it=y(T.internalFormat,He,Ze,T.normalized,T.colorSpace),z=T.isVideoTexture!==!0,fe=pe.__version===void 0||J===!0,oe=Q.dataReady,we=w(T,be);Ye(r.TEXTURE_CUBE_MAP,T);let Re;if(Me){z&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,we,it,be.width,be.height);for(let ce=0;ce<6;ce++){Re=Se[ce].mipmaps;for(let je=0;je<Re.length;je++){let ke=Re[je];T.format!==vn?He!==null?z?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je,0,0,ke.width,ke.height,He,ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je,it,ke.width,ke.height,0,ke.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je,0,0,ke.width,ke.height,He,Ze,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je,it,ke.width,ke.height,0,He,Ze,ke.data)}}}else{if(Re=T.mipmaps,z&&fe){Re.length>0&&we++;let ce=bt(Se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,we,it,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Be){z?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Se[ce].width,Se[ce].height,He,Ze,Se[ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,Se[ce].width,Se[ce].height,0,He,Ze,Se[ce].data);for(let je=0;je<Re.length;je++){let Dt=Re[je].image[ce].image;z?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je+1,0,0,Dt.width,Dt.height,He,Ze,Dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je+1,it,Dt.width,Dt.height,0,He,Ze,Dt.data)}}else{z?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,He,Ze,Se[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,He,Ze,Se[ce]);for(let je=0;je<Re.length;je++){let ke=Re[je];z?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je+1,0,0,He,Ze,ke.image[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,je+1,it,He,Ze,ke.image[ce])}}}d(T)&&v(r.TEXTURE_CUBE_MAP),pe.__version=Q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ge(D,T,X,J,Q,pe){let _e=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),se=y(X.internalFormat,_e,ae,X.normalized,X.colorSpace),Me=n.get(T),Be=n.get(X);if(Be.__renderTarget=T,!Me.__hasExternalTextures){let Se=Math.max(1,T.width>>pe),be=Math.max(1,T.height>>pe);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,pe,se,Se,be,T.depth,0,_e,ae,null):t.texImage2D(Q,pe,se,Se,be,0,_e,ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,Be.__webglTexture,0,at(T)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,Be.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(D,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,D),T.depthBuffer){let J=T.depthTexture,Q=J&&J.isDepthTexture?J.type:null,pe=M(T.stencilBuffer,Q),_e=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Rt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),pe,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),pe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,pe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,D)}else{let J=T.textures;for(let Q=0;Q<J.length;Q++){let pe=J[Q],_e=s.convert(pe.format,pe.colorSpace),ae=s.convert(pe.type),se=y(pe.internalFormat,_e,ae,pe.normalized,pe.colorSpace);Rt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),se,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),se,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,se,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(D,T,X){let J=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);if(Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),Q.__webglTexture===void 0){Q.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Ye(r.TEXTURE_CUBE_MAP,T.depthTexture);let Me=s.convert(T.depthTexture.format),Be=s.convert(T.depthTexture.type),Se;T.depthTexture.format===Di?Se=r.DEPTH_COMPONENT24:T.depthTexture.format===Cs&&(Se=r.DEPTH24_STENCIL8);for(let be=0;be<6;be++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,T.width,T.height,0,Me,Be,null)}}else ee(T.depthTexture,0);let pe=Q.__webglTexture,_e=at(T),ae=J?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,se=T.depthTexture.format===Cs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Di)Rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ae,pe,0,_e):r.framebufferTexture2D(r.FRAMEBUFFER,se,ae,pe,0);else if(T.depthTexture.format===Cs)Rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ae,pe,0,_e):r.framebufferTexture2D(r.FRAMEBUFFER,se,ae,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(D){let T=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=J}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let J=0;J<6;J++)Ut(T.__webglFramebuffer[J],D,J);else{let J=D.texture.mipmaps;J&&J.length>0?Ut(T.__webglFramebuffer[0],D,0):Ut(T.__webglFramebuffer,D,0)}else if(X){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=r.createRenderbuffer(),xe(T.__webglDepthbuffer[J],D,!1);else{let Q=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,pe)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),xe(T.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,pe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(D,T,X){let J=n.get(D);T!==void 0&&ge(J.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&U(D)}function dt(D){let T=D.texture,X=n.get(D),J=n.get(T);D.addEventListener("dispose",_);let Q=D.textures,pe=D.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=T.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let se=0;se<T.mipmaps.length;se++)X.__webglFramebuffer[ae][se]=r.createFramebuffer()}else X.__webglFramebuffer[ae]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)X.__webglFramebuffer[ae]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(_e)for(let ae=0,se=Q.length;ae<se;ae++){let Me=n.get(Q[ae]);Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Rt(D)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let se=Q[ae];X.__webglColorRenderbuffer[ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);let Me=s.convert(se.format,se.colorSpace),Be=s.convert(se.type),Se=y(se.internalFormat,Me,Be,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),be=at(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,be,Se,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Ye(r.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ge(X.__webglFramebuffer[ae][se],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,se);else ge(X.__webglFramebuffer[ae],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);d(T)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ae=0,se=Q.length;ae<se;ae++){let Me=Q[ae],Be=n.get(Me),Se=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Se,Be.__webglTexture),Ye(Se,Me),ge(X.__webglFramebuffer,D,Me,r.COLOR_ATTACHMENT0+ae,Se,0),d(Me)&&v(Se)}t.unbindTexture()}else{let ae=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Ye(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ge(X.__webglFramebuffer[se],D,T,r.COLOR_ATTACHMENT0,ae,se);else ge(X.__webglFramebuffer,D,T,r.COLOR_ATTACHMENT0,ae,0);d(T)&&v(ae),t.unbindTexture()}D.depthBuffer&&U(D)}function nt(D){let T=D.textures;for(let X=0,J=T.length;X<J;X++){let Q=T[X];if(d(Q)){let pe=b(D),_e=n.get(Q).__webglTexture;t.bindTexture(pe,_e),v(pe),t.unbindTexture()}}}let Lt=[],Vt=[];function kt(D){if(D.samples>0){if(Rt(D)===!1){let T=D.textures,X=D.width,J=D.height,Q=r.COLOR_BUFFER_BIT,pe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=n.get(D),ae=T.length>1;if(ae)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let se=D.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let Be=n.get(T[Me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Be,0)}r.blitFramebuffer(0,0,X,J,0,0,X,J,Q,r.NEAREST),c===!0&&(Lt.length=0,Vt.length=0,Lt.push(r.COLOR_ATTACHMENT0+Me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(Lt.push(pe),Vt.push(pe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Vt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ae)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let Be=n.get(T[Me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,Be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let T=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function at(D){return Math.min(i.maxSamples,D.samples)}function Rt(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function B(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function et(D,T){let X=D.colorSpace,J=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==yn&&X!==Si&&(pt.getTransfer(X)===Ot?(J!==vn||Q!==zn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",X)),T}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=ee,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=te,this.rebindTextures=Oe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rb(r,e){function t(n,i=Si){let s,a=pt.getTransfer(i);if(n===zn)return r.UNSIGNED_BYTE;if(n===bc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return r.BYTE;if(n===Ch)return r.SHORT;if(n===jr)return r.UNSIGNED_SHORT;if(n===vc)return r.INT;if(n===oi)return r.UNSIGNED_INT;if(n===xn)return r.FLOAT;if(n===Mn)return r.HALF_FLOAT;if(n===Lh)return r.ALPHA;if(n===Dh)return r.RGB;if(n===vn)return r.RGBA;if(n===Di)return r.DEPTH_COMPONENT;if(n===Cs)return r.DEPTH_STENCIL;if(n===Ps)return r.RED;if(n===_c)return r.RED_INTEGER;if(n===Is)return r.RG;if(n===Mc)return r.RG_INTEGER;if(n===wc)return r.RGBA_INTEGER;if(n===Xa||n===ja||n===Ka||n===Ya)if(a===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Ec||n===Tc||n===Ac)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Ja||n===Dc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rc||n===Cc)return a===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return s.COMPRESSED_R11_EAC;if(n===Lc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return s.COMPRESSED_RG11_EAC;if(n===Dc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Nc||n===Uc||n===zc||n===Oc||n===kc||n===Bc||n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===Xc||n===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Yc||n===Jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kc)return a===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===$c||n===Za||n===Qc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Cb,fragmentShader:Pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Fi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new nu,d={},v=t.getContextAttributes(),b=null,y=null,M=[],w=[],S=new Ke,_=null,E=null,A=new mn;A.viewport=new _t;let C=new mn;C.viewport=new _t;let F=[A,C],L=new mc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=M[Z];return ie===void 0&&(ie=new Dr,M[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=M[Z];return ie===void 0&&(ie=new Dr,M[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=M[Z];return ie===void 0&&(ie=new Dr,M[Z]=ie),ie.getHandSpace()};function V(Z){let ie=w.indexOf(Z.inputSource);if(ie===-1)return;let ye=M[ie];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,l||a),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<M.length;Z++){let ie=w[Z];ie!==null&&(w[Z]=null,M[Z].disconnect(ie))}I=null,O=null,g.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(b),p=null,h=null,f=null,i=null,y=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(S.width,S.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",W),i.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ne=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?Cs:Di,Ne=v.stencil?Kr:oi);let xe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(xe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ln(h.textureWidth,h.textureHeight,{format:vn,type:zn,depthTexture:new Ui(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ln(p.framebufferWidth,p.framebufferHeight,{format:vn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Z){for(let ie=0;ie<Z.removed.length;ie++){let ye=Z.removed[ie],Ne=w.indexOf(ye);Ne>=0&&(w[Ne]=null,M[Ne].disconnect(ye))}for(let ie=0;ie<Z.added.length;ie++){let ye=Z.added[ie],Ne=w.indexOf(ye);if(Ne===-1){for(let xe=0;xe<M.length;xe++)if(xe>=w.length){w.push(ye),Ne=xe;break}else if(w[xe]===null){w[xe]=ye,Ne=xe;break}if(Ne===-1)break}let ge=M[Ne];ge&&ge.connect(ye)}}let N=new k,Y=new k;function te(Z,ie,ye){N.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(ye.matrixWorld);let Ne=N.distanceTo(Y),ge=ie.projectionMatrix.elements,xe=ye.projectionMatrix.elements,Ut=ge[14]/(ge[10]-1),U=ge[14]/(ge[10]+1),Oe=(ge[9]+1)/ge[5],dt=(ge[9]-1)/ge[5],nt=(ge[8]-1)/ge[0],Lt=(xe[8]+1)/xe[0],Vt=Ut*nt,kt=Ut*Lt,at=Ne/(-nt+Lt),Rt=at*-nt;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Rt),Z.translateZ(at),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ge[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let B=Ut+at,et=U+at,bt=Vt-Rt,D=kt+(Ne-Rt),T=Oe*U/et*B,X=dt*U/et*B;Z.projectionMatrix.makePerspective(bt,D,T,X,B,et),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function me(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ie=Z.near,ye=Z.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),L.near=C.near=A.near=ie,L.far=C.far=A.far=ye,(I!==L.near||O!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ne=Z.parent,ge=L.cameras;me(L,Ne);for(let xe=0;xe<ge.length;xe++)me(ge[xe],Ne);ge.length===2?te(L,A,C):L.projectionMatrix.copy(A.projectionMatrix),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),ve(Z,L,Ne)};function ve(Z,ie,ye){ye===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return d[Z]};let Qe=null;function Ye(Z,ie){if(u=ie.getViewerPose(l||a),m=ie,u!==null){let ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ne=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let U=0;U<ye.length;U++){let Oe=ye[U],dt=null;if(p!==null)dt=p.getViewport(Oe);else{let Lt=f.getViewSubImage(h,Oe);dt=Lt.viewport,U===0&&(e.setRenderTargetTextures(y,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(y))}let nt=F[U];nt===void 0&&(nt=new mn,nt.layers.enable(U),nt.viewport=new _t,F[U]=nt),nt.matrix.fromArray(Oe.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Oe.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(dt.x,dt.y,dt.width,dt.height),U===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(nt)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let U=f.getDepthInformation(ye[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<ye.length;U++){let Oe=ye[U].camera;if(Oe){let dt=d[Oe];dt||(dt=new La,d[Oe]=dt);let nt=f.getCameraImage(Oe);dt.sourceTexture=nt}}}}for(let ye=0;ye<M.length;ye++){let Ne=w[ye],ge=M[ye];Ne!==null&&ge!==void 0&&ge.update(Ne,ie,l||a)}Qe&&Qe(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}let Je=new Vd;Je.setAnimationLoop(Ye),this.setAnimationLoop=function(Z){Qe=Z},this.dispose=function(){}}},Ib=new qe,Yd=new st;Yd.set(-1,0,0,0,1,0,0,0,1);function Lb(r,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,kh(r)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,v,b,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,v,b):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===kn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===kn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=e.get(d),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yd),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,v,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Db(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let w=M.program;n.uniformBlockBinding(y,w)}function l(y,M){let w=i[y.id];w===void 0&&(g(y),w=u(y),i[y.id]=w,y.addEventListener("dispose",v));let S=M.program;n.updateUBOMapping(y,S);let _=e.render.frame;s[y.id]!==_&&(h(y),s[y.id]=_)}function u(y){let M=f();y.__bindingPointIndex=M;let w=r.createBuffer(),S=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,S,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,w),w}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let M=i[y.id],w=y.uniforms,S=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let _=0,E=w.length;_<E;_++){let A=w[_];if(Array.isArray(A))for(let C=0,F=A.length;C<F;C++)p(A[C],_,C,S);else p(A,_,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(y,M,w,S){if(x(y,M,w,S)===!0){let _=y.__offset,E=y.value;if(Array.isArray(E)){let A=0;for(let C=0;C<E.length;C++){let F=E[C],L=d(F);m(F,y.__data,A),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(A+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,y.__data)}}function m(y,M,w){typeof y=="number"||typeof y=="boolean"?M[0]=y:y.isMatrix3?(M[0]=y.elements[0],M[1]=y.elements[1],M[2]=y.elements[2],M[3]=0,M[4]=y.elements[3],M[5]=y.elements[4],M[6]=y.elements[5],M[7]=0,M[8]=y.elements[6],M[9]=y.elements[7],M[10]=y.elements[8],M[11]=0):ArrayBuffer.isView(y)?M.set(new y.constructor(y.buffer,y.byteOffset,M.length)):y.toArray(M,w)}function x(y,M,w,S){let _=y.value,E=M+"_"+w;if(S[E]===void 0)return typeof _=="number"||typeof _=="boolean"?S[E]=_:ArrayBuffer.isView(_)?S[E]=_.slice():S[E]=_.clone(),!0;{let A=S[E];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(y){let M=y.uniforms,w=0,S=16;for(let E=0,A=M.length;E<A;E++){let C=Array.isArray(M[E])?M[E]:[M[E]];for(let F=0,L=C.length;F<L;F++){let I=C[F],O=Array.isArray(I.value)?I.value:[I.value];for(let V=0,W=O.length;V<W;V++){let ee=O[V],N=d(ee),Y=w%S,te=Y%N.boundary,me=Y+te;w+=te,me!==0&&S-me<N.storage&&(w+=S-me),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=N.storage}}}let _=w%S;return _>0&&(w+=S-_),y.__size=w,y.__cache={},this}function d(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),M}function v(y){let M=y.target;M.removeEventListener("dispose",v);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function b(){for(let y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:c,update:l,dispose:b}}var Fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Nb(){return Gi===null&&(Gi=new Fn(Fb,16,16,Is,Mn),Gi.name="DFG_LUT",Gi.minFilter=Tt,Gi.magFilter=Tt,Gi.wrapS=Gn,Gi.wrapT=Gn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ol=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,g=new Set([wc,Mc,_c]),d=new Set([zn,oi,jr,Kr,bc,yc]),v=new Uint32Array(4),b=new Int32Array(4),y=new k,M=null,w=null,S=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,F=null,L=null,I=null,O=null;this._outputColorSpace=Xt;let V=0,W=0,ee=null,N=-1,Y=null,te=new _t,me=new _t,ve=null,Qe=new Fe(0),Ye=0,Je=t.width,Z=t.height,ie=1,ye=null,Ne=null,ge=new _t(0,0,Je,Z),xe=new _t(0,0,Je,Z),Ut=!1,U=new zr,Oe=!1,dt=!1,nt=new qe,Lt=new k,Vt=new _t,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Rt(){return ee===null?ie:1}let B=n;function et(R,G){return t.getContext(R,G)}let bt,D,T,X,J,Q,pe,_e,ae,se,Me,Be,Se,be,He,Ze,it,z,fe,oe,we,Re,ce;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",En,!1),B===null){let G="webgl2";if(B=et(G,R),B===null)throw et(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(R){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",En,!1),tt("WebGLRenderer: "+R.message),R}function je(){bt=new Gx(B),bt.init(),we=new Rb(B,bt),D=new Lx(B,bt,e,we),T=new Tb(B,bt),D.reversedDepthBuffer&&h&&T.buffers.depth.setReversed(!0),L=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),X=new qx(B),J=new fb,Q=new Ab(B,bt,T,J,D,we,X),pe=new Hx(A),_e=new jm(B),Re=new Px(B,_e),ae=new Vx(B,_e,X,Re),se=new jx(B,ae,_e,Re,X),z=new Xx(B,D,Q),He=new Dx(J),Me=new ub(A,pe,bt,D,Re,He),Be=new Lb(A,J),Se=new pb,be=new yb(bt),it=new Cx(A,pe,T,se,m,c),Ze=new Eb(A,se,D),ce=new Db(B,X,D,T),fe=new Ix(B,bt,X),oe=new Wx(B,bt,X),X.programs=Me.programs,A.capabilities=D,A.extensions=bt,A.properties=J,A.renderLists=Se,A.shadowMap=Ze,A.state=T,A.info=X}x!==zn&&(E=new Yx(x,t.width,t.height,o,i,s));let ke=new iu(A,B);this.xr=ke,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R!==void 0&&(ie=R,this.setSize(Je,Z,!1))},this.getSize=function(R){return R.set(Je,Z)},this.setSize=function(R,G,$=!0){if(ke.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=R,Z=G,t.width=Math.floor(R*ie),t.height=Math.floor(G*ie),$===!0&&(t.style.width=R+"px",t.style.height=G+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Je*ie,Z*ie).floor()},this.setDrawingBufferSize=function(R,G,$){Je=R,Z=G,ie=$,t.width=Math.floor(R*$),t.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===zn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,G,$,K){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,G,$,K),T.viewport(te.copy(ge).multiplyScalar(ie).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,G,$,K){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,G,$,K),T.scissor(me.copy(xe).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(R){T.setScissorTest(Ut=R)},this.setOpaqueSort=function(R){ye=R},this.setTransparentSort=function(R){Ne=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let K=0;if(R){let j=!1;if(ee!==null){let Ee=ee.texture.format;j=g.has(Ee)}if(j){let Ee=ee.texture.type,Pe=d.has(Ee),Te=it.getClearColor(),Ue=it.getClearAlpha(),Ge=Te.r,lt=Te.g,ct=Te.b;Pe?(v[0]=Ge,v[1]=lt,v[2]=ct,v[3]=Ue,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Ge,b[1]=lt,b[2]=ct,b[3]=Ue,B.clearBufferiv(B.COLOR,0,b))}else K|=B.COLOR_BUFFER_BIT}G&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",En,!1),it.dispose(),Se.dispose(),be.dispose(),J.dispose(),pe.dispose(),se.dispose(),Re.dispose(),ce.dispose(),Me.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",or),ke.removeEventListener("sessionend",mo),Yi.stop()};function Dt(R){R.preventDefault(),_a("WebGLRenderer: Context Lost."),C=!0}function Ve(){_a("WebGLRenderer: Context Restored."),C=!1;let R=X.autoReset,G=Ze.enabled,$=Ze.autoUpdate,K=Ze.needsUpdate,j=Ze.type;je(),X.autoReset=R,Ze.enabled=G,Ze.autoUpdate=$,Ze.needsUpdate=K,Ze.type=j}function En(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Et(R){let G=R.target;G.removeEventListener("dispose",Et),On(G)}function On(R){Jt(R),J.remove(R)}function Jt(R){let G=J.get(R).programs;G!==void 0&&(G.forEach(function($){Me.releaseProgram($)}),R.isShaderMaterial&&Me.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,K,j,Ee){G===null&&(G=kt);let Pe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Te=Ns(R,G,$,K,j);T.setMaterial(K,Pe);let Ue=$.index,Ge=1;if(K.wireframe===!0){if(Ue=ae.getWireframeAttribute($),Ue===void 0)return;Ge=2}let lt=$.drawRange,ct=$.attributes.position,ze=lt.start*Ge,mt=(lt.start+lt.count)*Ge;Ee!==null&&(ze=Math.max(ze,Ee.start*Ge),mt=Math.min(mt,(Ee.start+Ee.count)*Ge)),Ue!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Ue.count)):ct!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,ct.count));let an=mt-ze;if(an<0||an===1/0)return;Re.setup(j,K,Te,$,Ue);let zt,Bt=fe;if(Ue!==null&&(zt=_e.get(Ue),Bt=oe,Bt.setIndex(zt)),j.isMesh)K.wireframe===!0?(T.setLineWidth(K.wireframeLinewidth*Rt()),Bt.setMode(B.LINES)):Bt.setMode(B.TRIANGLES);else if(j.isLine){let An=K.linewidth;An===void 0&&(An=1),T.setLineWidth(An*Rt()),j.isLineSegments?Bt.setMode(B.LINES):j.isLineLoop?Bt.setMode(B.LINE_LOOP):Bt.setMode(B.LINE_STRIP)}else j.isPoints?Bt.setMode(B.POINTS):j.isSprite&&Bt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let An=j._multiDrawStarts,Ie=j._multiDrawCounts,Rn=j._multiDrawCount,ft=Ue?_e.get(Ue).bytesPerElement:1,ni=J.get(K).currentProgram.getUniforms();for(let hi=0;hi<Rn;hi++)ni.setValue(B,"_gl_DrawID",hi),Bt.render(An[hi]/ft,Ie[hi])}else if(j.isInstancedMesh)Bt.renderInstances(ze,an,j.count);else if($.isInstancedBufferGeometry){let An=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,An);Bt.renderInstances(ze,an,Ie)}else Bt.render(ze,an)};function ds(R,G,$,K){F!==null&&R.isNodeMaterial&&F.setObject(K,R),Oe===!0&&He.setState(R,$,!1),R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,ps(R,G,K),R.side=Bi,R.needsUpdate=!0,ps(R,G,K),R.side=cn):ps(R,G,K)}this.compile=function(R,G,$=null){$===null&&($=R),F!==null&&F.renderStart(R,G,$),w=be.get($),w.init(G),_.push(w),$.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),R!==$&&R.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,Oe=He.init(this.clippingPlanes,dt),Oe===!0&&He.setGlobalState(this.clippingPlanes,G),F!==null&&Ze.render(w.state.shadowsArray,$,G);let K=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let Te=Ee[Pe];ds(Te,$,G,j),K.add(Te)}else ds(Ee,$,G,j),K.add(Ee)}),w=_.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(R,G,$=null){let K=this.compile(R,G,$);return new Promise(j=>{function Ee(){if(K.forEach(function(Pe){let Ue=J.get(Pe).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Pe)}),K.size===0){j(R);return}setTimeout(Ee,10)}bt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let We=null;function Tn(R){We&&We(R)}function or(){Yi.stop()}function mo(){Yi.start()}let Yi=new Vd;Yi.setAnimationLoop(Tn),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(R){We=R,ke.setAnimationLoop(R),R===null?Yi.stop():Yi.start()},ke.addEventListener("sessionstart",or),ke.addEventListener("sessionend",mo),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(R,G);let $=ke.enabled===!0&&ke.isPresenting===!0,K=E!==null&&(ee===null||$)&&E.begin(A,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(G),G=ke.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,ee),w=be.get(R,_.length),w.init(G),w.state.textureUnits=Q.getTextureUnits(),_.push(w),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U.setFromProjectionMatrix(nt,yi,G.reversedDepth),dt=this.localClippingEnabled,Oe=He.init(this.clippingPlanes,dt),M=Se.get(R,S.length),M.init(),S.push(M),ke.enabled===!0&&ke.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();Pe!==null&&Zt(Pe,G,-1/0,A.sortObjects)}Zt(R,G,0,A.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(ye,Ne),at=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,at&&it.addToRenderList(M,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&He.beginShadows();let j=w.state.shadowsArray;if(Ze.render(j,R,G),Oe===!0&&He.endShadows(),(K&&E.hasRenderPass())===!1){let Pe=M.opaque,Te=M.transmissive;if(w.setupLights(),G.isArrayCamera){let Ue=G.cameras;if(Te.length>0)for(let Ge=0,lt=Ue.length;Ge<lt;Ge++){let ct=Ue[Ge];aa(Pe,Te,R,ct)}at&&it.render(R);for(let Ge=0,lt=Ue.length;Ge<lt;Ge++){let ct=Ue[Ge];cr(M,R,ct,ct.viewport)}}else Te.length>0&&aa(Pe,Te,R,G),at&&it.render(R),cr(M,R,G)}ee!==null&&W===0&&(Q.updateMultisampleRenderTarget(ee),Q.updateRenderTargetMipmap(ee)),K&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),Re.resetDefaultState(),N=-1,Y=null,_.pop(),_.length>0?(w=_[_.length-1],Q.setTextureUnits(w.state.textureUnits),Oe===!0&&He.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?M=S[S.length-1]:M=null,F!==null&&F.renderEnd()};function Zt(R,G,$,K){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(U)){K&&Vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let Pe=se.update(R),Te=R.material;Te.visible&&M.push(R,Pe,Te,$,Vt.z,null,G)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(U))){let Pe=se.update(R),Te=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Vt.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Vt.copy(Pe.boundingSphere.center)),Vt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(Te)){let Ue=Pe.groups;for(let Ge=0,lt=Ue.length;Ge<lt;Ge++){let ct=Ue[Ge],ze=Te[ct.materialIndex];ze&&ze.visible&&M.push(R,Pe,ze,$,Vt.z,ct,G)}}else Te.visible&&M.push(R,Pe,Te,$,Vt.z,null,G)}}let Ee=R.children;for(let Pe=0,Te=Ee.length;Pe<Te;Pe++)Zt(Ee[Pe],G,$,K)}function cr(R,G,$,K){let{opaque:j,transmissive:Ee,transparent:Pe}=R;w.setupLightsView($),Oe===!0&&He.setGlobalState(A.clippingPlanes,$),K&&T.viewport(te.copy(K)),j.length>0&&Fs(j,G,$),Ee.length>0&&Fs(Ee,G,$),Pe.length>0&&Fs(Pe,G,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function aa(R,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let ze=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Ln(1,1,{generateMipmaps:!0,type:ze?Mn:zn,minFilter:Wn,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ee=w.state.transmissionRenderTarget[K.id],Pe=K.viewport||te;Ee.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let Te=A.getRenderTarget(),Ue=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(Qe),Ye=A.getClearAlpha(),Ye<1&&A.setClearColor(16777215,.5),A.clear(),at&&it.render($);let lt=A.toneMapping;A.toneMapping=ai;let ct=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Oe===!0&&He.setGlobalState(A.clippingPlanes,K),Fs(R,$,K),Q.updateMultisampleRenderTarget(Ee),Q.updateRenderTargetMipmap(Ee),bt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,an=G.length;mt<an;mt++){let zt=G[mt],{object:Bt,geometry:An,material:Ie,group:Rn}=zt;if(Ie.side===cn&&Bt.layers.test(K.layers)){let ft=Ie.side;Ie.side=kn,Ie.needsUpdate=!0,oa(Bt,$,K,An,Ie,Rn),Ie.side=ft,Ie.needsUpdate=!0,ze=!0}}ze===!0&&(Q.updateMultisampleRenderTarget(Ee),Q.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Te,Ue,Ge),A.setClearColor(Qe,Ye),ct!==void 0&&(K.viewport=ct),A.toneMapping=lt}function Fs(R,G,$){let K=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Ee=R.length;j<Ee;j++){let Pe=R[j],{object:Te,geometry:Ue,group:Ge}=Pe,lt=Pe.material;lt.allowOverride===!0&&K!==null&&(lt=K),Te.layers.test($.layers)&&oa(Te,G,$,Ue,lt,Ge)}}function oa(R,G,$,K,j,Ee){F!==null&&j.isNodeMaterial&&F.setObject(R,j),R.onBeforeRender(A,G,$,K,j,Ee),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(A,G,$,K,R,Ee),j.transparent===!0&&j.side===cn&&j.forceSinglePass===!1?(j.side=kn,j.needsUpdate=!0,A.renderBufferDirect($,G,K,j,R,Ee),j.side=Bi,j.needsUpdate=!0,A.renderBufferDirect($,G,K,j,R,Ee),j.side=cn):A.renderBufferDirect($,G,K,j,R,Ee),R.onAfterRender(A,G,$,K,j,Ee)}function ps(R,G,$){G.isScene!==!0&&(G=kt);let K=J.get(R),j=w.state.lights,Ee=w.state.shadowsArray,Pe=j.state.version,Te=Me.getParameters(R,j.state,Ee,G,$,w.state.lightProbeGridArray),Ue=Me.getProgramCacheKey(Te),Ge=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=pe.get(R.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Et),Ge=new Map,K.programs=Ge);let ct=Ge.get(Ue);if(ct!==void 0){if(K.currentProgram===ct&&K.lightsStateVersion===Pe)return di(R,Te),ct}else Te.uniforms=Me.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,$,Te),R.onBeforeCompile(Te,A),ct=Me.acquireProgram(Te,Ue),Ge.set(Ue,ct),K.uniforms=Te.uniforms;let ze=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=He.uniform),di(R,Te),K.needsLights=ca(R),K.lightsStateVersion=Pe,K.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.lightProbe.value=j.state.probe,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),K.lightProbeGrid=w.state.lightProbeGridArray.length>0,K.currentProgram=ct,K.uniformsList=null,ct}function lr(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function di(R,G){let $=J.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function pi(R,G){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;y.setFromMatrixPosition(G.matrixWorld);for(let $=0,K=R.length;$<K;$++){let j=R[$];if(j.texture!==null&&j.boundingBox.containsPoint(y))return j}return null}function Ns(R,G,$,K,j){G.isScene!==!0&&(G=kt),Q.resetTextureUnits();let Ee=G.fog,Pe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Te=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ge=pe.get(K.envMap||Pe,Ue),lt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ct=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,an=!!$.morphAttributes.color,zt=ai;K.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(zt=A.toneMapping);let Bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,An=Bt!==void 0?Bt.length:0,Ie=J.get(K),Rn=w.state.lights;if(Oe===!0&&(dt===!0||R!==Y)){let Ht=R===Y&&K.id===N;He.setState(K,R,Ht)}let ft=!1;K.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Rn.state.version||Ie.outputColorSpace!==Te||j.isBatchedMesh&&Ie.batching===!1||!j.isBatchedMesh&&Ie.batching===!0||j.isBatchedMesh&&Ie.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ie.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ie.instancing===!1||!j.isInstancedMesh&&Ie.instancing===!0||j.isSkinnedMesh&&Ie.skinning===!1||!j.isSkinnedMesh&&Ie.skinning===!0||j.isInstancedMesh&&Ie.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ie.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ie.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ie.instancingMorph===!1&&j.morphTexture!==null||Ie.envMap!==Ge||K.fog===!0&&Ie.fog!==Ee||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==He.numPlanes||Ie.numIntersection!==He.numIntersection)||Ie.vertexAlphas!==lt||Ie.vertexTangents!==ct||Ie.morphTargets!==ze||Ie.morphNormals!==mt||Ie.morphColors!==an||Ie.toneMapping!==zt||Ie.morphTargetsCount!==An||!!Ie.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,Ie.__version=K.version);let ni=Ie.currentProgram;ft===!0&&(ni=ps(K,G,j),F&&K.isNodeMaterial&&F.onUpdateProgram(K,ni,Ie));let hi=!1,$n=!1,Ci=!1,Ct=ni.getUniforms(),jt=Ie.uniforms;if(T.useProgram(ni.program)&&(hi=!0,$n=!0,Ci=!0),K.id!==N&&(N=K.id,$n=!0),Ie.needsLights){let Ht=pi(w.state.lightProbeGridArray,j);Ie.lightProbeGrid!==Ht&&(Ie.lightProbeGrid=Ht,$n=!0)}if(hi||Y!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ct.setValue(B,"projectionMatrix",R.projectionMatrix),Ct.setValue(B,"viewMatrix",R.matrixWorldInverse);let Pi=Ct.map.cameraPosition;Pi!==void 0&&Pi.setValue(B,Lt.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&Ct.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ct.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,$n=!0,Ci=!0)}if(Ie.needsLights&&(Rn.state.sunShadowMap.length>0&&Ct.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,Q),Rn.state.directionalShadowMap.length>0&&Ct.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,Q),Rn.state.spotShadowMap.length>0&&Ct.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,Q),Rn.state.pointShadowMap.length>0&&Ct.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,Q)),j.isSkinnedMesh){Ct.setOptional(B,j,"bindMatrix"),Ct.setOptional(B,j,"bindMatrixInverse");let Ht=j.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Ct.setValue(B,"boneTexture",Ht.boneTexture,Q))}j.isBatchedMesh&&(Ct.setOptional(B,j,"batchingTexture"),Ct.setValue(B,"batchingTexture",j._matricesTexture,Q),Ct.setOptional(B,j,"batchingIdTexture"),Ct.setValue(B,"batchingIdTexture",j._indirectTexture,Q),Ct.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Ct.setValue(B,"batchingColorTexture",j._colorsTexture,Q));let Cn=$.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&z.update(j,$,ni),($n||Ie.receiveShadow!==j.receiveShadow)&&(Ie.receiveShadow=j.receiveShadow,Ct.setValue(B,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(jt.envMapIntensity.value=G.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Nb()),$n){if(Ct.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ie.needsLights&&go(jt,Ci),Ee&&K.fog===!0&&Be.refreshFogUniforms(jt,Ee),Be.refreshMaterialUniforms(jt,K,ie,Z,w.state.transmissionRenderTarget[R.id]),Ie.needsLights&&Ie.lightProbeGrid){let Ht=Ie.lightProbeGrid;jt.probesSH.value=Ht.texture,jt.probesMin.value.copy(Ht.boundingBox.min),jt.probesMax.value.copy(Ht.boundingBox.max),jt.probesResolution.value.copy(Ht.resolution)}$r.upload(B,lr(Ie),jt,Q)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($r.upload(B,lr(Ie),jt,Q),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ct.setValue(B,"center",j.center),Ct.setValue(B,"modelViewMatrix",j.modelViewMatrix),Ct.setValue(B,"normalMatrix",j.normalMatrix),Ct.setValue(B,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ht=K.uniformsGroups;for(let Pi=0,gs=Ht.length;Pi<gs;Pi++){let hr=Ht[Pi];ce.update(hr,ni),ce.bind(hr,ni)}}return ni}function go(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function ca(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,G,$){let K=J.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),J.get(R.texture).__webglTexture=G,J.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let $=J.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){ee=R,V=G,W=$;let K=null,j=!1,Ee=!1;if(R){let Te=J.get(R);if(Te.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),te.copy(R.viewport),me.copy(R.scissor),ve=R.scissorTest,T.viewport(te),T.scissor(me),T.setScissorTest(ve),N=-1;return}else if(Te.__webglFramebuffer===void 0)Q.setupRenderTarget(R);else if(Te.__hasExternalTextures)Q.rebindTextures(R,J.get(R.texture).__webglTexture,J.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&J.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(R)}}let Ue=R.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ee=!0);let Ge=J.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?K=Ge[G][$]:K=Ge[G],j=!0):R.samples>0&&Q.useMultisampledRTT(R)===!1?K=J.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?K=Ge[$]:K=Ge,te.copy(R.viewport),me.copy(R.scissor),ve=R.scissorTest}else te.copy(ge).multiplyScalar(ie).floor(),me.copy(xe).multiplyScalar(ie).floor(),ve=Ut;if($!==0&&(K=L),T.bindFramebuffer(B.FRAMEBUFFER,K)&&T.drawBuffers(R,K),T.viewport(te),T.scissor(me),T.setScissorTest(ve),j){let Te=J.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,$)}else if(Ee){let Te=G;for(let Ue=0;Ue<R.textures.length;Ue++){let Ge=J.get(R.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,Ge.__webglTexture,$,Te)}}else if(R!==null&&$!==0){let Te=J.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,$)}N=-1};function ms(R){let G=J.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=D.textureFormatReadable(R.format),G.__typeReadable=D.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,$,K,j,Ee,Pe,Te=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){T.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let Ge=R.textures[Te],lt=Ge.format,ct=Ge.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let ze=ms(Ge);if(ze.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-K&&$>=0&&$<=R.height-j&&B.readPixels(G,$,K,j,we.convert(lt),we.convert(ct),Ee)}finally{let Ge=ee!==null?J.get(ee).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,K,j,Ee,Pe,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(G>=0&&G<=R.width-K&&$>=0&&$<=R.height-j){T.bindFramebuffer(B.FRAMEBUFFER,Ue);let Ge=R.textures[Te],lt=Ge.format,ct=Ge.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let ze=ms(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(G,$,K,j,we.convert(lt),we.convert(ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let an=ee!==null?J.get(ee).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,an);let zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gd(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mt),B.deleteSync(zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,$=0){let K=Math.pow(2,-$),j=Math.floor(R.image.width*K),Ee=Math.floor(R.image.height*K),Pe=G!==null?G.x:0,Te=G!==null?G.y:0;Q.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Pe,Te,j,Ee),T.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,K=null,j=0,Ee=0){let Pe,Te,Ue,Ge,lt,ct,ze,mt,an,zt=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if($!==null)Pe=$.max.x-$.min.x,Te=$.max.y-$.min.y,Ue=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,lt=$.min.y,ct=$.isBox3?$.min.z:0;else{let jt=Math.pow(2,-j);Pe=Math.floor(zt.width*jt),Te=Math.floor(zt.height*jt),R.isDataArrayTexture?Ue=zt.depth:R.isData3DTexture?Ue=Math.floor(zt.depth*jt):Ue=1,Ge=0,lt=0,ct=0}K!==null?(ze=K.x,mt=K.y,an=K.z):(ze=0,mt=0,an=0);let Bt=we.convert(G.format),An=we.convert(G.type),Ie;G.isData3DTexture?(Q.setTexture3D(G,0),Ie=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Q.setTexture2DArray(G,0),Ie=B.TEXTURE_2D_ARRAY):(Q.setTexture2D(G,0),Ie=B.TEXTURE_2D),T.activeTexture(B.TEXTURE0),T.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Rn=T.getParameter(B.UNPACK_ROW_LENGTH),ft=T.getParameter(B.UNPACK_IMAGE_HEIGHT),ni=T.getParameter(B.UNPACK_SKIP_PIXELS),hi=T.getParameter(B.UNPACK_SKIP_ROWS),$n=T.getParameter(B.UNPACK_SKIP_IMAGES);T.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),T.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),T.pixelStorei(B.UNPACK_SKIP_ROWS,lt),T.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);let Ci=R.isDataArrayTexture||R.isData3DTexture,Ct=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let jt=J.get(R),Cn=J.get(G),Ht=J.get(jt.__renderTarget),Pi=J.get(Cn.__renderTarget);T.bindFramebuffer(B.READ_FRAMEBUFFER,Ht.__webglFramebuffer),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let gs=0;gs<Ue;gs++)Ci&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(R).__webglTexture,j,ct+gs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(G).__webglTexture,Ee,an+gs)),B.blitFramebuffer(Ge,lt,Pe,Te,ze,mt,Pe,Te,B.DEPTH_BUFFER_BIT,B.NEAREST);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||J.has(R)){let jt=J.get(R),Cn=J.get(G);T.bindFramebuffer(B.READ_FRAMEBUFFER,I),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Ht=0;Ht<Ue;Ht++)Ci?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.__webglTexture,j,ct+Ht):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jt.__webglTexture,j),Ct?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Cn.__webglTexture,Ee,an+Ht):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Cn.__webglTexture,Ee),j!==0?B.blitFramebuffer(Ge,lt,Pe,Te,ze,mt,Pe,Te,B.COLOR_BUFFER_BIT,B.NEAREST):Ct?B.copyTexSubImage3D(Ie,Ee,ze,mt,an+Ht,Ge,lt,Pe,Te):B.copyTexSubImage2D(Ie,Ee,ze,mt,Ge,lt,Pe,Te);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ct?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ie,Ee,ze,mt,an,Pe,Te,Ue,Bt,An,zt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,Ee,ze,mt,an,Pe,Te,Ue,Bt,zt.data):B.texSubImage3D(Ie,Ee,ze,mt,an,Pe,Te,Ue,Bt,An,zt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,ze,mt,Pe,Te,Bt,An,zt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,ze,mt,zt.width,zt.height,Bt,zt.data):B.texSubImage2D(B.TEXTURE_2D,Ee,ze,mt,Pe,Te,Bt,An,zt);T.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft),T.pixelStorei(B.UNPACK_SKIP_PIXELS,ni),T.pixelStorei(B.UNPACK_SKIP_ROWS,hi),T.pixelStorei(B.UNPACK_SKIP_IMAGES,$n),Ee===0&&G.generateMipmaps&&B.generateMipmap(Ie),T.unbindTexture()},this.initRenderTarget=function(R){J.get(R).__webglFramebuffer===void 0&&Q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Q.setTextureCube(R,0):R.isData3DTexture?Q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Q.setTexture2DArray(R,0):Q.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){V=0,W=0,ee=null,T.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function su(r,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Yr||e===$a){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Yr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Jd(r){let e=new Map,t=new Map,n=r.clone();return Zd(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Zd(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Zd(r.children[n],e.children[n],t)}var hl=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new ul(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ul(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Su(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ls.extractUrlBase(e);a=ls.resolveURL(l,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new js(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===np){try{a[xt.KHR_BINARY_GLTF]=new Eu(e)}catch(f){i&&i(f);return}s=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(f){case xt.KHR_MATERIALS_UNLIT:a[f]=new lu;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Tu(s,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[f]=new Au;break;case xt.KHR_MESH_QUANTIZATION:a[f]=new Ru;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Ub(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function ln(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cu=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Fe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],yn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ys(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Va(u),l.distance=f;break;case"spot":l=new Ga(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},lu=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Xt))}return Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(s,s)}return Promise.all(i)}},fu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},pu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},mu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},gu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(s[0],s[1],s[2],yn),Promise.all(i)}},xu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(s[0],s[1],s[2],yn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},_u=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Mu=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},wu=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ul=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}},Su=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==fi.TRIANGLES&&l.mode!==fi.TRIANGLE_STRIP&&l.mode!==fi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(let m of f){let x=new qe,g=new k,d=new It,v=new k(1,1,1),b=new Jn(m.geometry,m.material,h);for(let M=0;M<h;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),b.setMatrixAt(M,x.compose(g,d,v));let y=null;for(let M in c)if(M==="_COLOR_0"){let w=c[M];b.instanceColor=new sn(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let S=b.geometry;y=new rt,y.name=S.name;for(let _ in S.attributes)y.setAttribute(_,S.attributes[_]);for(let _ in S.morphAttributes)y.morphAttributes[_]=S.morphAttributes[_];S.index!==null&&y.setIndex(S.index),y.morphTargetsRelative=S.morphTargetsRelative;for(let _ of S.groups)y.addGroup(_.start,_.count,_.materialIndex);S.boundingBox!==null&&(y.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(y.boundingSphere=S.boundingSphere.clone()),y.drawRange.start=S.drawRange.start,y.drawRange.count=S.drawRange.count,y.userData=Object.assign({},S.userData),b.geometry=y}let w=c[M];y.setAttribute(M,new sn(w.array,w.itemSize,w.normalized))}St.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},np="glTF",io=12,$d={JSON:1313821514,BIN:5130562},Eu=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,io),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-io,s=new DataView(e,io),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===$d.JSON){let l=new Uint8Array(e,io+a,o);this.content=n.decode(l)}else if(c===$d.BIN){let l=io+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=Pu[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Pu[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],p=ea[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let x=p.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}f(p)},o,l,yn,h)})})}},Au=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ru=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},fl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,f=(n-t)/u,h=f*f,p=h*f,m=e*l,x=m-l,g=-2*p+3*h,d=p-h,v=1-g,b=d-h+f;for(let y=0;y!==o;y++){let M=a[x+y+o],w=a[x+y+c]*u,S=a[m+y+o],_=a[m+y]*u;s[y]=v*M+b*w+g*S+d*_}return s}},zb=new It,Cu=class extends fl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return zb.fromArray(s).normalize().toArray(s),s}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:nn,9729:Tt,9984:xc,9985:Xr,9986:er,9987:Wn},ep={33071:Gn,33648:Rr,10497:ri},ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ob={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kb(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),r.DefaultMaterial}function ir(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bb(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):r.attributes.position;a.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):r.attributes.normal;o.push(h)}if(s){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function Hb(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gb(r){let e,t=r.extensions&&r.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ou(t.attributes):e=r.indices+":"+ou(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ou(r.targets[n]);return e}function ou(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Iu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wb=new qe,Lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ks(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ir(s,o,i),qi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ls.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ru[i.type],o=ea[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ce(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=ru[i.type],l=ea[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(p&&p!==f){let d=Math.floor(h/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,b=t.cache.get(v);b||(x=new l(o,d*p,i.count*p/u),b=new Fr(x,p/u),t.cache.add(v,b)),g=new Nr(b,c,h%p/u,m)}else o===null?x=new l(i.count*c):x=new l(o,h,i.count*c),g=new Ce(x,c,m);if(i.sparse!==void 0){let d=ru.SCALAR,v=ea[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new v(a[1],b,i.sparse.count*d),w=new l(a[2],y,i.sparse.count*c);o!==null&&(g=new Ce(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,_=M.length;S<_;S++){let E=M[S];if(g.setX(E,w[S*c]),c>=2&&g.setY(E,w[S*c+1]),c>=3&&g.setZ(E,w[S*c+2]),c>=4&&g.setW(E,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return u.magFilter=Qd[h.magFilter]||Tt,u.minFilter=Qd[h.minFilter]||Wn,u.wrapS=ep[h.wrapS]||ri,u.wrapT=ep[h.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Tt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let m=h;t.isImageBitmapLoader===!0&&(m=function(x){let g=new _n(x);g.needsUpdate=!0,h(g)}),t.load(ls.resolveURL(f,s.path),m,void 0,p)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),qi(f,a),f.userData.mimeType=a.mimeType||Vb(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Or,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ni,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ht}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let f=i[xt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],yn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Xt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=cn);let u=s.alphaMode||au.OPAQUE;if(u===au.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===au.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Yn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ke(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Yn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Yn){let f=s.emissiveFactor;o.emissive=new Fe().setRGB(f[0],f[1],f[2],yn)}return s.emissiveTexture!==void 0&&a!==Yn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Xt)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),qi(f,s),t.associations.set(f,{materials:e}),s.extensions&&ir(i,f,s),f})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return tp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Gb(l),f=i[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=tp(new rt,l,t),l.mode===fi.TRIANGLE_STRIP?h=h.then(p=>su(p,$a)):l.mode===fi.TRIANGLE_FAN&&(h=h.then(p=>su(p,Yr))),i[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?kb(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,m=u.length;p<m;p++){let x=u[p],g=a[p],d,v=l[p];if(g.mode===fi.TRIANGLES||g.mode===fi.TRIANGLE_STRIP||g.mode===fi.TRIANGLE_FAN||g.mode===void 0){let b=s.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=b&&y?new Aa(x,v):new $e(x,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(g.mode===fi.LINES)d=new ss(x,v);else if(g.mode===fi.LINE_STRIP)d=new Xs(x,v);else if(g.mode===fi.LINE_LOOP)d=new Ca(x,v);else if(g.mode===fi.POINTS)d=new Pa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&Hb(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),qi(d,s),g.extensions&&ir(i,d,g),t.assignFinalMaterial(d),f.push(d)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return s.extensions&&ir(i,f[0],s),f[0];let h=new wt;s.extensions&&ir(i,h,s),t.associations.set(h,{meshes:e});for(let p=0,m=f.length;p<m;p++)h.add(f[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(Oh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Oi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new qe;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ra(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let p=i.channels[f],m=i.samplers[p.sampler],x=p.target,g=x.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(m),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],m=f[2],x=f[3],g=f[4],d=[];for(let b=0,y=h.length;b<y;b++){let M=h[b],w=p[b],S=m[b],_=x[b],E=g[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,w,S,_,E);if(A)for(let C=0;C<A.length;C++)d.push(A[C])}let v=new ka(s,void 0,d);return qi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,Wb)});for(let p=0,m=f.length;p<m;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,m=f[0];u.pivot=new k().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new Ur:l.length>1?u=new wt:l.length===1?u=l[0]:u=new St,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=a),qi(u,s),s.extensions&&ir(n,u,s),s.matrix!==void 0){let f=new qe;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new wt;n.name&&(s.name=i.createUniqueName(n.name)),qi(s,n),n.extensions&&ir(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?s.add(Jd(h)):s.add(h)}let l=u=>{let f=new Map;for(let[h,p]of i.associations)(h instanceof Qn||h instanceof _n)&&f.set(h,p);return u.traverse(h=>{let p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Ls[s.path]===Ls.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ls[s.path]){case Ls.weights:u=as;break;case Ls.rotation:u=os;break;case Ls.translation:case Ls.scale:u=Ts;break;default:n.itemSize===1?u=as:u=Ts;break}let f=i.interpolation!==void 0?Ob[i.interpolation]:Gs,h=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){let x=new u(c[p]+"."+Ls[s.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Iu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof os?Cu:fl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qb(r,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){let u=Iu(ea[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new k,c=new k;for(let l=0,u=s.length;l<u;l++){let f=s[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,m=h.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),h.normalized){let x=Iu(ea[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Kt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function tp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Pu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return pt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),qi(r,e),qb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Bb(r,e.targets,t):r})}var dl=class extends Ba{constructor(e){super(e),this.type=Mn}parse(e){let a=function(_,E){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},f=function(_,E,A){E=E||1024;let F=_.pos,L=-1,I=0,O="",V=String.fromCharCode.apply(null,new Uint16Array(_.subarray(F,F+128)));for(;0>(L=V.indexOf(`
`))&&I<E&&F<_.byteLength;)O+=V,I+=V.length,F+=128,V=String.fromCharCode.apply(null,new Uint16Array(_.subarray(F,F+128)));return-1<L?(A!==!1&&(_.pos+=I+L+1),O+V.slice(0,L)):!1},h=function(_){let E=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,V;for((_.pos>=_.byteLength||!(O=f(_)))&&a(1,"no header found"),(V=O.match(E))||a(3,"bad initial token"),I.valid|=1,I.programtype=V[1],I.string+=O+`
`;O=f(_),O!==!1;){if(I.string+=O+`
`,O.charAt(0)==="#"){I.comments+=O+`
`;continue}if((V=O.match(A))&&(I.gamma=parseFloat(V[1])),(V=O.match(C))&&(I.exposure=parseFloat(V[1])),(V=O.match(F))&&(I.valid|=2,I.format=V[1]),(V=O.match(L))&&(I.valid|=4,I.height=parseInt(V[1],10),I.width=parseInt(V[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||a(3,"missing format specifier"),I.valid&4||a(3,"missing image size specifier"),I},p=function(_,E,A){let C=E;if(C<8||C>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);C!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");let F=new Uint8Array(4*E*A);F.length||a(4,"unable to allocate buffer space");let L=0,I=0,O=4*C,V=new Uint8Array(4),W=new Uint8Array(O),ee=A;for(;ee>0&&I<_.byteLength;){I+4>_.byteLength&&a(1),V[0]=_[I++],V[1]=_[I++],V[2]=_[I++],V[3]=_[I++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=C)&&a(3,"bad rgbe scanline format");let N=0,Y;for(;N<O&&I<_.byteLength;){Y=_[I++];let me=Y>128;if(me&&(Y-=128),(Y===0||N+Y>O)&&a(3,"bad scanline data"),me){let ve=_[I++];for(let Qe=0;Qe<Y;Qe++)W[N++]=ve}else W.set(_.subarray(I,I+Y),N),N+=Y,I+=Y}let te=C;for(let me=0;me<te;me++){let ve=0;F[L]=W[me+ve],ve+=C,F[L+1]=W[me+ve],ve+=C,F[L+2]=W[me+ve],ve+=C,F[L+3]=W[me+ve],L+=4}ee--}return F},m=function(_,E,A,C){let F=_[E+3],L=Math.pow(2,F-128)/255;A[C+0]=_[E+0]*L,A[C+1]=_[E+1]*L,A[C+2]=_[E+2]*L,A[C+3]=1},x=function(_,E,A,C){let F=_[E+3],L=Math.pow(2,F-128)/255;A[C+0]=Mi.toHalfFloat(Math.min(_[E+0]*L,65504)),A[C+1]=Mi.toHalfFloat(Math.min(_[E+1]*L,65504)),A[C+2]=Mi.toHalfFloat(Math.min(_[E+2]*L,65504)),A[C+3]=Mi.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let d=h(g),v=d.width,b=d.height,y=p(g.subarray(g.pos),v,b),M,w,S;switch(this.type){case xn:S=y.length/4;let _=new Float32Array(S*4);for(let A=0;A<S;A++)m(y,A*4,_,A*4);M=_,w=xn;break;case Mn:S=y.length/4;let E=new Uint16Array(S*4);for(let A=0;A<S;A++)x(y,A*4,E,A*4);M=E,w=Mn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:b,data:M,header:d.string,gamma:d.gamma,exposure:d.exposure,type:w,colorSpace:yn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var ip=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var v=new Uint8Array(d.length),b=0;b<d.length;++b){var y=d.charCodeAt(b);v[b]=y>96?y-97:y>64?y-39:y+4}for(var M=0,b=0;b<d.length;++b)v[M++]=v[b]<60?n[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,M)}function c(d,v,b,y,M,w,S){var _=d.exports.sbrk,E=y+3&-4,A=_(E*M),C=_(w.length),F=new Uint8Array(d.exports.memory.buffer);F.set(w,C);var L=v(A,y,M,C,w.length);if(L==0&&S&&S(A,E,M),b.set(F.subarray(A,A+y*M)),_(A-_(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(b){var y=b.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function m(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(b),M=f.length;M<d;++M)f[M]=p(y);for(var M=d;M<f.length;++M)f[M].object.postMessage({});f.length=d,URL.revokeObjectURL(y)}function x(d,v,b,y,M){for(var w=f[0],S=1;S<f.length;++S)f[S].pending<w.pending&&(w=f[S]);return new Promise(function(_,E){var A=new Uint8Array(b),C=++h;w.pending+=d,w.requests[C]={resolve:_,reject:E},w.object.postMessage({id:C,count:d,size:v,source:A,mode:y,filter:M},[A.buffer])})}function g(d){var v=d.data;self.ready.then(function(b){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(b,b.exports[v.mode],y,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(d){m(d)},decodeVertexBuffer:function(d,v,b,y,M){c(s,s.exports.meshopt_decodeVertexBuffer,d,v,b,y,s.exports[l[M]])},decodeIndexBuffer:function(d,v,b,y){c(s,s.exports.meshopt_decodeIndexBuffer,d,v,b,y)},decodeIndexSequence:function(d,v,b,y){c(s,s.exports.meshopt_decodeIndexSequence,d,v,b,y)},decodeGltfBuffer:function(d,v,b,y,M,w){c(s,s.exports[u[M]],d,v,b,y,s.exports[l[w]])},decodeGltfBufferAsync:function(d,v,b,y,M){return f.length>0?x(d,v,b,u[y],l[M]):a.then(function(){var w=new Uint8Array(d*v);return c(s,s.exports[u[y]],w,d,v,b,s.exports[l[M]]),w})}}})();var so=(()=>{let r=40*Math.PI/180,e=.72;return[Math.cos(r)*Math.sin(e),Math.sin(r),Math.cos(r)*Math.cos(e)]})();function sp(r){let e=new Uint8Array(512),t=r,n=()=>(t=t*16807%2147483647)/2147483647,i=[...Array(256).keys()];for(let o=255;o>0;o--){let c=n()*(o+1)|0;[i[o],i[c]]=[i[c],i[o]]}for(let o=0;o<512;o++)e[o]=i[o&255];let s=(o,c,l)=>{let u=o&1?c:-c,f=o&2?l:-l;return o&4?u+f*.5:f+u*.5},a=o=>o*o*o*(o*(o*6-15)+10);return(o,c)=>{let l=Math.floor(o),u=Math.floor(c),f=o-l,h=c-u,p=a(f),m=a(h),x=l&255,g=u&255,d=e[x]+g,v=e[x+1]+g;return(s(e[d],f,h)*(1-p)+s(e[v],f-1,h)*p)*(1-m)+(s(e[d+1],f,h-1)*(1-p)+s(e[v+1],f-1,h-1)*p)*m}}var rp=(r,e,t)=>(t=Math.min(1,Math.max(0,(t-r)/(e-r))),t*t*(3-2*t));var Yt={time:{value:0},car:{value:new _t(0,0,0,0)},carDir:{value:new Ke(0,1)},hTex:{value:null},mask:{value:null},sun:{value:new k(...so)}},op={near:new Fe(.46,.6,.86),sun:new Fe(1.15,.98,.76)};function Fu(r=30,e=42e-5){ot.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`,ot.fog_vertex=`#ifdef USE_FOG
vFogV = mvPosition.xyz;
#endif`;let t=i=>`vec3(${i.r.toFixed(3)}, ${i.g.toFixed(3)}, ${i.b.toFixed(3)})`,n=`vec3(${so.map(i=>i.toFixed(4)).join(",")})`;ot.fog_pars_fragment=`#ifdef USE_FOG
    varying vec3 vFogV; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; uniform float fogDensity;
    vec3 airTint(vec3 d) { float g = max(dot(d, ${n}), 0.0); return mix(${t(op.near)}, ${t(op.sun)}, pow(g, 6.0) * 0.55 + pow(g, 48.0) * 0.4) * (0.80 + 0.25 * clamp(d.y * 3.0, 0.0, 1.0)); }
    vec3 applyAir(vec3 c) { float D = length(vFogV); vec3 r = (vec4(vFogV, 0.0) * viewMatrix).xyz, d = r / D; float k = 0.0075 * r.y;
      float od = ${e.toFixed(6)} * exp(-0.0075 * (cameraPosition.y - ${r.toFixed(1)})) * D * (abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0) + 0.00009 * D;
      vec3 t = exp(-od * vec3(0.72, 0.95, 1.35)); return c * t + airTint(d) * (1.0 - t); }
  #endif`,ot.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb = applyAir(gl_FragColor.rgb);
#endif`}async function cp(r){let e=async a=>{let o=await createImageBitmap(await(await fetch(r(a))).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),c=document.createElement("canvas");c.width=o.width,c.height=o.height;let l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(o,0,0),l.getImageData(0,0,o.width,o.height).data},[t,n,i]=await Promise.all([e("height.webp"),e("mask.webp"),fetch(r("world.json")).then(a=>a.json())]),s=new Float32Array(1024*1024);for(let a=0;a<1024*1024;a++)s[a]=-40+(t[a*4]*256+t[a*4+1])/65535*460;return{...i,H:s,mask:new Uint8Array(n.buffer)}}var pl=class{constructor(e){Object.assign(this,e),this.len=this.S*this.ds;let t=this.S;this.T=new Float32Array(t*2);for(let n=0;n<t;n++){let i=(n+1)%t,s=(n+t-1)%t,a=this.X[i]-this.X[s],o=this.Z[i]-this.Z[s],c=Math.hypot(a,o);this.T[n*2]=a/c,this.T[n*2+1]=o/c}this.G=24,this.grid=new Map;for(let n=0;n<t;n++){let i=this.key(this.X[n],this.Z[n]);(this.grid.get(i)||this.grid.set(i,[]).get(i)).push(n)}}key(e,t){return(Math.floor(e/this.G)+500)*1e3+Math.floor(t/this.G)+500}terrain(e,t){let n=Math.max(0,Math.min(1024-1.001,e/2.5+1024/2)),i=Math.max(0,Math.min(1024-1.001,t/2.5+1024/2)),s=n|0,a=i|0,o=n-s,c=i-a,l=this.H,u=a*1024+s;return o+c<=1?l[u]+(l[u+1]-l[u])*o+(l[u+1024]-l[u])*c:l[u+1024+1]+(l[u+1024]-l[u+1024+1])*(1-o)+(l[u+1]-l[u+1024+1])*(1-c)}road(e,t,n={}){let i=1e9,s=-1,a=(Math.floor(e/this.G)+500)*1e3+Math.floor(t/this.G)+500;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){let d=this.grid.get(a+x*1e3+g);if(d)for(let v of d){let b=(this.X[v]-e)**2+(this.Z[v]-t)**2;b<i&&(i=b,s=v)}}if(s<0)return null;let o=this.T[s*2],c=this.T[s*2+1],l=e-this.X[s],u=t-this.Z[s],f=l*o+u*c,h=this.S,p=(s+(f<0?h-1:1))%h,m=Math.min(1,Math.abs(f)/this.ds);return n.i=s,n.s=(s*this.ds+f+this.len)%this.len,n.d=-l*c+u*o,n.ux=o,n.uz=c,n.bank=this.B[s]*(1-m)+this.B[p]*m,n.y=this.Y[s]*(1-m)+this.Y[p]*m+n.bank*Math.max(-4.6-1.5,Math.min(4.6+1.5,n.d)),n}at(e,t=0){let n=(e%this.len+this.len)%this.len/this.ds,i=Math.floor(n)%this.S,s=(i+1)%this.S,a=n-Math.floor(n),o=u=>u[i]*(1-a)+u[s]*a,c=this.T[i*2]*(1-a)+this.T[s*2]*a,l=this.T[i*2+1]*(1-a)+this.T[s*2+1]*a;return{x:o(this.X)-l*t,z:o(this.Z)+c*t,y:o(this.Y)+o(this.B)*t,ux:c,uz:l,k:this.K[i]}}height(e,t,n){let i=this.road(e,t,this._r||(this._r={})),s=i?Math.abs(i.d):99;if(n&&(n.kind=s<4.6?0:s<4.6+1.5?1:2,n.d=i?i.d:99,n.r=i),s<=4.6+.8)return i.y;let a=this.terrain(e,t);if(s>=4.6+2.6)return a;let o=rp(4.6+.8,4.6+2.6,s);return i.y*(1-o)+a*o}normal(e,t,n){let s=this.height(e,t);return n.set(s-this.height(e+.35,t),.35,s-this.height(e,t+.35)),n.normalize()}},lp="float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }",hp=`
  float fbm3(vec2 p) { return vn(p) * 0.55 + vn(p * 2.13 + 4.7) * 0.29 + vn(p * 4.41 - 2.2) * 0.16; }
  vec3 meadow(vec2 p) { float a = fbm3(p * 0.011), b = fbm3(p * 0.047 + 9.0), c = vn(p * 0.31); vec3 g = mix(vec3(0.080, 0.165, 0.030), vec3(0.160, 0.215, 0.048), smoothstep(0.32, 0.68, a)); g = mix(g, vec3(0.275, 0.255, 0.092), smoothstep(0.58, 0.82, b) * 0.55); return g * (0.84 + 0.32 * c); }`,ji=lp+`
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y); }`+hp,up={value:null};function fp(){let t=(s,a)=>{let o=Math.sin((s%64+64)%64*12.9898+(a%64+64)%64*78.233)*43758.5453;return o-Math.floor(o)},n=new Uint8Array(65536);for(let s=0;s<256;s++)for(let a=0;a<256;a++){let o=(a+.5)/4,c=(s+.5)/4,l=Math.floor(o),u=Math.floor(c),f=o-l,h=c-u;f=f*f*(3-2*f),h=h*h*(3-2*h),n[s*256+a]=255*((t(l,u)*(1-f)+t(l+1,u)*f)*(1-h)+(t(l,u+1)*(1-f)+t(l+1,u+1)*f)*h)}let i=up.value=new Fn(n,256,256,Ps);i.wrapS=i.wrapT=ri,i.magFilter=Tt,i.minFilter=Wn,i.generateMipmaps=!0,i.needsUpdate=!0,ji=lp+`
  uniform sampler2D tNz; float vn(vec2 p) { return texture2D(tNz, p / 64.0).r; }`+hp}var jb=`uniform highp sampler2D hTex; float hgt(vec2 p) { vec2 u = p / ${2.5.toFixed(4)} + ${(1024/2).toFixed(1)}; ivec2 i = ivec2(floor(u)); vec2 f = u - vec2(i); float a = texelFetch(hTex, i, 0).r, b = texelFetch(hTex, i + ivec2(1, 0), 0).r, c = texelFetch(hTex, i + ivec2(0, 1), 0).r, d = texelFetch(hTex, i + ivec2(1, 1), 0).r;
  return f.x + f.y <= 1.0 ? a + (b - a) * f.x + (c - a) * f.y : d + (c - d) * (1.0 - f.x) + (b - d) * (1.0 - f.y); }`,Kb="uniform highp sampler2D fTex; uniform vec4 fO; vec4 fwin(vec2 p) { vec2 u = clamp((p - fO.xy) / fO.z, vec2(0.0), vec2(fO.w - 1.01)); return texelFetch(fTex, ivec2(u + 0.5), 0); } float hgt(vec2 p) { vec2 u = clamp((p - fO.xy) / fO.z, vec2(0.0), vec2(fO.w - 1.01)); ivec2 i = ivec2(floor(u)); vec2 f = u - vec2(i); return mix(mix(texelFetch(fTex, i, 0).r, texelFetch(fTex, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(fTex, i + ivec2(0, 1), 0).r, texelFetch(fTex, i + ivec2(1, 1), 0).r, f.x), f.y); }",ml=`(p / ${2560 .toFixed(1)} + 0.5 + ${(.5/1024).toFixed(7)})`,ta=`uniform sampler2D uMask; float bakedSun(vec2 p, float dist) { vec3 m = texture2D(uMask, ${ml}).rgb; return m.r * mix(1.0, m.g, smoothstep(40.0, 62.0, dist)); }`;function le(r,e,t,n){if(!r.includes(e))throw new Error("shader chunk missing: "+e);return r.replace(e,n==="r"?t:n==="b"?t+`
`+e:e+`
`+t)}function hn(r,e,t){let n=r.onBeforeCompile,i=r.customProgramCacheKey?.bind(r),s=Object.prototype.hasOwnProperty.call(r,"onBeforeCompile");return r.onBeforeCompile=(a,o)=>{a.uniforms.tNz=up,s&&n(a,o),t(a)},r.customProgramCacheKey=()=>(s?i():"")+"|"+e,r}var xl=(r,e)=>le(r,"#include <lights_fragment_end>",`{ float bk = bakedSun(${e}, length(vViewPosition)); reflectedLight.directDiffuse *= bk; reflectedLight.directSpecular *= bk; }`);function dp(r,e){let t=new wt,n=16,i=64,s=i+1,a=r.H,o=[1,2,4,8].map(u=>{let f=[];for(let m=0;m<i;m+=u)for(let x=0;x<i;x+=u){let g=m*s+x,d=g+u,v=g+u*s,b=v+u;f.push(g,v,d,d,v,b)}let h=[];for(let m=0;m<i;m+=u)h.push([m,m+u,0],[m+u+i*s,m+i*s,1],[(m+u)*s,m*s,2],[m*s+i,(m+u)*s+i,3]);let p=(m,x)=>s*s+x*s+(x<2?m%s:Math.floor(m/s));for(let[m,x,g]of h)f.push(m,x,p(m,g),x,p(x,g),p(m,g));return new Ce(new Uint16Array(f),1)}),c=(u,f)=>a[Math.max(0,Math.min(1023,f))*1024+Math.max(0,Math.min(1023,u))],l=Yb(e);for(let u=0;u<n;u++)for(let f=0;f<n;f++){let h=s*s+4*s,p=new Float32Array(h*3),m=new Int8Array(h*4),x=(f-n/2)*i*2.5,g=(u-n/2)*i*2.5,d=1e9,v=-1e9,b=(S,_,E,A)=>{let C=f*i+_,F=u*i+E,L=c(C,F);p[S*3]=_*2.5,p[S*3+1]=L-A,p[S*3+2]=E*2.5;let I=c(C-1,F)-c(C+1,F),O=c(C,F-1)-c(C,F+1),V=Math.hypot(I,2*2.5,O);m[S*4]=I/V*127,m[S*4+1]=2*2.5/V*127,m[S*4+2]=O/V*127,d=Math.min(d,L-A),v=Math.max(v,L)};for(let S=0;S<s;S++)for(let _=0;_<s;_++)b(S*s+_,_,S,0);for(let S=0;S<s;S++)b(s*s+S,S,0,9),b(s*s+s+S,S,i,9),b(s*s+2*s+S,0,S,9),b(s*s+3*s+S,i,S,9);let y=new rt;y.setAttribute("position",new Ce(p,3)),y.setAttribute("normal",new Ce(m,4,!0)),y.setIndex(o[2]);let M=i*2.5/2;y.boundingSphere=new Kt(new k(M,(d+v)/2,M),Math.hypot(M,M,(v-d)/2));let w=new $e(y,l);w.position.set(x,0,g),w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),w.userData.c=[x+M,g+M],t.add(w)}return t.userData.lod=(u,f)=>{for(let h of t.children){let[p,m]=h.userData.c,x=Math.max(Math.abs(p-u.x),Math.abs(m-u.z)),g=x<150*f?0:x<330*f?1:x<800*f?2:3;h.userData.l!==g&&(h.userData.l=g,h.geometry.setIndex(o[g]))}},t}function Yb(r){let e=new ht({roughness:1,metalness:0});return hn(e,"terrain",t=>{Object.assign(t.uniforms,{uMask:Yt.mask,tG:{value:r.grass_d},tGn:{value:r.grass_n},tR:{value:r.rock_d},tRn:{value:r.rock_n},tV:{value:r.grav_d}}),t.vertexShader=le(le(t.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN;"),"#include <begin_vertex>","vW = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal;");let n=le(t.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; uniform sampler2D tG, tGn, tR, tRn, tV; ${ji} ${ta} float tRough; vec3 tNor;`);n=le(n,"#include <map_fragment>",`
      vec3 wn = normalize(vN); float D = length(vViewPosition), sl = 1.0 - wn.y; vec2 p = vW.xz; float rd = texture2D(uMask, ${ml}).b * 63.75;
      float brk = fbm3(p * 0.09) - 0.5;
      float rockK = smoothstep(0.20, 0.34, sl + brk * 0.16 + smoothstep(190.0, 300.0, vW.y) * 0.16);
      float far = smoothstep(14.0, 70.0, D);
      // meadow: the scan gives the detail, the big slow patches give the colour, two sizes hide the tiling
      vec3 ga = texture2D(tG, p * 0.42).rgb, gb = texture2D(tG, p * 0.083 + 0.37).rgb; float gl = mix(dot(ga, vec3(0.33)), dot(gb, vec3(0.33)), 0.35 + 0.4 * far) / 0.115;
      vec3 col = meadow(p) * mix(gl, 1.0, 0.35 + 0.35 * far); col = mix(col, ga * vec3(0.95, 0.92, 0.75), 0.22 * (1.0 - far));
      float forest = 1.0 - texture2D(uMask, ${ml}).g; col *= 1.0 - 0.22 * forest;
      // bare earth and gravel beside the road, on the kickers and in worn patches
      float dirt = (1.0 - smoothstep(${(4.6+.9).toFixed(1)}, ${(4.6+2.4).toFixed(1)}, rd + brk * 3.0)); dirt = max(dirt, smoothstep(0.11, 0.19, sl) * (1.0 - rockK) * 0.55);
      col = mix(col, texture2D(tV, p * 0.33).rgb * vec3(0.50, 0.58, 0.60), dirt * 0.72);
      // rock, laid on the side it faces
      vec3 an = pow(abs(wn), vec3(4.0)); an /= an.x + an.y + an.z; vec3 q = vW * 0.085;
      vec3 rk = texture2D(tR, q.zy).rgb * an.x + texture2D(tR, q.xz).rgb * an.y + texture2D(tR, q.xy).rgb * an.z; vec3 r2 = texture2D(tR, q.zy * 0.19).rgb * an.x + texture2D(tR, q.xz * 0.19).rgb * an.y + texture2D(tR, q.xy * 0.19).rgb * an.z;
      rk = rk * (r2 / 0.19) * vec3(0.92, 1.0, 1.16) * 0.95; rk = mix(rk, vec3(dot(rk, vec3(0.33))) * 1.15, 0.45);
      rk = mix(rk, meadow(p) * 0.9, smoothstep(0.62, 0.75, wn.y + brk * 0.3) * 0.5 * (1.0 - smoothstep(190.0, 280.0, vW.y)));
      float snow = smoothstep(262.0, 330.0, vW.y + brk * 90.0) * smoothstep(0.40, 0.62, wn.y + brk * 0.2);
      col = mix(col, rk, rockK); col = mix(col, vec3(0.78, 0.82, 0.88), snow);
      diffuseColor.rgb = col; tRough = mix(0.96, 0.82, max(rockK, dirt));
      vec3 na = texture2D(tGn, p * 0.42).rgb, nr = texture2D(tRn, an.x > an.z ? q.zy : q.xy).rgb; vec2 nn = mix(na.rg, nr.rg, rockK) * 2.0 - 1.0; nn *= mix(1.0, 0.25, far) * (1.0 - snow * 0.8);
      tNor = normalize(wn + vec3(nn.x, 0.0, -nn.y) * mix(0.9, 1.1, rockK));`),n=le(n,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),n=le(n,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);"),t.fragmentShader=xl(n,"vW.xz")})}function pp(r,e){let t=new wt,n=[-4.6-2.3,-4.6-1.5,-4.6-.02,-4.6*.5,0,4.6*.5,4.6+.02,4.6+1.5,4.6+2.3],i=n.length,s=50,a=Zb(e);for(let o=0;o<r.S;o+=s){let c=Math.min(s,r.S-o),l=[],u=[],f=[],h=[];for(let x=0;x<=c;x++){let g=(o+x)%r.S,d=r.T[g*2],v=r.T[g*2+1],b=(o+x)*r.ds,y=(g+1)%r.S,M=(r.Y[y]-r.Y[(g+r.S-1)%r.S])/(2*r.ds);for(let w=0;w<i;w++){let S=n[w],_=w===0||w===i-1,E=r.X[g]-v*S,A=r.Z[g]+d*S,C=r.Y[g]+r.B[g]*S;_?C=Math.min(r.terrain(E,A)-.25,C-.2):(w===1||w===i-2)&&(C-=.05),l.push(E,C,A);let F=r.B[g],L=-M*d+F*v,I=-M*v-F*d,O=Math.hypot(L,1,I);u.push(L/O,1/O,I/O),f.push(S,b)}if(x<c)for(let w=0;w<i-1;w++){let S=x*i+w;h.push(S,S+i,S+1,S+1,S+i,S+i+1)}}let p=new rt;p.setAttribute("position",new vt(l,3)),p.setAttribute("normal",new vt(u,3)),p.setAttribute("uv",new vt(f,2)),p.setIndex(Jb(l,h));let m=new $e(p,a);m.receiveShadow=!0,t.add(m)}return t}function Jb(r,e){let t=o=>[r[e[o]*3],r[e[o]*3+2]],[n,i,s]=[t(18),t(19),t(20)];if((i[1]-n[1])*(s[0]-n[0])-(i[0]-n[0])*(s[1]-n[1])<0)for(let o=0;o<e.length;o+=3)[e[o+1],e[o+2]]=[e[o+2],e[o+1]];return e}function Zb(r){let e=new ht({roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return hn(e,"road",t=>{Object.assign(t.uniforms,{uMask:Yt.mask,tA:{value:r.asph_d},tAn:{value:r.asph_n},tV:{value:r.grav_d},tVn:{value:r.grav_n}}),t.vertexShader=le(le(t.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN; varying vec2 vR;"),"#include <begin_vertex>","vW = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal; vR = uv;");let n=le(t.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; varying vec2 vR; uniform sampler2D tA, tAn, tV, tVn; ${ji} ${ta} float tRough; vec3 tNor;
      float band(float x, float c, float w, float aa) { return 1.0 - smoothstep(w - aa, w + aa, abs(x - c)); }`);n=le(n,"#include <map_fragment>",`
      vec2 p = vW.xz; float d = vR.x, s = vR.y, ad = abs(d), aa = max(fwidth(d), 0.006), D = length(vViewPosition);
      float wob = (vn(vec2(s * 0.9, d > 0.0 ? 3.0 : 9.0)) - 0.5) * 0.34 + (vn(p * 3.1) - 0.5) * 0.16;
      float edge = smoothstep(${(4.6-.08).toFixed(2)}, ${(4.6+.08).toFixed(2)}, ad + wob);
      vec3 a1 = texture2D(tA, p * 0.36).rgb, a2 = texture2D(tA, p * 0.071 + 0.4).rgb; vec4 n1 = texture2D(tAn, p * 0.36);
      float big = fbm3(vec2(s * 0.035, d * 0.25)), patchy = smoothstep(0.62, 0.66, vn(vec2(floor(s / 17.0) * 7.3, floor((d + 5.0) / 5.0) * 3.1)));
      vec3 col = a1 * (0.55 + 0.45 * a2 / 0.062) * vec3(1.06, 1.05, 1.08) * 1.45; col *= 0.80 + 0.42 * big; col *= 1.0 - 0.24 * patchy;
      // two darker, smoother tracks per lane where tyres run
      float lane = abs(ad - ${(4.6*.5).toFixed(2)}), tr = exp(-pow((lane - 0.78) / 0.30, 2.0)); col *= 1.0 - 0.17 * tr;
      tRough = clamp(n1.b * 1.05 - 0.10 * tr - 0.08 * patchy, 0.35, 1.0);
      // sealed cracks
      float ck = abs(vn(vec2(s * 0.23, d * 0.9)) - 0.5) + abs(vn(vec2(s * 1.7 + 5.0, d * 2.3)) - 0.5) * 0.12; float crack = (1.0 - smoothstep(0.004, 0.012 + aa, ck)) * smoothstep(0.45, 0.6, big) * (1.0 - smoothstep(20.0, 60.0, D)); col *= 1.0 - 0.55 * crack; tRough -= 0.2 * crack;
      // paint, worn through to the stone
      float wear = smoothstep(0.25, 0.62, vn(p * 5.0) * 0.45 + vn(p * 0.6) * 0.4 + n1.b * 0.35); float dash = smoothstep(0.0, 0.06, fract(s / 9.0) ) * (1.0 - smoothstep(0.40, 0.42, fract(s / 9.0)));
      float white = band(ad, ${(4.6-.42).toFixed(2)}, 0.075, aa); float yel = band(d, 0.0, 0.07, aa) * dash;
      col = mix(col, vec3(0.72, 0.72, 0.70), white * wear * 0.92); col = mix(col, vec3(0.80, 0.60, 0.16), yel * wear * 0.92); tRough = mix(tRough, 0.55, max(white, yel) * wear * 0.7);
      vec3 gr = texture2D(tV, p * 0.36).rgb * vec3(0.62, 0.70, 0.76); vec3 gn = texture2D(tVn, p * 0.36).rgb; float out1 = smoothstep(${(4.6+.5).toFixed(2)}, ${(4.6+1.7).toFixed(2)}, ad + wob * 2.4); gr = mix(gr, meadow(p) * 0.85, out1 * 0.8);
      col = mix(col, gr, edge); tRough = mix(tRough, 0.95, edge); diffuseColor.rgb = col;
      vec2 nn = mix(n1.rg, gn.rg, edge) * 2.0 - 1.0; nn *= 1.0 - 0.7 * smoothstep(12.0, 60.0, D); tNor = normalize(normalize(vN) + vec3(nn.x, 0.0, -nn.y) * mix(0.55, 1.0, edge));`),n=le(n,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),n=le(n,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);"),t.fragmentShader=xl(n,"vW.xz")})}function Nu(r,e,t,n=null){let i=t?4:5,s=t?1:2,a=[],o=[],c=[],l=9,u=()=>(l=l*16807%2147483647)/2147483647;for(let d=0;d<i;d++){let v=d/i*6.283+u(),b=Math.cos(v),y=Math.sin(v),M=.62+u()*.38,w=.017+u()*.011,S=.22+u()*.3,_=.04+u()*.26,E=a.length/3;for(let A=0;A<=s;A++){let C=A/s,F=C*C,L=_+S*F,I=w*(1-F*.9);for(let O of A===s?[0]:[-1,1])a.push(b*L-y*I*O,M*(C-.16*F),y*L+b*I*O),o.push(C,d/i)}for(let A=0;A<s;A++){let C=E+A*2;A===s-1?c.push(C,C+1,C+2):c.push(C,C+1,C+2,C+1,C+3,C+2)}}let f=new ki;f.setAttribute("position",new vt(a,3)),f.setAttribute("normal",new vt(a.map((d,v)=>v%3===1?1:0),3)),f.setAttribute("uv",new vt(o,2)),f.setIndex(c);let h=new Float32Array(r*4),p=Math.ceil(Math.sqrt(r));for(let d=0;d<r;d++)h[d*4]=(d%p+u())/p,h[d*4+1]=(Math.floor(d/p)+u())/p,h[d*4+2]=u(),h[d*4+3]=u();f.setAttribute("off",new sn(h,4)),f.instanceCount=r;let m=new ht({roughness:.78,metalness:0,side:cn}),x={value:new Ke};hn(m,"grass",d=>{Object.assign(d.uniforms,{hTex:Yt.hTex,uMask:Yt.mask,uT:Yt.time,uCar:Yt.car,uCarD:Yt.carDir,uC:x});let v=le(d.vertexShader,"#include <common>",`attribute vec4 off; uniform sampler2D uMask; uniform float uT; uniform vec4 uCar; uniform vec2 uCarD, uC, uO; varying vec3 vCol; varying float vT; varying vec2 vP; varying float vGl; ${n?Kb:jb} ${ji}`);n&&Object.assign(d.uniforms,{fTex:n.tex,fO:n.o,uO:n.org}),v=le(v,"#include <begin_vertex>",`
      vec2 p = (off.xy + floor(uC / ${e.toFixed(1)} - off.xy + 0.5)) * ${e.toFixed(1)}; vP = p; ${n?`vec4 fw = fwin(p); float rd = fw.g + ${4.6.toFixed(1)}`:`vec3 mk = textureLod(uMask, ${ml}, 0.0).rgb; float rd = mk.b * 63.75`}, D = distance(p, cameraPosition.xz); vec2 pc = p${n?" + uO":""};
      float dry = fbm3(pc * 0.047 + 9.0), tall = fbm3(pc * 0.021 + 3.0), h0 = hgt(p); float sl = abs(hgt(p + vec2(1.5, 0.0)) - h0) + abs(hgt(p + vec2(0.0, 1.5)) - h0);
      float k = smoothstep(${(4.6+1.1).toFixed(2)}, ${(4.6+2.5).toFixed(2)}, rd + off.w * 1.6 - 0.8) * (1.0 - smoothstep(0.9, 1.3, sl)) * (1.0 - smoothstep(${(e*.36).toFixed(1)}, ${(e*.49).toFixed(1)}, D));
      k *= step(off.w * 0.9, 0.62 + tall);${n?" k *= step(off.z, 1.15 - fw.a) * step(0.01, fw.g);":""}
      float H = k * mix(0.30, 0.70, smoothstep(0.3, 0.75, tall)) * (0.65 + 0.7 * off.z) * mix(0.62, 1.0, smoothstep(${(4.6+2).toFixed(1)}, ${(4.6+9).toFixed(1)}, rd))${n?" * mix(0.30, 1.0, fw.b)":""};
      float a = off.z * 40.0, ca = cos(a), sa = sin(a), wd = (0.75 + 0.7 * off.w) * (1.0 + D * 0.035); vec3 q = position; q.xz *= wd * min(1.0, k * 3.0); q.xz = mat2(ca, -sa, sa, ca) * q.xz; q.y *= H; q.xz *= 0.8 + 0.5 * H;
      vec2 wdir = vec2(0.86, 0.51); float gust = sin(dot(p, wdir) * 0.13 - uT * 1.25 + vn(p * 0.05) * 3.0) * 0.5 + 0.5; gust *= gust; float t2 = uv.x * uv.x; vGl = gust;
      q.xz += (wdir * (0.06 + 0.34 * gust) + vec2(sin(uT * 3.2 + p.x * 1.7), cos(uT * 2.9 + p.y * 1.3)) * 0.05) * t2 * H;
      vec2 cr = p - uCar.xy; float cd = length(cr), pu = 1.0 - smoothstep(0.9, 4.2, cd); q.xz += (cr / max(cd, 0.2) * (0.35 + 0.012 * uCar.z) + uCarD * 0.016 * uCar.z) * pu * t2 * H * 1.6; q.y *= 1.0 - 0.75 * (1.0 - smoothstep(0.7, 1.7, cd)) * uCar.w;
      vec3 transformed = vec3(p.x, h0 - 0.02, p.y) + q; vT = uv.x; vec3 g = meadow(pc) * mix(vec3(0.92, 1.05, 0.85), vec3(1.25, 1.10, 0.95), off.w); g = mix(g, vec3(0.42, 0.34, 0.14), smoothstep(0.6, 0.85, dry) * 0.5 * off.z); float fl = step(0.972, off.z) * step(0.45, vn(p * 0.05 + 30.0)) * step(uv.y, 0.1); vCol = mix(g, off.w > 0.5 ? vec3(0.85, 0.82, 0.72) : vec3(0.85, 0.60, 0.06), fl * smoothstep(0.75, 0.95, uv.x));`,"r"),v=le(v,"#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(position.x * 0.8, 1.0, position.z * 0.8));","r"),d.vertexShader=v;let b=le(d.fragmentShader,"#include <common>",`varying vec3 vCol; varying float vT; varying vec2 vP; varying float vGl; ${ta}`);b=le(b,"#include <map_fragment>","diffuseColor.rgb = vCol * mix(0.38, 1.55, smoothstep(0.0, 0.9, vT)) * (0.94 + 0.18 * vGl * vT);"),b=le(b,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),b=le(b,"#include <emissivemap_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        { float b = bakedSun(vP, length(vViewPosition)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 1.05, 0.55) * directionalLights[0].color * pow(clamp(-dot(directionalLights[0].direction, normalize(vViewPosition)), 0.0, 1.0), 3.0) * 0.30 * vT * b; }
      #endif`),d.fragmentShader=xl(b,"vP")});let g=new $e(f,m);return g.frustumCulled=!1,g.receiveShadow=!0,g.userData.move=(d,v)=>x.value.set(d.x+v.x*e*.3,d.z+v.z*e*.3),g}async function Uu(r,e,t,n=!1){let i=await(await fetch(r("trees.bin"))).arrayBuffer(),s=new DataView(i).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,c=new wt,l=v=>{let b=new rt,y=(E,[A,C],F,L)=>new Ce(new E(i,o+A,C),F,L),M=new Int16Array(i,o+v.p[0],v.p[1]),w=new Float32Array(M.length);for(let E=0;E<M.length;E++)w[E]=M[E]/16e3;let S=new Int16Array(i,o+v.u[0],v.u[1]),_=new Float32Array(S.length);for(let E=0;E<S.length;E++)_[E]=S[E]/32e3;return b.setAttribute("position",new Ce(w,3)),b.setAttribute("normal",(()=>{let E=new Int8Array(i,o+v.n[0],v.n[1]),A=new Float32Array(E.length);for(let C=0;C<E.length;C++)A[C]=E[C]/127;return new Ce(A,3)})()),b.setAttribute("uv",new Ce(_,2)),b.setIndex(new Ce(new Uint16Array(i.slice(o+v.i[0],o+v.i[0]+v.i[1]*2)),1)),b},u=(v,b)=>{if(b===1)return v;let y=v.index.array,M=v.attributes.position.array,w=y.length/6,S=[...Array(w).keys()],_=3;for(let C=w-1;C>0;C--){_=_*16807%2147483647;let F=_%(C+1);[S[C],S[F]]=[S[F],S[C]]}let E=Math.floor(w*b),A=new Uint16Array(E*6);for(let C=0;C<E;C++){let F=[...new Set(y.slice(S[C]*6,S[C]*6+6))];for(let L=0;L<3;L++){let I=0;for(let O of F)I+=M[O*3+L];I/=F.length;for(let O of F)M[O*3+L]=I+(M[O*3+L]-I)*1.28}A.set(y.slice(S[C]*6,S[C]*6+6),C*6)}return v.setIndex(new Ce(A,1)),v},f=n?t?40:70:t?42:90,h=t?11:n?34:60,p=[],m={value:[f,f,f,f]},x=[[.8,.86,.82],[.82,.8,.74],[.95,.88,.75],[.8,.84,.74]];a.forEach((v,b)=>{let y=e["leaf_"+v.k],M=e["bark_"+(v.k==="bush"?"oak":v.k)];M.wrapS=M.wrapT=ri;let w=L=>{Object.assign(L.uniforms,{uT:Yt.time,uMask:Yt.mask}),L.vertexShader=le(le(L.vertexShader,"#include <common>","uniform float uT; varying float vHt; varying vec2 vP;"),"#include <begin_vertex>","vHt = position.y; { vec3 o = instanceMatrix[3].xyz; vP = o.xz; float w = position.y * position.y; transformed.x += (sin(uT * 0.9 + o.x * 0.05) * 0.012 + sin(uT * 2.3 + position.x * 9.0 + o.z) * 0.004) * w * 2.0; transformed.z += cos(uT * 1.1 + o.z * 0.07) * 0.009 * w * 2.0; }"),L.fragmentShader=le(L.fragmentShader,"#include <common>",`varying float vHt; varying vec2 vP; ${ta}`)},S=hn(new ht({map:M,roughness:.95}),"bark",L=>{w(L),L.vertexShader=le(L.vertexShader,"#include <uv_vertex>","vMapUv *= 8.0;"),L.fragmentShader=le(L.fragmentShader,"#include <map_fragment>","diffuseColor.rgb *= 0.75;")}),_=hn(new ht({map:y,alphaTest:.42,side:cn,roughness:.72,color:new Fe(...x[b])}),"leaf",L=>{w(L);let I=le(L.fragmentShader,"#include <normal_fragment_begin>","normal = normalize(vNormal);");I=le(I,"#include <map_fragment>","diffuseColor.rgb *= mix(0.55, 1.15, smoothstep(0.1, 0.9, vHt));"),I=le(I,"#include <emissivemap_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.05, 1.1, 0.5) * directionalLights[0].color * pow(clamp(-dot(directionalLights[0].direction, normalize(vViewPosition)), 0.0, 1.0), 3.0) * 0.16;
        #endif`),L.fragmentShader=I}),E=new Es({depthPacking:Qa,map:y,alphaTest:.42,side:cn}),A=new Jn(l(v.B),S,h),C=u(l(v.L),t?.5:1),F=new Jn(C,_,h);F.customDepthMaterial=E;for(let L of[A,F])L.count=0,L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,c.add(L);p.push({B:A,L:F,list:null})});let g=new ht({map:e.impostor,alphaTest:.38,roughness:.9});hn(g,"imp",v=>{Object.assign(v.uniforms,{uMask:Yt.mask,uNr:m}),v.vertexShader=le(le(le(v.vertexShader,"#include <common>",`uniform float uNr[4]; attribute vec4 iA; attribute vec2 iB;${n?" attribute float iK;":""} varying vec2 vP; varying float vFade; varying float vHue; float tS;`),"#include <uv_vertex>",`
      vec3 iw = (modelMatrix * vec4(iA.xyz, 1.0)).xyz; vec2 tc = cameraPosition.xz - iw.xz; float td = length(tc), an = atan(tc.x, tc.y); float ix = floor(mod((an - iB.x) / 6.2831853 * 8.0 + 0.5, 8.0)); vMapUv = vec2((ix + uv.x) / 8.0, 1.0 - (iB.y + 1.0 - uv.y) / 4.0); vP = iw.xz; vHue = fract(iA.x * 0.37 + iA.z * 0.73); float nq = uNr[int(iB.y + 0.5)]; vFade = smoothstep(nq - 6.0, nq, td); tS = 1.0; ${n?"float fk = smoothstep(280.0, 1500.0, td); tS = smoothstep(iK - 0.05, iK, mix(1.0, 0.24, fk)) * mix(1.0, 1.6, fk);":""}`),"#include <begin_vertex>","vec2 f2 = tc / max(td, 0.01), r2 = vec2(f2.y, -f2.x); vec3 transformed = iA.xyz + vec3(r2.x, 0.0, r2.y) * position.x * iA.w * tS + vec3(0.0, position.y * iA.w * tS, 0.0);","r"),v.vertexShader=le(v.vertexShader,"#include <beginnormal_vertex>","vec2 c2 = normalize(cameraPosition.xz - (modelMatrix * vec4(iA.xyz, 1.0)).xz); vec3 objectNormal = normalize(vec3(c2.x * 0.55 + c2.y * position.x * 1.5, position.y * 1.3 - 0.15, c2.y * 0.55 - c2.x * position.x * 1.5));","r");let b=le(v.fragmentShader,"#include <common>",`varying vec2 vP; varying float vFade; varying float vHue; ${ta} float dth(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`);b=le(b,"#include <map_fragment>","if (vFade < dth(gl_FragCoord.xy)) discard; diffuseColor.rgb *= mix(vec3(0.92, 1.0, 0.9), vec3(1.15, 1.08, 0.92), vHue) * 1.05;"),b=le(b,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),b=le(b,"#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * mix(0.12, 0.52, texture2D(uMask, vP / ${2560 .toFixed(1)} + 0.5).r);`),v.fragmentShader=le(b,"#include <lights_fragment_end>",`{ float bk = texture2D(uMask, vP / ${2560 .toFixed(1)} + 0.5).r; reflectedLight.directDiffuse *= bk; reflectedLight.directSpecular *= bk; }`)});let d=new Nn(1,1);return d.translate(0,.5,0),{group:c,head:a,kinfo:p,im:g,card:d,near:f,cap:h,nr:m}}async function mp(r,e,t,n){let i=[[],[],[],[],[]];for(let L of r.items)i[L[4]].push(L);let{group:s,head:a,kinfo:o,im:c,card:l,near:u,cap:f}=await Uu(e,t,n),h=new k;o.forEach((L,I)=>L.list=i[I]);let p=i.slice(0,4).flat(),m=260,x=new Map;for(let L of p){let I=Math.floor(L[0]/m)+","+Math.floor(L[1]/m);(x.get(I)||x.set(I,[]).get(I)).push(L)}for(let L of x.values()){let I=new ki;I.index=l.index,I.attributes.position=l.attributes.position,I.attributes.uv=l.attributes.uv,I.attributes.normal=l.attributes.normal;let O=new Float32Array(L.length*4),V=new Float32Array(L.length*2),W=new Dn;L.forEach((N,Y)=>{let te=r.terrain(N[0],N[1])-.15,me=N[2]/a[N[4]].H;N[5]=te,N[6]=me,O.set([N[0],te,N[1],me],Y*4),V.set([N[3],N[4]],Y*2),W.expandByPoint(new k(N[0],te,N[1])),W.expandByPoint(new k(N[0],te+me,N[1]))}),I.setAttribute("iA",new sn(O,4)),I.setAttribute("iB",new sn(V,2)),I.instanceCount=L.length,I.boundingSphere=W.getBoundingSphere(new Kt),I.boundingSphere.radius+=12;let ee=new $e(I,c);ee.receiveShadow=!1,s.add(ee)}let g=new Na(1,4),d=sp(3),v=g.attributes.position;for(let L=0;L<v.count;L++){h.fromBufferAttribute(v,L);let I=Math.max(Math.abs(h.x)*.9,Math.abs(h.y),Math.abs(h.z)*1.05,Math.abs(h.x+h.y*.7)*.72,Math.abs(h.z-h.y*.6)*.78);h.multiplyScalar(.82/I*(1+.16*d(h.x*2+5,h.y*2+h.z*1.3)+.06*d(h.x*6,h.z*6+h.y*4))),h.y*=.72,v.setXYZ(L,h.x,h.y,h.z)}g.computeVertexNormals();let b=hn(new ht({roughness:.88}),"rock",L=>{Object.assign(L.uniforms,{tR:{value:t.rock_d},tRn:{value:t.rock_n},uMask:Yt.mask}),L.vertexShader=le(le(L.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN;"),"#include <begin_vertex>","vW = (instanceMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(instanceMatrix) * normal);");let I=le(L.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; uniform sampler2D tR, tRn; ${ji} ${ta}`);I=le(I,"#include <map_fragment>","vec3 an = pow(abs(vN), vec3(4.0)); an /= an.x + an.y + an.z; vec3 q = vW * 0.3; vec3 rk = texture2D(tR, q.zy).rgb * an.x + texture2D(tR, q.xz).rgb * an.y + texture2D(tR, q.xy).rgb * an.z; rk = mix(rk, vec3(dot(rk, vec3(0.33))), 0.6) * 1.35; diffuseColor.rgb = mix(rk, meadow(vW.xz) * 0.8, smoothstep(0.55, 0.9, vN.y + vn(vW.xz * 2.0) * 0.4 - 0.2) * 0.55);"),I=le(I,"#include <normal_fragment_maps>","vec2 rn = texture2D(tRn, an.x > an.z ? q.zy : q.xy).rg * 2.0 - 1.0; normal = normalize((viewMatrix * vec4(normalize(vN + vec3(rn.x, rn.y, rn.x - rn.y) * 0.45), 0.0)).xyz);"),L.fragmentShader=xl(I,"vW.xz")}),y=new Jn(g,b,i[4].length),M=new qe,w=new It,S=new Kn,_=new k;i[4].forEach((L,I)=>{L[5]=r.terrain(L[0],L[1]),y.setMatrixAt(I,M.compose(h.set(L[0],L[5]+L[2]*.12,L[1]),w.setFromEuler(S.set(L[3]*.1,L[3],L[3]*.07)),_.set(L[2],L[2]*(.7+L[3]%1*.4),L[2]*(.8+L[3]*3%1*.3))))}),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),s.add(y);let E=new Map,A=20;for(let L of r.items){if(L[4]===3)continue;let I=L[4]===4?L[2]*.85:L[2]*.022+.1,O=(Math.floor(L[0]/A)+500)*1e3+Math.floor(L[1]/A)+500;(E.get(O)||E.set(O,[]).get(O)).push({x:L[0],z:L[1],r:I,y:L[5],top:L[5]+(L[4]===4?L[2]*.75:L[2]),kind:L[4]})}let C=1e9,F=1e9;return s.userData.update=(L,I)=>{if(!(Math.hypot(L.x-C,L.z-F)<5)){C=L.x,F=L.z;for(let{B:O,L:V,list:W}of o){let ee=[];for(let Y of W){let te=(Y[0]-L.x)**2+(Y[1]-L.z)**2;te<u*u&&ee.push([te,Y])}ee.sort((Y,te)=>Y[0]-te[0]);let N=Math.min(f,ee.length);for(let Y=0;Y<N;Y++){let te=ee[Y][1];M.compose(h.set(te[0],te[5],te[1]),w.setFromAxisAngle(St.DEFAULT_UP,te[3]),_.setScalar(te[6])),O.setMatrixAt(Y,M),V.setMatrixAt(Y,M)}O.count=V.count=N,O.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=!0}}},s.userData.solids=(L,I,O)=>{O.length=0;let V=Math.floor(L/A)+500,W=Math.floor(I/A)+500;for(let ee=-1;ee<=1;ee++)for(let N=-1;N<=1;N++){let Y=E.get((V+ee)*1e3+W+N);Y&&O.push(...Y)}return O},s}var na=4.6+1.15;function gp(r){let e=new wt,t=new ht({color:10133668,metalness:.85,roughness:.42,side:cn}),n=[],i=[[.08,.78],[0,.74],[.07,.67],[.07,.63],[0,.57],[.07,.5],[.07,.46],[0,.42]];for(let[l,u,f]of r.rails)for(let h=l;h<u;h+=60){let p=Math.min(u,h+60),m=[],x=[],g=i.length;for(let b=h;b<=p;b++){let y=b-l<2||u-b<2,M=r.at(b*r.ds,f*na);if(i.forEach(([w,S])=>{m.push(M.x-M.uz*f*-w,M.y-.05+(y?S-.42:S),M.z+M.ux*f*-w)}),b<p)for(let w=0;w<g-1;w++){let S=(b-h)*g+w;x.push(S,S+g,S+1,S+1,S+g,S+g+1)}if(b%2===0){let w=r.at(b*r.ds,f*(na+.14));n.push([w.x,r.height(w.x,w.z),w.z,Math.atan2(M.ux,M.uz)])}}let d=new rt;d.setAttribute("position",new vt(m,3)),d.setIndex(x),d.computeVertexNormals();let v=new $e(d,t);v.castShadow=v.receiveShadow=!0,e.add(v)}let s=new Vn(.12,1,.1);s.translate(0,.3,0);let a=new Jn(s,new ht({color:7035464,roughness:.9}),n.length),o=new qe;n.forEach(([l,u,f,h],p)=>{o.makeRotationY(h),o.setPosition(l,u,f),a.setMatrixAt(p,o)}),a.castShadow=!0,a.computeBoundingSphere(),e.add(a);let c=[new Uint8Array(r.S),new Uint8Array(r.S)];for(let[l,u,f]of r.rails)for(let h=l;h<u;h++)c[f>0?1:0][h%r.S]=1;return r.railAt=(l,u)=>c[u>0?1:0][l]===1,e}var gl=class{constructor(e){this.g=e,this.group=new wt,this.fly=[],this.cells=new Map,this.kinds=[];let t=(v,b,y,M,w,S,_)=>{let E=new Vn(v,b,y);E.translate(M,w,S);let A=new Fe(_),C=new Float32Array(E.attributes.position.count*3);for(let F=0;F<C.length;F+=3)C[F]=A.r,C[F+1]=A.g,C[F+2]=A.b;return E.setAttribute("color",new Ce(C,3)),E},n=v=>{let b=[],y=[],M=[],w=[];for(let _ of v){let E=b.length/3;b.push(..._.attributes.position.array),y.push(..._.attributes.normal.array),M.push(..._.attributes.color.array),w.push(...[..._.index.array].map(A=>A+E))}let S=new rt;return S.setAttribute("position",new vt(b,3)),S.setAttribute("normal",new vt(y,3)),S.setAttribute("color",new vt(M,3)),S.setIndex(w),S},i=7297603,s=8218704,a=n([t(.12,1.25,.12,-1.45,.55,0,i),t(2.95,.13,.045,0,1.02,.08,s),t(2.95,.13,.045,0,.62,.08,i),t(2.95,.12,.045,0,.26,.08,s)]),o=14721040,c=1315855,l=n([t(.07,1.5,.07,0,.7,0,7829367),t(.86,.86,.03,0,1.35,.045,o),...[-.22,.1].flatMap(v=>[0,1,2,3,4].flatMap(b=>[t(.13,.07,.02,v+b*.05,1.35+b*.07,.065,c),t(.13,.07,.02,v+b*.05,1.35-b*.07,.065,c)]))]),u=new kr(.62,.62,1.2,18);u.rotateZ(Math.PI/2),u.translate(0,.6,0);let f=new Float32Array(u.attributes.position.count*3);for(let v=0;v<f.length;v+=3){let b=.8+.35*Math.abs(Math.sin(v*12.9));f[v]=.52*b,f[v+1]=.37*b,f[v+2]=.13*b}u.setAttribute("color",new Ce(f,3));let h=[],p=[],m=[],x=40,g=(v,b)=>{for(let y=-3;y<=3;y++)if(e.railAt((Math.round(v/e.ds)+y+e.S)%e.S,b))return!1;return!0};for(let v=60;v<e.len-60;){let b=Math.sin(v*.37)>0?1:-1,y=14+Math.floor(Math.abs(Math.sin(v*1.7))*26);for(let M=0;M<y;M++){let w=e.at(v+M*2.95,b*(4.6+5.2));if(g(v+M*2.95,b)){let S=e.at(v+M*2.95+1.4,b*(4.6+5.2)),_=e.at(v+M*2.95-1.4,b*(4.6+5.2));h.push({x:w.x,z:w.z,a:Math.atan2(-(S.z-_.z),S.x-_.x),r:1.35,m:18})}}v+=y*2.95+110+120*Math.abs(Math.cos(v))}for(let v=0;v<e.S;v+=6){let b=e.K[v];if(Math.abs(b)<.0085)continue;let y=-Math.sign(b),M=e.at(v*e.ds,y*(4.6+2.1));p.push({x:M.x,z:M.z,a:Math.atan2(-M.ux,-M.uz)+y*.25,r:.45,m:9,flip:y>0})}for(let[v,b,y]of e.kick)for(let M=0;M<7;M++)m.push({x:v+Math.cos(y)*(16+M%3*1.4)-Math.sin(y)*(M*1.5-4.5),z:b+Math.sin(y)*(16+M%3*1.4)+Math.cos(y)*(M*1.5-4.5),a:-y+Math.PI/2+M*.13,r:.8,m:60});let d=new ht({vertexColors:!0,roughness:.86});for(let[v,b]of[[a,h],[l,p],[u,m]]){let y=new Jn(v,d,b.length);y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,b.forEach((M,w)=>{Object.assign(M,{im:y,i:w,y:e.height(M.x,M.z),up:!0}),this.place(M);let S=this.key(M.x,M.z);(this.cells.get(S)||this.cells.set(S,[]).get(S)).push(M)}),this.group.add(y),this.kinds.push(b)}}key(e,t){return(Math.floor(e/16)+500)*1e3+Math.floor(t/16)+500}place(e){let t=this._m||(this._m=new qe),n=this._q||(this._q=new It),i=this._s||(this._s=new k(1,1,1)),s=this._p||(this._p=new k);e.q?n.copy(e.q):n.setFromAxisAngle(St.DEFAULT_UP,e.a),i.set(e.flip?-1:1,1,1),i.x=1,e.flip&&!e.q&&n.multiply(this._f||(this._f=new It().setFromAxisAngle(new k(0,0,1),0))),e.im.setMatrixAt(e.i,t.compose(s.set(e.x,e.y,e.z),n,i)),e.im.instanceMatrix.needsUpdate=!0}near(e,t,n){n.length=0;let i=Math.floor(e/16)+500,s=Math.floor(t/16)+500;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.cells.get((i+a)*1e3+s+o);if(c)for(let l of c)l.up&&n.push(l)}return n}knock(e,t,n,i){e.up=!1,e.q=new It().setFromAxisAngle(St.DEFAULT_UP,e.a),e.v=[t,n,i],e.w=new k((Math.random()-.5)*9,(Math.random()-.5)*7,(Math.random()-.5)*9),e.t=0,e.home=[e.x,e.y,e.z],this.fly.push(e)}update(e,t){let n=this._d||(this._d=new It);this.fly=this.fly.filter(i=>{if(i.t+=e,!i.rest){i.v[1]-=9.8*e,i.x+=i.v[0]*e,i.y+=i.v[1]*e,i.z+=i.v[2]*e;let s=this.g.height(i.x,i.z)+.06;i.y<s&&(i.y=s,i.v[1]=Math.abs(i.v[1])*.28,i.v[0]*=.62,i.v[2]*=.62,i.w.multiplyScalar(.55),Math.hypot(...i.v)<.7&&(i.rest=!0));let a=i.w.length();a>.01&&i.q.premultiply(n.setFromAxisAngle(i.w.clone().divideScalar(a),a*e)),this.place(i)}return i.t>40&&Math.hypot(i.home[0]-t.x,i.home[2]-t.z)>180?([i.x,i.y,i.z]=i.home,i.q=null,i.rest=!1,i.up=!0,this.place(i),!1):!0})}};var Ft=k,rn=(r,e,t)=>r<e?e:r>t?t:r,Ei={mass:1380,Ix:2e3,Iy:2350,Iz:640,k:62e3,c:5200,travel:.16,arb:16e3,mu:[1.42,1.02,.82],rearGrip:.985,power:372e3,torque:640,redline:7600,gears:[3.35,2.25,1.66,1.3,1.06,.88,.74],final:3.7,rearDrive:.68,brake:17500,drag:.4,down:1.15,lock:.6,assist:.55},vl=class{constructor(e,t,n){this.g=e,this.r=n,this.w=t.map((i,s)=>({p:new Ft(i.x,0,i.z),x:0,on:!1,load:0,slip:0,spin:0,ang:0,kind:0,front:s<2,at:new Ft,n:new Ft(0,1,0),lat:0})),this.pos=new Ft,this.q=new It,this.v=new Ft,this.om=new Ft,this.steer=0,this.gear=1,this.rpm=1e3,this.shiftT=0,this.air=0,this.cg=.46,this.hits=[],this.surf={},this.t=0}place(e,t=0){let n=this.g.at(e,t);this.pos.set(n.x,n.y+this.cg+.06,n.z),this.q.setFromAxisAngle(St.DEFAULT_UP,Math.atan2(n.ux,n.uz)),this.v.set(0,0,0),this.om.set(0,0,0),this.steer=0,this.gear=1}put(e,t,n,i){this.pos.set(e,t+this.cg+.06,n),this.q.setFromAxisAngle(St.DEFAULT_UP,i),this.v.set(0,0,0),this.om.set(0,0,0),this.steer=0,this.gear=1,this.air=0,this.landed=0;for(let s of this.w)s.x=0,s.spin=0}get speed(){return this.v.length()}step(e,t,n,i){let s=Math.max(1,Math.ceil(e/.0033333333333333335)),a=e/s;this.hits.length=0;for(let o=0;o<s;o++)this.sub(a,t);this.collide(n,i,e),this.t+=e}sub(e,t){let n=Ei,i=this._s||(this._s={f:new Ft,l:new Ft,u:new Ft,F:new Ft,M:new Ft,a:new Ft,b:new Ft,c:new Ft,d:new Ft,e:new Ft,qi:new It,dq:new It}),s=i.f.set(0,0,1).applyQuaternion(this.q),a=i.l.set(1,0,0).applyQuaternion(this.q),o=i.u.set(0,1,0).applyQuaternion(this.q),c=i.F.set(0,-9.81*n.mass,0),l=i.M.set(0,0,0),u=this.v.dot(s),f=this.v.dot(a),h=Math.abs(u),p=Math.hypot(u,f),m=n.lock/(1+Math.pow(h/15,1.35))+.032,x=p>5?Math.atan2(f,Math.abs(u)):0,g=rn(t.steer*m+rn(x,-.6,.6)*n.assist*(u>0?1:0),-n.lock,n.lock);this.steer+=rn(g-this.steer,-e*3.4,e*3.4);let d=(this.w[2].spin+this.w[3].spin)/2,v=Math.max(Math.abs(d),h)/this.r,b=t.brake>.1&&u<1.2&&t.throttle<.1;b?this.gear=-1:this.gear===-1&&(t.throttle>.05||u>1)&&(this.gear=1);let y=(this.gear<0?3.4:n.gears[this.gear-1])*n.final,M=v*y*9.549,w=this.gear===1&&t.throttle>0?2600+2200*t.throttle:950;this.rpm+=(rn(Math.max(M,w*(h<14?1:0),950),900,n.redline+150)-this.rpm)*Math.min(1,e*16),this.shiftT=Math.max(0,this.shiftT-e);let S=this.w[2].on||this.w[3].on;this.gear>0&&this.shiftT<=0&&(this.rpm>n.redline*(.8+.18*t.throttle)&&this.gear<n.gears.length&&S&&h>6*this.gear?(this.gear++,this.shiftT=.13,this.shifted=1):this.gear>1&&h/this.r*n.gears[this.gear-2]*n.final*9.549<n.redline*(.5+.22*t.throttle)&&(this.gear--,this.shiftT=.09,this.shifted=-1));let _=this.rpm/n.redline,E=rn(.62+1.25*_-1.02*_*_*_,0,1.02)*(_>1?0:1),A=Math.min(n.torque*E,n.power/Math.max(60,this.rpm/9.549)),C=this.gear<0?-t.brake*4200:this.shiftT>0?0:t.throttle*A*y*.9/this.r*(1+.35*(this.boost||0));t.throttle<.05&&this.gear>0&&h>3&&(C-=900+90*y);let F=b?0:t.brake,L=0;for(let ee=0;ee<4;ee++){let N=this.w[ee],Y=i.a.copy(N.p).applyQuaternion(this.q);N.arm=N.arm||new Ft,N.arm.copy(Y);let te=this.pos.x+Y.x,me=this.pos.z+Y.z,ve=this.pos.y+Y.y;this.g.yref=ve;let Qe=this.g.height(te,me,this.surf);N.kind=this.surf.kind;let Ye=this.cg-this.r+n.mass*9.81/4/n.k,Je=(ve-Qe)/Math.max(.35,o.y)-this.r,Z=Ye-Je;N.was=N.on,N.on=Z>0&&o.y>.2;let ie=rn(Z,0,n.travel*1.6),ye=(ie-(N.x||0))/e;if(N.x=ie,!N.on){N.load=0;continue}L++,this.g.normal(te,me,N.n);let Ne=n.k*ie+rn(n.c*ye,-9e3,26e3)+(ie>n.travel?(ie-n.travel)*26e4:0);N.load=Math.max(0,Ne),!N.was&&this.air>.25&&(this.landed=Math.max(this.landed||0,-ye===0?0:Math.abs(this.v.dot(N.n))))}for(let[ee,N]of[[0,1],[2,3]]){let Y=(this.w[ee].x-this.w[N].x)*n.arb;this.w[ee].on&&(this.w[ee].load=Math.max(0,this.w[ee].load+Y)),this.w[N].on&&(this.w[N].load=Math.max(0,this.w[N].load-Y))}this.air=L?L>1?0:this.air:this.air+e,L&&(this.lastAir=this.air);for(let ee=0;ee<4;ee++){let N=this.w[ee],Y=N.front?this.steer:0;if(!N.on){N.slip*=1-e*6;let et=!N.front&&t.throttle>0?60:h;N.spin+=(et*(t.hand&&!N.front?0:1)-N.spin)*e*2,N.ang+=N.spin/this.r*e;continue}let te=N.n,me=i.b.copy(s).multiplyScalar(Math.cos(Y)).addScaledVector(a,Math.sin(Y));me.addScaledVector(te,-me.dot(te)).normalize();let ve=i.c.crossVectors(te,me),Qe=i.d.copy(N.arm).addScaledVector(o,-this.cg+0);N.at.copy(this.pos).add(Qe);let Ye=i.e.crossVectors(this.om,Qe).add(this.v),Je=Ye.dot(me),Z=Ye.dot(ve),ie=n.mu[N.kind]*(this.flat?.6:1)*(N.front?1:n.rearGrip)*(1-rn((N.load-4200)/6e4,0,.16)),ye=N.load,Ne=ie*ye,ge=n.mass/4,xe=(N.front?1-n.rearDrive:n.rearDrive)*C/2;F>0&&(xe-=Math.sign(Je)*Math.min(F*n.brake*(N.front?.62:.38)/2,Math.abs(Je)*ge/e*.5)),xe-=rn(Je*14,-90,90)+(N.kind===2?rn(Je*22,-330,330):0);let Ut=0;t.hand&&!N.front&&(xe=-Math.sign(Je)*Math.min(Ne*.75,Math.abs(Je)*ge/e*.5),Ut=1);let U=Math.atan2(Z,Math.abs(Je)+.8),Oe=N.kind===0?11.5:7.5,dt=-Ne*Math.sin(1.42*Math.atan(Oe*U)),nt=Math.abs(Z)*ge/e*.42;dt=rn(dt,-nt,nt),Ut&&(dt*=.42);let Lt=Math.abs(xe)/Math.max(1,Ne),Vt=0;if(Lt>.92){Vt=rn((Lt-.92)*1.4,0,1);let et=t.hand?1:.94;xe=Math.sign(xe)*Ne*et}let kt=Math.sqrt(Math.max(.1,1-Math.pow(Math.min(1,Math.abs(xe)/Math.max(1,Ne)),2)));dt=rn(dt,-Ne*kt,Ne*kt),N.slip=rn(Math.max(Vt*(h<25||Ut?1:.5),Ut*(h>2?1:0),xp((Math.abs(U)-.13)/.22)*xp(p/7),F>.85&&Lt>.9?.5:0),0,1),N.lat=U;let at=Ut?0:C>0?Je+Vt*16:Je;N.spin+=(at-N.spin)*Math.min(1,e*26),N.ang+=N.spin/this.r*e;let Rt=i.a.copy(te).multiplyScalar(ye).addScaledVector(me,xe).addScaledVector(ve,dt);c.add(Rt);let B=Qe.clone();B.y*=(Math.hypot(xe,dt)>0,1),l.add(B.cross(Rt))}if(c.addScaledVector(this.v,-n.drag*p*(1-.35*(this.boost||0))),this.boost&&L&&c.addScaledVector(s,this.boost*n.mass*4.6),this.flat&&L&&c.addScaledVector(this.v,-n.mass*.1),L&&c.addScaledVector(o,-n.down*p*p),L>1){let ee=this.om.dot(o);l.addScaledVector(o,-ee*900-(p>8?ee*1500*n.assist:0))}else{l.addScaledVector(a,(t.throttle-t.brake)*-420),l.addScaledVector(this.om,-700);let ee=i.c.set(o.z,0,-o.x);l.addScaledVector(i.c.crossVectors(o,St.DEFAULT_UP),1500)}for(let[ee,N,Y]of[[.95,-.2,2.1],[-.95,-.2,2.1],[.95,-.2,-2.1],[-.95,-.2,-2.1],[.62,.74,.3],[-.62,.74,.3],[.62,.7,-.9],[-.62,.7,-.9]]){let te=i.a.set(ee,N,Y).applyQuaternion(this.q),me=this.pos.y+te.y,ve=(this.g.yref=this.pos.y,this.g.height(this.pos.x+te.x,this.pos.z+te.z)),Qe=ve-me;if(Qe>0){let Ye=i.b.crossVectors(this.om,te).add(this.v),Je=Ye.y,Z=rn(Qe*13e4-Je*9e3,0,9e4),ie=i.c.set(Ye.x,0,Ye.z),ye=ie.length(),Ne=ye>.1?Math.min(Z*.5,ye*2600)/ye:0,ge=i.d.set(-ie.x*Ne,Z,-ie.z*Ne);c.add(ge),l.add(te.clone().cross(ge)),(Je<-3.2||ye>6&&Qe>.02)&&(this.scrape={at:te.clone().add(this.pos),hard:-Je,kind:this.surf.kind})}}this.v.addScaledVector(c,e/n.mass);let I=i.qi.copy(this.q).invert(),O=l.applyQuaternion(I),V=i.a.copy(this.om).applyQuaternion(I);V.x+=e*(O.x-(n.Iz-n.Iy)*V.y*V.z)/n.Ix,V.y+=e*(O.y-(n.Ix-n.Iz)*V.z*V.x)/n.Iy,V.z+=e*(O.z-(n.Iy-n.Ix)*V.x*V.y)/n.Iz,V.clampLength(0,9),this.om.copy(V).applyQuaternion(this.q),this.pos.addScaledVector(this.v,e);let W=this.om.length();W>1e-5&&this.q.premultiply(i.dq.setFromAxisAngle(i.b.copy(this.om).divideScalar(W),W*e)).normalize(),L>2&&t.throttle<.02&&t.brake<.02&&p<.25&&this.v.multiplyScalar(1-e*6)}bump(e,t,n,i,s,a,o,c,l=1e9,u=0,f=0){let h=e-this.pos.x,p=t-this.pos.z,m=this.om.y,x=this.v.x+m*p-u,g=this.v.z-m*h-f,d=x*n+g*i;if(this.pos.x+=n*o,this.pos.z+=i*o,d>=0)return 0;let v=Ei.mass,b=Ei.Iy*1.15,y=p*n-h*i,M=1/v+1/l+y*y/b,w=-(1+s)*d/M,S=-i,_=n,E=x*S+g*_,A=p*S-h*_,C=rn(-E/(1/v+1/l+A*A/b),-a*w,a*w),F=n*w+S*C,L=i*w+_*C;this.v.x+=F/v,this.v.z+=L/v,this.om.y+=(p*F-h*L)/b;let I=-d;if(l>5e3&&I>3){this.v.y+=Math.min(1.1,I*.04);let O=new Ft(h,0,p).normalize();this.om.addScaledVector(new Ft(O.z,0,-O.x),Math.min(.6,I*.028))}return this.hits.push({x:e,z:t,nx:n,nz:i,imp:I,kind:c,slide:Math.abs(E)}),w}collide(e,t,n){let i=Math.atan2(2*(this.q.x*this.q.z+this.q.w*this.q.y),1-2*(this.q.x*this.q.x+this.q.y*this.q.y)),s=Math.sin(i),a=Math.cos(i),o=.98,c=2.28,l=(f,h,p)=>{let m=f-this.pos.x,x=h-this.pos.z,g=m*a-x*s,d=m*s+x*a,v=rn(g,-o,o),b=rn(d,-c,c),y=g-v,M=d-b,w=Math.hypot(y,M);return w>=p?null:(w<1e-4?(o-Math.abs(g)<c-Math.abs(d)?(y=Math.sign(g)||1,M=0):(y=0,M=Math.sign(d)||1),w=0):(y/=w,M/=w),{x:this.pos.x+v*a+b*s,z:this.pos.z-v*s+b*a,nx:-(y*a+M*s),nz:-(-y*s+M*a),pen:p-w})};this.touch=l;for(let f of e){if(this.pos.y-.5>f.top||Math.abs(f.x-this.pos.x)>7||Math.abs(f.z-this.pos.z)>7)continue;let h=l(f.x,f.z,f.r);h&&this.bump(h.x,h.z,h.nx,h.nz,.16,.45,h.pen,f.kind===4?"rock":"tree")}for(let f of t){let h=l(f.x,f.z,f.r*.62);if(h&&this.pos.y-.5<f.y+1.2){let p=this.speed;if(p<1.5)continue;let m=Math.min(.12,f.m/Ei.mass*.9);this.hits.push({x:h.x,z:h.z,nx:h.nx,nz:h.nz,imp:Math.min(4,p*.12),kind:"prop",o:f}),f.hit=[this.v.x*(.75+Math.random()*.5)-h.nx*1.5,1.6+p*(.09+Math.random()*.1),this.v.z*(.75+Math.random()*.5)-h.nz*1.5],this.v.multiplyScalar(1-m)}}if(this.g.walls){this.yaw=i,this.g.yref=this.pos.y,this.g.walls(this,l);return}let u=this.g;for(let f of[c,0,-c])for(let h of[-1,1]){let p=this.pos.x+h*o*a+f*s,m=this.pos.z-h*o*s+f*a,x=u.road(p,m,this._rr||(this._rr={}));if(!x)continue;let g=Math.sign(x.d);if(Math.abs(x.d)>na&&Math.abs(x.d)<na+2.2&&u.railAt(x.i,g)&&this.pos.y-x.y<1.35){let d=x.uz*g,v=-x.ux*g;this.bump(p,m,d,v,.12,.16,(Math.abs(x.d)-na)*.8,"rail")}}}},xp=r=>(r=rn(r,0,1),r*r*(3-2*r)),sr={ember:["#c8390a","#0c0c0e"],cobalt:["#0a3fb8","#0b0c10"],lime:["#6fae12","#0c0d0b"],pearl:["#c9ccd2","#121316"],violet:["#4a1590","#0d0b10"]},vp={hood:/^BodyHood/,doorR:/^(BodyDoorR|InteriorDoorR)/,doorL:/^(BodyDoorL|InteriorDoorL)/,w0:/^WheelFrontL/,w1:/^WheelFrontR/,w2:/^WheelRearL/,w3:/^WheelRearR/},ro=class{constructor(e,{paint:t="ember",player:n=!0}={}){this.player=n,this.root=new wt,this.mats=this.materials(t);let i={};e.scene.updateMatrixWorld(!0);let s=new Ft,a=new st;e.scene.traverse(p=>{if(!p.isMesh)return;let m=p.name,x=p,g=[];for(;x;)g.push(x.name),x=x.parent;let d="body";for(let E in vp)g.some(A=>vp[E].test(A||""))&&(d=E);let v=this.classify(p.material.name||"",m,d),b=(i[d]||={})[v]||={P:[],N:[],U:[],I:[]},y=p.geometry.attributes.position,M=p.geometry.attributes.normal,w=p.geometry.attributes.uv,S=b.P.length/3;a.getNormalMatrix(p.matrixWorld);for(let E=0;E<y.count;E++)s.fromBufferAttribute(y,E).applyMatrix4(p.matrixWorld),b.P.push(s.x,s.y,s.z),s.fromBufferAttribute(M,E).applyMatrix3(a).normalize(),b.N.push(s.x,s.y,s.z),b.U.push(w?w.getX(E):0,w?w.getY(E):0);let _=p.geometry.index;for(let E=0;E<_.count;E++)b.I.push(_.getX(E)+S)});let o=new Dn;for(let p in i.body){let m=i.body[p].P;for(let x=0;x<m.length;x+=3)o.expandByPoint(s.set(m[x],m[x+1],m[x+2]))}this.box=o;let c=p=>{let m=new Dn;for(let x in i[p]){let g=i[p][x].P;for(let d=0;d<g.length;d+=3)m.expandByPoint(s.set(g[d],g[d+1],g[d+2]))}return m};this.wheelC=[0,1,2,3].map(p=>c("w"+p).getCenter(new Ft)),this.radius=(()=>{let p=c("w2");return(p.max.y-p.min.y)/2})();let l=c("hood"),u=c("doorL"),f=c("doorR"),h={hood:new Ft(0,l.max.y-.02,l.min.z),doorL:new Ft(u.getCenter(new Ft).x>0?u.max.x-.12:u.min.x+.12,.6,u.max.z-.05),doorR:new Ft(f.getCenter(new Ft).x>0?f.max.x-.12:f.min.x+.12,.6,f.max.z-.05)};this.wheelC.forEach((p,m)=>h["w"+m]=p),this.parts={},this.soft=[];for(let p in i){let m=new wt,x=h[p]||new Ft;m.position.copy(x),this.root.add(m),this.parts[p]=m;for(let g in i[p]){let d=i[p][g],v=new rt,b=new Float32Array(d.P),y=new Float32Array(b);for(let w=0;w<b.length;w+=3)b[w]-=x.x,b[w+1]-=x.y,b[w+2]-=x.z;v.setAttribute("position",new Ce(b,3)),v.setAttribute("normal",new Ce(new Float32Array(d.N),3)),v.setAttribute("uv",new Ce(new Float32Array(d.U),2)),v.setIndex(d.I),/paint|glass/.test(g)&&v.setAttribute("aWear",new Ce(new Float32Array(b.length/3),1));let M=new $e(v,this.mats[g]);M.castShadow=g!=="glass",M.receiveShadow=g!=="glass",g==="glass"&&(M.renderOrder=3),m.add(M),/^w\d/.test(p)||this.soft.push({geo:v,rest:y,nrm:new Float32Array(d.N),p:x,wear:v.attributes.aWear})}}this.dents=[],this.loose={hood:0,doorL:0,doorR:0},this.ang={hood:0,doorL:0,doorR:0},this.av={hood:0,doorL:0,doorR:0},this.damage=0,this.spinner=this.wheelC.map((p,m)=>{let x=new wt,g=this.parts["w"+m],d=[...g.children];g.add(x);for(let v of d)v.material!==this.mats.caliper&&x.add(v);return x})}classify(e,t,n){return/^w\d/.test(n)?/Tire/.test(e)?"tire":/Brake$/.test(e)?"caliper":/Disc/.test(e)?"disc":/Rim2/.test(e)?"rim":"rimDark":/Glass/.test(e)?"glass":/Paint 1/.test(e)?"paint1":/Paint 2/.test(e)?"paint2":/Brakelight/.test(e)?"tail":/Headlight/.test(e)?"head":/Signal/.test(e)?"signal":/Interior 3/.test(e)?"leather":/Mirror/.test(e)?"mirror":/Hardware|Mechanical/.test(e)?"metal":/Dashboard/.test(e)?"dash":"trim"}materials(e){let t=o=>new ht(o),n=o=>new Un(o),[i,s]=sr[e],a={paint1:n({color:i,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25}),paint2:n({color:s,metalness:.4,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15}),glass:n({color:658704,metalness:0,roughness:.02,transparent:!0,opacity:.62,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:0,depthWrite:!1,...this.player?{blending:Wr,blendSrcAlpha:As,blendDstAlpha:As}:{}}),tail:t({color:2228738,emissive:16716296,emissiveIntensity:1.4,roughness:.3}),head:t({color:3355443,emissive:16774368,emissiveIntensity:2.6,roughness:.2}),signal:t({color:3806208,emissive:16742928,emissiveIntensity:.35,roughness:.3}),trim:t({color:723724,roughness:.55,metalness:.1}),metal:t({color:5593180,metalness:.85,roughness:.4}),leather:t({color:5904912,roughness:.55}),mirror:t({color:16777215,metalness:1,roughness:.03}),dash:t({color:328965,emissive:8960255,emissiveIntensity:.2,roughness:.5}),tire:t({color:921103,roughness:.88}),rim:t({color:12106946,metalness:1,roughness:.22,envMapIntensity:1.2}),rimDark:t({color:789517,metalness:.6,roughness:.35}),disc:t({color:7829884,metalness:1,roughness:.38}),caliper:t({color:i,roughness:.35,metalness:.2})};for(let o of["paint1","paint2"])hn(a[o],"paint",c=>{c.vertexShader=le(le(c.vertexShader,"#include <common>","attribute float aWear; varying float vWear; varying vec3 vO;"),"#include <begin_vertex>","vWear = aWear; vO = position;");let l=le(c.fragmentShader,"#include <common>","varying float vWear; varying vec3 vO; float wS = 0.0; float wh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float wn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }");l=le(l,"#include <map_fragment>","if (vWear > 0.01) { float st = wn3(vO * vec3(7.0, 60.0, 5.0)) * 0.6 + wn3(vO * vec3(14.0, 130.0, 11.0)) * 0.4, ch = wn3(vO * 26.0); float a = smoothstep(1.0 - vWear * 0.62, 1.1 - vWear * 0.62, st + 0.12), b = smoothstep(0.66, 0.95, vWear * 0.8 + ch * 0.4); wS = clamp(max(a * 0.85, b), 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - 0.3 * vWear), mix(vec3(0.16), vec3(0.40), st), wS); }"),l=le(l,"#include <roughnessmap_fragment>","roughnessFactor = mix(roughnessFactor, 0.55, wS);"),l=le(l,"#include <lights_physical_fragment>","material.clearcoat *= 1.0 - wS;"),c.fragmentShader=l});if(hn(a.glass,"glass",o=>{o.vertexShader=le(le(o.vertexShader,"#include <common>","attribute float aWear; varying float vWear; varying vec3 vO;"),"#include <begin_vertex>","vWear = aWear; vO = position;");let c=le(o.fragmentShader,"#include <common>","varying float vWear; varying vec3 vO; vec2 gh(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }");c=le(c,"#include <map_fragment>","if (vWear > 0.12) { vec2 q = vec2(vO.x + vO.z * 0.35, vO.y * 1.4 + vO.z * 0.8) * 9.0; vec2 n = floor(q), r = fract(q); float a = 9.0, b = 9.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j); float d = length(g + gh(n + g) - r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } float e = 1.0 - smoothstep(0.0, 0.05, b - a); float k = e * smoothstep(0.12, 0.45, vWear); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.82), k); diffuseColor.a = max(diffuseColor.a, k * 0.95); }"),o.fragmentShader=c}),this.player)for(let o in a)o!=="glass"&&hn(a[o],"mask",c=>{c.fragmentShader=c.fragmentShader.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")});return a}setPaint(e){this.mats.paint1.color.set(sr[e][0]),this.mats.paint2.color.set(sr[e][1]),this.mats.caliper.color.set(sr[e][0])}repair(){this.dents.length=0,this.damage=0;for(let e in this.loose)this.loose[e]=this.ang[e]=this.av[e]=0;for(let e of this.soft){let t=e.geo.attributes.position,n=e.geo.attributes.normal;for(let i=0;i<t.count;i++)t.setXYZ(i,e.rest[i*3]-e.p.x,e.rest[i*3+1]-e.p.y,e.rest[i*3+2]-e.p.z);n.array.set(e.nrm),e.wear?.array.fill(0),t.needsUpdate=n.needsUpdate=!0,e.wear&&(e.wear.needsUpdate=!0)}}field(e,t,n,i){let s=0,a=0,o=0,c=0;for(let f of this.dents){let h=(e-f.x)/f.rx,p=(t-f.y)/f.ry,m=(n-f.z)/f.rz,x=h*h+p*p+m*m;if(x>=1)continue;let g=(1-x)*(1-x),d=Math.abs(((e*f.k1+t*2.7+n*f.k2+f.ph)%1+1)%1-.5)*2,v=Math.abs(((e*f.k2*2.1-t*4.3+n*f.k1*1.8)%1+1)%1-.5)*2,b=f.dep*g*(.62+.38*d+.2*(v-.5));s+=f.nx*b,o+=f.nz*b,a+=f.dep*(t>.62?.42:-.12)*g*(1-g)*2*d,c=Math.max(c,Math.min(1,g*f.wear*(.7+.5*d)))}let l=Math.hypot(s,a,o),u=l>.42?.42/l:1;return i[0]=s*u,i[1]=a*u,i[2]=o*u,c}dent(e,t,n,i,s,a){let o=rn((s-1.2)/15,0,1);if(o<=0)return;let c=Math.random,l=Math.abs(n)>Math.abs(i)*1.2,u=a==="tree";if(this.damage+=o,this.dents.length>10){let b=this.dents.reduce((y,M,w,S)=>M.dep<S[y].dep?w:y,0);if(this.dents[b].dep>o*.4)return;this.dents.splice(b,1)}if(this.dents.push({x:e,z:t,y:a==="rail"?.58:.55+c()*.2,nx:n,nz:i,dep:(.05+.36*o)*(l?.62:1),rx:u&&!l?.55:l?.6:1,ry:u?.9:.55,rz:l?a==="rail"?1.7:1.05:1.15,wear:.45+.75*o,k1:2+c()*1.6,k2:1.6+c()*1.3,ph:c()}),!l&&t>0&&o>.28&&(this.loose.hood=Math.max(this.loose.hood,rn(o*1.5,0,1))),l&&o>.3&&Math.abs(t)<1.4){let b=e>0?this.parts.doorL.position.x>0?"doorL":"doorR":this.parts.doorL.position.x>0?"doorR":"doorL";this.loose[b]=Math.max(this.loose[b],o)}if(o>.75)for(let b in this.loose)this.loose[b]=Math.max(this.loose[b],.5);let f=this.dents[this.dents.length-1],h=[0,0,0],p=[0,0,0],m=[0,0,0],x=new Ft,g=new Ft,d=new Ft,v=.03;for(let b of this.soft){let y=!1,M=b.geo.attributes.position,w=b.geo.attributes.normal;for(let S=0;S<M.count;S++){let _=S*3,E=b.rest[_],A=b.rest[_+1],C=b.rest[_+2],F=(E-f.x)/f.rx,L=(A-f.y)/f.ry,I=(C-f.z)/f.rz;if(F*F+L*L+I*I>=1)continue;y=!0;let O=this.field(E,A,C,h);M.setXYZ(S,E+h[0]-b.p.x,A+h[1]-b.p.y,C+h[2]-b.p.z),x.fromArray(b.nrm,_),g.set(Math.abs(x.y)<.9?0:1,Math.abs(x.y)<.9?1:0,0).cross(x).normalize(),d.crossVectors(x,g),this.field(E+g.x*v,A+g.y*v,C+g.z*v,p),this.field(E+d.x*v,A+d.y*v,C+d.z*v,m),g.set(g.x+(p[0]-h[0])/v,g.y+(p[1]-h[1])/v,g.z+(p[2]-h[2])/v),d.set(d.x+(m[0]-h[0])/v,d.y+(m[1]-h[1])/v,d.z+(m[2]-h[2])/v),x.crossVectors(g,d).normalize(),w.setXYZ(S,x.x,x.y,x.z),b.wear?.setX(S,O)}y&&(M.needsUpdate=w.needsUpdate=!0,b.wear&&(b.wear.needsUpdate=!0))}}update(e,t,n,i){this.root.position.copy(t.pos).addScaledVector(new Ft(0,1,0).applyQuaternion(t.q),-t.cg),this.root.quaternion.copy(t.q);let s=t.w;for(let l=0;l<4;l++){let u=s[l],f=this.parts["w"+l];f.position.y=this.wheelC[l].y+(u.on?u.x-.055:-.075),f.rotation.set(0,u.front?t.steer:0,0),this.spinner[l].rotation.x=u.ang}this.mats.tail.emissiveIntensity=n?9:1.4;let a=t.speed;for(let l in this.loose){let u=this.loose[l];if(!u)continue;let f=Math.min(1,a/32),h=t.t*21,p=l==="hood"?.1+u*(.18+.75*f)+Math.sin(h)*.03*f:u*(.16+.5*(1-f))+Math.sin(h*.7)*.04;this.av[l]+=((p+rn(l==="hood"?0:i*.05,-.25,.5)-this.ang[l])*90-this.av[l]*9)*e,this.ang[l]+=this.av[l]*e,this.ang[l]=rn(this.ang[l],0,l==="hood"?1.15:1.1)}this.parts.hood.rotation.x=-this.ang.hood;let o=Math.sign(this.parts.doorL.position.x),c=Math.sign(this.parts.doorR.position.x);this.parts.doorL.rotation.y=-o*this.ang.doorL,this.parts.doorR.rotation.y=-c*this.ang.doorR}};var ia=Math.random,ti=(r,e)=>r+ia()*(e-r),bl=class{constructor(e,t){let n=this.max=t?90:220,i=new Nn(1,1),s=new ki;s.index=i.index,s.setAttribute("position",i.attributes.position),s.setAttribute("uv",i.attributes.uv),this.a=new sn(new Float32Array(n*4),4),this.b=new sn(new Float32Array(n*4),4),this.c=new sn(new Float32Array(n*3),3),s.setAttribute("iA",this.a),s.setAttribute("iB",this.b),s.setAttribute("iC",this.c),s.instanceCount=0,this.p=[],this.cloud=new $e(s,new gn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 iA, iB; attribute vec3 iC; varying vec2 vU; varying vec4 vB; varying vec3 vC; void main() { vU = uv - 0.5; vB = iB; vC = iC; vec4 m = viewMatrix * vec4(iA.xyz, 1.0); m.xy += position.xy * iA.w; gl_Position = projectionMatrix * m; }",fragmentShader:"varying vec2 vU; varying vec4 vB; varying vec3 vC; float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); } void main() { float c = cos(vB.y), s = sin(vB.y); vec2 q = mat2(c, -s, s, c) * vU + vB.z; float k = n(q * 4.0) * 0.55 + n(q * 9.0) * 0.3 + n(q * 19.0) * 0.15; float d = length(vU) * 2.0; float a = smoothstep(1.0, 0.15, d + (k - 0.5) * 0.9) * vB.x; if (a < 0.004) discard; float l = 0.72 + 0.45 * vU.y + 0.35 * (k - 0.5); gl_FragColor = vec4(vC * l, a); }"})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=6,e.add(this.cloud);let a=this.sm=260;this.sp=[];let o=new rt;this.sP=new Ce(new Float32Array(a*6),3),this.sC=new Ce(new Float32Array(a*6),3),o.setAttribute("position",this.sP),o.setAttribute("color",this.sC),o.setDrawRange(0,0),this.sparks=new ss(o,new Ni({vertexColors:!0,blending:Zs,transparent:!0,depthWrite:!1,fog:!1})),this.sparks.frustumCulled=!1,e.add(this.sparks);let c=this.dm=t?70:160;this.bits=[];let l=new za(1,0);this.deb=new Jn(l,new ht({roughness:.6,metalness:.2}),c),this.deb.setColorAt(0,new Fe),this.deb.count=0,this.deb.frustumCulled=!1,this.deb.castShadow=!0,e.add(this.deb);let u=this.K=t?300:620,f=hn(new Yn({color:328965,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:cn}),"mark",h=>{h.vertexShader=le(le(h.vertexShader,"#include <common>","attribute float aA; varying float vA; varying vec2 vM;"),"#include <begin_vertex>","vA = aA; vM = position.xz;"),h.fragmentShader=le(le(h.fragmentShader,"#include <common>","varying float vA; varying vec2 vM;"),"#include <map_fragment>","diffuseColor.a *= clamp(vA, 0.0, 1.0) * 0.72 * (0.85 + 0.15 * sin(vM.x * 31.0) * sin(vM.y * 27.0));")});this.trk=[0,1,2,3].map(()=>{let h=new rt,p=new Float32Array(u*6),m=new Float32Array(u*2),x=[];for(let d=0;d<u;d++){let v=d*2,b=(d+1)%u*2;x.push(v,v+1,b,v+1,b+1,b)}h.setAttribute("position",new Ce(p,3)),h.setAttribute("aA",new Ce(m,1)),h.setIndex(x);let g=new $e(h,f);return g.frustumCulled=!1,g.renderOrder=1,e.add(g),{m:g,P:p,A:m,i:0,last:null}}),this.m4=new qe,this.q=new It,this.e=new Kn,this.v=new k,this.s=new k,this.col=new Fe}puff(e,t,n,i,s,a,o,c,l,u,f){this.p.length<this.max&&this.p.push({x:e,y:t,z:n,vx:i,vy:s,vz:a,size:o,grow:c,life:l,a:u,c:f,t:0,r:ia()*6.28,k:ia()*50})}spark(e,t,n,i,s,a,o=10){for(let c=0;c<o&&this.sp.length<this.sm;c++)this.sp.push({x:e,y:t,z:n,vx:i*ti(.3,1.1)+ti(-4,4),vy:s+ti(.5,5),vz:a*ti(.3,1.1)+ti(-4,4),t:0,life:ti(.3,.9)})}chunk(e,t,n,i,s,a,o,c,l=.06){for(let u=0;u<o&&this.bits.length<this.dm;u++)this.bits.push({x:e,y:t,z:n,vx:i*ti(.3,1)+ti(-4,4),vy:s+ti(1,6),vz:a*ti(.3,1)+ti(-4,4),rx:ia()*6,ry:ia()*6,w:ti(-14,14),s:l*ti(.5,1.8),c:c[ia()*c.length|0],t:0,life:ti(2,5)})}mark(e,t,n,i,s,a,o,c=.13){let l=this.trk[e],u=this.K;if(o<.06){l.last&&(l.A[l.i*2]=l.A[l.i*2+1]=0,l.m.geometry.attributes.aA.needsUpdate=!0,l.last=null);return}if(l.last&&Math.hypot(t-l.last[0],i-l.last[1])<.32)return;let f=!l.last||Math.hypot(t-l.last[0],i-l.last[1])>4;l.i=(l.i+1)%u;let h=l.i*6;l.P[h]=t-s*c,l.P[h+1]=n,l.P[h+2]=i-a*c,l.P[h+3]=t+s*c,l.P[h+4]=n,l.P[h+5]=i+a*c,l.A[l.i*2]=l.A[l.i*2+1]=f?0:o;let p=(l.i+1)%u;for(let x=0;x<6;x++)l.P[p*6+x]=l.P[h+x];l.A[p*2]=l.A[p*2+1]=0;let m=(l.i+2)%u;l.A[m*2]=l.A[m*2+1]=0,l.last=[t,i],l.m.geometry.attributes.position.needsUpdate=l.m.geometry.attributes.aA.needsUpdate=!0}update(e,t,n=[1.2,.7]){let i=0;this.p=this.p.filter(s=>(s.t+=e)<s.life);for(let s of this.p){let a=s.t/s.life,o=1-Math.min(.9,e*1.7);s.vx=s.vx*o+n[0]*e*.8,s.vz=s.vz*o+n[1]*e*.8,s.vy*=o,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,this.a.setXYZW(i,s.x,s.y,s.z,s.size+s.grow*Math.sqrt(a)),this.b.setXYZW(i,s.a*Math.min(1,a*7)*Math.pow(1-a,1.6),s.r+a*.5,s.k,0),this.c.setXYZ(i,...s.c),i++}this.cloud.geometry.instanceCount=i,this.cloud.visible=i>0,i&&(this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0),i=0,this.sp=this.sp.filter(s=>(s.t+=e)<s.life);for(let s of this.sp){s.vy-=14*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let a=t(s.x,s.z)+.02;s.y<a&&(s.y=a,s.vy*=-.35,s.vx*=.7,s.vz*=.7);let o=1-s.t/s.life;this.sP.setXYZ(i*2,s.x,s.y,s.z),this.sP.setXYZ(i*2+1,s.x-s.vx*.035,s.y-s.vy*.035,s.z-s.vz*.035),this.sC.setXYZ(i*2,5*o,2.6*o*o,.8*o*o*o),this.sC.setXYZ(i*2+1,1.4*o,.3*o,0),i++}this.sparks.geometry.setDrawRange(0,i*2),this.sparks.visible=i>0,i&&(this.sP.needsUpdate=this.sC.needsUpdate=!0),i=0,this.bits=this.bits.filter(s=>(s.t+=e)<s.life);for(let s of this.bits){if(!s.rest){s.vy-=9.8*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.w*e,s.ry+=s.w*.7*e;let o=t(s.x,s.z)+s.s*.4;s.y<o&&(s.y=o,s.vy*=-.3,s.vx*=.55,s.vz*=.55,s.w*=.5,Math.abs(s.vx)+Math.abs(s.vz)<.4&&(s.rest=1))}let a=s.s*Math.min(1,(s.life-s.t)*3);this.deb.setMatrixAt(i,this.m4.compose(this.v.set(s.x,s.y,s.z),this.q.setFromEuler(this.e.set(s.rx,s.ry,0)),this.s.set(a,a*.35,a))),this.deb.setColorAt(i,this.col.set(s.c)),i++}this.deb.count=i,i&&(this.deb.instanceMatrix.needsUpdate=!0,this.deb.instanceColor.needsUpdate=!0)}};var $b="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",yl=class{constructor(e,{ao:t,msaa:n,blur:i}){this.r=e,this.ao=t,this.msaa=n,this.cam=new Oi(-1,1,1,-1,0,1),this.tri=new $e(new Nn(2,2)),this.tri.frustumCulled=!1,this.sc=new Ws,this.sc.add(this.tri),this.prev=new qe,this.inv=new qe,this.vp=new qe;let s=(o,c,l={})=>new gn({vertexShader:$b,fragmentShader:o,uniforms:c,depthTest:!1,depthWrite:!1,...l}),a=o=>({value:o});this.down=s("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 o) { vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.0)); if (first > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.6, l) / (1.0 + l * 0.06); } return c; } void main() { gl_FragColor = vec4((g(vec2(-1, -1)) + g(vec2(1, -1)) + g(vec2(-1, 1)) + g(vec2(1, 1))) * 0.19 + g(vec2(0)) * 0.24, 1.0); }",{t:a(null),px:a(new Ke),first:a(0)}),this.up=s("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main() { vec3 c = texture2D(t, vUv).rgb * 4.0; c += (texture2D(t, vUv + vec2(px.x, 0)).rgb + texture2D(t, vUv - vec2(px.x, 0)).rgb + texture2D(t, vUv + vec2(0, px.y)).rgb + texture2D(t, vUv - vec2(0, px.y)).rgb) * 2.0; c += texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + vec2(px.x, -px.y)).rgb + texture2D(t, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c / 16.0 * 0.85, 1.0); }",{t:a(null),px:a(new Ke)},{blending:Zs,transparent:!0}),this.aoM=s(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 iP; uniform vec2 px; uniform float pr;
      vec3 vp(vec2 u) { vec4 p = iP * vec4(vec3(u, texture2D(tD, u).r) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
      void main() { vec3 p = vp(vUv); if (-p.z > 120.0) { gl_FragColor = vec4(1.0); return; } vec3 n = normalize(cross(dFdx(p), dFdy(p))); float r0 = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) * 6.283, o = 0.0; float R = 0.75, sr = clamp(R * pr / -p.z, 3.0 * px.y, 0.09);
        for (int i = 0; i < 12; i++) { float f = (float(i) + 0.6) / 12.0, a = r0 + float(i) * 2.4; vec2 d = vec2(cos(a) * px.x / px.y, sin(a)) * sr * f; vec3 q = vp(vUv + d) - p; float l = length(q); o += max(0.0, dot(q, n) / l - 0.12) * smoothstep(R * 1.6, R * 0.3, l); }
        gl_FragColor = vec4(vec3(clamp(1.0 - o / 12.0 * 2.5, 0.0, 1.0)), 1.0); }`,{tD:a(null),iP:a(new qe),px:a(new Ke),pr:a(1)}),this.fin=s(`varying vec2 vUv; uniform sampler2D tS, tD, tB, tA; uniform mat4 uI, uPv; uniform float uMb, uSp, uExp; uniform vec2 px;
      vec3 aces(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081); return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0); }
      void main() { vec2 u = vUv; vec4 c0 = texture2D(tS, u); vec3 c = c0.rgb;
        #ifdef AO
          float ao = 0.0; for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) ao += texture2D(tA, u + (vec2(i, j) * 2.0 - 1.0) * px * 1.5).r; c *= mix(1.0, ao * 0.25, 0.85);
        #endif
        #if BLUR > 0
          float z = texture2D(tD, u).r; vec4 w = uI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); w /= w.w; vec4 q = uPv * w; vec2 vel = (u - (q.xy / q.w * 0.5 + 0.5)) * uMb; float L = length(vel); vel *= min(1.0, 0.045 / max(L, 1e-5)); vel *= smoothstep(0.1, 0.7, c0.a);
          if (length(vel) > px.x * 0.7) { float jt = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5, wt = 1.0; vec3 sm = c; for (int i = 0; i < BLUR; i++) { float t = (float(i) + 0.5 + jt) / float(BLUR) - 0.5; vec4 s = texture2D(tS, u - vel * t); float k = smoothstep(0.1, 0.7, s.a); sm += s.rgb * k; wt += k; } c = sm / wt; }
        #endif
        c += texture2D(tB, u).rgb * 0.17; c *= uExp; vec2 v = (u - 0.5) * vec2(1.0, 0.85); c *= 1.0 - dot(v, v) * 0.42;
        c = aces(c); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.14); c = mix(c, c * c * (3.0 - 2.0 * c), 0.22); c = pow(max(c, 0.0), vec3(1.0 / 2.2)); c += (fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) - 0.5) / 255.0; gl_FragColor = vec4(c, 1.0); }`,{tS:a(null),tD:a(null),tB:a(null),tA:a(null),uI:a(this.inv),uPv:a(this.prev),uMb:a(1),uSp:a(0),uExp:a(1),px:a(new Ke)},{defines:{BLUR:i,...t?{AO:1}:{}}}),this.fin.toneMapped=!1}size(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t;for(let a of[this.rt,this.art,...this.mips||[]])a?.dispose();let n={type:Mn,minFilter:Tt,magFilter:Tt,depthBuffer:!1};this.rt=new Ln(e,t,{...n,depthBuffer:!0,samples:this.msaa,depthTexture:new Ui(e,t,oi)}),this.mips=[];let i=e,s=t;for(let a=0;a<6;a++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new Ln(i,s,n));this.ao&&(this.art=new Ln(e>>1,t>>1,{...n,type:zn})),this.first=!0}pass(e,t,n=!0){this.tri.material=e;let i=this.r.autoClear;this.r.autoClear=n,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam),this.r.autoClear=i}render(e,t,n){let i=this.r;i.setRenderTarget(this.rt),i.render(e,t),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles};let s=this.mips;this.down.uniforms.first.value=1;let a=this.rt;for(let c=0;c<s.length;c++)this.down.uniforms.t.value=a.texture,this.down.uniforms.px.value.set(1/a.width,1/a.height),this.pass(this.down,s[c]),this.down.uniforms.first.value=0,a=s[c];for(let c=s.length-1;c>0;c--)this.up.uniforms.t.value=s[c].texture,this.up.uniforms.px.value.set(1/s[c].width,1/s[c].height),this.pass(this.up,s[c-1],!1);if(this.ao){let c=this.aoM.uniforms;c.tD.value=this.rt.depthTexture,c.iP.value.copy(t.projectionMatrixInverse),c.px.value.set(1/this.w,1/this.h),c.pr.value=t.projectionMatrix.elements[5]/2,this.pass(this.aoM,this.art)}this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),(this.first||this.cut)&&(this.prev.copy(this.vp),this.first=this.cut=!1),this.inv.copy(this.vp).invert();let o=this.fin.uniforms;o.tS.value=this.rt.texture,o.tD.value=this.rt.depthTexture,o.tB.value=s[0].texture,o.tA.value=this.art?.texture||null,o.px.value.set(1/this.w,1/this.h),o.uMb.value=Math.min(1,.0075/Math.max(.004,n)),this.pass(this.fin,null),this.prev.copy(this.vp)}};var _l=class{constructor(e){this.url=e,this.ok=!1}async start(){if(this.ctx)return this.ctx.resume();let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);e.resume(),this.out=e.createGain(),this.out.gain.value=.8;let t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=6,this.out.connect(t).connect(e.destination);let n=async v=>e.decodeAudioData(await(await fetch(this.url(v))).arrayBuffer()),[i,s,a,o,c,l,u]=await Promise.all(["engine_on.wav","engine_off.wav","squeal_loop.wav","crash_metal_1.mp3","crash_metal_2.mp3","crash_metal_3.mp3","crash_glass.mp3"].map(n));this.metal=[o,c,l],this.glass=u;let f=(v,b=this.out)=>{let y=e.createGain();return y.gain.value=v,y.connect(b),y},h=(v,b)=>{let y=e.createBufferSource();return y.buffer=v,y.loop=!0,y.connect(b),y.start(),y},p=(v,b,y,M)=>{let w=e.createBiquadFilter();return w.type=v,w.frequency.value=b,w.Q.value=y,w.connect(M),w},m=e.createBuffer(1,e.sampleRate*2,e.sampleRate),x=m.getChannelData(0);for(let v=0;v<x.length;v++)x[v]=Math.random()*2-1;this.eg=f(1),this.lp=p("lowpass",1800,.5,this.eg),this.gOn=f(0,this.lp),this.gOff=f(0,this.lp),this.sOn=h(i,this.gOn),this.sOff=h(s,this.gOff);let g=e.createWaveShaper(),d=new Float32Array(513);for(let v=0;v<513;v++)d[v]=Math.tanh((v/256-1)*2.6);g.curve=d,this.gEx=f(0,this.lp),g.connect(this.gEx),this.osc=[[.5,.55],[1,.8],[1.5,.3],[2,.42],[3,.2],[4,.12]].map(([v,b])=>{let y=e.createOscillator(),M=f(b*.5,g);return y.type=v<2?"sawtooth":"triangle",y.connect(M),y.start(),[y,v]}),this.gIn=f(0),this.fIn=p("bandpass",900,1.1,this.gIn),h(m,this.fIn),this.gW=f(0),this.fW=p("bandpass",420,.4,this.gW),h(m,this.fW),this.gR=f(0),this.fR=p("lowpass",260,.7,this.gR),h(m,this.fR),this.gGv=f(0),this.fG=p("bandpass",1900,.5,this.gGv),h(m,this.fG),this.gS=f(0),this.sS=h(a,this.gS),this.nb=m,this.sir=[0,1,2].map(v=>{let b=f(0),y=p("bandpass",1100,.6,b),M=e.createOscillator(),w=e.createOscillator(),S=f(.5,y);return M.type="square",w.type="sawtooth",M.connect(S),w.connect(S),M.start(),w.start(),{g:b,o:M,o2:w,ph:v*1.7}}),this.ok=!0}set(e,t,n=.05){e.setTargetAtTime(t,this.ctx.currentTime,n)}update(e,t,n,i,s,a){if(!this.ok)return;let o=e/7600,c=(u,f,h)=>this.set(u,f,h);c(this.sOn.playbackRate,.42+1.55*o,.03),c(this.sOff.playbackRate,.42+1.55*o,.03),c(this.gOn.gain,(.12+.4*t)*(.5+.5*o),.06),c(this.gOff.gain,.26*(1-t)*(.35+.65*o),.08);let l=e/60*4;for(let[u,f]of this.osc)c(u.frequency,l*f*.5,.02);c(this.gEx.gain,.035+.1*t*(.4+.6*o),.05),c(this.lp.frequency,700+5200*(t*.75+.25)*(.25+.75*o),.06),c(this.fIn.frequency,500+2600*o,.05),c(this.gIn.gain,.05*t*o*o,.06),c(this.gW.gain,Math.min(.26,n*n*45e-6),.15),c(this.fW.frequency,260+n*9,.2),c(this.gR.gain,a?0:Math.min(.3,n*.0065),.06),c(this.gGv.gain,a||s===0?0:Math.min(.16,n*.006),.06),c(this.gS.gain,s===0&&!a?Math.max(0,i-.25)*.34:0,.06),c(this.sS.playbackRate,.85+.25*i,.1)}sirens(e,t){this.ok&&this.sir.forEach((n,i)=>{let s=e[i];if(!s){this.set(n.g.gain,0,.3);return}let a=s[0]<24,o=a?.62+i*.05:4.1+i*.5;n.ph+=t/o;let c=n.ph%1,l=a?1-c:c<.55?Math.sin(c/.55*Math.PI/2):Math.cos((c-.55)/.45*Math.PI/2),u=(620+830*l)*(1+Math.max(-.12,Math.min(.12,s[1]/343)));this.set(n.o.frequency,u,.015),this.set(n.o2.frequency,u*1.004,.015),this.set(n.g.gain,Math.min(.085,2.4/(s[0]+14))*(i?.7:1),.12)})}hit(e,t){if(!this.ok)return;let n=this.ctx.currentTime,i=(l,u,f)=>{let h=this.ctx.createBufferSource(),p=this.ctx.createGain();h.buffer=l,h.playbackRate.value=f,p.gain.value=u,h.connect(p).connect(this.out),h.start()},s=Math.min(1,e/14);if(t==="prop"){i(this.metal[Math.random()*3|0],.16,1.5+Math.random()*.5);return}i(this.metal[Math.random()*3|0],.25+.65*s,.72+Math.random()*.3),s>.35&&(i(this.metal[Math.random()*3|0],.5*s,.5+Math.random()*.15),i(this.glass,.55*s,.9+Math.random()*.2));let a=this.ctx.createBufferSource(),o=this.ctx.createGain(),c=this.ctx.createBiquadFilter();a.buffer=this.nb,c.type="lowpass",c.frequency.value=130,o.gain.setValueAtTime(1.3*s,n),o.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(c).connect(o).connect(this.out),a.start(n,Math.random(),.4)}shift(e){if(!this.ok||!e)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource(),i=this.ctx.createGain(),s=this.ctx.createBiquadFilter();n.buffer=this.nb,s.type="bandpass",s.frequency.value=520,s.Q.value=.8,i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.3,t+.015),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(s).connect(i).connect(this.out),n.start(t,Math.random(),.2)}mute(e){this.ok&&this.set(this.out.gain,e?0:.8,.08)}};var ci={ONE:1,LINK:2,BRIDGE:4,ROUND:8,DRIVE:16,TUNNEL:32},rr=(r,e,t)=>r<e?e:r>t?t:r,Qb=r=>r<=0?0:r>=1?1:r*r*(3-2*r),bp=[13,12,9,8,8,6,6,6,3.5],ey=[400,200,120,60,25,6,5,4,.6];function yp(r){let e=new DataView(r).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,e))),n=4+e,i=(E,A)=>{let[C,F]=t.s[E];return new A(r.slice(n+C,n+C+F))},s=i("dem",Int16Array),a=257,o=new Float32Array(a*a),c=new Int32Array(a*a);for(let E=0;E<a;E++)for(let A=0;A<a;A++){let C=E*a+A;c[C]=s[C]+(A?c[C-1]:0)+(E?c[C-a]:0)-(A&&E?c[C-a-1]:0),(A||E)&&(c[C]=c[C]<<16>>16),c[C]&=65535,o[C]=t.base+c[C]/32}let l=i("pm",Uint8Array),u=new DataView(l.buffer),f=t.np,h={n:f,a:new Uint32Array(f),b:new Uint32Array(f),name:new Uint16Array(f),len:new Uint16Array(f),at:new Uint32Array(f+1),c:new Uint8Array(f),lanes:new Uint8Array(f),f:new Uint8Array(f),hw:new Float32Array(f),mph:new Uint8Array(f)},p=0;for(let E=0;E<f;E++){let A=E*18;h.a[E]=u.getUint32(A,!0),h.b[E]=u.getUint32(A+4,!0),h.name[E]=u.getUint16(A+8,!0),h.len[E]=u.getUint16(A+10,!0),h.c[E]=u.getUint8(A+12),h.lanes[E]=u.getUint8(A+13),h.f[E]=u.getUint8(A+14),h.hw[E]=u.getUint8(A+15)/10,h.mph[E]=u.getUint8(A+16),h.at[E]=p,p+=h.len[E]}h.at[f]=p;let m=i("pts",Int16Array),x=new Float64Array(p),g=new Float64Array(p),d=new Float64Array(p),v=new Uint16Array(p),b=0;for(let[E,A]of[[x,t.ox],[g,t.oz],[d,t.base]])for(let C=0;C<f;C++){let F=m[b++]*3e4+m[b++],L=h.at[C];E[L]=A+F/100;for(let I=1;I<h.len[C];I++)F+=m[b++],E[L+I]=A+F/100}for(let E=0;E<f;E++)for(let A=h.at[E];A<h.at[E+1];A++)v[A]=E;let y=new DataView(i("sm",Uint8Array).buffer),M=[];for(let E=0;E<t.ns;E++){let A=E*10;M.push({x:t.ox+y.getUint16(A,!0)/16,z:t.oz+y.getUint16(A+2,!0)/16,w:y.getUint8(A+4)/4,d:y.getUint8(A+5)/4,a:y.getUint8(A+6)/256*Math.PI*2,h:y.getUint8(A+7)/8,k:y.getUint8(A+8),fill:y.getUint8(A+9)/255})}let w=new DataView(i("bm",Uint8Array).buffer),S=i("bp",Int16Array),_=[];b=0;for(let E=0;E<t.nb;E++){let A=w.getUint8(E*4+3),C=[];for(let I=0;I<A;I++)C.push([t.ox+S[b++]/8,t.oz+S[b++]/8]);let F=0,L=0;for(let I of C)F+=I[0]/A,L+=I[1]/A;_.push({x:F,z:L,p:C,h:w.getUint16(E*4,!0)/10,k:w.getUint8(E*4+2)})}return{ox:t.ox,oz:t.oz,base:t.base,names:t.names,dem:o,land:i("land",Uint8Array),paved:i("paved",Uint8Array),P:h,X:x,Z:g,Y:d,own:v,small:M,big:_,wv:i("wv",Int16Array),wi:t.w32?i("wi",Uint32Array):i("wi",Uint16Array)}}var Ml=class{constructor(e,t){this.gx=e,this.gz=t,this.slots=[],this.sq=new Map,this.cells=new Map,this.walls=new Map,this.nodes=new Map,this.list=[],this.decks=[]}sk(e,t){return Math.floor((e-this.gx)/2048)*1e3+Math.floor((t-this.gz)/2048)}ck(e,t){return Math.floor((e-this.gx)/32+64)*8192+Math.floor((t-this.gz)/32+64)}add(e){let t=this.slots.indexOf(null);t<0&&(t=this.slots.length,this.slots.push(null)),this.slots[t]=e,e.slot=t,e.key=this.sk(e.ox+1,e.oz+1),this.sq.set(e.key,e),e.mine=new Set,e.wmine=new Set,e.nmine=[];let{P:n,X:i,Z:s}=e,a=(c,l,u,f)=>{let h=c.get(u);h||c.set(u,h=[]),h.push(f),l.add(u)};for(let c=0;c<n.n;c++){let l=n.hw[c]+bp[n.c[c]]+1.2;for(let u=n.at[c];u<n.at[c+1]-1;u++){let f=Math.min(i[u],i[u+1])-l,h=Math.max(i[u],i[u+1])+l,p=Math.min(s[u],s[u+1])-l,m=Math.max(s[u],s[u+1])+l;for(let x=Math.floor((f-this.gx)/32);x<=Math.floor((h-this.gx)/32);x++)for(let g=Math.floor((p-this.gz)/32);g<=Math.floor((m-this.gz)/32);g++)a(this.cells,e.mine,(x+64)*8192+g+64,t*1048576+u)}for(let[u,f]of[[n.a[c],0],[n.b[c],1]]){let h=this.nodes.get(u);h||this.nodes.set(u,h=[]),h.push(t*1048576+c*2+f),e.nmine.push(u)}}let o=(c,l,u,f,h)=>{let p=Math.hypot(u-c,f-l);if(p<.4)return;let m={ax:c,az:l,bx:u,bz:f,l:p,tx:(u-c)/p,tz:(f-l)/p,b:h};for(let x=Math.floor((Math.min(c,u)-3-this.gx)/32);x<=Math.floor((Math.max(c,u)+3-this.gx)/32);x++)for(let g=Math.floor((Math.min(l,f)-3-this.gz)/32);g<=Math.floor((Math.max(l,f)+3-this.gz)/32);g++)a(this.walls,e.wmine,(x+64)*8192+g+64,m)};for(let c of e.small){let l=Math.sin(c.a),u=Math.cos(c.a),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,p])=>[c.x+h*c.w/2*u+p*c.d/2*l,c.z-h*c.w/2*l+p*c.d/2*u]);for(let h=0;h<4;h++)o(...f[h],...f[(h+1)%4],c)}for(let c of e.big)if(!(c.k===7||c.k===8))for(let l=0;l<c.p.length;l++)o(...c.p[l],...c.p[(l+1)%c.p.length],c)}drop(e){let t=(s,a,o)=>{for(let c of a){let l=s.get(c).filter(o);l.length?s.set(c,l):s.delete(c)}},n=e.slot;t(this.cells,e.mine,s=>Math.floor(s/1048576)!==n);let i=new Set([...e.small,...e.big]);t(this.walls,e.wmine,s=>!i.has(s.b)),t(this.nodes,new Set(e.nmine),s=>Math.floor(s/1048576)!==n),this.slots[n]=null,this.sq.delete(e.key)}land(e,t){let n=this.sq.get(this.sk(e,t));if(!n)return this.far?this.far(e,t):260;let i=rr((e-n.ox)/8,0,255.999),s=rr((t-n.oz)/8,0,255.999),a=i|0,o=s|0,c=i-a,l=s-o,u=o*257+a,f=n.dem;return(f[u]*(1-c)+f[u+1]*c)*(1-l)+(f[u+257]*(1-c)+f[u+258]*c)*l}cover(e,t){let n=this.sq.get(this.sk(e,t));return n?n.land[rr(t-n.oz>>4,0,127)*128+rr(e-n.ox>>4,0,127)]:0}isPaved(e,t){let n=this.sq.get(this.sk(e,t));if(!n)return 0;let i=rr(t-n.oz>>2,0,511)*512+rr(e-n.ox>>2,0,511);return n.paved[i>>3]>>(i&7)&1}height(e,t,n,i=-1e9,s=0,a=-1){let o=this.land(e,t),c=this.cells.get(this.ck(e,t)),l=0,u=0,f=0,h=99,p=-1e9;if(c)for(let x=0;x<c.length;x++){let g=c[x],d=this.slots[g/1048576|0],v=g%1048576,b=d.own[v],y=d.P,M=d.X[v],w=d.Z[v],S=d.X[v+1]-M,_=d.Z[v+1]-w,E=S*S+_*_||1e-6,A=((e-M)*S+(t-w)*_)/E,C=A<0||A>1;A=A<0?0:A>1?1:A;let F=e-M-S*A,L=t-w-_*A,I=Math.sqrt(F*F+L*L)-y.hw[b],O=bp[y.c[b]];if(I>O+1)continue;let V=d.Y[v]+(d.Y[v+1]-d.Y[v])*A,W=y.f[b];if(W&32)continue;if(W&4){I<.45&&V>p&&V<i+1.4&&(p=V);continue}let ee=I<=1?1:1-Qb((I-1)/O);ee>f&&(f=ee),I<h&&(h=I);let N=ey[y.c[b]]*Math.exp(-(I>0?I:0)/.7)*(C?.08:1)+1e-9;l+=N,u+=N*V}let m=o;if(n&&(n.ry=l?u/l:1e9),l){let x=u/l;s&&h<1.1&&(x-=s),m=o+(x-o)*f}return n&&(n.e=h,n.deck=0,n.kind=h<0?0:h<.7?1:2,n.kind===2&&this.isPaved(e,t)&&(n.kind=0)),p>m?(n&&(n.deck=1,n.kind=0,n.e=-1),p):m}nearest(e,t,n=40,i=null,s=null){let a=Math.max(1,Math.ceil(n/32)),o=n,c=null,l=new Set;for(let u=-a;u<=a;u++)for(let f=-a;f<=a;f++){let h=this.cells.get(this.ck(e+u*32,t+f*32));if(h)for(let p of h){if(l.has(p))continue;l.add(p);let m=this.slots[p/1048576|0],x=p%1048576,g=m.own[x];if(i&&!i(m,g))continue;let d=m.X[x],v=m.Z[x],b=m.X[x+1]-d,y=m.Z[x+1]-v,M=b*b+y*y||1e-6,w=rr(((e-d)*b+(t-v)*y)/M,0,1),S=d+b*w,_=v+y*w,E=Math.hypot(e-S,t-_),A=m.Y[x]+(m.Y[x+1]-m.Y[x])*w;s!==null&&Math.abs(A-s)>3.5&&(E+=25);let C=E-Math.min(E,m.P.hw[g])*.6+m.P.c[g]*.12;if(C<o){o=C;let F=Math.sqrt(M);c={c:m,p:g,i:x,t:w,d:((e-d)*-y+(t-v)*b)/F,x:S,z:_,y:A,ux:b/F,uz:y/F}}}}return c}rail(e,t){let n=e.rails||(e.rails=new Uint8Array(e.X.length).fill(255));if(n[t]!==255)return n[t];let i=e.own[t],s=e.P,a=s.f[i],o=0;if(a&4)o=3;else if(s.c[i]===0&&a&1&&!(a&2)){let c=Math.max(s.at[i],t-1),l=Math.min(s.at[i+1]-1,t+1),u=e.X[l]-e.X[c],f=e.Z[l]-e.Z[c],h=Math.hypot(u,f)||1;u/=h,f/=h;let p=-(s.hw[i]+.35),m={};this.height(e.X[t]-f*p,e.Z[t]+u*p,m),m.e>.2&&!m.deck&&(o=1)}return n[t]=o}arms(e){return(this.nodes.get(e)||[]).map(t=>{let n=this.slots[t/1048576|0],i=t%1048576;return{c:n,p:i>>1,e:i&1}})}};var Qt=256,zu=(r,e,t)=>r<e?e:r>t?t:r,ao=k,oo={11:["mpd","Marietta"],12:["spd","Smyrna"],13:["kpd","Kennesaw"],14:["acpd","Acworth"],15:["aupd","Austell"],16:["pspd","Powder Springs"],31:["ksu","KSU campus"],33:["life","Life University"]},wl=class{constructor(e,t,n,i){this.url=e,this.scene=t,this.tex=n,this.cfg=i,this.O=new Ke(0,0),this.org={value:new Ke(0,0)},this.win={value:new _t},this.tiles=new Map,this.busy=0,this.want=new Set,this.yref=-1e9,this.surf={},this.sq=new Map,this.root=new wt,t.add(this.root),this.lawnO={value:new _t(0,0,1,2)},this.lawnT={value:null},this.waters=new Map,this.inbox=[]}async start(){let e=this.w=new Worker(new URL("tile.js",document.baseURI)),t,n,i=new Promise((s,a)=>{t=s,n=a});return e.onerror=s=>n(s),e.onmessage=({data:s})=>{s.t==="county"?(this.county(s.b),t()):this.inbox.push(s)},e.postMessage({t:"init",dir:this.url("cobb/")}),await i,this.mats(),this.trees=await Uu(this.url,this.tex,this.cfg.low,!0),this.scene.add(this.trees.group),this.far(),this}county(e){let t=new DataView(e).getUint32(0,!0),n=this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));this.f=new Ml(n.gx,n.gz);let i=2048/n.jc;this.jw=n.gw*i,this.jh=n.gh*i;let s=4+t;this.J=new Uint8Array(e,s,this.jw*this.jh),s+=Math.ceil(this.jw*this.jh/8)*8,this.fw=n.gw*16+1,this.fh=n.gh*16+1,this.FH=new Uint16Array(e.slice(s,s+this.fw*this.fh*2)),s+=this.fw*this.fh*2,this.FC=new Uint8Array(e.slice(s,s+this.fw*this.fh)),this.have=new Set(n.have.map(a=>a.join("_"))),this.f.far=(a,o)=>{let c=zu((a-n.gx)/128,0,this.fw-1.01),l=zu((o-n.gz)/128,0,this.fh-1.01),u=c|0,f=l|0,h=c-u,p=l-f,m=f*this.fw+u,x=this.FH;return((x[m]*(1-h)+x[m+1]*h)*(1-p)+(x[m+this.fw]*(1-h)+x[m+this.fw+1]*h)*p)/16}}zone(e,t){let n=Math.floor((e-this.h.gx)/this.h.jc),i=Math.floor((t-this.h.gz)/this.h.jc);return n<0||i<0||n>=this.jw||i>=this.jh?0:this.J[i*this.jw+n]}height(e,t,n){let i=n||this.surf;return this.f.height(e+this.O.x,t+this.O.y,i,this.yref)}normal(e,t,n){let s=this.yref,a=this.height(e,t,this._a||(this._a={})),o=this.height(e+.35,t,this._a),c=this.height(e,t+.35,this._a);this.yref=s;let l=u=>Math.abs(u)>.5?0:u;return n.set(l(a-o),.35,l(a-c)),n.normalize()}street(e,t,n=null,i=null){let s=this.f.nearest(e+this.O.x,t+this.O.y,400,i||((f,h)=>f.P.c[h]<8&&!(f.P.f[h]&32)));if(!s)return null;let a=s.c.P.f[s.p],o=s.c.P.hw[s.p],c=s.ux,l=s.uz;!(a&1)&&n!==null&&c*Math.sin(n)+l*Math.cos(n)<0&&(c=-c,l=-l);let u=a&1?0:o*.5;return{x:s.x-l*u-this.O.x,z:s.z+c*u-this.O.y,y:s.y,ux:c,uz:l,yaw:Math.atan2(c,l),n:s}}solids(e,t,n){n.length=0,e+=this.O.x,t+=this.O.y;for(let c of this.extra||[])Math.abs(c.x-e)<12&&Math.abs(c.z-t)<12&&n.push({x:c.x-this.O.x,z:c.z-this.O.y,r:c.r,y:c.y,top:c.y+4,kind:5});let i=Math.floor((e-8-this.h.gx)/Qt),s=Math.floor((e+8-this.h.gx)/Qt),a=Math.floor((t-8-this.h.gz)/Qt),o=Math.floor((t+8-this.h.gz)/Qt);for(let c=i;c<=s;c++)for(let l=a;l<=o;l++){let u=this.tiles.get(c+"_"+l);if(u?.solid)for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++){let p=u.solid.get((Math.floor(e/16)+f)*1e5+Math.floor(t/16)+h);if(p)for(let m of p)n.push({x:m[0]-this.O.x,z:m[1]-this.O.y,r:m[2],y:m[3],top:m[4],kind:m[5]})}}return n}walls(e,t){let n=Math.cos(e.yaw),i=Math.sin(e.yaw),s=.98,a=2.28,o=this.f,c=this.O,l=this._w||(this._w=new Set);l.clear();let u=o.walls.get(o.ck(e.pos.x+c.x,e.pos.z+c.y));if(u)for(let h of u){if(l.has(h)||(l.add(h),h.top===void 0&&(h.top=h.b.wt??(h.b.wt=o.land(h.b.x,h.b.z)+h.b.h)),e.pos.y-.4>h.top))continue;let p=h.tz,m=-h.tx,x=(e.pos.x+c.x-h.ax)*p+(e.pos.z+c.y-h.az)*m;if(x>3.2||x<-1.5)continue;for(let d of[a,0,-a])for(let v of[-1,1]){let b=e.pos.x+v*s*n+d*i,y=e.pos.z-v*s*i+d*n,M=b+c.x-h.ax,w=y+c.y-h.az,S=M*p+w*m,_=M*h.tx+w*h.tz;S<0&&S>-1.7&&_>0&&_<h.l&&e.bump(b,y,p,m,.1,.35,Math.min(.5,-S),"wall")}let g=t(h.ax-c.x,h.az-c.y,.1);g&&e.bump(g.x,g.z,g.nx,g.nz,.1,.4,g.pen,"wall")}let f=o.cells.get(o.ck(e.pos.x+c.x,e.pos.z+c.y));if(f)for(let h of f){let p=o.slots[h/1048576|0],m=h%1048576,x=p.own[m],g=p.P;if(g.c[x]>0&&!(g.f[x]&4))continue;let d=o.rail(p,m)&o.rail(p,m+1);if(!d)continue;let v=p.X[m],b=p.Z[m],y=p.X[m+1]-v,M=p.Z[m+1]-b,w=Math.hypot(y,M)||1,S=y/w,_=M/w;if(!(Math.abs((p.Y[m]+p.Y[m+1])/2-e.pos.y)>1.7))for(let E of[a,0,-a])for(let A of[-1,1]){let C=e.pos.x+A*s*n+E*i,F=e.pos.z-A*s*i+E*n,L=C+c.x-v,I=F+c.y-b,O=L*S+I*_;if(O<0||O>w)continue;let V=-L*_+I*S,W=Math.sign(V);if(!(d&(W<0?1:2)))continue;let ee=Math.abs(V)-g.hw[x]-.05;ee>0&&ee<2.2&&e.bump(C,F,_*W,-S*W,.12,.16,Math.min(.5,ee),"rail")}}}hidden(e,t,n,i){let s=this.O;e+=s.x,n+=s.x,t+=s.y,i+=s.y;let a=Math.hypot(n-e,i-t),o=Math.ceil(a/24),c=new Set;for(let l=0;l<=o;l++){let u=this.f.walls.get(this.f.ck(e+(n-e)*l/o,t+(i-t)*l/o));if(u)for(let f of u){if(c.has(f))continue;c.add(f);let h=n-e,p=i-t,m=f.bx-f.ax,x=f.bz-f.az,g=h*x-p*m;if(Math.abs(g)<1e-6)continue;let d=((f.ax-e)*x-(f.az-t)*m)/g,v=((f.ax-e)*p-(f.az-t)*h)/g;if(d>0&&d<1&&v>0&&v<1)return!0}}return!1}lake(e,t){e+=this.O.x,t+=this.O.y;let n=this.f.sq.get(this.f.sk(e,t));if(!n||!n.wi.length)return null;let i=(e-n.ox)*8,s=(t-n.oz)*8,a=n.wv,o=n.wi;for(let c=0;c<o.length;c+=3){let l=o[c]*3,u=o[c+1]*3,f=o[c+2]*3,h=(a[u]-a[l])*(s-a[l+1])-(a[u+1]-a[l+1])*(i-a[l]),p=(a[f]-a[u])*(s-a[u+1])-(a[f+1]-a[u+1])*(i-a[u]),m=(a[l]-a[f])*(s-a[f+1])-(a[l+1]-a[f+1])*(i-a[f]);if(h>=0&&p>=0&&m>=0||h<=0&&p<=0&&m<=0)return n.base+a[l+2]/32}return null}jump(e,t){for(let n of this.tiles.values())this.free(n);this.tiles.clear(),this.cx=this.cz=null,this.rebase(Math.round(e/768)*768-this.O.x,Math.round(t/768)*768-this.O.y),this.lawnX=void 0,this.dirty=!0}update(e,t,n){let i=this.h,s=e.x+this.O.x,a=e.z+this.O.y,o=this.cfg.tiles,c=Math.floor((s-i.gx)/Qt),l=Math.floor((a-i.gz)/Qt),u=0;for(;this.inbox.length&&u++<4;){let p=this.inbox.shift();if(this.take(p),p.t==="square")break}if(c!==this.cx||l!==this.cz||this.dirty){this.cx=c,this.cz=l,this.dirty=!1;let p=(o+1)*Qt+40;for(let m=Math.floor((s-p-i.gx)/2048);m<=Math.floor((s+p-i.gx)/2048);m++)for(let x=Math.floor((a-p-i.gz)/2048);x<=Math.floor((a+p-i.gz)/2048);x++){let g=m+"_"+x;this.have.has(g)&&!this.sq.has(g)&&(this.sq.set(g,null),this.w.postMessage({t:"square",k:g}))}for(let[m,x]of this.sq)if(x){let g=Math.max(x.ox-s,s-x.ox-2048,0),d=Math.max(x.oz-a,a-x.oz-2048,0);if(Math.max(g,d)>p+900){this.w.postMessage({t:"drop",key:x.key}),this.f.drop(x),this.sq.delete(m);let v=this.waters.get(m);v&&(this.root.remove(v),v.geometry.dispose(),this.waters.delete(m))}}this.queue=[];for(let m=-o;m<=o;m++)for(let x=-o;x<=o;x++){let g=Math.max(Math.abs(m),Math.abs(x)),d=c+m+"_"+(l+x),v=g<=this.cfg.l0?0:g<=this.cfg.l1?1:2,b=this.tiles.get(d);(!b||b.lod!==v&&!(b.lod<v&&g<=(v===1?this.cfg.l0:this.cfg.l1)+1))&&this.queue.push({key:d,i:c+m,j:l+x,lod:v,d:g-(m*t.x+x*t.z)*.25+(b?1.5:0)})}this.queue.sort((m,x)=>m.d-x.d);for(let[m,x]of this.tiles)Math.max(Math.abs(x.i-c),Math.abs(x.j-l))>o+1&&(this.free(x),this.tiles.delete(m));this.win.value.set(i.gx+(c-o)*Qt-this.O.x,i.gz+(l-o)*Qt-this.O.y,i.gx+(c+o+1)*Qt-this.O.x,i.gz+(l+o+1)*Qt-this.O.y)}for(;this.busy<2&&this.queue?.length;){let p=this.queue.findIndex(x=>!this.want.has(x.key)&&this.ready(x));if(p<0)break;let m=this.queue.splice(p,1)[0];this.want.add(m.key),this.busy++,this.w.postMessage({t:"tile",id:m.key,x:i.gx+m.i*Qt,z:i.gz+m.j*Qt,lod:m.lod})}let f=this.cfg.lawn;!this.lawnBusy&&(this.lawnX===void 0||Math.hypot(s-this.lawnX,a-this.lawnZ)>f.step)&&this.ready({i:c,j:l})&&(this.lawnBusy=!0,this.lawnX=s+t.x*f.step*.7,this.lawnZ=a+t.z*f.step*.7,this.w.postMessage({t:"lawn",x:this.lawnX,z:this.lawnZ,n:f.n,cell:1})),n&&this.trim(n);let h=0;for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++)this.tiles.get(c+p+"_"+(l+m))||h++;return h}ready(e){let t=this.h,n=t.gx+e.i*Qt,i=t.gz+e.j*Qt;for(let s of[-40,Qt+40])for(let a of[-40,Qt+40]){let o=Math.floor((n+s-t.gx)/2048)+"_"+Math.floor((i+a-t.gz)/2048);if(this.have.has(o)&&!this.sq.get(o))return!1}return!0}take(e){if(e.t==="square"){let t=yp(e.b);this.f.add(t),this.sq.set(e.k,t),this.water(e.k,t),this.dirty=!0}else e.t==="tile"?(this.busy--,this.want.delete(e.id),this.show(e.id,e.lod,e.r)):e.t==="lawn"?(this.lawnBusy=!1,this.lawnW=[e.x0,e.z0],!this.lawnT.value||this.lawnT.value.image.width!==e.n?this.lawnT.value=new Fn(e.A,e.n,e.n,vn,xn):this.lawnT.value.image.data=e.A,this.lawnT.value.needsUpdate=!0,this.lawnO.value.set(e.x0-this.O.x,e.z0-this.O.y,e.cell,e.n)):e.t==="err"&&(console.error("tile",e.of,e.e),e.of.t==="square"&&(this.sq.delete(e.of.k),setTimeout(()=>this.dirty=!0,3e3)),e.of.t==="tile"&&(this.busy--,this.want.delete(e.of.id)),e.of.t==="lawn"&&(this.lawnBusy=!1))}free(e){for(let t of e.m)this.root.remove(t),t.geometry.dispose()}show(e,t,n){let[i,s]=e.split("_").map(Number);if(Math.max(Math.abs(i-this.cx),Math.abs(s-this.cz))>this.cfg.tiles+1)return;let a=this.tiles.get(e),o=this.h,c=o.gx+i*Qt,l=o.gz+s*Qt,u={i,j:s,lod:t,m:[],wx:c,wz:l,T:n.T},f=this.m,h=(x,g,d)=>new Ce(x,g,d),p=(x,g,d,v)=>{let b=new $e(x,g);return b.position.set(c-this.O.x,0,l-this.O.y),b.castShadow=!!d,b.receiveShadow=!0,b.renderOrder=g===f.land?5:g===f.road?3:g===f.build?2:0,b.matrixAutoUpdate=!1,b.updateMatrix(),this.root.add(b),u.m.push(b),b};{let x=new rt;x.setAttribute("position",h(n.L.P,3)),x.setAttribute("normal",h(n.L.N,4,!0)),x.setAttribute("aL",h(n.L.L,4,!0)),x.setIndex(this.grid[t]),x.boundingSphere=new Kt(new ao(128,(n.L.lo+n.L.hi)/2,128),Math.hypot(128,128,(n.L.hi-n.L.lo)/2+2)),p(x,f.land)}if(n.R){let x=new rt;x.setAttribute("position",h(n.R.P,3)),x.setAttribute("normal",h(n.R.N,4,!0)),x.setAttribute("aU",h(n.R.U,3)),x.setAttribute("aR",h(n.R.A,4)),x.setIndex(h(n.R.I,1)),x.computeBoundingSphere(),p(x,f.road)}if(n.B){let x=new rt;x.setAttribute("position",h(n.B.P,3)),x.setAttribute("normal",h(n.B.N,4,!0)),x.setAttribute("uv",h(n.B.U,2)),x.setAttribute("aC",h(n.B.C,4)),x.setIndex(h(n.B.I,1)),x.computeBoundingSphere(),p(x,f.build,t===0)}if(n.W.length){let x=new rt;x.setAttribute("position",h(n.W,3)),x.computeBoundingSphere();let g=new ss(x,f.wire);g.position.set(c-this.O.x,0,l-this.O.y),this.root.add(g),u.m.push(g)}let m=n.T.length/6;if(m){let x=this.trees,g=new ki,d=new Float32Array(m*4),v=new Float32Array(m*2),b=new Float32Array(m);g.index=x.card.index;for(let S of["position","uv","normal"])g.attributes[S]=x.card.attributes[S];let y=1e9,M=-1e9;for(let S=0;S<m;S++){let _=S*6,E=n.T[_+5];d[S*4]=n.T[_]-c,d[S*4+1]=n.T[_+1],d[S*4+2]=n.T[_+2]-l,d[S*4+3]=n.T[_+3]/x.head[E].H,v[S*2]=n.T[_+4],v[S*2+1]=E,b[S]=S/m,y=Math.min(y,n.T[_+1]),M=Math.max(M,n.T[_+1]+30)}g.setAttribute("iA",new sn(d,4)),g.setAttribute("iB",new sn(v,2)),g.setAttribute("iK",new sn(b,1)),g.instanceCount=m,g.boundingSphere=new Kt(new ao(128,(y+M)/2,128),Math.hypot(140,140,(M-y)/2));let w=p(g,x.im);w.receiveShadow=!1,u.im=w,u.n=m}if(t===0){let x=u.solid=new Map,g=d=>{let v=Math.floor(d[0]/16)*1e5+Math.floor(d[1]/16);(x.get(v)||x.set(v,[]).get(v)).push(d)};for(let d=0;d<n.S.length;d+=5)g([n.S[d],n.S[d+1],n.S[d+2],n.S[d+3],n.S[d+4],5]);for(let d=0;d<n.T.length;d+=6)n.T[d+5]!==3&&g([n.T[d],n.T[d+2],n.T[d+3]*.017+.1,n.T[d+1],n.T[d+1]+n.T[d+3],0])}a&&this.free(a),this.tiles.set(e,u),this.fresh=!0}trim(e){let t=e.x+this.O.x,n=e.z+this.O.y;for(let f of this.tiles.values())if(f.im){let h=Math.hypot(Math.max(f.wx-t,t-f.wx-Qt,0),Math.max(f.wz-n,n-f.wz-Qt,0)),p=zu((h-280)/1220,0,1),m=1-.76*p*p*(3-2*p);f.im.geometry.instanceCount=Math.ceil(f.n*Math.min(1,m+.06)*this.cfg.trees)}if(!this.fresh&&Math.hypot(t-(this.tx??1e9),n-this.tz)<5)return;this.fresh=!1,this.tx=t,this.tz=n;let i=this.trees,s=i.near,a=i.kinfo.map(()=>[]);for(let f of this.tiles.values()){if(f.wx-s>t||f.wx+Qt+s<t||f.wz-s>n||f.wz+Qt+s<n)continue;let h=f.T;for(let p=0;p<h.length;p+=6){let m=(h[p]-t)**2+(h[p+2]-n)**2;m<s*s&&a[h[p+5]].push([m,h,p])}}let o=this._m||(this._m=new qe),c=this._q||(this._q=new It),l=this._p||(this._p=new ao),u=this._s||(this._s=new ao);i.kinfo.forEach(({B:f,L:h},p)=>{let m=a[p].sort((g,d)=>g[0]-d[0]),x=Math.min(i.cap,m.length);p<4&&(i.nr.value[p]=m.length>x?Math.min(s,Math.sqrt(m[x][0])):s);for(let g=0;g<x;g++){let[,d,v]=m[g];o.compose(l.set(d[v]-this.O.x,d[v+1],d[v+2]-this.O.y),c.setFromAxisAngle(St.DEFAULT_UP,d[v+4]),u.setScalar(d[v+3]/i.head[p].H)),f.setMatrixAt(g,o),h.setMatrixAt(g,o)}f.count=h.count=x,f.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0})}rebase(e,t){this.O.x+=e,this.O.y+=t,this.org.value.copy(this.O);for(let n of this.tiles.values())for(let i of n.m)i.position.set(n.wx-this.O.x,0,n.wz-this.O.y),i.updateMatrix();for(let[n,i]of this.waters){let s=this.sq.get(n);i.position.set(s.ox-this.O.x,0,s.oz-this.O.y),i.updateMatrix()}this.farM.position.set(this.h.gx-this.O.x,0,this.h.gz-this.O.y),this.farM.updateMatrix(),this.win.value.x-=e,this.win.value.z-=e,this.win.value.y-=t,this.win.value.w-=t,this.lawnW&&(this.lawnO.value.x=this.lawnW[0]-this.O.x,this.lawnO.value.y=this.lawnW[1]-this.O.y),this.fresh=!0}water(e,t){if(!t.wi.length)return;let n=t.wv.length/3,i=new Float32Array(n*3);for(let o=0;o<n;o++)i[o*3]=t.wv[o*3]/8,i[o*3+1]=t.base+t.wv[o*3+2]/32,i[o*3+2]=t.wv[o*3+1]/8;let s=new rt;s.setAttribute("position",new Ce(i,3)),s.setAttribute("normal",new Ce(i.map((o,c)=>c%3===1?1:0),3)),s.setIndex(new Ce(t.wi,1)),s.computeBoundingSphere();let a=new $e(s,this.m.water);a.renderOrder=4,a.position.set(t.ox-this.O.x,0,t.oz-this.O.y),a.updateMatrix(),this.root.add(a),this.waters.set(e,a)}far(){let e=this.fw,t=this.fh,n=new Float32Array(e*t*3),i=new Uint8Array(e*t*4),s=[];for(let l=0;l<t;l++)for(let u=0;u<e;u++){let f=l*e+u,h=(this.FC[f]&15)/15,p=this.FC[f]>>4;n[f*3]=u*128,n[f*3+1]=this.FH[f]/16-3+h*9,n[f*3+2]=l*128,i.set(p?[40,58,62,255]:[92-60*h,100-46*h,62-40*h,255],f*4),u<e-1&&l<t-1&&s.push(f,f+e,f+1,f+1,f+e,f+e+1)}let a=new rt;a.setAttribute("position",new Ce(n,3)),a.setAttribute("color",new Ce(i,4,!0)),a.setIndex(new Ce(new Uint32Array(s),1)),a.computeVertexNormals();let o=hn(new ht({vertexColors:!0,roughness:1}),"far",l=>{Object.assign(l.uniforms,{uWin:this.win}),l.vertexShader=le(le(l.vertexShader,"#include <common>","varying vec2 vF;"),"#include <begin_vertex>","vF = (modelMatrix * vec4(position, 1.0)).xz;"),l.fragmentShader=le(le(l.fragmentShader,"#include <common>","varying vec2 vF; uniform vec4 uWin;"),"#include <map_fragment>","if (vF.x > uWin.x + 4.0 && vF.y > uWin.y + 4.0 && vF.x < uWin.z - 4.0 && vF.y < uWin.w - 4.0) discard; diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.9));")});this.farM=new wt;let c=24;for(let l=0;l<t-1;l+=c)for(let u=0;u<e-1;u+=c){let f=[],h=1e9,p=-1e9;for(let g=l;g<Math.min(t-1,l+c);g++)for(let d=u;d<Math.min(e-1,u+c);d++){let v=g*e+d;f.push(v,v+e,v+1,v+1,v+e,v+e+1),h=Math.min(h,n[v*3+1]),p=Math.max(p,n[v*3+1])}let m=new rt;m.attributes=a.attributes,m.setIndex(new Ce(new Uint32Array(f),1)),m.boundingSphere=new Kt(new ao((u+c/2)*128,(h+p)/2,(l+c/2)*128),Math.hypot(c*91,(p-h)/2+20));let x=new $e(m,o);x.renderOrder=7,x.matrixAutoUpdate=!1,this.farM.add(x)}this.farM.position.set(this.h.gx,0,this.h.gz),this.farM.updateMatrix(),this.scene.add(this.farM)}mats(){this.grid=[4,8,16].map(u=>{let f=Qt/u,h=f+1,p=[];for(let x=0;x<f;x++)for(let g=0;g<f;g++){let d=x*h+g;p.push(d,d+h,d+1,d+1,d+h,d+h+1)}let m=(x,g)=>h*h+g*h+(g<2?x%h:Math.floor(x/h));for(let x=0;x<f;x++)for(let[g,d,v]of[[x,x+1,0],[x+1+f*h,x+f*h,1],[(x+1)*h,x*h,2],[x*h+f,(x+1)*h+f,3]])p.push(g,d,m(g,v),d,m(d,v),m(g,v));return new Ce(new Uint16Array(p),1)});let e=this.tex,t=this.org,n="vL = position; vW = (modelMatrix * vec4(position, 1.0)).xyz; vW.xz += uO; vN = normal;",i="vec3(0.36, 0.155, 0.075)",s="vec3 lawn(vec2 p, float cls, float tr, vec3 ga, float far) { vec3 m = meadow(p); float gl = dot(ga, vec3(0.33)) / 0.115; vec3 mow = mix(vec3(0.110, 0.190, 0.038), vec3(0.165, 0.215, 0.060), fbm3(p * 0.09)); vec3 c = mix(m, mow, smoothstep(0.2, 0.4, cls) * (1.0 - smoothstep(0.45, 0.6, cls)) * 0.8) * mix(gl, 1.0, 0.35 + 0.35 * far); vec3 leaf = mix(vec3(0.150, 0.092, 0.045), vec3(0.090, 0.085, 0.035), fbm3(p * 0.35 + 3.0)) * mix(gl, 1.0, 0.5); return mix(c, leaf, smoothstep(0.45, 0.8, tr + (fbm3(p * 0.13) - 0.5) * 0.5) * 0.85); }",a=hn(new ht({roughness:1}),"cland",u=>{Object.assign(u.uniforms,{uO:t,tG:{value:e.grass_d},tGn:{value:e.grass_n},tV:{value:e.grav_d},tA:{value:e.asph_d}}),u.vertexShader=le(le(u.vertexShader,"#include <common>","attribute vec4 aL; uniform vec2 uO; varying vec3 vL, vW, vN; varying vec4 vC;"),"#include <begin_vertex>",n+" vC = aL;");let f=le(u.fragmentShader,"#include <common>",`varying vec3 vL, vW, vN; varying vec4 vC; uniform sampler2D tG, tGn, tV, tA; ${ji} ${s} float tRough; vec3 tNor;`);f=le(f,"#include <map_fragment>",`vec3 wn = normalize(vN); float D = length(vViewPosition), sl = 1.0 - wn.y, far = smoothstep(14.0, 70.0, D); vec2 p = vW.xz, q = vL.xz; vec3 ga = texture2D(tG, q * 0.421875).rgb; vec3 col = lawn(p, vC.w, vC.x, ga, far); col = mix(col, ga * vec3(0.95, 0.92, 0.75), 0.18 * (1.0 - far));
        float brk = fbm3(p * 0.23) - 0.5; float clay = smoothstep(0.045, 0.12, sl + brk * 0.05) * (1.0 - 0.5 * vC.x); vec3 dt = texture2D(tV, q * 0.328125).rgb; col = mix(col, ${i} * (0.55 + dt.r * 1.9), clay * 0.8);
        float pv = smoothstep(0.42, 0.58, vC.y + brk * 0.1); vec3 as = texture2D(tA, q * 0.359375).rgb * (0.7 + 0.5 * fbm3(p * 0.05)) * 1.55; as *= 1.12; float ln = 1.0 - smoothstep(0.05, 0.05 + max(fwidth(p.x), 0.02), abs(fract(p.x / 2.75) - 0.5) * 2.75); float rw = step(0.5, fract(p.y / 17.0)) * step(0.12, fract(p.y / 8.5)) ; as = mix(as, vec3(0.62), ln * rw * 0.32 * smoothstep(0.75, 0.98, vC.y) * (1.0 - smoothstep(30.0, 90.0, D))); col = mix(col, as, pv); tRough = mix(0.96, 0.85, pv); diffuseColor.rgb = col;
        vec2 nn = texture2D(tGn, q * 0.421875).rg * 2.0 - 1.0; nn *= mix(1.0, 0.2, far) * (1.0 - pv * 0.7); tNor = normalize(wn + vec3(nn.x, 0.0, -nn.y) * 0.9);`),f=le(f,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),u.fragmentShader=le(f,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);")}),o=hn(new ht({roughness:1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-2}),"croad",u=>{Object.assign(u.uniforms,{uO:t,tA:{value:e.asph_d},tAn:{value:e.asph_n},tV:{value:e.grav_d},tG:{value:e.grass_d}}),u.vertexShader=le(le(u.vertexShader,"#include <common>","attribute vec3 aU; attribute vec4 aR; uniform vec2 uO; varying vec3 vL, vW, vN, vU; varying vec4 vR;"),"#include <begin_vertex>",n+" vU = aU; vR = vec4(aR.x / 10.0, aR.yz, aR.w / 255.0);");let f=le(u.fragmentShader,"#include <common>",`varying vec3 vL, vW, vN, vU; varying vec4 vR; uniform sampler2D tA, tAn, tV, tG; ${ji} ${s} float tRough; vec3 tNor; float band(float x, float c, float w, float aa) { return clamp((w + aa - abs(x - c)) / (2.0 * aa), 0.0, 1.0) * min(1.0, w / aa * 1.2); }`);f=le(f,"#include <map_fragment>",`
        vec2 p = vW.xz, q = vL.xz; float d = vU.x, sL = vU.y, j = vU.z, hw = vR.x, nL = floor(vR.y + 0.5), tyc = floor(vR.z + 0.5), curb = step(15.5, tyc), ty = tyc - curb * 16.0, li = smoothstep(0.55, 0.95, vR.w), ad = abs(d), aa = max(fwidth(d), 0.006), D = length(vViewPosition), far = smoothstep(14.0, 70.0, D);
        vec3 a1 = texture2D(tA, q * 0.359375).rgb, a2 = texture2D(tA, q * 0.0703125 + 0.4).rgb; vec4 n1 = texture2D(tAn, q * 0.359375); float big = fbm3(p * 0.06); vec3 col = a1 * (0.55 + 0.45 * a2 / 0.062) * vec3(1.06, 1.05, 1.08) * 1.45; col *= 0.78 + 0.45 * big; tRough = clamp(n1.b * 1.05, 0.35, 1.0);
        if (ty > 6.5) col = mix(col, vec3(dot(col, vec3(0.33))) * vec3(1.55, 1.5, 1.4), 0.55);
        float sh = ty > 6.5 ? hw - nL * 1.83 : 0.35, iw = hw - sh, lw = 2.0 * iw / max(nL, 1.0), x = (d + iw) / lw, lane = abs(fract(x) - 0.5) * lw, tr = exp(-pow((lane - 0.78) / 0.30, 2.0)) * li * step(ad, iw); if (ty < 4.5 || ty > 6.5) col *= 1.0 - 0.14 * tr;
        float ck = abs(vn(p * vec2(0.33, 0.29)) - 0.5) + abs(vn(p * 2.1 + 5.0) - 0.5) * 0.12; float crack = (1.0 - smoothstep(0.004, 0.012 + aa, ck)) * smoothstep(0.56, 0.68, big) * (1.0 - smoothstep(20.0, 60.0, D)); col *= 1.0 - 0.36 * crack;
        if (ty > 4.5 && ty < 5.5) { col = vec3(0.50, 0.48, 0.44) * (0.8 + 0.35 * big) * (0.85 + a1.r * 1.4); col *= 1.0 - 0.35 * (1.0 - smoothstep(0.02, 0.05, abs(fract(sL / 3.0) - 0.5) * 3.0)) * (1.0 - far); }
        // paint
        float wear = smoothstep(0.18, 0.55, vn(p * 5.0) * 0.45 + vn(p * 0.6) * 0.4 + n1.b * 0.35), dash = step(0.75, fract(sL / 12.2)), w = 0.0, y = 0.0, nr = floor(x + 0.5), at = (nr / max(nL, 1.0) * 2.0 - 1.0) * iw, inner = step(0.5, nr) * step(nr, nL - 0.5);
        if (ty > 0.5 && ty < 1.5) { y = band(ad, 0.13, 0.055, aa); w = band(ad, iw, 0.055, aa); }
        else if (ty > 1.5 && ty < 2.5 || ty > 6.5) { w = band(d, at, 0.06, aa) * inner * dash + band(d, iw, 0.07, aa); y = band(d, -iw, 0.07, aa); }
        else if (ty > 2.5 && ty < 3.5) { float mid = step(abs(nr - nL * 0.5), 0.1); y = band(ad, 0.13, 0.055, aa) ; w = band(d, at, 0.055, aa) * inner * dash * (1.0 - mid) + band(ad, iw, 0.055, aa); }
        else if (ty > 3.5 && ty < 4.5) { float mid = step(abs(ad - lw * 0.5), lw * 0.3); y = band(ad, lw * 0.5, 0.055, aa) + band(ad, lw * 0.5 - 0.24, 0.055, aa) * dash; w = band(d, at, 0.055, aa) * inner * dash * (1.0 - mid) + band(ad, iw, 0.055, aa); }
        w *= li; y *= li; float js = abs(j), two = 1.0 - step(1.5, ty) * step(ty, 2.5) - step(6.5, ty); if (ty < 6.5 && !(ty > 4.5)) w = max(w, band(js, 2.45, 0.27, max(fwidth(j), 0.01)) * step(ad, hw - 0.2) * (two > 0.5 ? step(0.2, d * sign(j)) : step(0.0, j)));
        col = mix(col, vec3(0.72, 0.72, 0.70), clamp(w, 0.0, 1.0) * wear * 0.9); col = mix(col, vec3(0.80, 0.56, 0.12), clamp(y, 0.0, 1.0) * wear * 0.9); tRough = mix(tRough, 0.55, clamp(w + y, 0.0, 1.0) * wear * 0.7);
        // past the edge: a kerb in town, a ragged edge elsewhere, then the verge
        float wob = (vn(p * 0.9) - 0.5) * 0.34 + (vn(p * 3.1) - 0.5) * 0.16, eg = smoothstep(hw - 0.05, hw + 0.05, ad + (curb > 0.5 ? 0.0 : wob)); vec3 ga = texture2D(tG, q * 0.421875).rgb, vg = lawn(p, 0.33, 0.1, ga, far), kc = vec3(0.46, 0.45, 0.42) * (0.85 + 0.3 * big); vec3 gr = mix(texture2D(tV, q * 0.328125).rgb * vec3(0.95, 0.72, 0.58), vg, smoothstep(0.2, 0.9, ad - hw + wob)); float ks = curb * (1.0 - smoothstep(0.30, 0.30 + aa, ad - hw)); gr = mix(mix(gr, vg, curb), kc, ks); col = mix(col, gr, eg); tRough = mix(tRough, 0.92, eg); diffuseColor.rgb = col;
        vec2 nn = n1.rg * 2.0 - 1.0; nn *= 1.0 - 0.7 * smoothstep(12.0, 60.0, D); tNor = normalize(normalize(vN) + vec3(nn.x, 0.0, -nn.y) * 0.5);`),f=le(f,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),u.fragmentShader=le(f,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);")}),c=hn(new ht({roughness:.9,side:cn}),"cbuild",u=>{u.vertexShader=le(le(u.vertexShader,"#include <common>","attribute vec4 aC; attribute vec2 uv; varying vec2 vU; varying vec3 vK; varying float vI; flat varying float vS;".replace("attribute vec2 uv; ","")),"#include <begin_vertex>","vU = uv; vK = aC.rgb / 255.0; vK *= vK; vI = aC.a; vS = fract(sin(dot(aC.rgb, vec3(12.98, 78.2, 37.7)) + floor(modelMatrix[3].x * 0.01)) * 437.5);");let f=le(u.fragmentShader,"#include <common>",`varying vec2 vU; varying vec3 vK; varying float vI; flat varying float vS; ${ji} float bR, bM; vec3 bE; float boxA(vec2 p, vec2 c, vec2 h, vec2 aa) { vec2 q = (h + aa * 0.5 - abs(p - c)) / aa; return clamp(q.x, 0.0, 1.0) * clamp(q.y, 0.0, 1.0); }`);f=le(f,"#include <map_fragment>",`
        int k = int(vI + 0.5); vec2 u = vU, aa = max(fwidth(u), vec2(0.004)); float D = length(vViewPosition), fine = 1.0 - smoothstep(18.0, 60.0, D); vec3 c = vK; bR = 0.88; bM = 0.0; bE = vec3(0.0); c *= 0.88 + 0.2 * fbm3(u * 0.35 + vS * 30.0); vec3 glass = vec3(0.020, 0.028, 0.036); float win = 0.0;
        if (k == 0 || k == 1 || k == 13 || k == 14 || k == 15) {
          if (k == 0 || k == 14) c *= 1.0 - 0.28 * fine * smoothstep(0.78, 0.98, fract(u.y / 0.17)); else { float rw = floor(u.y / 0.075); vec2 b = vec2(u.x / 0.21 + 0.5 * mod(rw, 2.0), u.y / 0.075); vec2 fb = fract(b); float mo = max(smoothstep(0.93, 0.97, fb.x), smoothstep(0.82, 0.9, fb.y)); c = mix(c * (0.78 + 0.5 * hash2(floor(b))), vec3(0.42, 0.39, 0.35), mo * 0.75 * fine); }
          float P = k == 15 ? 4.0 : 3.1, H = k == 15 ? 3.6 : 2.85; vec2 id = floor(vec2(u.x / P, u.y / H)), l = vec2(u.x - (id.x + 0.5) * P, u.y - id.y * H); float on = step(0.0, u.y) * step(hash2(id + vS * 91.0), k == 15 ? 0.95 : 0.74); if (k > 12 && k < 15) on *= step(0.5, id.y); vec2 hs = k == 15 ? vec2(1.25, 0.95) : vec2(0.52, 0.72); float fr = boxA(l, vec2(0.0, 1.62), hs + 0.10, aa) * on; win = boxA(l, vec2(0.0, 1.62), hs, aa) * on; float mu = max(1.0 - smoothstep(0.02, 0.02 + aa.x, abs(l.x)), 1.0 - smoothstep(0.02, 0.02 + aa.y, abs(l.y - 1.62))); c = mix(c, vec3(0.70), fr); win *= 1.0 - mu * 0.8;
          float sh = (boxA(l, vec2(hs.x + 0.30, 1.62), vec2(0.17, hs.y + 0.04), aa) + boxA(l, vec2(-hs.x - 0.30, 1.62), vec2(0.17, hs.y + 0.04), aa)) * on * step(0.45, vS) * (k == 15 ? 0.0 : 1.0); c = mix(c, vS > 0.8 ? vec3(0.02, 0.05, 0.03) : vS > 0.62 ? vec3(0.03, 0.035, 0.05) : vec3(0.10, 0.02, 0.015), sh);
        } else if (k == 2) { float rw = floor(u.y / 0.15); c *= 0.72 + 0.45 * hash2(vec2(floor(u.x / 0.32 + mod(rw, 2.0) * 0.5), rw)) * fine + 0.2 * (1.0 - fine); c *= 1.0 - 0.3 * fine * smoothstep(0.8, 1.0, fract(u.y / 0.15)); bR = 0.95;
        } else if (k == 3) { c *= 0.8 + 0.35 * fbm3(u * 1.7); bR = 0.95;
        } else if (k == 4) { float sg = floor(u.x / 11.0), op = step(0.35, hash2(vec2(sg, vS * 77.0))); vec2 l = vec2(mod(u.x, 11.0) - 5.5, u.y); win = boxA(l, vec2(0.0, 1.55), vec2(5.0, 1.35), aa) * op; float mu = 1.0 - smoothstep(0.035, 0.035 + aa.x, abs(fract(u.x / 1.6) - 0.5) * 1.6); win *= 1.0 - mu; c = mix(c, vec3(0.05), mu * boxA(l, vec2(0.0, 1.55), vec2(5.0, 1.35), aa) * op); vec3 aw = 0.5 + 0.5 * cos(6.283 * (hash2(vec2(sg, vS * 13.0)) + vec3(0.0, 0.33, 0.67))); c = mix(c, aw * aw * 0.55, boxA(l, vec2(0.0, 3.55), vec2(4.2, 0.42), aa) * op); c = mix(c, c * 0.65, boxA(l, vec2(0.0, 4.75), vec2(5.6, 0.10), aa));
        } else if (k == 5) { vec2 g = vec2(u.x / 1.55, u.y / 3.7), id = floor(g), l = fract(g); float mu = max(1.0 - smoothstep(0.03, 0.03 + aa.x / 1.55, min(l.x, 1.0 - l.x)), 1.0 - smoothstep(0.02, 0.02 + aa.y / 3.7, min(l.y, 1.0 - l.y))); float sp = step(l.y, 0.24); c = mix(c * (0.55 + 0.35 * hash2(id + vS)), c * 1.25 + 0.03, sp * 0.6); c = mix(c, vec3(0.30, 0.31, 0.32), mu * (1.0 - smoothstep(120.0, 400.0, D))); bR = mix(0.10, 0.4, mu); bM = 0.72 * (1.0 - mu);
        } else if (k == 6) { c *= 0.84 + 0.2 * smoothstep(0.2, 0.5, abs(fract(u.x / 0.3) - 0.5)) * fine + 0.1 * (1.0 - fine); vec2 l = vec2(mod(u.x, 9.0) - 4.5, u.y); float dr = boxA(l, vec2(0.0, 1.9), vec2(1.5, 1.6), aa) * step(0.4, hash2(vec2(floor(u.x / 9.0), vS * 31.0))); c = mix(c, vec3(0.50, 0.50, 0.48) * (0.8 + 0.2 * step(0.5, fract(u.y / 0.5))), dr); bR = 0.6; bM = 0.15;
        } else if (k == 7) { vec2 P = vec2(3.6, 3.05), id = floor(u / P), l = vec2(u.x - (id.x + 0.5) * P.x, u.y - id.y * P.y); float bal = step(0.66, hash2(vec2(id.x, vS * 19.0))) * step(0.0, u.y); win = max(boxA(l, vec2(0.0, 1.6), vec2(0.72, 0.75), aa) * (1.0 - bal), boxA(l, vec2(0.0, 1.25), vec2(1.25, 1.15), aa) * bal) * step(0.0, u.y); c = mix(c, vec3(0.62), (boxA(l, vec2(0.0, 1.6), vec2(0.82, 0.85), aa) * (1.0 - bal)) * step(0.0, u.y)); float rl = boxA(l, vec2(0.0, 0.55), vec2(1.45, 0.5), aa) * bal * step(0.45, fract(u.x / 0.16)); c = mix(c, vec3(0.03), rl * fine); win *= 1.0 - rl * 0.9; c *= 1.0 - 0.18 * (1.0 - smoothstep(0.05, 0.05 + aa.y, abs(l.y)));
        } else if (k == 9) { c *= 1.0 - 0.25 * fine * smoothstep(0.93, 0.98, fract(u.y / 0.55)) - 0.12 * fine * smoothstep(0.93, 0.98, fract(u.x / 0.62)); bR = 0.6;
        } else if (k == 10) { c *= 0.78 + 0.35 * fbm3(u * vec2(0.6, 1.9)); bR = 0.92;
        } else if (k == 11) { float l = mod(u.y, 3.2); win = step(1.15, l) * step(l, 2.75) * step(0.0, u.y); glass = vec3(0.012); c *= 0.9; c = mix(c, c * 0.8, 1.0 - smoothstep(0.2, 0.3, abs(fract(u.x / 9.0) - 0.5) * 9.0)); if (win > 0.5 && abs(fract(u.x / 9.0) - 0.5) * 9.0 < 0.3) win = 0.0; 
        } else if (k == 12) { bE = vK * 5.0; }
        if (k != 11) { c = mix(c, glass, win); bR = mix(bR, 0.06, win); bM = mix(bM, 0.25, win); } else c = mix(c, glass, win); diffuseColor.rgb = c;`),f=le(le(f,"#include <roughnessmap_fragment>","roughnessFactor = bR;"),"#include <metalnessmap_fragment>","metalnessFactor = bM;"),f=le(f,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),u.fragmentShader=le(f,"#include <emissivemap_fragment>","totalEmissiveRadiance += bE;")}),l=hn(new ht({color:1847084,roughness:.07,metalness:0,envMapIntensity:1.3}),"cwater",u=>{Object.assign(u.uniforms,{uO:t,uT:Yt.time}),u.vertexShader=le(le(u.vertexShader,"#include <common>","uniform vec2 uO; varying vec2 vQ;"),"#include <begin_vertex>","vQ = (modelMatrix * vec4(position, 1.0)).xz + uO;"),u.fragmentShader=le(le(u.fragmentShader,"#include <common>",`varying vec2 vQ; uniform float uT; ${ji}`),"#include <normal_fragment_maps>","{ vec2 q = vQ * 0.55; float e = 0.35, t = uT * 0.35, D = length(vViewPosition), k = 0.10 * (1.0 - smoothstep(60.0, 500.0, D)) + 0.02; float a = vn(q + t) + vn(q * 2.3 - t), b = vn(q + vec2(e, 0.0) + t) + vn((q + vec2(e, 0.0)) * 2.3 - t), c = vn(q + vec2(0.0, e) + t) + vn((q + vec2(0.0, e)) * 2.3 - t); normal = normalize((viewMatrix * vec4(normalize(vec3((a - b) * k, 1.0 * e, (a - c) * k)), 0.0)).xyz); }")});this.m={land:a,road:o,build:c,water:l,wire:new Ni({color:789518,transparent:!0,opacity:.8})}}};var li=Uint8Array,sa=Uint16Array,ty=Int32Array,_p=new li([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Mp=new li([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ny=new li([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wp=function(r,e){for(var t=new sa(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new ty(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Sp=wp(_p,2),Ep=Sp.b,iy=Sp.r;Ep[28]=258,iy[258]=28;var Tp=wp(Mp,0),sy=Tp.b,rw=Tp.r,Bu=new sa(32768);for(Nt=0;Nt<32768;++Nt)us=(Nt&43690)>>1|(Nt&21845)<<1,us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,Bu[Nt]=((us&65280)>>8|(us&255)<<8)>>1;var us,Nt,co=(function(r,e,t){for(var n=r.length,i=0,s=new sa(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new sa(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new sa(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var l=i<<4|r[i],u=e-r[i],f=a[r[i]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Bu[f]>>c]=l}else for(o=new sa(n),i=0;i<n;++i)r[i]&&(o[i]=Bu[a[r[i]-1]++]>>15-r[i]);return o}),lo=new li(288);for(Nt=0;Nt<144;++Nt)lo[Nt]=8;var Nt;for(Nt=144;Nt<256;++Nt)lo[Nt]=9;var Nt;for(Nt=256;Nt<280;++Nt)lo[Nt]=7;var Nt;for(Nt=280;Nt<288;++Nt)lo[Nt]=8;var Nt,Ap=new li(32);for(Nt=0;Nt<32;++Nt)Ap[Nt]=5;var Nt;var ry=co(lo,9,1);var ay=co(Ap,5,1),Ou=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},Ti=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},ku=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},oy=function(r){return(r+7)/8|0},cy=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new li(r.subarray(e,t))};var ly=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ai=function(r,e,t){var n=new Error(e||ly[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Ai),!t)throw n;return n},hy=function(r,e,t,n){var i=r.length,s=n?n.length:0,a=i*8,o=!t,c=e.i,l=o||c!=2,u=e.f||0,f=e.p||0,h=e.b||0,p=e.l,m=e.d,x=e.m,g=e.n;if(!i||u&&!p)return o?new li(0):t.subarray(0,e.b||0);o&&(t=new li(i*3));var d=function(ge){var xe=t.length;if(ge>xe){var Ut=new li(Math.max(xe*2,ge));Ut.set(t),t=Ut}};do{if(!p){u=Ti(r,f,1);var v=Ti(r,f+1,3);if(f+=3,v)if(v==1)p=ry,m=ay,x=9,g=5;else if(v==2){var w=Ti(r,f,31)+257,S=Ti(r,f+10,15)+4,_=w+Ti(r,f+5,31)+1;f+=14;for(var E=new li(_),A=new li(19),C=0;C<S;++C)A[ny[C]]=Ti(r,f+C*3,7);f+=S*3;for(var F=Ou(A),L=(1<<F)-1,I=co(A,F,1),C=0;C<_;){var O=I[Ti(r,f,L)];f+=O&15;var b=O>>4;if(b<16)E[C++]=b;else{var V=0,W=0;for(b==16?(W=3+Ti(r,f,3),f+=2,V=E[C-1]):b==17?(W=3+Ti(r,f,7),f+=3):b==18&&(W=11+Ti(r,f,127),f+=7);W--;)E[C++]=V}}var ee=E.subarray(0,w),N=E.subarray(w);x=Ou(ee),g=Ou(N),p=co(ee,x,1),m=co(N,g,1)}else Ai(1);else{var b=oy(f)+4,y=r[b-4]|r[b-3]<<8,M=b+y;if(M>i){c&&Ai(0);break}l&&d(h+y),t.set(r.subarray(b,Math.min(M,b+t.length-h)),h),e.b=h+=y,e.p=f=M*8,e.f=u;continue}if(f>a){c&&Ai(0);break}}l&&d(h+131072);for(var Y=(1<<x)-1,te=(1<<g)-1,me=f;;me=f){var V=p[ku(r,f)&Y],ve=V>>4;if(f+=V&15,f>a){c&&Ai(0);break}if(V||Ai(2),ve<256)t[h++]=ve;else if(ve==256){me=f,p=null;break}else{var Qe=ve-254;if(ve>264){var C=ve-257,Ye=_p[C];Qe=Ti(r,f,(1<<Ye)-1)+Ep[C],f+=Ye}var Je=m[ku(r,f)&te],Z=Je>>4;Je||Ai(3),f+=Je&15;var N=sy[Z];if(Z>3){var Ye=Mp[Z];N+=ku(r,f)&(1<<Ye)-1,f+=Ye}if(f>a){c&&Ai(0);break}l&&d(h+131072);var ie=h+Qe;if(h<N){var ye=s-N,Ne=Math.min(N,ie);for(ye+h<0&&Ai(3);h<Ne;++h)t[h]=n[ye+h]}for(;h<ie;++h)t[h]=t[h-N]}}e.l=p,e.p=me,e.b=h,e.f=u,p&&(u=1,e.m=x,e.d=m,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&o?cy(t,0,h):t.subarray(0,h)};var uy=new li(0);var fy=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Ai(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},dy=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function Sl(r,e){var t=fy(r),n=r.length-t-8,i=dy(r);return(n<0||i>n*1032)&&Ai(6,"invalid gzip data"),hy(r.subarray(t,-8),{i:2},e&&e.out||new li(i),e&&e.dictionary)}var py=typeof TextDecoder<"u"&&new TextDecoder,my=0;try{py.decode(uy,{stream:!0}),my=1}catch{}var gy=(r,e,t)=>r<e?e:r>t?t:r,xy=r=>[r>>16&255,r>>8&255,r&255],ra=r=>xy(r).map(e=>Math.round(Math.pow(e/255,2.2)*255)),Mt={ccpd:{full:"Cobb County Police Department",level:"County",p:[15790578,1522298,13214010,null,null],ink:"#173a7a",text:"COBB COUNTY POLICE",body:["suv","sedan"],call:"Cobb County"},ccso:{full:"Cobb County Sheriff\u2019s Office",level:"County",p:[1118740,1118740,13148746,null,1118740],ink:"#f4d584",text:"COBB SHERIFF",body:["suv"],call:"Sheriff"},mpd:{full:"Marietta Police Department",level:"Cities",p:[1316379,1316379,8226962,15659248,15659248],ink:"#14161b",text:"MARIETTA POLICE",body:["sedan","suv"],call:"Marietta"},spd:{full:"Smyrna Police Department",level:"Cities",p:[15527661,15527661,1923907,null,null],ink:"#1d5b43",text:"SMYRNA POLICE",body:["suv","sedan"],call:"Smyrna"},kpd:{full:"Kennesaw Police Department",level:"Cities",p:[9278616,1842978,1842978,null,null],ink:"#111315",text:"KENNESAW POLICE",body:["sedan","suv"],call:"Kennesaw"},acpd:{full:"Acworth Police Department",level:"Cities",p:[1385279,1385279,15132906,null,null],ink:"#f2f4f6",text:"ACWORTH POLICE",body:["suv"],call:"Acworth"},aupd:{full:"Austell Police Department",level:"Cities",p:[15856110,15856110,10691615,null,null],ink:"#a3241f",text:"AUSTELL POLICE",body:["sedan"],call:"Austell"},pspd:{full:"Powder Springs Police Department",level:"Cities",p:[15790322,4599918,4599918,null,null],ink:"#46306e",text:"POWDER SPRINGS POLICE",body:["suv"],call:"Powder Springs"},ksu:{full:"Kennesaw State University Police",level:"Campuses and schools",p:[1513498,1513498,14855724,null,null],ink:"#f0be3c",text:"UNIVERSITY POLICE",body:["suv"],call:"KSU"},life:{full:"Life University Police",level:"Campuses and schools",p:[15790574,2976568,2976568,null,null],ink:"#2d6b38",text:"CAMPUS POLICE",body:["sedan"],call:"Life University"},ccsd:{full:"Cobb County School District Police",level:"Campuses and schools",p:[15922164,4161460,4161460,null,null],ink:"#1f5d92",text:"SCHOOL POLICE",body:["suv"],call:"Cobb Schools"},gsp:{full:"Georgia State Patrol",level:"State and task force",p:[11120563,1847125,11821854,null,1847125],ink:"#1c2f55",text:"STATE PATROL",body:["sedan"],call:"State Patrol"},gbi:{full:"Georgia Bureau of Investigation",level:"State and task force",p:[987412,987412,987412,null,null],ink:"#fff",text:"",body:["sedan","suv"],call:"GBI",plain:!0},mcs:{full:"Marietta-Cobb-Smyrna Organized Crime Unit",level:"State and task force",p:[2369580,2369580,2369580,null,null],ink:"#fff",text:"",body:["suv"],call:"MCS Task Force",plain:!0}},Hu=[14277597,1842721,8159878,3227727,7215642,15263456,3096371,9206366,2110543,4869456],Vu=["silver","black","gray","blue","red","white","green","tan","blue","gray"],El=class{async load(e){let t=new Uint8Array(await(await fetch(e("fleet.bin"))).arrayBuffer());t[0]===31&&t[1]===139&&(t=Sl(t));let n=t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength),i=new DataView(n),s=i.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,s))),o=8+s,c={};for(let[l,u]of Object.entries(a.meshes)){let f=new Int16Array(n.slice(o+u.pos,o+u.pos+u.n*6)),h=new Float32Array(u.n*3),p=new Int8Array(n.slice(o+u.nrm,o+u.nrm+u.n*3));for(let m=0;m<u.n;m++){for(let x=0;x<3;x++)h[m*3+x]=u.ctr[x]+f[m*3+x]/32767*u.ext[x];h[m*3]*=-1,h[m*3+2]*=-1,p[m*3]*=-1,p[m*3+2]*=-1}c[l]={P:h,N:p,C:new Uint8Array(n.slice(o+u.col,o+u.col+u.n*3)),K:new Uint8Array(n.slice(o+u.part,o+u.part+u.n)),A:new Uint8Array(n.slice(o+u.ao,o+u.ao+u.n)),I:u.wide?new Uint32Array(n.slice(o+u.idx,o+u.idx+u.m*4)):new Uint32Array(new Uint16Array(n.slice(o+u.idx,o+u.idx+u.m*2)))}}this.raw=c,this.bodies={};for(let l of["sedan","suv","cross"])this.bodies[l]=this.split(c,l);return this.geo=new Map,this.mat=this.material(!1),this.matOn=this.material(!0),this.glass=new ht({color:461067,roughness:.04,metalness:.1,transparent:!0,opacity:.72,envMapIntensity:1.5,depthWrite:!1,blending:Wr,blendSrcAlpha:As,blendDstAlpha:As}),this.ghost=new Yn({colorWrite:!1,depthWrite:!1}),this.decals=new Map,this}split(e,t){let n=e[t+".L0"],i=[],s=0,a=0;for(let g=0;g<n.K.length;g++)n.K[g]===3&&(s=Math.max(s,n.P[g*3+1]/2),a=Math.max(a,n.P[g*3+2]));a-=s;let o=9,c=0;for(let g=0;g<n.K.length;g++)if(n.K[g]===3){let d=Math.abs(n.P[g*3]);o=Math.min(o,d),c=Math.max(c,d)}let l=(o+c)/2;for(let[g,d]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.push(new k(l*d,s,a*g));let u=(g,d)=>{let v=Math.abs(g.P[d*3]),b=g.P[d*3+1]-s,y=Math.abs(g.P[d*3+2])-a;return b*b+y*y<=(s+.004)**2&&v>o-.12&&v<c+.02&&g.K[d]!==1},f={w:i,R:s,lv:[]};for(let g of["L0","L1","L2"]){let d=e[t+"."+g],v=[],b=[];for(let y=0;y<d.I.length;y+=3){let[M,w,S]=[d.I[y],d.I[y+1],d.I[y+2]];u(d,M)&&u(d,w)&&u(d,S)?d.P[M*3]>0&&d.P[M*3+2]>0&&b.push(M,w,S):v.push(M,w,S)}f.lv.push({g:d,body:v,wh:b})}let h=n,p=0;for(let g=0;g<h.K.length;g++)h.K[g]===1&&Math.abs(h.P[g*3+2]+.1)<.75&&Math.abs(h.P[g*3+1]-s*2.1)<.13&&(p=Math.max(p,Math.abs(h.P[g*3])));f.side=p;let m=0,x=0;for(let g=0;g<h.K.length;g++)m=Math.max(m,h.P[g*3+1]),x=Math.max(x,Math.abs(h.P[g*3+2]));return f.top=m,f.half=x,f}paintOf(e,t,n,i,s,a){let o=Mt[e];if(!o)return ra(Hu[+e]);let[c,l,u,f,h]=o.p,p=i/t.top,m=Math.abs(a)>.45;return f&&m&&Math.abs(s+.1)<.86&&p>.2&&p<.74?ra(f):h!==null&&p>.86?ra(h):m&&p<.4?ra(l):m&&p<.44?ra(u):ra(c)}get(e,t,n){let i=e+n+t;if(this.geo.has(i))return this.geo.get(i);let s=this.bodies[e],{g:a,body:o,wh:c}=s.lv[n],l=e+n,u=!!Mt[t],f=this.geo.get("s"+l);f||this.geo.set("s"+l,f={p:new Ce(a.P,3),n:new Ce(a.N,3,!0),k:new Ce(new Uint8Array([...a.K].flatMap((g,d)=>[g,a.A[d]])),2),i:new Ce(new Uint32Array(o),1),w:new Ce(new Uint32Array(c),1)});let h=a.C.slice();for(let g=0;g<a.K.length;g++)a.K[g]===1&&h.set(this.paintOf(t,s,a.P[g*3],a.P[g*3+1],a.P[g*3+2],a.N[g*3]/127),g*3);let p=g=>{let d=new rt;return d.setAttribute("position",f.p),d.setAttribute("normal",f.n),d.setAttribute("color",m),d.setAttribute("aK",f.k),d.setIndex(g),d.boundingSphere=new Kt(new k(0,.8,0),2.8),d},m=new Ce(h,3,!0),x={body:p(f.i),wheel:p(f.w)};return this.geo.set(i,x),x}material(e){return hn(new Un({vertexColors:!0,roughness:.5,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),"fleet"+e,t=>{Object.assign(t.uniforms,{uT:Yt.time}),t.vertexShader=le(le(t.vertexShader,"#include <common>","attribute vec2 aK; varying vec2 vK; varying float vX;"),"#include <begin_vertex>","vK = aK; vX = position.x;");let n=le(t.fragmentShader,"#include <common>","varying vec2 vK; varying float vX; uniform float uT; int kp;");n=le(n,"#include <map_fragment>","kp = int(vK.x + 0.5); if (kp == 5) diffuseColor.rgb *= 0.35;"),n=le(n,"#include <roughnessmap_fragment>","roughnessFactor = kp == 1 ? 0.38 : kp == 2 ? 0.05 : kp == 3 ? 0.9 : kp == 6 ? 0.28 : kp == 8 ? 0.55 : 0.35;"),n=le(n,"#include <metalnessmap_fragment>","metalnessFactor = kp == 6 ? 0.9 : kp == 1 ? 0.25 : 0.0;"),n=le(n,"#include <lights_physical_fragment>","if (kp != 1 && kp != 2 && kp != 5 && kp != 4) material.clearcoat = 0.0; material.diffuseColor *= 0.45 + 0.55 * vK.y / 255.0;"),n=le(n,"#include <emissivemap_fragment>",`if (kp == 4) totalEmissiveRadiance += vec3(1.0, 0.95, 0.85) * 1.8; if (kp == 5) totalEmissiveRadiance += vec3(0.9, 0.03, 0.02) * 0.9; if (kp == 9) { ${e?"float s = 0.5 + 0.5 * sin(uT * 4.488 + (vX > 0.0 ? 0.0 : 3.14159)); totalEmissiveRadiance += vec3(0.05, 0.22, 1.0) * (1.6 + 5.0 * s * s * (3.0 - 2.0 * s));":"totalEmissiveRadiance += vec3(0.01, 0.03, 0.10);"} }`),t.fragmentShader=n.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")})}decal(e){let t=this.decals.get(e);if(t)return t;let n=Mt[e],i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.fillStyle=n.ink,s.textAlign="center",s.textBaseline="middle";let a=n.text.split(" "),o=n.text.length>12,c=o?[a.slice(0,-1).join(" "),a[a.length-1]]:[n.text],l=(f,h,p)=>{do s.font=`italic 900 ${p}px Sw, Arial Black, sans-serif`,p-=3;while(s.measureText(f).width>492&&p>12);s.fillText(f,256,h)};o?(l(c[0],30,44),l(c[1],88,82)):l(c[0],64,96);let u=new Ss(i);return u.colorSpace=Xt,u.anisotropy=4,this.decals.set(e,t=new ht({map:u,transparent:!0,alphaTest:.05,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:!1})),t}async warm(){let e=[];for(let t of["sedan","suv","cross"])for(let n of[0,1,2])e.push(()=>this.get(t,"0",n));for(let t of Object.keys(Mt)){Mt[t].plain||e.push(()=>this.decal(t));for(let n of Mt[t].body)for(let i of[0,1,2])e.push(()=>this.get(n,t,i))}for(let t=1;t<Hu.length;t++)for(let n of["sedan","suv","cross"])for(let i of[0,1,2])e.push(()=>this.get(n,String(t),i));for(let t of e){let n=performance.now();t(),await new Promise(i=>setTimeout(i,performance.now()-n>6?24:4))}}random(){return{body:["sedan","suv","cross","sedan"][Math.random()*4|0],key:String(Math.random()*Hu.length|0)}}make(e,t){return new Gu(this,e,t)}},vy=r=>r._bar||(r._bar=(()=>{let e=r.raw["police.L0"],t=new rt,n=e.C;t.setAttribute("position",new Ce(e.P,3)),t.setAttribute("normal",new Ce(e.N,3,!0)),t.setAttribute("color",new Ce(n,3,!0)),t.setAttribute("aK",new Ce(new Uint8Array([...e.K].flatMap((s,a)=>[s,e.A[a]])),2));let i=[];for(let s=0;s<e.I.length;s+=3)e.P[e.I[s]*3+1]>1.3&&i.push(e.I[s],e.I[s+1],e.I[s+2]);return t.setIndex(i),t})()),Gu=class{constructor(e,t,n){this.F=e,this.body=t,this.key=n,this.cop=!!Mt[n];let i=this.b=e.bodies[t];this.root=new wt,this.root.rotation.order="YXZ",this.lv=-1,this.m=new $e(e.get(t,n,1).body,e.mat),this.m.receiveShadow=!0,this.sh=new $e(e.get(t,n,2).body,e.ghost),this.sh.castShadow=!0;let s=e.raw[t+".L0g"],a=e._g||(e._g={});if(!a[t]){let o=a[t]=new rt;o.setAttribute("position",new Ce(s.P,3)),o.setAttribute("normal",new Ce(s.N,3,!0)),o.setIndex(new Ce(s.I,1))}if(this.g=new $e(a[t],e.glass),this.g.renderOrder=2,this.root.add(this.m,this.sh,this.g),this.w=i.w.map(o=>{let c=new $e(e.get(t,n,1).wheel,e.mat),l=new wt;l.position.copy(o);let u=new wt,f=new wt;if(f.position.set(-i.w[0].x,-i.w[0].y,-i.w[0].z),f.add(c),u.add(f),o.x<0){let h=new wt;h.rotation.y=Math.PI,h.add(u),l.add(h)}else l.add(u);return this.root.add(l),{piv:l,spin:u,q:c,s:o.x<0?-1:1}}),this.cop&&(this.bar=new $e(vy(e),e.mat),this.bar.position.set(0,i.top-1.5,t==="suv"?-.12:0),Mt[n].plain&&(this.bar.scale.set(.62,.7,.8),this.bar.position.set(0,i.top-1.62,t==="suv"?1.02:.7)),this.root.add(this.bar),Mt[n].text)){let o=e._pl||(e._pl=new Nn(1.62,.4));for(let c of[1,-1]){let l=new $e(o,e.decal(n));l.position.set(c*(i.side+.012),i.R*2.13,-.12),l.rotation.y=c*Math.PI/2,l.rotation.order="YXZ",l.rotation.x=-.06,l.receiveShadow=!0,this.root.add(l),(this.dec||=[]).push(l)}}this.ang=0,this.hurt=0}lights(e){this.bar&&(this.bar.material=e?this.F.matOn:this.F.mat)}set(e,t,n,i,s,a,o,c,l){this.root.position.set(e,t,n),this.root.rotation.set(s,i,a),this.ang+=c/this.b.R;let u=l<24?0:l<75?1:2;if(u!==this.lv){this.lv=u;let f=this.F.get(this.body,this.key,u);this.m.geometry=this.own?this.own[u]:f.body;for(let h of this.w)h.q.geometry=f.wheel;if(this.g.visible=u===0,this.dec)for(let h of this.dec)h.visible=u<2}this.w.forEach((f,h)=>{f.piv.rotation.y=h<2?o:0,f.spin.rotation.x=this.ang*f.s})}dent(e,t,n,i,s){let a=gy((s-1.5)/14,0,1);if(a<=0)return;this.hurt+=a,this.own||(this.own=[0,1,2].map(l=>{let u=this.F.get(this.body,this.key,l).body,f=u.clone();return f.setIndex(u.index),f.setAttribute("aK",u.attributes.aK),f.setAttribute("color",u.attributes.color.clone()),f}));let o=.06+.3*a,c=Math.random()*6;for(let l of this.own){let u=l.attributes.position,f=l.attributes.color,h=l.attributes.normal;for(let p=0;p<u.count;p++){let m=u.getX(p),x=u.getY(p),g=u.getZ(p),d=(m-e)/.8,v=(x-.6)/.6,b=(g-t)/1,y=d*d+v*v+b*b;if(y>=1)continue;let M=(1-y)*(1-y),w=.6+.4*Math.sin(m*9+c)*Math.sin(g*8+x*11+c);u.setXYZ(p,m+n*o*M*w,x-o*.15*M*w,g+i*o*M*w);let S=1-.5*M*a;f.setXYZ(p,f.getX(p)*S,f.getY(p)*S,f.getZ(p)*S),h.setXYZ(p,h.getX(p)+Math.sin(m*13+c)*M*.5,h.getY(p),h.getZ(p)+Math.sin(g*12+c)*M*.5)}u.needsUpdate=f.needsUpdate=h.needsUpdate=!0}this.m.geometry=this.own[Math.max(0,this.lv)]}repair(){this.own&&(this.own.forEach(e=>e.dispose()),this.own=null),this.hurt=0,this.lv=-1}free(){this.repair(),this.root.removeFromParent()}};var Wt=(r,e,t)=>r<e?e:r>t?t:r,ho=r=>Math.atan2(Math.sin(r),Math.cos(r)),bn=Math.random;var ar=(r,e)=>{let t=r.cum||(r.cum=[]);if(t[e])return t[e];let n=r.P.at[e],i=r.P.len[e],s=new Float32Array(i);for(let a=1;a<i;a++)s[a]=s[a-1]+Math.hypot(r.X[n+a]-r.X[n+a-1],r.Z[n+a]-r.Z[n+a-1]);return t[e]=s},Pp=(r,e,t,n=0)=>{let i=r.P,s=i.lanes[e],a=i.hw[e];if(i.f[e]&ci.ONE){let u=(a*2-.7)/Math.max(1,s);return(n%Math.max(1,s)+.5)*u-a+.35}let c=Math.max(1,Math.floor(s/2)),l=(a-.35)/Math.max(1,s/2);return t*(a-.35-l*(n%c+.5))},uo=class{constructor(e,t,n,i,s,a=0){this.G=e,this.q=[{c:t,p:n,dir:s}],this.s=i,this.k=a}get cur(){return this.q[0]}ok(){return this.q.length&&this.G.slots[this.cur.c.slot]===this.cur.c}next(e,t){let n=e.c.P,i=e.dir>0?n.b[e.p]:n.a[e.p],s=n.len[e.p],a=n.at[e.p],o=e.dir>0?a+s-1:a,c=e.dir>0?o-1:o+1,l=e.c.X[o]-e.c.X[c],u=e.c.Z[o]-e.c.Z[c],f=Math.hypot(l,u)||1;if(this.plan?.length){for(;this.plan.length;){let x=this.plan.shift();if(x.from===i&&this.G.slots[x.c.slot]===x.c)return x}if(t)return null}let h=[],p=0;for(let x of this.G.arms(i)){if(x.c===e.c&&x.p===e.p)continue;let g=x.c.P,d=g.f[x.p];if(g.c[x.p]===8||d&ci.TUNNEL||d&ci.ONE&&x.e===1)continue;let v=x.e?g.at[x.p+1]-1:g.at[x.p],b=x.e?v-1:v+1,y=x.c.X[b]-x.c.X[v],M=x.c.Z[b]-x.c.Z[v],w=(l*y+u*M)/(f*(Math.hypot(y,M)||1));if(w<-.75)continue;let S=this.straight?Math.pow(Math.max(.02,w+.8),8)*(9-g.c[x.p]):Math.pow(Math.max(.05,w+.9),3)*(9.5-g.c[x.p]);p+=S,h.push([S,{c:x.c,p:x.p,dir:x.e?-1:1}])}if(!h.length)return null;if(this.straight)return h.sort((x,g)=>g[0]-x[0])[0][1];let m=bn()*p;for(let[x,g]of h)if((m-=x)<=0)return g;return h[0][1]}len(e){let t=ar(e.c,e.p);return t[t.length-1]}ahead(e,t){let n=this.s+e,i=0;for(;;){let s=this.q[i],a=this.len(s);if(n<=a)return this.at(s,n,t);if(i===this.q.length-1){let o=this.next(s,this.strict);if(!o||this.q.length>60)return t.end=!0,this.at(s,a,t);this.q.push(o)}n-=a,i++}}at(e,t,n){let i=ar(e.c,e.p),s=i.length,a=i[s-1],o=e.dir>0?t:a-t,c=0;for(;c<s-2&&i[c+1]<o;)c++;let l=e.c.P.at[e.p]+c,u=Wt((o-i[c])/(i[c+1]-i[c]||1),0,1),f=e.c.X,h=e.c.Z,p=f[l+1]-f[l],m=h[l+1]-h[l],x=Math.hypot(p,m)||1;p/=x,m/=x;let g=Pp(e.c,e.p,e.dir,this.k)*(this.mid?.35:1);return n.x=f[l]+(f[l+1]-f[l])*u-m*g,n.z=h[l]+(h[l+1]-h[l])*u+p*g,n.y=e.c.Y[l]+(e.c.Y[l+1]-e.c.Y[l])*u,n.yaw=Math.atan2(p*e.dir,m*e.dir),n.mph=e.c.P.mph[e.p],n.cl=e.c.P.c[e.p],n.e=e,n}track(e,t,n){for(let i=0;i<6;i++){let s=this.cur,a=ar(s.c,s.p),o=s.c.P.at[s.p],c=s.c.X,l=s.c.Z,u=1e9,f=0;for(let p=0;p<a.length-1;p++){let m=c[o+p],x=l[o+p],g=c[o+p+1]-m,d=l[o+p+1]-x,v=g*g+d*d||1e-6,b=Wt(((e-m)*g+(t-x)*d)/v,0,1),y=(e-m-g*b)**2+(t-x-d*b)**2;y<u&&(u=y,f=a[p]+Math.sqrt(v)*b)}let h=a[a.length-1];if(this.s=s.dir>0?f:h-f,this.off=Math.sqrt(u),this.s>h-.6&&this.q.length>1){this.q.shift(),this.s=0;continue}if(this.s>h-.6){let p=this.next(s,this.strict);if(!p)return!1;this.q=[p],this.s=0;continue}return!0}return!0}};function by(r,e,t,n){let i=[t.c.P.a[t.p],t.c.P.b[t.p]],s=t.x,a=t.z,o=[],c=new Map,l=e.c.P,u=[[e.dir>0?l.b[e.p]:l.a[e.p],0]];n&&u.push([e.dir>0?l.a[e.p]:l.b[e.p],30]);let f=d=>{let v=r.arms(d)[0];if(!v)return[s,a];let b=v.e?v.c.P.at[v.p+1]-1:v.c.P.at[v.p];return[v.c.X[b],v.c.Z[b]]},h=(d,v,b,y)=>{let M=c.get(d);if(M&&M.g<=v)return;let[w,S]=f(d),_=v+Math.hypot(w-s,S-a)*.55;c.set(d,{g:v,via:b,prev:y});let E=o.length;for(o.push([_,d,v]);E>0;){let A=E-1>>1;if(o[A][0]<=o[E][0])break;[o[A],o[E]]=[o[E],o[A]],E=A}};for(let[d,v]of u)h(d,v,null,null);let p=0,m=null;for(;o.length&&p++<2600;){let d=o[0],v=o.pop();if(o.length){o[0]=v;let M=0;for(;;){let w=2*M+1,S=w+1,_=M;if(w<o.length&&o[w][0]<o[_][0]&&(_=w),S<o.length&&o[S][0]<o[_][0]&&(_=S),_===M)break;[o[_],o[M]]=[o[M],o[_]],M=_}}let[,b,y]=d;if(!(c.get(b).g<y)){if(b===i[0]||b===i[1]){m=b;break}for(let M of r.arms(b)){let w=M.c.P,S=w.f[M.p];if(w.c[M.p]===8||S&ci.ONE&&M.e===1&&(!n||w.c[M.p]<2))continue;let _=ar(M.c,M.p);h(M.e?w.a[M.p]:w.b[M.p],y+_[_.length-1]*[.55,.7,.75,.8,.9,1.1,1.15,1.4][w.c[M.p]],{c:M.c,p:M.p,dir:M.e?-1:1,from:b},b)}}}if(m===null)return null;let x=[];for(let d=m;d!==null;){let v=c.get(d);v.via&&x.unshift(v.via),d=v.prev}let g=x.length?x[0].from:m;return x.push({c:t.c,p:t.p,dir:m===i[0]?1:-1,from:m}),x.flip=g!==u[0][0],x}var Tl=class{constructor(e,t){this.W=e,this.view=t,this.x=this.z=this.yaw=this.v=this.sx=this.sz=this.w=this.y=this.pitch=this.roll=this.steer=0,this.o={},e.scene.add(t.root)}put(e,t,n,i,s){this.x=e,this.z=t,this.yaw=n,this.v=i,this.y=s,this.sx=this.sz=this.w=0,this.fit=!1}go(e,t,n,i,s,a){let o=t-this.x,c=n-this.z,l=Math.hypot(o,c),u=ho(Math.atan2(o,c)-this.yaw),f=Math.max(0,this.v),h=l>.5?2*Math.sin(Wt(u,-1.5,1.5))/Math.max(4.5,l):0;Math.abs(u)>1.5&&(h=Math.sign(u)*.19),h=Wt(h,-.19,.19);let p=a/Math.max(9,f*f);Math.abs(h)>p&&(i=Math.min(i,Math.sqrt(a/Math.max(.001,Math.abs(h)))),h=Math.sign(h)*p);let m=Math.atan(h*2.75);this.steer+=Wt(m-this.steer,-e*3,e*3),this.v+=Wt(i-this.v,-11*e,s*e*(this.v>45?.55:1)),this.move(e,Math.tan(this.steer)/2.75*this.v)}move(e,t){this.w*=Math.exp(-2.6*e),this.yaw+=(t+this.w)*e;let n=Math.exp(-2.8*e);this.sx*=n,this.sz*=n,this.x+=(Math.sin(this.yaw)*this.v+this.sx)*e,this.z+=(Math.cos(this.yaw)*this.v+this.sz)*e}show(e,t){let n=this.W.g,i=Math.sin(this.yaw),s=Math.cos(this.yaw),a=Math.hypot(this.x-t.x,this.z-t.z),o=(h,p)=>(n.yref=this.y+.5,n.height(this.x+p*s+h*i,this.z-p*i+h*s,this.o)),c,l=0,u=0;if(a<160){let h=(o(1.35,.7)+o(1.35,-.7))/2,p=(o(-1.35,.7)+o(-1.35,-.7))/2,m=o(0,.8),x=o(0,-.8);c=(h+p)/2,l=-Math.atan2(h-p,2.7),u=Math.atan2(m-x,1.6)}else c=o(0,0);let f=this.fit?Math.min(1,e*14):1;this.fit=!0,this.y+=(c-this.y)*Math.min(1,f*1.6),this.pitch+=(l-this.pitch)*f,this.roll+=(Wt(u,-.4,.4)-this.roll)*f,this.kind=this.o.kind,this.view.root.visible=a<900,this.dist=a,a<900&&this.view.set(this.x,this.y,this.z,this.yaw,this.pitch,this.roll,this.steer,this.v*e,a)}hit(e,t){let n=this.W,i=Math.sin(this.yaw),s=Math.cos(this.yaw),a=0;if(!e.touch||Math.abs(this.x-e.pos.x)>6||Math.abs(this.z-e.pos.z)>6||Math.abs(this.y-e.pos.y+.46)>1.5)return 0;for(let o of[1.45,.5,-.5,-1.45]){let c=this.x+o*i,l=this.z+o*s,u=e.touch(c,l,.92);if(!u)continue;let f=e.hits.length,h=i*this.v+this.sx,p=s*this.v+this.sz,m=e.bump(u.x,u.z,u.nx,u.nz,.16,.35,Math.min(.35,u.pen*.55),"car",t,h,p),x=Math.min(.35,u.pen*.5);if(this.x-=u.nx*x,this.z-=u.nz*x,m>200){let g=-u.nx*m/t,d=-u.nz*m/t,v=g*i+d*s;this.v+=v,this.sx+=g-v*i,this.sz+=d-v*s,this.w+=Wt(((u.z-this.z)*-u.nx-(u.x-this.x)*-u.nz)*m/3200,-3.2,3.2);let b=e.hits[f];if(b){let y=u.x-this.x,M=u.z-this.z;a=Math.max(a,b.imp),this.view.dent(Wt(y*s-M*i,-1,1),Wt(y*i+M*s,-2.3,2.3),-(u.nx*s-u.nz*i),-(u.nx*i+u.nz*s),b.imp)}}}return a}world(e){let t=this.W.g,n=t.O,i=t.f,s=i.walls.get(i.ck(this.x+n.x,this.z+n.y)),a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=0;for(let l of[1.35,-1.35]){let u=this.x+l*a,f=this.z+l*o,h=(p,m,x)=>{this.x+=p*x,this.z+=m*x;let g=a*this.v*p+o*this.v*m+this.sx*p+this.sz*m;g<0&&(c=Math.max(c,-g),this.v*=Wt(1-Math.abs(a*p+o*m)*1.05,.02,1),this.sx-=Math.min(0,this.sx*p+this.sz*m)*p,this.w+=(p*o-m*a)*Math.min(1.2,-g*.06)*Math.sign(l))};if(s)for(let p of s){let m=u+n.x-p.ax,x=f+n.y-p.az,g=m*p.tx+x*p.tz,d=m*p.tz-x*p.tx;g>-.3&&g<p.l+.3&&d<1.05&&d>-1.8&&h(p.tz,-p.tx,Math.min(.6,1.05-d))}if(e)for(let p of e){let m=u-p.x,x=f-p.z,g=Math.hypot(m,x),d=p.r+1;g<d&&g>.01&&h(m/g,x/g,d-g)}}return c}},Al=class{constructor(e,t){this.W=e,this.n=t,this.cars=[],this.t=0,this.a={}}spawn(e,t,n){let i=this.W.g.f,s=this.W.g.O,a=this.W.fleet;for(let o=0;o<6;o++){let c=bn()*6.283,l=n?60+bn()*260:230+bn()*190,u=e.pos.x+Math.sin(c)*l,f=e.pos.z+Math.cos(c)*l,h=i.nearest(u+s.x,f+s.y,60,(S,_)=>S.P.c[_]<(bn()<.7?6:7)&&!(S.P.f[_]&(ci.TUNNEL|ci.ROUND|ci.LINK)));if(!h)continue;let p=h.x-s.x,m=h.z-s.y,x=Math.hypot(p-e.pos.x,m-e.pos.z);if(x<(n?35:170)||x>440||!n&&x<260&&(p-t.position.x)*this.W.look.x+(m-t.position.z)*this.W.look.z>0||this.cars.some(S=>Math.hypot(S.x-p,S.z-m)<16))continue;let g=h.c.P.f[h.p]&ci.ONE||bn()<.5?1:-1,d=ar(h.c,h.p),v=d[h.i-h.c.P.at[h.p]]+h.t*(d[h.i-h.c.P.at[h.p]+1]-d[h.i-h.c.P.at[h.p]]),b=new uo(i,h.c,h.p,g>0?v:d[d.length-1]-v,g,bn()*4|0),y=b.at(b.cur,b.s,{}),M=a.random(),w=new Tl(this.W,a.make(M.body,M.key));return w.route=b,w.put(y.x-s.x,y.z-s.y,y.yaw,y.mph*.447*.8,h.y),w.pace=.82+bn()*.3,w.mass=M.body==="sedan"?1500:2e3,this.cars.push(w),w}return null}update(e,t,n,i){let s=this.W.g.O;this.t-=e,this.t<=0&&(this.t=.35,this.cars.length<this.n&&this.spawn(t,n)),this.cars=this.cars.filter(a=>{let o=Math.hypot(a.x-t.pos.x,a.z-t.pos.z);if(o>520||!a.route.ok()||a.gone)return a.view.free(),!1;if(a.wreck)a.wreck+=e,a.v*=1-Math.min(1,e*1.6),Math.abs(a.v)<.4&&(a.v=0),a.move(e,0),a.wreck>25&&o>150&&(a.gone=!0);else{let l=a.route;l.track(a.x+s.x,a.z+s.y)||(a.gone=o>120,a.v*=.9);let u=l.ahead(Wt(a.v*.55,5,16),this.a),f=l.ahead(Wt(a.v*1.7,12,48),this.b||(this.b={})),h=Math.abs(ho(f.yaw-a.yaw)),p=u.mph*.447*a.pace*(u.cl===6?.8:1);h>.3&&(p=Math.min(p,13/(.6+h))),f.end&&(p=Math.min(p,4));let m=Math.sin(a.yaw),x=Math.cos(a.yaw),g=(y,M,w,S)=>{let _=y-a.x,E=M-a.z,A=_*m+E*x,C=Math.abs(_*x-E*m);A>0&&A<9+a.v*1.3&&C<S&&(p=Math.min(p,Math.max(0,Math.max(0,w)+(A-8.5)*.8)))};o<80&&g(t.pos.x,t.pos.z,t.v.x*m+t.v.z*x,2.1);for(let y of this.cars)y!==a&&Math.abs(y.x-a.x)<40&&Math.abs(y.z-a.z)<40&&g(y.x,y.z,y.v*Math.cos(y.yaw-a.yaw),1.9);let d=u.x-s.x,v=u.z-s.y,b=1e9;for(let y of i)b=Math.min(b,Math.hypot(y.x-a.x,y.z-a.z));b<70&&(p=Math.min(p,5),d+=-Math.cos(u.yaw)*1.3,v+=Math.sin(u.yaw)*1.3),a.go(e,d,v,p,3,5.5)}let c=a.hit(t,a.mass);return c>2.2&&(a.wreck=a.wreck||.01,this.W.onTraffic?.(c)),(Math.abs(a.sx)+Math.abs(a.sz)>1||a.wreck)&&a.world(null),a.show(e,n.position),!0})}shift(e,t){for(let n of this.cars)n.x-=e,n.z-=t}clear(){for(let e of this.cars)e.view.free();this.cars=[]}},yy=["southbound","southeast","eastbound","northeast","northbound","northwest","westbound","southwest"],Rp=r=>yy[Math.round((r+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8],Cp=new Set(Object.keys(Mt).filter(r=>/^(Cities|Campuses)/.test(Mt[r].level))),Rl=class{constructor(e,t){this.W=e,this.max=t,this.units=[],this.heat=0,this.time=0,this.evade=0,this.bust=0,this.trail=[],this.a={},this.b={},this.next=0,this.calm=6,this.cool=0,this.seen=0,this.down=0,this.block=20,this.agencies=new Set,this.act=new Set,this.num=100+(bn()*80|0),this.sol=[]}get on(){return this.heat>0}who(e,t){let n=this.W.g,i=n.zone(e,t),s=n.h.stations,a=c=>c.sort((l,u)=>Math.hypot(l.x-e,l.z-t)-Math.hypot(u.x-e,u.z-t))[0];if(i>=11){let c=oo[i];if(c)return{a:c[0],city:c[1],st:a(s.filter(l=>l.a===c[0]))}}let o=i>20?i-20:i;return{a:"ccpd",city:i>20?"Mableton":i?"Cobb County":"Outside Cobb",st:o?s.find(c=>c.n==="Precinct "+o):a(s.slice()),out:!i}}local(e,t,n){let i=new Set,s=this.W.g;for(let a of[0,.5,1])for(let o=0;o<(a?8:1);o++){let c=oo[s.zone(e+Math.sin(o*.785)*n*a,t+Math.cos(o*.785)*n*a)];c&&i.add(c[0])}for(let a of s.h.stations)a.a==="ccsd"&&Math.hypot(a.x-e,a.z-t)<n+900&&i.add(a.a);return i}ground(e,t,n,i=this.heat||1){let s=this.local(e,t,120),a=[this.who(e,t).a,"ccpd","ccso",...s],o=["kpd","acpd","aupd","pspd"].some(c=>s.has(c));return(i>1||n===0)&&a.push("gsp"),i>2&&!o&&a.push("mcs"),i>3&&a.push("gbi"),[...new Set(a)]}pick(e,t,n){let i=this.ground(e,t,n),s=c=>this.units.filter(l=>l.a===c&&!l.dead&&(l.mode==="chase"||l.mode==="block")).length,a=c=>c===i[0]?4:{ccpd:3,ccso:2,gsp:2}[c]||1,o=i.filter(c=>!s(c));return o.length?o[0]:i.sort((c,l)=>(s(c)+.5)/a(c)-(s(l)+.5)/a(l))[0]}start(e,t){if(this.heat)return;this.heat=1,this.time=0,this.evade=0,this.bust=0,this.down=0,this.block=15,this.next=0,this.trail=[],this.agencies=new Set,this.jt=0,this.ghost=!1,this.act=new Set,this.hold=null,this.gt=0,this.gk="",this.home=e,this.seen=0;let n=Mt[e.a];this.W.ui.chase(e,t),this.say(e.a,`${t}. Units responding from ${e.n===n.call+" Police"?"the station":e.n}.`)}say(e,t){this.W.ui.radio(Mt[e].call,t,e)}unit(e,t,n,i,s,a,o){let c=Mt[e],l=new Tl(this.W,this.W.fleet.make(c.body[bn()*c.body.length|0],e));return l.a=e,l.put(t,n,i,s,a),l.mode=o,l.role=this.num%4,l.id=this.num++,l.hp=34,l.replan=0,l.stuck=0,l.view.lights(o==="chase"||o==="block"),this.units.push(l),l}call(e,t){let n=this.W,i=n.g.O,s=n.g.f,a=e.speed,o=a>6?e.v.x/a:n.look.x,c=a>6?e.v.z/a:n.look.z,l=s.nearest(e.pos.x+i.x,e.pos.z+i.y,60,null,e.pos.y),u=l?l.c.P.c[l.p]:5,f=this.pick(e.pos.x+i.x,e.pos.z+i.y,u),h=this.units.length,p=bn()<(a>14?.68:.4),m=this.home&&!this.units.length?this.home:null;if(m){let x=m.r.x-i.x,g=m.r.z-i.y,d=Math.hypot(x-e.pos.x,g-e.pos.z);if(d<420&&d>45){let v=Math.abs(Math.sin(Math.atan2(m.r.ux,m.r.uz)-Math.atan2(e.pos.x-x,e.pos.z-g))),b=(e.pos.x-x)*m.r.ux+(e.pos.z-g)*m.r.uz>0?1:-1;return this.unit(m.a,x,g,Math.atan2(m.r.ux*b,m.r.uz*b),12,s.land(m.r.x,m.r.z),"chase")}}for(let x=0;x<9;x++){let g=p?170+a*2.6+bn()*110:95+bn()*90,d=(p?0:Math.PI)+(bn()-.5)*(p?1.1:1.8),v=e.pos.x+(o*Math.cos(d)-c*Math.sin(d))*g,b=e.pos.z+(c*Math.cos(d)+o*Math.sin(d))*g,y=s.nearest(v+i.x,b+i.y,90,(C,F)=>C.P.c[F]<8&&!(C.P.f[F]&ci.TUNNEL));if(!y)continue;let M=y.x-i.x,w=y.z-i.y,S=Math.hypot(M-e.pos.x,w-e.pos.z);if(S<70||(M-t.position.x)*n.look.x+(w-t.position.z)*n.look.z>0&&S<235&&!n.g.hidden(t.position.x,t.position.z,M,w)||this.units.some(C=>Math.hypot(C.x-M,C.z-w)<12))continue;let E=y.c.P.f[y.p]&ci.ONE,A=E||(e.pos.x-M)*y.ux+(e.pos.z-w)*y.uz>0?1:-1;return this.unit(f,M,w,Math.atan2(y.ux*A,y.uz*A),p?E?Math.min(a*.7,30):17:Math.min(a+9,46),y.y,"chase")}return null}barricade(e,t){let n=this.W,i=n.g.O,s=n.g.f,a=s.nearest(e.pos.x+i.x,e.pos.z+i.y,30,(E,A)=>E.P.c[A]<8,e.pos.y);if(!a)return;let o=e.v.x*a.ux+e.v.z*a.uz>0?1:-1;if(a.c.P.f[a.p]&ci.ONE&&o<0)return;let c=ar(a.c,a.p),l=a.i-a.c.P.at[a.p],u=c[l]+a.t*(c[l+1]-c[l]),f=new uo(s,a.c,a.p,o>0?u:c[c.length-1]-u,o,0);f.straight=!0,f.mid=!0;let h=f.ahead(Wt(e.speed*7.5,260,430),{});if(h.end)return;let p=h.e.c,m=h.e.p,x=p.P.hw[m],g=p.P.f[m];if(x>9.5||g&ci.BRIDGE)return;for(let E of this.units.filter(A=>A.mode==="chase"&&!A.dead&&!A.los&&A.d>90).sort((A,C)=>C.d-A.d).slice(0,t?1:x>5.5?3:2))E.gone=!0;let d=Pp(p,m,h.e.dir,0)*.35,v=Math.sin(h.yaw),b=Math.cos(h.yaw),y=h.x-i.x+b*d*h.e.dir,M=h.z-i.y-v*d*h.e.dir,w=t?1:x>5.5?3:2,S=[0,1,2].map(()=>"");for(let E=0;E<w;E++){S[E]=this.pick(h.x,h.z,h.cl);let A=t?x+2.6:(E-(w-1)/2)*4.7+(E?.8:-.2);this.unit(S[E],y-b*A,M+v*A,h.yaw+Math.PI/2+(E%2?.35:-.3),0,h.y,"block")}let _=p.names[p.P.name[m]].split("|")[0].replace(/ (Northeast|Northwest|Southeast|Southwest)$/,"");t&&n.strip(y,M,h.yaw,x*1.25,h.y),this.say(S[0],t?`Spikes down${_?" on "+_:""}.`:`Roadblock set${_?" on "+_:""}. Hold the line.`)}update(e,t,n){this.px=t.pos.x,this.pz=t.pos.z;let i=this.W,s=i.g.O,a=t.pos.x+s.x,o=t.pos.z+s.y,c=t.speed;if(this.calm=Math.max(0,this.calm-e),!this.on){if(this.next-=e,this.next<0){if(this.next=3,this.units.filter(g=>g.mode==="patrol").length<3&&i.free){let g=i.streets.spawn(t,n);if(g){i.streets.cars.pop(),g.view.free();let d=this.who(g.x+s.x,g.z+s.y).a,v=g.route.cur;(v?v.c.P.c[v.p]:5)===0&&bn()<.6?d="gsp":bn()<.2&&(d="ccso");let y=this.unit(d,g.x,g.z,g.yaw,g.v,g.y,"patrol");y.route=g.route}}for(let g of i.g.h.stations)if(Math.hypot(g.x-a,g.z-o)<420&&!this.units.some(v=>v.st===g))for(let v=0;v<3;v++){let b=g.r,y=(g.x-b.x)*-b.uz+(g.z-b.z)*b.ux>0?1:-1,M=(v-1)*4.2,w=b.hw+5.2,S=b.x+b.ux*M-b.uz*w*y,_=b.z+b.uz*M+b.ux*w*y,E=this.unit(g.a,S-s.x,_-s.y,Math.atan2(b.uz*y,-b.ux*y),0,i.g.f.height(S,_),"parked");E.st=g}}let m=i.limit*.447;for(let x of this.units){let g=Math.hypot(x.x-t.pos.x,x.z-t.pos.z);if(this.calm||!i.free)break;if(x.mode==="parked"&&g<75&&c>24&&c>m+9){this.start(x.st,"Speeding past the station");break}if(x.mode==="patrol"&&g<62&&c>m+11&&!i.g.hidden(x.x,x.z,t.pos.x,t.pos.z)){this.start(this.who(a,o).st,`${Math.round(c*2.237)} in a ${Math.round(i.limit)}`);break}}}let l=this.units.filter(m=>m.mode==="chase"&&!m.dead),u=1e9,f=!1,h=0;if(this.on){this.time+=e;let m=this.trail[this.trail.length-1];if(this.ghost||(!m||Math.hypot(m[0]-t.pos.x,m[1]-t.pos.z)>4)&&(this.trail.push([t.pos.x,t.pos.z,c]),this.trail.length>420&&this.trail.shift()),this.lt=(this.lt||0)-e,this.lt<0){this.lt=.3;for(let b of this.units)b.d=Math.hypot(b.x-t.pos.x,b.z-t.pos.z),b.los=!b.dead&&b.mode!=="parked"&&b.d<(this.ghost?24:230)&&(b.d<28||!i.g.hidden(b.x,b.z,t.pos.x,t.pos.z))}for(let b of this.units)if(!b.dead&&(b.mode==="chase"||b.mode==="block")){let y=Math.hypot(b.x-t.pos.x,b.z-t.pos.z);if(u=Math.min(u,y),b.los&&y<150&&(f=!0),y<9.5&&h++,y<260&&(b.los||y<60)&&!this.act.has(b.a)){this.agencies.add(b.a),this.act.add(b.a);let M=this.agencies.size;i.ui.join(b.a,this.act),M>1&&!((this.jt||0)>this.time)&&(this.jt=this.time+5,this.say(b.a,[`${Mt[b.a].call} is with you.`,`${Mt[b.a].call} joining the chase.`,`${Mt[b.a].call} has him in sight.`][M%3]))}}if((this.gt-=e)<0){this.gt=.7;let b=this.local(a,o,620),y=this.who(a,o),M=new Set;for(let E of this.units)!E.dead&&(E.mode==="chase"||E.mode==="block")&&Cp.has(E.a)&&!b.has(E.a)&&(E.mode="done",E.view.lights(!1),M.add(E.a));for(let E of[...this.act])Cp.has(E)&&!b.has(E)&&(this.act.delete(E),M.add(E));if(M.size){let E=[...M][0],A=Mt[y.a].call;this.say(E,`${/^(ksu|life|ccsd)$/.test(E)?"He\u2019s off our campus":`He\u2019s out of ${Mt[E].call}`}. ${A}, he\u2019s yours.`),this.chat=9,this.jt=this.time+4,this.next=Math.min(this.next,.3)}let w=i.g.f.nearest(a,o,60,null,t.pos.y),S=this.ground(a,o,w?w.c.P.c[w.p]:5,5),_=S.join()+[...this.act].join();_!==this.gk&&(this.gk=_,i.ui.ground(S,this.act))}this.seen+=f?e:0;let x=Wt(1+Math.floor((this.seen+this.down*7+(this.extra||0))/17),1,5);x>this.heat&&(this.heat=x,i.ui.heat(x),this.say(["","","gsp","ccpd","gbi","ccso"][x],["","","Troopers are on the way.","Roadblocks up. Every city on his route, get ready.","GBI is rolling. We want this one.","Everybody with a car, bring him in."][x]));let g=Math.min(this.max,[0,4,6,8,9,10][this.heat]),d=this.units.filter(b=>!b.dead&&(b.mode==="chase"||b.mode==="block")).length;if(d>g+1){let b=l.filter(y=>!y.los&&y.d>90).sort((y,M)=>M.d-y.d)[0];b&&(b.gone=!0)}if(this.next-=e,d<g&&this.next<0&&this.evade<6&&!this.ghost){let b=this.call(t,n);this.next=b?d<4?.5:2.6-this.heat*.35:.25}if(this.block-=e,this.heat>=2&&this.block<0&&c>15&&f&&(this.block=21-this.heat*2.4,this.sp=!this.sp,this.barricade(t,this.sp&&this.heat>1)),this.ghost&&f&&u<24&&(this.ghost=!1,this.say(l.find(b=>b.los)?.a||"ccpd",`He switched cars. Now it\u2019s ${/^[aeiou]/i.test(i.car)?"an":"a"} ${i.car[0].toLowerCase()+i.car.slice(1)}.`)),this.evade=Wt(this.evade+(f?-e*3:(this.ghost?2.2:1)*e),0,14),f)this.lost=!1;else if(!this.lost&&this.evade>3){this.lost=!0;let b=i.street;this.say(this.who(a,o).a,`Lost visual${b?" near "+b:""}. Spread out.`)}if(this.evade>=14){this.end("escaped");return}let v=i.foot.on?i.people.list.some(b=>b.kind==="officer"&&!(b.scared>0)&&Math.hypot(b.x-t.pos.x,b.z-t.pos.z)<(i.foot.me.real<1.4?4.6:1.7))&&(h=3):c<2.6&&h>0&&f;if(this.bust=Wt(this.bust+(v?e*(.55+.2*h):-e*1.4),0,2.6),this.bust>=2.6){this.end("busted");return}if(this.chat=(this.chat??9)-e,this.chat<0&&f){this.chat=11+bn()*8;let b=i.street,y=l.find(M=>M.los)||l[0];y&&b&&c>8&&this.say(y.a,[`${i.car} ${Rp(Math.atan2(t.v.x,t.v.z))} on ${b}, ${Math.round(c*2.237)} miles an hour.`,`Still with him on ${b}.`,`${b}, ${Rp(Math.atan2(t.v.x,t.v.z))}. He is not slowing down.`][bn()*3|0])}}if(this.on&&l.length>=Math.min(this.max,4)){let m=l.filter(x=>!x.los&&Math.hypot(x.x-t.pos.x,x.z-t.pos.z)>270).sort((x,g)=>g.d-x.d)[0];m&&(this.sw=(this.sw||0)+e)>1.2&&(this.sw=0,m.gone=!0)}[...l].sort((m,x)=>Math.hypot(m.x-t.pos.x,m.z-t.pos.z)-Math.hypot(x.x-t.pos.x,x.z-t.pos.z)).forEach((m,x)=>m.rank=x),this.units=this.units.filter(m=>{let x=Math.hypot(m.x-t.pos.x,m.z-t.pos.z);if(x>(m.mode==="chase"?760:560)||m.gone||m.mode==="patrol"&&!m.route.ok())return m.view.free(),!1;if(m.dead)m.v*=1-Math.min(1,e*1.5),m.move(e,0),m.dead+=e,m.dead>1&&bn()<e*5&&x<160&&i.fx.puff(m.x+Math.sin(m.yaw)*1.5,m.y+1,m.z+Math.cos(m.yaw)*1.5,0,1.4,0,.5,2.4,1.8,.3,[.2,.2,.21]),m.dead>22&&x>160&&(m.gone=!0);else if(m.mode==="chase")this.pursue(m,e,t,x);else if(m.mode==="patrol"){let d=m.route;d.track(m.x+s.x,m.z+s.y)||(m.gone=x>100);let v=d.ahead(Wt(m.v*.55,5,16),this.a),b=d.ahead(Wt(m.v*1.7,12,48),this.b),y=Math.abs(ho(b.yaw-m.yaw)),M=v.mph*.447*.85;y>.3&&(M=Math.min(M,12/(.6+y)));let w=t.pos.x-m.x,S=t.pos.z-m.z,_=w*Math.sin(m.yaw)+S*Math.cos(m.yaw),E=Math.abs(w*Math.cos(m.yaw)-S*Math.sin(m.yaw));_>0&&_<22&&E<2&&(M=Math.min(M,Math.max(0,c+(_-9)*.7))),m.go(e,v.x-s.x,v.z-s.y,M,3,5.5),this.on&&(m.mode="chase",m.view.lights(!0))}else m.v*=1-Math.min(1,e*2),m.move(e,0),this.on&&m.mode==="parked"&&m.st===this.home&&l.length<this.max&&x<200&&(m.mode="chase",m.view.lights(!0)),m.mode==="block"&&x>40&&(t.pos.x-m.x)*t.v.x+(t.pos.z-m.z)*t.v.z>0&&c>4&&(m.mode="chase",m.role=2);let g=m.hit(t,m.view.body==="suv"?2250:1800);if(g>1.2&&(this.W.onCop?.(m,g),m.hp-=Math.max(0,g-1.5)*1.15,!this.on&&g>1.4&&!this.calm&&this.start(this.who(a,o).st,"Hit a patrol car"),this.on&&(this.extra=(this.extra||0)+Math.min(2,g*.18))),x<130&&m.mode!=="parked"){let d=m.world(x<90?i.g.solids(m.x,m.z,this.sol):null);d>5&&(m.hp-=d*.8,m.view.dent(0,2.1,0,-1,d*.7),x<90&&i.fx.spark(m.x+Math.sin(m.yaw)*2,m.y+.5,m.z+Math.cos(m.yaw)*2,0,1,0,8))}m.hp<=0&&!m.dead&&(m.dead=.01,m.view.lights(!1),this.down++,i.ui.down(m));for(let d of this.units)if(d!==m){let v=m.x-d.x,b=m.z-d.z,y=Math.hypot(v,b);if(y<2.5&&y>.01){let M=(2.5-y)*.5;m.x+=v/y*M,m.z+=b/y*M}}return m.show(e,n.position),!0})}pursue(e,t,n,i){if(this.ghost&&!e.los&&(n=this.gh,i=Math.hypot(e.x-n.pos.x,e.z-n.pos.z),i<34)){e.v*=1-Math.min(1,t*1.6),e.move(t,0);return}let s=this.W,a=s.g.O,o=s.g.f,c=n.speed,l=Math.max([0,54,60,66,71,77][this.heat]||54,Math.min(84,c+7)),u,f,h=l;e.replan-=t;let p=Math.sin(e.yaw),m=Math.cos(e.yaw);if(e.los&&i<85){let x=n.pos.x,g=n.pos.z,d=Wt(i/26,0,1.1),v=c>3?n.v.x/c:p,b=c>3?n.v.z/c:m,y=e.rank%4,M=0,w=0,S=c+Wt((i-7)*.55,-6,22);if(c>6)if(y===0){let _=e.role&1?1:-1;M=b*_*1.1-v*1.7,w=-v*_*1.1-b*1.7,S=c+(this.heat>1?Wt(i*.7,3.2,20):Wt((i-6.5)*.6,-4,14))}else y===1?(M=b*2.9+v*3.5,w=-v*2.9+b*3.5,S=c+Wt(((x+M-e.x)*v+(g+w-e.z)*b)*.9,-5,16)):y===2?(M=-b*2.9+v*1.5,w=v*2.9+b*1.5,S=c+Wt(((x+M-e.x)*v+(g+w-e.z)*b)*.9,-5,16)):(M=-v*9,w=-b*9);else{let _=e.role*1.57+e.id,E=s.foot.on?6.5:4.6;M=Math.sin(_)*E,w=Math.cos(_)*E,S=Wt((i-E-(s.foot.on?1.5:0))*1.1,0,15)}u=x+n.v.x*d*.8+M,f=g+n.v.z*d*.8+w,h=Math.min(l+6,S),e.route=null,e.ti=void 0}else{let x=-1;if(e.ti===void 0||e.replan<0){for(let g=this.trail.length-1;g>0&&g>this.trail.length-220;g--)if(Math.abs(this.trail[g][0]-e.x)<14&&Math.abs(this.trail[g][1]-e.z)<14){x=g;break}x>=0?e.ti=x:e.ti=void 0}if(e.ti!==void 0&&this.trail.length){let g=Math.min(this.trail.length-1,e.ti);for(;g<this.trail.length-1&&Math.hypot(this.trail[g][0]-e.x,this.trail[g][1]-e.z)<7+e.v*.32;)g++;e.ti=g;let d=this.trail[g],v=this.trail[Math.min(this.trail.length-1,g+6)];u=d[0],f=d[1];let b=Math.abs(ho(Math.atan2(v[0]-e.x,v[1]-e.z)-e.yaw));h=b>.25?Math.min(l,20/(.45+b)):l,g===this.trail.length-1&&i>50&&(e.ti=void 0),e.route=null}else{if(!e.route||!e.route.ok()||e.replan<0){e.replan=1.6+bn();let g=o.nearest(e.x+a.x,e.z+a.y,60,(v,b)=>v.P.c[b]<8,e.y),d=o.nearest(n.pos.x+a.x+n.v.x*1.5,n.pos.z+a.y+n.v.z*1.5,90,(v,b)=>v.P.c[b]<8,n.pos.y);if(g&&d){let v=g.ux*p+g.uz*m>0?1:-1,b=by(o,{c:g.c,p:g.p,dir:v},d,!0);if(b){let y=ar(g.c,g.p),M=g.i-g.c.P.at[g.p],w=y[M]+g.t*(y[M+1]-y[M]),S=b.flip?-v:v,_=e.route=new uo(o,g.c,g.p,S>0?w:y[y.length-1]-w,S,0);_.mid=!0,_.plan=b,_.straight=!0}else e.route=null}}if(e.route&&(e.route.track(e.x+a.x,e.z+a.y)||(e.route=null)),e.route){let g=e.route.ahead(Wt(e.v*.5,6,20),this.a),d=e.route.ahead(Wt(e.v*1.5,14,60),this.b),v=Math.abs(ho(d.yaw-e.yaw));u=g.x-a.x,f=g.z-a.y,h=v>.25?Math.min(l,15/(.35+v)):Math.min(l,Math.max(29,g.mph*.447*2.5))}else u=n.pos.x,f=n.pos.z,h=16}i>160&&(h*=1.15)}if(e.out&&s.foot.on&&i>42&&(e.out=0,s.people.drop(e.cop),e.cop=null),e.out){s.foot.on||(e.out-=t,e.out<=0&&(e.out=0,s.people.drop(e.cop))),e.v*=1-Math.min(1,t*6),e.move(t,0);return}if(s.foot.on&&i<19&&Math.abs(e.v)<3.5&&s.people.list.filter(x=>x.kind==="officer").length<5){let x=Math.sin(e.yaw),g=Math.cos(e.yaw);e.cop=s.people.add("officer",e.x+g*1.7,e.y,e.z-x*1.7,e.yaw),e.cop&&(e.cop.scared=.35,e.out=2.2)}if(e.back>0){e.back-=t,e.v+=(-6-e.v)*Math.min(1,t*4),e.steer=-.4*(e.role&1?1:-1),e.move(t,-e.steer*.5);return}e.go(t,u,f,h,10.5+this.heat*.6,12.5),Math.abs(e.v)<2&&i>12?(e.stuck+=t,e.stuck>1.6&&(e.stuck=0,e.jam=(e.jam||0)+1,e.back=1.1,e.jam>3&&i>70&&(e.gone=!0))):e.stuck=Math.max(0,e.stuck-t*.5)}end(e){let t={how:e,station:this.home,time:this.time,heat:this.heat,down:this.down,agencies:[...this.agencies],by:this.units.filter(n=>n.mode==="chase"&&!n.dead).sort((n,i)=>Math.hypot(n.x-this.px,n.z-this.pz)-Math.hypot(i.x-this.px,i.z-this.pz))[0]?.a};this.heat=0,this.extra=0,this.evade=0,this.bust=0,this.calm=9,this.next=4,this.ghost=!1;for(let n of this.units)(n.mode==="chase"||n.mode==="block")&&(n.view.lights(e==="busted"),e==="escaped"&&(n.mode="done"));this.W.ui.end(t)}lose(e,t,n){this.ghost=!0,this.gh={pos:{x:e,y:t,z:n},v:{x:0,z:0},speed:0};for(let i of this.units)i.los=!1}shift(e,t){this.gh&&(this.gh.pos.x-=e,this.gh.pos.z-=t);for(let n of this.units)n.x-=e,n.z-=t;for(let n of this.trail)n[0]-=e,n[1]-=t}clear(){for(let e of this.units)e.view.free();this.units=[],this.heat=0,this.trail=[],this.evade=this.bust=0,this.extra=0,this.ghost=!1}};function _y(r=1024,e=640){let t=document.createElement("canvas");t.width=r,t.height=e;let n=t.getContext("2d"),i=r/1024;n.scale(i,i);let s=e/i;n.fillStyle="#0d4a33",n.beginPath(),n.roundRect(0,0,1024,s,46),n.fill(),n.strokeStyle="#f3f4ee",n.lineWidth=11,n.beginPath(),n.roundRect(20,20,984,s-40,32),n.stroke(),n.fillStyle="#f3f4ee",n.textAlign="center",n.textBaseline="alphabetic";let a=(o,c,l,u,f,h="")=>{let p=420;do{n.font=`${h} ${c} ${p}px Sw, Arial, sans-serif`;try{n.fontStretch="expanded"}catch{}p-=4}while(n.measureText(o).width>u);return n.fillText(o,512,f),p};return a("Welcome to",700,0,470,148),a("COBB",900,0,900,470),n.font="600 74px Sw, Arial, sans-serif",n.fillText("county",512,566),t}var fo=class{constructor(e,t){this.g=e,this.scene=t,this.on=new Map;let n=new Ss(_y());n.colorSpace=Xt,n.anisotropy=8,this.face=new ht({map:n,roughness:.45,transparent:!0,alphaTest:.4}),this.back=new ht({color:9146256,roughness:.6,metalness:.4}),this.post=new ht({color:5981748,roughness:.9}),this.pg=new Nn(6.2,3.875),this.bg=new Vn(6,3.7,.08),this.tg=new Vn(.24,1,.24),this.tg.translate(0,.5,0)}spot(e){let t=this.g.f,n={},i=null;if(!t.nearest(e.x,e.z,60,(u,f)=>u.P.c[f]<=4))return null;let a=e.x,o=e.z,c=e.ux,l=e.uz;for(let u=0;u<420;u+=12){let f=t.nearest(a,o,30,(m,x)=>m.P.c[x]<=4&&!(m.P.f[x]&2));if(!f)return i;let h=f.ux*c+f.uz*l>0?1:-1;c=f.ux*h,l=f.uz*h;let p=f.c.P.hw[f.p];for(let m of[6,8]){let x=f.x-l*(p+m),g=f.z+c*(p+m),d=t.height(x,g,n);if(!(f.c.P.f[f.p]&4)&&n.e>3.2&&!n.deck&&!t.isPaved(x,g)&&Math.abs(d-f.y)<3&&this.g.zone(f.x,f.z))return{x,z:g,y:Math.max(d,f.y-.8),g:d,ux:c,uz:l,rx:f.x,rz:f.z,ry:f.y,hw:p}}a=f.x+c*12,o=f.z+l*12}return i}update(e,t){this.g.h.ways.forEach((n,i)=>{let s=Math.hypot(n.x-e,n.z-t),a=this.on.has(i);if(s<1e3&&!a&&this.g.sq.get(Math.floor((n.x-this.g.h.gx)/2048)+"_"+Math.floor((n.z-this.g.h.gz)/2048))){let o=this.spot(n);if(!o){this.on.set(i,null);return}let c=new wt,l=new $e(this.pg,this.face),u=new $e(this.bg,this.back);l.position.set(0,4.7,.06),u.position.set(0,4.7,0),u.castShadow=!0,c.add(l,u);for(let p of[-2.3,2.3]){let m=new $e(this.tg,this.post);m.position.set(p,-1.2,-.18),m.scale.y=7.4,m.castShadow=!0,c.add(m)}let f=Math.atan2(-o.ux,-o.uz)-.16;c.rotation.y=f,this.scene.add(c);let h=[-2.3,2.3].map(p=>({x:o.x+Math.cos(f)*p,z:o.z-Math.sin(f)*p,y:o.y,r:.2}));(this.g.extra||=[]).push(...h),this.on.set(i,{G:c,s:o,ex:h}),this.place()}else if(a&&s>1500){let o=this.on.get(i);o&&(o.G.removeFromParent(),this.g.extra=this.g.extra.filter(c=>!o.ex.includes(c))),this.on.delete(i)}}),this.g.h.stations.forEach((n,i)=>{let s="s"+i,a=Math.hypot(n.x-e,n.z-t),o=this.on.has(s);if(a<700&&!o&&this.g.sq.get(Math.floor((n.r.x-this.g.h.gx)/2048)+"_"+Math.floor((n.r.z-this.g.h.gz)/2048))){let c=n.r,l=(n.x-c.x)*-c.uz+(n.z-c.z)*c.ux>0?1:-1,u=11,f=c.hw+3.6,h=c.x+c.ux*u-c.uz*f*l,p=c.z+c.uz*u+c.ux*f*l,m=this.g.f.height(h,p),x=new wt,g=new Ss(this.board(n));g.colorSpace=Xt,g.anisotropy=8;let d=new ht({map:g,roughness:.5}),v=new $e(new Vn(4.2,1.6,.3),this.back);v.position.y=1.35,v.castShadow=!0;let b=new $e(new Vn(4.6,1.4,.6),new ht({color:8012854,roughness:.9}));b.position.y=-.12;for(let w of[1,-1]){let S=new $e(new Nn(4.1,1.5),d);S.position.set(0,1.35,.16*w),w<0&&(S.rotation.y=Math.PI),x.add(S)}x.add(v,b);let y=Math.atan2(c.ux,c.uz);x.rotation.y=y,this.scene.add(x);let M=[-1.7,0,1.7].map(w=>({x:h+Math.cos(y)*w,z:p-Math.sin(y)*w,y:m,r:.3}));(this.g.extra||=[]).push(...M),this.on.set(s,{G:x,s:{x:h,z:p,y:m},ex:M}),this.place()}else if(o&&a>1100){let c=this.on.get(s);c.G.removeFromParent(),this.g.extra=this.g.extra.filter(l=>!c.ex.includes(l)),this.on.delete(s)}})}board(e){let t=document.createElement("canvas");t.width=820,t.height=300;let n=t.getContext("2d"),i=Mt[e.a];n.fillStyle="#f2f1ea",n.fillRect(0,0,820,300),n.fillStyle="#16233c",n.fillRect(0,0,820,22),n.fillRect(0,278,820,22),n.textAlign="center";let s=(o,c,l,u)=>{do n.font=`${u} ${l}px Sw, Arial, sans-serif`,l-=3;while(n.measureText(o).width>760);n.fillText(o,410,c)},a=e.n.startsWith(i.call)||e.n.startsWith(i.text[0]+i.text.slice(1).toLowerCase());return s(e.a==="ccpd"?"Cobb County Police":e.a==="ccso"?"Cobb County Sheriff":e.n,138,96,900),s(e.a==="ccpd"||e.a==="ccso"?e.n:e.w,232,62,600),t}place(){for(let e of this.on.values())e&&e.G.position.set(e.s.x-this.g.O.x,e.s.y,e.s.z-this.g.O.y)}};var po=r=>document.querySelector(r),Cl=class{constructor(e,t){this.c=e,this.act=t,this.open=!1,this.cells=new WeakMap;let n=e.h,i=n.stations;this.sel=-1,this.list=po("#alist");let s=po("#acan");this.cv=s,this.g=s.getContext("2d"),this.paths={};for(let[l,u]of Object.entries(n.map)){let f=new Path2D;for(let h=0;h<u.length;){let p=u[h++];for(let m=0;m<p;m++,h+=2)f[m?"lineTo":"moveTo"](u[h]*2,u[h+1]*2)}this.paths[l]=f}let a=l=>{let u=new Path2D;for(let f of l){for(let h=0;h<f.length;h+=2)u[h?"lineTo":"moveTo"](f[h]*2,f[h+1]*2);u.closePath()}return u};this.county=a(n.county),this.lakes=a(n.lakes),this.cities=Object.entries(n.cities).map(([l,u])=>({n:l,x:u.x,z:u.z,p:a(u.r)}));let o=[1e9,1e9,-1e9,-1e9];for(let l of n.county)for(let u=0;u<l.length;u+=2)o[0]=Math.min(o[0],l[u]*2),o[1]=Math.min(o[1],l[u+1]*2),o[2]=Math.max(o[2],l[u]*2),o[3]=Math.max(o[3],l[u+1]*2);this.b=o;let c=(l,u,f)=>{let h=document.createElement("button");return h.innerHTML="<b></b><span></span>",h.querySelector("b").textContent=l,h.querySelector("span").textContent=u,h.addEventListener("click",()=>this.pick(f)),this.list.append(h),h};this.rows=[c("The county line","Cobb Parkway at the river",-1),...i.map((l,u)=>c(t.name(l),l.w,u))],po("#ago").addEventListener("click",()=>this.sel<0?t.line():t.start(i[this.sel])),po("#acl").addEventListener("click",()=>{this.show(!1),t.close()}),s.addEventListener("click",l=>{let u=s.getBoundingClientRect(),[f,h]=this.inv(l.clientX-u.left,l.clientY-u.top),p=1e9,m=-1;i.forEach((x,g)=>{let d=Math.hypot(x.x-f,x.z-h);d<p&&(p=d,m=g)}),p/this.mpp<34&&this.pick(m)}),addEventListener("resize",()=>this.open&&this.draw()),addEventListener("keydown",l=>{l.code==="Escape"&&this.open&&(this.show(!1),t.close())})}pick(e){this.sel=e,this.rows.forEach((t,n)=>t.setAttribute("aria-pressed",n===e+1)),this.rows[e+1].scrollIntoView({block:"nearest",inline:"nearest"}),this.draw()}show(e,t){if(this.open=e,this.ph=t||this.ph,po("#atlas").hidden=!e,e){let n=this.act.done();this.rows.forEach((i,s)=>s&&i.classList.toggle("done",n.has(s-1))),this.pick(this.sel)}}inv(e,t){return[(e-this.ox)*this.mpp,(t-this.oy)*this.mpp]}draw(){let e=this.cv,t=e.clientWidth,n=e.clientHeight,i=Math.min(2,devicePixelRatio||1),s=this.g,a=this.b;if(!t)return;e.width=t*i,e.height=n*i;let o=this.mpp=Math.max((a[2]-a[0])/(t-28),(a[3]-a[1])/(n-28));this.ox=t/2-(a[0]+a[2])/2/o,this.oy=n/2-(a[1]+a[3])/2/o,s.setTransform(i/o,0,0,i/o,this.ox*i,this.oy*i),s.fillStyle="#1c2a2a",s.fill(this.county),s.save(),s.clip(this.county),s.fillStyle="#263a3a";for(let p of this.cities)s.fill(p.p);s.fillStyle="#1d4254",s.fill(this.lakes),s.lineJoin=s.lineCap="round";for(let[p,m,x]of[[4,.55,"#4a5f5c"],[3,.9,"#647b76"],[2,1.3,"#8ea39b"],[1,1.5,"#a9bab0"],[0,2.4,"#ffb648"]])s.lineWidth=m*o,s.strokeStyle=x,s.stroke(this.paths[p]);s.restore(),s.lineWidth=2*o,s.strokeStyle="#f3f4ee",s.stroke(this.county),s.setTransform(i,0,0,i,0,0);let l=(p,m)=>[p/o+this.ox,m/o+this.oy];s.textAlign="center",s.font=`700 ${t<500?10:12}px Sw, sans-serif`,s.lineWidth=3,s.strokeStyle="#0b1211cc",s.fillStyle="#dfe6df";for(let p of this.cities){let[m,x]=l(p.x,p.z);s.strokeText(p.n,m,x+18),s.fillText(p.n,m,x+18)}let u=this.act.done();this.c.h.stations.forEach((p,m)=>{let[x,g]=l(p.x,p.z),d=m===this.sel;s.beginPath(),s.arc(x,g,d?9:6,0,7),s.fillStyle=u.has(m)?"#39b37a":"#4a8dff",s.fill(),s.lineWidth=d?3:1.6,s.strokeStyle=d?"#fff":"#0b1211",s.stroke()});let{x:f,z:h}=this.c.h.ways.find(p=>p.name.startsWith("Cobb Parkway")&&p.z>0)||this.c.h.ways[0];{let[p,m]=l(f,h),x=this.sel<0;s.fillStyle="#0d4a33",s.strokeStyle="#fff",s.lineWidth=x?3:1.5,s.beginPath(),s.roundRect(p-8,m-6,16,12,2),s.fill(),s.stroke()}if(this.ph&&document.body.classList.contains("drive")){let[p,m]=l(this.ph.pos.x+this.c.O.x,this.ph.pos.z+this.c.O.y);s.beginPath(),s.arc(p,m,6,0,7),s.fillStyle="#ff5a1f",s.fill(),s.lineWidth=2,s.strokeStyle="#fff",s.stroke()}}block(e){let t=this.cells.get(e);if(t)return t;this.cells.set(e,t=new Map);for(let n=0;n<e.P.n;n++){let i=e.P.c[n];if(i===8&&e.P.f[n]&16)continue;let s=e.P.at[n],a=e.P.at[n+1],o=s+(a-s>>1),c=Math.floor((e.X[o]-e.ox)/512)+","+Math.floor((e.Z[o]-e.oz)/512),l=t.get(c);l||t.set(c,l=[new Path2D,new Path2D,new Path2D,new Path2D]);let u=l[i===0?3:i<=4?2:i===8?0:1];for(let f=s;f<a;f++)u[f===s?"moveTo":"lineTo"](e.X[f]-e.ox,e.Z[f]-e.oz)}return t}mini(e,t,n,i,s){let a=this.c.O,o=n.pos.x+a.x,c=n.pos.z+a.y,l=t/330;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t*2,t*2),e.save(),e.beginPath(),e.arc(t,t,t-3,0,7),e.fillStyle="rgba(9,16,17,.62)",e.fill(),e.clip(),e.translate(t,t*1.2),e.scale(l,l),e.rotate(Math.PI+i),e.lineCap=e.lineJoin="round";let u=[];for(let h of this.c.sq.values())if(h&&o>h.ox-520&&o<h.ox+2568&&c>h.oz-520&&c<h.oz+2568){let p=this.block(h);for(let[m,x]of p){let[g,d]=m.split(",").map(Number),v=h.ox+g*512+256,b=h.oz+d*512+256;Math.abs(v-o)<680&&Math.abs(b-c)<680&&u.push([h,x])}}for(let[h,p,m]of[[0,4,"rgba(170,185,180,.35)"],[1,8,"#a8b5b0"],[2,13,"#eef1ea"],[3,19,"#ffb648"]]){e.lineWidth=p,e.strokeStyle=m;for(let[x,g]of u)e.save(),e.translate(x.ox-o,x.oz-c),e.stroke(g[h]),e.restore()}let f=(h,p,m,x)=>{e.beginPath(),e.arc(h-o,p-c,m,0,7),e.fillStyle=x,e.fill()};for(let h of this.c.h.stations)Math.abs(h.x-o)<520&&Math.abs(h.z-c)<520&&(e.save(),e.translate(h.x-o,h.z-c),e.rotate(-Math.PI-i),e.fillStyle="#4a8dff",e.fillRect(-15,-15,30,30),e.lineWidth=4,e.strokeStyle="#fff",e.strokeRect(-15,-15,30,30),e.restore());for(let h of s)!h.dead&&h.mode!=="parked"&&h.mode!=="done"&&f(h.x+a.x,h.z+a.y,12,h.mode==="patrol"?"#9cc0ff":"#4a8dff");e.restore(),e.translate(t,t*1.2),e.beginPath(),e.moveTo(0,-15),e.lineTo(10,12),e.lineTo(0,6),e.lineTo(-10,12),e.closePath(),e.fillStyle="#ff5a1f",e.fill(),e.lineWidth=2,e.strokeStyle="#fff",e.stroke()}};var Lp=[3809817,4860958,6043684,7226416,8212277,9329983,10907467,12880485,14725260],qu=[14241597,3895222,15778620,2829104,15658730,4037211,9323693,16747546,1752220,8359053,12597547,1454684,16046256,7032634,15221651,986898,10134961],Xu=[2042436,2829104,3951459,5918792,1381656,7240587,12102026,4864815,2571050],Dp=[1184274,2759186,4007446,8003359,1916810,15132390,13934615,3046706],Fp=[921104,1380364,1774092,2890256,4007446,5913122,8014372,9054746,11570519,13677178,13224388,7040885],Np=[15921904,1381658,4864815,12597547,3895222,8359053,14272416,2239044],Ri={cap:1,crop:2,long:4,bun:8,tail:16,afro:32,locs:64,pack:128,hood:256,skirt:512,sneaker:1024,dress:2048,boot:4096},My=r=>`
#define RPF ${r.rowsPerFrame}
#define WALK ${r.walk}
#define VFR ${r.walk+2}
uniform highp sampler2D tStand; uniform highp sampler2D tAnim; uniform vec2 uDmax[8]; uniform float uH[8];
ivec2 vatS(int v, int t) { return ivec2(t & 2047, v * RPF + (t >> 11)); }
ivec2 vatA(int v, int f, int t) { return ivec2(t & 2047, (v * VFR + f) * RPF + (t >> 11)); }
vec3 vatD(vec4 q) { return (q.xyz - 0.50196078) * 2.007874; }   // (byte - 128) / 127
void pedPose(out vec3 pos, out vec3 nrm, out vec3 pedRest) {
  int v = int(iPose.z + 0.5), t = gl_VertexID * 2;
  vec3 P0 = texelFetch(tStand, vatS(v, t), 0).xyz, N0 = texelFetch(tStand, vatS(v, t + 1), 0).xyz;
  float amp = clamp(iAnim.y, 0.0, 1.15), f = fract(iAnim.x * 0.15915494) * float(WALK);
  int a = int(f), b = a + 1 >= WALK ? 0 : a + 1; float w = f - float(a);
  vec2 dm = uDmax[v];
  vec3 dP = mix(vatD(texelFetch(tAnim, vatA(v, a, t), 0)), vatD(texelFetch(tAnim, vatA(v, b, t), 0)), w) * dm.x;
  vec3 dN = mix(vatD(texelFetch(tAnim, vatA(v, a, t + 1), 0)), vatD(texelFetch(tAnim, vatA(v, b, t + 1), 0)), w) * 2.0;
  float phone = iPose.x, startle = iPose.y;
  float armR = aReg.x * step(P0.x, 0.0);                                  // (the right arm is at x < 0)
  float keep = 1.0 - clamp(max(startle * aReg.x, phone * armR), 0.0, 1.0); // an arm that is posed stops swinging
  pos = P0 + dP * (amp * keep); nrm = N0 + dN * (amp * keep);
  if (phone > 0.001) { pos += vatD(texelFetch(tAnim, vatA(v, WALK, t), 0)) * dm.y * phone; nrm += vatD(texelFetch(tAnim, vatA(v, WALK, t + 1), 0)) * 2.0 * phone; }
  if (startle > 0.001) { pos += vatD(texelFetch(tAnim, vatA(v, WALK + 1, t), 0)) * dm.y * startle; nrm += vatD(texelFetch(tAnim, vatA(v, WALK + 1, t + 1), 0)) * 2.0 * startle; }
  nrm = normalize(nrm);
  pedRest = P0 / uH[v];
  pos.z += pos.y * iAnim.w;                                                // lean
}
`;function wy(r,e){if(r.version!==2)throw new Error("people data: version "+r.version);let t=0;for(let o of r.lods){if(o.reg2.count!==o.verts*3)throw new Error("people data: reg2 is not 3 floats per vertex");for(let c of Object.values(o))c&&typeof c=="object"&&"offset"in c&&"length"in c&&(t=Math.max(t,c.offset+c.length))}if(e.byteLength<t)throw new Error("people data: people2.bin is short");let n=r.variants.length,i=r.frames,s=r.lods.map(o=>{let c=S=>new Uint16Array(e,S.offset,S.length/2),l=S=>new Float32Array(e,S.offset,S.length/4),u=S=>new Uint8Array(e,S.offset,S.length),f=o.verts,h=c(o.stand),p=o.texWidth,m=new Float32Array(f*3),x=new Float32Array(f*3);for(let S=0;S<f;S++)for(let _=0;_<3;_++)m[S*3+_]=Mi.fromHalfFloat(h[2*S*4+_]),x[S*3+_]=Mi.fromHalfFloat(h[(2*S+1)*4+_]);let g=new rt;g.setAttribute("position",new Ce(m,3)),g.setAttribute("normal",new Ce(x,3)),g.setAttribute("aInfo",new Ce(l(o.info).slice(),4)),g.setAttribute("aReg",new Ce(l(o.reg).slice(),4));let d=l(o.reg2),v=new Float32Array(f*4);for(let S=0;S<f;S++)v.set([d[S*3],d[S*3+1],d[S*3+2]],S*4);g.setAttribute("aReg2",new Ce(v,4)),g.setIndex(new Ce(c(o.index).slice(),1)),g.boundingSphere=new Kt(new k(0,.9,0),1.2);let b=(S,_,E,A)=>{let C=new Fn(S,_,E,vn,A);return C.minFilter=C.magFilter=nn,C.generateMipmaps=!1,C.needsUpdate=!0,C},y=b(h.slice(),p,n*o.rowsPerFrame,Mn),M=b(u(o.anim).slice(),p,n*(i.perVariant-1)*o.rowsPerFrame,zn),w={tStand:{value:y},tAnim:{value:M},uDmax:{value:Array.from({length:8},(S,_)=>new Ke(...o.dmax[Math.min(_,n-1)]))},uH:{value:Array.from({length:8},(S,_)=>r.variants[Math.min(_,n-1)].H)}};return{geo:g,uniforms:w,decl:My({rowsPerFrame:o.rowsPerFrame,walk:i.walk})}}),a=Array.from({length:8},(o,c)=>new _t(...r.variants[Math.min(c,n-1)].face));return{name:"B",lods:s,face:a,bodies:n,hf:!1,sole:.3,meta:r}}var Sy=`
attribute vec4 aInfo;   // x slot \xB7 y part \xB7 z seg (variant specific) \xB7 w accessory bit (0 = always drawn)
attribute vec4 aReg;    // x arm \xB7 y leg \xB7 z hand \xB7 w foot (soft memberships; the clothes are painted from these and the rest-pose position)
attribute vec4 aReg2;   // x along the arm 0 shoulder \u2026 1 wrist \xB7 yzw variant specific (A: shoulder / hip / bust weights)
attribute vec4 iAnim;   // x gait phase (rad) \xB7 y stride amount \xB7 z accessory mask \xB7 w lean
attribute vec4 iPose;   // x phone-in-hand 0/1 \xB7 y startle 0..1 \xB7 z body variant \xB7 w unused
attribute vec4 iPal;    // skin, top, bottoms, accent (palette indices)
attribute vec4 iHair;   // hair colour, shoe colour, masculinity 0..1, dress flag
attribute vec4 iOut;    // sleeve, cover, jacket, tights
varying vec3 vRest; varying vec4 vReg; varying float vArmS; varying vec2 vShoeHF;
flat varying vec4 vInfo; flat varying vec4 vPal; flat varying vec4 vHair; flat varying vec4 vOut; flat varying float vVar; flat varying float vShoeT;
bool pedHidden() { return aInfo.w > 0.5 && mod(floor(iAnim.z / aInfo.w + 0.001), 2.0) < 0.5; }
mat3 pedRotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 pedRotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
`,Ey=`
vRest = pedRest; vReg = aReg; vArmS = aReg2.x; vInfo = aInfo; vPal = iPal; vHair = iHair; vOut = iOut; vVar = iPose.z;
vShoeHF = aReg2.yz;   // a shoe vertex: height above the sole, distance forward of the heel (m)
{ float sb = floor(iAnim.z / 1024.0 + 0.001); vShoeT = mod(sb, 2.0) > 0.5 ? 0.0 : (mod(floor(sb / 2.0), 2.0) > 0.5 ? 1.0 : 2.0); }   // which shoe (mask bits 1024 / 2048 / 4096): sneaker, dress shoe, boot
`,Ty=`
#define SHOE_CUFF_SNEAKER 0.112
#define SHOE_CUFF_DRESS 0.118
#define SOLE_SNEAKER 0.030
#define SOLE_DRESS 0.016
#define SOLE_BOOT 0.024
`,Ay=`
varying vec3 vRest; varying vec4 vReg; varying float vArmS; varying vec2 vShoeHF;
flat varying vec4 vInfo; flat varying vec4 vPal; flat varying vec4 vHair; flat varying vec4 vOut; flat varying float vVar; flat varying float vShoeT;
uniform vec3 uSkin[${Lp.length}]; uniform vec3 uTop[${qu.length}]; uniform vec3 uBot[${Xu.length}]; uniform vec3 uAcc[${Dp.length}];
uniform float uSole; uniform vec3 uHair[${Fp.length}]; uniform vec3 uShoe[${Np.length}];
uniform vec4 uFace[8];   // per body variant: eye height, half eye spacing, mouth height, head front z (all as fractions of standing height)
float pedEllipse(vec2 d, vec2 r) { return 1.0 - smoothstep(0.55, 1.0, length(d / r)); }
float pedMatte;   // 1 = chalky matte (canvas, rubber, socks): no specular highlight
float pedGloss;   // how shiny this fragment is (polished leather), set by pedColor and read after it by the roughness
// B's real shoes (slot 6): h above the sole and f forward of the heel, both in metres, from the geometry (baked in build_people.py), so the paint is crisp at any triangle count.
// vShoeT: 0 sneaker, 1 dress shoe, 2 boot. Above the shoe's collar the geometry is a sock (shorts, skirts, tights) or the trouser leg falling over the shoe (long trousers).
vec3 pedShoe(vec3 shoe, vec3 bot, float cover, float dress) {
  float h = vShoeHF.x, f = vShoeHF.y, t = vShoeT;
  float cuff = t < 0.5 ? SHOE_CUFF_SNEAKER : t < 1.5 ? SHOE_CUFF_DRESS : 9.0;
  if (h > cuff) {
    pedMatte = 1.0;
    if (cover > 0.9 && dress < 0.5) return bot * (h > cuff + 0.004 ? 1.0 : 0.82);
    return dot(shoe, vec3(0.333)) < 0.1 ? vec3(0.10) : vec3(0.38);                // sock: dark with dark shoes, white otherwise
  }
  if (t > 1.5 && h > 0.15 && cover > 0.9 && dress < 0.5) return bot;                // boot-cut: the trouser leg hangs over the top of the boot
  vec3 c = shoe;
  float lx = f * 90.0, lw = fwidth(lx);                                              // lace stripes (1.1 cm): a soft-edged triangle wave that fades to its mean once a stripe is about a pixel, so it can't shimmer at a distance
  float lace = mix(smoothstep(0.5 - lw, 0.5 + lw, abs(fract(lx) - 0.5) * 2.0), 0.5, smoothstep(0.25, 0.6, lw));
  if (t < 0.5) {                                                                      // sneaker: white rubber sole with a grey outsole, toe cap, laces, heel tab
    if (h < SOLE_SNEAKER) { pedMatte = 1.0; return h < 0.008 ? vec3(0.17) : vec3(0.36); }
    if (f > 0.205 && h < 0.07) c = mix(c, vec3(0.36), 0.65);
    if (f < 0.04 && h > 0.05) c *= 0.62;
    if (f > 0.09 && f < 0.16 && h > 0.07) c = mix(c, vec3(0.36), 0.5 * lace + 0.1);
    pedMatte = 1.0;
  } else if (t < 1.5) {                                                               // dress shoe: thin dark sole, polished leather, laces
    if (h < SOLE_DRESS) { pedGloss = 0.3; return h < 0.005 ? vec3(0.025) : vec3(0.07, 0.055, 0.05); }
    pedGloss = 0.7;
    if (f > 0.085 && f < 0.15 && h > 0.05) c *= 1.0 - 0.4 * lace;
  } else {                                                                            // boot: dark rubber sole, a lighter welt, leather
    if (h < SOLE_BOOT) return h < 0.012 ? vec3(0.05) : vec3(0.09, 0.08, 0.07);
    if (h < SOLE_BOOT + 0.004) return vec3(0.42, 0.30, 0.18);
    pedGloss = 0.25;
    if (h > 0.185) c *= 0.78;
  }
  return min(c * 0.74, vec3(0.36));   // nothing on a shoe is brighter than 0.36 albedo (measured: 0.5 still saturated the lit top of a toe to flat white under the sun): the sun on an up-facing white surface would otherwise cross the bloom threshold
}
vec3 pedColor() {
  pedGloss = 0.0; pedMatte = 0.0;
  vec3 skin = uSkin[int(vPal.x + 0.5)], top = uTop[int(vPal.y + 0.5)], bot = uBot[int(vPal.z + 0.5)], acc = uAcc[int(vPal.w + 0.5)];
  vec3 hair = uHair[int(vHair.x + 0.5)], shoe = uShoe[int(vHair.y + 0.5)];
  float slot = vInfo.x, sleeve = vOut.x, cover = vOut.y, jacket = vOut.z, tight = vOut.w, dress = vHair.w;
  vec3 p = vRest;
  if (slot > 0.5) {
    if (slot < 1.5) return hair;                                   // hair
    if (slot < 2.5) return acc;                                    // cap
    if (slot < 3.5) return uAcc[int(mod(vPal.w + 3.0, 8.0))] * 0.9; // backpack
    if (slot < 4.5) return top * 0.92;                             // hood
    if (slot < 5.5) return dress > 0.5 ? top : bot;                // skirt / dress
    return pedShoe(shoe, bot, cover, dress);                       // B's shoes
  }
  vec3 c = skin;
  bool isArm = vReg.x > 0.5, isLeg = vReg.y > 0.5;
  if (vReg.w > 0.5) {                                              // shoes: coloured upper, light sole
    c = shoe;
    if (p.y < 0.0105 * uSole) c = vec3(0.62);
    else if (p.y < 0.0155 * uSole) c = mix(c, vec3(0.9), 0.5);
    return c;
  }
  if (isArm) {
    if (vReg.z < 0.5 && vArmS < sleeve) { c = top; if (jacket > 0.5 && vArmS > sleeve - 0.08) c *= 0.88; }   // sleeve (jacket cuffs a shade darker)
  } else if (isLeg) {
    float hem = 0.517 * (1.0 - cover);
    if (dress < 0.5 && p.y > hem) c = bot;                         // trousers / shorts
    else if (tight > 0.5 && dress > 0.5) c = bot;                  // tights under a dress
    if (dress < 0.5 && p.y > hem && p.y < hem + 0.006) c *= 0.82;  // hem
  } else if (p.y < 0.846) {                                        // torso below the neck
    float hemTop = jacket > 0.5 ? 0.455 : 0.50;                    // where the top ends (a jacket is longer)
    float neck = 0.846 - 0.034 * smoothstep(0.0, 0.05, p.z) * (1.0 - jacket * 0.6);   // the neckline dips at the front (a hood or jacket collar sits high)
    bool inTop = p.y > hemTop;
    if (inTop && p.y < neck) c = top;
    else if (!inTop) c = dress > 0.5 ? top : bot;
    if (dress < 0.5 && !inTop && p.y > hemTop - 0.006) c *= 0.8;   // the top's hem over the waistband
    // details
    if (inTop && p.z > 0.0) {
      if (jacket > 0.5) {
        c *= 1.0 - 0.45 * (1.0 - smoothstep(0.0012, 0.0022, abs(p.x)));        // zip
        if (vOut.x > 0.5 && p.y < 0.56 && p.y > 0.50) c *= 0.9 - 0.1 * smoothstep(0.045, 0.06, abs(p.x));   // pocket band
      }
    }
    if (dress < 0.5 && !inTop && p.y > 0.505 && p.y < 0.53) c = mix(c, vec3(0.05), 0.55);   // belt
  }
  // the face: eyes (white + dark iris), brows, mouth
  vec4 F = uFace[int(vVar + 0.5)];
  if (p.y > 0.862 && p.z > F.w * 0.55 && !isArm && !isLeg) {
    vec2 e = vec2(abs(p.x) - F.y, p.y - F.x);
    float white = pedEllipse(e, vec2(0.0092, 0.0050)), iris = pedEllipse(e - vec2(0.0, -0.0003), vec2(0.0049, 0.0049));
    c = mix(c, vec3(0.86, 0.84, 0.82), white * 0.9);
    c = mix(c, vec3(0.03, 0.02, 0.02), iris);
    float brow = pedEllipse(vec2(abs(p.x) - F.y * 1.02, p.y - (F.x + 0.0125)), vec2(0.0105, 0.0023));
    c = mix(c, uHair[int(vHair.x + 0.5)] * 0.7, brow * 0.85);
    float lip = pedEllipse(vec2(p.x, p.y - F.z), vec2(0.0125, 0.0022));
    c = mix(c, mix(skin, vec3(0.36, 0.10, 0.12), 0.65), lip * 0.9);
  }
  return c;
}
`;function Ip(r,e,t,n){Object.assign(r.uniforms,t.uniforms),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Sy+t.decl);let i=`vec3 pedP = vec3(0.0, 1.1, 0.0), pedN = vec3(0.0, 1.0, 0.0), pedRest = vec3(0.0);
if (!pedHidden()) pedPose(pedP, pedN, pedRest);   // an unworn part is collapsed to a point and never pays for the pose reads
`;n?(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i+`vec3 objectNormal = pedN;
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>",`vec3 transformed = pedP;
`+Ey),r.uniforms.uSkin={value:Lp.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uTop={value:qu.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uBot={value:Xu.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uAcc={value:Dp.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uHair={value:Fp.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uShoe={value:Np.map(s=>new k(...new Fe(s).toArray()))},r.uniforms.uFace={value:e.face},r.uniforms.uSole={value:e.sole??1},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Ty+Ay).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= pedColor();`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.32, pedGloss);
roughnessFactor = mix(roughnessFactor, 1.0, pedMatte);`)):r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",i+`vec3 transformed = pedP;
`)}var Wu={skin:3,top:3,bot:1,acc:0,hair:1,shoe:0,masc:.9,dress:0,sleeve:1,cover:1,jacket:1,tight:0,variant:1,mask:Ri.crop|Ri.hood|Ri.sneaker},Ry={you:()=>({...Wu,skin:2,top:3,bot:4,shoe:0}),officer:()=>({...Wu,skin:Math.random()*9|0,top:3,bot:0,shoe:1,jacket:0,sleeve:.36,variant:[1,3,5,0][Math.random()*4|0],mask:Ri.crop|Ri.cap|Ri.boot}),driver:()=>{let r=Math.random()<.5,e=Math.random;return{...Wu,skin:e()*9|0,top:e()*qu.length|0,bot:e()*Xu.length|0,hair:e()*5|0,shoe:e()*4|0,masc:r?.1:.9,jacket:0,sleeve:e()<.5?.36:1,variant:(r?0:1)+2*(e()*3|0),mask:(r?Ri.crop|(e()<.5?Ri.long:Ri.bun):Ri.crop)|Ri.sneaker}}},Pl=class{constructor(e=14){this.max=e,this.list=[]}async load(e,t){let[n,i]=await Promise.all([fetch(e("people.json")).then(h=>h.json()),fetch(e("people.bin")).then(h=>h.arrayBuffer())]),s=new Uint8Array(i);s[0]===31&&s[1]===139&&(s=Sl(s));let a=wy(n,s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)),o=a.lods[0],c=o.geo;this.at={};for(let h of["iAnim","iPose","iPal","iHair","iOut"])c.setAttribute(h,this.at[h]=new sn(new Float32Array(this.max*4),4));let l=new ht({roughness:.82});l.onBeforeCompile=h=>{Ip(h,a,o,!0),h.fragmentShader=h.fragmentShader.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")},l.customProgramCacheKey=()=>"people";let u=new Es({depthPacking:Qa});u.onBeforeCompile=h=>Ip(h,a,o,!1),u.customProgramCacheKey=()=>"people-depth";let f=this.mesh=new Jn(c,l,this.max);return f.customDepthMaterial=u,f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,f.count=0,t.add(f),this.m4=new qe,this.q=new It,this.p=new k,this.s=new k(1,1,1),this}add(e,t,n,i,s){if(this.list.length>=this.max){let o=this.list.findIndex(c=>c.kind==="driver");if(o<0)return null;this.list.splice(o,1)}let a={kind:e,x:t,y:n,z:i,yaw:s,v:0,ph:0,up:0,look:Ry[e](),t:0};return this.list.push(a),a}drop(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1)}draw(){let e=0,t=this.at;for(let n of this.list){if(n.hide)continue;let i=n.look;this.mesh.setMatrixAt(e,this.m4.compose(this.p.set(n.x,n.y,n.z),this.q.setFromAxisAngle(St.DEFAULT_UP,n.yaw),this.s)),t.iAnim.setXYZW(e,n.ph,Math.min(1.15,Math.abs(n.v)/3.2),i.mask,Math.min(.16,Math.max(0,n.v-2)*.035)),t.iPose.setXYZW(e,0,n.up,i.variant,0),t.iPal.setXYZW(e,i.skin,i.top,i.bot,i.acc),t.iHair.setXYZW(e,i.hair,i.shoe,i.masc,i.dress),t.iOut.setXYZW(e,i.sleeve,i.cover,i.jacket,i.tight),e++}if(this.mesh.count=e,this.mesh.visible=e>0,e){this.mesh.instanceMatrix.needsUpdate=!0;for(let n in t)t[n].needsUpdate=!0}}shift(e,t){for(let n of this.list)n.x-=e,n.z-=t}};var Cy=(r,e,t)=>r<e?e:r>t?t:r,Up={...Ei,gears:[...Ei.gears],mu:[...Ei.mu]},Py={sedan:{mass:1500,Ix:2250,Iy:2550,Iz:700,k:6e4,c:5200,arb:12e3,mu:[1.16,.86,.72],power:185e3,torque:360,redline:6500,gears:[3.6,2.15,1.46,1.08,.84,.66],final:3.55,rearDrive:.1,brake:15500,drag:.46,down:.3,travel:.18},cross:{mass:1750,Ix:2600,Iy:2900,Iz:820,k:68e3,c:6e3,arb:14e3,mu:[1.12,.9,.78],power:205e3,torque:420,redline:6400,gears:[3.7,2.2,1.5,1.1,.85,.66],final:3.6,rearDrive:.35,brake:17e3,drag:.54,down:.25,travel:.2},suv:{mass:2100,Ix:3300,Iy:3600,Iz:1100,k:84e3,c:7400,arb:21e3,mu:[1.08,.92,.82],power:245e3,torque:540,redline:6200,gears:[3.8,2.3,1.55,1.15,.88,.68],final:3.6,rearDrive:.5,brake:20500,drag:.62,down:.25,travel:.22}},Iy={power:33e4,torque:640,mu:[1.32,.98,.84]},ju=class{constructor(e,t){this.view=e,this.root=e.root,this.mats={paint1:{color:new Fe(8947848)}},t.add(this.root),this.wheelC=e.b.w,this.radius=e.b.R}get damage(){return this.view.hurt*1.4}dent(e,t,n,i,s){this.view.dent(e,t,n,i,s)}repair(){this.view.repair()}setPaint(){}update(e,t){let n=this.view,i=this._u||(this._u=new k);n.set(0,0,0,0,0,0,t.steer,0,5),this.root.position.copy(t.pos).addScaledVector(i.set(0,1,0).applyQuaternion(t.q),-t.cg),this.root.quaternion.copy(t.q),n.w.forEach((s,a)=>{s.spin.rotation.x=t.w[a].ang*s.s,s.piv.position.y=n.b.w[a].y+(t.w[a].on?t.w[a].x-.06:-.08)})}};function Ku(r,e,t){let n=t?{...Py[t.body],...t.cop?Iy:{}}:Up;Object.assign(Ei,Up,n),r.r=e.radius,r.cg=t?t.body==="sedan"?.5:.6:.46,r.w.forEach((i,s)=>{i.p.set(e.wheelC[s].x,0,e.wheelC[s].z),i.x=0}),r.flat=0,r.gear=1,r.rpm=900}var Il=class{constructor(e){this.W=e,this.on=!1,this.loose=[],this.o={},this.sol=[]}near(){let e=this.me,t=this.W,n=3.3,i=null,s=(a,o,c,l,u)=>{if(Math.abs(l)>6.5)return;let f=e.x-a,h=e.z-o,p=Math.sin(c),m=Math.cos(c),x=Math.max(0,Math.abs(f*m-h*p)-1),g=Math.max(0,Math.abs(f*p+h*m)-1.9),d=Math.hypot(x,g);d<n&&(n=d,i={...u,x:a,z:o,yaw:c})};for(let a of t.streets.cars)s(a.x,a.z,a.yaw,a.v,{npc:a});for(let a of t.law.units)a.dead||s(a.x,a.z,a.yaw,a.v,{unit:a});i&&(n=Math.min(n,.5));for(let a of this.loose)s(a.x,a.z,a.yaw,0,{loose:a});return i}leave(e,t,n){let i=new k(0,0,1).applyQuaternion(e.q),s=Math.atan2(i.x,i.z),a=Math.sin(s),o=Math.cos(s),c=this.W.g,l=e.pos.x+o*1.75,u=e.pos.z-a*1.75;c.yref=e.pos.y+.5;let f=this.me=this.W.people.add("you",l,c.height(l,u),u,s);for(this.on=!0,this.loose.push({car:t,hero:n,x:e.pos.x,z:e.pos.z,yaw:s,y:e.pos.y-e.cg,q:e.q.clone(),flat:e.flat,ex:this.solid(e.pos.x,e.pos.z,s,e.pos.y)});this.loose.length>4;){let h=this.loose.findIndex(m=>!m.hero);if(h<0)break;let p=this.loose.splice(h,1)[0];p.car.view.free(),this.unsolid(p)}return f}solid(e,t,n,i){let s=this.W.g.O,a=[-1.3,0,1.3].map(o=>({x:e+s.x+Math.sin(n)*o,z:t+s.y+Math.cos(n)*o,y:i,r:.95}));return(this.W.g.extra||=[]).push(...a),a}unsolid(e){this.W.g.extra=(this.W.g.extra||[]).filter(t=>!e.ex.includes(t))}take(e){let t=this.W,n=Math.sin(e.yaw),i=Math.cos(e.yaw);if(this.on=!1,t.people.drop(this.me),e.loose){let l=e.loose;return this.loose.splice(this.loose.indexOf(l),1),this.unsolid(l),{car:l.car,hero:l.hero,x:l.x,z:l.z,yaw:l.yaw,y:l.y,flat:l.flat}}let s=e.npc||e.unit,a=s.x+i*1.9,o=s.z-n*1.9,c=t.people.add(e.unit?"officer":"driver",a,s.y,o,Math.atan2(this.me.x-a,this.me.z-o));return c&&(c.up=1,c.scared=e.unit?3.4:1.3),e.npc?t.streets.cars.splice(t.streets.cars.indexOf(s),1):(t.law.units.splice(t.law.units.indexOf(s),1),s.view.lights(!1)),{car:new ju(s.view,t.scene),view:s.view,x:s.x,z:s.z,yaw:s.yaw,y:s.y,cop:!!e.unit,a:s.a}}block(e,t=.34){let n=this.W,i=n.g,s=i.O,a=i.f.walls.get(i.f.ck(e.x+s.x,e.z+s.y));if(a)for(let c of a){let l=e.x+s.x-c.ax,u=e.z+s.y-c.az,f=l*c.tx+u*c.tz,h=l*c.tz-u*c.tx;f>-t&&f<c.l+t&&h<t&&h>-1.4&&(e.x+=c.tz*(t-h),e.z-=c.tx*(t-h))}for(let c of i.solids(e.x,e.z,this.sol)){let l=e.x-c.x,u=e.z-c.z,f=Math.hypot(l,u),h=c.r+t;f<h&&f>.01&&(e.x+=l/f*(h-f),e.z+=u/f*(h-f))}let o=c=>{let l=e.x-c.x,u=e.z-c.z;if(Math.abs(l)>4||Math.abs(u)>4)return;let f=Math.sin(c.yaw),h=Math.cos(c.yaw),p=l*h-u*f,m=l*f+u*h,x=1.02+t-Math.abs(p),g=2.35+t-Math.abs(m);if(x>0&&g>0)if(x<g){let d=Math.sign(p||1)*x;e.x+=d*h,e.z-=d*f}else{let d=Math.sign(m)*g;e.x+=d*f,e.z+=d*h}};for(let c of n.streets.cars)o(c);for(let c of n.law.units)o(c)}stand(e,t){let n=this.W.g;n.yref=e.y+.6;let i=n.height(e.x,e.z,this.o);e.y+=(i-e.y)*Math.min(1,t*14),e.ph+=Math.abs(e.v)*t*2.35*Math.sign(e.v||1)}update(e,t){let n=this.me;n.yaw+=t.steer*e*(t.throttle>.1?2.5:3.1);let i=t.throttle>.1?6.6*t.throttle:t.brake>.1?-2.3:0;n.v+=Cy(i-n.v,-e*22,e*16);let s=n.x,a=n.z;n.x+=Math.sin(n.yaw)*n.v*e,n.z+=Math.cos(n.yaw)*n.v*e,this.block(n),n.real=(n.real??0)+(Math.min(9,Math.hypot(n.x-s,n.z-a)/Math.max(e,.004))-(n.real??0))*Math.min(1,e*8);let o=n.v;n.v=Math.sign(o)*Math.min(Math.abs(o),n.real+1.2),this.stand(n,e),n.v=o}sight(e,t,n,i,s){let a=this.W.g,o=a.O,c=s,l=!1;for(let u=.5;u<=s+.3;u+=.5){let f=e-n*u+o.x,h=t-i*u+o.y,p=a.f.walls.get(a.f.ck(f,h));if(p)for(let x of p){let g=(f-x.ax)*x.tz-(h-x.az)*x.tx,d=(f-x.ax)*x.tx+(h-x.az)*x.tz,v=(e+o.x-x.ax)*x.tz-(t+o.y-x.az)*x.tx;d>-.2&&d<x.l+.2&&g<.25&&v>0&&(c=Math.min(c,u-.5))}let m=x=>{let g=f-o.x-x.x,d=h-o.y-x.z,v=Math.sin(x.yaw),b=Math.cos(x.yaw);Math.abs(g*b-d*v)<1.35&&Math.abs(g*v+d*b)<2.8&&(l=!0)};if(u<=s){for(let x of this.W.streets.cars)m(x);for(let x of this.W.law.units)m(x);for(let x of this.loose)m(x)}}return{far:Math.max(.9,c),car:l}}others(e,t,n){let i=this.W,s=i.people.list;for(let a=s.length-1;a>=0;a--){let o=s[a];if(o===this.me)continue;o.t+=e;let c=Math.hypot(o.x-t,o.z-n);if(c>150||o.t>60){s.splice(a,1);continue}if(o.scared>0)o.scared-=e,o.v=0,o.scared<=0&&o.kind==="driver"&&(o.run=Math.atan2(o.x-t,o.z-n)+Math.random()-.5);else if(o.up=Math.max(0,o.up-e*3),o.kind==="driver")o.yaw+=Math.atan2(Math.sin(o.run-o.yaw),Math.cos(o.run-o.yaw))*Math.min(1,e*6),o.v=4.6;else{let f=Math.atan2(t-o.x,n-o.z);if(o.yaw+=Math.atan2(Math.sin(f-o.yaw),Math.cos(f-o.yaw))*Math.min(1,e*7),o.v=this.on&&i.law.on&&c>1.1?6.25:0,o.det>0?(o.det-=e,o.yaw=f+o.side*1.35):o.v&&o.real<2.2&&o.t>1&&(o.det=.9+Math.random()*.5,o.side=-(o.side||(Math.random()<.5?1:-1))),!this.on&&o.t>6&&c>40){s.splice(a,1);continue}}let l=o.x,u=o.z;o.x+=Math.sin(o.yaw)*o.v*e,o.z+=Math.cos(o.yaw)*o.v*e,this.block(o),o.real=(o.real??6)+(Math.min(9,Math.hypot(o.x-l,o.z-u)/Math.max(e,.004))-(o.real??6))*Math.min(1,e*6),this.stand(o,e)}}clear(){this.me&&this.W.people.drop(this.me),this.on=!1;for(let e of this.loose)this.unsolid(e),e.hero||e.car.view.free();this.loose=[],this.W.people.list.length=0}shift(e,t){this.W.people.shift(e,t);for(let n of this.loose)n.x-=e,n.z-=t}park(){for(let e of this.loose)e.car.root.visible=!0,e.car.root.position.set(e.x,e.y,e.z),e.car.root.quaternion.copy(e.q)}},zp=r=>r.unit?`Take the ${Mt[r.unit.a].call} car`:r.loose?r.loose.hero?"Your car":"Get in":"Take this car";var Ds=new URLSearchParams(location.search),Le=r=>document.querySelector(r),Yu=Ds.has("phone")||matchMedia("(pointer: coarse)").matches,Op=Ds.has("qa"),Ki=r=>window.__files?window.__files[r]:new URL("assets/"+r,document.baseURI).href,un=(r,e,t)=>Math.max(e,Math.min(t,r)),kp=(r,e,t)=>r+(e-r)*t,Zn=k,ut=!Ds.has("practice"),Ly=Ds.get("q")||(Yu?"low":"high"),fs=Ly==="low",fn=fs?{pr:1.5,grass:17e3,gsize:ut?48:46,shadow:1536,span:38,ao:!1,msaa:2,blur:5,traffic:3,lod:.72,low:!0,tiles:4,l0:1,l1:2,trees:.62,lawn:{n:128,step:18},cars:7,cops:8}:{pr:1.5,grass:ut?76e3:62e3,gsize:ut?96:84,shadow:3072,span:58,ao:!0,msaa:4,blur:9,traffic:6,lod:1.15,low:!1,tiles:7,l0:1,l1:3,trees:1,lawn:{n:256,step:44},cars:18,cops:10};if(ut&&!fs&&!Ds.get("q"))try{let r=document.createElement("canvas").getContext("webgl2"),e=r.getExtension("WEBGL_debug_renderer_info"),t=e?r.getParameter(e.UNMASKED_RENDERER_WEBGL):"";r.getExtension("WEBGL_lose_context")?.loseContext(),/Intel|UHD|Iris|HD Graphics|Radeon\(TM\) Graphics|Vega/i.test(t)&&!/Arc/i.test(t)&&Object.assign(fn,{grass:15e3,gsize:44,res:.7,shadow:1024,span:34,ao:!1,msaa:2,blur:5,low:!0,tiles:5,l1:2,trees:.62,lawn:{n:128,step:18},cars:9,cops:8,pr:1})}catch{}async function Dy(){let r=Le("#bar"),e=ut?12:9,t=0,n=Object.values(Mt).map(P=>P.full),i=P=>(t++,ut&&(Le("#mroll").textContent=n.slice(0,Math.ceil(n.length*Math.min(1,t/8))).join(", ")),r.style.transform=`scaleX(${Math.min(1,t/e)})`,P),s;try{s=new ol({canvas:Le("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Op})}catch{Le("#msg").textContent="This phone or browser can\u2019t open 3D graphics. Try Safari or Chrome.";return}s.toneMapping=ai,s.outputColorSpace=yn,s.shadowMap.enabled=!0,s.shadowMap.type=Js,s.info.autoReset=!1,ut?Fu(290,3e-4):Fu();let a=new Ws,o=new mn(58,1,ut?.3:.25,ut?15e3:3600);a.fog=new Sa(10070715,1,3e3);let c=new Ks,l=Math.min(s.capabilities.getMaxAnisotropy(),fs?4:12),u={},f=async(P,H)=>{let re=await c.loadAsync(Ki(P+".webp"));re.colorSpace=H?Xt:Si,re.anisotropy=l,re.wrapS=re.wrapT=ri,u[P]=re};ut&&fn.low&&fp();let h=new hl().setMeshoptDecoder(ip),[p,,,m,x,g]=await Promise.all([ut?i(null):cp(Ki).then(i),Promise.all(["grass_d","rock_d","grav_d","asph_d","leaf_pine","leaf_oak","leaf_aspen","leaf_bush","bark_pine","bark_oak","bark_aspen","impostor"].map(P=>f(P,!0))).then(i),Promise.all(["grass_n","rock_n","grav_n","asph_n","sky"].map(P=>f(P,!1))).then(i),new dl().loadAsync(Ki("env.hdr")).then(i),h.loadAsync(Ki("car.glb")).then(i),ut?i(null):h.loadAsync(Ki("car_lo.glb")).then(i)]);await new Promise(P=>setTimeout(P));let d,v,b,y,M,w=null,S=null,_=null,E=null,A=null,C=0,F=0,L=null,I=0,O=null,V=null,W=null,ee=null,N=1,Y=0,te=0,me=1,ve="ember",Qe=[],Ye=null;if(ut){let P=new Fn(new Uint8Array([255,255,255,255]),1,1,vn);P.needsUpdate=!0,Yt.mask.value=P,d=w=new wl(Ki,a,u,fn),await w.start(),i()}else{d=new pl(p),Yt.hTex.value=Object.assign(new Fn(p.H,1024,1024,Ps,xn),{needsUpdate:!0});let P=new Fn(p.mask,1024,1024,vn);P.magFilter=Tt,P.minFilter=Wn,P.generateMipmaps=!0,P.needsUpdate=!0,Yt.mask.value=P}m.mapping=qr,a.environment=m,a.environmentRotation.set(0,-.254,0),a.environmentIntensity=1;let Je=new Zn(...so),Z=new Ys(16773336,9.4);Z.castShadow=!0,Z.shadow.mapSize.set(fn.shadow,fn.shadow);let ie=Z.shadow.camera,ye=fn.span;ie.left=ie.bottom=-ye,ie.right=ie.top=ye,ie.near=1,ie.far=320,Z.shadow.normalBias=.05,Z.shadow.bias=-4e-4,Z.shadow.radius=fs?1.5:2.2,a.add(Z,Z.target);let Ne=new $e(new Ua(3e3,32,16),new gn({side:kn,depthWrite:!1,uniforms:{t:{value:u.sky},s:{value:Je}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 s; void main() { vec3 v = normalize(d); float el = degrees(asin(v.y)); float e = el > 0.0 ? el * (1.0 + 0.36 * (1.0 - el / 90.0)) : el; float a = atan(v.z, v.x) - 0.254; vec2 u = vec2(a / 6.2831853 + 0.5, 1.0 - clamp((90.0 - e) / 96.0, 0.002, 0.998)); vec3 c = textureGrad(t, u, vec2(dFdx(v.x), 0.0) * 0.15, vec2(0.0, dFdy(v.y)) * 0.6).rgb; c = c * c * 6.0; c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.12);
      float g = max(dot(v, s), 0.0); c = c * 1.02 + vec3(1.0, 0.86, 0.62) * (pow(g, 900.0) * 9.0 + smoothstep(0.99985, 0.99996, g) * 30.0 + pow(g, 24.0) * 0.10); vec3 hz = mix(vec3(0.46, 0.60, 0.86), vec3(1.15, 0.98, 0.76), pow(g, 6.0) * 0.55) * 0.92; c = mix(hz, c, smoothstep(-1.0, 13.0, el) * 0.75 + 0.25 * smoothstep(6.0, 26.0, el)); gl_FragColor = vec4(c, 1.0); }`}));Ne.renderOrder=9,Ne.material.uniforms.t.value.wrapT=Gn,Ne.frustumCulled=!1,Ne.renderOrder=-1,a.add(Ne),ut?(M=Nu(fn.grass,fn.gsize,!!fn.low,{tex:w.lawnT,o:w.lawnO,org:w.org}),a.add(M),y={near:(P,H,re)=>(re.length=0,re),knock(){},update(){}},i()):(v=dp(d,u),a.add(v),a.add(pp(d,u)),a.add(gp(d)),M=Nu(fn.grass,fn.gsize,fs),a.add(M),i(),await new Promise(P=>setTimeout(P)),b=await mp(d,Ki,u,fs),a.add(b),y=new gl(d),a.add(y.group),i(),await new Promise(P=>setTimeout(P)));let ge=new ro(x),xe=ge;a.add(xe.root);let Ut=xe.wheelC,U=new vl(d,Ut,xe.radius),Oe=new bl(a,fs),dt=40;ut||U.place(dt,2.3);let nt=new $e(new Nn(2.7,5.3),new gn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{a:{value:.7}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float a; void main() { vec2 q = abs(v); float d = length(max(q - vec2(0.62, 0.78), 0.0) / vec2(0.38, 0.22)); gl_FragColor = vec4(0.0, 0.0, 0.0, a * pow(1.0 - min(d, 1.0), 1.5)); }"}));nt.geometry.rotateX(-Math.PI/2),a.add(nt);let Lt=["#d8dadd","#1b2a44","#7d1414","#2c2f33","#b98a1c","#234a35"],Vt=[];for(let P=0;P<(ut?0:fn.traffic);P++){let H=new ro(g,{player:!1});H.mats.paint1.color.set(Lt[P%Lt.length]),H.mats.paint2.color.set("#101113"),H.mats.caliper.color.set("#333333"),a.add(H.root),Vt.push({m:H,s:(dt+260+P*d.len/fn.traffic)%d.len,dir:P%2?-1:1,v:0,base:17+P*7%6,wreck:0,ph:{pos:new Zn,q:new It,cg:0,steer:0,speed:0,t:0,w:[0,1,2,3].map(re=>({on:!0,x:.055,front:re<2,ang:0}))},x:0,z:0,yaw:0,vx:0,vz:0,w:0})}let kt=new yl(s,fn),at=new _l(Ki),Rt=new Set,B={steer:0,gas:0,brake:0,hand:0,nos:0},et="menu",bt=0,D=!1,T={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"hand",ShiftLeft:"nos",ShiftRight:"nos",KeyN:"nos"};addEventListener("keydown",P=>{T[P.code]&&(Rt.add(T[P.code]),P.preventDefault()),!P.repeat&&(P.code==="KeyC"&&Me(),(P.code==="KeyF"||P.code==="KeyE")&&jt(),P.code==="KeyR"&&Be(),(P.code==="Escape"||P.code==="KeyP")&&be(!D),P.code==="Enter"&&et==="menu"&&!A?.open&&document.activeElement===document.body&&He())}),addEventListener("keyup",P=>Rt.delete(T[P.code])),addEventListener("blur",()=>Rt.clear());let X=(P,H)=>{let re=ue=>{ue.preventDefault(),P.setPointerCapture?.(ue.pointerId),B[H]=1,P.classList.add("on")},de=()=>{B[H]=0,P.classList.remove("on")};P.addEventListener("pointerdown",re);for(let ue of["pointerup","pointercancel","lostpointercapture"])P.addEventListener(ue,de)};X(Le("#gas"),"gas"),X(Le("#brk"),"brake"),X(Le("#hand"),"hand"),X(Le("#nos"),"nos"),Le("#use").addEventListener("pointerdown",P=>{P.preventDefault(),jt()});{let P=Le("#steer"),H=Le("#nub"),re=null,de=0,ue=q=>{if(q.pointerId!==re)return;let he=P.clientWidth*.36;B.steer=un((de-q.clientX)/he,-1,1),H.style.transform=`translateX(${-B.steer*he}px)`};P.addEventListener("pointerdown",q=>{q.preventDefault(),re=q.pointerId,P.setPointerCapture(re);let he=P.getBoundingClientRect();de=un(q.clientX,he.left+he.width*.32,he.right-he.width*.32),de=(de+he.left+he.width/2)/2,ue(q)}),P.addEventListener("pointermove",ue);let ne=q=>{q.pointerId===re&&(re=null,B.steer=0,H.style.transform="")};P.addEventListener("pointerup",ne),P.addEventListener("pointercancel",ne)}document.addEventListener("contextmenu",P=>P.preventDefault()),document.addEventListener("gesturestart",P=>P.preventDefault()),document.addEventListener("touchmove",P=>{et!=="menu"&&P.preventDefault()},{passive:!1});let J=0,Q={throttle:0,brake:0,steer:0,hand:0},pe=P=>{let H=(Rt.has("left")?1:0)-(Rt.has("right")?1:0),re=Rt.has("gas")?1:0,de=Rt.has("brake")?1:0,ue=Rt.has("hand")?1:0;J+=un(H-J,-P*(H?3.2:5.5),P*(H?3.2:5.5)),H=J,B.steer&&(H=Math.sign(B.steer)*Math.pow(Math.abs(B.steer),1.35)),re=Math.max(re,B.gas),de=Math.max(de,B.brake),ue=Math.max(ue,B.hand);let ne=navigator.getGamepads?.()[0];if(ne){let q=ne.axes[0];Math.abs(q)>.08&&(H=-Math.sign(q)*Math.pow((Math.abs(q)-.08)/.92,1.4)),re=Math.max(re,ne.buttons[7]?.value||0),de=Math.max(de,ne.buttons[6]?.value||0),ue=Math.max(ue,ne.buttons[0]?.value||0)}Q.throttle+=un(re-Q.throttle,-P*9,P*6),Q.brake+=un(de-Q.brake,-P*10,P*7),Q.steer=un(H,-1,1),Q.hand=ue,Q.nos=Rt.has("nos")||B.nos||navigator.getGamepads?.()[0]?.buttons[1]?.pressed?1:0},_e=Le("#say"),ae=0,se=(P,H="",re=1.7)=>{_e.innerHTML=`<b>${P}</b>${H?`<span>${H}</span>`:""}`,_e.classList.add("on"),ae=re},Me=()=>{bt=(bt+1)%3,kt.cut=!0},Be=()=>{if(ut){if(W.on){if(_.on){se("Grab a car");return}$n()}else _.on||$n();mt();return}let P=d.road(U.pos.x,U.pos.z)||d.road(...Se()),H=P?P.s:dt;U.place(H,2.3),xe.repair(),Oe.trk.forEach(re=>re.last=null),We=null,kt.cut=!0,Zt.air=0},Se=()=>{let P=1e12,H=0;for(let re=0;re<d.S;re+=4){let de=(d.X[re]-U.pos.x)**2+(d.Z[re]-U.pos.z)**2;de<P&&(P=de,H=re)}return[d.X[H],d.Z[H]]},be=P=>{et!=="drive"||O||A?.open||(D=P,Le("#pause").hidden=!P,at.mute(P),P||(di=performance.now()))};document.addEventListener("visibilitychange",()=>{document.hidden&&be(!0)});let He=()=>{et==="menu"&&(et="drive",document.body.className=(_?.on?"chase ":"")+"drive"+(ut?"":" practice"),at.start().catch(()=>{}),at.mute(!1),We=null,kt.cut=!0,ut&&(S.free=!0,_.calm=4,Bt()),Yu||se("W A S D or arrow keys",ut?"Shift nitro \xB7 Space handbrake \xB7 F get out or take a car \xB7 C camera \xB7 R fresh car":"Space handbrake \xB7 C camera \xB7 R reset",5))};Le("#go").addEventListener("click",He),Le("#cam").addEventListener("click",Me),Le("#rst").addEventListener("click",Be),Le("#pz").addEventListener("click",()=>be(!0)),Le("#res").addEventListener("click",()=>be(!1)),Le("#rep").addEventListener("click",()=>{Be(),be(!1)}),Le("#home").addEventListener("click",()=>{be(!1),et="menu",document.body.className="menu"+(ut?"":" practice"),ut?(_.clear(),S.free=!1,ct(),$n(),mt()):U.place(dt,2.3),xe.repair(),at.mute(!0),We=null,kt.cut=!0});let Ze=Le("#paint");for(let P in sr){let H=document.createElement("button");H.style.setProperty("--c",sr[P][0]),H.setAttribute("aria-label",P+" paint"),H.setAttribute("aria-pressed",P==="ember"),H.addEventListener("click",()=>{ge.setPaint(P),ve=P,S&&xe===ge&&(S.car=$[P]),Ze.querySelectorAll("button").forEach(re=>re.setAttribute("aria-pressed",re===H))}),Ze.append(H)}let it=Le("#map"),z=it.getContext("2d"),fe=132;it.width=it.height=fe*2;let oe=new Path2D;for(let P=0;!ut&&P<=d.S;P+=6){let H=P%d.S;oe[P?"lineTo":"moveTo"](d.X[H],d.Z[H])}oe.closePath();let we=()=>{if(ut)return A.mini(z,fe,ft(),W.on?W.me.yaw:Math.atan2(Ve.x,Ve.z),_.units);z.setTransform(1,0,0,1,0,0),z.clearRect(0,0,fe*2,fe*2);let P=Math.atan2(Ve.x,Ve.z);z.save(),z.beginPath(),z.arc(fe,fe,fe-3,0,7),z.fillStyle="rgba(10,14,16,.42)",z.fill(),z.clip(),z.translate(fe,fe*1.25),z.scale(.62,.62),z.rotate(Math.PI+P),z.translate(-U.pos.x,-U.pos.z),z.lineJoin="round",z.lineWidth=22,z.strokeStyle="rgba(0,0,0,.55)",z.stroke(oe),z.lineWidth=12,z.strokeStyle="#f2f4ef",z.stroke(oe);for(let H of Vt)z.beginPath(),z.arc(H.ph.pos.x,H.ph.pos.z,9,0,7),z.fillStyle="#ffb21a",z.fill();z.restore(),z.translate(fe,fe*1.25),z.beginPath(),z.moveTo(0,-17),z.lineTo(11,13),z.lineTo(0,7),z.lineTo(-11,13),z.closePath(),z.fillStyle="#ff5a1f",z.fill()},Re=Le("#rpm"),ce=Le("#spd"),je=Le("#gear"),ke=0,Dt=0,Ve=new Zn(0,0,1),En=new Zn,Et=new Zn,On=new Zn,Jt=new Zn,ds=new Zn(0,1,0),We=null,Tn=0,or=.6,mo=P=>{Ve.set(0,0,1).applyQuaternion(U.q),En.set(1,0,0).applyQuaternion(U.q);let H=U.speed,re=58;if(et==="menu"){or+=P*.13;let q=V!==null?V+Math.sin(or*1.4)*.09+(o.aspect>1.2?.15:.03):or,he=(o.aspect<1?9.4:7.4)+(V!==null?.8:0);Et.set(U.pos.x+Math.sin(q)*he,0,U.pos.z+Math.cos(q)*he),d.yref=U.pos.y+1,Et.y=Math.max(d.height(Et.x,Et.z)+.55,U.pos.y+(V!==null?1.15:.35+.35*Math.sin(q*.7))),On.copy(U.pos),On.y+=o.aspect<1?V!==null?-1.55:-.75:-.55,o.aspect>1.2&&(Jt.subVectors(On,Et).cross(ds).normalize(),On.addScaledVector(Jt,-1.25)),re=40}else if(ut&&W.on){let q=W.me;(!We||!We.foot)&&(We={h:q.yaw,y:q.y,foot:1}),We.h+=Math.atan2(Math.sin(q.yaw-We.h),Math.cos(q.yaw-We.h))*Math.min(1,P*6),We.y+=(q.y-We.y)*Math.min(1,P*10);let he=W.sight(q.x,q.z,Math.sin(We.h),Math.cos(We.h),o.aspect<1?4.6:3.9);We.D=(We.D??he.far)+(he.far-(We.D??he.far))*Math.min(1,P*(he.far<We.D?14:4)),We.l=(We.l??0)+((he.car||he.far<2.4?1.45:0)-(We.l??0))*Math.min(1,P*5);let De=We.D;Et.set(q.x-Math.sin(We.h)*De,We.y+2.05+We.l,q.z-Math.cos(We.h)*De),d.yref=Et.y,Et.y=Math.max(Et.y,d.height(Et.x,Et.z)+.5),On.set(q.x+Math.sin(We.h)*3,We.y+1.25,q.z+Math.cos(We.h)*3),re=60}else if(bt===2)Et.copy(U.pos).addScaledVector(Ve,.95).addScaledVector(Jt.set(0,1,0).applyQuaternion(U.q),.72),On.copy(Et).addScaledVector(Ve,20),re=66+Math.min(12,H*.16);else{let q=U.v.x,he=U.v.z,De=Math.hypot(q,he),on=Math.atan2(Ve.x,Ve.z);if(De>4&&U.v.dot(Ve)>0){let tn=Math.atan2(q,he);on+=un(Math.atan2(Math.sin(tn-on),Math.cos(tn-on)),-.9,.9)*.62}(!We||We.foot)&&(We={h:on,y:U.pos.y,d:5.6,p:0}),We.h+=Math.atan2(Math.sin(on-We.h),Math.cos(on-We.h))*Math.min(1,P*5.2),We.y+=(U.pos.y-We.y)*Math.min(1,P*11);let en=bt===1,Pt=un((H-(We.v??H))/Math.max(P,.001),-12,12);if(We.v=H,We.a=kp(We.a||0,Pt,Math.min(1,P*3)),ut){let tn=0,Xn=U.pos.x-Math.sin(We.h)*6,xo=U.pos.z-Math.cos(We.h)*6;for(let la of _.units)Math.hypot(la.x-Xn,la.z-xo)<4.2&&(tn=1);We.up=kp(We.up||0,tn,Math.min(1,P*2.5))}let dn=(en?4.5:5.7)+H*.012+We.a*.035+(o.aspect<1?.9:0),Pn=(We.up||0)*1.25+(en?1.15:1.62)+(o.aspect<1?.35:0);Et.set(U.pos.x-Math.sin(We.h)*dn,We.y+Pn,U.pos.z-Math.cos(We.h)*dn),d.yref=Et.y;let yt=d.height(Et.x,Et.z)+.55;Et.y<yt&&(Et.y=yt),On.set(U.pos.x+Math.sin(We.h)*6,We.y+.78+un(Ve.y*3,-1.4,1.2),U.pos.z+Math.cos(We.h)*6),re=56+Y*11+Math.min(20,H*.24)+(o.aspect<1?8:0)}Tn=Math.max(0,Tn-P*1.9);let de=et==="drive"&&U.w.some(q=>q.on&&q.kind)?Math.min(.02,H*5e-4):Math.min(.004,H*5e-5),ue=Tn*Tn*.22+de,ne=U.t*31;Et.x+=Math.sin(ne*1.1)*ue,Et.y+=Math.sin(ne*1.7+1)*ue,Et.z+=Math.cos(ne*1.3)*ue,o.position.copy(Et),o.up.set(0,1,0),bt===2&&et!=="menu"&&o.up.applyQuaternion(U.q),o.lookAt(On),o.fov+=(re-o.fov)*Math.min(1,et==="menu"?1:P*4),o.updateProjectionMatrix(),o.updateMatrixWorld()},Yi=(P,H)=>{let re=P.ph;if(re.t+=H,P.wreck){P.wreck+=H;let Pt=Math.hypot(P.vx,P.vz),dn=Math.max(0,1-7.5*H/Math.max(Pt,.01));if(P.vx*=dn,P.vz*=dn,P.w*=1-1.5*H,P.x+=P.vx*H,P.z+=P.vz*H,P.yaw+=P.w*H,P.v=Pt,P.wreck>14&&Math.hypot(P.x-U.pos.x,P.z-U.pos.z)>170){P.wreck=0,P.m.repair();let Pn=d.road(...Se());P.s=((Pn?Pn.s:0)+420+Math.random()*500)%d.len,P.v=10}}else{let Pt=P.base,dn=d.at(P.s,P.dir*2.3);Pt=Math.min(Pt,5.2/Math.sqrt(Math.max(.004,Math.abs(dn.k))));let Pn=d.road(U.pos.x,U.pos.z);if(Pn&&et==="drive"){let tn=(Pn.s-P.s)*P.dir;tn=(tn%d.len+d.len)%d.len,tn<26&&Math.abs(Pn.d-P.dir*2.3)<2.2&&(Pt=Math.min(Pt,Math.max(0,(tn-8)*.8)))}for(let tn of Vt)tn!==P&&!tn.wreck&&tn.dir===P.dir&&((tn.s-P.s)*P.dir%d.len+d.len)%d.len<22&&(Pt=Math.min(Pt,tn.v*.8));P.v+=un(Pt-P.v,-7*H,2.5*H),P.s=(P.s+P.dir*P.v*H+d.len)%d.len;let yt=d.at(P.s,P.dir*2.3);P.x=yt.x,P.z=yt.z,P.yaw=Math.atan2(yt.ux*P.dir,yt.uz*P.dir),P.vx=Math.sin(P.yaw)*P.v,P.vz=Math.cos(P.yaw)*P.v,re.steer=un(-yt.k*2.7*P.dir,-.4,.4)}let de=Math.sin(P.yaw),ue=Math.cos(P.yaw),ne=(Pt,dn)=>d.height(P.x+dn*ue+Pt*de,P.z-dn*de+Pt*ue),q=(ne(1.4,.8)+ne(1.4,-.8))/2,he=(ne(-1.4,.8)+ne(-1.4,-.8))/2,De=(ne(1.4,.8)+ne(-1.4,.8))/2,on=(ne(1.4,-.8)+ne(-1.4,-.8))/2;re.pos.set(P.x,(q+he)/2,P.z),re.q.setFromEuler(new Kn(-Math.atan2(q-he,2.8),P.yaw,Math.atan2(De-on,1.6),"YXZ"));for(let Pt of re.w)Pt.ang+=P.v/xe.radius*H;re.speed=P.v;let en=Math.hypot(P.x-o.position.x,P.z-o.position.z);if(P.m.root.visible=en<700,en<700&&P.m.update(H,re,!1,0),et==="drive"&&U.touch&&Math.hypot(P.x-U.pos.x,P.z-U.pos.z)<6&&Math.abs(re.pos.y-U.pos.y+.46)<1.3)for(let Pt of[1.55,.5,-.5,-1.55]){let dn=P.x+Pt*de,Pn=P.z+Pt*ue,yt=U.touch(dn,Pn,.92);if(!yt)continue;let tn=U.hits.length,Xn=U.bump(yt.x,yt.z,yt.nx,yt.nz,.18,.35,yt.pen*.6,"car",1350,P.vx,P.vz);if(P.x-=yt.nx*yt.pen*.5,P.z-=yt.nz*yt.pen*.5,Xn>300){P.vx-=yt.nx*Xn/1350,P.vz-=yt.nz*Xn/1350,P.w+=un(((yt.z-P.z)*-yt.nx-(yt.x-P.x)*-yt.nz)*Xn/2600,-4,4),P.wreck||(P.wreck=.01);let xo=U.hits[tn];if(xo){let la=yt.x-P.x,Zu=yt.z-P.z;P.m.dent(un(la*ue-Zu*de,-1,1),un(la*de+Zu*ue,-2.3,2.3),-(yt.nx*ue-yt.nz*de),-(yt.nx*de+yt.nz*ue),xo.imp,"car")}}}},Zt={air:0,drift:0,top:0,smash:0,smT:0},cr=[],aa=[],Fs=0,oa=new Zn,ps=P=>{let H=U.q,re=Jt,de=0;for(let q of U.hits){if(q.kind==="prop"){let De=q.o;if(!De.up)continue;y.knock(De,...De.hit),at.hit(4,"prop"),Tn=Math.max(Tn,.22),Zt.smash++,Zt.smT=1.2,Oe.chunk(De.x,De.y+.6,De.z,U.v.x*.7,1,U.v.z*.7,De.m>40?10:7,De.m>40?["#a5822f","#c4a04a"]:De.m===9?["#c98d10","#777"]:["#6f5a43","#8a745a","#4f4030"],.08),q.imp>2&&xe.dent(...lr(q),1.2+q.imp*.45,"prop");continue}let he=U.pos.y-.05;if(q.imp>1.3){if(xe.dent(...lr(q),q.imp,q.kind),q.done||at.hit(q.imp,q.kind),de=Math.max(de,q.imp),q.kind!=="tree"&&Oe.spark(q.x,he,q.z,U.v.x*.5+q.nx*3,1,U.v.z*.5+q.nz*3,6+q.imp*2),Oe.chunk(q.x,he,q.z,U.v.x*.5+q.nx*2,1,U.v.z*.5+q.nz*2,Math.min(22,q.imp*1.6),[xe.mats.paint1.color.getHex(),"#111","#888","#cfd8dc"],.05),q.imp>6)for(let De=0;De<6;De++)Oe.puff(q.x,he,q.z,Math.random()*2-1,1,Math.random()*2-1,.6,2.6,1.4,.3,q.kind==="tree"?[.42,.36,.26]:[.6,.6,.6])}else q.slide>5&&q.kind==="rail"&&Math.random()<.7&&(Oe.spark(q.x,he,q.z,U.v.x*.7,.5,U.v.z*.7,3),Math.random()<.12&&(xe.dent(...lr(q),2.2,"rail"),at.hit(1.5,"prop")))}if(de&&(Tn=Math.max(Tn,Math.min(1,de/11))),de>(ut?13:9)&&(ps.w||0)<Yt.time.value&&(ps.w=Yt.time.value+7,se("WRECKED",Yu?"tap \u21BA for a fresh car":"R for a fresh car",2.6)),U.landed){let q=U.landed;if(U.landed=0,q>2.2){Tn=Math.max(Tn,Math.min(.75,q/13)),at.hit(Math.min(7,q*.7),"land");for(let he of U.w)for(let De=0;De<4;De++)Oe.puff(he.at.x,he.at.y+.15,he.at.z,Math.random()*4-2+U.v.x*.2,1,Math.random()*4-2+U.v.z*.2,.5,2.4,1.2,.32,he.kind?[.5,.42,.28]:[.66,.66,.66]);q>9&&xe.dent(0,2.1,0,-1,q*.7,"land")}}if(U.scrape){let q=U.scrape;U.scrape=null,q.kind===0&&Oe.spark(q.at.x,q.at.y,q.at.z,U.v.x*.6,.5,U.v.z*.6,4),q.hard>4.5&&(at.hit(q.hard,"body"),Tn=Math.max(Tn,.5),Jt.subVectors(q.at,U.pos).applyQuaternion(U.q.clone().invert()),xe.dent(un(Jt.x,-1,1),un(Jt.z,-2.3,2.3),-Math.sign(Jt.x)*.5,-Math.sign(Jt.z)*.7,q.hard,"body"))}let ue=U.speed;En.set(1,0,0).applyQuaternion(U.q),U.w.forEach((q,he)=>{let De=q.on?q.slip:0;if(Oe.mark(he,q.at.x,d.height(q.at.x,q.at.z)+.025,q.at.z,En.x,En.z,q.on?q.kind===0?De:Math.min(.55,.25+De)*(ue>2?1:0):0),!q.on)return;let on=q.kind===0?De>.3?De*34:0:Math.min(1,ue/16)*(q.front?6:20)*(1+De);for(q.owe=(q.owe||0)+on*P;q.owe>1;){q.owe--;let en=()=>Math.random()-.5;q.kind===0?Oe.puff(q.at.x,q.at.y+.15,q.at.z,U.v.x*.22+en()*1.5,.5+Math.random()*.7,U.v.z*.22+en()*1.5,.55,2.8+De,1.1+Math.random(),.3*De,[.8,.81,.83]):(Oe.puff(q.at.x,q.at.y+.1,q.at.z,U.v.x*.25+en()*2,.7+Math.random(),U.v.z*.25+en()*2,.5,2.6,1+Math.random()*.8,.2+.1*De,q.kind===1?[.62,.55,.43]:[.44,.4,.26]),Math.random()<.35&&ue>8&&Oe.chunk(q.at.x,q.at.y+.1,q.at.z,-Ve.x*3+U.v.x*.5,1.5,-Ve.z*3+U.v.z*.5,1,["#2f3a14","#4a3a24","#5b6a22"],.035))}}),xe.damage>1.6&&Math.random()<P*9*Math.min(1,xe.damage-1.4)&&(Jt.set((Math.random()-.5)*.8,.5,1.6).applyQuaternion(U.q).add(U.pos),Oe.puff(Jt.x,Jt.y,Jt.z,U.v.x*.6,1.2,U.v.z*.6,.35,1.9,1.5,xe.damage>3?.3:.17,xe.damage>3?[.24,.24,.25]:[.86,.88,.9])),U.air>.3?Zt.air=U.air:Zt.air&&U.air===0&&(Zt.air>.55&&se(Zt.air>1.4?"HUGE AIR":"AIR",Zt.air.toFixed(1)+" seconds"),Zt.air=0);let ne=ue>9&&!U.air?Math.abs(Math.atan2(U.v.dot(En),Math.abs(U.v.dot(Ve)))):0;ne>.24?Zt.drift+=P:(Zt.drift>1.1&&se("DRIFT",Zt.drift.toFixed(1)+" seconds"),ne<.12&&(Zt.drift=0)),Zt.smT>0&&(Zt.smT-=P)<=0&&(Zt.smash>2&&se("SMASH",Zt.smash+" things flattened"),Zt.smash=0)},lr=P=>{let H=P.x-U.pos.x,re=P.z-U.pos.z,de=Math.atan2(Ve.x,Ve.z),ue=Math.sin(de),ne=Math.cos(de);return[un(H*ne-re*ue,-1,1),un(H*ue+re*ne,-2.3,2.3),P.nx*ne-P.nz*ue,P.nx*ue+P.nz*ne]},di=performance.now(),pi=fn.res||1,Ns=16,go=0,ca=0,ms=()=>{let P=innerWidth,H=innerHeight,re=Math.min(devicePixelRatio||1,fn.pr)*pi;s.setPixelRatio(1),s.setSize(Math.round(P*re),Math.round(H*re),!1),kt.size(Math.round(P*re),Math.round(H*re)),o.aspect=P/H,o.updateProjectionMatrix()};addEventListener("resize",ms),ms();let R=()=>{let P=ye*2/fn.shadow,H=Jt.copy(et==="menu"?U.pos:o.position);et!=="menu"&&(o.getWorldDirection(On),H.addScaledVector(On.setY(0).normalize(),ye*.62),H.y=(ut?ft():U).pos.y);let re=R.l||(R.l=new qe().lookAt(Je,new Zn,ds)),de=R.i||(R.i=re.clone().invert());H.applyMatrix4(de),H.x=Math.round(H.x/P)*P,H.y=Math.round(H.y/P)*P,H.applyMatrix4(re),Z.target.position.copy(H),Z.position.copy(H).addScaledVector(Je,160),Z.target.updateMatrixWorld()},G=P=>{if(Yt.time.value+=P,pe(P),ur.drive&&Object.assign(Q,ur.drive(U,d)),et==="menu"&&Object.assign(Q,{throttle:0,brake:0,steer:.35,hand:1}),ut?w.solids(U.pos.x,U.pos.z,cr):b.userData.solids(U.pos.x,U.pos.z,cr),y.near(U.pos.x,U.pos.z,aa),oa.copy(U.v),ut&&W.on){W.update(P,Q);let ue=W.me;Ye.pos.set(ue.x,ue.y+.5,ue.z),Ye.v.set(Math.sin(ue.yaw)*ue.v,0,Math.cos(ue.yaw)*ue.v),Ye.speed=ue.real||0,U.hits.length=0}else{if(ut){let ue=et==="drive"&&Q.nos&&N>.02&&Q.throttle>.1&&U.gear>0;U.boost=ue?1:0,N=un(N+(ue?-P/3.4:P*(.05+(Zt.drift>.3?.16:0))),0,1)}Y+=((U.boost||0)-Y)*Math.min(1,P*5),U.step(P,Q,cr,aa)}for(let ue of Vt)Yi(ue,P);ut&&gs(P),Ve.set(0,0,1).applyQuaternion(U.q),Fs=U.v.clone().sub(oa).divideScalar(Math.max(P,.001)).dot(En);let H=ut&&W.on;if(et==="drive"&&!H&&ps(P),H||xe.update(P,U,Q.brake>.1&&U.gear>0,Fs),y.update(P,U.pos),d.yref=U.pos.y+2,Oe.update(P,(ue,ne)=>d.height(ue,ne)),d.yref=U.pos.y,U.shifted&&(at.shift(U.shifted>0),U.shifted=0),Jt.set(0,1,0).applyQuaternion(U.q),et==="drive"&&!H&&Jt.y<.35&&U.speed<3){if(Dt+=P,Dt>1.8){Dt=0;let ue=Math.atan2(Ve.x,Ve.z);U.q.setFromAxisAngle(ds,ue),U.om.set(0,0,0),U.v.set(0,0,0),d.yref=U.pos.y,U.pos.y=d.height(U.pos.x,U.pos.z)+.8}}else Dt=0;d.yref=U.pos.y+1,!H&&(!ut&&Math.hypot(U.pos.x,U.pos.z)>1210||U.pos.y<d.height(U.pos.x,U.pos.z)-3)&&Be(),H?Yt.car.value.set(W.me.x,W.me.z,0,0):Yt.car.value.set(U.pos.x,U.pos.z,Math.min(60,U.speed),U.air?0:1),Yt.carDir.value.set(Ve.x,Ve.z),mo(P),d.yref=U.pos.y+.3;let re=d.height(U.pos.x,U.pos.z);nt.position.set(U.pos.x,re+.03,U.pos.z),d.normal(U.pos.x,U.pos.z,Jt),nt.quaternion.setFromUnitVectors(ds,Jt).multiply(new It().setFromAxisAngle(ds,Math.atan2(Ve.x,Ve.z))),nt.material.uniforms.a.value=.72*un(1-(U.pos.y-re-.5)/1.2,0,1),R(),o.getWorldDirection(On),ut?(S.look.copy(On),w.update(ft().pos,On,o.position)):(v.userData.lod(o.position,fn.lod),b.userData.update(o.position,On)),M.userData.move(o.position,On);let de=U.w[2].slip>U.w[3].slip?U.w[2]:U.w[3];at.update(H?0:U.rpm,H?0:Q.throttle,H?0:U.speed,Math.max(...U.w.map(ue=>ue.slip)),de.kind,U.air>.08),ae>0&&(ae-=P)<=0&&_e.classList.remove("on"),ke+=P,et==="drive"&&ke>.05&&(ke=0,ce.textContent=Math.round(ft().speed*2.237),ut&&(Re.parentElement.style.setProperty("--n",N.toFixed(2)),Ct()),je.textContent=U.gear<0?"R":U.gear,Re.style.setProperty("--r",un(U.rpm/Ei.redline,0,1).toFixed(3)),we())},$={ember:"Orange coupe",cobalt:"Blue coupe",lime:"Green coupe",pearl:"White coupe",violet:"Purple coupe"},K="cobb-outrun",j={get:()=>{try{return new Set(JSON.parse(localStorage.getItem(K)||"[]"))}catch{return j.m||(j.m=new Set)}},put:P=>{j.m=P;try{localStorage.setItem(K,JSON.stringify([...P]))}catch{}}},Ee=Object.keys(Mt),Pe=(P,H)=>{for(let re of Le("#roll").children){let de=re.dataset.a;re.classList.toggle("on",P.has(de)),H&&(re.hidden=!H.includes(de)&&!P.has(de))}};if(ut){for(let H of Ee){let re=document.createElement("li");re.dataset.a=H,re.textContent=Mt[H].full.replace("Police Department","Police").replace("Marietta-Cobb-Smyrna","MCS"),Le("#roll").append(re)}let P={};for(let H of Ee)(P[Mt[H].level]||=[]).push(Mt[H].full);Le("#crew").innerHTML=Object.entries(P).map(([H,re])=>`<div><dt>${H}</dt>${re.map(de=>`<dd>${de}</dd>`).join("")}</div>`).join("")}let Te=P=>P.replace(/ (Northeast|Northwest|Southeast|Southwest)$/,""),Ue=P=>Math.floor(P/60)+":"+String(Math.floor(P%60)).padStart(2,"0"),Ge=P=>P.a==="ccpd"?"Cobb County Police "+P.n:P.a==="ccso"?P.n.startsWith("Sheriff")?"Cobb County "+P.n:"Sheriff\u2019s "+P.n:P.n==="KSU Police"?"KSU Police, "+P.w:P.n,lt=()=>_.units.filter(P=>!P.dead&&(P.mode==="chase"||P.mode==="block")).length,ct=()=>{let P=_?.on;Le("#law").classList.toggle("on",!!P),document.body.classList.toggle("chase",!!P),P||Le("#radio").classList.remove("on")},ze=()=>{let P=j.get().size;Le("#done").textContent=P?`${P} of ${w.h.stations.length} stations outrun`:""},mt=(P=Math.atan2(Ve.x,Ve.z))=>{let H=w.street(U.pos.x,U.pos.z,P);H&&(d.yref=H.y+1,U.put(H.x,d.height(H.x,H.z),H.z,H.yaw),xe.repair(),Oe.trk.forEach(re=>re.last=null),We=null,kt.cut=!0,Zt.air=0,C=0)},an=()=>{Oe.p.length=Oe.sp.length=Oe.bits.length=0,Oe.trk.forEach(P=>{P.A.fill(0),P.last=null,P.m.geometry.attributes.aA.needsUpdate=!0})},zt=async(P,H,re,de)=>{V=null,Le("#say").classList.remove("on"),$n();for(let he of Qe)he.m.removeFromParent();Qe=[],_.clear(),S.streets.clear(),w.jump(P,H),an();let ue=new Zn(P-w.O.x,0,H-w.O.y),ne=new Zn(Math.sin(re),0,Math.cos(re));for(let he=0;he<4e3;he++){let De=w.update(ue,ne,null);if(de.bar&&de.bar(9-De),!De&&w.lawnW&&(he>40||!w.queue?.length))break;await new Promise(on=>setTimeout(on,16))}E.update(P,H);let q=de.pose?.();q?(d.yref=q.y+1,U.put(q.x-w.O.x,d.height(q.x-w.O.x,q.z-w.O.y),q.z-w.O.y,q.yaw)):(U.pos.copy(ue),mt(re)),xe.repair(),Ve.set(0,0,1).applyQuaternion(U.q),We=null,kt.cut=!0;for(let he=0;he<30;he++)U.step(1/60,{throttle:0,brake:1,steer:0,hand:1},[],[]);for(let he=0;he<fn.cars*.7;he++)S.streets.spawn(U,o,!0);_.calm=6},Bt=()=>{let P=U.pos.x+w.O.x,H=U.pos.z+w.O.y,re=P,de=H,ue=Ve.x,ne=Ve.z,q=null;for(let en=0;en<330;en+=15){let Pt=w.f.nearest(re,de,30,(Pn,yt)=>Pn.P.c[yt]<7&&!(Pn.P.f[yt]&6));if(!Pt)break;let dn=Pt.ux*ue+Pt.uz*ne>0?1:-1;ue=Pt.ux*dn,ne=Pt.uz*dn,re=Pt.x+ue*15,de=Pt.z+ne*15,en>180&&(q=Pt)}if(!q)return;let he=q.c.P.hw[q.p]+2.2,De=_.who(q.x,q.z),on=_.unit(De.a,q.x-ne*he-w.O.x,q.z+ue*he-w.O.y,Math.atan2(ue,ne)+.25,0,q.y,"parked");on.st=De.st},An=()=>{let P=w.h.ways,H=P.findIndex(re=>re.name.startsWith("Cobb Parkway")&&re.z>0);return{i:H,w:P[H<0?0:H]}},Ie=P=>{let{i:H,w:re}=An();return zt(re.x+re.ux*90,re.z+re.uz*90,Math.atan2(re.ux,re.uz),{bar:P,pose:()=>{let de=E.on.get(H)?.s;if(!de)return null;let ue=w.f.nearest(de.rx-de.ux*25,de.rz-de.uz*25,40,(q,he)=>q.P.c[he]<=4),ne=ue.c.P.hw[ue.p];return V=Math.atan2(de.x-ue.x,de.z-ue.z)+Math.PI,{x:ue.x-de.uz*ne*.45,z:ue.z+de.ux*ne*.45,y:ue.y,yaw:Math.atan2(de.ux,de.uz)}}})},Rn=async P=>{A.show(!1),Le("#hold").hidden=!1,Le("#hold b").textContent=Ge(P),await new Promise(re=>setTimeout(re,60));let H=P.r;await zt(H.x-H.ux*210,H.z-H.uz*210,Math.atan2(H.ux,H.uz),{}),L=P,Le("#hold").hidden=!0,Le("#end").hidden=!0,D=!1,di=performance.now(),O=null,at.mute(!1),et==="menu"&&He(),ct()},ft=()=>W?.on?Ye:U,ni={ember:"orange coupe",cobalt:"blue coupe",lime:"green coupe",pearl:"white coupe",violet:"purple coupe"},hi={sedan:"sedan",suv:"SUV",cross:"crossover"},$n=()=>{W.clear(),xe!==ge&&(xe.view&&xe.view.free(),xe=ge),ge.root.visible=!0,Ku(U,ge,null),S.car=$[ve],nt.visible=!0,document.body.classList.remove("walk"),We=null},Ci=null,Ct=()=>{Ci=W.on?W.near():null;let P=Le("#use"),H=W.on?Ci?zp(Ci):"":U.speed<5&&et==="drive"?"Get out":"";P.hidden=!H,H&&(P.querySelector("span").textContent=H)},jt=()=>{if(!ut||et!=="drive"||D)return;if(!W.on){if(U.speed>5)return;W.leave(U,xe,xe===ge),W.last=xe,xe.lit=0,nt.visible=!1,document.body.classList.add("walk"),U.boost=0,Ct();return}let P=W.near();if(!P)return;let H=_.on&&_.units.some(ue=>!ue.dead&&ue.los&&Math.hypot(ue.x-W.me.x,ue.z-W.me.z)<170),re=W.take(P);xe=re.car,re.hero&&(xe=ge),d.yref=re.y+1,U.put(re.x,d.height(re.x,re.z),re.z,re.yaw),Ku(U,xe,xe.view),U.flat=re.flat||0,nt.visible=!0,document.body.classList.remove("walk"),We=null;let de=xe.view;S.car=de?de.cop?Mt[de.key].call+" patrol car":Vu[+de.key][0].toUpperCase()+Vu[+de.key].slice(1)+" "+hi[de.body]:$[ve],Oe.trk.forEach(ue=>ue.last=null),P.unit&&!_.on?_.start(_.who(re.x+w.O.x,re.z+w.O.y).st,"Stole a patrol car"):re.car===W.last||(_.on&&!H?(_.lose(re.x,re.y,re.z),se("SWITCHED","nobody saw it. Drive easy")):P.loose||se(P.unit?"PATROL CAR":"YOURS NOW",S.car,1.6)),at.hit(1.6,"prop"),Ct()},Cn=(P,H,re,de,ue)=>{let ne=Cn.g||(Cn.g=(()=>{let on=new Da(.05,.13,4),en=[],Pt=[];for(let Pn=0;Pn<40;Pn++){let yt=en.length/3,tn=on.attributes.position;for(let Xn=0;Xn<tn.count;Xn++)en.push(tn.getX(Xn)+(Pn/39-.5),tn.getY(Xn)+.06,tn.getZ(Xn)*1+(Pn%2?.1:-.1));Pt.push(...[...on.index.array].map(Xn=>Xn+yt))}let dn=new rt;return dn.setAttribute("position",new vt(en,3)),dn.setIndex(Pt),dn.computeVertexNormals(),dn})()),q=new wt,he=new $e(ne,Cn.m||(Cn.m=new ht({color:12106944,metalness:.9,roughness:.3}))),De=new $e(Cn.b||(Cn.b=new Vn(1,.035,.42)),Cn.n||(Cn.n=new ht({color:14201372,roughness:.7})));q.add(he,De),q.scale.x=de,q.rotation.y=re,a.add(q),Qe.push({m:q,x:P,z:H,y:ue,s:Math.sin(re),c:Math.cos(re),w:de}),Ht()},Ht=()=>{for(let P of Qe)d.yref=P.y+1,P.m.position.set(P.x,d.height(P.x,P.z)+.03,P.z)},Pi=P=>{Qe=Qe.filter(H=>{let re=U.pos.x-H.x,de=U.pos.z-H.z,ue=re*H.s+de*H.c,ne=Math.abs(re*H.c-de*H.s),q=H.f;return H.f=ue,!W.on&&!U.flat&&q!==void 0&&Math.sign(q)!==Math.sign(ue)&&Math.abs(ue-q)<12&&ne<H.w/2+.9&&Math.abs(H.y-U.pos.y)<2.2?(U.flat=1,Tn=Math.max(Tn,.6),at.hit(3,"prop"),se("TIRES OUT","you need another car",2.6),H.m.removeFromParent(),!1):Math.hypot(re,de)>620||!_.on?(H.m.removeFromParent(),!1):!0})},gs=P=>{let H=ft();if(Math.hypot(H.pos.x,H.pos.z)>1900){let ne=Math.round(H.pos.x/768)*768,q=Math.round(H.pos.z/768)*768;H.pos.x-=ne,H.pos.z-=q,W.on&&(ur.ph.pos.x-=ne,ur.ph.pos.z-=q),W.shift(ne,q);for(let he of Qe)he.x-=ne,he.z-=q;w.rebase(ne,q),Ht(),S.streets.shift(ne,q),_.shift(ne,q),E.place();for(let he of[Oe.p,Oe.sp,Oe.bits])for(let De of he)De.x-=ne,De.z-=q;Oe.trk.forEach(he=>{for(let De=0;De<he.P.length;De+=3)he.P[De]-=ne,he.P[De+2]-=q;he.last&&(he.last[0]-=ne,he.last[1]-=q),he.m.geometry.attributes.position.needsUpdate=!0}),o.position.x-=ne,o.position.z-=q,kt.prev.multiply(new qe().makeTranslation(ne,0,q))}let re=H.pos.x+w.O.x,de=H.pos.z+w.O.y;if(F-=P,F<0){F=.22,E.update(re,de);let ne=w.f.nearest(re,de,26,(he,De)=>he.P.c[De]<8||!!he.names[he.P.name[De]],H.pos.y),q=_.who(re,de);if(ne){let[he,De]=ne.c.names[ne.c.P.name[ne.p]].split("|"),on=ne.c.P.c[ne.p];S.limit=ne.c.P.mph[ne.p],S.kind=ne.c.P.f[ne.p]&2?"Ramp":on===8?"Path":"Side road",S.street=on===0&&De?De.split(" / ")[0]:Te(he||De||"")}if(Le("#sname").textContent=S.street||S.kind||"Off road",Le("#scity").textContent=q.city,et==="drive"&&!W.on){let he=w.lake(H.pos.x,H.pos.z);if(he!==null&&H.pos.y<he+.25){C+=.22,H.v.multiplyScalar(.55);for(let en=0;en<8;en++)Oe.puff(H.pos.x+Math.random()*3-1.5,he+.2,H.pos.z+Math.random()*3-1.5,Math.random()*4-2,3,Math.random()*4-2,.5,2.4,1,.4,[.75,.82,.86]);C>.9&&(se("SPLASH","back on the road"),mt())}else C=0;let De=re+H.v.x*1.5,on=de+H.v.z*1.5;if(!w.have.has(Math.floor((De-w.h.gx)/2048)+"_"+Math.floor((on-w.h.gz)/2048))){se("That\u2019s the end of Cobb","turning you around");let en=Math.atan2(Ve.x,Ve.z)+Math.PI;H.pos.x-=H.v.x*2.5,H.pos.z-=H.v.z*2.5,mt(en)}}}if(et==="drive"&&_.update(P,H,o),W.others(P,H.pos.x,H.pos.z),W.park(),ee.draw(),Pi(P),Y>.3&&!W.on)for(let ne of[-.42,.42])Jt.set(ne,-.12,-2.2).applyQuaternion(H.q).add(H.pos),Oe.puff(Jt.x,Jt.y,Jt.z,H.v.x*.82,.1,H.v.z*.82,.16,.5,.16,.55*Y,[.5,1.3,4.2]);if(H.flat&&H.speed>6&&Math.random()<.5){let ne=H.w[Math.random()*4|0];ne.on&&Oe.spark(ne.at.x,ne.at.y+.05,ne.at.z,H.v.x*.5,.6,H.v.z*.5,2)}let ue=_.units.filter(ne=>(ne.mode==="chase"||ne.mode==="block")&&!ne.dead);if(S.streets.update(P,H,o,ue),at.sirens(_.on&&et==="drive"?ue.filter(ne=>ne.mode==="chase").map(ne=>{let q=ne.x-H.pos.x,he=ne.z-H.pos.z,De=Math.hypot(q,he)||1;return[De,((H.v.x-Math.sin(ne.yaw)*ne.v)*q+(H.v.z-Math.cos(ne.yaw)*ne.v)*he)/De]}).sort((ne,q)=>ne[0]-q[0]).slice(0,3):[],P),_.on){let ne=_.evade/14,q=_.bust/2.6;Le("#lbar").style.setProperty("--w",(q>.02?q:ne).toFixed(3)),Le("#law").dataset.m=q>.02?"bust":ne>.06?"lose":"",Le("#lmsg").textContent=q>.02?"Move. They\u2019ve got you boxed in":ne>.06?"Out of sight. Stay hidden":`${lt()} police ${lt()===1?"car":"cars"} on you`}I>0&&(I-=P)<=0&&Le("#radio").classList.remove("on")};if(ut){let P=await new El().load(Ki);i();for(let ne of["sedan","suv","cross"])for(let q of[0,1,2])P.get(ne,"0",q);setTimeout(()=>P.warm(),600),S={scene:a,g:w,fleet:P,fx:Oe,look:new Zn(0,0,1),street:"",limit:35,car:$.ember,free:!1},ee=S.people=await new Pl(fs?10:16).load(Ki,a),S.strip=Cn,Ye={pos:new Zn,v:new Zn,speed:0,hits:[],touch:null,q:U.q,flat:0},W=S.foot=new Il(S),S.streets=new Al(S,fn.cars),_=S.law=new Rl(S,fn.cops),E=new fo(w,a),A=new Cl(w,{start:Rn,line:async()=>{A.show(!1),Le("#hold").hidden=!1,Le("#hold b").textContent="The county line",await new Promise(ne=>setTimeout(ne,60)),await Ie(),L=null,O=null,Le("#hold").hidden=!0,Le("#end").hidden=!0,D=!1,di=performance.now(),et==="menu"&&He(),ct()},close:()=>{O?Le("#end").hidden=!1:et==="drive"&&(D=!1,di=performance.now(),at.mute(!1))},done:j.get,name:Ge}),S.onCop=(ne,q)=>{q>5&&(Tn=Math.max(Tn,.5))},S.onTraffic=()=>{_.on&&(_.extra=(_.extra||0)+1)},S.ui={chase:(ne,q)=>{ct(),Pe(new Set,[]),S.ui.heat(1),se("RUN",q,2.2)},ground:(ne,q)=>Pe(q,ne),join:(ne,q)=>{Pe(q);let he=Object.values(oo).find(De=>De[0]===ne);se(Mt[ne].full,he?Mt[ne].level==="Cities"?`You\u2019re in ${he[1]}`:he[1]:"on you",1.9)},heat:ne=>{Le("#pips").innerHTML=[1,2,3,4,5].map(q=>`<i class="${q<=ne?"on":""}"></i>`).join(""),Le("#pips").setAttribute("aria-label",`Heat ${ne} of 5`)},radio:(ne,q)=>{Le("#rwho").textContent=ne,Le("#rtxt").textContent=q,Le("#radio").classList.add("on"),I=6},down:ne=>{Math.hypot(ne.x-U.pos.x,ne.z-U.pos.z)<60&&(te=1.05,N=Math.min(1,N+.4),se("TAKEDOWN",Mt[ne.a].full,1.8))},end:ne=>{if(ct(),ne.how==="escaped"){let q=j.get(),he=w.h.stations.indexOf(ne.station),De=!q.has(he);q.add(he),j.put(q),ze(),se("GONE",`You lost ${ne.agencies.length} ${ne.agencies.length===1?"agency":"agencies"} in ${Ue(ne.time)}`,4.5);return}O=ne,D=!0,at.mute(!0),Le("#ewho").textContent=`${Mt[ne.by||ne.station.a].full} got you${S.street?" on "+S.street:""}.`,Le("#estat").innerHTML=[[Ue(ne.time),"on the run"],[ne.heat,"top heat"],[ne.agencies.length,ne.agencies.length===1?"agency":"agencies"],[ne.down,ne.down===1?"unit wrecked":"units wrecked"]].map(([q,he])=>`<div><b>${q}</b><span>${he}</span></div>`).join(""),Le("#eroll").textContent=ne.agencies.map(q=>Mt[q].full).join(", ")+".",Le("#end").hidden=!1}},Le("#again").addEventListener("click",()=>{O=null,Le("#end").hidden=!0,_.clear(),W.on&&(U.pos.x=W.me.x,U.pos.z=W.me.z),$n(),U.pos.x+=Math.sin(Math.random()*6.28)*60,mt(),_.calm=8,D=!1,di=performance.now(),at.mute(!1),ct()});let H=()=>{et==="drive"&&(D=!0,at.mute(!0)),A.show(!0,U)};Le("#emap").addEventListener("click",()=>{Le("#end").hidden=!0,H()}),Le("#pick").addEventListener("click",H),it.addEventListener("click",H),it.style.pointerEvents="auto",Le("#pmap").addEventListener("click",()=>{Le("#pause").hidden=!0,H()}),Le("#prac").addEventListener("click",()=>{location.search="?practice"+(Ds.get("q")?"&q="+Ds.get("q"):"")}),addEventListener("keydown",ne=>{ne.code==="KeyM"&&!O&&(A.open?A.show(!1):H())}),ze(),await document.fonts?.load?.("900 40px Sw").catch(()=>{}),E=new fo(w,a);let re=Ds.get("at"),de=0,ue=ne=>{r.style.transform=`scaleX(${.72+.26*Math.max(de=Math.max(de,ne),0)/9})`};if(re){let[ne,q,he]=re.split(",").map(Number),De=w.h;await zt((q-De.lon0)*De.kx,-(ne-De.lat0)*De.kz,(he||0)*Math.PI/180,{bar:ue})}else await Ie(ue)}else document.body.classList.add("practice");let hr=P=>{s.info.reset(),kt.render(a,o,P)},Ju=P=>{if(requestAnimationFrame(Ju),ur.manual)return;let H=P-di;if(di=P,D||H<=0)return;te=Math.max(0,te-H/1e3),me+=((te>0?.3:1)-me)*Math.min(1,H/140);let re=Math.min(.05,H/1e3)*me;if(G(re),hr(re),ca++,H<200&&(Ns+=(H-Ns)*.05),ca>90&&(go+=H)>900){go=0;let de=fs?.55:.6;Ns>24&&pi>de?(pi=Math.max(de,pi*.87),ms()):Ns<15&&pi<1&&(pi=Math.min(1,pi*1.06),ms())}},ur={use:jt,get foot(){return W},get who(){return ft()},set nos(P){N=P},get nos(){return N},W:S,grass:M,law:_,atlas:A,county:w,travel:zt,settle:mt,goStation:Rn,get paused(){return D},ph:U,g:d,get car(){return xe},camera:o,scene:a,renderer:s,post:kt,traffic:Vt,props:y,fx:Oe,step:G,draw:hr,reset:Be,go:He,inp:Q,sun:Z,manual:Op,drive:null,get state(){return et},set cam(P){bt=P,kt.cut=!0},get res(){return pi},set res(P){pi=P,ms()},get frames(){return ca},get ema(){return Ns}};if(window.__game=ur,s.compile(a,o),!ut)for(let P=0;P<40;P++)U.step(1/60,{throttle:0,brake:1,steer:0,hand:1},[],[]);G(1/60),hr(1/60),i(),Le("#load").classList.add("off"),document.body.className="menu"+(ut?"":" practice"),setTimeout(()=>Le("#load").remove(),900),di=performance.now(),requestAnimationFrame(Ju)}Dy().catch(r=>{console.error(r),Le("#msg").textContent="The game couldn\u2019t load. Check your connection and refresh the page."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
