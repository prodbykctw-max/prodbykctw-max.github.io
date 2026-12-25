var rd=0,Fh=1,ad=2;var rr=1,od=2,Zr=3,Ji=0,Gn=1,un=2,Zi=0,$r=1,ar=2,Nh=3,Uh=4,Qr=5;var or=100,cd=101,ld=102,hd=103,ud=104,Ns=200,fd=201,dd=202,pd=203,zh=204,kh=205,md=206,gd=207,xd=208,vd=209,bd=210,yd=211,_d=212,Md=213,wd=214,hc=0,uc=1,fc=2,Ur=3,dc=4,pc=5,mc=6,gc=7,Oh=0,Sd=1,Ed=2,hi=0,Bh=1,Hh=2,Gh=3,Vh=4,Wh=5,qh=6,Xh=7,Mh="attached",Td="detached",jh=300,Us=301,cr=302,ta=303,Fc=304,ro=306,li=1e3,Xn=1001,zr=1002,ln=1003,Nc=1004;var lr=1005;var Ce=1006,ea=1007;var Kn=1008;var Bn=1009,Kh=1010,Yh=1011,na=1012,Uc=1013,ui=1014,_n=1015,An=1016,zc=1017,kc=1018,ia=1020,Jh=35902,Zh=35899,$h=1021,Qh=1022,Mn=1023,Vi=1026,zs=1027,ks=1028,Oc=1029,Os=1030,Bc=1031;var Hc=1033,ao=33776,oo=33777,co=33778,lo=33779,Gc=35840,Vc=35841,Wc=35842,qc=35843,Xc=36196,jc=37492,Kc=37496,Yc=37488,Jc=37489,ho=37490,Zc=37491,$c=37808,Qc=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,cl=37818,ll=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,uo=36285,xl=36286;var Js=2300,Zs=2301,oc=2302,wh=2303,Sh=2400,Eh=2401,Th=2402,Ad=2500;var tu=0,fo=1,sa=2,Rd=3200,po=3201;var vl=0,Cd=1,Ii="",Ze="srgb",En="srgb-linear",Fa="linear",Ve="srgb";var cc=7680;var Pd=519,Id=512,Ld=513,Dd=514,bl=515,Fd=516,Nd=517,yl=518,Ud=519,eu=35044;var nu="300 es",Ai=2e3,kr=2001;function um(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function fm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Or(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zd(){let r=Or("canvas");return r.style.display="block",r}var Mf={},Br=null;function Na(...r){let t="THREE."+r.shift();Br?Br("log",t,...r):console.log(t,...r)}function kd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function te(...r){r=kd(r);let t="THREE."+r.shift();if(Br)Br("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function he(...r){r=kd(r);let t="THREE."+r.shift();if(Br)Br("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ys(...r){let t=r.join(" ");t in Mf||(Mf[t]=!0,te(...r))}function Od(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Bd={[hc]:uc,[fc]:mc,[dc]:gc,[Ur]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:Ur},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,La=Math.PI/180,$s=180/Math.PI;function Ri(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[r&255]+Wn[r>>8&255]+Wn[r>>16&255]+Wn[r>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function ye(r,t,e){return Math.max(t,Math.min(e,r))}function iu(r,t){return(r%t+t)%t}function dm(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function pm(r,t,e){return r!==t?(e-r)/(t-r):0}function Da(r,t,e){return(1-e)*r+e*t}function mm(r,t,e,n){return Da(r,t,1-Math.exp(-e*n))}function gm(r,t=1){return t-Math.abs(iu(r,t*2)-t)}function xm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function vm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function bm(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ym(r,t){return r+Math.random()*(t-r)}function _m(r){return r*(.5-Math.random())}function Mm(r){r!==void 0&&(wf=r);let t=wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wm(r){return r*La}function Sm(r){return r*$s}function Em(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Tm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Am(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Rm(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),u=a((t+n)/2),f=s((t-n)/2),h=a((t-n)/2),p=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*u,c*f,c*h,o*l);break;case"YZY":r.set(c*h,o*u,c*f,o*l);break;case"ZXZ":r.set(c*f,c*h,o*u,o*l);break;case"XZX":r.set(o*u,c*g,c*p,o*l);break;case"YXY":r.set(c*p,o*u,c*g,o*l);break;case"ZYZ":r.set(c*g,c*p,o*u,o*l);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ti(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function qe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var su={DEG2RAD:La,RAD2DEG:$s,generateUUID:Ri,clamp:ye,euclideanModulo:iu,mapLinear:dm,inverseLerp:pm,lerp:Da,damp:mm,pingpong:gm,smoothstep:xm,smootherstep:vm,randInt:bm,randFloat:ym,randFloatSpread:_m,seededRandom:Mm,degToRad:wm,radToDeg:Sm,isPowerOfTwo:Em,ceilPowerOfTwo:Tm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Rm,normalize:qe,denormalize:Ti},ae=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],h=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(f!==x||c!==h||l!==p||u!==g){let d=c*h+l*p+u*g+f*x;d<0&&(h=-h,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){let v=Math.acos(d),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,c=c*m+h*o,l=l*m+p*o,u=u*m+g*o,f=f*m+x*o}else{c=c*m+h*o,l=l*m+p*o,u=u*m+g*o,f=f*m+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=v,l*=v,u*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+u*f+c*p-l*h,t[e+1]=c*g+u*h+l*f-o*p,t[e+2]=l*g+u*p+o*h-c*f,t[e+3]=u*g-o*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),f=o(s/2),h=c(n/2),p=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-s*c,this._y=i*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-s*i),f=2*(s*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=i+c*f+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new G,Sf=new ze,pe=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],x=i[0],d=i[3],m=i[6],v=i[1],y=i[4],b=i[7],_=i[2],w=i[5],S=i[8];return s[0]=a*x+o*v+c*_,s[3]=a*d+o*y+c*w,s[6]=a*m+o*b+c*S,s[1]=l*x+u*v+f*_,s[4]=l*d+u*y+f*w,s[7]=l*m+u*b+f*S,s[2]=h*x+p*v+g*_,s[5]=h*d+p*y+g*w,s[8]=h*m+p*b+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*s*u+n*o*c+i*s*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,h=o*c-u*s,p=l*s-a*c,g=e*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(i*l-u*n)*x,t[2]=(o*n-i*a)*x,t[3]=h*x,t[4]=(u*e-i*c)*x,t[5]=(i*s-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new pe,Ef=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let r={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ve&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(i.r=Nr(i.r),i.g=Nr(i.g),i.b=Nr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[En]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),r}var ve=Cm();function ds(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Nr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var _r,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Or("canvas")),_r.width=t.width,_r.height=t.height;let i=_r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ds(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pm=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(th(i[a].image)):s.push(th(i[a]))}else s=th(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function th(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Im=0,eh=new G,Tn=class r extends Wi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Xn,i=Xn,s=Ce,a=Kn,o=Mn,c=Bn,l=r.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ri(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=jh;Tn.DEFAULT_ANISOTROPY=1;var _e=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(p+1)/2,_=(m+1)/2,w=(u+h)/4,S=(f+x)/4,M=(g+d)/4;return y>b&&y>_?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=S/n):b>_?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=w/i,s=M/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=S/s,i=M/s),this.set(n,i,s,e),this}let v=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Tn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,o,c,l,u,f,h,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,u,f,h,p,g,x,d)}set(t,e,n,i,s,a,o,c,l,u,f,h,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=a*u,p=a*f,g=o*u,x=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=h-x*l,e[9]=-o*c,e[2]=x-h*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,p=c*f,g=l*u,x=l*f;e[0]=h+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,p=c*f,g=l*u,x=l*f;e[0]=h-x*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,p=a*f,g=o*u,x=o*f;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-h*f,e[8]=g*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=a*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lm,t,Dm)}lookAt(t,e,n){let i=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Es.crossVectors(n,oi),Es.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Es.crossVectors(n,oi)),Es.normalize(),Uo.crossVectors(oi,Es),i[0]=Es.x,i[4]=Uo.x,i[8]=oi.x,i[1]=Es.y,i[5]=Uo.y,i[9]=oi.y,i[2]=Es.z,i[6]=Uo.z,i[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],v=n[3],y=n[7],b=n[11],_=n[15],w=i[0],S=i[4],M=i[8],E=i[12],A=i[1],C=i[5],D=i[9],I=i[13],R=i[2],U=i[6],V=i[10],W=i[14],it=i[3],k=i[7],Q=i[11],tt=i[15];return s[0]=a*w+o*A+c*R+l*it,s[4]=a*S+o*C+c*U+l*k,s[8]=a*M+o*D+c*V+l*Q,s[12]=a*E+o*I+c*W+l*tt,s[1]=u*w+f*A+h*R+p*it,s[5]=u*S+f*C+h*U+p*k,s[9]=u*M+f*D+h*V+p*Q,s[13]=u*E+f*I+h*W+p*tt,s[2]=g*w+x*A+d*R+m*it,s[6]=g*S+x*C+d*U+m*k,s[10]=g*M+x*D+d*V+m*Q,s[14]=g*E+x*I+d*W+m*tt,s[3]=v*w+y*A+b*R+_*it,s[7]=v*S+y*C+b*U+_*k,s[11]=v*M+y*D+b*V+_*Q,s[15]=v*E+y*I+b*W+_*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],v=c*p-l*h,y=o*p-l*f,b=o*h-c*f,_=a*p-l*u,w=a*h-c*u,S=a*f-o*u;return e*(x*v-d*y+m*b)-n*(g*v-d*_+m*w)+i*(g*y-x*_+m*S)-s*(g*b-x*w+d*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(s*u-o*c)+i*(s*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],v=e*o-n*a,y=e*c-i*a,b=e*l-s*a,_=n*c-i*o,w=n*l-s*o,S=i*l-s*c,M=u*x-f*g,E=u*d-h*g,A=u*m-p*g,C=f*d-h*x,D=f*m-p*x,I=h*m-p*d,R=v*I-y*D+b*C+_*A-w*E+S*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*I-c*D+l*C)*U,t[1]=(i*D-n*I-s*C)*U,t[2]=(x*S-d*w+m*_)*U,t[3]=(h*w-f*S-p*_)*U,t[4]=(c*A-a*I-l*E)*U,t[5]=(e*I-i*A+s*E)*U,t[6]=(d*b-g*S-m*y)*U,t[7]=(u*S-h*b+p*y)*U,t[8]=(a*D-o*A+l*M)*U,t[9]=(n*A-e*D-s*M)*U,t[10]=(g*w-x*b+m*v)*U,t[11]=(f*b-u*w-p*v)*U,t[12]=(o*E-a*C-c*M)*U,t[13]=(e*C-n*E+i*M)*U,t[14]=(x*y-g*_-d*v)*U,t[15]=(u*_-f*y+h*v)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,f=o+o,h=s*l,p=s*u,g=s*f,x=a*u,d=a*f,m=o*f,v=c*l,y=c*u,b=c*f,_=n.x,w=n.y,S=n.z;return i[0]=(1-(x+m))*_,i[1]=(p+b)*_,i[2]=(g-y)*_,i[3]=0,i[4]=(p-b)*w,i[5]=(1-(h+m))*w,i[6]=(d+v)*w,i[7]=0,i[8]=(g+y)*S,i[9]=(d-v)*S,i[10]=(1-(h+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Mr.set(i[0],i[1],i[2]).length(),o=Mr.set(i[4],i[5],i[6]).length(),c=Mr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Mi.copy(this);let l=1/a,u=1/o,f=1/c;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,a,o=Ai,c=!1){let l=this.elements,u=2*s/(e-t),f=2*s/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===Ai)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===kr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Ai,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===Ai)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===kr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new G,Mi=new $t,Lm=new G(0,0,0),Dm=new G(1,1,1),Es=new G,Uo=new G,oi=new G,Af=new $t,Rf=new ze,$n=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fm=0,Cf=new G,wr=new ze,as=new $t,zo=new G,Sa=new G,Nm=new G,Um=new ze,Pf=new G(1,0,0),If=new G(0,1,0),Lf=new G(0,0,1),Df={type:"added"},zm={type:"removed"},Sr={type:"childadded",child:null},nh={type:"childremoved",child:null},Te=class r extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new G,e=new $n,n=new ze,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new pe}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Sa,zo,this.up):as.lookAt(zo,Sa,this.up),this.quaternion.setFromRotationMatrix(as),i&&(as.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(as),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,Nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Te.DEFAULT_UP=new G(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(l,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},ko={h:0,s:0,l:0};function ih(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=iu(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ih(a,s,t+1/3),this.g=ih(a,s,t),this.b=ih(a,s,t-1/3)}return ve.colorSpaceToWorking(this,i),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ve.workingToColorSpace(qn.copy(this),t),Math.round(ye(qn.r*255,0,255))*65536+Math.round(ye(qn.g*255,0,255))*256+Math.round(ye(qn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(qn.copy(this),e);let n=qn.r,i=qn.g,s=qn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=Ze){ve.workingToColorSpace(qn.copy(this),t);let e=qn.r,n=qn.g,i=qn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(ko);let n=Da(Ts.h,ko.h,e),i=Da(Ts.s,ko.s,e),s=Da(Ts.l,ko.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Vt;Vt.NAMES=Hd;var ka=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new G,os=new G,sh=new G,cs=new G,Er=new G,Tr=new G,Ff=new G,rh=new G,ah=new G,oh=new G,ch=new _e,lh=new _e,hh=new _e,Is=class r{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wi.subVectors(t,e),i.cross(wi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wi.subVectors(i,e),os.subVectors(n,e),sh.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(os),c=wi.dot(sh),l=os.dot(os),u=os.dot(sh),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cs.x),c.addScaledVector(a,cs.y),c.addScaledVector(o,cs.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),hh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ch,s.x),a.addScaledVector(lh,s.y),a.addScaledVector(hh,s.z),a}static isFrontFacing(t,e,n,i){return wi.subVectors(n,e),os.subVectors(t,e),wi.cross(os).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),wi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Er.subVectors(i,n),Tr.subVectors(s,n),rh.subVectors(t,n);let c=Er.dot(rh),l=Tr.dot(rh);if(c<=0&&l<=0)return e.copy(n);ah.subVectors(t,i);let u=Er.dot(ah),f=Tr.dot(ah);if(u>=0&&f<=u)return e.copy(i);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Er,a);oh.subVectors(t,s);let p=Er.dot(oh),g=Tr.dot(oh);if(g>=0&&p<=g)return e.copy(s);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Tr,o);let d=u*g-p*f;if(d<=0&&f-u>=0&&p-g>=0)return Ff.subVectors(s,i),o=(f-u)/(f-u+(p-g)),e.copy(i).addScaledVector(Ff,o);let m=1/(d+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(Er,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),Bo.subVectors(this.max,Ea),Ar.subVectors(t.a,Ea),Rr.subVectors(t.b,Ea),Cr.subVectors(t.c,Ea),As.subVectors(Rr,Ar),Rs.subVectors(Cr,Rr),qs.subVectors(Ar,Cr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-qs.z,qs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,qs.z,0,-qs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-qs.y,qs.x,0];return!uh(e,Ar,Rr,Cr,Bo)||(e=[1,0,0,0,1,0,0,0,1],!uh(e,Ar,Rr,Cr,Bo))?!1:(Ho.crossVectors(As,Rs),e=[Ho.x,Ho.y,Ho.z],uh(e,Ar,Rr,Cr,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new G,new G,new G,new G,new G,new G,new G,new G],Si=new G,Oo=new Un,Ar=new G,Rr=new G,Cr=new G,As=new G,Rs=new G,qs=new G,Ea=new G,Bo=new G,Ho=new G,Xs=new G;function uh(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Xs.fromArray(r,s);let o=i.x*Math.abs(Xs.x)+i.y*Math.abs(Xs.y)+i.z*Math.abs(Xs.z),c=t.dot(Xs),l=e.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var fs=Om();function Om(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Bm(r){Math.abs(r)>65504&&te("DataUtils.toHalfFloat(): Value out of range."),r=ye(r,-65504,65504),fs.floatView[0]=r;let t=fs.uint32View[0],e=t>>23&511;return fs.baseTable[e]+((t&8388607)>>fs.shiftTable[e])}function Hm(r){let t=r>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[t]+(r&1023)]+fs.exponentTable[t],fs.floatView[0]}var Ci=class{static toHalfFloat(t){return Bm(t)}static fromHalfFloat(t){return Hm(t)}},vn=new G,Go=new ae,Gm=0,Pt=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Oa=class extends Pt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends Pt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Pt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new Un,Ta=new G,fh=new G,Qe=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ta,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(fh)),this.expandByPoint(Ta.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,mi=new $t,dh=new Te,Pr=new G,ci=new Un,Aa=new Un,Fn=new G,ue=class r extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(ci.min,Aa.min),ci.expandByPoint(Fn),Fn.addVectors(ci.max,Aa.max),ci.expandByPoint(Fn)):(ci.expandByPoint(Aa.min),ci.expandByPoint(Aa.max))}ci.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Fn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Fn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Fn.fromBufferAttribute(o,l),c&&(Pr.fromBufferAttribute(t,l),Fn.add(Pr)),i=Math.max(i,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new G,c[M]=new G;let l=new G,u=new G,f=new G,h=new ae,p=new ae,g=new ae,x=new G,d=new G;function m(M,E,A){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),h.fromBufferAttribute(s,M),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,A),u.sub(l),f.sub(l),p.sub(h),g.sub(h);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(C),d.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),o[M].add(x),o[E].add(x),o[A].add(x),c[M].add(d),c[E].add(d),c[A].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,E=v.length;M<E;++M){let A=v[M],C=A.start,D=A.count;for(let I=C,R=C+D;I<R;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new G,b=new G,_=new G,w=new G;function S(M){_.fromBufferAttribute(i,M),w.copy(_);let E=o[M];y.copy(E),y.sub(_.multiplyScalar(_.dot(E))).normalize(),b.crossVectors(w,E);let C=b.dot(c[M])<0?-1:1;a.setXYZW(M,y.x,y.y,y.z,C)}for(let M=0,E=v.length;M<E;++M){let A=v[M],C=A.start,D=A.count;for(let I=C,R=C+D;I<R;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new G,s=new G,a=new G,o=new G,c=new G,l=new G,u=new G,f=new G;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),x=t.getX(h+1),d=t.getX(h+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[p++]}return new Pt(h,u,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(i[c]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Zn=new G,Wr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Pt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ph=new G,qm=new G,Xm=new pe,Ei=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ph.subVectors(n,e).cross(qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ph),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),i=this.coplanarPoint(ph).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jm=0,si=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=$r,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new G,mh=new G,Vo=new G,Wo=new G,tr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mh.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(mh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Wo.dot(this.direction),c=-Wo.dot(Vo),l=Wo.lengthSq(),u=Math.abs(1-a*a),f,h,p,g;if(u>0)if(f=a*c-o,h=a*o-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(mh).addScaledVector(Vo,h),p}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),i=hs.dot(hs)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,b=Math.abs(c),_=Math.abs(l),w=Math.abs(u),S,M,E,A,C,D,I,R,U,V,W,it;if(b>=_&&b>=w?(E=c,D=f,U=g,it=m,c>=0?(S=l,M=u,A=h,C=p,I=x,R=d,V=v,W=y):(S=u,M=l,A=p,C=h,I=d,R=x,V=y,W=v)):_>=w?(E=l,D=h,U=x,it=v,l>=0?(S=u,M=c,A=p,C=f,I=d,R=g,V=y,W=m):(S=c,M=u,A=f,C=p,I=g,R=d,V=m,W=y)):(E=u,D=p,U=d,it=y,u>=0?(S=c,M=l,A=f,C=h,I=g,R=x,V=m,W=v):(S=l,M=c,A=h,C=f,I=x,R=g,V=v,W=m)),E===0)return null;let k=S/E,Q=M/E,tt=1/E,gt=A-k*D,bt=C-Q*D,re=I-k*U,ee=R-Q*U,Xt=V-k*it,et=W-Q*it,rt=Xt*ee-et*re,Et=gt*et-bt*Xt,z=re*bt-ee*gt;if(i){if(rt<0||Et<0||z<0)return null}else if((rt<0||Et<0||z<0)&&(rt>0||Et>0||z>0))return null;let O=rt+Et+z;if(O===0)return null;let J=tt*(rt*D+Et*U+z*it);return(O>0?J<0:J>0)?null:this.at(J/O,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new $t,js=new tr,qo=new Qe,Uf=new G,Xo=new G,jo=new G,Ko=new G,gh=new G,Yo=new G,zf=new G,Jo=new G,oe=class extends Te{constructor(t=new ue,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Yo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],f=s[c];u!==0&&(gh.fromBufferAttribute(f,t),a?Yo.addScaledVector(gh,u):Yo.addScaledVector(gh.sub(e),u))}e.add(Yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),js.copy(t.ray).recast(t.near),!(qo.containsPoint(js.origin)===!1&&(js.intersectSphere(qo,Uf)===null||js.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Nf.copy(s).invert(),js.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let d=h[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let b=v,_=y;b<_;b+=3){let w=o.getX(b),S=o.getX(b+1),M=o.getX(b+2);i=Zo(this,m,t,n,l,u,f,w,S,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let v=o.getX(d),y=o.getX(d+1),b=o.getX(d+2);i=Zo(this,a,t,n,l,u,f,v,y,b),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let d=h[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let b=v,_=y;b<_;b+=3){let w=b,S=b+1,M=b+2;i=Zo(this,m,t,n,l,u,f,w,S,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let v=d,y=d+1,b=d+2;i=Zo(this,a,t,n,l,u,f,v,y,b),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function Km(r,t,e,n,i,s,a,o){let c;if(t.side===Gn?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===Ji,o),c===null)return null;Jo.copy(o),Jo.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Jo);return l<e.near||l>e.far?null:{distance:l,point:Jo.clone(),object:r}}function Zo(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Xo),r.getVertexPosition(c,jo),r.getVertexPosition(l,Ko);let u=Km(r,t,e,n,Xo,jo,Ko,zf);if(u){let f=new G;Is.getBarycoord(zf,Xo,jo,Ko,f),i&&(u.uv=Is.getInterpolatedAttribute(i,o,c,l,f,new ae)),s&&(u.uv1=Is.getInterpolatedAttribute(s,o,c,l,f,new ae)),a&&(u.normal=Is.getInterpolatedAttribute(a,o,c,l,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new G,materialIndex:0};Is.getNormal(Xo,jo,Ko,h.normal),u.face=h,u.barycoord=f}return u}var Ra=new _e,kf=new _e,Of=new _e,Ym=new _e,Bf=new $t,$o=new G,xh=new Qe,Hf=new $t,vh=new tr,Ha=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mh,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(i),t.ray.intersectsSphere(xh)!==!1&&(Hf.copy(i).invert(),vh.copy(t.ray).applyMatrix4(Hf),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Td?this.bindMatrixInverse.copy(this.bindMatrix).invert():te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;kf.fromBufferAttribute(i.attributes.skinIndex,t),Of.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ra.copy(e),e.set(0,0,0,0)):(Ra.set(...e,1),e.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Of.getComponent(s);if(a!==0){let o=kf.getComponent(s);Bf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ym.copy(Ra).applyMatrix4(Bf),a)}}return e.isVector4&&(e.w=Ra.w),e.applyMatrix4(this.bindMatrixInverse)}},qr=class extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends Tn{constructor(t=null,e=1,n=1,i,s,a,o,c,l=ln,u=ln,f,h){super(null,a,o,c,l,u,i,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gf=new $t,Jm=new $t,Ga=class r{constructor(t=[],e=[]){this.uuid=Ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new $t;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Jm;Gf.multiplyMatrices(o,e[s]),Gf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new zn(e,t,t,Mn,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],a=e[s];a===void 0&&(te("Skeleton: No bone found with UUID:",s),a=new qr),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},hn=class extends Pt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new $t,Vf=new $t,Qo=[],Wf=new Un,Zm=new $t,Ca=new oe,Pa=new Qe,ti=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Wf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Pa.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),t.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ir),Vf.multiplyMatrices(n,Ir),Ca.matrixWorld=Vf,Ca.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let c=Qo[a];c.instanceId=s,c.object=this,e.push(c)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(i*this.count),i,this.count,ks,_n));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Qe,$m=new ae(.5,.5),tc=new G,Xr=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,s=new Ei,a=new Ei){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],x=s[9],d=s[10],m=s[11],v=s[12],y=s[13],b=s[14],_=s[15];if(i[0].setComponents(l-a,p-u,m-g,_-v).normalize(),i[1].setComponents(l+a,p+u,m+g,_+v).normalize(),i[2].setComponents(l+o,p+f,m+x,_+y).normalize(),i[3].setComponents(l-o,p-f,m-x,_-y).normalize(),n)i[4].setComponents(c,h,d,b).normalize(),i[5].setComponents(l-c,p-h,m-d,_-b).normalize();else if(i[4].setComponents(l-c,p-h,m-d,_-b).normalize(),e===Ai)i[5].setComponents(l+c,p+h,m+d,_+b).normalize();else if(e===kr)i[5].setComponents(c,h,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=$m.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(tc.x=i.normal.x>0?t.max.x:t.min.x,tc.y=i.normal.y>0?t.max.y:t.min.y,tc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qi=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yc=new G,_c=new G,qf=new $t,Ia=new tr,ec=new Qe,bh=new G,Xf=new G,er=class extends Te{constructor(t=new ue,e=new qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)yc.fromBufferAttribute(e,i-1),_c.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=yc.distanceTo(_c);t.setAttribute("lineDistance",new we(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),ec.radius+=s,t.ray.intersectsSphere(ec)===!1)return;qf.copy(i).invert(),Ia.copy(t.ray).applyMatrix4(qf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=u.getX(x),v=u.getX(x+1),y=nc(this,t,Ia,c,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(g-1),d=u.getX(p),m=nc(this,t,Ia,c,x,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=nc(this,t,Ia,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=nc(this,t,Ia,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function nc(r,t,e,n,i,s,a){let o=r.geometry.attributes.position;if(yc.fromBufferAttribute(o,i),_c.fromBufferAttribute(o,s),e.distanceSqToSegment(yc,_c,bh,Xf)>n)return;bh.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(bh);if(!(l<t.near||l>t.far))return{distance:l,point:Xf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var jf=new G,Kf=new G,ps=class extends er{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)jf.fromBufferAttribute(e,i),Kf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jf.distanceTo(Kf);t.setAttribute("lineDistance",new we(n,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends er{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new $t,Ah=new tr,ic=new Qe,sc=new G,Wa=class extends Te{constructor(t=new ue,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),ic.radius+=s,t.ray.intersectsSphere(ic)===!1)return;Yf.copy(i).invert(),Ah.copy(t.ray).applyMatrix4(Yf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=h,x=p;g<x;g++){let d=l.getX(g);sc.fromBufferAttribute(f,d),Jf(sc,d,c,i,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=h,x=p;g<x;g++)sc.fromBufferAttribute(f,g),Jf(sc,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Jf(r,t,e,n,i,s,a){let o=Ah.distanceSqToPoint(r);if(o<e){let c=new G;Ah.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends Tn{constructor(t=[],e=Us,n,i,s,a,o,c,l,u){super(t,e,n,i,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ls=class extends Tn{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Tn{constructor(t,e,n=ui,i,s,a,o=ln,c=ln,l,u=Vi,f=1){if(u!==Vi&&u!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,i,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mc=class extends Xi{constructor(t,e=ui,n=Us,i,s,a=ln,o=ln,c,l=Vi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,s,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class r extends ue{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function g(x,d,m,v,y,b,_,w,S,M,E){let A=b/S,C=_/M,D=b/2,I=_/2,R=w/2,U=S+1,V=M+1,W=0,it=0,k=new G;for(let Q=0;Q<V;Q++){let tt=Q*C-I;for(let gt=0;gt<U;gt++){let bt=gt*A-D;k[x]=bt*v,k[d]=tt*y,k[m]=R,l.push(k.x,k.y,k.z),k[x]=0,k[d]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),f.push(gt/S),f.push(1-Q/M),W+=1}}for(let Q=0;Q<M;Q++)for(let tt=0;tt<S;tt++){let gt=h+tt+U*Q,bt=h+tt+U*(Q+1),re=h+(tt+1)+U*(Q+1),ee=h+(tt+1)+U*Q;c.push(gt,bt,ee),c.push(bt,re,ee),it+=6}o.addGroup(p,it,E),p+=it,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kr=class r extends ue{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],h=[],p=[],g=0,x=[],d=n/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(p,2));function v(){let b=new G,_=new G,w=0,S=(e-t)/n;for(let M=0;M<=s;M++){let E=[],A=M/s,C=A*(e-t)+t;for(let D=0;D<=i;D++){let I=D/i,R=I*c+o,U=Math.sin(R),V=Math.cos(R);_.x=C*U,_.y=-A*n+d,_.z=C*V,f.push(_.x,_.y,_.z),b.set(U,S,V).normalize(),h.push(b.x,b.y,b.z),p.push(I,1-A),E.push(g++)}x.push(E)}for(let M=0;M<i;M++)for(let E=0;E<s;E++){let A=x[E][M],C=x[E+1][M],D=x[E+1][M+1],I=x[E][M+1];(t>0||E!==0)&&(u.push(A,C,I),w+=3),(e>0||E!==s-1)&&(u.push(C,D,I),w+=3)}l.addGroup(m,w,0),m+=w}function y(b){let _=g,w=new ae,S=new G,M=0,E=b===!0?t:e,A=b===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,d*A,0),h.push(0,A,0),p.push(.5,.5),g++;let C=g;for(let D=0;D<=i;D++){let R=D/i*c+o,U=Math.cos(R),V=Math.sin(R);S.x=E*V,S.y=d*A,S.z=E*U,f.push(S.x,S.y,S.z),h.push(0,A,0),w.x=U*.5+.5,w.y=V*.5*A+.5,p.push(w.x,w.y),g++}for(let D=0;D<i;D++){let I=_+D,R=C+D;b===!0?u.push(R,R+1,I):u.push(R+1,R,I),M+=3}l.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class r extends Kr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class r extends ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];o(i),l(n),u(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new G,b=new G,_=new G;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],b),p(e[w+2],_),c(y,b,_,v)}function c(v,y,b,_){let w=_+1,S=[];for(let M=0;M<=w;M++){S[M]=[];let E=v.clone().lerp(b,M/w),A=y.clone().lerp(b,M/w),C=w-M;for(let D=0;D<=C;D++)D===0&&M===w?S[M][D]=E:S[M][D]=E.clone().lerp(A,D/C)}for(let M=0;M<w;M++)for(let E=0;E<2*(w-M)-1;E++){let A=Math.floor(E/2);E%2===0?(h(S[M][A+1]),h(S[M+1][A]),h(S[M][A])):(h(S[M][A+1]),h(S[M+1][A+1]),h(S[M+1][A]))}}function l(v){let y=new G;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(v),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function u(){let v=new G;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let b=d(v)/2/Math.PI+.5,_=m(v)/Math.PI+.5;a.push(b,1-_)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],_=a[v+4],w=Math.max(y,b,_),S=Math.min(y,b,_);w>.9&&S<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),_<.2&&(a[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){let v=new G,y=new G,b=new G,_=new G,w=new ae,S=new ae,M=new ae;for(let E=0,A=0;E<s.length;E+=9,A+=6){v.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),b.set(s[E+6],s[E+7],s[E+8]),w.set(a[A+0],a[A+1]),S.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),_.copy(v).add(y).add(b).divideScalar(3);let C=d(_);x(w,A+0,v,C),x(S,A+2,y,C),x(M,A+4,b,C)}}function x(v,y,b,_){_<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=_/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ya=class r extends Ka{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var kn=class r extends ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,f=t/o,h=e/c,p=[],g=[],x=[],d=[];for(let m=0;m<u;m++){let v=m*h-a;for(let y=0;y<l;y++){let b=y*f-s;g.push(b,-v,0),x.push(0,0,1),d.push(y/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let y=v+l*m,b=v+l*(m+1),_=v+1+l*(m+1),w=v+1+l*m;p.push(y,b,w),p.push(b,_,w)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ja=class r extends ue{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new G,h=new G,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let v=[],y=m/n,b=a+y*o,_=t*Math.cos(b),w=Math.sqrt(t*t-_*_),S=0;m===0&&a===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){let E=M/e,A=i+E*s;f.x=-w*Math.cos(A),f.y=_,f.z=w*Math.sin(A),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),d.push(E+S,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=u[m][v+1],b=u[m][v],_=u[m+1][v],w=u[m+1][v+1];(m!==0||a>0)&&p.push(y,b,w),(m!==n-1||c<Math.PI)&&p.push(b,_,w)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Za=class r extends Ka{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};function hr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Zf(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zf(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Yn(r){let t={};for(let e=0;e<r.length;e++){let n=hr(r[e]);for(let i in n)t[i]=n[i]}return t}function Zf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Qm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ru(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Gd={clone:hr,merge:Yn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ds=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function lc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function n0(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function $f(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=e[s]*t;for(let c=0;c!==t;++c)i[a++]=r[o+c]}return i}function i0(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}var ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:s=t,o=2*e-n;break;case Th:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,c=2*n-e;break;case Th:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,d=x*g,m=-h*d+2*h*x-h*g,v=(1+h)*d+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-p)*d+(1.5+p)*x+.5*g,b=p*d-p*x;for(let _=0;_!==o;++_)s[_]=m*a[u+_]+v*a[l+_]+y*a[c+_]+b*a[f+_];return s}},Tc=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),f=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*f+a[c+h]*u;return s}},Ac=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends ji{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-e)/(i-e),x=1-g;for(let d=0;d!==o;++d)s[d]=a[l+d]*x+a[c+d]*g;return s}let h=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[l+g],d=a[c+g],m=p*h+g*2,v=f[m],y=f[m+1],b=t*h+g*2,_=u[b],w=u[b+1],S=r0(n,e,v,_,i);s[g]=Vd(S,x,y,w,d)}return s}};function Vd(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function s0(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function r0(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=Vd(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let c=s0(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ri=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),lc(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Zs:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;lc(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){he("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){he("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&fm(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){he("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oc,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{let f=o*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,lc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qf(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Zs;var ms=class extends ri{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Js;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};$a.prototype.ValueTypeName="color";var gs=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};gs.prototype.ValueTypeName="number";var Cc=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let u=l+o;l!==u;l+=4)ze.slerpFlat(s,0,a,l-o,a,l,c);return s}},xs=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ri{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Js;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};Fs.prototype.ValueTypeName="vector";var Qa=class{constructor(t="",e=-1,n=[],i=Ad){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(o0(n[a]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(ri.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=n0(c);c=$f(c,1,u),l=$f(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new gs(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],u=l.name.match(s);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function a0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return $a;case"quaternion":return xs;case"bool":case"boolean":return ms;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function o0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=a0(r.type);if(r.times===void 0){let n=[],i=[];i0(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),lc(r.settings)&&(e.settings={inTangents:Ps(r.settings.inTangents,Float32Array),outTangents:Ps(r.settings.outTangents,Float32Array)}),e}var Gi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(td(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!td(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function td(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pc=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new Pc,Pi=class{constructor(t){this.manager=t!==void 0?t:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},Rh=class extends Error{constructor(t,e){super(t),this.response=e}},nr=class extends Pi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Gi.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(us[t]!==void 0){us[t].push({onLoad:e,onProgress:n,onError:i});return}us[t]=[],us[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=us[t],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,x=0,d=new ReadableStream({start(m){v();function v(){f.read().then(({done:y,value:b})=>{if(y)m.close();else{x+=b.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,S=u.length;w<S;w++){let M=u[w];M.onProgress&&M.onProgress(_)}m.enqueue(b),v()}},y=>{m.error(y)})}}});return new Response(d)}else throw new Rh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Gi.add(`file:${t}`,l);let u=us[t];delete us[t];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=us[t];if(u===void 0)throw this.manager.itemError(t),l;delete us[t];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Ic=class extends Pi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Gi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let f=Lr.get(a);f===void 0&&(f=[],Lr.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=Or("img");function c(){u(),e&&e(this);let f=Lr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Lr.delete(this),s.manager.itemEnd(t)}function l(f){u(),i&&i(f),Gi.remove(`image:${t}`);let h=Lr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}Lr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var to=class extends Pi{constructor(t){super(t)}load(t,e,n,i){let s=this,a=new zn,o=new nr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(t,function(c){let l;try{l=s.parse(c)}catch(u){i!==void 0?i(u):he(u);return}s._applyTexData(a,l),e&&e(a,l)},n,i),a}createDataTexture(t){let e=new zn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Xn,t.wrapT=e.wrapT!==void 0?e.wrapT:Xn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ce,t.minFilter=e.minFilter!==void 0?e.minFilter:Ce,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Kn),e.mipmapCount===1&&(t.minFilter=Ce),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ir=class extends Pi{constructor(t){super(t)}load(t,e,n,i){let s=new Tn,a=new Ic(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Yr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var yh=new $t,ed=new G,nd=new G,Jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new G,ac=new ze,Hi=new G,eo=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,ac,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(rc,ac,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new G,id=new ae,sd=new ae,bn=class extends eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ch=class extends Jr{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$s*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},no=class extends Yr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ph=class extends Jr{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},io=class extends Yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ki=class extends eo{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Jr{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Yi=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _h=new WeakMap,so=class extends Pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Gi.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(l=>{_h.has(a)===!0?(i&&i(_h.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(l),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),_h.set(c,l),Gi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Gi.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Fr=1,Lc=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn(Dr,Fr,t,e);i.layers=this.layers,this.add(i);let s=new bn(Dr,Fr,t,e);s.layers=this.layers,this.add(s);let a=new bn(Dr,Fr,t,e);a.layers=this.layers,this.add(a);let o=new bn(Dr,Fr,t,e);o.layers=this.layers,this.add(o);let c=new bn(Dr,Fr,t,e);c.layers=this.layers,this.add(c);let l=new bn(Dr,Fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",c0=new RegExp("["+au+"]","g"),ou="[^"+au+"]",l0="[^"+au.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",ou),u0=/(WCOD+)?/.source.replace("WCOD",l0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],Lh=class{constructor(t,e,n){let i=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);m0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;he("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Lh;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var Dh=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function cu(r,t,e,n){let i=g0(n);switch(e){case $h:return r*t;case ks:return r*t/i.components*i.byteLength;case Oc:return r*t/i.components*i.byteLength;case Os:return r*t*2/i.components*i.byteLength;case Bc:return r*t*2/i.components*i.byteLength;case Qh:return r*t*3/i.components*i.byteLength;case Mn:return r*t*4/i.components*i.byteLength;case Hc:return r*t*4/i.components*i.byteLength;case ao:case oo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case co:case lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vc:case qc:return Math.max(r,16)*Math.max(t,8)/4;case Gc:case Wc:return Math.max(r,8)*Math.max(t,8)/2;case Xc:case jc:case Yc:case Jc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Kc:case ho:case Zc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case uo:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(r){switch(r){case Bn:case Kh:return{byteLength:1,components:1};case na:case Yh:case An:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case ui:case Uc:case _n:return{byteLength:4,components:1};case Jh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function fp(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function v0(r){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(r.bindBuffer(l,o),f.length===0)r.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];r.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,xg=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:b0,alphahash_pars_fragment:y0,alphamap_fragment:_0,alphamap_pars_fragment:M0,alphatest_fragment:w0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:I0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:q0,displacementmap_vertex:X0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:Y0,colorspace_pars_fragment:J0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Q0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:cg,lights_lambert_pars_fragment:lg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:vg,lights_fragment_maps:bg,lights_fragment_end:yg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Eg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Fg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:zg,normal_fragment_maps:kg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:Hg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Xg,opaque_fragment:jg,packing:Kg,premultiplied_alpha_fragment:Yg,project_vertex:Jg,dithering_fragment:Zg,dithering_pars_fragment:$g,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:dx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:vx,background_vert:bx,background_frag:yx,backgroundCube_vert:_x,backgroundCube_frag:Mx,cube_vert:wx,cube_frag:Sx,depth_vert:Ex,depth_frag:Tx,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Ix,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Fx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:zx,meshmatcap_frag:kx,meshnormal_vert:Ox,meshnormal_frag:Bx,meshphong_vert:Hx,meshphong_frag:Gx,meshphysical_vert:Vx,meshphysical_frag:Wx,meshtoon_vert:qx,meshtoon_frag:Xx,points_vert:jx,points_frag:Kx,shadow_vert:Yx,shadow_frag:Jx,sprite_vert:Zx,sprite_frag:$x},Ft={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Qi={basic:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Yn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Yn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Yn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Yn([Ft.points,Ft.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Yn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Yn([Ft.common,Ft.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Yn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Yn([Ft.sprite,Ft.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Yn([Ft.common,Ft.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Yn([Ft.lights,Ft.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Qi.physical={uniforms:Yn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var _l={r:0,b:0,g:0},Qx=new $t,dp=new pe;dp.set(-1,0,0,0,1,0,0,0,1);function tv(r,t,e,n,i,s){let a=new Vt(0),o=i===!0?0:1,c,l,u=null,f=0,h=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=t.get(y,b)}return y}function g(v){let y=!1,b=p(v);b===null?d(a,o):b&&b.isColor&&(d(b,1),y=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===ro)?(l===void 0&&(l=new oe(new jn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:hr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dp),l.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ve,(u!==b||f!==b.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new oe(new kn(2,2),new yn({name:"BackgroundMaterial",uniforms:hr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(_l,ru(r)),e.buffers.color.setClear(_l.r,_l.g,_l.b,y,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,d(a,o)},render:g,addToRenderList:x,dispose:m}}function ev(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,a=!1;function o(C,D,I,R,U){let V=!1,W=f(C,R,I,D);s!==W&&(s=W,l(s.object)),V=p(C,R,I,U),V&&g(C,R,I,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(C,D,I,R),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function u(C){return r.deleteVertexArray(C)}function f(C,D,I,R){let U=R.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let W=C.isInstancedMesh===!0?C.id:0,it=V[W];it===void 0&&(it={},V[W]=it);let k=it[I.id];k===void 0&&(k={},it[I.id]=k);let Q=k[U];return Q===void 0&&(Q=h(c()),k[U]=Q),Q}function h(C){let D=[],I=[],R=[];for(let U=0;U<e;U++)D[U]=0,I[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:R,object:C,attributes:{},index:null}}function p(C,D,I,R){let U=s.attributes,V=D.attributes,W=0,it=I.getAttributes();for(let k in it)if(it[k].location>=0){let tt=U[k],gt=V[k];if(gt===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(gt=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(gt=C.instanceColor)),tt===void 0||tt.attribute!==gt||gt&&tt.data!==gt.data)return!0;W++}return s.attributesNum!==W||s.index!==R}function g(C,D,I,R){let U={},V=D.attributes,W=0,it=I.getAttributes();for(let k in it)if(it[k].location>=0){let tt=V[k];tt===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor));let gt={};gt.attribute=tt,tt&&tt.data&&(gt.data=tt.data),U[k]=gt,W++}s.attributes=U,s.attributesNum=W,s.index=R}function x(){let C=s.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function d(C){m(C,0)}function m(C,D){let I=s.newAttributes,R=s.enabledAttributes,U=s.attributeDivisors;I[C]=1,R[C]===0&&(r.enableVertexAttribArray(C),R[C]=1),U[C]!==D&&(r.vertexAttribDivisor(C,D),U[C]=D)}function v(){let C=s.newAttributes,D=s.enabledAttributes;for(let I=0,R=D.length;I<R;I++)D[I]!==C[I]&&(r.disableVertexAttribArray(I),D[I]=0)}function y(C,D,I,R,U,V,W){W===!0?r.vertexAttribIPointer(C,D,I,U,V):r.vertexAttribPointer(C,D,I,R,U,V)}function b(C,D,I,R){x();let U=R.attributes,V=I.getAttributes(),W=D.defaultAttributeValues;for(let it in V){let k=V[it];if(k.location>=0){let Q=U[it];if(Q===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let tt=Q.normalized,gt=Q.itemSize,bt=t.get(Q);if(bt===void 0)continue;let re=bt.buffer,ee=bt.type,Xt=bt.bytesPerElement,et=ee===r.INT||ee===r.UNSIGNED_INT||Q.gpuType===Uc;if(Q.isInterleavedBufferAttribute){let rt=Q.data,Et=rt.stride,z=Q.offset;if(rt.isInstancedInterleavedBuffer){for(let O=0;O<k.locationSize;O++)m(k.location+O,rt.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let O=0;O<k.locationSize;O++)d(k.location+O);r.bindBuffer(r.ARRAY_BUFFER,re);for(let O=0;O<k.locationSize;O++)y(k.location+O,gt/k.locationSize,ee,tt,Et*Xt,(z+gt/k.locationSize*O)*Xt,et)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<k.locationSize;rt++)d(k.location+rt);r.bindBuffer(r.ARRAY_BUFFER,re);for(let rt=0;rt<k.locationSize;rt++)y(k.location+rt,gt/k.locationSize,ee,tt,gt*Xt,gt/k.locationSize*rt*Xt,et)}}else if(W!==void 0){let tt=W[it];if(tt!==void 0)switch(tt.length){case 2:r.vertexAttrib2fv(k.location,tt);break;case 3:r.vertexAttrib3fv(k.location,tt);break;case 4:r.vertexAttrib4fv(k.location,tt);break;default:r.vertexAttrib1fv(k.location,tt)}}}}v()}function _(){E();for(let C in n){let D=n[C];for(let I in D){let R=D[I];for(let U in R){let V=R[U];for(let W in V)u(V[W].object),delete V[W];delete R[U]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let I in D){let R=D[I];for(let U in R){let V=R[U];for(let W in V)u(V[W].object),delete V[W];delete R[U]}}delete n[C.id]}function S(C){for(let D in n){let I=n[D];for(let R in I){let U=I[R];if(U[C.id]===void 0)continue;let V=U[C.id];for(let W in V)u(V[W].object),delete V[W];delete U[C.id]}}}function M(C){for(let D in n){let I=n[D],R=C.isInstancedMesh===!0?C.id:0,U=I[R];if(U!==void 0){for(let V in U){let W=U[V];for(let it in W)u(W[it].object),delete W[it];delete U[V]}delete I[R],Object.keys(I).length===0&&delete n[D]}}}function E(){A(),a=!0,s!==i&&(s=i,l(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function nv(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(r.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function iv(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==Mn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let M=S===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Bn&&S!==_n&&!M&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(te("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),d=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:_,samples:w}}function sv(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Ei,o=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=r.get(f);if(!i||g===null||g.length===0||s&&!d)s?u(null):l();else{let v=s?0:n,y=v*4,b=m.clippingState||null;c.value=b,b=u(g,h,y,p);for(let _=0;_!==y;++_)b[_]=e[_];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=c.value,g!==!0||d===null){let m=p+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(d,b),d[b+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var aa=4,rv=6,av=20,ov=256,mo=new Ki,qd=new Vt,lu=null,hu=0,uu=0,fu=!1,cv=new G,ur=new G,wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=cv}=s;lu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lu,hu,uu),this._renderer.xr.enabled=fu,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:An,format:Mn,colorSpace:En,depthBuffer:!1},i=Xd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lv(s)),this._blurMaterial=uv(s,t,e),this._ggxMaterial=hv(s,t,e)}return i}_compileMaterial(t){let e=new oe(new ue,t);this._renderer.compile(e,mo)}_sceneToCubeUV(t,e,n,i,s){let c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(qd),f.toneMapping=hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oe(new jn,new Qn({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,d=x.material,m=!1,v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,m=!0):(d.color.copy(qd),m=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));let _=this._cubeSize;ra(i,b*_,y>2?_:0,_,_),f.setRenderTarget(i),m&&f.render(x,c),f.render(t,c)}f.toneMapping=p,f.autoClear=h,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Us||t.mapping===cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=t;let c=this._cubeSize;ra(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,mo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),h=l*1.25,p=f*h,{_lodMax:g}=this,x=this._sizeLods[n],d=3*x*(n>g-aa?n-g+aa:0),m=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=g-e,ra(s,d,m,3*x,2*x),i.setRenderTarget(s),i.render(o,mo),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,ra(t,d,m,3*x,2*x),i.setRenderTarget(t),i.render(o,mo)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,a),this._blurPass(s,t,n,n,a)}_blurPass(t,e,n,i,s){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[i],f=3*u*(i>this._lodMax-aa?i-this._lodMax+aa:0),h=4*(this._cubeSize-u);ra(e,f,h,3*u,2*u),a.setRenderTarget(e),a.render(c,mo)}};function lv(r){let t=[],e=[],n=r,i=r-aa+1+rv;for(let s=0;s<i;s++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,h=6,p=3,g=new Float32Array(p*h*f),x=new Float32Array(p*h*f);for(let m=0;m<f;m++){let v=m%3*2/3-1,y=m>2?0:-1,b=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];g.set(b,p*h*m);for(let _=0;_<h;_++){let w=u[_*2]*2-1,S=u[_*2+1]*2-1;m===0?ur.set(1,S,w):m===1?ur.set(-w,1,-S):m===2?ur.set(-w,S,1):m===3?ur.set(-1,S,-w):m===4?ur.set(-w,-1,S):ur.set(w,S,-1),ur.toArray(x,(m*h+_)*p)}}let d=new ue;d.setAttribute("position",new Pt(g,p)),d.setAttribute("outputDirection",new Pt(x,p)),e.push(new oe(d,null)),n>aa&&n--}return{lodMeshes:e,sizeLods:t}}function Xd(r,t,e){let n=new Nn(r,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function hv(r,t,e){return new yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ov,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function uv(r,t,e){return new yn({name:"SphericalGaussianBlur",defines:{SAMPLES:av,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function jd(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Kd(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Tl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Sl=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jn(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Zi});s.uniforms.tEquirect.value=e;let a=new oe(i,s),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Ce),new Lc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};function fv(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===ta||p===Fc)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Sl(g.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,g=p===ta||p===Fc,x=p===Us||p===cr;if(g||x){let d=e.get(h),m=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new wl(r)),d=g?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new wl(r)),d=g?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,p){return p===ta?h.mapping=Us:p===Fc&&(h.mapping=cr),h}function c(h){let p=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function dv(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ys("WebGLRenderer: "+n+" extension not supported."),i}}}function pv(r,t,e,n){let i={},s=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete i[h.id];let p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)t.update(h[p],r.ARRAY_BUFFER)}function l(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(p!==null){let v=p.array;x=p.version;for(let y=0,b=v.length;y<b;y+=3){let _=v[y+0],w=v[y+1],S=v[y+2];h.push(_,w,w,S,S,_)}}else{let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let _=y+0,w=y+1,S=y+2;h.push(_,w,w,S,S,_)}}let d=new(g.count>=65535?Ba:Oa)(h,1);d.version=x;let m=s.get(f);m&&t.remove(m),s.set(f,d)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function mv(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,h){r.drawElements(n,h,s,f*a),e.update(h,n,1)}function l(f,h,p){p!==0&&(r.drawElementsInstanced(n,h,s,f*a,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let x=0;for(let d=0;d<p;d++)x+=h[d];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function gv(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xv(r,t,e){let n=new WeakMap,i=new _e;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,_=1;b>t.maxTextureSize&&(_=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*_*4*f),S=new Ua(w,b,_,f);S.type=_n,S.needsUpdate=!0;let M=y*4;for(let A=0;A<f;A++){let C=d[A],D=m[A],I=v[A],R=b*_*4*A;for(let U=0;U<C.count;U++){let V=U*M;p===!0&&(i.fromBufferAttribute(C,U),w[R+V+0]=i.x,w[R+V+1]=i.y,w[R+V+2]=i.z,w[R+V+3]=0),g===!0&&(i.fromBufferAttribute(D,U),w[R+V+4]=i.x,w[R+V+5]=i.y,w[R+V+6]=i.z,w[R+V+7]=0),x===!0&&(i.fromBufferAttribute(I,U),w[R+V+8]=i.x,w[R+V+9]=i.y,w[R+V+10]=i.z,w[R+V+11]=I.itemSize===4?i.w:1)}}h={count:f,texture:S,size:new ae(b,_)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function vv(r,t,e,n,i){let s=new WeakMap;function a(l){let u=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var bv={[Bh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function yv(r,t,e,n,i,s){let a=new Nn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new ue;l.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new we([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(l,u),h=new Ki(-1,1,1,-1,0,1),p=null,g=null,x=!1,d,m=null,v=[],y=!1;this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),c!==null&&c.setSize(b,_);for(let w=0;w<v.length;w++){let S=v[w];S.setSize&&S.setSize(b,_)}},this.setEffects=function(b){v=b,y=v.length>0&&v[0].isRenderPass===!0;let _=a.width,w=a.height;v.length>0&&o===null&&(o=new Nn(_,w,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(_,w,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<v.length;S++){let M=v[S];M.setSize&&M.setSize(_,w)}},this.begin=function(b,_){if(x||b.toneMapping===hi&&v.length===0)return!1;if(m=_,_!==null){let w=_.width,S=_.height;(a.width!==w||a.height!==S)&&this.setSize(w,S)}return y===!1&&b.setRenderTarget(a),d=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return y},this.end=function(b,_){b.toneMapping=d,x=!0;let w=a,S=o;for(let M=0;M<v.length;M++){let E=v[M];E.enabled!==!1&&(E.render(b,S,w,_),E.needsSwap!==!1&&(w=S,S=S===o?c:o))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,u.defines={},ve.getTransfer(p)===Ve&&(u.defines.SRGB_TRANSFER="");let M=bv[g];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(m),b.render(f,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var pp=new Tn,mu=new Xi(1,1),mp=new Ua,gp=new bc,xp=new qa,Yd=[],Jd=[],Zd=new Float32Array(16),$d=new Float32Array(9),Qd=new Float32Array(4);function ca(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Yd[i];if(s===void 0&&(s=new Float32Array(i),Yd[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Rn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Cn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Al(r,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function _v(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Mv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;r.uniform2fv(this.addr,t),Cn(e,t)}}function wv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;r.uniform3fv(this.addr,t),Cn(e,t)}}function Sv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;r.uniform4fv(this.addr,t),Cn(e,t)}}function Ev(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Qd.set(n),r.uniformMatrix2fv(this.addr,!1,Qd),Cn(e,n)}}function Tv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;$d.set(n),r.uniformMatrix3fv(this.addr,!1,$d),Cn(e,n)}}function Av(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Zd.set(n),r.uniformMatrix4fv(this.addr,!1,Zd),Cn(e,n)}}function Rv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Cv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;r.uniform2iv(this.addr,t),Cn(e,t)}}function Pv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;r.uniform3iv(this.addr,t),Cn(e,t)}}function Iv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;r.uniform4iv(this.addr,t),Cn(e,t)}}function Lv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;r.uniform2uiv(this.addr,t),Cn(e,t)}}function Fv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;r.uniform3uiv(this.addr,t),Cn(e,t)}}function Nv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;r.uniform4uiv(this.addr,t),Cn(e,t)}}function Uv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(mu.compareFunction=e.isReversedDepthBuffer()?yl:bl,s=mu):s=pp,e.setTexture2D(t||s,i)}function zv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gp,i)}function kv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xp,i)}function Ov(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mp,i)}function Bv(r){switch(r){case 5126:return _v;case 35664:return Mv;case 35665:return wv;case 35666:return Sv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Fv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Hv(r,t){r.uniform1fv(this.addr,t)}function Gv(r,t){let e=ca(t,this.size,2);r.uniform2fv(this.addr,e)}function Vv(r,t){let e=ca(t,this.size,3);r.uniform3fv(this.addr,e)}function Wv(r,t){let e=ca(t,this.size,4);r.uniform4fv(this.addr,e)}function qv(r,t){let e=ca(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Xv(r,t){let e=ca(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function jv(r,t){let e=ca(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Kv(r,t){r.uniform1iv(this.addr,t)}function Yv(r,t){r.uniform2iv(this.addr,t)}function Jv(r,t){r.uniform3iv(this.addr,t)}function Zv(r,t){r.uniform4iv(this.addr,t)}function $v(r,t){r.uniform1uiv(this.addr,t)}function Qv(r,t){r.uniform2uiv(this.addr,t)}function tb(r,t){r.uniform3uiv(this.addr,t)}function eb(r,t){r.uniform4uiv(this.addr,t)}function nb(r,t,e){let n=this.cache,i=t.length,s=Al(e,i);Rn(n,s)||(r.uniform1iv(this.addr,s),Cn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=mu:a=pp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function ib(r,t,e){let n=this.cache,i=t.length,s=Al(e,i);Rn(n,s)||(r.uniform1iv(this.addr,s),Cn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gp,s[a])}function sb(r,t,e){let n=this.cache,i=t.length,s=Al(e,i);Rn(n,s)||(r.uniform1iv(this.addr,s),Cn(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xp,s[a])}function rb(r,t,e){let n=this.cache,i=t.length,s=Al(e,i);Rn(n,s)||(r.uniform1iv(this.addr,s),Cn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mp,s[a])}function ab(r){switch(r){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Yv;case 35668:case 35672:return Jv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Qv;case 36295:return tb;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return rb}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ab(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function tp(r,t){r.seq.push(t),r.map[t.id]=t}function ob(r,t,e){let n=r.name,i=n.length;for(du.lastIndex=0;;){let s=du.exec(n),a=du.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){tp(e,l===void 0?new gu(o,r,t):new xu(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new vu(o),tp(e,f)),e=f}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ob(o,c,this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ep(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var cb=37297,lb=0;function hb(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var np=new pe;function ub(r){ve._getMatrix(np,ve.workingColorSpace,r);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(r)){case Fa:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ip(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+hb(r.getShaderSource(t),o)}else return s}function fb(r,t){let e=ub(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var db={[Bh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Vh]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function pb(r,t){let e=db[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new G;function mb(){ve.getLuminanceCoefficients(Ml);let r=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function xb(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vb(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function xo(r){return r!==""}function sp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rp(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(r){return r.replace(bb,_b)}var yb=new Map;function _b(r,t){let e=me[t];if(e===void 0){let n=yb.get(t);if(n!==void 0)e=me[n],te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return bu(e)}var Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(r){return r.replace(Mb,wb)}function wb(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function op(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sb={[rr]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Eb(r){return Sb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tb={[Us]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[ro]:"ENVMAP_TYPE_CUBE_UV"};function Ab(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Tb[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var Rb={[cr]:"ENVMAP_MODE_REFRACTION"};function Cb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Rb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function Ib(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[r.combine]||"ENVMAP_BLENDING_NONE"}function Lb(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Db(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Eb(e),l=Ab(e),u=Cb(e),f=Ib(e),h=Lb(e),p=gb(e),g=xb(s),x=i.createProgram(),d,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(d=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?me.tonemapping_pars_fragment:"",e.toneMapping!==hi?pb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,fb("linearToOutputTexel",e.outputColorSpace),mb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=bu(a),a=sp(a,e),a=rp(a,e),o=bu(o),o=sp(o,e),o=rp(o,e),a=ap(a),o=ap(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+d+a,b=v+m+o,_=ep(i,i.VERTEX_SHADER,y),w=ep(i,i.FRAGMENT_SHADER,b);i.attachShader(x,_),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(C){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",I=i.getShaderInfoLog(_)||"",R=i.getShaderInfoLog(w)||"",U=D.trim(),V=I.trim(),W=R.trim(),it=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(it=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,_,w);else{let Q=ip(i,_,"vertex"),tt=ip(i,w,"fragment");he("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Q+`
`+tt)}else U!==""?te("WebGLProgram: Program Info Log:",U):(V===""||W==="")&&(k=!1);k&&(C.diagnostics={runnable:it,programLog:U,vertexShader:{log:V,prefix:d},fragmentShader:{log:W,prefix:m}})}i.deleteShader(_),i.deleteShader(w),M=new oa(i,x),E=vb(i,x)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,cb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var Fb=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=Fb++,this.code=t,this.usedTimes=0}};function Nb(r){return r===Os||r===ho||r===uo}function Ub(r,t,e,n,i,s){let a=new za,o=new yu,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,E,A,C,D,I){let R=C.fog,U=D.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,it=t.get(M.envMap||V,W),k=it&&it.mapping===ro?it.image.height:null,Q=p[M.type];M.precision!==null&&(h=n.getMaxPrecision(M.precision),h!==M.precision&&te("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,gt=tt!==void 0?tt.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let re,ee,Xt,et;if(Q){let Oe=Qi[Q];re=Oe.vertexShader,ee=Oe.fragmentShader}else{re=M.vertexShader,ee=M.fragmentShader;let Oe=o.getVertexShaderStage(M),Kt=o.getFragmentShaderStage(M);o.update(M,Oe,Kt),Xt=Oe.id,et=Kt.id}let rt=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),z=D.isInstancedMesh===!0,O=D.isBatchedMesh===!0,J=!!M.map,dt=!!M.matcap,F=!!it,lt=!!M.aoMap,jt=!!M.lightMap,_t=!!M.bumpMap&&M.wireframe===!1,ne=!!M.normalMap,fe=!!M.displacementMap,Qt=!!M.emissiveMap,kt=!!M.metalnessMap,se=!!M.roughnessMap,B=M.anisotropy>0,Dt=M.clearcoat>0,le=M.dispersion>0,N=M.retroreflectivity>0,T=M.iridescence>0,K=M.sheen>0,Z=M.transmission>0,j=B&&!!M.anisotropyMap,ft=Dt&&!!M.clearcoatMap,xt=Dt&&!!M.clearcoatNormalMap,at=Dt&&!!M.clearcoatRoughnessMap,ct=T&&!!M.iridescenceMap,Mt=T&&!!M.iridescenceThicknessMap,Ot=K&&!!M.sheenColorMap,Tt=K&&!!M.sheenRoughnessMap,St=!!M.specularMap,Gt=!!M.specularColorMap,Jt=!!M.specularIntensityMap,ce=Z&&!!M.transmissionMap,H=Z&&!!M.thicknessMap,wt=!!M.gradientMap,ut=!!M.alphaMap,Ct=M.alphaTest>0,Nt=!!M.alphaHash,mt=!!M.extensions,ie=hi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ie=r.toneMapping);let qt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:re,fragmentShader:ee,defines:M.defines,customVertexShaderID:Xt,customFragmentShaderID:et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:O,batchingColor:O&&D._colorsTexture!==null,instancing:z,instancingColor:z&&D.instanceColor!==null,instancingMorph:z&&D.morphTexture!==null,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:J,matcap:dt,envMap:F,envMapMode:F&&it.mapping,envMapCubeUVHeight:k,aoMap:lt,lightMap:jt,bumpMap:_t,normalMap:ne,displacementMap:fe,emissiveMap:Qt,normalMapObjectSpace:ne&&M.normalMapType===Cd,normalMapTangentSpace:ne&&M.normalMapType===vl,packedNormalMap:ne&&M.normalMapType===vl&&Nb(M.normalMap.format),metalnessMap:kt,roughnessMap:se,anisotropy:B,anisotropyMap:j,clearcoat:Dt,clearcoatMap:ft,clearcoatNormalMap:xt,clearcoatRoughnessMap:at,dispersion:le,retroreflection:N,iridescence:T,iridescenceMap:ct,iridescenceThicknessMap:Mt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:Tt,specularMap:St,specularColorMap:Gt,specularIntensityMap:Jt,transmission:Z,transmissionMap:ce,thicknessMap:H,gradientMap:wt,opaque:M.transparent===!1&&M.blending===$r&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:Ct,alphaHash:Nt,combine:M.combine,mapUv:J&&g(M.map.channel),aoMapUv:lt&&g(M.aoMap.channel),lightMapUv:jt&&g(M.lightMap.channel),bumpMapUv:_t&&g(M.bumpMap.channel),normalMapUv:ne&&g(M.normalMap.channel),displacementMapUv:fe&&g(M.displacementMap.channel),emissiveMapUv:Qt&&g(M.emissiveMap.channel),metalnessMapUv:kt&&g(M.metalnessMap.channel),roughnessMapUv:se&&g(M.roughnessMap.channel),anisotropyMapUv:j&&g(M.anisotropyMap.channel),clearcoatMapUv:ft&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(M.sheenRoughnessMap.channel),specularMapUv:St&&g(M.specularMap.channel),specularColorMapUv:Gt&&g(M.specularColorMap.channel),specularIntensityMapUv:Jt&&g(M.specularIntensityMap.channel),transmissionMapUv:ce&&g(M.transmissionMap.channel),thicknessMapUv:H&&g(M.thicknessMap.channel),alphaMapUv:ut&&g(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ne||B),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(J||ut),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:ie,decodeVideoTexture:J&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Ve,decodeVideoTextureEmissive:Qt&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===Gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||O)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function d(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)E.push(A),E.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(m(E,M),v(E,M),E.push(r.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function y(M){let E=p[M.type],A;if(E){let C=Qi[E];A=Gd.clone(C.uniforms)}else A=M.uniforms;return A}function b(M,E){let A=u.get(E);return A!==void 0?++A.usedTimes:(A=new Db(r,E,M,i),l.push(A),u.set(E,A)),A}function _(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:S}}function zb(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function kb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function cp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function lp(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,x,d,m){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:m},r[t]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=d,v.group=m),t++,v}function c(h,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);let y=o(h,p,g,x,d,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):e.push(y)}function l(h,p,g,x,d,m){let v=o(h,p,g,x,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,p){e.length>1&&e.sort(h||kb),n.length>1&&n.sort(p||cp),i.length>1&&i.sort(p||cp)}function f(){for(let h=t,p=r.length;h<p;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:f,sort:u}}function Ob(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new lp,r.set(n,[a])):i>=s.length?(a=new lp,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Bb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function Hb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Gb=0;function Vb(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Wb(r){let t=new Bb,e=Hb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let i=new G,s=new $t,a=new $t;function o(l){let u=0,f=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,v=0,y=0,b=0,_=0,w=0,S=0,M=0,E=0,A=0;l.sort(Vb);for(let D=0,I=l.length;D<I;D++){let R=l[D],U=R.color,V=R.intensity,W=R.distance,it=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Os?it=R.shadow.map.texture:it=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*V,f+=U.g*V,h+=U.b*V;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],V);A++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,tt=e.get(R);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=it;let gt=Q.getViewportCount();for(let bt=0;bt<gt;bt++)n.sunShadowMatrix[x+bt]=Q.getMatrix(bt),n.sunShadowCascade[x+bt]=Q._cascadeData[bt];x+=gt,g++}n.sun[p]=k,p++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,tt=e.get(R);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.directionalShadow[d]=tt,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(V),k.distance=W,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[v]=k;let Q=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,Q.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=Q.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=it,S++}v++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(U).multiplyScalar(V),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=k,y++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Q=R.shadow,tt=e.get(R);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,tt.shadowCameraNear=Q.camera.near,tt.shadowCameraFar=Q.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=k,m++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(V),k.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[b]=k,b++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==_||C.numPointShadows!==w||C.numSpotShadows!==S||C.numSpotMaps!==M||C.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=_,C.numPointShadows=w,C.numSpotShadows=S,C.numSpotMaps=M,C.numLightProbes=A,n.version=Gb++)}function c(l,u){let f=0,h=0,p=0,g=0,x=0,d=0,m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let b=l[v];if(b.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(b.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:n}}function hp(r){let t=new Wb(r),e=[],n=[],i=[];function s(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function c(h){i.push(h)}function l(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function qb(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new hp(r),t.set(i,[o])):s>=a.length?(o=new hp(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`,Kb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Yb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],up=new $t,go=new G,pu=new G;function Jb(r,t,e){let n=new Xr,i=new ae,s=new ae,a=new _e,o=new Ds,c=new Sc,l={},u=e.maxTextureSize,f={[Ji]:Gn,[Gn]:Ji,[un]:un},h=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Xb,fragmentShader:jb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(w,S,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===od&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let E=r.getRenderTarget(),A=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&S.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=w.length;R<U;R++){let V=w[R],W=V.shadow;if(W===void 0){te("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let it=W.getFrameExtents();i.multiply(it),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/it.x),i.x=s.x*it.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/it.y),i.y=s.y*it.y,W.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Zr){if(V.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Nn(i.x,i.y,{format:Os,type:An,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new Xi(i.x,i.y,_n),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=Vi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln}else V.isPointLight?(W.map=new Sl(i.x),W.map.depthTexture=new Mc(i.x,ui)):(W.map=new Nn(i.x,i.y),W.map.depthTexture=new Xi(i.x,i.y,ui)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=Vi,this.type===rr?(W.map.depthTexture.compareFunction=k?yl:bl,W.map.depthTexture.minFilter=Ce,W.map.depthTexture.magFilter=Ce):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,M);for(let tt=0;tt<Q;tt++){let gt=W.getCamera(tt);if(V.isPointLight){let bt=W.camera,re=W.matrix,ee=V.distance||bt.far;ee!==bt.far&&(bt.far=ee,bt.updateProjectionMatrix()),go.setFromMatrixPosition(V.matrixWorld),bt.position.copy(go),pu.copy(bt.position),pu.add(Kb[tt]),bt.up.copy(Yb[tt]),bt.lookAt(pu),bt.updateMatrixWorld(),re.makeTranslation(-go.x,-go.y,-go.z),up.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(up,bt.coordinateSystem,bt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)r.setRenderTarget(W.map,tt),r.clear();else{tt===0&&(r.setRenderTarget(W.map),r.clear());let bt=W.getViewport(tt);a.set(s.x*bt.x,s.y*bt.y,s.x*bt.z,s.y*bt.w),D.viewport(a)}n=W.getFrustum(tt),b(S,M,gt,V,this.type)}W.isPointLightShadow!==!0&&this.type===Zr&&v(W,M),W.needsUpdate=!1}m=this.type,d.needsUpdate=!1,r.setRenderTarget(E,A,C)};function v(w,S){let M=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(i.x,i.y,{format:Os,type:An}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,M,h,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,M,p,x,null)}function y(w,S,M,E){let A=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?c:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=A.uuid,I=S.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let U=R[I];U===void 0&&(U=A.clone(),R[I]=U,S.addEventListener("dispose",_)),A=U}if(A.visible=S.visible,A.wireframe=S.wireframe,E===Zr?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:f[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=r.properties.get(A);D.light=M}return A}function b(w,S,M,E,A){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Zr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),R=w.material;if(Array.isArray(R)){let U=I.groups;for(let V=0,W=U.length;V<W;V++){let it=U[V],k=R[it.materialIndex];if(k&&k.visible){let Q=y(w,k,E,A);w.onBeforeShadow(r,w,S,M,I,Q,it),r.renderBufferDirect(M,null,I,Q,w,it),w.onAfterShadow(r,w,S,M,I,Q,it)}}}else if(R.visible){let U=y(w,R,E,A);w.onBeforeShadow(r,w,S,M,I,U,null),r.renderBufferDirect(M,null,I,U,w,null),w.onAfterShadow(r,w,S,M,I,U,null)}}let D=w.children;for(let I=0,R=D.length;I<R;I++)b(D[I],S,M,E,A)}function _(w){w.target.removeEventListener("dispose",_);for(let M in l){let E=l[M],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Zb(r,t){function e(){let H=!1,wt=new _e,ut=null,Ct=new _e(0,0,0,0);return{setMask:function(Nt){ut!==Nt&&!H&&(r.colorMask(Nt,Nt,Nt,Nt),ut=Nt)},setLocked:function(Nt){H=Nt},setClear:function(Nt,mt,ie,qt,Oe){Oe===!0&&(Nt*=qt,mt*=qt,ie*=qt),wt.set(Nt,mt,ie,qt),Ct.equals(wt)===!1&&(r.clearColor(Nt,mt,ie,qt),Ct.copy(wt))},reset:function(){H=!1,ut=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,wt=!1,ut=null,Ct=null,Nt=null;return{setReversed:function(mt){if(wt!==mt){let ie=t.get("EXT_clip_control");mt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),wt=mt;let qt=Nt;Nt=null,this.setClear(qt)}},getReversed:function(){return wt},setTest:function(mt){mt?rt(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(mt){ut!==mt&&!H&&(r.depthMask(mt),ut=mt)},setFunc:function(mt){if(wt&&(mt=Bd[mt]),Ct!==mt){switch(mt){case hc:r.depthFunc(r.NEVER);break;case uc:r.depthFunc(r.ALWAYS);break;case fc:r.depthFunc(r.LESS);break;case Ur:r.depthFunc(r.LEQUAL);break;case dc:r.depthFunc(r.EQUAL);break;case pc:r.depthFunc(r.GEQUAL);break;case mc:r.depthFunc(r.GREATER);break;case gc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ct=mt}},setLocked:function(mt){H=mt},setClear:function(mt){Nt!==mt&&(Nt=mt,wt&&(mt=1-mt),r.clearDepth(mt))},reset:function(){H=!1,ut=null,Ct=null,Nt=null,wt=!1}}}function i(){let H=!1,wt=null,ut=null,Ct=null,Nt=null,mt=null,ie=null,qt=null,Oe=null;return{setTest:function(Kt){H||(Kt?rt(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(Kt){wt!==Kt&&!H&&(r.stencilMask(Kt),wt=Kt)},setFunc:function(Kt,In,Ae){(ut!==Kt||Ct!==In||Nt!==Ae)&&(r.stencilFunc(Kt,In,Ae),ut=Kt,Ct=In,Nt=Ae)},setOp:function(Kt,In,Ae){(mt!==Kt||ie!==In||qt!==Ae)&&(r.stencilOp(Kt,In,Ae),mt=Kt,ie=In,qt=Ae)},setLocked:function(Kt){H=Kt},setClear:function(Kt){Oe!==Kt&&(r.clearStencil(Kt),Oe=Kt)},reset:function(){H=!1,wt=null,ut=null,Ct=null,Nt=null,mt=null,ie=null,qt=null,Oe=null}}}let s=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,b=null,_=null,w=null,S=null,M=new Vt(0,0,0),E=0,A=!1,C=null,D=null,I=null,R=null,U=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,it=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=it>=1):k.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=it>=2);let Q=null,tt={},gt=r.getParameter(r.SCISSOR_BOX),bt=r.getParameter(r.VIEWPORT),re=new _e().fromArray(gt),ee=new _e().fromArray(bt);function Xt(H,wt,ut,Ct){let Nt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(H,mt),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ie=0;ie<ut;ie++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(wt,0,r.RGBA,1,1,Ct,0,r.RGBA,r.UNSIGNED_BYTE,Nt):r.texImage2D(wt+ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Nt);return mt}let et={};et[r.TEXTURE_2D]=Xt(r.TEXTURE_2D,r.TEXTURE_2D,1),et[r.TEXTURE_CUBE_MAP]=Xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[r.TEXTURE_2D_ARRAY]=Xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),et[r.TEXTURE_3D]=Xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(r.DEPTH_TEST),a.setFunc(Ur),_t(!1),ne(Fh),rt(r.CULL_FACE),lt(Zi);function rt(H){u[H]!==!0&&(r.enable(H),u[H]=!0)}function Et(H){u[H]!==!1&&(r.disable(H),u[H]=!1)}function z(H,wt){return h[H]!==wt?(r.bindFramebuffer(H,wt),h[H]=wt,H===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=wt),H===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=wt),!0):!1}function O(H,wt){let ut=g,Ct=!1;if(H){ut=p.get(wt),ut===void 0&&(ut=[],p.set(wt,ut));let Nt=H.textures;if(ut.length!==Nt.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,ie=Nt.length;mt<ie;mt++)ut[mt]=r.COLOR_ATTACHMENT0+mt;ut.length=Nt.length,Ct=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,Ct=!0);Ct&&r.drawBuffers(ut)}function J(H){return x!==H?(r.useProgram(H),x=H,!0):!1}let dt={[or]:r.FUNC_ADD,[cd]:r.FUNC_SUBTRACT,[ld]:r.FUNC_REVERSE_SUBTRACT};dt[hd]=r.MIN,dt[ud]=r.MAX;let F={[Ns]:r.ZERO,[fd]:r.ONE,[dd]:r.SRC_COLOR,[zh]:r.SRC_ALPHA,[bd]:r.SRC_ALPHA_SATURATE,[xd]:r.DST_COLOR,[md]:r.DST_ALPHA,[pd]:r.ONE_MINUS_SRC_COLOR,[kh]:r.ONE_MINUS_SRC_ALPHA,[vd]:r.ONE_MINUS_DST_COLOR,[gd]:r.ONE_MINUS_DST_ALPHA,[yd]:r.CONSTANT_COLOR,[_d]:r.ONE_MINUS_CONSTANT_COLOR,[Md]:r.CONSTANT_ALPHA,[wd]:r.ONE_MINUS_CONSTANT_ALPHA};function lt(H,wt,ut,Ct,Nt,mt,ie,qt,Oe,Kt){if(H===Zi){d===!0&&(Et(r.BLEND),d=!1);return}if(d===!1&&(rt(r.BLEND),d=!0),H!==Qr){if(H!==m||Kt!==A){if((v!==or||_!==or)&&(r.blendEquation(r.FUNC_ADD),v=or,_=or),Kt)switch(H){case $r:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ar:r.blendFunc(r.ONE,r.ONE);break;case Nh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Uh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:he("WebGLState: Invalid blending: ",H);break}else switch(H){case $r:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nh:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",H);break}y=null,b=null,w=null,S=null,M.set(0,0,0),E=0,m=H,A=Kt}return}Nt=Nt||wt,mt=mt||ut,ie=ie||Ct,(wt!==v||Nt!==_)&&(r.blendEquationSeparate(dt[wt],dt[Nt]),v=wt,_=Nt),(ut!==y||Ct!==b||mt!==w||ie!==S)&&(r.blendFuncSeparate(F[ut],F[Ct],F[mt],F[ie]),y=ut,b=Ct,w=mt,S=ie),(qt.equals(M)===!1||Oe!==E)&&(r.blendColor(qt.r,qt.g,qt.b,Oe),M.copy(qt),E=Oe),m=H,A=!1}function jt(H,wt){H.side===un?Et(r.CULL_FACE):rt(r.CULL_FACE);let ut=H.side===Gn;wt&&(ut=!ut),_t(ut),H.blending===$r&&H.transparent===!1?lt(Zi):lt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ct=H.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Qt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function _t(H){C!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),C=H)}function ne(H){H!==rd?(rt(r.CULL_FACE),H!==D&&(H===Fh?r.cullFace(r.BACK):H===ad?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),D=H}function fe(H){H!==I&&(W&&r.lineWidth(H),I=H)}function Qt(H,wt,ut){H?(rt(r.POLYGON_OFFSET_FILL),(R!==wt||U!==ut)&&(R=wt,U=ut,a.getReversed()&&(wt=-wt),r.polygonOffset(wt,ut))):Et(r.POLYGON_OFFSET_FILL)}function kt(H){H?rt(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function se(H){H===void 0&&(H=r.TEXTURE0+V-1),Q!==H&&(r.activeTexture(H),Q=H)}function B(H,wt,ut){ut===void 0&&(Q===null?ut=r.TEXTURE0+V-1:ut=Q);let Ct=tt[ut];Ct===void 0&&(Ct={type:void 0,texture:void 0},tt[ut]=Ct),(Ct.type!==H||Ct.texture!==wt)&&(Q!==ut&&(r.activeTexture(ut),Q=ut),r.bindTexture(H,wt||et[H]),Ct.type=H,Ct.texture=wt)}function Dt(){let H=tt[Q];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function le(){try{r.compressedTexImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function N(){try{r.compressedTexImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function T(){try{r.texSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function K(){try{r.texSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function j(){try{r.compressedTexSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function ft(){try{r.texStorage2D(...arguments)}catch(H){he("WebGLState:",H)}}function xt(){try{r.texStorage3D(...arguments)}catch(H){he("WebGLState:",H)}}function at(){try{r.texImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function ct(){try{r.texImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function Mt(H){return f[H]!==void 0?f[H]:r.getParameter(H)}function Ot(H,wt){f[H]!==wt&&(r.pixelStorei(H,wt),f[H]=wt)}function Tt(H){re.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function St(H){ee.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function Gt(H,wt){let ut=l.get(wt);ut===void 0&&(ut=new WeakMap,l.set(wt,ut));let Ct=ut.get(H);Ct===void 0&&(Ct=r.getUniformBlockIndex(wt,H.name),ut.set(H,Ct))}function Jt(H,wt){let Ct=l.get(wt).get(H);c.get(wt)!==Ct&&(r.uniformBlockBinding(wt,Ct,H.__bindingPointIndex),c.set(wt,Ct))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,tt={},h={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,b=null,_=null,w=null,S=null,M=new Vt(0,0,0),E=0,A=!1,C=null,D=null,I=null,R=null,U=null,re.set(0,0,r.canvas.width,r.canvas.height),ee.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:rt,disable:Et,bindFramebuffer:z,drawBuffers:O,useProgram:J,setBlending:lt,setMaterial:jt,setFlipSided:_t,setCullFace:ne,setLineWidth:fe,setPolygonOffset:Qt,setScissorTest:kt,activeTexture:se,bindTexture:B,unbindTexture:Dt,compressedTexImage2D:le,compressedTexImage3D:N,texImage2D:at,texImage3D:ct,pixelStorei:Ot,getParameter:Mt,updateUBOMapping:Gt,uniformBlockBinding:Jt,texStorage2D:ft,texStorage3D:xt,texSubImage2D:T,texSubImage3D:K,compressedTexSubImage2D:Z,compressedTexSubImage3D:j,scissor:Tt,viewport:St,reset:ce}}function $b(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,f=new Set,h,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return g?new OffscreenCanvas(N,T):Or("canvas")}function d(N,T,K){let Z=1,j=le(N);if((j.width>K||j.height>K)&&(Z=K/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ft=Math.floor(Z*j.width),xt=Math.floor(Z*j.height);h===void 0&&(h=x(ft,xt));let at=T?x(ft,xt):h;return at.width=ft,at.height=xt,at.getContext("2d").drawImage(N,0,0,ft,xt),te("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ft+"x"+xt+")."),at}else return"data"in N&&te("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),N;return N}function m(N){return N.generateMipmaps}function v(N){r.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(N,T,K,Z,j,ft=!1){if(N!==null){if(r[N]!==void 0)return r[N];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xt;Z&&(xt=t.get("EXT_texture_norm16"),xt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===r.RED&&(K===r.FLOAT&&(at=r.R32F),K===r.HALF_FLOAT&&(at=r.R16F),K===r.UNSIGNED_BYTE&&(at=r.R8),K===r.UNSIGNED_SHORT&&xt&&(at=xt.R16_EXT),K===r.SHORT&&xt&&(at=xt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(at=r.R8UI),K===r.UNSIGNED_SHORT&&(at=r.R16UI),K===r.UNSIGNED_INT&&(at=r.R32UI),K===r.BYTE&&(at=r.R8I),K===r.SHORT&&(at=r.R16I),K===r.INT&&(at=r.R32I)),T===r.RG&&(K===r.FLOAT&&(at=r.RG32F),K===r.HALF_FLOAT&&(at=r.RG16F),K===r.UNSIGNED_BYTE&&(at=r.RG8),K===r.UNSIGNED_SHORT&&xt&&(at=xt.RG16_EXT),K===r.SHORT&&xt&&(at=xt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(at=r.RG8UI),K===r.UNSIGNED_SHORT&&(at=r.RG16UI),K===r.UNSIGNED_INT&&(at=r.RG32UI),K===r.BYTE&&(at=r.RG8I),K===r.SHORT&&(at=r.RG16I),K===r.INT&&(at=r.RG32I)),T===r.RGB_INTEGER&&(K===r.UNSIGNED_BYTE&&(at=r.RGB8UI),K===r.UNSIGNED_SHORT&&(at=r.RGB16UI),K===r.UNSIGNED_INT&&(at=r.RGB32UI),K===r.BYTE&&(at=r.RGB8I),K===r.SHORT&&(at=r.RGB16I),K===r.INT&&(at=r.RGB32I)),T===r.RGBA_INTEGER&&(K===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),K===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),K===r.UNSIGNED_INT&&(at=r.RGBA32UI),K===r.BYTE&&(at=r.RGBA8I),K===r.SHORT&&(at=r.RGBA16I),K===r.INT&&(at=r.RGBA32I)),T===r.RGB&&(K===r.UNSIGNED_SHORT&&xt&&(at=xt.RGB16_EXT),K===r.SHORT&&xt&&(at=xt.RGB16_SNORM_EXT),K===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),K===r.UNSIGNED_INT_10F_11F_11F_REV&&(at=r.R11F_G11F_B10F)),T===r.RGBA){let ct=ft?Fa:ve.getTransfer(j);K===r.FLOAT&&(at=r.RGBA32F),K===r.HALF_FLOAT&&(at=r.RGBA16F),K===r.UNSIGNED_BYTE&&(at=ct===Ve?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT&&xt&&(at=xt.RGBA16_EXT),K===r.SHORT&&xt&&(at=xt.RGBA16_SNORM_EXT),K===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(N,T){let K;return N?T===null||T===ui||T===ia?K=r.DEPTH24_STENCIL8:T===_n?K=r.DEPTH32F_STENCIL8:T===na&&(K=r.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ui||T===ia?K=r.DEPTH_COMPONENT24:T===_n?K=r.DEPTH_COMPONENT32F:T===na&&(K=r.DEPTH_COMPONENT16),K}function w(N,T){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ln&&N.minFilter!==Ce?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function S(N){let T=N.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}function M(N){let T=N.target;T.removeEventListener("dispose",M),C(T)}function E(N){let T=n.get(N);if(T.__webglInit===void 0)return;let K=N.source,Z=p.get(K);if(Z){let j=Z[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&A(N),Object.keys(Z).length===0&&p.delete(K)}n.remove(N)}function A(N){let T=n.get(N);r.deleteTexture(T.__webglTexture);let K=N.source,Z=p.get(K);delete Z[T.__cacheKey],a.memory.textures--}function C(N){let T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let j=0;j<T.__webglFramebuffer[Z].length;j++)r.deleteFramebuffer(T.__webglFramebuffer[Z][j]);else r.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)r.deleteFramebuffer(T.__webglFramebuffer[Z]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=N.textures;for(let Z=0,j=K.length;Z<j;Z++){let ft=n.get(K[Z]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(K[Z])}n.remove(N)}let D=0;function I(){D=0}function R(){return D}function U(N){D=N}function V(){let N=D;return N>=i.maxTextures&&te("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),D+=1,N}function W(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function it(N,T){let K=n.get(N);if(N.isVideoTexture&&B(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let Z=N.image;if(Z===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(K,N,T);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+T)}function k(N,T){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Et(K,N,T);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+T)}function Q(N,T){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Et(K,N,T);return}e.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+T)}function tt(N,T){let K=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&K.__version!==N.version){z(K,N,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+T)}let gt={[li]:r.REPEAT,[Xn]:r.CLAMP_TO_EDGE,[zr]:r.MIRRORED_REPEAT},bt={[ln]:r.NEAREST,[Nc]:r.NEAREST_MIPMAP_NEAREST,[lr]:r.NEAREST_MIPMAP_LINEAR,[Ce]:r.LINEAR,[ea]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},re={[Id]:r.NEVER,[Ud]:r.ALWAYS,[Ld]:r.LESS,[bl]:r.LEQUAL,[Dd]:r.EQUAL,[yl]:r.GEQUAL,[Fd]:r.GREATER,[Nd]:r.NOTEQUAL};function ee(N,T){if(T.type===_n&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ce||T.magFilter===ea||T.magFilter===lr||T.magFilter===Kn||T.minFilter===Ce||T.minFilter===ea||T.minFilter===lr||T.minFilter===Kn)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,gt[T.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,gt[T.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,gt[T.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,bt[T.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==lr&&T.minFilter!==Kn||T.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(N,T){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",S));let Z=T.source,j=p.get(Z);j===void 0&&(j={},p.set(Z,j));let ft=W(T);if(ft!==N.__cacheKey){j[ft]===void 0&&(j[ft]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,K=!0),j[ft].usedTimes++;let xt=j[N.__cacheKey];xt!==void 0&&(j[N.__cacheKey].usedTimes--,xt.usedTimes===0&&A(T)),N.__cacheKey=ft,N.__webglTexture=j[ft].texture}return K}function et(N,T,K){return Math.floor(Math.floor(N/K)/T)}function rt(N,T,K,Z){let ft=N.updateRanges;if(ft.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,K,Z,T.data);else{ft.sort((Ot,Tt)=>Ot.start-Tt.start);let xt=0;for(let Ot=1;Ot<ft.length;Ot++){let Tt=ft[xt],St=ft[Ot],Gt=Tt.start+Tt.count,Jt=et(St.start,T.width,4),ce=et(Tt.start,T.width,4);St.start<=Gt+1&&Jt===ce&&et(St.start+St.count-1,T.width,4)===Jt?Tt.count=Math.max(Tt.count,St.start+St.count-Tt.start):(++xt,ft[xt]=St)}ft.length=xt+1;let at=e.getParameter(r.UNPACK_ROW_LENGTH),ct=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,Tt=ft.length;Ot<Tt;Ot++){let St=ft[Ot],Gt=Math.floor(St.start/4),Jt=Math.ceil(St.count/4),ce=Gt%T.width,H=Math.floor(Gt/T.width),wt=Jt,ut=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(r.UNPACK_SKIP_ROWS,H),e.texSubImage2D(r.TEXTURE_2D,0,ce,H,wt,ut,K,Z,T.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,at),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function Et(N,T,K){let Z=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=r.TEXTURE_3D);let j=Xt(N,T),ft=T.source;e.bindTexture(Z,N.__webglTexture,r.TEXTURE0+K);let xt=n.get(ft);if(ft.version!==xt.__version||j===!0){if(e.activeTexture(r.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=ve.getPrimaries(ve.workingColorSpace),Ct=T.colorSpace===Ii?null:ve.getPrimaries(T.colorSpace),Nt=T.colorSpace===Ii||ut===Ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=d(T.image,!1,i.maxTextureSize);ct=Dt(T,ct);let Mt=s.convert(T.format,T.colorSpace),Ot=s.convert(T.type),Tt=b(T.internalFormat,Mt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);ee(Z,T);let St,Gt=T.mipmaps,Jt=T.isVideoTexture!==!0,ce=xt.__version===void 0||j===!0,H=ft.dataReady,wt=w(T,ct);if(T.isDepthTexture)Tt=_(T.format===zs,T.type),ce&&(Jt?e.texStorage2D(r.TEXTURE_2D,1,Tt,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,Tt,ct.width,ct.height,0,Mt,Ot,null));else if(T.isDataTexture)if(Gt.length>0){Jt&&ce&&e.texStorage2D(r.TEXTURE_2D,wt,Tt,Gt[0].width,Gt[0].height);for(let ut=0,Ct=Gt.length;ut<Ct;ut++)St=Gt[ut],Jt?H&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,Ot,St.data):e.texImage2D(r.TEXTURE_2D,ut,Tt,St.width,St.height,0,Mt,Ot,St.data);T.generateMipmaps=!1}else Jt?(ce&&e.texStorage2D(r.TEXTURE_2D,wt,Tt,ct.width,ct.height),H&&rt(T,ct,Mt,Ot)):e.texImage2D(r.TEXTURE_2D,0,Tt,ct.width,ct.height,0,Mt,Ot,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Jt&&ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,wt,Tt,Gt[0].width,Gt[0].height,ct.depth);for(let ut=0,Ct=Gt.length;ut<Ct;ut++)if(St=Gt[ut],T.format!==Mn)if(Mt!==null)if(Jt){if(H)if(T.layerUpdates.size>0){let Nt=cu(St.width,St.height,T.format,T.type);for(let mt of T.layerUpdates){let ie=St.data.subarray(mt*Nt/St.data.BYTES_PER_ELEMENT,(mt+1)*Nt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,mt,St.width,St.height,1,Mt,ie)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ct.depth,Mt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ut,Tt,St.width,St.height,ct.depth,0,St.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?H&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ct.depth,Mt,Ot,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ut,Tt,St.width,St.height,ct.depth,0,Mt,Ot,St.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Jt&&ce&&e.texStorage2D(r.TEXTURE_2D,wt,Tt,Gt[0].width,Gt[0].height);for(let ut=0,Ct=Gt.length;ut<Ct;ut++)St=Gt[ut],T.format!==Mn?Mt!==null?Jt?H&&e.compressedTexSubImage2D(r.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,ut,Tt,St.width,St.height,0,St.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?H&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,Ot,St.data):e.texImage2D(r.TEXTURE_2D,ut,Tt,St.width,St.height,0,Mt,Ot,St.data)}else if(T.isDataArrayTexture)if(Jt){if(ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,wt,Tt,ct.width,ct.height,ct.depth),H)if(T.layerUpdates.size>0){let ut=cu(ct.width,ct.height,T.format,T.type);for(let Ct of T.layerUpdates){let Nt=ct.data.subarray(Ct*ut/ct.data.BYTES_PER_ELEMENT,(Ct+1)*ut/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ct,ct.width,ct.height,1,Mt,Ot,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Ot,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Tt,ct.width,ct.height,ct.depth,0,Mt,Ot,ct.data);else if(T.isData3DTexture)Jt?(ce&&e.texStorage3D(r.TEXTURE_3D,wt,Tt,ct.width,ct.height,ct.depth),H&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Ot,ct.data)):e.texImage3D(r.TEXTURE_3D,0,Tt,ct.width,ct.height,ct.depth,0,Mt,Ot,ct.data);else if(T.isFramebufferTexture){if(ce)if(Jt)e.texStorage2D(r.TEXTURE_2D,wt,Tt,ct.width,ct.height);else{let ut=ct.width,Ct=ct.height;for(let Nt=0;Nt<wt;Nt++)e.texImage2D(r.TEXTURE_2D,Nt,Tt,ut,Ct,0,Mt,Ot,null),ut>>=1,Ct>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let ut=r.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),ct.parentNode!==ut){ut.appendChild(ct),f.add(T),ut.onpaint=Ct=>{let Nt=Ct.changedElements;for(let mt of f)Nt.includes(mt.image)&&(mt.needsUpdate=!0)},ut.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ct);else{let Nt=r.RGBA,mt=r.RGBA,ie=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Nt,mt,ie,ct)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Gt.length>0){if(Jt&&ce){let ut=le(Gt[0]);e.texStorage2D(r.TEXTURE_2D,wt,Tt,ut.width,ut.height)}for(let ut=0,Ct=Gt.length;ut<Ct;ut++)St=Gt[ut],Jt?H&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,Mt,Ot,St):e.texImage2D(r.TEXTURE_2D,ut,Tt,Mt,Ot,St);T.generateMipmaps=!1}else if(Jt){if(ce){let ut=le(ct);e.texStorage2D(r.TEXTURE_2D,wt,Tt,ut.width,ut.height)}H&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ot,ct)}else e.texImage2D(r.TEXTURE_2D,0,Tt,Mt,Ot,ct);m(T)&&v(Z),xt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function z(N,T,K){if(T.image.length!==6)return;let Z=Xt(N,T),j=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+K);let ft=n.get(j);if(j.version!==ft.__version||Z===!0){e.activeTexture(r.TEXTURE0+K);let xt=ve.getPrimaries(ve.workingColorSpace),at=T.colorSpace===Ii?null:ve.getPrimaries(T.colorSpace),ct=T.colorSpace===Ii||xt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let mt=0;mt<6;mt++)!Mt&&!Ot?Tt[mt]=d(T.image[mt],!0,i.maxCubemapSize):Tt[mt]=Ot?T.image[mt].image:T.image[mt],Tt[mt]=Dt(T,Tt[mt]);let St=Tt[0],Gt=s.convert(T.format,T.colorSpace),Jt=s.convert(T.type),ce=b(T.internalFormat,Gt,Jt,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,wt=ft.__version===void 0||Z===!0,ut=j.dataReady,Ct=w(T,St);ee(r.TEXTURE_CUBE_MAP,T);let Nt;if(Mt){H&&wt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,ce,St.width,St.height);for(let mt=0;mt<6;mt++){Nt=Tt[mt].mipmaps;for(let ie=0;ie<Nt.length;ie++){let qt=Nt[ie];T.format!==Mn?Gt!==null?H?ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie,0,0,qt.width,qt.height,Gt,qt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie,ce,qt.width,qt.height,0,qt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie,0,0,qt.width,qt.height,Gt,Jt,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie,ce,qt.width,qt.height,0,Gt,Jt,qt.data)}}}else{if(Nt=T.mipmaps,H&&wt){Nt.length>0&&Ct++;let mt=le(Tt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,ce,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Ot){H?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Tt[mt].width,Tt[mt].height,Gt,Jt,Tt[mt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ce,Tt[mt].width,Tt[mt].height,0,Gt,Jt,Tt[mt].data);for(let ie=0;ie<Nt.length;ie++){let Oe=Nt[ie].image[mt].image;H?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie+1,0,0,Oe.width,Oe.height,Gt,Jt,Oe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie+1,ce,Oe.width,Oe.height,0,Gt,Jt,Oe.data)}}else{H?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Gt,Jt,Tt[mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ce,Gt,Jt,Tt[mt]);for(let ie=0;ie<Nt.length;ie++){let qt=Nt[ie];H?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie+1,0,0,Gt,Jt,qt.image[mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ie+1,ce,Gt,Jt,qt.image[mt])}}}m(T)&&v(r.TEXTURE_CUBE_MAP),ft.__version=j.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function O(N,T,K,Z,j,ft){let xt=s.convert(K.format,K.colorSpace),at=s.convert(K.type),ct=b(K.internalFormat,xt,at,K.normalized,K.colorSpace),Mt=n.get(T),Ot=n.get(K);if(Ot.__renderTarget=T,!Mt.__hasExternalTextures){let Tt=Math.max(1,T.width>>ft),St=Math.max(1,T.height>>ft);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,ft,ct,Tt,St,T.depth,0,xt,at,null):e.texImage2D(j,ft,ct,Tt,St,0,xt,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,j,Ot.__webglTexture,0,kt(T)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,j,Ot.__webglTexture,ft),e.bindFramebuffer(r.FRAMEBUFFER,null)}function J(N,T,K){if(r.bindRenderbuffer(r.RENDERBUFFER,N),T.depthBuffer){let Z=T.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,ft=_(T.stencilBuffer,j),xt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(T),ft,T.width,T.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(T),ft,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ft,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,N)}else{let Z=T.textures;for(let j=0;j<Z.length;j++){let ft=Z[j],xt=s.convert(ft.format,ft.colorSpace),at=s.convert(ft.type),ct=b(ft.internalFormat,xt,at,ft.normalized,ft.colorSpace);se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(T),ct,T.width,T.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(T),ct,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ct,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(N,T,K){let Z=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);if(j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z){if(j.__webglInit===void 0&&(j.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),j.__webglTexture===void 0){j.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),ee(r.TEXTURE_CUBE_MAP,T.depthTexture);let Mt=s.convert(T.depthTexture.format),Ot=s.convert(T.depthTexture.type),Tt;T.depthTexture.format===Vi?Tt=r.DEPTH_COMPONENT24:T.depthTexture.format===zs&&(Tt=r.DEPTH24_STENCIL8);for(let St=0;St<6;St++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Tt,T.width,T.height,0,Mt,Ot,null)}}else it(T.depthTexture,0);let ft=j.__webglTexture,xt=kt(T),at=Z?r.TEXTURE_CUBE_MAP_POSITIVE_X+K:r.TEXTURE_2D,ct=T.depthTexture.format===zs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,at,ft,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,ct,at,ft,0);else if(T.depthTexture.format===zs)se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,at,ft,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,ct,at,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(N){let T=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let Z=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=Z}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let Z=0;Z<6;Z++)dt(T.__webglFramebuffer[Z],N,Z);else{let Z=N.texture.mipmaps;Z&&Z.length>0?dt(T.__webglFramebuffer[0],N,0):dt(T.__webglFramebuffer,N,0)}else if(K){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=r.createRenderbuffer(),J(T.__webglDepthbuffer[Z],N,!1);else{let j=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,ft)}}else{let Z=N.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),J(T.__webglDepthbuffer,N,!1);else{let j=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,ft)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(N,T,K){let Z=n.get(N);T!==void 0&&O(Z.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&F(N)}function jt(N){let T=N.texture,K=n.get(N),Z=n.get(T);N.addEventListener("dispose",M);let j=N.textures,ft=N.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=T.version,a.memory.textures++),ft){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ct=0;ct<T.mipmaps.length;ct++)K.__webglFramebuffer[at][ct]=r.createFramebuffer()}else K.__webglFramebuffer[at]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)K.__webglFramebuffer[at]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(xt)for(let at=0,ct=j.length;at<ct;at++){let Mt=n.get(j[at]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),a.memory.textures++)}if(N.samples>0&&se(N)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let ct=j[at];K.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let Mt=s.convert(ct.format,ct.colorSpace),Ot=s.convert(ct.type),Tt=b(ct.internalFormat,Mt,Ot,ct.normalized,ct.colorSpace,N.isXRRenderTarget===!0),St=kt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,St,Tt,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,K.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),J(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ft){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),ee(r.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)O(K.__webglFramebuffer[at][ct],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else O(K.__webglFramebuffer[at],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(T)&&v(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,ct=j.length;at<ct;at++){let Mt=j[at],Ot=n.get(Mt),Tt=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Ot.__webglTexture),ee(Tt,Mt),O(K.__webglFramebuffer,N,Mt,r.COLOR_ATTACHMENT0+at,Tt,0),m(Mt)&&v(Tt)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),ee(at,T),T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)O(K.__webglFramebuffer[ct],N,T,r.COLOR_ATTACHMENT0,at,ct);else O(K.__webglFramebuffer,N,T,r.COLOR_ATTACHMENT0,at,0);m(T)&&v(at),e.unbindTexture()}N.depthBuffer&&F(N)}function _t(N){let T=N.textures;for(let K=0,Z=T.length;K<Z;K++){let j=T[K];if(m(j)){let ft=y(N),xt=n.get(j).__webglTexture;e.bindTexture(ft,xt),v(ft),e.unbindTexture()}}}let ne=[],fe=[];function Qt(N){if(N.samples>0){if(se(N)===!1){let T=N.textures,K=N.width,Z=N.height,j=r.COLOR_BUFFER_BIT,ft=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=n.get(N),at=T.length>1;if(at)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let ct=N.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[Mt]);let Ot=n.get(T[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ot,0)}r.blitFramebuffer(0,0,K,Z,0,0,K,Z,j,r.NEAREST),c===!0&&(ne.length=0,fe.length=0,ne.push(r.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(ne.push(ft),fe.push(ft),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,fe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,xt.__webglColorRenderbuffer[Mt]);let Ot=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Ot,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let T=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function kt(N){return Math.min(i.maxSamples,N.samples)}function se(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function B(N){let T=a.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Dt(N,T){let K=N.colorSpace,Z=N.format,j=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==En&&K!==Ii&&(ve.getTransfer(K)===Ve?(Z!==Mn||j!==Bn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",K)),T}function le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=I,this.getTextureUnits=R,this.setTextureUnits=U,this.setTexture2D=it,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=tt,this.rebindTextures=lt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=O,this.useMultisampledRTT=se,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Qb(r,t){function e(n,i=Ii){let s,a=ve.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===zc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return r.BYTE;if(n===Yh)return r.SHORT;if(n===na)return r.UNSIGNED_SHORT;if(n===Uc)return r.INT;if(n===ui)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===An)return r.HALF_FLOAT;if(n===$h)return r.ALPHA;if(n===Qh)return r.RGB;if(n===Mn)return r.RGBA;if(n===Vi)return r.DEPTH_COMPONENT;if(n===zs)return r.DEPTH_STENCIL;if(n===ks)return r.RED;if(n===Oc)return r.RED_INTEGER;if(n===Os)return r.RG;if(n===Bc)return r.RG_INTEGER;if(n===Hc)return r.RGBA_INTEGER;if(n===ao||n===oo||n===co||n===lo)if(a===Ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Vc||n===Wc||n===qc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===jc||n===Kc||n===Yc||n===Jc||n===ho||n===Zc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xc||n===jc)return a===Ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return s.COMPRESSED_R11_EAC;if(n===Jc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return s.COMPRESSED_RG11_EAC;if(n===Zc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===Ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fl)return a===Ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===uo||n===xl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Wi{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new Mu,m={},v=e.getContextAttributes(),y=null,b=null,_=[],w=[],S=new ae,M=null,E=null,A=new bn;A.viewport=new _e;let C=new bn;C.viewport=new _e;let D=[A,C],I=new Dc,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let rt=_[et];return rt===void 0&&(rt=new Gr,_[et]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(et){let rt=_[et];return rt===void 0&&(rt=new Gr,_[et]=rt),rt.getGripSpace()},this.getHand=function(et){let rt=_[et];return rt===void 0&&(rt=new Gr,_[et]=rt),rt.getHandSpace()};function V(et){let rt=w.indexOf(et.inputSource);if(rt===-1)return;let Et=_[rt];Et!==void 0&&(Et.update(et.inputSource,et.frame,l||a),Et.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",it);for(let et=0;et<_.length;et++){let rt=w[et];rt!==null&&(w[et]=null,_[et].disconnect(rt))}R=null,U=null,d.reset();for(let et in m)delete m[et];if(t.setRenderTarget(y),p=null,h=null,f=null,i=null,b=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),E!==null){let et=E.camera;et.fov=E.fov,et.zoom=E.zoom,et.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",W),i.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,z=null,O=null;v.depth&&(O=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?zs:Vi,z=v.stencil?ia:ui);let J={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(J),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Nn(h.textureWidth,h.textureHeight,{format:Mn,type:Bn,depthTexture:new Xi(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function it(et){for(let rt=0;rt<et.removed.length;rt++){let Et=et.removed[rt],z=w.indexOf(Et);z>=0&&(w[z]=null,_[z].disconnect(Et))}for(let rt=0;rt<et.added.length;rt++){let Et=et.added[rt],z=w.indexOf(Et);if(z===-1){for(let J=0;J<_.length;J++)if(J>=w.length){w.push(Et),z=J;break}else if(w[J]===null){w[J]=Et,z=J;break}if(z===-1)break}let O=_[z];O&&O.connect(Et)}}let k=new G,Q=new G;function tt(et,rt,Et){k.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);let z=k.distanceTo(Q),O=rt.projectionMatrix.elements,J=Et.projectionMatrix.elements,dt=O[14]/(O[10]-1),F=O[14]/(O[10]+1),lt=(O[9]+1)/O[5],jt=(O[9]-1)/O[5],_t=(O[8]-1)/O[0],ne=(J[8]+1)/J[0],fe=dt*_t,Qt=dt*ne,kt=z/(-_t+ne),se=kt*-_t;if(rt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(se),et.translateZ(kt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),O[10]===-1)et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let B=dt+kt,Dt=F+kt,le=fe-se,N=Qt+(z-se),T=lt*F/Dt*B,K=jt*F/Dt*B;et.projectionMatrix.makePerspective(le,N,T,K,B,Dt),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function gt(et,rt){rt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(rt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let rt=et.near,Et=et.far;d.texture!==null&&(d.depthNear>0&&(rt=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),I.near=C.near=A.near=rt,I.far=C.far=A.far=Et,(R!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,U=I.far),I.layers.mask=et.layers.mask|6,A.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let z=et.parent,O=I.cameras;gt(I,z);for(let J=0;J<O.length;J++)gt(O[J],z);O.length===2?tt(I,A,C):I.projectionMatrix.copy(A.projectionMatrix),E===null&&et.isPerspectiveCamera&&(E={camera:et,fov:et.fov,zoom:et.zoom}),bt(et,I,z)};function bt(et,rt,Et){Et===null?et.matrix.copy(rt.matrixWorld):(et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(rt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=$s*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(et){c=et,h!==null&&(h.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(et){return m[et]};let re=null;function ee(et,rt){if(u=rt.getViewerPose(l||a),g=rt,u!==null){let Et=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let z=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,z=!0);for(let F=0;F<Et.length;F++){let lt=Et[F],jt=null;if(p!==null)jt=p.getViewport(lt);else{let ne=f.getViewSubImage(h,lt);jt=ne.viewport,F===0&&(t.setRenderTargetTextures(b,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(b))}let _t=D[F];_t===void 0&&(_t=new bn,_t.layers.enable(F),_t.viewport=new _e,D[F]=_t),_t.matrix.fromArray(lt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(lt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(jt.x,jt.y,jt.width,jt.height),F===0&&(I.matrix.copy(_t.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),z===!0&&I.cameras.push(_t)}let O=i.enabledFeatures;if(O&&O.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let F=f.getDepthInformation(Et[0]);F&&F.isValid&&F.texture&&d.init(F,i.renderState)}if(O&&O.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<Et.length;F++){let lt=Et[F].camera;if(lt){let jt=m[lt];jt||(jt=new Xa,m[lt]=jt);let _t=f.getCameraImage(lt);jt.sourceTexture=_t}}}}for(let Et=0;Et<_.length;Et++){let z=w[Et],O=_[Et];z!==null&&O!==void 0&&O.update(z,rt,l||a)}re&&re(et,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Xt=new fp;Xt.setAnimationLoop(ee),this.setAnimationLoop=function(et){re=et},this.dispose=function(){}}},n1=new $t,vp=new pe;vp.set(-1,0,0,0,1,0,0,0,1);function i1(r,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,ru(r)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(d,m):m.isMeshLambertMaterial?(s(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(d,m),f(d,m)):m.isMeshPhongMaterial?(s(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(d,m),h(d,m),m.isMeshPhysicalMaterial&&p(d,m,b)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,v,y):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Gn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Gn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,b=v.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(vp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=y*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function h(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s1(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let w=_.program;n.uniformBlockBinding(b,w)}function l(b,_){let w=i[b.id];w===void 0&&(d(b),w=u(b),i[b.id]=w,b.addEventListener("dispose",v));let S=_.program;n.updateUBOMapping(b,S);let M=t.render.frame;s[b.id]!==M&&(h(b),s[b.id]=M)}function u(b){let _=f();b.__bindingPointIndex=_;let w=r.createBuffer(),S=b.__size,M=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,S,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,w),w}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return he("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let _=i[b.id],w=b.uniforms,S=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let M=0,E=w.length;M<E;M++){let A=w[M];if(Array.isArray(A))for(let C=0,D=A.length;C<D;C++)p(A[C],M,C,S);else p(A,M,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(b,_,w,S){if(x(b,_,w,S)===!0){let M=b.__offset,E=b.value;if(Array.isArray(E)){let A=0;for(let C=0;C<E.length;C++){let D=E[C],I=m(D);g(D,b.__data,A),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,b.__data)}}function g(b,_,w){typeof b=="number"||typeof b=="boolean"?_[0]=b:b.isMatrix3?(_[0]=b.elements[0],_[1]=b.elements[1],_[2]=b.elements[2],_[3]=0,_[4]=b.elements[3],_[5]=b.elements[4],_[6]=b.elements[5],_[7]=0,_[8]=b.elements[6],_[9]=b.elements[7],_[10]=b.elements[8],_[11]=0):ArrayBuffer.isView(b)?_.set(new b.constructor(b.buffer,b.byteOffset,_.length)):b.toArray(_,w)}function x(b,_,w,S){let M=b.value,E=_+"_"+w;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:ArrayBuffer.isView(M)?S[E]=M.slice():S[E]=M.clone(),!0;{let A=S[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function d(b){let _=b.uniforms,w=0,S=16;for(let E=0,A=_.length;E<A;E++){let C=Array.isArray(_[E])?_[E]:[_[E]];for(let D=0,I=C.length;D<I;D++){let R=C[D],U=Array.isArray(R.value)?R.value:[R.value];for(let V=0,W=U.length;V<W;V++){let it=U[V],k=m(it),Q=w%S,tt=Q%k.boundary,gt=Q+tt;w+=tt,gt!==0&&S-gt<k.storage&&(w+=S-gt),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=w,w+=k.storage}}}let M=w%S;return M>0&&(w+=S-M),b.__size=w,b.__cache={},this}function m(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):te("WebGLRenderer: Unsupported uniform value type.",b),_}function v(b){let _=b.target;_.removeEventListener("dispose",v);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function y(){for(let b in i)r.deleteBuffer(i[b]);a=[],i={},s={}}return{bind:c,update:l,dispose:y}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function a1(){return $i===null&&($i=new zn(r1,16,16,Os,An),$i.name="DFG_LUT",$i.minFilter=Ce,$i.magFilter=Ce,$i.wrapS=Xn,$i.wrapT=Xn,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var El=class{constructor(t={}){let{canvas:e=zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,d=new Set([Hc,Bc,Oc]),m=new Set([Bn,ui,na,ia,zc,kc]),v=new Uint32Array(4),y=new Int32Array(4),b=new G,_=null,w=null,S=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,D=null,I=null,R=null,U=null;this._outputColorSpace=Ze;let V=0,W=0,it=null,k=-1,Q=null,tt=new _e,gt=new _e,bt=null,re=new Vt(0),ee=0,Xt=e.width,et=e.height,rt=1,Et=null,z=null,O=new _e(0,0,Xt,et),J=new _e(0,0,Xt,et),dt=!1,F=new Xr,lt=!1,jt=!1,_t=new $t,ne=new G,fe=new _e,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function se(){return it===null?rt:1}let B=n;function Dt(P,q){return e.getContext(P,q)}let le,N,T,K,Z,j,ft,xt,at,ct,Mt,Ot,Tt,St,Gt,Jt,ce,H,wt,ut,Ct,Nt,mt;try{let P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",In,!1),B===null){let q="webgl2";if(B=Dt(q,P),B===null)throw Dt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(P){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",In,!1),he("WebGLRenderer: "+P.message),P}function ie(){le=new dv(B),le.init(),Ct=new Qb(B,le),N=new iv(B,le,t,Ct),T=new Zb(B,le),N.reversedDepthBuffer&&h&&T.buffers.depth.setReversed(!0),I=B.createFramebuffer(),R=B.createFramebuffer(),U=B.createFramebuffer(),K=new gv(B),Z=new zb,j=new $b(B,le,T,Z,N,Ct,K),ft=new fv(A),xt=new v0(B),Nt=new ev(B,xt),at=new pv(B,xt,K,Nt),ct=new vv(B,at,xt,Nt,K),H=new xv(B,N,j),Gt=new sv(Z),Mt=new Ub(A,ft,le,N,Nt,Gt),Ot=new i1(A,Z),Tt=new Ob,St=new qb(le),ce=new tv(A,ft,T,ct,g,c),Jt=new Jb(A,ct,N),mt=new s1(B,K,N,T),wt=new nv(B,le,K),ut=new mv(B,le,K),K.programs=Mt.programs,A.capabilities=N,A.extensions=le,A.properties=Z,A.renderLists=Tt,A.shadowMap=Jt,A.state=T,A.info=K}x!==Bn&&(E=new yv(x,e.width,e.height,o,i,s));let qt=new wu(A,B);this.xr=qt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(P){P!==void 0&&(rt=P,this.setSize(Xt,et,!1))},this.getSize=function(P){return P.set(Xt,et)},this.setSize=function(P,q,st=!0){if(qt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=P,et=q,e.width=Math.floor(P*rt),e.height=Math.floor(q*rt),st===!0&&(e.style.width=P+"px",e.style.height=q+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(Xt*rt,et*rt).floor()},this.setDrawingBufferSize=function(P,q,st){Xt=P,et=q,rt=st,e.width=Math.floor(P*st),e.height=Math.floor(q*st),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(x===Bn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(tt)},this.getViewport=function(P){return P.copy(O)},this.setViewport=function(P,q,st,nt){P.isVector4?O.set(P.x,P.y,P.z,P.w):O.set(P,q,st,nt),T.viewport(tt.copy(O).multiplyScalar(rt).round())},this.getScissor=function(P){return P.copy(J)},this.setScissor=function(P,q,st,nt){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,q,st,nt),T.scissor(gt.copy(J).multiplyScalar(rt).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(P){T.setScissorTest(dt=P)},this.setOpaqueSort=function(P){Et=P},this.setTransparentSort=function(P){z=P},this.getClearColor=function(P){return P.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,st=!0){let nt=0;if(P){let $=!1;if(it!==null){let It=it.texture.format;$=d.has(It)}if($){let It=it.texture.type,Ht=m.has(It),Lt=ce.getClearColor(),Wt=ce.getClearAlpha(),Yt=Lt.r,de=Lt.g,xe=Lt.b;Ht?(v[0]=Yt,v[1]=de,v[2]=xe,v[3]=Wt,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=Yt,y[1]=de,y[2]=xe,y[3]=Wt,B.clearBufferiv(B.COLOR,0,y))}else nt|=B.COLOR_BUFFER_BIT}q&&(nt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(nt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&B.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",In,!1),ce.dispose(),Tt.dispose(),St.dispose(),Z.dispose(),ft.dispose(),ct.dispose(),Nt.dispose(),mt.dispose(),Mt.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Gs),qt.removeEventListener("sessionend",Do),rs.stop()};function Oe(P){P.preventDefault(),Na("WebGLRenderer: Context Lost."),C=!0}function Kt(){Na("WebGLRenderer: Context Restored."),C=!1;let P=K.autoReset,q=Jt.enabled,st=Jt.autoUpdate,nt=Jt.needsUpdate,$=Jt.type;ie(),K.autoReset=P,Jt.enabled=q,Jt.autoUpdate=st,Jt.needsUpdate=nt,Jt.type=$}function In(P){he("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ae(P){let q=P.target;q.removeEventListener("dispose",Ae),Hn(q)}function Hn(P){en(P),Z.remove(P)}function en(P){let q=Z.get(P).programs;q!==void 0&&(q.forEach(function(st){Mt.releaseProgram(st)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,st,nt,$,It){q===null&&(q=Qt);let Ht=$.isMesh&&$.matrixWorld.determinantAffine()<0,Lt=zi(P,q,st,nt,$);T.setMaterial(nt,Ht);let Wt=st.index,Yt=1;if(nt.wireframe===!0){if(Wt=at.getWireframeAttribute(st),Wt===void 0)return;Yt=2}let de=st.drawRange,xe=st.attributes.position,Ut=de.start*Yt,De=(de.start+de.count)*Yt;It!==null&&(Ut=Math.max(Ut,It.start*Yt),De=Math.min(De,(It.start+It.count)*Yt)),Wt!==null?(Ut=Math.max(Ut,0),De=Math.min(De,Wt.count)):xe!=null&&(Ut=Math.max(Ut,0),De=Math.min(De,xe.count));let $e=De-Ut;if($e<0||$e===1/0)return;Nt.setup($,nt,Lt,st,Wt);let Ke,We=wt;if(Wt!==null&&(Ke=xt.get(Wt),We=ut,We.setIndex(Ke)),$.isMesh)nt.wireframe===!0?(T.setLineWidth(nt.wireframeLinewidth*se()),We.setMode(B.LINES)):We.setMode(B.TRIANGLES);else if($.isLine){let Sn=nt.linewidth;Sn===void 0&&(Sn=1),T.setLineWidth(Sn*se()),$.isLineSegments?We.setMode(B.LINES):$.isLineLoop?We.setMode(B.LINE_LOOP):We.setMode(B.LINE_STRIP)}else $.isPoints?We.setMode(B.POINTS):$.isSprite&&We.setMode(B.TRIANGLES);if($.isBatchedMesh)if(le.get("WEBGL_multi_draw"))We.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Sn=$._multiDrawStarts,Bt=$._multiDrawCounts,dn=$._multiDrawCount,Re=Wt?xt.get(Wt).bytesPerElement:1,ii=Z.get(nt).currentProgram.getUniforms();for(let Vn=0;Vn<dn;Vn++)ii.setValue(B,"_gl_DrawID",Vn),We.render(Sn[Vn]/Re,Bt[Vn])}else if($.isInstancedMesh)We.renderInstances(Ut,$e,$.count);else if(st.isInstancedBufferGeometry){let Sn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Bt=Math.min(st.instanceCount,Sn);We.renderInstances(Ut,$e,Bt)}else We.render(Ut,$e)};function ws(P,q,st,nt){D!==null&&P.isNodeMaterial&&D.setObject(nt,P),lt===!0&&Gt.setState(P,st,!1),P.transparent===!0&&P.side===un&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,Ss(P,q,nt),P.side=Ji,P.needsUpdate=!0,Ss(P,q,nt),P.side=un):Ss(P,q,nt)}this.compile=function(P,q,st=null){st===null&&(st=P),D!==null&&D.renderStart(P,q,st),w=St.get(st),w.init(q),M.push(w),st.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),P!==st&&P.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),jt=this.localClippingEnabled,lt=Gt.init(this.clippingPlanes,jt),lt===!0&&Gt.setGlobalState(this.clippingPlanes,q),D!==null&&Jt.render(w.state.shadowsArray,st,q);let nt=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let It=$.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let Lt=It[Ht];ws(Lt,st,q,$),nt.add(Lt)}else ws(It,st,q,$),nt.add(It)}),w=M.pop(),D!==null&&D.renderEnd(),nt},this.compileAsync=function(P,q,st=null){let nt=this.compile(P,q,st);return new Promise($=>{function It(){if(nt.forEach(function(Ht){let Wt=Z.get(Ht).currentProgram;(Wt===void 0||Wt.isReady())&&nt.delete(Ht)}),nt.size===0){$(P);return}setTimeout(It,10)}le.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Zt=null;function Ln(P){Zt&&Zt(P)}function Gs(){rs.stop()}function Do(){rs.start()}let rs=new fp;rs.setAnimationLoop(Ln),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(P){Zt=P,qt.setAnimationLoop(P),P===null?rs.stop():rs.start()},qt.addEventListener("sessionstart",Gs),qt.addEventListener("sessionend",Do),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(P,q);let st=qt.enabled===!0&&qt.isPresenting===!0,nt=E!==null&&(it===null||st)&&E.begin(A,it);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(q),q=qt.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,q,it),w=St.get(P,M.length),w.init(q),w.state.textureUnits=j.getTextureUnits(),M.push(w),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F.setFromProjectionMatrix(_t,Ai,q.reversedDepth),jt=this.localClippingEnabled,lt=Gt.init(this.clippingPlanes,jt),_=Tt.get(P,S.length),_.init(),S.push(_),qt.enabled===!0&&qt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&nn(Ht,q,-1/0,A.sortObjects)}nn(P,q,0,A.sortObjects),_.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&_.sort(Et,z),kt=qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1,kt&&ce.addToRenderList(_,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),lt===!0&&Gt.beginShadows();let $=w.state.shadowsArray;if(Jt.render($,P,q),lt===!0&&Gt.endShadows(),(nt&&E.hasRenderPass())===!1){let Ht=_.opaque,Lt=_.transmissive;if(w.setupLights(),q.isArrayCamera){let Wt=q.cameras;if(Lt.length>0)for(let Yt=0,de=Wt.length;Yt<de;Yt++){let xe=Wt[Yt];ba(Ht,Lt,P,xe)}kt&&ce.render(P);for(let Yt=0,de=Wt.length;Yt<de;Yt++){let xe=Wt[Yt];xr(_,P,xe,xe.viewport)}}else Lt.length>0&&ba(Ht,Lt,P,q),kt&&ce.render(P),xr(_,P,q)}it!==null&&W===0&&(j.updateMultisampleRenderTarget(it),j.updateRenderTargetMipmap(it)),nt&&E.end(A),P.isScene===!0&&P.onAfterRender(A,P,q),Nt.resetDefaultState(),k=-1,Q=null,M.pop(),M.length>0?(w=M[M.length-1],j.setTextureUnits(w.state.textureUnits),lt===!0&&Gt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?_=S[S.length-1]:_=null,D!==null&&D.renderEnd()};function nn(P,q,st,nt){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLightProbeGrid)w.pushLightProbeGrid(P);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(F)){nt&&fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_t);let Ht=ct.update(P),Lt=P.material;Lt.visible&&_.push(P,Ht,Lt,st,fe.z,null,q)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(F))){let Ht=ct.update(P),Lt=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),fe.copy(P.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),fe.copy(Ht.boundingSphere.center)),fe.applyMatrix4(P.matrixWorld).applyMatrix4(_t)),Array.isArray(Lt)){let Wt=Ht.groups;for(let Yt=0,de=Wt.length;Yt<de;Yt++){let xe=Wt[Yt],Ut=Lt[xe.materialIndex];Ut&&Ut.visible&&_.push(P,Ht,Ut,st,fe.z,xe,q)}}else Lt.visible&&_.push(P,Ht,Lt,st,fe.z,null,q)}}let It=P.children;for(let Ht=0,Lt=It.length;Ht<Lt;Ht++)nn(It[Ht],q,st,nt)}function xr(P,q,st,nt){let{opaque:$,transmissive:It,transparent:Ht}=P;w.setupLightsView(st),lt===!0&&Gt.setGlobalState(A.clippingPlanes,st),nt&&T.viewport(tt.copy(nt)),$.length>0&&Vs($,q,st),It.length>0&&Vs(It,q,st),Ht.length>0&&Vs(Ht,q,st),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function ba(P,q,st,nt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[nt.id]===void 0){let Ut=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[nt.id]=new Nn(1,1,{generateMipmaps:!0,type:Ut?An:Bn,minFilter:Kn,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let It=w.state.transmissionRenderTarget[nt.id],Ht=nt.viewport||tt;It.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),Wt=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(re),ee=A.getClearAlpha(),ee<1&&A.setClearColor(16777215,.5),A.clear(),kt&&ce.render(st);let de=A.toneMapping;A.toneMapping=hi;let xe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),w.setupLightsView(nt),lt===!0&&Gt.setGlobalState(A.clippingPlanes,nt),Vs(P,st,nt),j.updateMultisampleRenderTarget(It),j.updateRenderTargetMipmap(It),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let De=0,$e=q.length;De<$e;De++){let Ke=q[De],{object:We,geometry:Sn,material:Bt,group:dn}=Ke;if(Bt.side===un&&We.layers.test(nt.layers)){let Re=Bt.side;Bt.side=Gn,Bt.needsUpdate=!0,ya(We,st,nt,Sn,Bt,dn),Bt.side=Re,Bt.needsUpdate=!0,Ut=!0}}Ut===!0&&(j.updateMultisampleRenderTarget(It),j.updateRenderTargetMipmap(It))}A.setRenderTarget(Lt,Wt,Yt),A.setClearColor(re,ee),xe!==void 0&&(nt.viewport=xe),A.toneMapping=de}function Vs(P,q,st){let nt=q.isScene===!0?q.overrideMaterial:null;for(let $=0,It=P.length;$<It;$++){let Ht=P[$],{object:Lt,geometry:Wt,group:Yt}=Ht,de=Ht.material;de.allowOverride===!0&&nt!==null&&(de=nt),Lt.layers.test(st.layers)&&ya(Lt,q,st,Wt,de,Yt)}}function ya(P,q,st,nt,$,It){D!==null&&$.isNodeMaterial&&D.setObject(P,$),P.onBeforeRender(A,q,st,nt,$,It),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(A,q,st,nt,P,It),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=Gn,$.needsUpdate=!0,A.renderBufferDirect(st,q,nt,$,P,It),$.side=Ji,$.needsUpdate=!0,A.renderBufferDirect(st,q,nt,$,P,It),$.side=un):A.renderBufferDirect(st,q,nt,$,P,It),P.onAfterRender(A,q,st,nt,$,It)}function Ss(P,q,st){q.isScene!==!0&&(q=Qt);let nt=Z.get(P),$=w.state.lights,It=w.state.shadowsArray,Ht=$.state.version,Lt=Mt.getParameters(P,$.state,It,q,st,w.state.lightProbeGridArray),Wt=Mt.getProgramCacheKey(Lt),Yt=nt.programs;nt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,nt.fog=q.fog;let de=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;nt.envMap=ft.get(P.envMap||nt.environment,de),nt.envMapRotation=nt.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Yt===void 0&&(P.addEventListener("dispose",Ae),Yt=new Map,nt.programs=Yt);let xe=Yt.get(Wt);if(xe!==void 0){if(nt.currentProgram===xe&&nt.lightsStateVersion===Ht)return vi(P,Lt),xe}else Lt.uniforms=Mt.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,st,Lt),P.onBeforeCompile(Lt,A),xe=Mt.acquireProgram(Lt,Wt),Yt.set(Wt,xe),nt.uniforms=Lt.uniforms;let Ut=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=Gt.uniform),vi(P,Lt),nt.needsLights=_a(P),nt.lightsStateVersion=Ht,nt.needsLights&&(Ut.ambientLightColor.value=$.state.ambient,Ut.lightProbe.value=$.state.probe,Ut.sunLights.value=$.state.sun,Ut.sunLightShadows.value=$.state.sunShadow,Ut.directionalLights.value=$.state.directional,Ut.directionalLightShadows.value=$.state.directionalShadow,Ut.spotLights.value=$.state.spot,Ut.spotLightShadows.value=$.state.spotShadow,Ut.rectAreaLights.value=$.state.rectArea,Ut.ltc_1.value=$.state.rectAreaLTC1,Ut.ltc_2.value=$.state.rectAreaLTC2,Ut.pointLights.value=$.state.point,Ut.pointLightShadows.value=$.state.pointShadow,Ut.hemisphereLights.value=$.state.hemi,Ut.sunShadowMatrix.value=$.state.sunShadowMatrix,Ut.sunShadowCascade.value=$.state.sunShadowCascade,Ut.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ut.spotLightMatrix.value=$.state.spotLightMatrix,Ut.spotLightMap.value=$.state.spotLightMap,Ut.pointShadowMatrix.value=$.state.pointShadowMatrix),nt.lightProbeGrid=w.state.lightProbeGridArray.length>0,nt.currentProgram=xe,nt.uniformsList=null,xe}function vr(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function vi(P,q){let st=Z.get(P);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function bi(P,q){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;b.setFromMatrixPosition(q.matrixWorld);for(let st=0,nt=P.length;st<nt;st++){let $=P[st];if($.texture!==null&&$.boundingBox.containsPoint(b))return $}return null}function zi(P,q,st,nt,$){q.isScene!==!0&&(q=Qt),j.resetTextureUnits();let It=q.fog,Ht=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?q.environment:null,Lt=it===null?A.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ve.workingColorSpace,Wt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Yt=ft.get(nt.envMap||Ht,Wt),de=nt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,xe=!!st.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ut=!!st.morphAttributes.position,De=!!st.morphAttributes.normal,$e=!!st.morphAttributes.color,Ke=hi;nt.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ke=A.toneMapping);let We=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Sn=We!==void 0?We.length:0,Bt=Z.get(nt),dn=w.state.lights;if(lt===!0&&(jt===!0||P!==Q)){let Xe=P===Q&&nt.id===k;Gt.setState(nt,P,Xe)}let Re=!1;nt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==dn.state.version||Bt.outputColorSpace!==Lt||$.isBatchedMesh&&Bt.batching===!1||!$.isBatchedMesh&&Bt.batching===!0||$.isBatchedMesh&&Bt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Bt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Bt.instancing===!1||!$.isInstancedMesh&&Bt.instancing===!0||$.isSkinnedMesh&&Bt.skinning===!1||!$.isSkinnedMesh&&Bt.skinning===!0||$.isInstancedMesh&&Bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Bt.instancingMorph===!1&&$.morphTexture!==null||Bt.envMap!==Yt||nt.fog===!0&&Bt.fog!==It||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Gt.numPlanes||Bt.numIntersection!==Gt.numIntersection)||Bt.vertexAlphas!==de||Bt.vertexTangents!==xe||Bt.morphTargets!==Ut||Bt.morphNormals!==De||Bt.morphColors!==$e||Bt.toneMapping!==Ke||Bt.morphTargetsCount!==Sn||!!Bt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Re=!0):(Re=!0,Bt.__version=nt.version);let ii=Bt.currentProgram;Re===!0&&(ii=Ss(nt,q,$),D&&nt.isNodeMaterial&&D.onUpdateProgram(nt,ii,Bt));let Vn=!1,pi=!1,ki=!1,Fe=ii.getUniforms(),Be=Bt.uniforms;if(T.useProgram(ii.program)&&(Vn=!0,pi=!0,ki=!0),nt.id!==k&&(k=nt.id,pi=!0),Bt.needsLights){let Xe=bi(w.state.lightProbeGridArray,$);Bt.lightProbeGrid!==Xe&&(Bt.lightProbeGrid=Xe,pi=!0)}if(Vn||Q!==P){T.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Fe.setValue(B,"projectionMatrix",P.projectionMatrix),Fe.setValue(B,"viewMatrix",P.matrixWorldInverse);let Oi=Fe.map.cameraPosition;Oi!==void 0&&Oi.setValue(B,ne.setFromMatrixPosition(P.matrixWorld)),N.logarithmicDepthBuffer&&Fe.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Fe.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),Q!==P&&(Q=P,pi=!0,ki=!0)}if(Bt.needsLights&&(dn.state.sunShadowMap.length>0&&Fe.setValue(B,"sunShadowMap",dn.state.sunShadowMap,j),dn.state.directionalShadowMap.length>0&&Fe.setValue(B,"directionalShadowMap",dn.state.directionalShadowMap,j),dn.state.spotShadowMap.length>0&&Fe.setValue(B,"spotShadowMap",dn.state.spotShadowMap,j),dn.state.pointShadowMap.length>0&&Fe.setValue(B,"pointShadowMap",dn.state.pointShadowMap,j)),$.isSkinnedMesh){Fe.setOptional(B,$,"bindMatrix"),Fe.setOptional(B,$,"bindMatrixInverse");let Xe=$.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Fe.setValue(B,"boneTexture",Xe.boneTexture,j))}$.isBatchedMesh&&(Fe.setOptional(B,$,"batchingTexture"),Fe.setValue(B,"batchingTexture",$._matricesTexture,j),Fe.setOptional(B,$,"batchingIdTexture"),Fe.setValue(B,"batchingIdTexture",$._indirectTexture,j),Fe.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Fe.setValue(B,"batchingColorTexture",$._colorsTexture,j));let yi=st.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&H.update($,st,ii),(pi||Bt.receiveShadow!==$.receiveShadow)&&(Bt.receiveShadow=$.receiveShadow,Fe.setValue(B,"receiveShadow",$.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&q.environment!==null&&(Be.envMapIntensity.value=q.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=a1()),pi){if(Fe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&Fo(Be,ki),It&&nt.fog===!0&&Ot.refreshFogUniforms(Be,It),Ot.refreshMaterialUniforms(Be,nt,rt,et,w.state.transmissionRenderTarget[P.id]),Bt.needsLights&&Bt.lightProbeGrid){let Xe=Bt.lightProbeGrid;Be.probesSH.value=Xe.texture,Be.probesMin.value.copy(Xe.boundingBox.min),Be.probesMax.value.copy(Xe.boundingBox.max),Be.probesResolution.value.copy(Xe.resolution)}oa.upload(B,vr(Bt),Be,j)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(oa.upload(B,vr(Bt),Be,j),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Fe.setValue(B,"center",$.center),Fe.setValue(B,"modelViewMatrix",$.modelViewMatrix),Fe.setValue(B,"normalMatrix",$.normalMatrix),Fe.setValue(B,"modelMatrix",$.matrixWorld),nt.uniformsGroups!==void 0){let Xe=nt.uniformsGroups;for(let Oi=0,Bi=Xe.length;Oi<Bi;Oi++){let _i=Xe[Oi];mt.update(_i,ii),mt.bind(_i,ii)}}return ii}function Fo(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function _a(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(P,q,st){let nt=Z.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Z.get(P.texture).__webglTexture=q,Z.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:st,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let st=Z.get(P);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,st=0){it=P,V=q,W=st;let nt=null,$=!1,It=!1;if(P){let Lt=Z.get(P);if(Lt.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(B.FRAMEBUFFER,Lt.__webglFramebuffer),tt.copy(P.viewport),gt.copy(P.scissor),bt=P.scissorTest,T.viewport(tt),T.scissor(gt),T.setScissorTest(bt),k=-1;return}else if(Lt.__webglFramebuffer===void 0)j.setupRenderTarget(P);else if(Lt.__hasExternalTextures)j.rebindTextures(P,Z.get(P.texture).__webglTexture,Z.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let de=P.depthTexture;if(Lt.__boundDepthTexture!==de){if(de!==null&&Z.has(de)&&(P.width!==de.image.width||P.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(P)}}let Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(It=!0);let Yt=Z.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[q])?nt=Yt[q][st]:nt=Yt[q],$=!0):P.samples>0&&j.useMultisampledRTT(P)===!1?nt=Z.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?nt=Yt[st]:nt=Yt,tt.copy(P.viewport),gt.copy(P.scissor),bt=P.scissorTest}else tt.copy(O).multiplyScalar(rt).floor(),gt.copy(J).multiplyScalar(rt).floor(),bt=dt;if(st!==0&&(nt=I),T.bindFramebuffer(B.FRAMEBUFFER,nt)&&T.drawBuffers(P,nt),T.viewport(tt),T.scissor(gt),T.setScissorTest(bt),$){let Lt=Z.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,st)}else if(It){let Lt=q;for(let Wt=0;Wt<P.textures.length;Wt++){let Yt=Z.get(P.textures[Wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,st,Lt)}}else if(P!==null&&st!==0){let Lt=Z.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,st)}k=-1};function Ws(P){let q=Z.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=N.textureFormatReadable(P.format),q.__typeReadable=N.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,st,nt,$,It,Ht,Lt=0){if(!(P&&P.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){T.bindFramebuffer(B.FRAMEBUFFER,Wt);try{let Yt=P.textures[Lt],de=Yt.format,xe=Yt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt);let Ut=Ws(Yt);if(Ut.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-nt&&st>=0&&st<=P.height-$&&B.readPixels(q,st,nt,$,Ct.convert(de),Ct.convert(xe),It)}finally{let Yt=it!==null?Z.get(it).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(P,q,st,nt,$,It,Ht,Lt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt)if(q>=0&&q<=P.width-nt&&st>=0&&st<=P.height-$){T.bindFramebuffer(B.FRAMEBUFFER,Wt);let Yt=P.textures[Lt],de=Yt.format,xe=Yt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt);let Ut=Ws(Yt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.bufferData(B.PIXEL_PACK_BUFFER,It.byteLength,B.STREAM_READ),B.readPixels(q,st,nt,$,Ct.convert(de),Ct.convert(xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let $e=it!==null?Z.get(it).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,$e);let Ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Od(B,Ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,It),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(De),B.deleteSync(Ke),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,st=0){let nt=Math.pow(2,-st),$=Math.floor(P.image.width*nt),It=Math.floor(P.image.height*nt),Ht=q!==null?q.x:0,Lt=q!==null?q.y:0;j.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Ht,Lt,$,It),T.unbindTexture()},this.copyTextureToTexture=function(P,q,st=null,nt=null,$=0,It=0){let Ht,Lt,Wt,Yt,de,xe,Ut,De,$e,Ke=P.isCompressedTexture?P.mipmaps[It]:P.image;if(st!==null)Ht=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Wt=st.isBox3?st.max.z-st.min.z:1,Yt=st.min.x,de=st.min.y,xe=st.isBox3?st.min.z:0;else{let Be=Math.pow(2,-$);Ht=Math.floor(Ke.width*Be),Lt=Math.floor(Ke.height*Be),P.isDataArrayTexture?Wt=Ke.depth:P.isData3DTexture?Wt=Math.floor(Ke.depth*Be):Wt=1,Yt=0,de=0,xe=0}nt!==null?(Ut=nt.x,De=nt.y,$e=nt.z):(Ut=0,De=0,$e=0);let We=Ct.convert(q.format),Sn=Ct.convert(q.type),Bt;q.isData3DTexture?(j.setTexture3D(q,0),Bt=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(j.setTexture2DArray(q,0),Bt=B.TEXTURE_2D_ARRAY):(j.setTexture2D(q,0),Bt=B.TEXTURE_2D),T.activeTexture(B.TEXTURE0),T.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),T.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),T.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let dn=T.getParameter(B.UNPACK_ROW_LENGTH),Re=T.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=T.getParameter(B.UNPACK_SKIP_PIXELS),Vn=T.getParameter(B.UNPACK_SKIP_ROWS),pi=T.getParameter(B.UNPACK_SKIP_IMAGES);T.pixelStorei(B.UNPACK_ROW_LENGTH,Ke.width),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ke.height),T.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),T.pixelStorei(B.UNPACK_SKIP_ROWS,de),T.pixelStorei(B.UNPACK_SKIP_IMAGES,xe);let ki=P.isDataArrayTexture||P.isData3DTexture,Fe=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let Be=Z.get(P),yi=Z.get(q),Xe=Z.get(Be.__renderTarget),Oi=Z.get(yi.__renderTarget);T.bindFramebuffer(B.READ_FRAMEBUFFER,Xe.__webglFramebuffer),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Bi=0;Bi<Wt;Bi++)ki&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(P).__webglTexture,$,xe+Bi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.get(q).__webglTexture,It,$e+Bi)),B.blitFramebuffer(Yt,de,Ht,Lt,Ut,De,Ht,Lt,B.DEPTH_BUFFER_BIT,B.NEAREST);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Z.has(P)){let Be=Z.get(P),yi=Z.get(q);T.bindFramebuffer(B.READ_FRAMEBUFFER,R),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Xe=0;Xe<Wt;Xe++)ki?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,$,xe+Xe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,$),Fe?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yi.__webglTexture,It,$e+Xe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yi.__webglTexture,It),$!==0?B.blitFramebuffer(Yt,de,Ht,Lt,Ut,De,Ht,Lt,B.COLOR_BUFFER_BIT,B.NEAREST):Fe?B.copyTexSubImage3D(Bt,It,Ut,De,$e+Xe,Yt,de,Ht,Lt):B.copyTexSubImage2D(Bt,It,Ut,De,Yt,de,Ht,Lt);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fe?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Bt,It,Ut,De,$e,Ht,Lt,Wt,We,Sn,Ke.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,It,Ut,De,$e,Ht,Lt,Wt,We,Ke.data):B.texSubImage3D(Bt,It,Ut,De,$e,Ht,Lt,Wt,We,Sn,Ke):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,It,Ut,De,Ht,Lt,We,Sn,Ke.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,It,Ut,De,Ke.width,Ke.height,We,Ke.data):B.texSubImage2D(B.TEXTURE_2D,It,Ut,De,Ht,Lt,We,Sn,Ke);T.pixelStorei(B.UNPACK_ROW_LENGTH,dn),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re),T.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),T.pixelStorei(B.UNPACK_SKIP_ROWS,Vn),T.pixelStorei(B.UNPACK_SKIP_IMAGES,pi),It===0&&q.generateMipmaps&&B.generateMipmap(Bt),T.unbindTexture()},this.initRenderTarget=function(P){Z.get(P).__webglFramebuffer===void 0&&j.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?j.setTextureCube(P,0):P.isData3DTexture?j.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?j.setTexture2DArray(P,0):j.setTexture2D(P,0),T.unbindTexture()},this.resetState=function(){V=0,W=0,it=null,T.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function Su(r,t){if(t===tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===sa||t===fo){let e=r.getIndex();if(e===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===sa)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function bp(r){let t=new Map,e=new Map,n=r.clone();return yp(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function yp(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)yp(r.children[n],t.children[n],e)}var Rl=class extends Pi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Iu(e)}),this.register(function(e){return new Lu(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new Vu(e)}),this.register(function(e){return new Fu(e)}),this.register(function(e){return new Nu(e)}),this.register(function(e){return new Uu(e)}),this.register(function(e){return new zu(e)}),this.register(function(e){return new Pu(e)}),this.register(function(e){return new ku(e)}),this.register(function(e){return new Du(e)}),this.register(function(e){return new Bu(e)}),this.register(function(e){return new Ou(e)}),this.register(function(e){return new Ru(e)}),this.register(function(e){return new Cl(e,Me.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cl(e,Me.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wu(e)})}load(t,e,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=bs.extractUrlBase(t);a=bs.resolveURL(l,this.path)}else a=bs.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,a,function(u){e(u),s.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,a={},o={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Ep){try{a[Me.KHR_BINARY_GLTF]=new qu(t)}catch(f){i&&i(f);return}s=JSON.parse(a[Me.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $u(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(f){case Me.KHR_MATERIALS_UNLIT:a[f]=new Cu;break;case Me.KHR_DRACO_MESH_COMPRESSION:a[f]=new Xu(s,this.dracoLoader);break;case Me.KHR_TEXTURE_TRANSFORM:a[f]=new ju;break;case Me.KHR_MESH_QUANTIZATION:a[f]=new Ku;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function o1(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function mn(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ru=class{constructor(t){this.parser=t,this.name=Me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,u=new Vt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],En);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new io(u),l.distance=f;break;case"spot":l=new no(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},Cu=class{constructor(){this.name=Me.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(t,e,n){let i=[];t.color=new Vt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],En),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ze))}return Promise.all(i)}},Pu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Iu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ae(s,s)}return Promise.all(i)}},Lu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_DISPERSION}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Du=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Fu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_SHEEN}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Vt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],En)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ze)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Nu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Uu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_VOLUME}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Vt().setRGB(s[0],s[1],s[2],En),Promise.all(i)}},zu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_IOR}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ku=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_SPECULAR}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Vt().setRGB(s[0],s[1],s[2],En),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ze)),Promise.all(i)}},Ou=class{constructor(t){this.parser=t,this.name=Me.EXT_MATERIALS_BUMP}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Bu=class{constructor(t){this.parser=t,this.name=Me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return mn(this.parser,t,this.name)!==null?On:null}extendMaterialParams(t,e){let n=mn(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Hu=class{constructor(t){this.parser=t,this.name=Me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}},Gu=class{constructor(t){this.parser=t,this.name=Me.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Vu=class{constructor(t){this.parser=t,this.name=Me.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Cl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,h,i.mode,i.filter),p})})}else return null}},Wu=class{constructor(t){this.name=Me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==gi.TRIANGLES&&l.mode!==gi.TRIANGLE_STRIP&&l.mode!==gi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,p=[];for(let g of f){let x=new $t,d=new G,m=new ze,v=new G(1,1,1),y=new ti(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&d.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(d,m,v));let b=null;for(let _ in c)if(_==="_COLOR_0"){let w=c[_];y.instanceColor=new hn(w.array,w.itemSize,w.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(b===null){let S=y.geometry;b=new ue,b.name=S.name;for(let M in S.attributes)b.setAttribute(M,S.attributes[M]);for(let M in S.morphAttributes)b.morphAttributes[M]=S.morphAttributes[M];S.index!==null&&b.setIndex(S.index),b.morphTargetsRelative=S.morphTargetsRelative;for(let M of S.groups)b.addGroup(M.start,M.count,M.materialIndex);S.boundingBox!==null&&(b.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(b.boundingSphere=S.boundingSphere.clone()),b.drawRange.start=S.drawRange.start,b.drawRange.count=S.drawRange.count,b.userData=Object.assign({},S.userData),y.geometry=b}let w=c[_];b.setAttribute(_,new hn(w.array,w.itemSize,w.normalized))}Te.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Ep="glTF",vo=12,_p={JSON:1313821514,BIN:5130562},qu=class{constructor(t){this.name=Me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,s=new DataView(t,vo),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===_p.JSON){let l=new Uint8Array(t,vo+a,o);this.content=n.decode(l)}else if(c===_p.BIN){let l=vo+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=Ju[u]||u.toLowerCase();o[f]=a[u]}for(let u in t.attributes){let f=Ju[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[t.attributes[u]],p=la[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],d=c[g];d!==void 0&&(x.normalized=d)}f(p)},o,l,En,h)})})}},ju=class{constructor(){this.name=Me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Ku=class{constructor(){this.name=Me.KHR_MESH_QUANTIZATION}},Pl=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-e,f=(n-e)/u,h=f*f,p=h*f,g=t*l,x=g-l,d=-2*p+3*h,m=p-h,v=1-d,y=m-h+f;for(let b=0;b!==o;b++){let _=a[x+b+o],w=a[x+b+c]*u,S=a[g+b+o],M=a[g+b]*u;s[b]=v*_+y*w+d*S+m*M}return s}},c1=new ze,Yu=class extends Pl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return c1.fromArray(s).normalize().toArray(s),s}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mp={9728:ln,9729:Ce,9984:Nc,9985:ea,9986:lr,9987:Kn},wp={33071:Xn,33648:zr,10497:li},Eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l1={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Js},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ge({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ji})),r.DefaultMaterial}function fr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ts(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function u1(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,u=t.length;l<u;l++){let f=t[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){let f=t[l];if(n){let h=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):r.attributes.position;a.push(h)}if(i){let h=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):r.attributes.normal;o.push(h)}if(s){let h=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function f1(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d1(r){let t,e=r.extensions&&r.extensions[Me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Au(e.attributes):t=r.indices+":"+Au(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Au(r.targets[n]);return t}function Au(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Zu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var m1=new $t,$u=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new o1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new ir(this.options.manager):this.textureLoader=new so(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return fr(s,o,i),ts(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Me.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(bs.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=Eu[i.type],o=la[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Pt(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Eu[i.type],l=la[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,d;if(p&&p!==f){let m=Math.floor(h/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=e.cache.get(v);y||(x=new l(o,m*p,i.count*p/u),y=new Vr(x,p/u),e.cache.add(v,y)),d=new Wr(y,c,h%p/u,g)}else o===null?x=new l(i.count*c):x=new l(o,h,i.count*c),d=new Pt(x,c,g);if(i.sparse!==void 0){let m=Eu.SCALAR,v=la[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,_=new v(a[1],y,i.sparse.count*m),w=new l(a[2],b,i.sparse.count*c);o!==null&&(d=new Pt(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let S=0,M=_.length;S<M;S++){let E=_[S];if(d.setX(E,w[S*c]),c>=2&&d.setY(E,w[S*c+1]),c>=3&&d.setZ(E,w[S*c+2]),c>=4&&d.setW(E,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=g}return d})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){let i=this,s=this.json,a=s.textures[t],o=s.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return u.magFilter=Mp[h.magFilter]||Ce,u.minFilter=Mp[h.minFilter]||Kn,u.wrapS=wp[h.wrapS]||li,u.wrapT=wp[h.wrapT]||li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==Ce,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=i.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;e.isImageBitmapLoader===!0&&(g=function(x){let d=new Tn(x);d.needsUpdate=!0,h(d)}),e.load(bs.resolveURL(f,s.path),g,void 0,p)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),ts(f,a),f.userData.mimeType=a.mimeType||p1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Me.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Me.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Me.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new jr,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new qi,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ge}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],a,o={},c=s.extensions||{},l=[];if(c[Me.KHR_MATERIALS_UNLIT]){let f=i[Me.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,e))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Vt(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],En),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",f.baseColorTexture,Ze)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=un);let u=s.alphaMode||Tu.OPAQUE;if(u===Tu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Tu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Qn&&(l.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ae(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Qn&&(l.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Qn){let f=s.emissiveFactor;o.emissive=new Vt().setRGB(f[0],f[1],f[2],En)}return s.emissiveTexture!==void 0&&a!==Qn&&l.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,Ze)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),ts(f,s),e.associations.set(f,{materials:t}),s.extensions&&fr(i,f,s),f})}createUniqueName(t){let e=Ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Sp(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],u=d1(l),f=i[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[Me.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Sp(new ue,l,e),l.mode===gi.TRIANGLE_STRIP?h=h.then(p=>Su(p,fo)):l.mode===gi.TRIANGLE_FAN&&(h=h.then(p=>Su(p,sa))),i[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?h1(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],d=a[p],m,v=l[p];if(d.mode===gi.TRIANGLES||d.mode===gi.TRIANGLE_STRIP||d.mode===gi.TRIANGLE_FAN||d.mode===void 0){let y=s.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&b?new Ha(x,v):new oe(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(d.mode===gi.LINES)m=new ps(x,v);else if(d.mode===gi.LINE_STRIP)m=new er(x,v);else if(d.mode===gi.LINE_LOOP)m=new Va(x,v);else if(d.mode===gi.POINTS)m=new Wa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(m.geometry.morphAttributes).length>0&&f1(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),ts(m,s),d.extensions&&fr(i,m,d),e.assignFinalMaterial(m),f.push(m)}for(let p=0,g=f.length;p<g;p++)e.associations.set(f[p],{meshes:t,primitives:p});if(f.length===1)return s.extensions&&fr(i,f[0],s),f[0];let h=new Ee;s.extensions&&fr(i,h,s),e.associations.set(h,{meshes:t});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new bn(su.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ts(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new $t;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ga(o,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let p=i.channels[f],g=i.samplers[p.sampler],x=p.target,d=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",d)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],g=f[2],x=f[3],d=f[4],m=[];for(let y=0,b=h.length;y<b;y++){let _=h[y],w=p[y],S=g[y],M=x[y],E=d[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let A=n._createAnimationTracks(_,w,S,M,E);if(A)for(let C=0;C<A.length;C++)m.push(A[C])}let v=new Qa(s,void 0,m);return ts(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,m1)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,g=f[0];u.pivot=new G().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new qr:l.length>1?u=new Ee:l.length===1?u=l[0]:u=new Te,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=a),ts(u,s),s.extensions&&fr(n,u,s),s.matrix!==void 0){let f=new $t;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ee;n.name&&(s.name=i.createUniqueName(n.name)),ts(s,n),n.extensions&&fr(e,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?s.add(bp(h)):s.add(h)}let l=u=>{let f=new Map;for(let[h,p]of i.associations)(h instanceof si||h instanceof Tn)&&f.set(h,p);return u.traverse(h=>{let p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let a=[],o=t.name?t.name:t.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Bs[s.path]===Bs.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let u;switch(Bs[s.path]){case Bs.weights:u=gs;break;case Bs.rotation:u=xs;break;case Bs.translation:case Bs.scale:u=Fs;break;default:n.itemSize===1?u=gs:u=Fs;break}let f=i.interpolation!==void 0?l1[i.interpolation]:Zs,h=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){let x=new u(c[p]+"."+Bs[s.path],e.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Zu(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof xs?Yu:Pl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function g1(r,t,e){let n=t.attributes,i=new Un;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let u=Zu(la[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let o=new G,c=new G;for(let l=0,u=s.length;l<u;l++){let f=s[l];if(f.POSITION!==void 0){let h=e.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let x=Zu(la[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Qe;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Sp(r,t,e){let n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Ju[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){let a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return ve.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ve.workingColorSpace}" not supported.`),ts(r,t),g1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?u1(r,t.targets,e):r})}var Il=class extends to{constructor(t){super(t),this.type=An}parse(t){let a=function(M,E){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},f=function(M,E,A){E=E||1024;let D=M.pos,I=-1,R=0,U="",V=String.fromCharCode.apply(null,new Uint16Array(M.subarray(D,D+128)));for(;0>(I=V.indexOf(`
`))&&R<E&&D<M.byteLength;)U+=V,R+=V.length,D+=128,V=String.fromCharCode.apply(null,new Uint16Array(M.subarray(D,D+128)));return-1<I?(A!==!1&&(M.pos+=R+I+1),U+V.slice(0,I)):!1},h=function(M){let E=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,V;for((M.pos>=M.byteLength||!(U=f(M)))&&a(1,"no header found"),(V=U.match(E))||a(3,"bad initial token"),R.valid|=1,R.programtype=V[1],R.string+=U+`
`;U=f(M),U!==!1;){if(R.string+=U+`
`,U.charAt(0)==="#"){R.comments+=U+`
`;continue}if((V=U.match(A))&&(R.gamma=parseFloat(V[1])),(V=U.match(C))&&(R.exposure=parseFloat(V[1])),(V=U.match(D))&&(R.valid|=2,R.format=V[1]),(V=U.match(I))&&(R.valid|=4,R.height=parseInt(V[1],10),R.width=parseInt(V[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||a(3,"missing format specifier"),R.valid&4||a(3,"missing image size specifier"),R},p=function(M,E,A){let C=E;if(C<8||C>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);C!==(M[2]<<8|M[3])&&a(3,"wrong scanline width");let D=new Uint8Array(4*E*A);D.length||a(4,"unable to allocate buffer space");let I=0,R=0,U=4*C,V=new Uint8Array(4),W=new Uint8Array(U),it=A;for(;it>0&&R<M.byteLength;){R+4>M.byteLength&&a(1),V[0]=M[R++],V[1]=M[R++],V[2]=M[R++],V[3]=M[R++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=C)&&a(3,"bad rgbe scanline format");let k=0,Q;for(;k<U&&R<M.byteLength;){Q=M[R++];let gt=Q>128;if(gt&&(Q-=128),(Q===0||k+Q>U)&&a(3,"bad scanline data"),gt){let bt=M[R++];for(let re=0;re<Q;re++)W[k++]=bt}else W.set(M.subarray(R,R+Q),k),k+=Q,R+=Q}let tt=C;for(let gt=0;gt<tt;gt++){let bt=0;D[I]=W[gt+bt],bt+=C,D[I+1]=W[gt+bt],bt+=C,D[I+2]=W[gt+bt],bt+=C,D[I+3]=W[gt+bt],I+=4}it--}return D},g=function(M,E,A,C){let D=M[E+3],I=Math.pow(2,D-128)/255;A[C+0]=M[E+0]*I,A[C+1]=M[E+1]*I,A[C+2]=M[E+2]*I,A[C+3]=1},x=function(M,E,A,C){let D=M[E+3],I=Math.pow(2,D-128)/255;A[C+0]=Ci.toHalfFloat(Math.min(M[E+0]*I,65504)),A[C+1]=Ci.toHalfFloat(Math.min(M[E+1]*I,65504)),A[C+2]=Ci.toHalfFloat(Math.min(M[E+2]*I,65504)),A[C+3]=Ci.toHalfFloat(1)},d=new Uint8Array(t);d.pos=0;let m=h(d),v=m.width,y=m.height,b=p(d.subarray(d.pos),v,y),_,w,S;switch(this.type){case _n:S=b.length/4;let M=new Float32Array(S*4);for(let A=0;A<S;A++)g(b,A*4,M,A*4);_=M,w=_n;break;case An:S=b.length/4;let E=new Uint16Array(S*4);for(let A=0;A<S;A++)x(b,A*4,E,A*4);_=E,w=An;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:y,data:_,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:En,minFilter:Ce,magFilter:Ce,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Tp=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?o(t):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var b=m.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var _=0,y=0;y<m.length;++y)v[_++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,_)}function c(m,v,y,b,_,w,S){var M=m.exports.sbrk,E=b+3&-4,A=M(E*_),C=M(w.length),D=new Uint8Array(m.exports.memory.buffer);D.set(w,C);var I=v(A,b,_,C,w.length);if(I==0&&S&&S(A,E,_),y.set(D.subarray(A,A+b*_)),M(A-M(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+d.name+";"+c.toString()+d.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),_=f.length;_<m;++_)f[_]=p(b);for(var _=m;_<f.length;++_)f[_].object.postMessage({});f.length=m,URL.revokeObjectURL(b)}function x(m,v,y,b,_){for(var w=f[0],S=1;S<f.length;++S)f[S].pending<w.pending&&(w=f[S]);return new Promise(function(M,E){var A=new Uint8Array(y),C=++h;w.pending+=m,w.requests[C]={resolve:M,reject:E},w.object.postMessage({id:C,count:m,size:v,source:A,mode:b,filter:_},[A.buffer])})}function d(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var b=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,y,b,_){c(s,s.exports.meshopt_decodeVertexBuffer,m,v,y,b,s.exports[l[_]])},decodeIndexBuffer:function(m,v,y,b){c(s,s.exports.meshopt_decodeIndexBuffer,m,v,y,b)},decodeIndexSequence:function(m,v,y,b){c(s,s.exports.meshopt_decodeIndexSequence,m,v,y,b)},decodeGltfBuffer:function(m,v,y,b,_,w){c(s,s.exports[u[_]],m,v,y,b,s.exports[l[w]])},decodeGltfBufferAsync:function(m,v,y,b,_){return f.length>0?x(m,v,y,u[b],l[_]):a.then(function(){var w=new Uint8Array(m*v);return c(s,s.exports[u[b]],w,m,v,y,s.exports[l[_]]),w})}}})();var bo=(()=>{let r=40*Math.PI/180,t=.72;return[Math.cos(r)*Math.sin(t),Math.sin(r),Math.cos(r)*Math.cos(t)]})();function Ap(r){let t=new Uint8Array(512),e=r,n=()=>(e=e*16807%2147483647)/2147483647,i=[...Array(256).keys()];for(let o=255;o>0;o--){let c=n()*(o+1)|0;[i[o],i[c]]=[i[c],i[o]]}for(let o=0;o<512;o++)t[o]=i[o&255];let s=(o,c,l)=>{let u=o&1?c:-c,f=o&2?l:-l;return o&4?u+f*.5:f+u*.5},a=o=>o*o*o*(o*(o*6-15)+10);return(o,c)=>{let l=Math.floor(o),u=Math.floor(c),f=o-l,h=c-u,p=a(f),g=a(h),x=l&255,d=u&255,m=t[x]+d,v=t[x+1]+d;return(s(t[m],f,h)*(1-p)+s(t[v],f-1,h)*p)*(1-g)+(s(t[m+1],f,h-1)*(1-p)+s(t[v+1],f-1,h-1)*p)*g}}var Rp=(r,t,e)=>(e=Math.min(1,Math.max(0,(e-r)/(t-r))),e*e*(3-2*e));var tn={time:{value:0},car:{value:new _e(0,0,0,0)},carDir:{value:new ae(0,1)},hTex:{value:null},mask:{value:null},sun:{value:new G(...bo)}},Pp={near:new Vt(.46,.6,.86),sun:new Vt(1.15,.98,.76)};function tf(r=30,t=42e-5){me.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`,me.fog_vertex=`#ifdef USE_FOG
vFogV = mvPosition.xyz;
#endif`;let e=i=>`vec3(${i.r.toFixed(3)}, ${i.g.toFixed(3)}, ${i.b.toFixed(3)})`,n=`vec3(${bo.map(i=>i.toFixed(4)).join(",")})`;me.fog_pars_fragment=`#ifdef USE_FOG
    varying vec3 vFogV; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; uniform float fogDensity;
    vec3 airTint(vec3 d) { float g = max(dot(d, ${n}), 0.0); return mix(${e(Pp.near)}, ${e(Pp.sun)}, pow(g, 6.0) * 0.55 + pow(g, 48.0) * 0.4) * (0.80 + 0.25 * clamp(d.y * 3.0, 0.0, 1.0)); }
    vec3 applyAir(vec3 c) { float D = length(vFogV); vec3 r = (vec4(vFogV, 0.0) * viewMatrix).xyz, d = r / D; float k = 0.0075 * r.y;
      float od = ${t.toFixed(6)} * exp(-0.0075 * (cameraPosition.y - ${r.toFixed(1)})) * D * (abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0) + 0.00009 * D;
      vec3 t = exp(-od * vec3(0.72, 0.95, 1.35)); return c * t + airTint(d) * (1.0 - t); }
  #endif`,me.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb = applyAir(gl_FragColor.rgb);
#endif`}async function Ip(r){let t=async a=>{let o=await createImageBitmap(await(await fetch(r(a))).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),c=document.createElement("canvas");c.width=o.width,c.height=o.height;let l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(o,0,0),l.getImageData(0,0,o.width,o.height).data},[e,n,i]=await Promise.all([t("height.webp"),t("mask.webp"),fetch(r("world.json")).then(a=>a.json())]),s=new Float32Array(1024*1024);for(let a=0;a<1024*1024;a++)s[a]=-40+(e[a*4]*256+e[a*4+1])/65535*460;return{...i,H:s,mask:new Uint8Array(n.buffer)}}var Ll=class{constructor(t){Object.assign(this,t),this.len=this.S*this.ds;let e=this.S;this.T=new Float32Array(e*2);for(let n=0;n<e;n++){let i=(n+1)%e,s=(n+e-1)%e,a=this.X[i]-this.X[s],o=this.Z[i]-this.Z[s],c=Math.hypot(a,o);this.T[n*2]=a/c,this.T[n*2+1]=o/c}this.G=24,this.grid=new Map;for(let n=0;n<e;n++){let i=this.key(this.X[n],this.Z[n]);(this.grid.get(i)||this.grid.set(i,[]).get(i)).push(n)}}key(t,e){return(Math.floor(t/this.G)+500)*1e3+Math.floor(e/this.G)+500}terrain(t,e){let n=Math.max(0,Math.min(1024-1.001,t/2.5+1024/2)),i=Math.max(0,Math.min(1024-1.001,e/2.5+1024/2)),s=n|0,a=i|0,o=n-s,c=i-a,l=this.H,u=a*1024+s;return o+c<=1?l[u]+(l[u+1]-l[u])*o+(l[u+1024]-l[u])*c:l[u+1024+1]+(l[u+1024]-l[u+1024+1])*(1-o)+(l[u+1]-l[u+1024+1])*(1-c)}road(t,e,n={}){let i=1e9,s=-1,a=(Math.floor(t/this.G)+500)*1e3+Math.floor(e/this.G)+500;for(let x=-1;x<=1;x++)for(let d=-1;d<=1;d++){let m=this.grid.get(a+x*1e3+d);if(m)for(let v of m){let y=(this.X[v]-t)**2+(this.Z[v]-e)**2;y<i&&(i=y,s=v)}}if(s<0)return null;let o=this.T[s*2],c=this.T[s*2+1],l=t-this.X[s],u=e-this.Z[s],f=l*o+u*c,h=this.S,p=(s+(f<0?h-1:1))%h,g=Math.min(1,Math.abs(f)/this.ds);return n.i=s,n.s=(s*this.ds+f+this.len)%this.len,n.d=-l*c+u*o,n.ux=o,n.uz=c,n.bank=this.B[s]*(1-g)+this.B[p]*g,n.y=this.Y[s]*(1-g)+this.Y[p]*g+n.bank*Math.max(-4.6-1.5,Math.min(4.6+1.5,n.d)),n}at(t,e=0){let n=(t%this.len+this.len)%this.len/this.ds,i=Math.floor(n)%this.S,s=(i+1)%this.S,a=n-Math.floor(n),o=u=>u[i]*(1-a)+u[s]*a,c=this.T[i*2]*(1-a)+this.T[s*2]*a,l=this.T[i*2+1]*(1-a)+this.T[s*2+1]*a;return{x:o(this.X)-l*e,z:o(this.Z)+c*e,y:o(this.Y)+o(this.B)*e,ux:c,uz:l,k:this.K[i]}}height(t,e,n){let i=this.road(t,e,this._r||(this._r={})),s=i?Math.abs(i.d):99;if(n&&(n.kind=s<4.6?0:s<4.6+1.5?1:2,n.d=i?i.d:99,n.r=i),s<=4.6+.8)return i.y;let a=this.terrain(t,e);if(s>=4.6+2.6)return a;let o=Rp(4.6+.8,4.6+2.6,s);return i.y*(1-o)+a*o}normal(t,e,n){let s=this.height(t,e);return n.set(s-this.height(t+.35,e),.35,s-this.height(t,e+.35)),n.normalize()}},Lp="float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }",Dp=`
  float fbm3(vec2 p) { return vn(p) * 0.55 + vn(p * 2.13 + 4.7) * 0.29 + vn(p * 4.41 - 2.2) * 0.16; }
  vec3 meadow(vec2 p) { float a = fbm3(p * 0.011), b = fbm3(p * 0.047 + 9.0), c = vn(p * 0.31); vec3 g = mix(vec3(0.080, 0.165, 0.030), vec3(0.160, 0.215, 0.048), smoothstep(0.32, 0.68, a)); g = mix(g, vec3(0.275, 0.255, 0.092), smoothstep(0.58, 0.82, b) * 0.55); return g * (0.84 + 0.32 * c); }`,ns=Lp+`
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y); }`+Dp,Fp={value:null};function Np(){let e=(s,a)=>{let o=Math.sin((s%64+64)%64*12.9898+(a%64+64)%64*78.233)*43758.5453;return o-Math.floor(o)},n=new Uint8Array(65536);for(let s=0;s<256;s++)for(let a=0;a<256;a++){let o=(a+.5)/4,c=(s+.5)/4,l=Math.floor(o),u=Math.floor(c),f=o-l,h=c-u;f=f*f*(3-2*f),h=h*h*(3-2*h),n[s*256+a]=255*((e(l,u)*(1-f)+e(l+1,u)*f)*(1-h)+(e(l,u+1)*(1-f)+e(l+1,u+1)*f)*h)}let i=Fp.value=new zn(n,256,256,ks);i.wrapS=i.wrapT=li,i.magFilter=Ce,i.minFilter=Kn,i.generateMipmaps=!0,i.needsUpdate=!0,ns=Lp+`
  uniform sampler2D tNz; float vn(vec2 p) { return texture2D(tNz, p / 64.0).r; }`+Dp}var v1=`uniform highp sampler2D hTex; float hgt(vec2 p) { vec2 u = p / ${2.5.toFixed(4)} + ${(1024/2).toFixed(1)}; ivec2 i = ivec2(floor(u)); vec2 f = u - vec2(i); float a = texelFetch(hTex, i, 0).r, b = texelFetch(hTex, i + ivec2(1, 0), 0).r, c = texelFetch(hTex, i + ivec2(0, 1), 0).r, d = texelFetch(hTex, i + ivec2(1, 1), 0).r;
  return f.x + f.y <= 1.0 ? a + (b - a) * f.x + (c - a) * f.y : d + (c - d) * (1.0 - f.x) + (b - d) * (1.0 - f.y); }`,b1="uniform highp sampler2D fTex; uniform vec4 fO; vec4 fwin(vec2 p) { vec2 u = clamp((p - fO.xy) / fO.z, vec2(0.0), vec2(fO.w - 1.01)); return texelFetch(fTex, ivec2(u + 0.5), 0); } float hgt(vec2 p) { vec2 u = clamp((p - fO.xy) / fO.z, vec2(0.0), vec2(fO.w - 1.01)); ivec2 i = ivec2(floor(u)); vec2 f = u - vec2(i); return mix(mix(texelFetch(fTex, i, 0).r, texelFetch(fTex, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(fTex, i + ivec2(0, 1), 0).r, texelFetch(fTex, i + ivec2(1, 1), 0).r, f.x), f.y); }",Dl=`(p / ${2560 .toFixed(1)} + 0.5 + ${(.5/1024).toFixed(7)})`,ha=`uniform sampler2D uMask; float bakedSun(vec2 p, float dist) { vec3 m = texture2D(uMask, ${Dl}).rgb; return m.r * mix(1.0, m.g, smoothstep(40.0, 62.0, dist)); }`;function vt(r,t,e,n){if(!r.includes(t))throw new Error("shader chunk missing: "+t);return r.replace(t,n==="r"?e:n==="b"?e+`
`+t:t+`
`+e)}function rn(r,t,e){let n=r.onBeforeCompile,i=r.customProgramCacheKey?.bind(r),s=Object.prototype.hasOwnProperty.call(r,"onBeforeCompile");return r.onBeforeCompile=(a,o)=>{a.uniforms.tNz=Fp,s&&n(a,o),e(a)},r.customProgramCacheKey=()=>(s?i():"")+"|"+t,r}var Nl=(r,t)=>vt(r,"#include <lights_fragment_end>",`{ float bk = bakedSun(${t}, length(vViewPosition)); reflectedLight.directDiffuse *= bk; reflectedLight.directSpecular *= bk; }`);function Up(r,t){let e=new Ee,n=16,i=64,s=i+1,a=r.H,o=[1,2,4,8].map(u=>{let f=[];for(let g=0;g<i;g+=u)for(let x=0;x<i;x+=u){let d=g*s+x,m=d+u,v=d+u*s,y=v+u;f.push(d,v,m,m,v,y)}let h=[];for(let g=0;g<i;g+=u)h.push([g,g+u,0],[g+u+i*s,g+i*s,1],[(g+u)*s,g*s,2],[g*s+i,(g+u)*s+i,3]);let p=(g,x)=>s*s+x*s+(x<2?g%s:Math.floor(g/s));for(let[g,x,d]of h)f.push(g,x,p(g,d),x,p(x,d),p(g,d));return new Pt(new Uint16Array(f),1)}),c=(u,f)=>a[Math.max(0,Math.min(1023,f))*1024+Math.max(0,Math.min(1023,u))],l=y1(t);for(let u=0;u<n;u++)for(let f=0;f<n;f++){let h=s*s+4*s,p=new Float32Array(h*3),g=new Int8Array(h*4),x=(f-n/2)*i*2.5,d=(u-n/2)*i*2.5,m=1e9,v=-1e9,y=(S,M,E,A)=>{let C=f*i+M,D=u*i+E,I=c(C,D);p[S*3]=M*2.5,p[S*3+1]=I-A,p[S*3+2]=E*2.5;let R=c(C-1,D)-c(C+1,D),U=c(C,D-1)-c(C,D+1),V=Math.hypot(R,2*2.5,U);g[S*4]=R/V*127,g[S*4+1]=2*2.5/V*127,g[S*4+2]=U/V*127,m=Math.min(m,I-A),v=Math.max(v,I)};for(let S=0;S<s;S++)for(let M=0;M<s;M++)y(S*s+M,M,S,0);for(let S=0;S<s;S++)y(s*s+S,S,0,9),y(s*s+s+S,S,i,9),y(s*s+2*s+S,0,S,9),y(s*s+3*s+S,i,S,9);let b=new ue;b.setAttribute("position",new Pt(p,3)),b.setAttribute("normal",new Pt(g,4,!0)),b.setIndex(o[2]);let _=i*2.5/2;b.boundingSphere=new Qe(new G(_,(m+v)/2,_),Math.hypot(_,_,(v-m)/2));let w=new oe(b,l);w.position.set(x,0,d),w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),w.userData.c=[x+_,d+_],e.add(w)}return e.userData.lod=(u,f)=>{for(let h of e.children){let[p,g]=h.userData.c,x=Math.max(Math.abs(p-u.x),Math.abs(g-u.z)),d=x<150*f?0:x<330*f?1:x<800*f?2:3;h.userData.l!==d&&(h.userData.l=d,h.geometry.setIndex(o[d]))}},e}function y1(r){let t=new ge({roughness:1,metalness:0});return rn(t,"terrain",e=>{Object.assign(e.uniforms,{uMask:tn.mask,tG:{value:r.grass_d},tGn:{value:r.grass_n},tR:{value:r.rock_d},tRn:{value:r.rock_n},tV:{value:r.grav_d}}),e.vertexShader=vt(vt(e.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN;"),"#include <begin_vertex>","vW = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal;");let n=vt(e.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; uniform sampler2D tG, tGn, tR, tRn, tV; ${ns} ${ha} float tRough; vec3 tNor;`);n=vt(n,"#include <map_fragment>",`
      vec3 wn = normalize(vN); float D = length(vViewPosition), sl = 1.0 - wn.y; vec2 p = vW.xz; float rd = texture2D(uMask, ${Dl}).b * 63.75;
      float brk = fbm3(p * 0.09) - 0.5;
      float rockK = smoothstep(0.20, 0.34, sl + brk * 0.16 + smoothstep(190.0, 300.0, vW.y) * 0.16);
      float far = smoothstep(14.0, 70.0, D);
      // meadow: the scan gives the detail, the big slow patches give the colour, two sizes hide the tiling
      vec3 ga = texture2D(tG, p * 0.42).rgb, gb = texture2D(tG, p * 0.083 + 0.37).rgb; float gl = mix(dot(ga, vec3(0.33)), dot(gb, vec3(0.33)), 0.35 + 0.4 * far) / 0.115;
      vec3 col = meadow(p) * mix(gl, 1.0, 0.35 + 0.35 * far); col = mix(col, ga * vec3(0.95, 0.92, 0.75), 0.22 * (1.0 - far));
      float forest = 1.0 - texture2D(uMask, ${Dl}).g; col *= 1.0 - 0.22 * forest;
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
      tNor = normalize(wn + vec3(nn.x, 0.0, -nn.y) * mix(0.9, 1.1, rockK));`),n=vt(n,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),n=vt(n,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);"),e.fragmentShader=Nl(n,"vW.xz")})}function zp(r,t){let e=new Ee,n=[-4.6-2.3,-4.6-1.5,-4.6-.02,-4.6*.5,0,4.6*.5,4.6+.02,4.6+1.5,4.6+2.3],i=n.length,s=50,a=M1(t);for(let o=0;o<r.S;o+=s){let c=Math.min(s,r.S-o),l=[],u=[],f=[],h=[];for(let x=0;x<=c;x++){let d=(o+x)%r.S,m=r.T[d*2],v=r.T[d*2+1],y=(o+x)*r.ds,b=(d+1)%r.S,_=(r.Y[b]-r.Y[(d+r.S-1)%r.S])/(2*r.ds);for(let w=0;w<i;w++){let S=n[w],M=w===0||w===i-1,E=r.X[d]-v*S,A=r.Z[d]+m*S,C=r.Y[d]+r.B[d]*S;M?C=Math.min(r.terrain(E,A)-.25,C-.2):(w===1||w===i-2)&&(C-=.05),l.push(E,C,A);let D=r.B[d],I=-_*m+D*v,R=-_*v-D*m,U=Math.hypot(I,1,R);u.push(I/U,1/U,R/U),f.push(S,y)}if(x<c)for(let w=0;w<i-1;w++){let S=x*i+w;h.push(S,S+i,S+1,S+1,S+i,S+i+1)}}let p=new ue;p.setAttribute("position",new we(l,3)),p.setAttribute("normal",new we(u,3)),p.setAttribute("uv",new we(f,2)),p.setIndex(_1(l,h));let g=new oe(p,a);g.receiveShadow=!0,e.add(g)}return e}function _1(r,t){let e=o=>[r[t[o]*3],r[t[o]*3+2]],[n,i,s]=[e(18),e(19),e(20)];if((i[1]-n[1])*(s[0]-n[0])-(i[0]-n[0])*(s[1]-n[1])<0)for(let o=0;o<t.length;o+=3)[t[o+1],t[o+2]]=[t[o+2],t[o+1]];return t}function M1(r){let t=new ge({roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return rn(t,"road",e=>{Object.assign(e.uniforms,{uMask:tn.mask,tA:{value:r.asph_d},tAn:{value:r.asph_n},tV:{value:r.grav_d},tVn:{value:r.grav_n}}),e.vertexShader=vt(vt(e.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN; varying vec2 vR;"),"#include <begin_vertex>","vW = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal; vR = uv;");let n=vt(e.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; varying vec2 vR; uniform sampler2D tA, tAn, tV, tVn; ${ns} ${ha} float tRough; vec3 tNor;
      float band(float x, float c, float w, float aa) { return 1.0 - smoothstep(w - aa, w + aa, abs(x - c)); }`);n=vt(n,"#include <map_fragment>",`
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
      vec2 nn = mix(n1.rg, gn.rg, edge) * 2.0 - 1.0; nn *= 1.0 - 0.7 * smoothstep(12.0, 60.0, D); tNor = normalize(normalize(vN) + vec3(nn.x, 0.0, -nn.y) * mix(0.55, 1.0, edge));`),n=vt(n,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),n=vt(n,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);"),e.fragmentShader=Nl(n,"vW.xz")})}function ef(r,t,e,n=null){let i=e?4:5,s=e?1:2,a=[],o=[],c=[],l=9,u=()=>(l=l*16807%2147483647)/2147483647;for(let m=0;m<i;m++){let v=m/i*6.283+u(),y=Math.cos(v),b=Math.sin(v),_=.62+u()*.38,w=.017+u()*.011,S=.22+u()*.3,M=.04+u()*.26,E=a.length/3;for(let A=0;A<=s;A++){let C=A/s,D=C*C,I=M+S*D,R=w*(1-D*.9);for(let U of A===s?[0]:[-1,1])a.push(y*I-b*R*U,_*(C-.16*D),b*I+y*R*U),o.push(C,m/i)}for(let A=0;A<s;A++){let C=E+A*2;A===s-1?c.push(C,C+1,C+2):c.push(C,C+1,C+2,C+1,C+3,C+2)}}let f=new Yi;f.setAttribute("position",new we(a,3)),f.setAttribute("normal",new we(a.map((m,v)=>v%3===1?1:0),3)),f.setAttribute("uv",new we(o,2)),f.setIndex(c);let h=new Float32Array(r*4),p=Math.ceil(Math.sqrt(r));for(let m=0;m<r;m++)h[m*4]=(m%p+u())/p,h[m*4+1]=(Math.floor(m/p)+u())/p,h[m*4+2]=u(),h[m*4+3]=u();f.setAttribute("off",new hn(h,4)),f.instanceCount=r;let g=new ge({roughness:.78,metalness:0,side:un}),x={value:new ae};rn(g,"grass",m=>{Object.assign(m.uniforms,{hTex:tn.hTex,uMask:tn.mask,uT:tn.time,uCar:tn.car,uCarD:tn.carDir,uC:x});let v=vt(m.vertexShader,"#include <common>",`attribute vec4 off; uniform sampler2D uMask; uniform float uT; uniform vec4 uCar; uniform vec2 uCarD, uC, uO; varying vec3 vCol; varying float vT; varying vec2 vP; varying float vGl; ${n?b1:v1} ${ns}`);n&&Object.assign(m.uniforms,{fTex:n.tex,fO:n.o,uO:n.org}),v=vt(v,"#include <begin_vertex>",`
      vec2 p = (off.xy + floor(uC / ${t.toFixed(1)} - off.xy + 0.5)) * ${t.toFixed(1)}; vP = p; ${n?`vec4 fw = fwin(p); float rd = fw.g + ${4.6.toFixed(1)}`:`vec3 mk = textureLod(uMask, ${Dl}, 0.0).rgb; float rd = mk.b * 63.75`}, D = distance(p, cameraPosition.xz); vec2 pc = p${n?" + uO":""};
      float dry = fbm3(pc * 0.047 + 9.0), tall = fbm3(pc * 0.021 + 3.0), h0 = hgt(p); float sl = abs(hgt(p + vec2(1.5, 0.0)) - h0) + abs(hgt(p + vec2(0.0, 1.5)) - h0);
      float k = smoothstep(${(4.6+1.1).toFixed(2)}, ${(4.6+2.5).toFixed(2)}, rd + off.w * 1.6 - 0.8) * (1.0 - smoothstep(0.9, 1.3, sl)) * (1.0 - smoothstep(${(t*.36).toFixed(1)}, ${(t*.49).toFixed(1)}, D));
      k *= step(off.w * 0.9, 0.62 + tall);${n?" k *= step(off.z, 1.15 - fw.a) * step(0.01, fw.g);":""}
      float H = k * mix(0.30, 0.70, smoothstep(0.3, 0.75, tall)) * (0.65 + 0.7 * off.z) * mix(0.62, 1.0, smoothstep(${(4.6+2).toFixed(1)}, ${(4.6+9).toFixed(1)}, rd))${n?" * mix(0.30, 1.0, fw.b)":""};
      float a = off.z * 40.0, ca = cos(a), sa = sin(a), wd = (0.75 + 0.7 * off.w) * (1.0 + D * 0.035); vec3 q = position; q.xz *= wd * min(1.0, k * 3.0); q.xz = mat2(ca, -sa, sa, ca) * q.xz; q.y *= H; q.xz *= 0.8 + 0.5 * H;
      vec2 wdir = vec2(0.86, 0.51); float gust = sin(dot(p, wdir) * 0.13 - uT * 1.25 + vn(p * 0.05) * 3.0) * 0.5 + 0.5; gust *= gust; float t2 = uv.x * uv.x; vGl = gust;
      q.xz += (wdir * (0.06 + 0.34 * gust) + vec2(sin(uT * 3.2 + p.x * 1.7), cos(uT * 2.9 + p.y * 1.3)) * 0.05) * t2 * H;
      vec2 cr = p - uCar.xy; float cd = length(cr), pu = 1.0 - smoothstep(0.9, 4.2, cd); q.xz += (cr / max(cd, 0.2) * (0.35 + 0.012 * uCar.z) + uCarD * 0.016 * uCar.z) * pu * t2 * H * 1.6; q.y *= 1.0 - 0.75 * (1.0 - smoothstep(0.7, 1.7, cd)) * uCar.w;
      vec3 transformed = vec3(p.x, h0 - 0.02, p.y) + q; vT = uv.x; vec3 g = meadow(pc) * mix(vec3(0.92, 1.05, 0.85), vec3(1.25, 1.10, 0.95), off.w); g = mix(g, vec3(0.42, 0.34, 0.14), smoothstep(0.6, 0.85, dry) * 0.5 * off.z); float fl = step(0.972, off.z) * step(0.45, vn(p * 0.05 + 30.0)) * step(uv.y, 0.1); vCol = mix(g, off.w > 0.5 ? vec3(0.85, 0.82, 0.72) : vec3(0.85, 0.60, 0.06), fl * smoothstep(0.75, 0.95, uv.x));`,"r"),v=vt(v,"#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(position.x * 0.8, 1.0, position.z * 0.8));","r"),m.vertexShader=v;let y=vt(m.fragmentShader,"#include <common>",`varying vec3 vCol; varying float vT; varying vec2 vP; varying float vGl; ${ha}`);y=vt(y,"#include <map_fragment>","diffuseColor.rgb = vCol * mix(0.38, 1.55, smoothstep(0.0, 0.9, vT)) * (0.94 + 0.18 * vGl * vT);"),y=vt(y,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),y=vt(y,"#include <emissivemap_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        { float b = bakedSun(vP, length(vViewPosition)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 1.05, 0.55) * directionalLights[0].color * pow(clamp(-dot(directionalLights[0].direction, normalize(vViewPosition)), 0.0, 1.0), 3.0) * 0.30 * vT * b; }
      #endif`),m.fragmentShader=Nl(y,"vP")});let d=new oe(f,g);return d.frustumCulled=!1,d.receiveShadow=!0,d.userData.move=(m,v)=>x.value.set(m.x+v.x*t*.3,m.z+v.z*t*.3),d}async function nf(r,t,e,n=!1){let i=await(await fetch(r("trees.bin"))).arrayBuffer(),s=new DataView(i).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),o=4+s,c=new Ee,l=v=>{let y=new ue,b=(E,[A,C],D,I)=>new Pt(new E(i,o+A,C),D,I),_=new Int16Array(i,o+v.p[0],v.p[1]),w=new Float32Array(_.length);for(let E=0;E<_.length;E++)w[E]=_[E]/16e3;let S=new Int16Array(i,o+v.u[0],v.u[1]),M=new Float32Array(S.length);for(let E=0;E<S.length;E++)M[E]=S[E]/32e3;return y.setAttribute("position",new Pt(w,3)),y.setAttribute("normal",(()=>{let E=new Int8Array(i,o+v.n[0],v.n[1]),A=new Float32Array(E.length);for(let C=0;C<E.length;C++)A[C]=E[C]/127;return new Pt(A,3)})()),y.setAttribute("uv",new Pt(M,2)),y.setIndex(new Pt(new Uint16Array(i.slice(o+v.i[0],o+v.i[0]+v.i[1]*2)),1)),y},u=(v,y)=>{if(y===1)return v;let b=v.index.array,_=v.attributes.position.array,w=b.length/6,S=[...Array(w).keys()],M=3;for(let C=w-1;C>0;C--){M=M*16807%2147483647;let D=M%(C+1);[S[C],S[D]]=[S[D],S[C]]}let E=Math.floor(w*y),A=new Uint16Array(E*6);for(let C=0;C<E;C++){let D=[...new Set(b.slice(S[C]*6,S[C]*6+6))];for(let I=0;I<3;I++){let R=0;for(let U of D)R+=_[U*3+I];R/=D.length;for(let U of D)_[U*3+I]=R+(_[U*3+I]-R)*1.28}A.set(b.slice(S[C]*6,S[C]*6+6),C*6)}return v.setIndex(new Pt(A,1)),v},f=n?e?40:70:e?42:90,h=e?11:n?34:60,p=[],g={value:[f,f,f,f]},x=[[.8,.86,.82],[.82,.8,.74],[.95,.88,.75],[.8,.84,.74]];a.forEach((v,y)=>{let b=t["leaf_"+v.k],_=t["bark_"+(v.k==="bush"?"oak":v.k)];_.wrapS=_.wrapT=li;let w=I=>{Object.assign(I.uniforms,{uT:tn.time,uMask:tn.mask}),I.vertexShader=vt(vt(I.vertexShader,"#include <common>","uniform float uT; varying float vHt; varying vec2 vP;"),"#include <begin_vertex>","vHt = position.y; { vec3 o = instanceMatrix[3].xyz; vP = o.xz; float w = position.y * position.y; transformed.x += (sin(uT * 0.9 + o.x * 0.05) * 0.012 + sin(uT * 2.3 + position.x * 9.0 + o.z) * 0.004) * w * 2.0; transformed.z += cos(uT * 1.1 + o.z * 0.07) * 0.009 * w * 2.0; }"),I.fragmentShader=vt(I.fragmentShader,"#include <common>",`varying float vHt; varying vec2 vP; ${ha}`)},S=rn(new ge({map:_,roughness:.95}),"bark",I=>{w(I),I.vertexShader=vt(I.vertexShader,"#include <uv_vertex>","vMapUv *= 8.0;"),I.fragmentShader=vt(I.fragmentShader,"#include <map_fragment>","diffuseColor.rgb *= 0.75;")}),M=rn(new ge({map:b,alphaTest:.42,side:un,roughness:.72,color:new Vt(...x[y])}),"leaf",I=>{w(I);let R=vt(I.fragmentShader,"#include <normal_fragment_begin>","normal = normalize(vNormal);");R=vt(R,"#include <map_fragment>","diffuseColor.rgb *= mix(0.55, 1.15, smoothstep(0.1, 0.9, vHt));"),R=vt(R,"#include <emissivemap_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.05, 1.1, 0.5) * directionalLights[0].color * pow(clamp(-dot(directionalLights[0].direction, normalize(vViewPosition)), 0.0, 1.0), 3.0) * 0.16;
        #endif`),I.fragmentShader=R}),E=new Ds({depthPacking:po,map:b,alphaTest:.42,side:un}),A=new ti(l(v.B),S,h),C=u(l(v.L),e?.5:1),D=new ti(C,M,h);D.customDepthMaterial=E;for(let I of[A,D])I.count=0,I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1,c.add(I);p.push({B:A,L:D,list:null})});let d=new ge({map:t.impostor,alphaTest:.38,roughness:.9});rn(d,"imp",v=>{Object.assign(v.uniforms,{uMask:tn.mask,uNr:g}),v.vertexShader=vt(vt(vt(v.vertexShader,"#include <common>",`uniform float uNr[4]; attribute vec4 iA; attribute vec2 iB;${n?" attribute float iK;":""} varying vec2 vP; varying float vFade; varying float vHue; varying vec2 vCell; float tS;`),"#include <uv_vertex>",`
      vec3 iw = (modelMatrix * vec4(iA.xyz, 1.0)).xyz; vec2 tc = cameraPosition.xz - iw.xz; float td = length(tc), an = atan(tc.x, tc.y); float ix = floor(mod((an - iB.x) / 6.2831853 * 8.0 + 0.5, 8.0)); vMapUv = vec2((ix + uv.x) / 8.0, 1.0 - (iB.y + 1.0 - uv.y) / 4.0); vCell = uv; vP = iw.xz; vHue = fract(iA.x * 0.37 + iA.z * 0.73); float nq = uNr[int(iB.y + 0.5)]; vFade = smoothstep(nq - 6.0, nq, td); tS = 1.0; ${n?"float fk = smoothstep(280.0, 1500.0, td); tS = smoothstep(iK - 0.05, iK, mix(1.0, 0.24, fk)) * mix(1.0, 1.6, fk);":""}`),"#include <begin_vertex>","vec2 f2 = tc / max(td, 0.01), r2 = vec2(f2.y, -f2.x); vec3 transformed = iA.xyz + vec3(r2.x, 0.0, r2.y) * position.x * iA.w * tS + vec3(0.0, position.y * iA.w * tS, 0.0);","r"),v.vertexShader=vt(v.vertexShader,"#include <beginnormal_vertex>","vec2 c2 = normalize(cameraPosition.xz - (modelMatrix * vec4(iA.xyz, 1.0)).xz); vec3 objectNormal = normalize(vec3(c2.x * 0.55 + c2.y * position.x * 1.5, position.y * 1.3 - 0.15, c2.y * 0.55 - c2.x * position.x * 1.5));","r");let y=vt(v.fragmentShader,"#include <common>",`varying vec2 vP; varying float vFade; varying float vHue; varying vec2 vCell; ${ha} float dth(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`);y=vt(y,"#include <map_fragment>","vec2 cw = max(fwidth(vCell) * 1.6, vec2(0.006)); if (vFade < dth(gl_FragCoord.xy) || vCell.y > 1.0 - cw.y || abs(vCell.x - 0.5) > 0.5 - cw.x) discard; diffuseColor.rgb *= mix(vec3(0.92, 1.0, 0.9), vec3(1.15, 1.08, 0.92), vHue) * 1.05;"),y=vt(y,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),y=vt(y,"#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * mix(0.12, 0.52, texture2D(uMask, vP / ${2560 .toFixed(1)} + 0.5).r);`),v.fragmentShader=vt(y,"#include <lights_fragment_end>",`{ float bk = texture2D(uMask, vP / ${2560 .toFixed(1)} + 0.5).r; reflectedLight.directDiffuse *= bk; reflectedLight.directSpecular *= bk; }`)});let m=new kn(1,1);return m.translate(0,.5,0),{group:c,head:a,kinfo:p,im:d,card:m,near:f,cap:h,nr:g}}async function kp(r,t,e,n){let i=[[],[],[],[],[]];for(let I of r.items)i[I[4]].push(I);let{group:s,head:a,kinfo:o,im:c,card:l,near:u,cap:f}=await nf(t,e,n),h=new G;o.forEach((I,R)=>I.list=i[R]);let p=i.slice(0,4).flat(),g=260,x=new Map;for(let I of p){let R=Math.floor(I[0]/g)+","+Math.floor(I[1]/g);(x.get(R)||x.set(R,[]).get(R)).push(I)}for(let I of x.values()){let R=new Yi;R.index=l.index,R.attributes.position=l.attributes.position,R.attributes.uv=l.attributes.uv,R.attributes.normal=l.attributes.normal;let U=new Float32Array(I.length*4),V=new Float32Array(I.length*2),W=new Un;I.forEach((k,Q)=>{let tt=r.terrain(k[0],k[1])-.15,gt=k[2]/a[k[4]].H;k[5]=tt,k[6]=gt,U.set([k[0],tt,k[1],gt],Q*4),V.set([k[3],k[4]],Q*2),W.expandByPoint(new G(k[0],tt,k[1])),W.expandByPoint(new G(k[0],tt+gt,k[1]))}),R.setAttribute("iA",new hn(U,4)),R.setAttribute("iB",new hn(V,2)),R.instanceCount=I.length,R.boundingSphere=W.getBoundingSphere(new Qe),R.boundingSphere.radius+=12;let it=new oe(R,c);it.receiveShadow=!1,s.add(it)}let d=new Ya(1,4),m=Ap(3),v=d.attributes.position;for(let I=0;I<v.count;I++){h.fromBufferAttribute(v,I);let R=Math.max(Math.abs(h.x)*.9,Math.abs(h.y),Math.abs(h.z)*1.05,Math.abs(h.x+h.y*.7)*.72,Math.abs(h.z-h.y*.6)*.78);h.multiplyScalar(.82/R*(1+.16*m(h.x*2+5,h.y*2+h.z*1.3)+.06*m(h.x*6,h.z*6+h.y*4))),h.y*=.72,v.setXYZ(I,h.x,h.y,h.z)}d.computeVertexNormals();let y=rn(new ge({roughness:.88}),"rock",I=>{Object.assign(I.uniforms,{tR:{value:e.rock_d},tRn:{value:e.rock_n},uMask:tn.mask}),I.vertexShader=vt(vt(I.vertexShader,"#include <common>","varying vec3 vW; varying vec3 vN;"),"#include <begin_vertex>","vW = (instanceMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(instanceMatrix) * normal);");let R=vt(I.fragmentShader,"#include <common>",`varying vec3 vW; varying vec3 vN; uniform sampler2D tR, tRn; ${ns} ${ha}`);R=vt(R,"#include <map_fragment>","vec3 an = pow(abs(vN), vec3(4.0)); an /= an.x + an.y + an.z; vec3 q = vW * 0.3; vec3 rk = texture2D(tR, q.zy).rgb * an.x + texture2D(tR, q.xz).rgb * an.y + texture2D(tR, q.xy).rgb * an.z; rk = mix(rk, vec3(dot(rk, vec3(0.33))), 0.6) * 1.35; diffuseColor.rgb = mix(rk, meadow(vW.xz) * 0.8, smoothstep(0.55, 0.9, vN.y + vn(vW.xz * 2.0) * 0.4 - 0.2) * 0.55);"),R=vt(R,"#include <normal_fragment_maps>","vec2 rn = texture2D(tRn, an.x > an.z ? q.zy : q.xy).rg * 2.0 - 1.0; normal = normalize((viewMatrix * vec4(normalize(vN + vec3(rn.x, rn.y, rn.x - rn.y) * 0.45), 0.0)).xyz);"),I.fragmentShader=Nl(R,"vW.xz")}),b=new ti(d,y,i[4].length),_=new $t,w=new ze,S=new $n,M=new G;i[4].forEach((I,R)=>{I[5]=r.terrain(I[0],I[1]),b.setMatrixAt(R,_.compose(h.set(I[0],I[5]+I[2]*.12,I[1]),w.setFromEuler(S.set(I[3]*.1,I[3],I[3]*.07)),M.set(I[2],I[2]*(.7+I[3]%1*.4),I[2]*(.8+I[3]*3%1*.3))))}),b.castShadow=b.receiveShadow=!0,b.computeBoundingSphere(),s.add(b);let E=new Map,A=20;for(let I of r.items){if(I[4]===3)continue;let R=I[4]===4?I[2]*.85:I[2]*.022+.1,U=(Math.floor(I[0]/A)+500)*1e3+Math.floor(I[1]/A)+500;(E.get(U)||E.set(U,[]).get(U)).push({x:I[0],z:I[1],r:R,y:I[5],top:I[5]+(I[4]===4?I[2]*.75:I[2]),kind:I[4]})}let C=1e9,D=1e9;return s.userData.update=(I,R)=>{if(!(Math.hypot(I.x-C,I.z-D)<5)){C=I.x,D=I.z;for(let{B:U,L:V,list:W}of o){let it=[];for(let Q of W){let tt=(Q[0]-I.x)**2+(Q[1]-I.z)**2;tt<u*u&&it.push([tt,Q])}it.sort((Q,tt)=>Q[0]-tt[0]);let k=Math.min(f,it.length);for(let Q=0;Q<k;Q++){let tt=it[Q][1];_.compose(h.set(tt[0],tt[5],tt[1]),w.setFromAxisAngle(Te.DEFAULT_UP,tt[3]),M.setScalar(tt[6])),U.setMatrixAt(Q,_),V.setMatrixAt(Q,_)}U.count=V.count=k,U.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=!0}}},s.userData.solids=(I,R,U)=>{U.length=0;let V=Math.floor(I/A)+500,W=Math.floor(R/A)+500;for(let it=-1;it<=1;it++)for(let k=-1;k<=1;k++){let Q=E.get((V+it)*1e3+W+k);Q&&U.push(...Q)}return U},s}var ua=4.6+1.15;function Op(r){let t=new Ee,e=new ge({color:10133668,metalness:.85,roughness:.42,side:un}),n=[],i=[[.08,.78],[0,.74],[.07,.67],[.07,.63],[0,.57],[.07,.5],[.07,.46],[0,.42]];for(let[l,u,f]of r.rails)for(let h=l;h<u;h+=60){let p=Math.min(u,h+60),g=[],x=[],d=i.length;for(let y=h;y<=p;y++){let b=y-l<2||u-y<2,_=r.at(y*r.ds,f*ua);if(i.forEach(([w,S])=>{g.push(_.x-_.uz*f*-w,_.y-.05+(b?S-.42:S),_.z+_.ux*f*-w)}),y<p)for(let w=0;w<d-1;w++){let S=(y-h)*d+w;x.push(S,S+d,S+1,S+1,S+d,S+d+1)}if(y%2===0){let w=r.at(y*r.ds,f*(ua+.14));n.push([w.x,r.height(w.x,w.z),w.z,Math.atan2(_.ux,_.uz)])}}let m=new ue;m.setAttribute("position",new we(g,3)),m.setIndex(x),m.computeVertexNormals();let v=new oe(m,e);v.castShadow=v.receiveShadow=!0,t.add(v)}let s=new jn(.12,1,.1);s.translate(0,.3,0);let a=new ti(s,new ge({color:7035464,roughness:.9}),n.length),o=new $t;n.forEach(([l,u,f,h],p)=>{o.makeRotationY(h),o.setPosition(l,u,f),a.setMatrixAt(p,o)}),a.castShadow=!0,a.computeBoundingSphere(),t.add(a);let c=[new Uint8Array(r.S),new Uint8Array(r.S)];for(let[l,u,f]of r.rails)for(let h=l;h<u;h++)c[f>0?1:0][h%r.S]=1;return r.railAt=(l,u)=>c[u>0?1:0][l]===1,t}var Fl=class{constructor(t){this.g=t,this.group=new Ee,this.fly=[],this.cells=new Map,this.kinds=[];let e=(v,y,b,_,w,S,M)=>{let E=new jn(v,y,b);E.translate(_,w,S);let A=new Vt(M),C=new Float32Array(E.attributes.position.count*3);for(let D=0;D<C.length;D+=3)C[D]=A.r,C[D+1]=A.g,C[D+2]=A.b;return E.setAttribute("color",new Pt(C,3)),E},n=v=>{let y=[],b=[],_=[],w=[];for(let M of v){let E=y.length/3;y.push(...M.attributes.position.array),b.push(...M.attributes.normal.array),_.push(...M.attributes.color.array),w.push(...[...M.index.array].map(A=>A+E))}let S=new ue;return S.setAttribute("position",new we(y,3)),S.setAttribute("normal",new we(b,3)),S.setAttribute("color",new we(_,3)),S.setIndex(w),S},i=7297603,s=8218704,a=n([e(.12,1.25,.12,-1.45,.55,0,i),e(2.95,.13,.045,0,1.02,.08,s),e(2.95,.13,.045,0,.62,.08,i),e(2.95,.12,.045,0,.26,.08,s)]),o=14721040,c=1315855,l=n([e(.07,1.5,.07,0,.7,0,7829367),e(.86,.86,.03,0,1.35,.045,o),...[-.22,.1].flatMap(v=>[0,1,2,3,4].flatMap(y=>[e(.13,.07,.02,v+y*.05,1.35+y*.07,.065,c),e(.13,.07,.02,v+y*.05,1.35-y*.07,.065,c)]))]),u=new Kr(.62,.62,1.2,18);u.rotateZ(Math.PI/2),u.translate(0,.6,0);let f=new Float32Array(u.attributes.position.count*3);for(let v=0;v<f.length;v+=3){let y=.8+.35*Math.abs(Math.sin(v*12.9));f[v]=.52*y,f[v+1]=.37*y,f[v+2]=.13*y}u.setAttribute("color",new Pt(f,3));let h=[],p=[],g=[],x=40,d=(v,y)=>{for(let b=-3;b<=3;b++)if(t.railAt((Math.round(v/t.ds)+b+t.S)%t.S,y))return!1;return!0};for(let v=60;v<t.len-60;){let y=Math.sin(v*.37)>0?1:-1,b=14+Math.floor(Math.abs(Math.sin(v*1.7))*26);for(let _=0;_<b;_++){let w=t.at(v+_*2.95,y*(4.6+5.2));if(d(v+_*2.95,y)){let S=t.at(v+_*2.95+1.4,y*(4.6+5.2)),M=t.at(v+_*2.95-1.4,y*(4.6+5.2));h.push({x:w.x,z:w.z,a:Math.atan2(-(S.z-M.z),S.x-M.x),r:1.35,m:18})}}v+=b*2.95+110+120*Math.abs(Math.cos(v))}for(let v=0;v<t.S;v+=6){let y=t.K[v];if(Math.abs(y)<.0085)continue;let b=-Math.sign(y),_=t.at(v*t.ds,b*(4.6+2.1));p.push({x:_.x,z:_.z,a:Math.atan2(-_.ux,-_.uz)+b*.25,r:.45,m:9,flip:b>0})}for(let[v,y,b]of t.kick)for(let _=0;_<7;_++)g.push({x:v+Math.cos(b)*(16+_%3*1.4)-Math.sin(b)*(_*1.5-4.5),z:y+Math.sin(b)*(16+_%3*1.4)+Math.cos(b)*(_*1.5-4.5),a:-b+Math.PI/2+_*.13,r:.8,m:60});let m=new ge({vertexColors:!0,roughness:.86});for(let[v,y]of[[a,h],[l,p],[u,g]]){let b=new ti(v,m,y.length);b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,y.forEach((_,w)=>{Object.assign(_,{im:b,i:w,y:t.height(_.x,_.z),up:!0}),this.place(_);let S=this.key(_.x,_.z);(this.cells.get(S)||this.cells.set(S,[]).get(S)).push(_)}),this.group.add(b),this.kinds.push(y)}}key(t,e){return(Math.floor(t/16)+500)*1e3+Math.floor(e/16)+500}place(t){let e=this._m||(this._m=new $t),n=this._q||(this._q=new ze),i=this._s||(this._s=new G(1,1,1)),s=this._p||(this._p=new G);t.q?n.copy(t.q):n.setFromAxisAngle(Te.DEFAULT_UP,t.a),i.set(t.flip?-1:1,1,1),i.x=1,t.flip&&!t.q&&n.multiply(this._f||(this._f=new ze().setFromAxisAngle(new G(0,0,1),0))),t.im.setMatrixAt(t.i,e.compose(s.set(t.x,t.y,t.z),n,i)),t.im.instanceMatrix.needsUpdate=!0}near(t,e,n){n.length=0;let i=Math.floor(t/16)+500,s=Math.floor(e/16)+500;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.cells.get((i+a)*1e3+s+o);if(c)for(let l of c)l.up&&n.push(l)}return n}knock(t,e,n,i){t.up=!1,t.q=new ze().setFromAxisAngle(Te.DEFAULT_UP,t.a),t.v=[e,n,i],t.w=new G((Math.random()-.5)*9,(Math.random()-.5)*7,(Math.random()-.5)*9),t.t=0,t.home=[t.x,t.y,t.z],this.fly.push(t)}update(t,e){let n=this._d||(this._d=new ze);this.fly=this.fly.filter(i=>{if(i.t+=t,!i.rest){i.v[1]-=9.8*t,i.x+=i.v[0]*t,i.y+=i.v[1]*t,i.z+=i.v[2]*t;let s=this.g.height(i.x,i.z)+.06;i.y<s&&(i.y=s,i.v[1]=Math.abs(i.v[1])*.28,i.v[0]*=.62,i.v[2]*=.62,i.w.multiplyScalar(.55),Math.hypot(...i.v)<.7&&(i.rest=!0));let a=i.w.length();a>.01&&i.q.premultiply(n.setFromAxisAngle(i.w.clone().divideScalar(a),a*t)),this.place(i)}return i.t>40&&Math.hypot(i.home[0]-e.x,i.home[2]-e.z)>180?([i.x,i.y,i.z]=i.home,i.q=null,i.rest=!1,i.up=!0,this.place(i),!1):!0})}};var yo=(r,t,e)=>[r,t,e],ei=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],Le=(r,t)=>[r[0]+t[0],r[1]+t[1],r[2]+t[2]],ke=(r,t)=>[r[0]*t,r[1]*t,r[2]*t],Bp=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],dr=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],da=r=>Math.hypot(...r),Pn=r=>{let t=da(r)||1;return[r[0]/t,r[1]/t,r[2]/t]},an=(r,t,e)=>r+(t-r)*e,fa=(r,t,e)=>[an(r[0],t[0],e),an(r[1],t[1],e),an(r[2],t[2],e)],_o=(r,t,e)=>r<t?t:r>e?e:r,xi=(r,t,e)=>{let n=_o((e-r)/(t-r),0,1);return n*n*(3-2*n)},w1={pan:[[.03,.031,.033],.05,.82],seal:[[.05,.049,.046],0,.9],frame:[[.022,.023,.025],.25,.55],alu:[[.42,.43,.44],.9,.46],cast:[[.3,.305,.31],.8,.62],shield:[[.5,.51,.52],.95,.38],steel:[[.44,.42,.39],.95,.32],hot:[[.33,.22,.15],.95,.34],blue:[[.2,.21,.3],.95,.3],iron:[[.1,.095,.09],.7,.7],rubber:[[.012,.012,.013],0,.85],plastic:[[.02,.02,.022],0,.6],spring:[[.62,.4,.03],.1,.38],zinc:[[.46,.45,.4],.9,.42],line:[[.34,.35,.36],.9,.4],filter:[[.3,.05,.03],.1,.4],bolt:[[.36,.36,.35],.9,.4]},S1=(r,t)=>Math.max(4,Math.round(t*[.55,.75,1][r])),sf=class{constructor(t){this.P=[],this.N=[],this.C=[],this.M=[],this.W=[],this.I=[],this.q=t,this.use("pan"),this.w=null}use(t){return this.m=w1[t],this}v(t,e,n=1){let i=this.m[0];this.P.push(...t),this.N.push(...e),this.C.push(i[0]*n,i[1]*n,i[2]*n),this.M.push(this.m[1],this.m[2]);let s=[0,0,0,0];if(this.w){let[a,o]=this.w;s[a]=_o(o(t),0,1)}return this.W.push(...s),this.P.length/3-1}quad(t,e,n,i,s){s=s||Pn(dr(ei(e,t),ei(i,t)));let a=this.v(t,s),o=this.v(e,s),c=this.v(n,s),l=this.v(i,s);this.I.push(a,o,c,a,c,l)}box(t,e,n=0,i=.004){let s=l=>{let u=Math.cos(n),f=Math.sin(n);return[t[0]+l[0]*u+l[2]*f,t[1]+l[1],t[2]-l[0]*f+l[2]*u]},a=[e[0]/2,e[1]/2,e[2]/2],o=Math.min(i,...a.map(l=>l*.6)),c=l=>{let u=Math.cos(n),f=Math.sin(n);return[l[0]*u+l[2]*f,l[1],-l[0]*f+l[2]*u]};for(let l=0;l<3;l++)for(let u of[1,-1]){let f=(l+1)%3,h=(l+2)%3,p=(x,d)=>{let m=[0,0,0];return m[l]=u*a[l],m[f]=x*(a[f]-o),m[h]=d*(a[h]-o),s(m)},g=[0,0,0];g[l]=u,u>0?this.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),c(g)):this.quad(p(-1,1),p(1,1),p(1,-1),p(-1,-1),c(g))}if(o>0)for(let l=0;l<3;l++){let u=(l+1)%3,f=(l+2)%3;for(let h of[1,-1])for(let p of[1,-1]){let g=(d,m)=>{let v=[0,0,0];return v[l]=d*(a[l]-o),v[u]=h*(a[u]-(m?o:0)),v[f]=p*(a[f]-(m?0:o)),s(v)},x=[0,0,0];x[u]=h,x[f]=p,this.quad(g(-1,0),g(1,0),g(1,1),g(-1,1),c(Pn(x)))}}}tube(t,e,n=this.q>1?11:this.q?7:5,i=!0,s=null){n=S1(this.q,n);let a=t.length,o=u=>Array.isArray(e)?e[u]:e,c=null,l=0;for(let u=0;u<a;u++){let f=Pn(ei(t[Math.min(a-1,u+1)],t[Math.max(0,u-1)]));c||(c=Math.abs(f[1])<.9?yo(0,1,0):yo(1,0,0));let h=Pn(dr(c,f)),p=dr(f,h);c=p;let g=a>1?(o(Math.min(a-1,u+1))-o(Math.max(0,u-1)))/(da(ei(t[Math.min(a-1,u+1)],t[Math.max(0,u-1)]))||1):0,x=this.P.length/3;for(let d=0;d<=n;d++){let m=d/n*6.28319,v=Le(ke(h,Math.cos(m)),ke(p,Math.sin(m)));this.v(Le(t[u],ke(v,o(u))),Pn(Le(v,ke(f,-g))),s?s(u/(a-1)):1)}if(u)for(let d=0;d<n;d++){let m=l+d,v=x+d;this.I.push(m,m+1,v,m+1,v+1,v)}if(l=x,i&&(u===0||u===a-1)){let d=u?f:ke(f,-1),m=this.v(t[u],d),v=this.P.length/3;for(let y=0;y<=n;y++){let b=y/n*6.28319;this.v(Le(t[u],Le(ke(h,Math.cos(b)*o(u)),ke(p,Math.sin(b)*o(u)))),d)}for(let y=0;y<n;y++)u?this.I.push(m,v+y,v+y+1):this.I.push(m,v+y+1,v+y)}}}cyl(t,e,n,i){this.tube([t,e],n,i)}lathe(t,e,n,i=18){i=Math.max(5,Math.round(i*[.42,.62,.9][this.q]));let s=Pn(e),a=Math.abs(s[1])<.9?yo(0,1,0):yo(1,0,0),o=Pn(dr(a,s)),c=dr(s,o);for(let l=0;l<n.length-1;l++){let[u,f]=n[l],[h,p]=n[l+1],g=Math.hypot(h-u,p-f)||1,x=(h-u)/g,d=-(p-f)/g,m=this.P.length/3;for(let[v,y]of[[u,f],[h,p]])for(let b=0;b<=i;b++){let _=b/i*6.28319,w=Le(ke(o,Math.cos(_)),ke(c,Math.sin(_)));this.v(Le(Le(t,ke(s,v)),ke(w,y)),Le(ke(w,x),ke(s,d)))}for(let v=0;v<i;v++){let y=m+v,b=y+i+1;this.I.push(y,y+1,b,y+1,b+1,b)}}}bolt(t,e=yo(0,-1,0),n=.0085,i=.007){if(this.q<2)return;let s=this.m;this.use("bolt"),this.lathe(t,e,[[0,n*1.5],[.0015,n*1.5],[.0015,n],[i,n],[i,0]],6),this.m=s}geometry(){let t=new ue,e=(n,i)=>new Pt(new Float32Array(n),i);return t.setAttribute("position",e(this.P,3)),t.setAttribute("normal",e(this.N,3)),t.setAttribute("color",e(this.C,3)),t.setAttribute("aM",new Pt(new Uint8Array(this.M.map(n=>n*255)),2,!0)),t.setAttribute("aW",new Pt(new Uint8Array(this.W.map(n=>n*255)),4,!0)),t.setIndex(this.P.length/3>65535?new Pt(new Uint32Array(this.I),1):new Pt(new Uint16Array(this.I),1)),t.computeBoundingSphere(),t}},ys=(r,t=.07,e=5)=>{let n=[r[0]];for(let i=1;i<r.length-1;i++){let s=r[i-1],a=r[i],o=r[i+1],c=ei(s,a),l=ei(o,a),u=Math.min(t,da(c)*.48,da(l)*.48),f=Le(a,ke(Pn(c),u)),h=Le(a,ke(Pn(l),u));for(let p=0;p<=e;p++){let g=p/e;n.push(fa(fa(f,a,g),fa(a,h,g),g))}}return n.push(r[r.length-1]),n};function pa(r,t=2){let e=new sf(t),n=r.floor,i=r.R,s=r.xw-r.tw-.03,a=r.well,o=[r.zf+.6,r.zf-.46],c=[r.zr+.4,r.zr-.19],l=n+(r.tunnel||.2),u=[1,-1],f=()=>.235,h=(z,O)=>{let J=Math.abs(z),dt=n;if(J>r.w-.16&&(dt=an(n,r.sill,xi(r.w-.16,r.w-.13,J))),O<r.zf-.52&&O>r.zr+.46){for(let _t of[.37,.5,.63])J<r.w-.18&&(dt+=.007*xi(.022,.012,Math.abs(J-_t))*xi(0,.05,Math.abs(((O-r.zr)%.47+.47)%.47-.235)-.015));J>.28&&J<r.w-.18&&(dt-=.005*xi(.024,.014,Math.abs(((O-r.zr)%.47+.47)%.47-.235)))}let F=f(O);O<o[1]+.02&&O>c[0]-.02&&(dt=Math.max(dt,an(n,l,xi(F,F-.035,J))));let lt=xi(o[0],o[0]-.03,O)*xi(o[1],o[1]+.03,O)*xi(a-.02,a-.05,J),jt=xi(c[0],c[0]-.03,O)*xi(c[1],c[1]+.03,O)*xi(a-.02,a-.05,J);return dt=an(dt,r.bay,Math.max(lt,jt)),O>o[0]-.01&&(dt=Math.max(dt,r.front)),O<c[1]+.01&&(dt=Math.max(dt,r.rear)),dt};if(t<1){let z=e.box.bind(e);e.box=(O,J,dt)=>z(O,J,dt,0)}let p=(z,O,J,dt)=>{let F=new Set;for(let lt=z;lt<O-1e-6;lt+=J)F.add(+lt.toFixed(3));F.add(+O.toFixed(3));for(let lt of dt)lt>z&&lt<O&&F.add(+lt.toFixed(3));return[...F].sort((lt,jt)=>lt-jt).filter((lt,jt,_t)=>!jt||lt-_t[jt-1]>.004)},g=p(0,r.w,t>1?.07:t?.12:.3,[.1,.2,.2175,.235,.26,a-.05,a-.035,a-.02,r.w-.16,r.w-.145,r.w-.13,...t>1?[.348,.358,.37,.382,.392,.478,.488,.5,.512,.522,.608,.618,.63,.642,.652]:[]]),x=[...g.slice(1).map(z=>-z).reverse(),...g],d=p(r.tail,r.nose,t>1?.085:t?.16:.4,[o[0],o[0]-.015,o[0]-.03,o[1],o[1]+.015,o[1]+.03,c[0],c[0]-.015,c[0]-.03,c[1],c[1]+.015,c[1]+.03,r.zf-.52,r.zr+.46]),m=z=>{let O=r.plan;if(z<=O[0][0])return 9;for(let J=1;J<O.length;J++)if(z<=O[J][0])return an(O[J-1][1],O[J][1],(z-O[J-1][0])/(O[J][0]-O[J-1][0]));return O[O.length-1][1]},v=z=>{let O=Math.min(Math.abs(z-r.zf),Math.abs(z-r.zr));return Math.min(O<i+.035?a:r.w,m(z),z<r.zr?r.w-r.tuck:9,r.rim&&Math.abs(z)>r.zf+i?r.rim(z)-.025:9)};for(let z=0;z<d.length-1;z++)for(let O=0;O<x.length-1;O++){let J=x[O],dt=x[O+1],F=d[z],lt=d[z+1],jt=v(F),_t=v(lt),ne=jt===a||_t===a,fe=ne?Math.min(jt,_t):Math.max(jt,_t);if(fe<.05||Math.min(Math.abs(J),Math.abs(dt))>fe-.004)continue;let Qt=ne?fe:jt,kt=ne?fe:_t,se=(j,ft)=>_o(j,-ft,ft),B=(se(J,fe)+se(dt,fe))/2,Dt=(F+lt)/2,le=h(B,Dt),N=Math.abs(B)<f(Dt)+.01&&Dt<o[1]&&Dt>c[0]||Dt<c[1]+.02&&Dt>r.zr-.46&&Math.abs(B)<.43;e.use(N?"shield":le>r.bay-.02?"frame":"pan");let T=(j,ft)=>Pn([(h(j+.006,ft)-h(j-.006,ft))/(2*.006),-1,(h(j,ft+.006)-h(j,ft-.006))/(2*.006)]),K=(j,ft)=>{let xt=h(j,ft);return an(1,N?.55:.5,xi(n+.03,r.bay,xt))},Z=[[se(J,Qt),F],[se(dt,Qt),F],[se(dt,kt),lt],[se(J,kt),lt]].map(([j,ft])=>e.v([j,h(j,ft),ft],T(j,ft),K(j,ft)));e.I.push(Z[0],Z[1],Z[2],Z[0],Z[2],Z[3])}e.use("frame");for(let z of u)for(let[O,J]of[o,c])e.quad([z*(a-.02),n+.02,J],[z*(a-.02),n+.02,O],[z*(a-.02),r.bay+.22,O],[z*(a-.02),r.bay+.22,J],[-z,0,0]);for(let z of u)for(let O=c[0]+.12;O<o[1]-.1;O+=.26)e.bolt([z*(f(O)+.022),n-.001,O]);for(let z of u)for(let O of[.42,.74])for(let J=c[0]+.1;J<o[1]-.06;J+=.47)O<r.w-.2&&e.bolt([z*O,n-.003,J]);for(let z of u){let O=r.zr+i+.06,J=r.zf-i-.06;e.use("frame"),e.box([z*(r.w-.055),r.sill-.004,(O+J)/2],[.085,.03,J-O],0,.008),e.use("rubber");for(let dt of[O+.1,J-.1])e.box([z*(r.w-.1),r.sill-.024,dt],[.09,.028,.12],0,.006)}let y=a-.085,b=n+.085;for(let z of u){e.use("frame");let O=(J,dt)=>{e.box([z*y,b,(J+dt)/2],[.062,.095,J-dt],0,.008);for(let F=dt+.09;F<J-.05;F+=.16)e.use("iron"),e.lathe([z*(y-.032),b,F],[-z,0,0],[[0,.018],[.002,.018],[.002,.011],[-.004,.011]],10),e.use("frame")};O(o[0]+.06,o[1]+.02),O(c[0]-.02,c[1]-.05)}let _=(z,O,J,dt=.085)=>{e.use("cast"),e.box([0,J,z],[O*2,.05,dt],0,.012);for(let F of u)e.box([F*(O-.05),J+.028,z],[.11,.05,dt+.03],0,.01),e.bolt([F*(O-.05),J-.024,z+.03],void 0,.011,.01),e.bolt([F*(O-.05),J-.024,z-.03],void 0,.011,.01);if(t>1)for(let F=-O+.16;F<O-.12;F+=.13)e.box([F,J-.026,z],[.012,.012,dt-.02],0,.003)};_(r.zf-.235,y+.03,n+.055),_(r.zf+.235,y+.03,n+.06),_(r.zr+.24,y+.03,n+.06),_(r.zr-.16,y+.03,n+.075,.07);let w=r.zf-.02,S=n+.035;e.use("cast"),e.box([0,(S+.15+r.bay)/2,w],[.4,r.bay-S-.15,.5],0,.015),e.use("alu"),e.box([0,S+.085,w],[.36,.13,.44],0,.022),e.box([0,S+.03,w-.04],[.29,.06,.3],0,.018);let M=t>1?11:5;for(let z=0;z<M;z++)e.box([an(-.13,.13,z/(M-1)),S+.002,w-.04],[.006,.022,.27],0,.002);e.use("bolt"),e.lathe([.1,S+.02,w+.13],[0,-1,0],[[0,.016],[.006,.016],[.006,.011],[.017,.011],[.017,0]],6);for(let z of u)for(let O=-.2;O<=.21;O+=.1)e.bolt([z*.188,S+.14,w+O]);e.use("filter"),e.lathe([-.265,S+.14,w+.06],[0,-1,0],[[0,.036],[.08,.036],[.09,.03],[.09,0]]);for(let[z,O,J]of[[0,.19,.075],[-.13,.24,.045],[.13,.25,.05],[.02,.31,.035]])e.use("iron"),e.lathe([z,n+O,w+.255],[0,0,1],[[0,J],[.022,J],[.022,J*.55],[.03,J*.5],[.03,0]]);let E=w-.25,A=n+.125;if(e.use("alu"),e.lathe([0,n+.165,E],[0,0,-1],[[0,.165],[.02,.165],[.02,.15],[.12,.122],[.12,.128],[.135,.128],[.135,.115],[.42,.098],[.42,.104],[.435,.104],[.435,.085],[.62,.058],[.62,.064],[.64,.064],[.64,0]],t>1?22:12),t>1)for(let z=0;z<10;z++){let O=z/10*6.283,J=Math.cos(O),dt=Math.sin(O);e.tube([[J*.148,n+.165+dt*.148,E-.022],[J*.124,n+.165+dt*.124,E-.118]],.005,5,!1),e.tube([[J*.117,n+.165+dt*.117,E-.14],[J*.1,n+.165+dt*.1,E-.415]],.0045,5,!1)}e.use("cast"),e.box([0,n+.055,E-.3],[.17,.035,.22],0,.01);for(let z of u)for(let O of[-.21,-.3,-.39])e.bolt([z*.075,n+.037,E+O]);_(E-.52,f(E-.52)+.02,n+.012,.06);let C=E-.65,D=r.zr+.235,I=(C+D)/2,R=[0,n+.15,C],U=[0,A+.015,I],V=[0,an(A,i-.045,.55),D],W=(z,O)=>{e.use("iron"),e.lathe(Le(z,ke(O,-.045)),O,[[0,.046],[.012,.046],[.012,.03],[.03,.026],[.03,.04],[.06,.04],[.06,.026],[.078,.03],[.078,.046],[.09,.046],[.09,0]])};e.use("steel");for(let[z,O]of[[R,U],[U,V]]){let J=Pn(ei(O,z));e.use("iron"),e.tube([Le(z,ke(J,.05)),Le(z,ke(J,.1)),Le(z,ke(J,.13)),Le(O,ke(J,-.13)),Le(O,ke(J,-.1)),Le(O,ke(J,-.05))],[.026,.03,.0375,.0375,.03,.026],t>1?16:9)}W(R,Pn(ei(U,R))),W(U,Pn(ei(V,U))),W(V,Pn(ei(V,U))),e.use("rubber"),e.lathe([0,U[1],I+.055],[0,0,1],[[0,.055],[.03,.055],[.03,.03]]),e.use("frame"),e.box([0,U[1]-.045,I+.07],[f(I)*2+.05,.012,.05],0,.004);for(let z of u)e.bolt([z*(f(I)+.005),U[1]-.052,I+.07]);let it=an(A,i-.045,.6);if(e.use("cast"),e.lathe([0,it,r.zr+.2],[0,0,-1],[[0,.05],[.03,.055],[.06,.085],[.12,.118],[.24,.118],[.24,.126],[.252,.126],[.252,.112],[.3,.085],[.31,0]],t>1?22:12),e.lathe([-.17,it,r.zr+.02],[1,0,0],[[0,.052],[.05,.062],[.29,.062],[.34,.052]],14),t>1)for(let z=-4;z<=4;z++)e.box([z*.02,it-.105,r.zr+.02],[.005,.03,.17],0,.0015);e.bolt([.03,it-.06,r.zr-.1],[0,0,-1],.01,.01);for(let[z,O,J]of[[0,1,r.zf],[1,-1,r.zf],[2,1,r.zr],[3,-1,r.zr]]){let dt=z<2,F=y+.015,lt=s-.005,jt=(j,ft)=>[z,xt=>(Math.abs(xt[0])-j)/(ft-j)],_t=(j,ft,xt)=>[O*j,ft,J+xt],ne=n+.075,fe=i-.165,Qt=i+.135;e.w=jt(F,lt);let kt=_t(lt,fe,0);for(let j of[1,-1]){let ft=_t(F,ne,j*.175);e.use("alu"),e.tube([ft,fa(ft,kt,.5),kt].map((xt,at)=>at===1?Le(xt,[0,-.006,j*.018]):xt),[.018,.0155,.021],8),e.use("rubber"),e.cyl(_t(F,ne,j*.175-.032),_t(F,ne,j*.175+.032),.029,12),e.use("zinc"),e.cyl(_t(F,ne,j*.175-.042),_t(F,ne,j*.175+.042),.012,8)}e.use("alu");{let j=_t(an(F,lt,.42),an(ne,fe,.42),.1),ft=_t(an(F,lt,.42),an(ne,fe,.42),-.1);e.tube([j,ft],.012,7)}e.use("iron"),e.lathe(Le(kt,[0,.035,0]),[0,-1,0],[[0,.018],[.02,.027],[.05,.027],[.05,.014],[.062,.014],[.062,0]]),e.use("rubber"),e.lathe(Le(kt,[0,.055,0]),[0,-1,0],[[0,.012],[.022,.026]]);let se=a+.015,B=_t(lt-.02,Qt,0);e.w=jt(se,lt),e.use("alu");for(let j of[1,-1]){let ft=_t(se,Qt-.03,j*.11);e.tube([ft,B],[.013,.015],7),e.use("rubber"),e.cyl(_t(se,Qt-.03,j*.11-.022),_t(se,Qt-.03,j*.11+.022),.021,10),e.use("alu")}e.w=[z,()=>1],e.use("cast"),e.tube([Le(kt,[0,.03,0]),_t(lt+.012,i-.07,0),_t(lt+.012,i+.06,0),B],[.02,.034,.032,.016],9),e.lathe(_t(lt-.025,i,0),[O,0,0],[[0,.04],[.02,.062],[.075,.062],[.075,.048],[.11,.048]],18),t>1&&(e.use("rubber"),e.tube(ys([_t(lt,i+.05,.045),_t(lt-.07,i+.1,.07),_t(a+.01,i+.12,.1)],.05),.0055,6));let Dt=_t(an(F,lt,.62),an(ne,fe,.62)+.03,0),le=_t(a+.055,i+.3,dt?-.03:.03),N=ei(le,Dt),T=da(N),K=Pn(N);e.w=[z,j=>.62*(1-_o(Bp(ei(j,Dt),K)/T,0,1))],e.use("zinc"),e.lathe(Le(Dt,ke(K,-.02)),K,[[0,.012],[.02,.024],[T*.5,.024],[T*.5,.011],[T*.97,.011]],14),e.use("alu"),e.lathe(Le(Dt,ke(K,T*.14)),K,[[0,.024],[0,.056],[.01,.056],[.01,.024]],16),e.lathe(Le(Dt,ke(K,T*.9)),K,[[0,.012],[0,.056],[.012,.056],[.03,.03],[.03,0]],16),e.use("rubber"),e.lathe(Le(Dt,ke(K,T*.5)),K,[[0,.018],[.03,.022],[.035,.016],[.06,.021],[.065,.015],[.09,.019],[.09,.011]],12);{let j=Pn(dr(K,[0,0,1])),ft=dr(K,j),xt=6.2,at=t>1?74:t?38:26,ct=[];for(let Mt=0;Mt<=at;Mt++){let Ot=Mt/at,Tt=Ot*xt*6.28319,St=T*(.16+.735*Ot);ct.push(Le(Le(Dt,ke(K,St)),Le(ke(j,Math.cos(Tt)*.049),ke(ft,Math.sin(Tt)*.049))))}e.use("spring"),e.tube(ct,.0062,t>1?6:5)}if(!dt||r.awd){let j=_t(dt?.19:.165,dt?n+.16:it,dt?-.03:.02),ft=_t(lt-.02,i,0),xt=Pn(ei(ft,j)),at=da(ei(ft,j));e.w=[z,Mt=>Bp(ei(Mt,j),xt)/at],e.use("iron"),e.lathe(j,xt,[[-.02,.046],[.045,.046],[.045,.04]],16),e.use("rubber");let ct=(Mt,Ot,Tt,St)=>{let Gt=[];for(let Jt=0;Jt<=5;Jt++){let ce=an(Tt,St,Jt/5);Gt.push([Mt+Ot*Jt*.017,ce],[Mt+Ot*(Jt*.017+.009),ce*.8])}e.lathe(j,xt,Ot>0?Gt:Gt.reverse(),14)};ct(.045,1,.043,.022),ct(at-.055,-1,.046,.022),e.use("iron"),e.cyl(Le(j,ke(xt,.13)),Le(j,ke(xt,at-.14)),.0145,10),e.lathe(Le(j,ke(xt,at-.055)),xt,[[0,.048],[.05,.05],[.05,.02]],16)}if(dt){let j=_t(.36,n+.125,.155),ft=_t(lt-.03,i-.085,.125);e.w=[z,xt=>(Math.abs(xt[0])-.36)/(lt-.39)],e.use("zinc"),e.tube([j,fa(j,ft,.82),fa(j,ft,.84),ft],[.0085,.0085,.012,.012],8),e.use("iron"),e.lathe(Le(ft,[0,.018,0]),[0,-1,0],[[0,.01],[.012,.017],[.034,.017],[.034,0]],10)}e.w=[z,j=>.75*_o((Math.abs(j[0])-y)/(lt-y),0,1)];let Z=dt?-.3:.3;e.use("zinc"),e.cyl(_t(an(F,lt,.72),n+.1,Z*.7),_t(an(F,lt,.72),n+.185,Z*.62),.006,7),e.w=null}let k=r.zf+.155,Q=n+.125;e.use("alu"),e.cyl([-.24,Q,k],[.24,Q,k],.026,14),e.box([.13,Q+.02,k-.01],[.09,.075,.075],0,.012),e.use("rubber");for(let z of u){let O=[];for(let J=0;J<=7;J++){let dt=an(.03,.017,J/7);O.push([J*.017,dt],[J*.017+.009,dt*.78])}e.lathe([z*.235,Q,k],[z,0,0],O,12)}e.use("frame");for(let[z,O]of[[r.zf,-1],[r.zr,1]]){let J=an(y+.015,s-.005,.72),dt=z+O*.325,F=n+.06;e.tube(ys([[-J,F+.035,z+O*.21],[-y-.02,F,dt],[y+.02,F,dt],[J,F+.035,z+O*.21]],.08,t>1?6:3),.0125,9);for(let lt of u)e.use("rubber"),e.cyl([lt*(y-.08)-.02,F,dt],[lt*(y-.08)+.02,F,dt],.021,10),e.use("frame"),e.box([lt*(y-.08),F-.021,dt],[.045,.008,.06],0,.002)}let tt=r.pipe||.0315,gt=n+tt+.016,bt=.115,re=(z,O,J)=>e.tube(z,O,t>1?16:9,!1,J),ee=(z,O,J=gt)=>{e.use("steel"),e.lathe([z,J,O+.007],[0,0,-1],[[0,tt],[0,tt+.02],[.014,tt+.02],[.014,tt]],12);for(let dt of u)e.bolt([z+dt*(tt+.012),J,O-.007],[0,0,-1],.007,.008)},Xt=r.zf-.5,et=an(Xt,r.zr,.56);for(let z of u){for(let lt=0;lt<3;lt++)e.use("hot"),re(ys([[z*.205,n+.235,w+.14-lt*.13],[z*.262,n+.2,w+.1-lt*.12],[z*.262,n+.115,w-.13-lt*.02]],.05),.021);e.use("hot"),re(ys([[z*.262,n+.13,w-.13],[z*.255,n+.075,w-.25],[z*.175,gt+.012,Xt+.02],[z*.15,gt+.012,Xt-.01]],.07),[.034,tt+.002,tt+.002,tt+.002].concat(Array(40).fill(tt+.002))),e.use("blue"),e.lathe([z*.15,gt+.014,Xt],[0,0,-1],[[0,tt],[.045,.052],[.045,.055],[.05,.055],[.05,.053],[.24,.053],[.24,.055],[.245,.055],[.245,.052],[.295,tt]],t>1?20:12),e.use("zinc"),t>1&&e.lathe([z*.15+z*.02,gt-.012,Xt-.03],[z*.5,-.6,0],[[0,.01],[.012,.01],[.012,.006],[.035,.005],[.035,0]],8),e.use("steel");let O=Xt-.295;re(ys([[z*.15,gt+.014,O],[z*bt,gt,O-.1],[z*.036,gt,O-.26],[z*.036,gt,O-.32],[z*bt,gt,O-.48],[z*bt,gt,et+.19]],.09,6),tt),ee(z*bt,et+.23),e.lathe([z*bt,gt+.006,et+.19],[0,0,-1],[[0,tt],[.03,.046],[.03,.049],[.036,.049],[.036,.046],[.32,.046],[.32,.049],[.326,.049],[.326,.046],[.356,tt]],t>1?18:11);let J=r.zr-.27,dt=J-.075,F=Math.max(n+.115,r.rear-.105);if(re(ys([[z*bt,gt,et-.16],[z*bt,gt,r.zr+.5],[z*.235,n+.075,r.zr+.28],[z*.245,n+.075,r.zr-.06],[z*.22,F,dt+.1]],.1,6),tt),ee(z*bt,et-.24),e.use("rubber"),e.box([z*(bt+.062),gt+.03,et-.36],[.016,.045,.028],0,.005),e.use("zinc"),e.tube(ys([[z*(bt+.02),gt+.01,et-.36],[z*(bt+.065),gt+.012,et-.36],[z*(bt+.065),gt+.05,et-.36]],.012,3),.004,6),z>0){let lt=Math.min(.37,a-.12),jt=.062,_t=.092,ne=(Qt,kt)=>{let se=[];for(let B=0;B<(t>1?24:14);B++){let Dt=B/(t>1?24:14)*6.28319,le=Math.cos(Dt),N=Math.sin(Dt);se.push([Qt,F+Math.sign(N)*Math.abs(N)**.62*jt*kt,dt+Math.sign(le)*Math.abs(le)**.62*_t*kt])}return se},fe=[ne(-lt,.8),ne(-lt+.012,.97),ne(-lt+.03,1),ne(-lt+.032,1.03),ne(-lt+.04,1.03),ne(-lt+.042,1),ne(lt-.042,1),ne(lt-.04,1.03),ne(lt-.032,1.03),ne(lt-.03,1),ne(lt-.012,.97),ne(lt,.8)];e.use("steel");for(let Qt=0;Qt<fe.length-1;Qt++)for(let kt=0;kt<fe[0].length;kt++){let se=(kt+1)%fe[0].length,B=fe[Qt][kt],Dt=fe[Qt+1][kt],le=fe[Qt+1][se],N=fe[Qt][se],T=Pn([0,(B[1]-F)/jt**1.2,(B[2]-dt)/_t**1.2]),K=Pn([0,(N[1]-F)/jt**1.2,(N[2]-dt)/_t**1.2]),Z=[e.v(B,T),e.v(Dt,T),e.v(le,K),e.v(N,K)];e.I.push(Z[0],Z[1],Z[2],Z[0],Z[2],Z[3])}for(let Qt of u){let kt=ne(Qt*lt,.8),se=[Qt,0,0],B=e.v([Qt*lt,F,dt],se),Dt=kt.map(le=>e.v(le,se));Dt.forEach((le,N)=>e.I.push(B,le,Dt[(N+1)%Dt.length]))}e.use("frame");for(let Qt of u)e.box([Qt*lt*.62,F,dt],[.022,jt*2+.012,_t*2+.008],0,.004);for(let[Qt,kt,se,B]of r.tips)e.use("steel"),re(ys([[Math.sign(Qt)*Math.min(Math.abs(Qt),lt-.06),F,dt-.05],[Math.sign(Qt)*Math.min(Math.abs(Qt),lt-.06),F,dt-.14],[Qt,kt,se+.13]],.05,5),tt),e.use("shield"),e.lathe([Qt,kt,se+.15],[0,0,-1],[[0,tt],[.02,B],[.145,B],[.15,B-.003],[.146,B-.007],[.03,B-.008],[.03,0]],t>1?24:14)}}for(let z of u){e.use("plastic");let O=c[0]+.05,J=c[0]+.47;e.box([z*.435,n+.004,(O+J)/2],[.27,.032,J-O],0,.013),e.use("zinc");for(let dt of[O+.1,J-.1])e.box([z*.435,n-.014,dt],[.29,.003,.028],0,.001),e.bolt([z*.59,n-.003,dt])}e.use("line");let rt=-.305;for(let z=0;z<3;z++)e.tube(ys([[rt-z*.014,n+.02,o[1]+.12],[rt-z*.014,n-.006,o[1]-.06],[rt-z*.014,n-.006,c[0]+.52],[rt+.03-z*.014,n-.006,c[0]+.44],[rt+.03-z*.014,n-.006,c[0]+.03],[rt+.03-z*.014,n+.05,c[0]-.1]],.03,3),z?.0032:.0045,6);e.use("plastic");for(let z=c[0]+.56;z<o[1]-.1;z+=.24)e.box([rt-.014,n-.006,z],[.052,.012,.016],0,.003);if(t>1){let z=[];for(let O=0;O<=60;O++)z.push([.312,n-.004,an(o[1]-.05,c[0]+.5,O/60)]);e.tube(z,z.map((O,J)=>J&1?.0095:.0078),8)}e.use("plastic");let Et=r.zf+i+.1;for(let z of u)for(let O=0;O<6;O++)e.box([z*.27,r.front-.008,Et+.04+O*.048],[.24,.006,.028],0,.002);for(let z of u)for(let O=Et;O<r.nose-.05;O+=.17)e.bolt([z*.5,r.front-.002,O]);if(e.use("pan"),r.fins)for(let z of u)for(let O of r.fins){let J=r.zr-.32,dt=r.tail+.02,F=r.rear;e.quad([z*O,F+.01,J],[z*O,F-.045,J-.06],[z*O,F-.125,dt],[z*O,F+.01,dt],[1,0,0]),e.quad([z*O+.006,F+.01,J],[z*O+.006,F-.045,J-.06],[z*O+.006,F-.125,dt],[z*O+.006,F+.01,dt],[1,0,0]),e.quad([z*O,F-.045,J-.06],[z*O+.006,F-.045,J-.06],[z*O+.006,F-.125,dt],[z*O,F-.125,dt],[0,-1,0])}if(r.cabin){e.use("plastic");let z=r.w-.03,O=l+.03,J=r.bay+.07,dt=o[1]+.02,F=c[0]-.02,lt=Math.max(r.tail+.12,c[1]-.5),jt=[0,1,0];e.quad([-z,O,dt],[z,O,dt],[z,O,F],[-z,O,F],jt),e.quad([-z,O,F],[z,O,F],[z,J,F],[-z,J,F],[0,0,1]),e.quad([-z,J,F],[z,J,F],[z,J,lt],[-z,J,lt],jt),e.quad([-z,O,dt],[z,O,dt],[z,O+.4,dt+.12],[-z,O+.4,dt+.12],[0,0,-1])}return e.geometry()}function ma(r){let t=new ge({vertexColors:!0,side:un,envMapIntensity:1.1});return t.userData.tr={value:new _e},rn(t,"under"+(r?1:0),e=>{e.uniforms.uTr=t.userData.tr,e.vertexShader=vt(vt(e.vertexShader,"#include <common>","attribute vec2 aM; attribute vec4 aW; uniform vec4 uTr; varying vec2 vM;"),"#include <begin_vertex>","vM = aM; transformed.y += dot(aW, uTr);");let n=vt(e.fragmentShader,"#include <common>","varying vec2 vM;");n=vt(n,"#include <roughnessmap_fragment>","roughnessFactor = vM.y;"),n=vt(n,"#include <metalnessmap_fragment>","metalnessFactor = vM.x;"),e.fragmentShader=n.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")}),t}var rf={floor:.092,sill:.122,front:.121,rear:.305,bay:.36,w:1.02,well:.6,zf:1.485,zr:-1.314,xw:.98,tw:.14,R:.384,nose:2.34,tail:-1.84,plan:[[1.92,1],[2.06,.92],[2.2,.8],[2.3,.62],[2.34,.48]],tips:[[-.4,.205,-1.93,.046],[.4,.205,-1.93,.046]],awd:!0,fins:[.56,.74],tunnel:.2,tuck:.1},Ul=r=>({cabin:!0,rim:r.rim,floor:r.floor+.004,sill:r.floor+.03,front:r.floor+.02,rear:r.floor+.11,bay:r.floor+.29,w:r.side-.06,well:Math.min(.6,r.w[0].x-.24),zf:r.w[0].z,zr:r.w[2].z,xw:Math.abs(r.w[0].x),tw:.105,R:r.R,nose:r.half-.09,tail:-r.half+.1,tuck:.05,plan:[[r.half-.6,r.side-.06],[r.half-.32,r.side-.12],[r.half-.17,r.side-.24],[r.half-.09,r.side-.4]],tips:[[-.62,.29,-r.half+.2,.034],[.62,.29,-r.half+.2,.034]],awd:!1,tunnel:.19,pipe:.027});var He=G,fn=(r,t,e)=>r<t?t:r>e?e:r,Di={mass:1380,Ix:2e3,Iy:2350,Iz:640,k:62e3,c:5200,travel:.16,arb:16e3,mu:[1.42,1.02,.82],rearGrip:.985,power:372e3,torque:640,redline:7600,gears:[3.35,2.25,1.66,1.3,1.06,.88,.74],final:3.7,rearDrive:.68,brake:17500,drag:.4,down:1.15,lock:.6,assist:.55},zl=class{constructor(t,e,n){this.g=t,this.r=n,this.w=e.map((i,s)=>({p:new He(i.x,0,i.z),x:0,on:!1,load:0,slip:0,spin:0,ang:0,kind:0,front:s<2,at:new He,n:new He(0,1,0),lat:0})),this.pos=new He,this.q=new ze,this.v=new He,this.om=new He,this.steer=0,this.gear=1,this.rpm=1e3,this.shiftT=0,this.air=0,this.cg=.46,this.hits=[],this.surf={},this.t=0}place(t,e=0){let n=this.g.at(t,e);this.pos.set(n.x,n.y+this.cg+.06,n.z),this.q.setFromAxisAngle(Te.DEFAULT_UP,Math.atan2(n.ux,n.uz)),this.v.set(0,0,0),this.om.set(0,0,0),this.steer=0,this.gear=1}put(t,e,n,i){this.pos.set(t,e+this.cg+.06,n),this.q.setFromAxisAngle(Te.DEFAULT_UP,i),this.v.set(0,0,0),this.om.set(0,0,0),this.steer=0,this.gear=1,this.air=0,this.landed=0;for(let s of this.w)s.x=0,s.spin=0}get speed(){return this.v.length()}step(t,e,n,i){let s=Math.max(1,Math.ceil(t/.0033333333333333335)),a=t/s;this.hits.length=0;for(let o=0;o<s;o++)this.sub(a,e);this.collide(n,i,t),this.t+=t}sub(t,e){let n=Di,i=this._s||(this._s={f:new He,l:new He,u:new He,F:new He,M:new He,a:new He,b:new He,c:new He,d:new He,e:new He,qi:new ze,dq:new ze}),s=i.f.set(0,0,1).applyQuaternion(this.q),a=i.l.set(1,0,0).applyQuaternion(this.q),o=i.u.set(0,1,0).applyQuaternion(this.q),c=i.F.set(0,-9.81*n.mass,0),l=i.M.set(0,0,0),u=this.v.dot(s),f=this.v.dot(a),h=Math.abs(u),p=Math.hypot(u,f),g=n.lock/(1+Math.pow(h/15,1.35))+.032,x=p>5?Math.atan2(f,Math.abs(u)):0,d=fn(e.steer*g+fn(x,-.6,.6)*n.assist*(u>0?1:0),-n.lock,n.lock);this.steer+=fn(d-this.steer,-t*3.4,t*3.4);let m=(this.w[2].spin+this.w[3].spin)/2,v=Math.max(Math.abs(m),h)/this.r,y=e.brake>.1&&u<1.2&&e.throttle<.1;y?this.gear=-1:this.gear===-1&&(e.throttle>.05||u>1)&&(this.gear=1);let b=(this.gear<0?3.4:n.gears[this.gear-1])*n.final,_=v*b*9.549,w=this.gear===1&&e.throttle>0?2600+2200*e.throttle:950;this.rpm+=(fn(Math.max(_,w*(h<14?1:0),950),900,n.redline+150)-this.rpm)*Math.min(1,t*16),this.shiftT=Math.max(0,this.shiftT-t);let S=this.w[2].on||this.w[3].on;this.gear>0&&this.shiftT<=0&&(this.rpm>n.redline*(.8+.18*e.throttle)&&this.gear<n.gears.length&&S&&h>6*this.gear?(this.gear++,this.shiftT=.13,this.shifted=1):this.gear>1&&h/this.r*n.gears[this.gear-2]*n.final*9.549<n.redline*(.5+.22*e.throttle)&&(this.gear--,this.shiftT=.09,this.shifted=-1));let M=this.rpm/n.redline,E=fn(.62+1.25*M-1.02*M*M*M,0,1.02)*(M>1?0:1),A=Math.min(n.torque*E,n.power/Math.max(60,this.rpm/9.549)),C=this.gear<0?-e.brake*4200:this.shiftT>0?0:e.throttle*A*b*.9/this.r*(1+.35*(this.boost||0));e.throttle<.05&&this.gear>0&&h>3&&(C-=900+90*b);let D=y?0:e.brake,I=0;for(let it=0;it<4;it++){let k=this.w[it],Q=i.a.copy(k.p).applyQuaternion(this.q);k.arm=k.arm||new He,k.arm.copy(Q);let tt=this.pos.x+Q.x,gt=this.pos.z+Q.z,bt=this.pos.y+Q.y;this.g.yref=bt;let re=this.g.height(tt,gt,this.surf);k.kind=this.surf.kind;let ee=this.cg-this.r+n.mass*9.81/4/n.k,Xt=(bt-re)/Math.max(.35,o.y)-this.r,et=ee-Xt;k.was=k.on,k.on=et>0&&o.y>.2;let rt=fn(et,0,n.travel*1.6),Et=(rt-(k.x||0))/t;if(k.x=rt,!k.on){k.load=0;continue}I++,this.g.normal(tt,gt,k.n);let z=n.k*rt+fn(n.c*Et,-9e3,26e3)+(rt>n.travel?(rt-n.travel)*26e4:0);k.load=Math.max(0,z),!k.was&&this.air>.25&&(this.landed=Math.max(this.landed||0,-Et===0?0:Math.abs(this.v.dot(k.n))))}for(let[it,k]of[[0,1],[2,3]]){let Q=(this.w[it].x-this.w[k].x)*n.arb;this.w[it].on&&(this.w[it].load=Math.max(0,this.w[it].load+Q)),this.w[k].on&&(this.w[k].load=Math.max(0,this.w[k].load-Q))}this.air=I?I>1?0:this.air:this.air+t,I&&(this.lastAir=this.air);for(let it=0;it<4;it++){let k=this.w[it],Q=k.front?this.steer:0;if(!k.on){k.slip*=1-t*6;let Dt=!k.front&&e.throttle>0?60:h;k.spin+=(Dt*(e.hand&&!k.front?0:1)-k.spin)*t*2,k.ang+=k.spin/this.r*t;continue}let tt=k.n,gt=i.b.copy(s).multiplyScalar(Math.cos(Q)).addScaledVector(a,Math.sin(Q));gt.addScaledVector(tt,-gt.dot(tt)).normalize();let bt=i.c.crossVectors(tt,gt),re=i.d.copy(k.arm).addScaledVector(o,-this.cg+0);k.at.copy(this.pos).add(re);let ee=i.e.crossVectors(this.om,re).add(this.v),Xt=ee.dot(gt),et=ee.dot(bt),rt=n.mu[k.kind]*(this.flat?.6:1)*(k.front?1:n.rearGrip)*(1-fn((k.load-4200)/6e4,0,.16)),Et=k.load,z=rt*Et,O=n.mass/4,J=(k.front?1-n.rearDrive:n.rearDrive)*C/2;D>0&&(J-=Math.sign(Xt)*Math.min(D*n.brake*(k.front?.62:.38)/2,Math.abs(Xt)*O/t*.5)),J-=fn(Xt*14,-90,90)+(k.kind===2?fn(Xt*22,-330,330):0);let dt=0;e.hand&&!k.front&&(J=-Math.sign(Xt)*Math.min(z*.75,Math.abs(Xt)*O/t*.5),dt=1);let F=Math.atan2(et,Math.abs(Xt)+.8),lt=k.kind===0?11.5:7.5,jt=-z*Math.sin(1.42*Math.atan(lt*F)),_t=Math.abs(et)*O/t*.42;jt=fn(jt,-_t,_t),dt&&(jt*=.42);let ne=Math.abs(J)/Math.max(1,z),fe=0;if(ne>.92){fe=fn((ne-.92)*1.4,0,1);let Dt=e.hand?1:.94;J=Math.sign(J)*z*Dt}let Qt=Math.sqrt(Math.max(.1,1-Math.pow(Math.min(1,Math.abs(J)/Math.max(1,z)),2)));jt=fn(jt,-z*Qt,z*Qt),k.slip=fn(Math.max(fe*(h<25||dt?1:.5),dt*(h>2?1:0),Hp((Math.abs(F)-.13)/.22)*Hp(p/7),D>.85&&ne>.9?.5:0),0,1),k.lat=F;let kt=dt?0:C>0?Xt+fe*16:Xt;k.spin+=(kt-k.spin)*Math.min(1,t*26),k.ang+=k.spin/this.r*t;let se=i.a.copy(tt).multiplyScalar(Et).addScaledVector(gt,J).addScaledVector(bt,jt);c.add(se);let B=re.clone();B.y*=(Math.hypot(J,jt)>0,1),l.add(B.cross(se))}if(c.addScaledVector(this.v,-n.drag*p*(1-.35*(this.boost||0))),this.boost&&I&&c.addScaledVector(s,this.boost*n.mass*4.6),this.flat&&I&&c.addScaledVector(this.v,-n.mass*.1),I&&c.addScaledVector(o,-n.down*p*p),I>1){let it=this.om.dot(o);l.addScaledVector(o,-it*900-(p>8?it*1500*n.assist:0))}else{l.addScaledVector(a,(e.throttle-e.brake)*-420),l.addScaledVector(this.om,-700);let it=i.c.set(o.z,0,-o.x);l.addScaledVector(i.c.crossVectors(o,Te.DEFAULT_UP),1500)}for(let[it,k,Q]of[[.95,-.2,2.1],[-.95,-.2,2.1],[.95,-.2,-2.1],[-.95,-.2,-2.1],[.62,.74,.3],[-.62,.74,.3],[.62,.7,-.9],[-.62,.7,-.9]]){let tt=i.a.set(it,k,Q).applyQuaternion(this.q),gt=this.pos.y+tt.y,bt=(this.g.yref=this.pos.y,this.g.height(this.pos.x+tt.x,this.pos.z+tt.z)),re=bt-gt;if(re>0){let ee=i.b.crossVectors(this.om,tt).add(this.v),Xt=ee.y,et=fn(re*13e4-Xt*9e3,0,9e4),rt=i.c.set(ee.x,0,ee.z),Et=rt.length(),z=Et>.1?Math.min(et*.5,Et*2600)/Et:0,O=i.d.set(-rt.x*z,et,-rt.z*z);c.add(O),l.add(tt.clone().cross(O)),(Xt<-3.2||Et>6&&re>.02)&&(this.scrape={at:tt.clone().add(this.pos),hard:-Xt,kind:this.surf.kind})}}this.v.addScaledVector(c,t/n.mass);let R=i.qi.copy(this.q).invert(),U=l.applyQuaternion(R),V=i.a.copy(this.om).applyQuaternion(R);V.x+=t*(U.x-(n.Iz-n.Iy)*V.y*V.z)/n.Ix,V.y+=t*(U.y-(n.Ix-n.Iz)*V.z*V.x)/n.Iy,V.z+=t*(U.z-(n.Iy-n.Ix)*V.x*V.y)/n.Iz,V.clampLength(0,9),this.om.copy(V).applyQuaternion(this.q),this.pos.addScaledVector(this.v,t);let W=this.om.length();W>1e-5&&this.q.premultiply(i.dq.setFromAxisAngle(i.b.copy(this.om).divideScalar(W),W*t)).normalize(),I>2&&e.throttle<.02&&e.brake<.02&&p<.25&&this.v.multiplyScalar(1-t*6)}bump(t,e,n,i,s,a,o,c,l=1e9,u=0,f=0){let h=t-this.pos.x,p=e-this.pos.z,g=this.om.y,x=this.v.x+g*p-u,d=this.v.z-g*h-f,m=x*n+d*i;if(this.pos.x+=n*o,this.pos.z+=i*o,m>=0)return 0;let v=Di.mass,y=Di.Iy*1.15,b=p*n-h*i,_=1/v+1/l+b*b/y,w=-(1+s)*m/_,S=-i,M=n,E=x*S+d*M,A=p*S-h*M,C=fn(-E/(1/v+1/l+A*A/y),-a*w,a*w),D=n*w+S*C,I=i*w+M*C;this.v.x+=D/v,this.v.z+=I/v,this.om.y+=(p*D-h*I)/y;let R=-m;if(l>5e3&&R>3){this.v.y+=Math.min(1.1,R*.04);let U=new He(h,0,p).normalize();this.om.addScaledVector(new He(U.z,0,-U.x),Math.min(.6,R*.028))}return this.hits.push({x:t,z:e,nx:n,nz:i,imp:R,kind:c,slide:Math.abs(E)}),w}collide(t,e,n){let i=Math.atan2(2*(this.q.x*this.q.z+this.q.w*this.q.y),1-2*(this.q.x*this.q.x+this.q.y*this.q.y)),s=Math.sin(i),a=Math.cos(i),o=.98,c=2.28,l=(f,h,p)=>{let g=f-this.pos.x,x=h-this.pos.z,d=g*a-x*s,m=g*s+x*a,v=fn(d,-o,o),y=fn(m,-c,c),b=d-v,_=m-y,w=Math.hypot(b,_);return w>=p?null:(w<1e-4?(o-Math.abs(d)<c-Math.abs(m)?(b=Math.sign(d)||1,_=0):(b=0,_=Math.sign(m)||1),w=0):(b/=w,_/=w),{x:this.pos.x+v*a+y*s,z:this.pos.z-v*s+y*a,nx:-(b*a+_*s),nz:-(-b*s+_*a),pen:p-w})};this.touch=l;for(let f of t){if(this.pos.y-.5>f.top||Math.abs(f.x-this.pos.x)>7||Math.abs(f.z-this.pos.z)>7)continue;let h=l(f.x,f.z,f.r);h&&this.bump(h.x,h.z,h.nx,h.nz,.16,.45,h.pen,f.kind===4?"rock":"tree")}for(let f of e){let h=l(f.x,f.z,f.r*.62);if(h&&this.pos.y-.5<f.y+1.2){let p=this.speed;if(p<1.5)continue;let g=Math.min(.12,f.m/Di.mass*.9);this.hits.push({x:h.x,z:h.z,nx:h.nx,nz:h.nz,imp:Math.min(4,p*.12),kind:"prop",o:f}),f.hit=[this.v.x*(.75+Math.random()*.5)-h.nx*1.5,1.6+p*(.09+Math.random()*.1),this.v.z*(.75+Math.random()*.5)-h.nz*1.5],this.v.multiplyScalar(1-g)}}if(this.g.walls){this.yaw=i,this.g.yref=this.pos.y,this.g.walls(this,l);return}let u=this.g;for(let f of[c,0,-c])for(let h of[-1,1]){let p=this.pos.x+h*o*a+f*s,g=this.pos.z-h*o*s+f*a,x=u.road(p,g,this._rr||(this._rr={}));if(!x)continue;let d=Math.sign(x.d);if(Math.abs(x.d)>ua&&Math.abs(x.d)<ua+2.2&&u.railAt(x.i,d)&&this.pos.y-x.y<1.35){let m=x.uz*d,v=-x.ux*d;this.bump(p,g,m,v,.12,.16,(Math.abs(x.d)-ua)*.8,"rail")}}}},Hp=r=>(r=fn(r,0,1),r*r*(3-2*r)),pr={ember:["#c8390a","#0c0c0e"],cobalt:["#0a3fb8","#0b0c10"],lime:["#6fae12","#0c0d0b"],pearl:["#c9ccd2","#121316"],violet:["#4a1590","#0d0b10"]},Gp={hood:/^BodyHood/,doorR:/^(BodyDoorR|InteriorDoorR)/,doorL:/^(BodyDoorL|InteriorDoorL)/,w0:/^WheelFrontL/,w1:/^WheelFrontR/,w2:/^WheelRearL/,w3:/^WheelRearR/},Mo=class{constructor(t,{paint:e="ember",player:n=!0,fine:i=2}={}){this.player=n,this.root=new Ee,this.mats=this.materials(e);let s={};t.scene.updateMatrixWorld(!0);let a=new He,o=new pe,c=rf,l=(d,m)=>Math.abs(d)<c.well&&(m<c.zf+.6&&m>c.zf-.46||m<c.zr+.4&&m>c.zr-.19);t.scene.traverse(d=>{if(!d.isMesh)return;let m=d.name,v=d,y=[];for(;v;)y.push(v.name),v=v.parent;if(n&&y.some(R=>/^(InteriorFloor|InteriorFloor_\d+|Engine)$/.test(R||"")))return;let b=n&&y.some(R=>/^BodyUnderside/.test(R||""))&&!y.some(R=>/^(Interior|Wheel|BodyDoor|BodyHood|BodyP|BodyR|BodyT|BodyW)/.test(R||"")),_=n&&y.some(R=>/^Interior/.test(R||"")),w="body";for(let R in Gp)y.some(U=>Gp[R].test(U||""))&&(w=R);let S=this.classify(d.material.name||"",m,w),M=(s[w]||={})[S]||={P:[],N:[],U:[],I:[]},E=d.geometry.attributes.position,A=d.geometry.attributes.normal,C=d.geometry.attributes.uv,D=M.P.length/3;o.getNormalMatrix(d.matrixWorld);for(let R=0;R<E.count;R++)a.fromBufferAttribute(E,R).applyMatrix4(d.matrixWorld),M.P.push(a.x,a.y,a.z),a.fromBufferAttribute(A,R).applyMatrix3(o).normalize(),M.N.push(a.x,a.y,a.z),M.U.push(C?C.getX(R):0,C?C.getY(R):0);if(_)for(let R=D*3;R<M.P.length;R+=3){let U=M.P[R],V=M.P[R+2],W=l(U,V)?c.bay+.014:Math.abs(U)<.28&&V>c.zr+.3&&V<c.zf-.4?c.floor+c.tunnel+.012:c.floor+.02;Math.abs(U)<c.w&&M.P[R+1]<W&&(M.P[R+1]=W)}let I=d.geometry.index;for(let R=0;R<I.count;R+=3){let U=[0,1,2].map(V=>I.getX(R+V)+D);b&&(U.some(V=>M.P[V*3+1]<.18)||U.every(V=>Math.abs(M.P[V*3])<c.well-.06))||M.I.push(...U)}});for(let d=0;d<4;d++){let m=s["w"+d],v=m?.tire;if(!v)continue;let y=0,b=0,_=v.P.length/3,w=0,S=0,M=0;for(let D=0;D<v.P.length;D+=3)y+=v.P[D]/_,b+=v.P[D+2]/_;for(let D=0;D<v.P.length;D+=3){let I=v.P[D]-y,R=v.P[D+2]-b;w+=I*I,S+=I*R,M+=R*R}let E=.5*Math.atan2(2*S,M-w),A=Math.cos(-E),C=Math.sin(-E);if((this.was||=[]).push(+(E*57.3).toFixed(1)),!(Math.abs(E)<.002))for(let D in m){let I=m[D];for(let R=0;R<I.P.length;R+=3){let U=I.P[R]-y,V=I.P[R+2]-b;I.P[R]=y+U*A+V*C,I.P[R+2]=b-U*C+V*A;let W=I.N[R],it=I.N[R+2];I.N[R]=W*A+it*C,I.N[R+2]=-W*C+it*A}}}let u=new Un;for(let d in s.body){let m=s.body[d].P;for(let v=0;v<m.length;v+=3)u.expandByPoint(a.set(m[v],m[v+1],m[v+2]))}this.box=u;let f=d=>{let m=new Un;for(let v in s[d]){let y=s[d][v].P;for(let b=0;b<y.length;b+=3)m.expandByPoint(a.set(y[b],y[b+1],y[b+2]))}return m};this.wheelC=[0,1,2,3].map(d=>f("w"+d).getCenter(new He)),this.radius=(()=>{let d=f("w2");return(d.max.y-d.min.y)/2})();let h=f("hood"),p=f("doorL"),g=f("doorR"),x={hood:new He(0,h.max.y-.02,h.min.z),doorL:new He(p.getCenter(new He).x>0?p.max.x-.12:p.min.x+.12,.6,p.max.z-.05),doorR:new He(g.getCenter(new He).x>0?g.max.x-.12:g.min.x+.12,.6,g.max.z-.05)};this.wheelC.forEach((d,m)=>x["w"+m]=d),this.parts={},this.soft=[];for(let d in s){let m=new Ee,v=x[d]||new He;m.position.copy(v),this.root.add(m),this.parts[d]=m;for(let y in s[d]){let b=s[d][y],_=new ue,w=new Float32Array(b.P),S=new Float32Array(w);for(let E=0;E<w.length;E+=3)w[E]-=v.x,w[E+1]-=v.y,w[E+2]-=v.z;if(_.setAttribute("position",new Pt(w,3)),_.setAttribute("normal",new Pt(new Float32Array(b.N),3)),_.setAttribute("uv",new Pt(new Float32Array(b.U),2)),_.setIndex(b.I),/paint|glass/.test(y)&&_.setAttribute("aWear",new Pt(new Float32Array(w.length/3),1)),y==="tire"){_.computeBoundingBox();let E=_.boundingBox,A=(E.min.x+E.max.x)/2,C=(E.max.x-E.min.x)/2,D=(E.max.y-E.min.y)/2,I=new Float32Array(w.length/3*4);for(let R=0,U=0;R<w.length;R+=3,U+=4)I[U]=(w[R]-A)/C,I[U+1]=w[R+1]/D,I[U+2]=w[R+2]/D,I[U+3]=D;_.setAttribute("aT",new Pt(I,4))}let M=new oe(_,this.mats[y]);M.castShadow=y!=="glass",M.receiveShadow=y!=="glass",y==="glass"&&(M.renderOrder=3),m.add(M),/^w\d/.test(d)||this.soft.push({geo:_,rest:S,nrm:new Float32Array(b.N),p:v,wear:_.attributes.aWear})}}n&&(this.under=new oe(pa(rf,i),this.uMat=ma(!0)),this.under.receiveShadow=!0,this.root.add(this.under)),this.dents=[],this.loose={hood:0,doorL:0,doorR:0},this.ang={hood:0,doorL:0,doorR:0},this.av={hood:0,doorL:0,doorR:0},this.damage=0,this.spinner=this.wheelC.map((d,m)=>{let v=new Ee,y=this.parts["w"+m],b=[...y.children];y.add(v);for(let _ of b)_.material!==this.mats.caliper&&v.add(_);return v})}classify(t,e,n){return/^w\d/.test(n)?/Tire/.test(t)?"tire":/Brake$/.test(t)?"caliper":/Disc/.test(t)?"disc":/Rim2/.test(t)?"rim":"rimDark":/Glass/.test(t)?"glass":/Paint 1/.test(t)?"paint1":/Paint 2/.test(t)?"paint2":/Brakelight/.test(t)?"tail":/Headlight/.test(t)?"head":/Signal/.test(t)?"signal":/Interior 3/.test(t)?"leather":/Mirror/.test(t)?"mirror":/Hardware|Mechanical/.test(t)?"metal":/Dashboard/.test(t)?"dash":"trim"}materials(t){let e=o=>new ge(o),n=o=>new On(o),[i,s]=pr[t],a={paint1:n({color:i,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25}),paint2:n({color:s,metalness:.4,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15}),glass:n({color:658704,metalness:0,roughness:.02,transparent:!0,opacity:.62,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:0,depthWrite:!1,...this.player?{blending:Qr,blendSrcAlpha:Ns,blendDstAlpha:Ns}:{}}),tail:e({color:2228738,emissive:16716296,emissiveIntensity:1.4,roughness:.3}),head:e({color:3355443,emissive:16774368,emissiveIntensity:2.6,roughness:.2}),signal:e({color:3806208,emissive:16742928,emissiveIntensity:.35,roughness:.3}),trim:e({color:723724,roughness:.55,metalness:.1}),metal:e({color:5593180,metalness:.85,roughness:.4}),leather:e({color:5904912,roughness:.55}),mirror:e({color:16777215,metalness:1,roughness:.03}),dash:e({color:328965,emissive:8960255,emissiveIntensity:.2,roughness:.5}),tire:e({color:921103,roughness:.88}),rim:e({color:12106946,metalness:1,roughness:.22,envMapIntensity:1.2}),rimDark:e({color:789517,metalness:.6,roughness:.35}),disc:e({color:7829884,metalness:1,roughness:.38}),caliper:e({color:i,roughness:.35,metalness:.2})};for(let o of["paint1","paint2"])rn(a[o],"paint",c=>{c.vertexShader=vt(vt(c.vertexShader,"#include <common>","attribute float aWear; varying float vWear; varying vec3 vO;"),"#include <begin_vertex>","vWear = aWear; vO = position;");let l=vt(c.fragmentShader,"#include <common>","varying float vWear; varying vec3 vO; float wS = 0.0; float wh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float wn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }");l=vt(l,"#include <map_fragment>","float wPx = length(fwidth(vO)); if (vWear > 0.01) { float f0 = 1.0 - smoothstep(0.007, 0.02, wPx), f1 = 1.0 - smoothstep(0.003, 0.009, wPx), st = 0.5 + (wn3(vO * vec3(5.0, 58.0, 4.0)) - 0.5) * 0.62 * f0 + (wn3(vO * vec3(10.0, 126.0, 8.0)) - 0.5) * 0.4 * f1, ch = wn3(vO * vec3(16.0, 24.0, 16.0)); float scr = smoothstep(0.60, 0.76, st + vWear * 0.16 - 0.05) * smoothstep(0.12, 0.6, vWear), bare = smoothstep(0.84, 1.06, vWear * 0.84 + (ch - 0.5) * 0.6); wS = clamp(max(scr * 0.45, bare), 0.0, 1.0); diffuseColor.rgb *= 1.0 - 0.26 * vWear; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.08, 0.078), scr * 0.6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.17, 0.175), bare * 0.85); }"),l=vt(l,"#include <roughnessmap_fragment>","roughnessFactor = mix(roughnessFactor, 0.62, wS);"),l=vt(l,"#include <lights_physical_fragment>","material.clearcoat *= 1.0 - wS;"),c.fragmentShader=l});if(rn(a.glass,"glass",o=>{o.vertexShader=vt(vt(o.vertexShader,"#include <common>","attribute float aWear; varying float vWear; varying vec3 vO;"),"#include <begin_vertex>","vWear = aWear; vO = position;");let c=vt(o.fragmentShader,"#include <common>","varying float vWear; varying vec3 vO; vec2 gh(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }");c=vt(c,"#include <map_fragment>","if (vWear > 0.12) { vec2 q = vec2(vO.x + vO.z * 0.35, vO.y * 1.4 + vO.z * 0.8) * 9.0; vec2 n = floor(q), r = fract(q); float a = 9.0, b = 9.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j); float d = length(g + gh(n + g) - r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } float e = 1.0 - smoothstep(0.0, 0.05, b - a); float k = e * smoothstep(0.12, 0.45, vWear); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.82), k); diffuseColor.a = max(diffuseColor.a, k * 0.95); }"),c=vt(c,"#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(0.62));
#include <opaque_fragment>`),o.fragmentShader=c}),this.uSp={value:0},rn(a.tire,"tread",o=>{o.uniforms.uSp=this.uSp,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; varying vec4 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aT;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT; uniform float uSp;`).replace("#include <map_fragment>",`
      { float r = length(vT.yz), u = vT.x, au = abs(u), px = length(fwidth(vT.yz)) * vT.w, pu = fwidth(u); float tread = smoothstep(0.945, 0.965, r), fine = (1.0 - smoothstep(0.004, 0.012, px)) * (1.0 - smoothstep(2.0, 10.0, uSp)), th = atan(vT.z, vT.y) / 6.2831853 * 62.0;
        float gw = 0.045 + pu, g = max(1.0 - smoothstep(gw * 0.6, gw, abs(au - 0.17)), 1.0 - smoothstep(gw * 0.6, gw, abs(au - 0.52))); float a = abs(fract(th + sign(u) * au * 0.9) - 0.5), b = abs(fract(th * 1.0 + 0.5 + u * 1.7) - 0.5);
        float lat = au > 0.55 ? 1.0 - smoothstep(0.05, 0.09, a) : (au > 0.2 ? 1.0 - smoothstep(0.035, 0.065, b) : 0.0); float cut = max(g, lat * fine) * tread; float ring = (1.0 - tread) * (1.0 - smoothstep(0.004, 0.010 + px * 2.0, min(abs(r - 0.90), abs(r - 0.79))));
        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1.0, 1.9, tread), diffuseColor.rgb * 0.22, cut) + ring * 0.012; }`)}),this.player)for(let o in a)o!=="glass"&&rn(a[o],"mask",c=>{c.fragmentShader=c.fragmentShader.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")});return a}setPaint(t){this.mats.paint1.color.set(pr[t][0]),this.mats.paint2.color.set(pr[t][1]),this.mats.caliper.color.set(pr[t][0])}repair(){this.dents.length=0,this.damage=0;for(let t in this.loose)this.loose[t]=this.ang[t]=this.av[t]=0;for(let t of this.soft){let e=t.geo.attributes.position,n=t.geo.attributes.normal;for(let i=0;i<e.count;i++)e.setXYZ(i,t.rest[i*3]-t.p.x,t.rest[i*3+1]-t.p.y,t.rest[i*3+2]-t.p.z);n.array.set(t.nrm),t.wear?.array.fill(0),e.needsUpdate=n.needsUpdate=!0,t.wear&&(t.wear.needsUpdate=!0)}}field(t,e,n,i){let s=0,a=0,o=0,c=0;for(let f of this.dents){let h=(t-f.x)/f.rx,p=(e-f.y)/f.ry,g=(n-f.z)/f.rz,x=h*h+p*p+g*g;if(x>=1)continue;let d=(1-x)*(1-x),m=Math.abs(((t*f.k1+e*2.7+n*f.k2+f.ph)%1+1)%1-.5)*2,v=Math.abs(((t*f.k2*2.1-e*4.3+n*f.k1*1.8)%1+1)%1-.5)*2,y=f.dep*d*(.62+.38*m+.2*(v-.5));s+=f.nx*y,o+=f.nz*y,a+=f.dep*(e>.62?.42:-.12)*d*(1-d)*2*m,c=Math.max(c,Math.min(1,d*f.wear*(.7+.5*m)))}let l=Math.hypot(s,a,o),u=l>.42?.42/l:1;return i[0]=s*u,i[1]=a*u,i[2]=o*u,c}dent(t,e,n,i,s,a){let o=fn((s-1.2)/15,0,1);if(o<=0)return;let c=Math.random,l=Math.abs(n)>Math.abs(i)*1.2,u=a==="tree";if(this.damage+=o,this.dents.length>10){let y=this.dents.reduce((b,_,w,S)=>_.dep<S[b].dep?w:b,0);if(this.dents[y].dep>o*.4)return;this.dents.splice(y,1)}if(this.dents.push({x:t,z:e,y:a==="rail"?.58:.55+c()*.2,nx:n,nz:i,dep:(.05+.36*o)*(l?.62:1),rx:u&&!l?.55:l?.6:1,ry:u?.9:.55,rz:l?a==="rail"?1.7:1.05:1.15,wear:.45+.75*o,k1:2+c()*1.6,k2:1.6+c()*1.3,ph:c()}),!l&&e>0&&o>.28&&(this.loose.hood=Math.max(this.loose.hood,fn(o*1.5,0,1))),l&&o>.3&&Math.abs(e)<1.4){let y=t>0?this.parts.doorL.position.x>0?"doorL":"doorR":this.parts.doorL.position.x>0?"doorR":"doorL";this.loose[y]=Math.max(this.loose[y],o)}if(o>.75)for(let y in this.loose)this.loose[y]=Math.max(this.loose[y],.5);let f=this.dents[this.dents.length-1],h=[0,0,0],p=[0,0,0],g=[0,0,0],x=new He,d=new He,m=new He,v=.03;for(let y of this.soft){let b=!1,_=y.geo.attributes.position,w=y.geo.attributes.normal;for(let S=0;S<_.count;S++){let M=S*3,E=y.rest[M],A=y.rest[M+1],C=y.rest[M+2],D=(E-f.x)/f.rx,I=(A-f.y)/f.ry,R=(C-f.z)/f.rz;if(D*D+I*I+R*R>=1)continue;b=!0;let U=this.field(E,A,C,h);_.setXYZ(S,E+h[0]-y.p.x,A+h[1]-y.p.y,C+h[2]-y.p.z),x.fromArray(y.nrm,M),d.set(Math.abs(x.y)<.9?0:1,Math.abs(x.y)<.9?1:0,0).cross(x).normalize(),m.crossVectors(x,d),this.field(E+d.x*v,A+d.y*v,C+d.z*v,p),this.field(E+m.x*v,A+m.y*v,C+m.z*v,g),d.set(d.x+(p[0]-h[0])/v,d.y+(p[1]-h[1])/v,d.z+(p[2]-h[2])/v),m.set(m.x+(g[0]-h[0])/v,m.y+(g[1]-h[1])/v,m.z+(g[2]-h[2])/v),x.crossVectors(d,m).normalize(),w.setXYZ(S,x.x,x.y,x.z),y.wear?.setX(S,U)}b&&(_.needsUpdate=w.needsUpdate=!0,y.wear&&(y.wear.needsUpdate=!0))}}update(t,e,n,i){this.root.position.copy(e.pos).addScaledVector(new He(0,1,0).applyQuaternion(e.q),-e.cg),this.root.quaternion.copy(e.q);let s=e.w;for(let l=0;l<4;l++){let u=s[l],f=this.parts["w"+l],h=u.on?u.x-.055:-.075;this.uMat?.userData.tr.value.setComponent(l,h),f.position.y=this.wheelC[l].y+h,f.rotation.set(0,u.front?e.steer*.84:0,0),this.spinner[l].rotation.x=u.ang}this.uSp.value=Math.abs(e.speed),this.mats.tail.emissiveIntensity=n?9:1.4;let a=e.speed;for(let l in this.loose){let u=this.loose[l];if(!u)continue;let f=Math.min(1,a/32),h=e.t*21,p=l==="hood"?.03+u*(.05+.15*f)+Math.sin(h)*.014*f:u*(.14+.4*(1-f))+Math.sin(h*.7)*.04;this.av[l]+=((p+fn(l==="hood"?0:i*.05,-.25,.5)-this.ang[l])*90-this.av[l]*9)*t,this.ang[l]+=this.av[l]*t,this.ang[l]=fn(this.ang[l],0,l==="hood"?.3:1)}this.parts.hood.rotation.x=-this.ang.hood;let o=Math.sign(this.parts.doorL.position.x),c=Math.sign(this.parts.doorR.position.x);this.parts.doorL.rotation.y=-o*this.ang.doorL,this.parts.doorR.rotation.y=-c*this.ang.doorR}};var ga=Math.random,ai=(r,t)=>r+ga()*(t-r),kl=class{constructor(t,e){let n=this.max=e?90:220,i=new kn(1,1),s=new Yi;s.index=i.index,s.setAttribute("position",i.attributes.position),s.setAttribute("uv",i.attributes.uv),this.a=new hn(new Float32Array(n*4),4),this.b=new hn(new Float32Array(n*4),4),this.c=new hn(new Float32Array(n*3),3),s.setAttribute("iA",this.a),s.setAttribute("iB",this.b),s.setAttribute("iC",this.c),s.instanceCount=0,this.p=[],this.cloud=new oe(s,new yn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 iA, iB; attribute vec3 iC; varying vec2 vU; varying vec4 vB; varying vec3 vC; void main() { vU = uv - 0.5; vB = iB; vC = iC; vec4 m = viewMatrix * vec4(iA.xyz, 1.0); m.xy += position.xy * iA.w; gl_Position = projectionMatrix * m; }",fragmentShader:"varying vec2 vU; varying vec4 vB; varying vec3 vC; float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); } void main() { float c = cos(vB.y), s = sin(vB.y); vec2 q = mat2(c, -s, s, c) * vU + vB.z; float k = n(q * 4.0) * 0.55 + n(q * 9.0) * 0.3 + n(q * 19.0) * 0.15; float d = length(vU) * 2.0; float a = smoothstep(1.0, 0.15, d + (k - 0.5) * 0.9) * vB.x; if (a < 0.004) discard; float l = 0.72 + 0.45 * vU.y + 0.35 * (k - 0.5); gl_FragColor = vec4(vC * l, a); }"})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=6,t.add(this.cloud);let a=this.sm=260;this.sp=[];let o=new ue;this.sP=new Pt(new Float32Array(a*6),3),this.sC=new Pt(new Float32Array(a*6),3),o.setAttribute("position",this.sP),o.setAttribute("color",this.sC),o.setDrawRange(0,0),this.sparks=new ps(o,new qi({vertexColors:!0,blending:ar,transparent:!0,depthWrite:!1,fog:!1})),this.sparks.frustumCulled=!1,t.add(this.sparks);let c=this.dm=e?70:160;this.bits=[];let l=new Za(1,0);this.deb=new ti(l,new ge({roughness:.6,metalness:.2}),c),this.deb.setColorAt(0,new Vt),this.deb.count=0,this.deb.frustumCulled=!1,this.deb.castShadow=!0,t.add(this.deb);let u=this.K=e?300:620,f=rn(new Qn({color:328965,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:un}),"mark",h=>{h.vertexShader=vt(vt(h.vertexShader,"#include <common>","attribute float aA; varying float vA; varying vec2 vM;"),"#include <begin_vertex>","vA = aA; vM = position.xz;"),h.fragmentShader=vt(vt(h.fragmentShader,"#include <common>","varying float vA; varying vec2 vM;"),"#include <map_fragment>","diffuseColor.a *= clamp(vA, 0.0, 1.0) * 0.72 * (0.85 + 0.15 * sin(vM.x * 31.0) * sin(vM.y * 27.0));")});this.trk=[0,1,2,3].map(()=>{let h=new ue,p=new Float32Array(u*6),g=new Float32Array(u*2),x=[];for(let m=0;m<u;m++){let v=m*2,y=(m+1)%u*2;x.push(v,v+1,y,v+1,y+1,y)}h.setAttribute("position",new Pt(p,3)),h.setAttribute("aA",new Pt(g,1)),h.setIndex(x);let d=new oe(h,f);return d.frustumCulled=!1,d.renderOrder=1,t.add(d),{m:d,P:p,A:g,i:0,last:null}}),this.m4=new $t,this.q=new ze,this.e=new $n,this.v=new G,this.s=new G,this.col=new Vt}puff(t,e,n,i,s,a,o,c,l,u,f){this.p.length<this.max&&this.p.push({x:t,y:e,z:n,vx:i,vy:s,vz:a,size:o,grow:c,life:l,a:u,c:f,t:0,r:ga()*6.28,k:ga()*50})}spark(t,e,n,i,s,a,o=10){for(let c=0;c<o&&this.sp.length<this.sm;c++)this.sp.push({x:t,y:e,z:n,vx:i*ai(.3,1.1)+ai(-4,4),vy:s+ai(.5,5),vz:a*ai(.3,1.1)+ai(-4,4),t:0,life:ai(.3,.9)})}chunk(t,e,n,i,s,a,o,c,l=.06){for(let u=0;u<o&&this.bits.length<this.dm;u++)this.bits.push({x:t,y:e,z:n,vx:i*ai(.3,1)+ai(-4,4),vy:s+ai(1,6),vz:a*ai(.3,1)+ai(-4,4),rx:ga()*6,ry:ga()*6,w:ai(-14,14),s:l*ai(.5,1.8),c:c[ga()*c.length|0],t:0,life:ai(2,5)})}mark(t,e,n,i,s,a,o,c=.13){let l=this.trk[t],u=this.K;if(o<.06){l.last&&(l.A[l.i*2]=l.A[l.i*2+1]=0,l.m.geometry.attributes.aA.needsUpdate=!0,l.last=null);return}if(l.last&&Math.hypot(e-l.last[0],i-l.last[1])<.32)return;let f=!l.last||Math.hypot(e-l.last[0],i-l.last[1])>4;l.i=(l.i+1)%u;let h=l.i*6;l.P[h]=e-s*c,l.P[h+1]=n,l.P[h+2]=i-a*c,l.P[h+3]=e+s*c,l.P[h+4]=n,l.P[h+5]=i+a*c,l.A[l.i*2]=l.A[l.i*2+1]=f?0:o;let p=(l.i+1)%u;for(let x=0;x<6;x++)l.P[p*6+x]=l.P[h+x];l.A[p*2]=l.A[p*2+1]=0;let g=(l.i+2)%u;l.A[g*2]=l.A[g*2+1]=0,l.last=[e,i],l.m.geometry.attributes.position.needsUpdate=l.m.geometry.attributes.aA.needsUpdate=!0}update(t,e,n=[1.2,.7]){let i=0;this.p=this.p.filter(s=>(s.t+=t)<s.life);for(let s of this.p){let a=s.t/s.life,o=1-Math.min(.9,t*1.7);s.vx=s.vx*o+n[0]*t*.8,s.vz=s.vz*o+n[1]*t*.8,s.vy*=o,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,this.a.setXYZW(i,s.x,s.y,s.z,s.size+s.grow*Math.sqrt(a)),this.b.setXYZW(i,s.a*Math.min(1,a*7)*Math.pow(1-a,1.6),s.r+a*.5,s.k,0),this.c.setXYZ(i,...s.c),i++}this.cloud.geometry.instanceCount=i,this.cloud.visible=i>0,i&&(this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0),i=0,this.sp=this.sp.filter(s=>(s.t+=t)<s.life);for(let s of this.sp){s.vy-=14*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=e(s.x,s.z)+.02;s.y<a&&(s.y=a,s.vy*=-.35,s.vx*=.7,s.vz*=.7);let o=1-s.t/s.life;this.sP.setXYZ(i*2,s.x,s.y,s.z),this.sP.setXYZ(i*2+1,s.x-s.vx*.035,s.y-s.vy*.035,s.z-s.vz*.035),this.sC.setXYZ(i*2,5*o,2.6*o*o,.8*o*o*o),this.sC.setXYZ(i*2+1,1.4*o,.3*o,0),i++}this.sparks.geometry.setDrawRange(0,i*2),this.sparks.visible=i>0,i&&(this.sP.needsUpdate=this.sC.needsUpdate=!0),i=0,this.bits=this.bits.filter(s=>(s.t+=t)<s.life);for(let s of this.bits){if(!s.rest){s.vy-=9.8*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.rx+=s.w*t,s.ry+=s.w*.7*t;let o=e(s.x,s.z)+s.s*.4;s.y<o&&(s.y=o,s.vy*=-.3,s.vx*=.55,s.vz*=.55,s.w*=.5,Math.abs(s.vx)+Math.abs(s.vz)<.4&&(s.rest=1))}let a=s.s*Math.min(1,(s.life-s.t)*3);this.deb.setMatrixAt(i,this.m4.compose(this.v.set(s.x,s.y,s.z),this.q.setFromEuler(this.e.set(s.rx,s.ry,0)),this.s.set(a,a*.35,a))),this.deb.setColorAt(i,this.col.set(s.c)),i++}this.deb.count=i,i&&(this.deb.instanceMatrix.needsUpdate=!0,this.deb.instanceColor.needsUpdate=!0)}};var E1="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ol=class{constructor(t,{ao:e,msaa:n,blur:i}){this.r=t,this.ao=e,this.msaa=n,this.cam=new Ki(-1,1,1,-1,0,1),this.tri=new oe(new kn(2,2)),this.tri.frustumCulled=!1,this.sc=new Qs,this.sc.add(this.tri),this.prev=new $t,this.inv=new $t,this.vp=new $t;let s=(o,c,l={})=>new yn({vertexShader:E1,fragmentShader:o,uniforms:c,depthTest:!1,depthWrite:!1,...l}),a=o=>({value:o});this.down=s("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 o) { vec3 c = min(texture2D(t, vUv + o * px).rgb, vec3(24.0)); if (first > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.6, l) / (1.0 + l * 0.06); } return c; } void main() { gl_FragColor = vec4((g(vec2(-1, -1)) + g(vec2(1, -1)) + g(vec2(-1, 1)) + g(vec2(1, 1))) * 0.19 + g(vec2(0)) * 0.24, 1.0); }",{t:a(null),px:a(new ae),first:a(0)}),this.up=s("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main() { vec3 c = texture2D(t, vUv).rgb * 4.0; c += (texture2D(t, vUv + vec2(px.x, 0)).rgb + texture2D(t, vUv - vec2(px.x, 0)).rgb + texture2D(t, vUv + vec2(0, px.y)).rgb + texture2D(t, vUv - vec2(0, px.y)).rgb) * 2.0; c += texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + vec2(px.x, -px.y)).rgb + texture2D(t, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c / 16.0 * 0.85, 1.0); }",{t:a(null),px:a(new ae)},{blending:ar,transparent:!0}),this.aoM=s(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 iP; uniform vec2 px; uniform float pr;
      vec3 vp(vec2 u) { vec4 p = iP * vec4(vec3(u, texture2D(tD, u).r) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
      void main() { vec3 p = vp(vUv); if (-p.z > 120.0) { gl_FragColor = vec4(1.0); return; } vec3 n = normalize(cross(dFdx(p), dFdy(p))); float r0 = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) * 6.283, o = 0.0; float R = 0.75, sr = clamp(R * pr / -p.z, 3.0 * px.y, 0.09);
        for (int i = 0; i < 12; i++) { float f = (float(i) + 0.6) / 12.0, a = r0 + float(i) * 2.4; vec2 d = vec2(cos(a) * px.x / px.y, sin(a)) * sr * f; vec3 q = vp(vUv + d) - p; float l = length(q); o += max(0.0, dot(q, n) / l - 0.12) * smoothstep(R * 1.6, R * 0.3, l); }
        gl_FragColor = vec4(vec3(clamp(1.0 - o / 12.0 * 2.5, 0.0, 1.0)), 1.0); }`,{tD:a(null),iP:a(new $t),px:a(new ae),pr:a(1)}),this.fin=s(`varying vec2 vUv; uniform sampler2D tS, tD, tB, tA; uniform mat4 uI, uPv; uniform float uMb, uSp, uExp; uniform vec2 px;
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
        c = aces(c); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.14); c = mix(c, c * c * (3.0 - 2.0 * c), 0.22); c = pow(max(c, 0.0), vec3(1.0 / 2.2)); c += (fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) - 0.5) / 255.0; gl_FragColor = vec4(c, 1.0); }`,{tS:a(null),tD:a(null),tB:a(null),tA:a(null),uI:a(this.inv),uPv:a(this.prev),uMb:a(1),uSp:a(0),uExp:a(1),px:a(new ae)},{defines:{BLUR:i,...e?{AO:1}:{}}}),this.fin.toneMapped=!1}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e;for(let a of[this.rt,this.art,...this.mips||[]])a?.dispose();let n={type:An,minFilter:Ce,magFilter:Ce,depthBuffer:!1};this.rt=new Nn(t,e,{...n,depthBuffer:!0,samples:this.msaa,depthTexture:new Xi(t,e,ui)}),this.mips=[];let i=t,s=e;for(let a=0;a<6;a++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new Nn(i,s,n));this.ao&&(this.art=new Nn(t>>1,e>>1,{...n,type:Bn})),this.first=!0}pass(t,e,n=!0){this.tri.material=t;let i=this.r.autoClear;this.r.autoClear=n,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam),this.r.autoClear=i}render(t,e,n){let i=this.r;i.setRenderTarget(this.rt),i.render(t,e),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles};let s=this.mips;this.down.uniforms.first.value=1;let a=this.rt;for(let c=0;c<s.length;c++)this.down.uniforms.t.value=a.texture,this.down.uniforms.px.value.set(1/a.width,1/a.height),this.pass(this.down,s[c]),this.down.uniforms.first.value=0,a=s[c];for(let c=s.length-1;c>0;c--)this.up.uniforms.t.value=s[c].texture,this.up.uniforms.px.value.set(1/s[c].width,1/s[c].height),this.pass(this.up,s[c-1],!1);if(this.ao){let c=this.aoM.uniforms;c.tD.value=this.rt.depthTexture,c.iP.value.copy(e.projectionMatrixInverse),c.px.value.set(1/this.w,1/this.h),c.pr.value=e.projectionMatrix.elements[5]/2,this.pass(this.aoM,this.art)}this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),(this.first||this.cut)&&(this.prev.copy(this.vp),this.first=this.cut=!1),this.inv.copy(this.vp).invert();let o=this.fin.uniforms;o.tS.value=this.rt.texture,o.tD.value=this.rt.depthTexture,o.tB.value=s[0].texture,o.tA.value=this.art?.texture||null,o.px.value.set(1/this.w,1/this.h),o.uMb.value=Math.min(1,.0075/Math.max(.004,n)),this.pass(this.fin,null),this.prev.copy(this.vp)}};var Bl=class{constructor(t){this.url=t,this.ok=!1}async start(){if(this.ctx)return this.ctx.resume();let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);t.resume(),this.out=t.createGain(),this.out.gain.value=this.off?0:.8;let e=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,this.out.connect(e).connect(t.destination);let n=async v=>t.decodeAudioData(await(await fetch(this.url(v))).arrayBuffer()),[i,s,a,o,c,l,u]=await Promise.all(["engine_on.wav","engine_off.wav","squeal_loop.wav","crash_metal_1.mp3","crash_metal_2.mp3","crash_metal_3.mp3","crash_glass.mp3"].map(n));this.metal=[o,c,l],this.glass=u;let f=(v,y=this.out)=>{let b=t.createGain();return b.gain.value=v,b.connect(y),b},h=(v,y)=>{let b=t.createBufferSource();return b.buffer=v,b.loop=!0,b.connect(y),b.start(),b},p=(v,y,b,_)=>{let w=t.createBiquadFilter();return w.type=v,w.frequency.value=y,w.Q.value=b,w.connect(_),w},g=t.createBuffer(1,t.sampleRate*2,t.sampleRate),x=g.getChannelData(0);for(let v=0;v<x.length;v++)x[v]=Math.random()*2-1;this.eg=f(1),this.lp=p("lowpass",1800,.5,this.eg),this.gOn=f(0,this.lp),this.gOff=f(0,this.lp),this.sOn=h(i,this.gOn),this.sOff=h(s,this.gOff);let d=t.createWaveShaper(),m=new Float32Array(513);for(let v=0;v<513;v++)m[v]=Math.tanh((v/256-1)*2.6);d.curve=m,this.gEx=f(0,this.lp),d.connect(this.gEx),this.osc=[[.5,.55],[1,.8],[1.5,.3],[2,.42],[3,.2],[4,.12]].map(([v,y])=>{let b=t.createOscillator(),_=f(y*.5,d);return b.type=v<2?"sawtooth":"triangle",b.connect(_),b.start(),[b,v]}),this.gIn=f(0),this.fIn=p("bandpass",900,1.1,this.gIn),h(g,this.fIn),this.gW=f(0),this.fW=p("bandpass",420,.4,this.gW),h(g,this.fW),this.gR=f(0),this.fR=p("lowpass",260,.7,this.gR),h(g,this.fR),this.gGv=f(0),this.fG=p("bandpass",1900,.5,this.gGv),h(g,this.fG),this.gS=f(0),this.sS=h(a,this.gS),this.nb=g,this.sir=[0,1,2].map(v=>{let y=f(0),b=p("bandpass",1100,.6,y),_=t.createOscillator(),w=t.createOscillator(),S=f(.5,b);return _.type="square",w.type="sawtooth",_.connect(S),w.connect(S),_.start(),w.start(),{g:y,o:_,o2:w,ph:v*1.7}}),this.ok=!0}set(t,e,n=.05){t.setTargetAtTime(e,this.ctx.currentTime,n)}update(t,e,n,i,s,a){if(!this.ok)return;let o=t/7600,c=(u,f,h)=>this.set(u,f,h);c(this.sOn.playbackRate,.42+1.55*o,.03),c(this.sOff.playbackRate,.42+1.55*o,.03),c(this.gOn.gain,(.12+.4*e)*(.5+.5*o),.06),c(this.gOff.gain,.26*(1-e)*(.35+.65*o),.08);let l=t/60*4;for(let[u,f]of this.osc)c(u.frequency,l*f*.5,.02);c(this.gEx.gain,.035+.1*e*(.4+.6*o),.05),c(this.lp.frequency,700+5200*(e*.75+.25)*(.25+.75*o),.06),c(this.fIn.frequency,500+2600*o,.05),c(this.gIn.gain,.05*e*o*o,.06),c(this.gW.gain,Math.min(.26,n*n*45e-6),.15),c(this.fW.frequency,260+n*9,.2),c(this.gR.gain,a?0:Math.min(.3,n*.0065),.06),c(this.gGv.gain,a||s===0?0:Math.min(.16,n*.006),.06),c(this.gS.gain,s===0&&!a?Math.max(0,i-.25)*.34:0,.06),c(this.sS.playbackRate,.85+.25*i,.1)}sirens(t,e){this.ok&&this.sir.forEach((n,i)=>{let s=t[i];if(!s){this.set(n.g.gain,0,.3);return}let a=s[0]<24,o=a?.62+i*.05:4.1+i*.5;n.ph+=e/o;let c=n.ph%1,l=a?1-c:c<.55?Math.sin(c/.55*Math.PI/2):Math.cos((c-.55)/.45*Math.PI/2),u=(620+830*l)*(1+Math.max(-.12,Math.min(.12,s[1]/343)));this.set(n.o.frequency,u,.015),this.set(n.o2.frequency,u*1.004,.015),this.set(n.g.gain,Math.min(.085,2.4/(s[0]+14))*(i?.7:1),.12)})}hit(t,e){if(!this.ok)return;let n=this.ctx.currentTime,i=(l,u,f)=>{let h=this.ctx.createBufferSource(),p=this.ctx.createGain();h.buffer=l,h.playbackRate.value=f,p.gain.value=u,h.connect(p).connect(this.out),h.start()},s=Math.min(1,t/14);if(e==="prop"){i(this.metal[Math.random()*3|0],.16,1.5+Math.random()*.5);return}i(this.metal[Math.random()*3|0],.25+.65*s,.72+Math.random()*.3),s>.35&&(i(this.metal[Math.random()*3|0],.5*s,.5+Math.random()*.15),i(this.glass,.55*s,.9+Math.random()*.2));let a=this.ctx.createBufferSource(),o=this.ctx.createGain(),c=this.ctx.createBiquadFilter();a.buffer=this.nb,c.type="lowpass",c.frequency.value=130,o.gain.setValueAtTime(1.3*s,n),o.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(c).connect(o).connect(this.out),a.start(n,Math.random(),.4)}shift(t){if(!this.ok||!t)return;let e=this.ctx.currentTime,n=this.ctx.createBufferSource(),i=this.ctx.createGain(),s=this.ctx.createBiquadFilter();n.buffer=this.nb,s.type="bandpass",s.frequency.value=520,s.Q.value=.8,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.3,e+.015),i.gain.exponentialRampToValueAtTime(.001,e+.14),n.connect(s).connect(i).connect(this.out),n.start(e,Math.random(),.2)}mute(t){this.m=t,this.ok&&this.set(this.out.gain,t||this.off?0:.8,.08)}quiet(t){this.off=t,this.mute(this.m)}};var fi={ONE:1,LINK:2,BRIDGE:4,ROUND:8,DRIVE:16,TUNNEL:32},mr=(r,t,e)=>r<t?t:r>e?e:r,T1=r=>r<=0?0:r>=1?1:r*r*(3-2*r),Vp=[13,12,9,8,8,6,6,6,3.5],A1=[400,200,120,60,25,6,5,4,.6];function Wp(r){let t=new DataView(r).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,t))),n=4+t,i=(E,A)=>{let[C,D]=e.s[E];return new A(r.slice(n+C,n+C+D))},s=i("dem",Int16Array),a=257,o=new Float32Array(a*a),c=new Int32Array(a*a);for(let E=0;E<a;E++)for(let A=0;A<a;A++){let C=E*a+A;c[C]=s[C]+(A?c[C-1]:0)+(E?c[C-a]:0)-(A&&E?c[C-a-1]:0),(A||E)&&(c[C]=c[C]<<16>>16),c[C]&=65535,o[C]=e.base+c[C]/32}let l=i("pm",Uint8Array),u=new DataView(l.buffer),f=e.np,h={n:f,a:new Uint32Array(f),b:new Uint32Array(f),name:new Uint16Array(f),len:new Uint16Array(f),at:new Uint32Array(f+1),c:new Uint8Array(f),lanes:new Uint8Array(f),f:new Uint8Array(f),hw:new Float32Array(f),mph:new Uint8Array(f)},p=0;for(let E=0;E<f;E++){let A=E*18;h.a[E]=u.getUint32(A,!0),h.b[E]=u.getUint32(A+4,!0),h.name[E]=u.getUint16(A+8,!0),h.len[E]=u.getUint16(A+10,!0),h.c[E]=u.getUint8(A+12),h.lanes[E]=u.getUint8(A+13),h.f[E]=u.getUint8(A+14),h.hw[E]=u.getUint8(A+15)/10,h.mph[E]=u.getUint8(A+16),h.at[E]=p,p+=h.len[E]}h.at[f]=p;let g=i("pts",Int16Array),x=new Float64Array(p),d=new Float64Array(p),m=new Float64Array(p),v=new Uint16Array(p),y=0;for(let[E,A]of[[x,e.ox],[d,e.oz],[m,e.base]])for(let C=0;C<f;C++){let D=g[y++]*3e4+g[y++],I=h.at[C];E[I]=A+D/100;for(let R=1;R<h.len[C];R++)D+=g[y++],E[I+R]=A+D/100}for(let E=0;E<f;E++)for(let A=h.at[E];A<h.at[E+1];A++)v[A]=E;let b=new DataView(i("sm",Uint8Array).buffer),_=[];for(let E=0;E<e.ns;E++){let A=E*10;_.push({x:e.ox+b.getUint16(A,!0)/16,z:e.oz+b.getUint16(A+2,!0)/16,w:b.getUint8(A+4)/4,d:b.getUint8(A+5)/4,a:b.getUint8(A+6)/256*Math.PI*2,h:b.getUint8(A+7)/8,k:b.getUint8(A+8),fill:b.getUint8(A+9)/255})}let w=new DataView(i("bm",Uint8Array).buffer),S=i("bp",Int16Array),M=[];y=0;for(let E=0;E<e.nb;E++){let A=w.getUint8(E*4+3),C=[];for(let R=0;R<A;R++)C.push([e.ox+S[y++]/8,e.oz+S[y++]/8]);let D=0,I=0;for(let R of C)D+=R[0]/A,I+=R[1]/A;M.push({x:D,z:I,p:C,h:w.getUint16(E*4,!0)/10,k:w.getUint8(E*4+2)})}return{ox:e.ox,oz:e.oz,base:e.base,names:e.names,dem:o,land:i("land",Uint8Array),paved:i("paved",Uint8Array),P:h,X:x,Z:d,Y:m,own:v,small:_,big:M,wv:i("wv",Int16Array),wi:e.w32?i("wi",Uint32Array):i("wi",Uint16Array)}}var Hl=class{constructor(t,e){this.gx=t,this.gz=e,this.slots=[],this.sq=new Map,this.cells=new Map,this.walls=new Map,this.nodes=new Map,this.list=[],this.decks=[]}sk(t,e){return Math.floor((t-this.gx)/2048)*1e3+Math.floor((e-this.gz)/2048)}ck(t,e){return Math.floor((t-this.gx)/32+64)*8192+Math.floor((e-this.gz)/32+64)}add(t){let e=this.slots.indexOf(null);e<0&&(e=this.slots.length,this.slots.push(null)),this.slots[e]=t,t.slot=e,t.key=this.sk(t.ox+1,t.oz+1),this.sq.set(t.key,t),t.mine=new Set,t.wmine=new Set,t.nmine=[];let{P:n,X:i,Z:s}=t,a=(c,l,u,f)=>{let h=c.get(u);h||c.set(u,h=[]),h.push(f),l.add(u)};for(let c=0;c<n.n;c++){let l=n.hw[c]+Vp[n.c[c]]+1.2;for(let u=n.at[c];u<n.at[c+1]-1;u++){let f=Math.min(i[u],i[u+1])-l,h=Math.max(i[u],i[u+1])+l,p=Math.min(s[u],s[u+1])-l,g=Math.max(s[u],s[u+1])+l;for(let x=Math.floor((f-this.gx)/32);x<=Math.floor((h-this.gx)/32);x++)for(let d=Math.floor((p-this.gz)/32);d<=Math.floor((g-this.gz)/32);d++)a(this.cells,t.mine,(x+64)*8192+d+64,e*1048576+u)}for(let[u,f]of[[n.a[c],0],[n.b[c],1]]){let h=this.nodes.get(u);h||this.nodes.set(u,h=[]),h.push(e*1048576+c*2+f),t.nmine.push(u)}}let o=(c,l,u,f,h)=>{let p=Math.hypot(u-c,f-l);if(p<.4)return;let g={ax:c,az:l,bx:u,bz:f,l:p,tx:(u-c)/p,tz:(f-l)/p,b:h};for(let x=Math.floor((Math.min(c,u)-3-this.gx)/32);x<=Math.floor((Math.max(c,u)+3-this.gx)/32);x++)for(let d=Math.floor((Math.min(l,f)-3-this.gz)/32);d<=Math.floor((Math.max(l,f)+3-this.gz)/32);d++)a(this.walls,t.wmine,(x+64)*8192+d+64,g)};for(let c of t.small){let l=Math.sin(c.a),u=Math.cos(c.a),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,p])=>[c.x+h*c.w/2*u+p*c.d/2*l,c.z-h*c.w/2*l+p*c.d/2*u]);for(let h=0;h<4;h++)o(...f[h],...f[(h+1)%4],c)}for(let c of t.big)if(!(c.k===7||c.k===8))for(let l=0;l<c.p.length;l++)o(...c.p[l],...c.p[(l+1)%c.p.length],c)}drop(t){let e=(s,a,o)=>{for(let c of a){let l=s.get(c).filter(o);l.length?s.set(c,l):s.delete(c)}},n=t.slot;e(this.cells,t.mine,s=>Math.floor(s/1048576)!==n);let i=new Set([...t.small,...t.big]);e(this.walls,t.wmine,s=>!i.has(s.b)),e(this.nodes,new Set(t.nmine),s=>Math.floor(s/1048576)!==n),this.slots[n]=null,this.sq.delete(t.key)}land(t,e){let n=this.sq.get(this.sk(t,e));if(!n)return this.far?this.far(t,e):260;let i=mr((t-n.ox)/8,0,255.999),s=mr((e-n.oz)/8,0,255.999),a=i|0,o=s|0,c=i-a,l=s-o,u=o*257+a,f=n.dem;return(f[u]*(1-c)+f[u+1]*c)*(1-l)+(f[u+257]*(1-c)+f[u+258]*c)*l}cover(t,e){let n=this.sq.get(this.sk(t,e));return n?n.land[mr(e-n.oz>>4,0,127)*128+mr(t-n.ox>>4,0,127)]:0}isPaved(t,e){let n=this.sq.get(this.sk(t,e));if(!n)return 0;let i=mr(e-n.oz>>2,0,511)*512+mr(t-n.ox>>2,0,511);return n.paved[i>>3]>>(i&7)&1}height(t,e,n,i=-1e9,s=0,a=-1){let o=this.land(t,e),c=this.cells.get(this.ck(t,e)),l=0,u=0,f=0,h=99,p=-1e9;if(c)for(let x=0;x<c.length;x++){let d=c[x],m=this.slots[d/1048576|0],v=d%1048576,y=m.own[v],b=m.P,_=m.X[v],w=m.Z[v],S=m.X[v+1]-_,M=m.Z[v+1]-w,E=S*S+M*M||1e-6,A=((t-_)*S+(e-w)*M)/E,C=A<0||A>1;A=A<0?0:A>1?1:A;let D=t-_-S*A,I=e-w-M*A,R=Math.sqrt(D*D+I*I)-b.hw[y],U=Vp[b.c[y]];if(R>U+1)continue;let V=m.Y[v]+(m.Y[v+1]-m.Y[v])*A,W=b.f[y];if(W&32)continue;if(W&4){R<.45&&V>p&&V<i+1.4&&(p=V);continue}let it=R<=1?1:1-T1((R-1)/U);it>f&&(f=it),R<h&&(h=R);let k=A1[b.c[y]]*Math.exp(-(R>0?R:0)/.7)*(C?.08:1)+1e-9;l+=k,u+=k*V}let g=o;if(n&&(n.ry=l?u/l:1e9),l){let x=u/l;s&&h<1.1&&(x-=s),g=o+(x-o)*f}return n&&(n.e=h,n.deck=0,n.kind=h<0?0:h<.7?1:2,n.kind===2&&this.isPaved(t,e)&&(n.kind=0)),p>g?(n&&(n.deck=1,n.kind=0,n.e=-1),p):g}nearest(t,e,n=40,i=null,s=null){let a=Math.max(1,Math.ceil(n/32)),o=n,c=null,l=new Set;for(let u=-a;u<=a;u++)for(let f=-a;f<=a;f++){let h=this.cells.get(this.ck(t+u*32,e+f*32));if(h)for(let p of h){if(l.has(p))continue;l.add(p);let g=this.slots[p/1048576|0],x=p%1048576,d=g.own[x];if(i&&!i(g,d))continue;let m=g.X[x],v=g.Z[x],y=g.X[x+1]-m,b=g.Z[x+1]-v,_=y*y+b*b||1e-6,w=mr(((t-m)*y+(e-v)*b)/_,0,1),S=m+y*w,M=v+b*w,E=Math.hypot(t-S,e-M),A=g.Y[x]+(g.Y[x+1]-g.Y[x])*w;s!==null&&Math.abs(A-s)>3.5&&(E+=25);let C=E-Math.min(E,g.P.hw[d])*.6+g.P.c[d]*.12;if(C<o){o=C;let D=Math.sqrt(_);c={c:g,p:d,i:x,t:w,d:((t-m)*-b+(e-v)*y)/D,x:S,z:M,y:A,ux:y/D,uz:b/D}}}}return c}rail(t,e){let n=t.rails||(t.rails=new Uint8Array(t.X.length).fill(255));if(n[e]!==255)return n[e];let i=t.own[e],s=t.P,a=s.f[i],o=0;if(a&4)o=3;else if(s.c[i]===0&&a&1&&!(a&2)){let c=Math.max(s.at[i],e-1),l=Math.min(s.at[i+1]-1,e+1),u=t.X[l]-t.X[c],f=t.Z[l]-t.Z[c],h=Math.hypot(u,f)||1;u/=h,f/=h;let p=-(s.hw[i]+.35),g={};this.height(t.X[e]-f*p,t.Z[e]+u*p,g),g.e>.2&&!g.deck&&(o=1)}return n[e]=o}arms(t){return(this.nodes.get(t)||[]).map(e=>{let n=this.slots[e/1048576|0],i=e%1048576;return{c:n,p:i>>1,e:i&1}})}};var on=256,af=(r,t,e)=>r<t?t:r>e?e:r,wo=G,So={11:["mpd","Marietta"],12:["spd","Smyrna"],13:["kpd","Kennesaw"],14:["acpd","Acworth"],15:["aupd","Austell"],16:["pspd","Powder Springs"],31:["ksu","KSU campus"],33:["life","Life University"],34:["ctc","Chattahoochee Tech"],35:["nps","Kennesaw Mountain park"],41:["apd","Atlanta"],42:["sspd","Sandy Springs"],43:["rpd","Roswell"],44:["sfpd","South Fulton"],45:["dvpd","Douglasville"],46:["hpd","Hiram"],47:["wpd","Woodstock"],51:["fcpd","Fulton County"],52:["cher","Cherokee County"],53:["dgso","Douglas County"],54:["pcso","Paulding County"],55:["bcso","Bartow County"]},R1=()=>{let r=new qi({color:789518,transparent:!0,opacity:.8,depthWrite:!1});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vWd;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWd = -mvPosition.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vWd;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0 - smoothstep(34.0, 95.0, vWd);`)},r},Gl=class{constructor(t,e,n,i){this.url=t,this.scene=e,this.tex=n,this.cfg=i,this.O=new ae(0,0),this.org={value:new ae(0,0)},this.win={value:new _e},this.tiles=new Map,this.busy=0,this.want=new Set,this.yref=-1e9,this.surf={},this.sq=new Map,this.root=new Ee,e.add(this.root),this.lawnO={value:new _e(0,0,1,2)},this.lawnT={value:null},this.waters=new Map,this.inbox=[]}async start(){let t=this.w=new Worker(new URL("tile.js",document.baseURI)),e,n,i=new Promise((s,a)=>{e=s,n=a});return t.onerror=s=>n(s),t.onmessage=({data:s})=>{s.t==="county"?(this.county(s.b),e()):this.inbox.push(s)},t.postMessage({t:"init",dir:this.url("cobb/")}),await i,this.mats(),this.trees=await nf(this.url,this.tex,this.cfg.low,!0),this.scene.add(this.trees.group),this.far(),this}county(t){let e=new DataView(t).getUint32(0,!0),n=this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));this.f=new Hl(n.gx,n.gz);let i=2048/n.jc;this.jw=n.gw*i,this.jh=n.gh*i;let s=4+e;this.J=new Uint8Array(t,s,this.jw*this.jh),s+=Math.ceil(this.jw*this.jh/8)*8,this.fw=n.gw*16+1,this.fh=n.gh*16+1,this.FH=new Uint16Array(t.slice(s,s+this.fw*this.fh*2)),s+=this.fw*this.fh*2,this.FC=new Uint8Array(t.slice(s,s+this.fw*this.fh)),this.have=new Set(n.have.map(a=>a.join("_"))),this.f.far=(a,o)=>{let c=af((a-n.gx)/128,0,this.fw-1.01),l=af((o-n.gz)/128,0,this.fh-1.01),u=c|0,f=l|0,h=c-u,p=l-f,g=f*this.fw+u,x=this.FH;return((x[g]*(1-h)+x[g+1]*h)*(1-p)+(x[g+this.fw]*(1-h)+x[g+this.fw+1]*h)*p)/16}}zone(t,e){let n=Math.floor((t-this.h.gx)/this.h.jc),i=Math.floor((e-this.h.gz)/this.h.jc);return n<0||i<0||n>=this.jw||i>=this.jh?0:this.J[i*this.jw+n]}height(t,e,n){let i=n||this.surf;return this.f.height(t+this.O.x,e+this.O.y,i,this.yref)}normal(t,e,n){let s=this.yref,a=this.height(t,e,this._a||(this._a={})),o=this.height(t+.35,e,this._a),c=this.height(t,e+.35,this._a);this.yref=s;let l=u=>Math.abs(u)>.5?0:u;return n.set(l(a-o),.35,l(a-c)),n.normalize()}street(t,e,n=null,i=null){let s=this.f.nearest(t+this.O.x,e+this.O.y,400,i||((f,h)=>f.P.c[h]<8&&!(f.P.f[h]&32)));if(!s)return null;let a=s.c.P.f[s.p],o=s.c.P.hw[s.p],c=s.ux,l=s.uz;!(a&1)&&n!==null&&c*Math.sin(n)+l*Math.cos(n)<0&&(c=-c,l=-l);let u=a&1?0:o*.5;return{x:s.x-l*u-this.O.x,z:s.z+c*u-this.O.y,y:s.y,ux:c,uz:l,yaw:Math.atan2(c,l),n:s}}solids(t,e,n){n.length=0,t+=this.O.x,e+=this.O.y;for(let c of this.extra||[])Math.abs(c.x-t)<12&&Math.abs(c.z-e)<12&&n.push({x:c.x-this.O.x,z:c.z-this.O.y,r:c.r,y:c.y,top:c.y+4,kind:5});let i=Math.floor((t-8-this.h.gx)/on),s=Math.floor((t+8-this.h.gx)/on),a=Math.floor((e-8-this.h.gz)/on),o=Math.floor((e+8-this.h.gz)/on);for(let c=i;c<=s;c++)for(let l=a;l<=o;l++){let u=this.tiles.get(c+"_"+l);if(u?.solid)for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++){let p=u.solid.get((Math.floor(t/16)+f)*1e5+Math.floor(e/16)+h);if(p)for(let g of p)n.push({x:g[0]-this.O.x,z:g[1]-this.O.y,r:g[2],y:g[3],top:g[4],kind:g[5]})}}return n}walls(t,e){let n=Math.cos(t.yaw),i=Math.sin(t.yaw),s=.98,a=2.28,o=this.f,c=this.O,l=this._w||(this._w=new Set);l.clear();let u=o.walls.get(o.ck(t.pos.x+c.x,t.pos.z+c.y));if(u)for(let h of u){if(l.has(h)||(l.add(h),h.top===void 0&&(h.top=h.b.wt??(h.b.wt=o.land(h.b.x,h.b.z)+h.b.h)),t.pos.y-.4>h.top))continue;let p=h.tz,g=-h.tx,x=(t.pos.x+c.x-h.ax)*p+(t.pos.z+c.y-h.az)*g;if(x>3.2||x<-1.5)continue;for(let m of[a,0,-a])for(let v of[-1,1]){let y=t.pos.x+v*s*n+m*i,b=t.pos.z-v*s*i+m*n,_=y+c.x-h.ax,w=b+c.y-h.az,S=_*p+w*g,M=_*h.tx+w*h.tz;S<0&&S>-1.7&&M>0&&M<h.l&&t.bump(y,b,p,g,.1,.35,Math.min(.5,-S),"wall")}let d=e(h.ax-c.x,h.az-c.y,.1);d&&t.bump(d.x,d.z,d.nx,d.nz,.1,.4,d.pen,"wall")}let f=o.cells.get(o.ck(t.pos.x+c.x,t.pos.z+c.y));if(f)for(let h of f){let p=o.slots[h/1048576|0],g=h%1048576,x=p.own[g],d=p.P;if(d.c[x]>0&&!(d.f[x]&4))continue;let m=o.rail(p,g)&o.rail(p,g+1);if(!m)continue;let v=p.X[g],y=p.Z[g],b=p.X[g+1]-v,_=p.Z[g+1]-y,w=Math.hypot(b,_)||1,S=b/w,M=_/w;if(!(Math.abs((p.Y[g]+p.Y[g+1])/2-t.pos.y)>1.7))for(let E of[a,0,-a])for(let A of[-1,1]){let C=t.pos.x+A*s*n+E*i,D=t.pos.z-A*s*i+E*n,I=C+c.x-v,R=D+c.y-y,U=I*S+R*M;if(U<0||U>w)continue;let V=-I*M+R*S,W=Math.sign(V);if(!(m&(W<0?1:2)))continue;let it=Math.abs(V)-d.hw[x]-.05;it>0&&it<2.2&&t.bump(C,D,M*W,-S*W,.12,.16,Math.min(.5,it),"rail")}}}hidden(t,e,n,i){let s=this.O;t+=s.x,n+=s.x,e+=s.y,i+=s.y;let a=Math.hypot(n-t,i-e),o=Math.ceil(a/24),c=new Set;for(let l=0;l<=o;l++){let u=this.f.walls.get(this.f.ck(t+(n-t)*l/o,e+(i-e)*l/o));if(u)for(let f of u){if(c.has(f))continue;c.add(f);let h=n-t,p=i-e,g=f.bx-f.ax,x=f.bz-f.az,d=h*x-p*g;if(Math.abs(d)<1e-6)continue;let m=((f.ax-t)*x-(f.az-e)*g)/d,v=((f.ax-t)*p-(f.az-e)*h)/d;if(m>0&&m<1&&v>0&&v<1)return!0}}return!1}lake(t,e){t+=this.O.x,e+=this.O.y;let n=this.f.sq.get(this.f.sk(t,e));if(!n||!n.wi.length)return null;let i=(t-n.ox)*8,s=(e-n.oz)*8,a=n.wv,o=n.wi;for(let c=0;c<o.length;c+=3){let l=o[c]*3,u=o[c+1]*3,f=o[c+2]*3,h=(a[u]-a[l])*(s-a[l+1])-(a[u+1]-a[l+1])*(i-a[l]),p=(a[f]-a[u])*(s-a[u+1])-(a[f+1]-a[u+1])*(i-a[u]),g=(a[l]-a[f])*(s-a[f+1])-(a[l+1]-a[f+1])*(i-a[f]);if(h>=0&&p>=0&&g>=0||h<=0&&p<=0&&g<=0)return n.base+a[l+2]/32}return null}jump(t,e){for(let n of this.tiles.values())this.free(n);this.tiles.clear(),this.cx=this.cz=null,this.rebase(Math.round(t/768)*768-this.O.x,Math.round(e/768)*768-this.O.y),this.lawnX=void 0,this.dirty=!0}update(t,e,n){let i=this.h,s=t.x+this.O.x,a=t.z+this.O.y,o=this.cfg.tiles,c=Math.floor((s-i.gx)/on),l=Math.floor((a-i.gz)/on),u=0;for(;this.inbox.length&&u++<4;){let p=this.inbox.shift();if(this.take(p),p.t==="square")break}if(c!==this.cx||l!==this.cz||this.dirty){this.cx=c,this.cz=l,this.dirty=!1;let p=(o+1)*on+40;for(let g=Math.floor((s-p-i.gx)/2048);g<=Math.floor((s+p-i.gx)/2048);g++)for(let x=Math.floor((a-p-i.gz)/2048);x<=Math.floor((a+p-i.gz)/2048);x++){let d=g+"_"+x;this.have.has(d)&&!this.sq.has(d)&&(this.sq.set(d,null),this.w.postMessage({t:"square",k:d}))}for(let[g,x]of this.sq)if(x){let d=Math.max(x.ox-s,s-x.ox-2048,0),m=Math.max(x.oz-a,a-x.oz-2048,0);if(Math.max(d,m)>p+900){this.w.postMessage({t:"drop",key:x.key}),this.f.drop(x),this.sq.delete(g);let v=this.waters.get(g);v&&(this.root.remove(v),v.geometry.dispose(),this.waters.delete(g))}}this.queue=[];for(let g=-o;g<=o;g++)for(let x=-o;x<=o;x++){let d=Math.max(Math.abs(g),Math.abs(x)),m=c+g+"_"+(l+x),v=d<=this.cfg.l0?0:d<=this.cfg.l1?1:2,y=this.tiles.get(m);(!y||y.lod!==v&&!(y.lod<v&&d<=(v===1?this.cfg.l0:this.cfg.l1)+1))&&this.queue.push({key:m,i:c+g,j:l+x,lod:v,d:d-(g*e.x+x*e.z)*.25+(y?1.5:0)})}this.queue.sort((g,x)=>g.d-x.d);for(let[g,x]of this.tiles)Math.max(Math.abs(x.i-c),Math.abs(x.j-l))>o+1&&(this.free(x),this.tiles.delete(g));this.win.value.set(i.gx+(c-o)*on-this.O.x,i.gz+(l-o)*on-this.O.y,i.gx+(c+o+1)*on-this.O.x,i.gz+(l+o+1)*on-this.O.y)}for(;this.busy<2&&this.queue?.length;){let p=this.queue.findIndex(x=>!this.want.has(x.key)&&this.ready(x));if(p<0)break;let g=this.queue.splice(p,1)[0];this.want.add(g.key),this.busy++,this.w.postMessage({t:"tile",id:g.key,x:i.gx+g.i*on,z:i.gz+g.j*on,lod:g.lod})}let f=this.cfg.lawn;!this.lawnBusy&&(this.lawnX===void 0||Math.hypot(s-this.lawnX,a-this.lawnZ)>f.step)&&this.ready({i:c,j:l})&&(this.lawnBusy=!0,this.lawnX=s+e.x*f.step*.7,this.lawnZ=a+e.z*f.step*.7,this.w.postMessage({t:"lawn",x:this.lawnX,z:this.lawnZ,n:f.n,cell:1})),n&&this.trim(n);let h=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)this.tiles.get(c+p+"_"+(l+g))||h++;return h}ready(t){let e=this.h,n=e.gx+t.i*on,i=e.gz+t.j*on;for(let s of[-40,on+40])for(let a of[-40,on+40]){let o=Math.floor((n+s-e.gx)/2048)+"_"+Math.floor((i+a-e.gz)/2048);if(this.have.has(o)&&!this.sq.get(o))return!1}return!0}take(t){if(t.t==="square"){let e=Wp(t.b);this.f.add(e),this.sq.set(t.k,e),this.water(t.k,e),this.dirty=!0}else t.t==="tile"?(this.busy--,this.want.delete(t.id),this.show(t.id,t.lod,t.r)):t.t==="lawn"?(this.lawnBusy=!1,this.lawnW=[t.x0,t.z0],!this.lawnT.value||this.lawnT.value.image.width!==t.n?this.lawnT.value=new zn(t.A,t.n,t.n,Mn,_n):this.lawnT.value.image.data=t.A,this.lawnT.value.needsUpdate=!0,this.lawnO.value.set(t.x0-this.O.x,t.z0-this.O.y,t.cell,t.n)):t.t==="err"&&(console.error("tile",t.of,t.e),t.of.t==="square"&&(this.sq.delete(t.of.k),setTimeout(()=>this.dirty=!0,3e3)),t.of.t==="tile"&&(this.busy--,this.want.delete(t.of.id)),t.of.t==="lawn"&&(this.lawnBusy=!1))}free(t){for(let e of t.m)this.root.remove(e),e.geometry.dispose()}show(t,e,n){let[i,s]=t.split("_").map(Number);if(Math.max(Math.abs(i-this.cx),Math.abs(s-this.cz))>this.cfg.tiles+1)return;let a=this.tiles.get(t),o=this.h,c=o.gx+i*on,l=o.gz+s*on,u={i,j:s,lod:e,m:[],wx:c,wz:l,T:n.T},f=this.m,h=(x,d,m)=>new Pt(x,d,m),p=(x,d,m,v)=>{let y=new oe(x,d);return y.position.set(c-this.O.x,0,l-this.O.y),y.castShadow=!!m,y.receiveShadow=!0,y.renderOrder=d===f.land?5:d===f.road?3:d===f.build?2:0,y.matrixAutoUpdate=!1,y.updateMatrix(),this.root.add(y),u.m.push(y),y};{let x=new ue;x.setAttribute("position",h(n.L.P,3)),x.setAttribute("normal",h(n.L.N,4,!0)),x.setAttribute("aL",h(n.L.L,4,!0)),x.setIndex(this.grid[e]),x.boundingSphere=new Qe(new wo(128,(n.L.lo+n.L.hi)/2,128),Math.hypot(128,128,(n.L.hi-n.L.lo)/2+2)),p(x,f.land)}if(n.R){let x=new ue;x.setAttribute("position",h(n.R.P,3)),x.setAttribute("normal",h(n.R.N,4,!0)),x.setAttribute("aU",h(n.R.U,3)),x.setAttribute("aR",h(n.R.A,4)),x.setIndex(h(n.R.I,1)),x.computeBoundingSphere(),p(x,f.road)}if(n.B){let x=new ue;x.setAttribute("position",h(n.B.P,3)),x.setAttribute("normal",h(n.B.N,4,!0)),x.setAttribute("uv",h(n.B.U,2)),x.setAttribute("aC",h(n.B.C,4)),x.setIndex(h(n.B.I,1)),x.computeBoundingSphere(),p(x,f.build,e===0)}if(n.W.length){let x=new ue;x.setAttribute("position",h(n.W,3)),x.computeBoundingSphere();let d=new ps(x,f.wire);d.position.set(c-this.O.x,0,l-this.O.y),this.root.add(d),u.m.push(d)}let g=n.T.length/6;if(g){let x=this.trees,d=new Yi,m=new Float32Array(g*4),v=new Float32Array(g*2),y=new Float32Array(g);d.index=x.card.index;for(let S of["position","uv","normal"])d.attributes[S]=x.card.attributes[S];let b=1e9,_=-1e9;for(let S=0;S<g;S++){let M=S*6,E=n.T[M+5];m[S*4]=n.T[M]-c,m[S*4+1]=n.T[M+1],m[S*4+2]=n.T[M+2]-l,m[S*4+3]=n.T[M+3]/x.head[E].H,v[S*2]=n.T[M+4],v[S*2+1]=E,y[S]=S/g,b=Math.min(b,n.T[M+1]),_=Math.max(_,n.T[M+1]+30)}d.setAttribute("iA",new hn(m,4)),d.setAttribute("iB",new hn(v,2)),d.setAttribute("iK",new hn(y,1)),d.instanceCount=g,d.boundingSphere=new Qe(new wo(128,(b+_)/2,128),Math.hypot(140,140,(_-b)/2));let w=p(d,x.im);w.receiveShadow=!1,u.im=w,u.n=g}if(e===0){let x=u.solid=new Map,d=m=>{let v=Math.floor(m[0]/16)*1e5+Math.floor(m[1]/16);(x.get(v)||x.set(v,[]).get(v)).push(m)};for(let m=0;m<n.S.length;m+=5)d([n.S[m],n.S[m+1],n.S[m+2],n.S[m+3],n.S[m+4],5]);for(let m=0;m<n.T.length;m+=6)n.T[m+5]!==3&&d([n.T[m],n.T[m+2],n.T[m+3]*.017+.1,n.T[m+1],n.T[m+1]+n.T[m+3],0])}a&&this.free(a),this.tiles.set(t,u),this.fresh=!0}trim(t){let e=t.x+this.O.x,n=t.z+this.O.y;for(let f of this.tiles.values())if(f.im){let h=Math.hypot(Math.max(f.wx-e,e-f.wx-on,0),Math.max(f.wz-n,n-f.wz-on,0)),p=af((h-280)/1220,0,1),g=1-.76*p*p*(3-2*p);f.im.geometry.instanceCount=Math.ceil(f.n*Math.min(1,g+.06)*this.cfg.trees)}if(!this.fresh&&Math.hypot(e-(this.tx??1e9),n-this.tz)<5)return;this.fresh=!1,this.tx=e,this.tz=n;let i=this.trees,s=i.near,a=i.kinfo.map(()=>[]);for(let f of this.tiles.values()){if(f.wx-s>e||f.wx+on+s<e||f.wz-s>n||f.wz+on+s<n)continue;let h=f.T;for(let p=0;p<h.length;p+=6){let g=(h[p]-e)**2+(h[p+2]-n)**2;g<s*s&&a[h[p+5]].push([g,h,p])}}let o=this._m||(this._m=new $t),c=this._q||(this._q=new ze),l=this._p||(this._p=new wo),u=this._s||(this._s=new wo);i.kinfo.forEach(({B:f,L:h},p)=>{let g=a[p].sort((d,m)=>d[0]-m[0]),x=Math.min(i.cap,g.length);p<4&&(i.nr.value[p]=g.length>x?Math.min(s,Math.sqrt(g[x][0])):s);for(let d=0;d<x;d++){let[,m,v]=g[d];o.compose(l.set(m[v]-this.O.x,m[v+1],m[v+2]-this.O.y),c.setFromAxisAngle(Te.DEFAULT_UP,m[v+4]),u.setScalar(m[v+3]/i.head[p].H)),f.setMatrixAt(d,o),h.setMatrixAt(d,o)}f.count=h.count=x,f.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0})}rebase(t,e){this.O.x+=t,this.O.y+=e,this.org.value.copy(this.O);for(let n of this.tiles.values())for(let i of n.m)i.position.set(n.wx-this.O.x,0,n.wz-this.O.y),i.updateMatrix();for(let[n,i]of this.waters){let s=this.sq.get(n);i.position.set(s.ox-this.O.x,0,s.oz-this.O.y),i.updateMatrix()}this.farM.position.set(this.h.gx-this.O.x,0,this.h.gz-this.O.y),this.farM.updateMatrix(),this.win.value.x-=t,this.win.value.z-=t,this.win.value.y-=e,this.win.value.w-=e,this.lawnW&&(this.lawnO.value.x=this.lawnW[0]-this.O.x,this.lawnO.value.y=this.lawnW[1]-this.O.y),this.fresh=!0}water(t,e){if(!e.wi.length)return;let n=e.wv.length/3,i=new Float32Array(n*3);for(let o=0;o<n;o++)i[o*3]=e.wv[o*3]/8,i[o*3+1]=e.base+e.wv[o*3+2]/32,i[o*3+2]=e.wv[o*3+1]/8;let s=new ue;s.setAttribute("position",new Pt(i,3)),s.setAttribute("normal",new Pt(i.map((o,c)=>c%3===1?1:0),3)),s.setIndex(new Pt(e.wi,1)),s.computeBoundingSphere();let a=new oe(s,this.m.water);a.renderOrder=4,a.position.set(e.ox-this.O.x,0,e.oz-this.O.y),a.updateMatrix(),this.root.add(a),this.waters.set(t,a)}far(){let t=this.fw,e=this.fh,n=new Float32Array(t*e*3),i=new Uint8Array(t*e*4),s=[];for(let l=0;l<e;l++)for(let u=0;u<t;u++){let f=l*t+u,h=(this.FC[f]&15)/15,p=this.FC[f]>>4;n[f*3]=u*128,n[f*3+1]=this.FH[f]/16-3+h*9,n[f*3+2]=l*128,i.set(p?[40,58,62,255]:[92-60*h,100-46*h,62-40*h,255],f*4),u<t-1&&l<e-1&&s.push(f,f+t,f+1,f+1,f+t,f+t+1)}let a=new ue;a.setAttribute("position",new Pt(n,3)),a.setAttribute("color",new Pt(i,4,!0)),a.setIndex(new Pt(new Uint32Array(s),1)),a.computeVertexNormals();let o=rn(new ge({vertexColors:!0,roughness:1}),"far",l=>{Object.assign(l.uniforms,{uWin:this.win}),l.vertexShader=vt(vt(l.vertexShader,"#include <common>","varying vec2 vF;"),"#include <begin_vertex>","vF = (modelMatrix * vec4(position, 1.0)).xz;"),l.fragmentShader=vt(vt(l.fragmentShader,"#include <common>","varying vec2 vF; uniform vec4 uWin;"),"#include <map_fragment>","if (vF.x > uWin.x + 4.0 && vF.y > uWin.y + 4.0 && vF.x < uWin.z - 4.0 && vF.y < uWin.w - 4.0) discard; diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.9));")});this.farM=new Ee;let c=24;for(let l=0;l<e-1;l+=c)for(let u=0;u<t-1;u+=c){let f=[],h=1e9,p=-1e9;for(let d=l;d<Math.min(e-1,l+c);d++)for(let m=u;m<Math.min(t-1,u+c);m++){let v=d*t+m;f.push(v,v+t,v+1,v+1,v+t,v+t+1),h=Math.min(h,n[v*3+1]),p=Math.max(p,n[v*3+1])}let g=new ue;g.attributes=a.attributes,g.setIndex(new Pt(new Uint32Array(f),1)),g.boundingSphere=new Qe(new wo((u+c/2)*128,(h+p)/2,(l+c/2)*128),Math.hypot(c*91,(p-h)/2+20));let x=new oe(g,o);x.renderOrder=7,x.matrixAutoUpdate=!1,this.farM.add(x)}this.farM.position.set(this.h.gx,0,this.h.gz),this.farM.updateMatrix(),this.scene.add(this.farM)}mats(){this.grid=[4,8,16].map(u=>{let f=on/u,h=f+1,p=[];for(let x=0;x<f;x++)for(let d=0;d<f;d++){let m=x*h+d;p.push(m,m+h,m+1,m+1,m+h,m+h+1)}let g=(x,d)=>h*h+d*h+(d<2?x%h:Math.floor(x/h));for(let x=0;x<f;x++)for(let[d,m,v]of[[x,x+1,0],[x+1+f*h,x+f*h,1],[(x+1)*h,x*h,2],[x*h+f,(x+1)*h+f,3]])p.push(d,m,g(d,v),m,g(m,v),g(d,v));return new Pt(new Uint16Array(p),1)});let t=this.tex,e=this.org,n="vL = position; vW = (modelMatrix * vec4(position, 1.0)).xyz; vW.xz += uO; vN = normal;",i="vec3(0.36, 0.155, 0.075)",s="vec3 lawn(vec2 p, float cls, float tr, vec3 ga, float far) { vec3 m = meadow(p); float gl = dot(ga, vec3(0.33)) / 0.115; vec3 mow = mix(vec3(0.110, 0.190, 0.038), vec3(0.165, 0.215, 0.060), fbm3(p * 0.09)); vec3 c = mix(m, mow, smoothstep(0.2, 0.4, cls) * (1.0 - smoothstep(0.45, 0.6, cls)) * 0.8) * mix(gl, 1.0, 0.35 + 0.35 * far); vec3 leaf = mix(vec3(0.150, 0.092, 0.045), vec3(0.090, 0.085, 0.035), fbm3(p * 0.35 + 3.0)) * mix(gl, 1.0, 0.5); return mix(c, leaf, smoothstep(0.45, 0.8, tr + (fbm3(p * 0.13) - 0.5) * 0.5) * 0.85); }",a=rn(new ge({roughness:1}),"cland",u=>{Object.assign(u.uniforms,{uO:e,tG:{value:t.grass_d},tGn:{value:t.grass_n},tV:{value:t.grav_d},tA:{value:t.asph_d}}),u.vertexShader=vt(vt(u.vertexShader,"#include <common>","attribute vec4 aL; uniform vec2 uO; varying vec3 vL, vW, vN; varying vec4 vC;"),"#include <begin_vertex>",n+" vC = aL;");let f=vt(u.fragmentShader,"#include <common>",`varying vec3 vL, vW, vN; varying vec4 vC; uniform sampler2D tG, tGn, tV, tA; ${ns} ${s} float tRough; vec3 tNor;`);f=vt(f,"#include <map_fragment>",`vec3 wn = normalize(vN); float D = length(vViewPosition), sl = 1.0 - wn.y, far = smoothstep(14.0, 70.0, D); vec2 p = vW.xz, q = vL.xz; vec3 ga = texture2D(tG, q * 0.421875).rgb; vec3 col = lawn(p, vC.w, vC.x, ga, far); col = mix(col, ga * vec3(0.95, 0.92, 0.75), 0.18 * (1.0 - far));
        float brk = fbm3(p * 0.23) - 0.5; float clay = smoothstep(0.045, 0.12, sl + brk * 0.05) * (1.0 - 0.5 * vC.x); vec3 dt = texture2D(tV, q * 0.328125).rgb; col = mix(col, ${i} * (0.55 + dt.r * 1.9), clay * 0.8);
        float pv = smoothstep(0.42, 0.58, vC.y + brk * 0.1); vec3 as = texture2D(tA, q * 0.359375).rgb * (0.7 + 0.5 * fbm3(p * 0.05)) * 1.55; as *= 1.12; float ln = 1.0 - smoothstep(0.05, 0.05 + max(fwidth(p.x), 0.02), abs(fract(p.x / 2.75) - 0.5) * 2.75); float rw = step(0.5, fract(p.y / 17.0)) * step(0.12, fract(p.y / 8.5)) ; as = mix(as, vec3(0.62), ln * rw * 0.32 * smoothstep(0.75, 0.98, vC.y) * (1.0 - smoothstep(30.0, 90.0, D))); col = mix(col, as, pv); tRough = mix(0.96, 0.85, pv); diffuseColor.rgb = col;
        vec2 nn = texture2D(tGn, q * 0.421875).rg * 2.0 - 1.0; nn *= mix(1.0, 0.2, far) * (1.0 - pv * 0.7); tNor = normalize(wn + vec3(nn.x, 0.0, -nn.y) * 0.9);`),f=vt(f,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),u.fragmentShader=vt(f,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);")}),o=rn(new ge({roughness:1,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-2}),"croad",u=>{Object.assign(u.uniforms,{uO:e,tA:{value:t.asph_d},tAn:{value:t.asph_n},tV:{value:t.grav_d},tG:{value:t.grass_d}}),u.vertexShader=vt(vt(u.vertexShader,"#include <common>","attribute vec3 aU; attribute vec4 aR; uniform vec2 uO; varying vec3 vL, vW, vN, vU; varying vec4 vR;"),"#include <begin_vertex>",n+" vU = aU; vR = vec4(aR.x / 10.0, aR.yz, aR.w / 255.0);");let f=vt(u.fragmentShader,"#include <common>",`varying vec3 vL, vW, vN, vU; varying vec4 vR; uniform sampler2D tA, tAn, tV, tG; ${ns} ${s} float tRough; vec3 tNor; float band(float x, float c, float w, float aa) { return clamp((w + aa - abs(x - c)) / (2.0 * aa), 0.0, 1.0) * min(1.0, w / aa * 1.2); }`);f=vt(f,"#include <map_fragment>",`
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
        vec2 nn = n1.rg * 2.0 - 1.0; nn *= 1.0 - 0.7 * smoothstep(12.0, 60.0, D); tNor = normalize(normalize(vN) + vec3(nn.x, 0.0, -nn.y) * 0.5);`),f=vt(f,"#include <roughnessmap_fragment>","roughnessFactor = tRough;"),u.fragmentShader=vt(f,"#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(tNor, 0.0)).xyz);")}),c=rn(new ge({roughness:.9,side:un}),"cbuild",u=>{u.vertexShader=vt(vt(u.vertexShader,"#include <common>","attribute vec4 aC; attribute vec2 uv; varying vec2 vU; varying vec3 vK; varying float vI; flat varying float vS;".replace("attribute vec2 uv; ","")),"#include <begin_vertex>","vU = uv; vK = aC.rgb / 255.0; vK *= vK; vI = aC.a; vS = fract(sin(dot(aC.rgb, vec3(12.98, 78.2, 37.7)) + floor(modelMatrix[3].x * 0.01)) * 437.5);");let f=vt(u.fragmentShader,"#include <common>",`varying vec2 vU; varying vec3 vK; varying float vI; flat varying float vS; ${ns} float bR, bM; vec3 bE; float boxA(vec2 p, vec2 c, vec2 h, vec2 aa) { vec2 q = (h + aa * 0.5 - abs(p - c)) / aa; return clamp(q.x, 0.0, 1.0) * clamp(q.y, 0.0, 1.0); }`);f=vt(f,"#include <map_fragment>",`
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
        if (k != 11) { c = mix(c, glass, win); bR = mix(bR, 0.06, win); bM = mix(bM, 0.25, win); } else c = mix(c, glass, win); diffuseColor.rgb = c;`),f=vt(vt(f,"#include <roughnessmap_fragment>","roughnessFactor = bR;"),"#include <metalnessmap_fragment>","metalnessFactor = bM;"),f=vt(f,"#include <normal_fragment_begin>","normal = normalize(vNormal);"),u.fragmentShader=vt(f,"#include <emissivemap_fragment>","totalEmissiveRadiance += bE;")}),l=rn(new ge({color:1847084,roughness:.07,metalness:0,envMapIntensity:1.3}),"cwater",u=>{Object.assign(u.uniforms,{uO:e,uT:tn.time}),u.vertexShader=vt(vt(u.vertexShader,"#include <common>","uniform vec2 uO; varying vec2 vQ;"),"#include <begin_vertex>","vQ = (modelMatrix * vec4(position, 1.0)).xz + uO;"),u.fragmentShader=vt(vt(u.fragmentShader,"#include <common>",`varying vec2 vQ; uniform float uT; ${ns}`),"#include <normal_fragment_maps>","{ vec2 q = vQ * 0.55; float e = 0.35, t = uT * 0.35, D = length(vViewPosition), k = 0.10 * (1.0 - smoothstep(60.0, 500.0, D)) + 0.02; float a = vn(q + t) + vn(q * 2.3 - t), b = vn(q + vec2(e, 0.0) + t) + vn((q + vec2(e, 0.0)) * 2.3 - t), c = vn(q + vec2(0.0, e) + t) + vn((q + vec2(0.0, e)) * 2.3 - t); normal = normalize((viewMatrix * vec4(normalize(vec3((a - b) * k, 1.0 * e, (a - c) * k)), 0.0)).xyz); }")});this.m={land:a,road:o,build:c,water:l,wire:R1()}}};var di=Uint8Array,xa=Uint16Array,C1=Int32Array,qp=new di([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Xp=new di([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),P1=new di([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jp=function(r,t){for(var e=new xa(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new C1(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Kp=jp(qp,2),Yp=Kp.b,I1=Kp.r;Yp[28]=258,I1[258]=28;var Jp=jp(Xp,0),L1=Jp.b,Uw=Jp.r,lf=new xa(32768);for(Ge=0;Ge<32768;++Ge)Ms=(Ge&43690)>>1|(Ge&21845)<<1,Ms=(Ms&52428)>>2|(Ms&13107)<<2,Ms=(Ms&61680)>>4|(Ms&3855)<<4,lf[Ge]=((Ms&65280)>>8|(Ms&255)<<8)>>1;var Ms,Ge,Eo=(function(r,t,e){for(var n=r.length,i=0,s=new xa(t);i<n;++i)r[i]&&++s[r[i]-1];var a=new xa(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(e){o=new xa(1<<t);var c=15-t;for(i=0;i<n;++i)if(r[i])for(var l=i<<4|r[i],u=t-r[i],f=a[r[i]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[lf[f]>>c]=l}else for(o=new xa(n),i=0;i<n;++i)r[i]&&(o[i]=lf[a[r[i]-1]++]>>15-r[i]);return o}),To=new di(288);for(Ge=0;Ge<144;++Ge)To[Ge]=8;var Ge;for(Ge=144;Ge<256;++Ge)To[Ge]=9;var Ge;for(Ge=256;Ge<280;++Ge)To[Ge]=7;var Ge;for(Ge=280;Ge<288;++Ge)To[Ge]=8;var Ge,Zp=new di(32);for(Ge=0;Ge<32;++Ge)Zp[Ge]=5;var Ge;var D1=Eo(To,9,1);var F1=Eo(Zp,5,1),of=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Fi=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},cf=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},N1=function(r){return(r+7)/8|0},U1=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new di(r.subarray(t,e))};var z1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ni=function(r,t,e){var n=new Error(t||z1[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Ni),!e)throw n;return n},k1=function(r,t,e,n){var i=r.length,s=n?n.length:0,a=i*8,o=!e,c=t.i,l=o||c!=2,u=t.f||0,f=t.p||0,h=t.b||0,p=t.l,g=t.d,x=t.m,d=t.n;if(!i||u&&!p)return o?new di(0):e.subarray(0,t.b||0);o&&(e=new di(i*3));var m=function(O){var J=e.length;if(O>J){var dt=new di(Math.max(J*2,O));dt.set(e),e=dt}};do{if(!p){u=Fi(r,f,1);var v=Fi(r,f+1,3);if(f+=3,v)if(v==1)p=D1,g=F1,x=9,d=5;else if(v==2){var w=Fi(r,f,31)+257,S=Fi(r,f+10,15)+4,M=w+Fi(r,f+5,31)+1;f+=14;for(var E=new di(M),A=new di(19),C=0;C<S;++C)A[P1[C]]=Fi(r,f+C*3,7);f+=S*3;for(var D=of(A),I=(1<<D)-1,R=Eo(A,D,1),C=0;C<M;){var U=R[Fi(r,f,I)];f+=U&15;var y=U>>4;if(y<16)E[C++]=y;else{var V=0,W=0;for(y==16?(W=3+Fi(r,f,3),f+=2,V=E[C-1]):y==17?(W=3+Fi(r,f,7),f+=3):y==18&&(W=11+Fi(r,f,127),f+=7);W--;)E[C++]=V}}var it=E.subarray(0,w),k=E.subarray(w);x=of(it),d=of(k),p=Eo(it,x,1),g=Eo(k,d,1)}else Ni(1);else{var y=N1(f)+4,b=r[y-4]|r[y-3]<<8,_=y+b;if(_>i){c&&Ni(0);break}l&&m(h+b),e.set(r.subarray(y,Math.min(_,y+e.length-h)),h),t.b=h+=b,t.p=f=_*8,t.f=u;continue}if(f>a){c&&Ni(0);break}}l&&m(h+131072);for(var Q=(1<<x)-1,tt=(1<<d)-1,gt=f;;gt=f){var V=p[cf(r,f)&Q],bt=V>>4;if(f+=V&15,f>a){c&&Ni(0);break}if(V||Ni(2),bt<256)e[h++]=bt;else if(bt==256){gt=f,p=null;break}else{var re=bt-254;if(bt>264){var C=bt-257,ee=qp[C];re=Fi(r,f,(1<<ee)-1)+Yp[C],f+=ee}var Xt=g[cf(r,f)&tt],et=Xt>>4;Xt||Ni(3),f+=Xt&15;var k=L1[et];if(et>3){var ee=Xp[et];k+=cf(r,f)&(1<<ee)-1,f+=ee}if(f>a){c&&Ni(0);break}l&&m(h+131072);var rt=h+re;if(h<k){var Et=s-k,z=Math.min(k,rt);for(Et+h<0&&Ni(3);h<z;++h)e[h]=n[Et+h]}for(;h<rt;++h)e[h]=e[h-k]}}t.l=p,t.p=gt,t.b=h,t.f=u,p&&(u=1,t.m=x,t.d=g,t.n=d)}while(!u&&(l||h<e.length));return h!=e.length&&o?U1(e,0,h):e.subarray(0,h)};var O1=new di(0);var B1=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Ni(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},H1=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Vl(r,t){var e=B1(r),n=r.length-e-8,i=H1(r);return(n<0||i>n*1032)&&Ni(6,"invalid gzip data"),k1(r.subarray(e,-8),{i:2},t&&t.out||new di(i),t&&t.dictionary)}var G1=typeof TextDecoder<"u"&&new TextDecoder,V1=0;try{G1.decode(O1,{stream:!0}),V1=1}catch{}var W1=(r,t,e)=>r<t?t:r>e?e:r,q1=r=>[r>>16&255,r>>8&255,r&255],va=r=>q1(r).map(t=>Math.round(Math.pow(t/255,2.2)*255)),Ie={ccpd:{full:"Cobb County Police Department",level:"County",p:[15790578,1522298,13214010,null,null],ink:"#173a7a",text:"COBB COUNTY POLICE",body:["suv","sedan"],call:"Cobb County"},ccso:{full:"Cobb County Sheriff\u2019s Office",level:"County",p:[1118740,1118740,13148746,null,1118740],ink:"#f4d584",text:"COBB SHERIFF",body:["suv"],call:"Sheriff"},mpd:{full:"Marietta Police Department",level:"Cities",p:[1316379,1316379,8226962,15659248,15659248],ink:"#14161b",text:"MARIETTA POLICE",body:["sedan","suv"],call:"Marietta"},spd:{full:"Smyrna Police Department",level:"Cities",p:[15527661,15527661,1923907,null,null],ink:"#1d5b43",text:"SMYRNA POLICE",body:["suv","sedan"],call:"Smyrna"},kpd:{full:"Kennesaw Police Department",level:"Cities",p:[9278616,1842978,1842978,null,null],ink:"#111315",text:"KENNESAW POLICE",body:["sedan","suv"],call:"Kennesaw"},acpd:{full:"Acworth Police Department",level:"Cities",p:[1385279,1385279,15132906,null,null],ink:"#f2f4f6",text:"ACWORTH POLICE",body:["suv"],call:"Acworth"},aupd:{full:"Austell Police Department",level:"Cities",p:[15856110,15856110,10691615,null,null],ink:"#a3241f",text:"AUSTELL POLICE",body:["sedan"],call:"Austell"},pspd:{full:"Powder Springs Police Department",level:"Cities",p:[15790322,4599918,4599918,null,null],ink:"#46306e",text:"POWDER SPRINGS POLICE",body:["suv"],call:"Powder Springs"},ksu:{full:"Kennesaw State University Police",level:"Campuses and schools",p:[1513498,1513498,14855724,null,null],ink:"#f0be3c",text:"UNIVERSITY POLICE",body:["suv"],call:"KSU"},life:{full:"Life University Police",level:"Campuses and schools",p:[15790574,2976568,2976568,null,null],ink:"#2d6b38",text:"CAMPUS POLICE",body:["sedan"],call:"Life University"},ccsd:{full:"Cobb County School District Police",level:"Campuses and schools",p:[15922164,4161460,4161460,null,null],ink:"#1f5d92",text:"SCHOOL POLICE",body:["suv"],call:"Cobb Schools"},ctc:{full:"Chattahoochee Technical College Police",level:"Campuses and schools",p:[15659249,2314362,13004842,null,null],ink:"#23507a",text:"CAMPUS POLICE",body:["suv"],call:"Chattahoochee Tech"},nps:{full:"National Park Service rangers",level:"Campuses and schools",p:[15856110,15856110,3103290,null,null],ink:"#2f5a3a",text:"PARK RANGER",body:["suv"],call:"Park rangers"},gsp:{full:"Georgia State Patrol",level:"State and task force",p:[11120563,1847125,11821854,null,1847125],ink:"#1c2f55",text:"STATE PATROL",body:["sedan"],call:"State Patrol"},gbi:{full:"Georgia Bureau of Investigation",level:"State and task force",p:[987412,987412,987412,null,null],ink:"#fff",text:"",body:["sedan","suv"],call:"GBI",plain:!0},mcs:{full:"Marietta-Cobb-Smyrna Organized Crime Unit",level:"State and task force",p:[2369580,2369580,2369580,null,null],ink:"#fff",text:"",body:["suv"],call:"MCS Task Force",plain:!0},apd:{full:"Atlanta Police Department",level:"Neighbours",p:[1057599,1057599,14278113,15790578,15790578],ink:"#10233f",text:"ATLANTA POLICE",body:["sedan","suv"],call:"Atlanta"},sspd:{full:"Sandy Springs Police Department",level:"Neighbours",p:[15724784,2830131,3112838,null,null],ink:"#2b2f33",text:"SANDY SPRINGS POLICE",body:["suv"],call:"Sandy Springs"},rpd:{full:"Roswell Police Department",level:"Neighbours",p:[1776928,1776928,9317163,null,null],ink:"#f1f1ef",text:"ROSWELL POLICE",body:["suv","sedan"],call:"Roswell"},sfpd:{full:"City of South Fulton Police Department",level:"Neighbours",p:[2435374,5906218,5906218,null,null],ink:"#f2f2f0",text:"SOUTH FULTON POLICE",body:["suv"],call:"South Fulton"},dvpd:{full:"Douglasville Police Department",level:"Neighbours",p:[15790577,2047843,2047843,null,null],ink:"#1f3f63",text:"DOUGLASVILLE POLICE",body:["sedan"],call:"Douglasville"},hpd:{full:"Hiram Police Department",level:"Neighbours",p:[15658730,15658730,8006178,null,null],ink:"#7a2a22",text:"HIRAM POLICE",body:["suv"],call:"Hiram"},wpd:{full:"Woodstock Police Department",level:"Neighbours",p:[2042662,2042662,14209981,null,null],ink:"#ece8d6",text:"WOODSTOCK POLICE",body:["suv"],call:"Woodstock"},fcpd:{full:"Fulton County Police Department",level:"Neighbours",p:[15790578,2106410,3829413,null,null],ink:"#20242a",text:"FULTON COUNTY POLICE",body:["sedan","suv"],call:"Fulton County"},cher:{full:"Cherokee Sheriff\u2019s Office",level:"Neighbours",p:[15855590,5981744,5981744,null,null],ink:"#5b4630",text:"CHEROKEE SHERIFF",body:["suv"],call:"Cherokee County"},dgso:{full:"Douglas County Sheriff\u2019s Office",level:"Neighbours",p:[1316893,1316893,12172995,null,null],ink:"#e6e8ea",text:"DOUGLAS SHERIFF",body:["suv"],call:"Douglas County"},pcso:{full:"Paulding County Sheriff\u2019s Office",level:"Neighbours",p:[15724783,2511932,2511932,null,null],ink:"#26543c",text:"PAULDING SHERIFF",body:["suv","sedan"],call:"Paulding County"},bcso:{full:"Bartow County Sheriff\u2019s Office",level:"Neighbours",p:[3817542,3817542,14070362,null,null],ink:"#f0d48a",text:"BARTOW SHERIFF",body:["suv"],call:"Bartow County"}},hf=[14277597,1842721,8159878,3227727,7215642,15263456,3096371,9206366,2110543,4869456],ff=["silver","black","gray","blue","red","white","green","tan","blue","gray"],Wl=class{async load(t){let e=new Uint8Array(await(await fetch(t("fleet.bin"))).arrayBuffer());e[0]===31&&e[1]===139&&(e=Vl(e));let n=e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength),i=new DataView(n),s=i.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,s))),o=8+s,c={};for(let[l,u]of Object.entries(a.meshes)){let f=new Int16Array(n.slice(o+u.pos,o+u.pos+u.n*6)),h=new Float32Array(u.n*3),p=new Int8Array(n.slice(o+u.nrm,o+u.nrm+u.n*3));for(let g=0;g<u.n;g++){for(let x=0;x<3;x++)h[g*3+x]=u.ctr[x]+f[g*3+x]/32767*u.ext[x];h[g*3]*=-1,h[g*3+2]*=-1,p[g*3]*=-1,p[g*3+2]*=-1}c[l]={P:h,N:p,C:new Uint8Array(n.slice(o+u.col,o+u.col+u.n*3)),K:new Uint8Array(n.slice(o+u.part,o+u.part+u.n)),A:new Uint8Array(n.slice(o+u.ao,o+u.ao+u.n)),I:u.wide?new Uint32Array(n.slice(o+u.idx,o+u.idx+u.m*4)):new Uint32Array(new Uint16Array(n.slice(o+u.idx,o+u.idx+u.m*2)))}}this.raw=c,this.bodies={};for(let l of["sedan","suv","cross"])this.bodies[l]=this.split(c,l);return this.geo=new Map,this.mat=this.material(!1),this.matOn=this.material(!0),this.glass=new ge({color:461067,roughness:.04,metalness:.1,transparent:!0,opacity:.72,envMapIntensity:1.5,depthWrite:!1,blending:Qr,blendSrcAlpha:Ns,blendDstAlpha:Ns}),this.ghost=new Qn({colorWrite:!1,depthWrite:!1}),this.decals=new Map,this}split(t,e){let n=t[e+".L0"],i=[],s=0,a=0;for(let b=0;b<n.K.length;b++)n.K[b]===3&&(s=Math.max(s,n.P[b*3+1]/2),a=Math.max(a,n.P[b*3+2]));a-=s;let o=9,c=0;for(let b=0;b<n.K.length;b++)if(n.K[b]===3){let _=Math.abs(n.P[b*3]);o=Math.min(o,_),c=Math.max(c,_)}let l=(o+c)/2;for(let[b,_]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.push(new G(l*_,s,a*b));let u=(b,_)=>{let w=Math.abs(b.P[_*3]),S=b.P[_*3+1]-s,M=Math.abs(b.P[_*3+2])-a;return S*S+M*M<=(s+.004)**2&&w>o-.12&&w<c+.02&&b.K[_]!==1},f={w:i,R:s,lv:[],floor:9};for(let b=0;b<n.K.length;b++)Math.abs(n.P[b*3])<.5&&Math.abs(n.P[b*3+2])<.8&&(f.floor=Math.min(f.floor,n.P[b*3+1]));for(let b of["L0","L1","L2"]){let _=t[e+"."+b],w=[],S=[];for(let M=0;M<_.I.length;M+=3){let[E,A,C]=[_.I[M],_.I[M+1],_.I[M+2]];if(u(_,E)&&u(_,A)&&u(_,C))_.P[E*3]>0&&_.P[E*3+2]>0&&S.push(E,A,C);else{if(b==="L0"&&Math.max(_.P[E*3+1],_.P[A*3+1],_.P[C*3+1])<f.floor+.16){let D=_.P,I=D[A*3]-D[E*3],R=D[A*3+2]-D[E*3+2],U=D[A*3+1]-D[E*3+1],V=D[C*3]-D[E*3],W=D[C*3+1]-D[E*3+1],it=D[C*3+2]-D[E*3+2],k=R*V-I*it,Q=Math.hypot(U*it-R*W,k,I*W-U*V)||1;if(Math.abs(k/Q)>.6&&Math.max(Math.abs(D[E*3]),Math.abs(D[A*3]),Math.abs(D[C*3]))<c+.04&&![E,A,C].some(tt=>_.K[tt]===6))continue}w.push(E,A,C)}}f.lv.push({g:_,body:w,wh:S})}let h=new Float32Array(128).fill(-1),p=b=>Math.floor((b+3.2)*20),g=n.I,x=n.P;for(let b=0;b<g.length;b+=3)for(let _=0;_<3;_++){let w=g[b+_]*3,S=g[b+(_+1)%3]*3;if(!(n.K[w/3]===3||Math.min(x[w+1],x[S+1])>f.floor+.36))for(let M=0;M<=1;M+=.05){let E=x[w+1]+(x[S+1]-x[w+1])*M;if(E>f.floor+.36||E<f.floor)continue;let A=p(x[w+2]+(x[S+2]-x[w+2])*M);h[A]=Math.max(h[A],Math.abs(x[w]+(x[S]-x[w])*M))}}f.rim=b=>{let _=p(b),w=9;for(let S=_-1;S<=_+1;S++)w=Math.min(w,h[S]<0?Math.abs(b)>2?0:9:h[S]);return w};let d=n,m=0;for(let b=0;b<d.K.length;b++)d.K[b]===1&&Math.abs(d.P[b*3+2]+.1)<.75&&Math.abs(d.P[b*3+1]-s*2.1)<.13&&(m=Math.max(m,Math.abs(d.P[b*3])));f.side=m;let v=0,y=0;for(let b=0;b<d.K.length;b++)v=Math.max(v,d.P[b*3+1]),y=Math.max(y,Math.abs(d.P[b*3+2]));return f.top=v,f.half=y,f}paintOf(t,e,n,i,s,a){let o=Ie[t];if(!o)return va(hf[+t]);let[c,l,u,f,h]=o.p,p=i/e.top,g=Math.abs(a)>.45;return f&&g&&Math.abs(s+.1)<.86&&p>.2&&p<.74?va(f):h!==null&&p>.86?va(h):g&&p<.4?va(l):g&&p<.44?va(u):va(c)}get(t,e,n){let i=t+n+e;if(this.geo.has(i))return this.geo.get(i);let s=this.bodies[t],{g:a,body:o,wh:c}=s.lv[n],l=t+n,u=!!Ie[e],f=this.geo.get("s"+l);f||this.geo.set("s"+l,f={p:new Pt(a.P,3),n:new Pt(a.N,3,!0),k:new Pt(new Uint8Array([...a.K].flatMap((d,m)=>[d,a.A[m]])),2),i:new Pt(new Uint32Array(o),1),w:new Pt(new Uint32Array(c),1)});let h=a.C.slice();for(let d=0;d<a.K.length;d++)a.K[d]===1&&h.set(this.paintOf(e,s,a.P[d*3],a.P[d*3+1],a.P[d*3+2],a.N[d*3]/127),d*3);let p=d=>{let m=new ue;return m.setAttribute("position",f.p),m.setAttribute("normal",f.n),m.setAttribute("color",g),m.setAttribute("aK",f.k),m.setIndex(d),m.boundingSphere=new Qe(new G(0,.8,0),2.8),m},g=new Pt(h,3,!0),x={body:p(f.i),wheel:p(f.w)};return this.geo.set(i,x),x}material(t){return rn(new On({vertexColors:!0,roughness:.5,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),"fleet"+t,e=>{Object.assign(e.uniforms,{uT:tn.time}),e.vertexShader=vt(vt(e.vertexShader,"#include <common>","attribute vec2 aK; varying vec2 vK; varying float vX;"),"#include <begin_vertex>","vK = aK; vX = position.x;");let n=vt(e.fragmentShader,"#include <common>","varying vec2 vK; varying float vX; uniform float uT; int kp;");n=vt(n,"#include <map_fragment>","kp = int(vK.x + 0.5); if (kp == 5) diffuseColor.rgb *= 0.35;"),n=vt(n,"#include <roughnessmap_fragment>","roughnessFactor = kp == 1 ? 0.38 : kp == 2 ? 0.05 : kp == 3 ? 0.9 : kp == 6 ? 0.28 : kp == 8 ? 0.55 : 0.35;"),n=vt(n,"#include <metalnessmap_fragment>","metalnessFactor = kp == 6 ? 0.9 : kp == 1 ? 0.25 : 0.0;"),n=vt(n,"#include <lights_physical_fragment>","if (kp != 1 && kp != 2 && kp != 5 && kp != 4) material.clearcoat = 0.0; material.diffuseColor *= 0.45 + 0.55 * vK.y / 255.0;"),n=vt(n,"#include <emissivemap_fragment>",`if (kp == 4) totalEmissiveRadiance += vec3(1.0, 0.95, 0.85) * 1.8; if (kp == 5) totalEmissiveRadiance += vec3(0.9, 0.03, 0.02) * 0.9; if (kp == 9) { ${t?"float s = 0.5 + 0.5 * sin(uT * 4.488 + (vX > 0.0 ? 0.0 : 3.14159)); totalEmissiveRadiance += vec3(0.05, 0.22, 1.0) * (1.6 + 5.0 * s * s * (3.0 - 2.0 * s));":"totalEmissiveRadiance += vec3(0.01, 0.03, 0.10);"} }`),e.fragmentShader=n.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")})}decal(t){let e=this.decals.get(t);if(e)return e;let n=Ie[t],i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.fillStyle=n.ink,s.textAlign="center",s.textBaseline="middle";let a=n.text.split(" "),o=n.text.length>12,c=o?[a.slice(0,-1).join(" "),a[a.length-1]]:[n.text],l=(f,h,p)=>{do s.font=`italic 900 ${p}px Sw, Arial Black, sans-serif`,p-=3;while(s.measureText(f).width>492&&p>12);s.fillText(f,256,h)};o?(l(c[0],30,44),l(c[1],88,82)):l(c[0],64,96);let u=new Ls(i);return u.colorSpace=Ze,u.anisotropy=4,this.decals.set(t,e=new ge({map:u,transparent:!0,alphaTest:.05,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:!1})),e}prep(t){Ie[t]?.level==="Neighbours"&&!(this.done||=new Set).has(t)&&(this.done.add(t),this.run([()=>this.decal(t),...Ie[t].body.flatMap(e=>[0,1,2].map(n=>()=>this.get(e,t,n)))]))}async warm(){let t=[];for(let e of["sedan","suv","cross"])for(let n of[0,1,2])t.push(()=>this.get(e,"0",n));for(let e of Object.keys(Ie))if(Ie[e].level!=="Neighbours"){Ie[e].plain||t.push(()=>this.decal(e));for(let n of Ie[e].body)for(let i of[0,1,2])t.push(()=>this.get(n,e,i))}for(let e=1;e<hf.length;e++)for(let n of["sedan","suv","cross"])for(let i of[0,1,2])t.push(()=>this.get(n,String(e),i));return this.run(t)}async run(t){for(let e of t){let n=performance.now();e(),await new Promise(i=>setTimeout(i,performance.now()-n>6?24:4))}}under(t){let e=this._u||(this._u={});return this.uMat||=ma(!1),e[t]||(e[t]=pa(Ul(this.bodies[t]),0))}random(){return{body:["sedan","suv","cross","sedan"][Math.random()*4|0],key:String(Math.random()*hf.length|0)}}make(t,e){return new uf(this,t,e)}},X1=r=>r._bar||(r._bar=(()=>{let t=r.raw["police.L0"],e=new ue,n=t.C;e.setAttribute("position",new Pt(t.P,3)),e.setAttribute("normal",new Pt(t.N,3,!0)),e.setAttribute("color",new Pt(n,3,!0)),e.setAttribute("aK",new Pt(new Uint8Array([...t.K].flatMap((s,a)=>[s,t.A[a]])),2));let i=[];for(let s=0;s<t.I.length;s+=3)t.P[t.I[s]*3+1]>1.3&&i.push(t.I[s],t.I[s+1],t.I[s+2]);return e.setIndex(i),e})()),uf=class{constructor(t,e,n){this.F=t,this.body=e,this.key=n,this.cop=!!Ie[n];let i=this.b=t.bodies[e];this.root=new Ee,this.root.rotation.order="YXZ",this.lv=-1,this.m=new oe(t.get(e,n,1).body,t.mat),this.m.receiveShadow=!0,this.sh=new oe(t.get(e,n,2).body,t.ghost),this.sh.castShadow=!0;let s=t.raw[e+".L0g"],a=t._g||(t._g={});if(!a[e]){let o=a[e]=new ue;o.setAttribute("position",new Pt(s.P,3)),o.setAttribute("normal",new Pt(s.N,3,!0)),o.setIndex(new Pt(s.I,1))}if(this.g=new oe(a[e],t.glass),this.g.renderOrder=2,this.root.add(this.m,this.sh,this.g),this.w=i.w.map(o=>{let c=new oe(t.get(e,n,1).wheel,t.mat),l=new Ee;l.position.copy(o);let u=new Ee,f=new Ee;if(f.position.set(-i.w[0].x,-i.w[0].y,-i.w[0].z),f.add(c),u.add(f),o.x<0){let h=new Ee;h.rotation.y=Math.PI,h.add(u),l.add(h)}else l.add(u);return this.root.add(l),{piv:l,spin:u,q:c,s:o.x<0?-1:1}}),this.cop&&(this.bar=new oe(X1(t),t.mat),this.bar.position.set(0,i.top-1.5,e==="suv"?-.12:0),Ie[n].plain&&(this.bar.scale.set(.62,.7,.8),this.bar.position.set(0,i.top-1.62,e==="suv"?1.02:.7)),this.root.add(this.bar),Ie[n].text)){let o=t._pl||(t._pl=new kn(1.62,.4));for(let c of[1,-1]){let l=new oe(o,t.decal(n));l.position.set(c*(i.side+.012),i.R*2.13,-.12),l.rotation.y=c*Math.PI/2,l.rotation.order="YXZ",l.rotation.x=-.06,l.receiveShadow=!0,this.root.add(l),(this.dec||=[]).push(l)}}this.ang=0,this.hurt=0,this.un=new oe(t.under(e),t.uMat),this.un.receiveShadow=!0,this.un.visible=!1,this.root.add(this.un)}lights(t){this.bar&&(this.bar.material=t?this.F.matOn:this.F.mat)}set(t,e,n,i,s,a,o,c,l){this.root.position.set(t,e,n),this.root.rotation.set(s,i,a),this.ang+=c/this.b.R;let u=l<24?0:l<75?1:2;if(u!==this.lv){this.lv=u;let f=this.F.get(this.body,this.key,u);this.m.geometry=this.own?this.own[u]:f.body;for(let h of this.w)h.q.geometry=f.wheel;if(this.g.visible=u===0,this.un.visible=u===0,this.dec)for(let h of this.dec)h.visible=u<2}this.w.forEach((f,h)=>{f.piv.rotation.y=h<2?o:0,f.spin.rotation.x=this.ang*f.s})}dent(t,e,n,i,s){let a=W1((s-1.5)/14,0,1);if(a<=0)return;this.hurt+=a,this.own||(this.own=[0,1,2].map(l=>{let u=this.F.get(this.body,this.key,l).body,f=u.clone();return f.setIndex(u.index),f.setAttribute("aK",u.attributes.aK),f.setAttribute("color",u.attributes.color.clone()),f}));let o=.06+.3*a,c=Math.random()*6;for(let l of this.own){let u=l.attributes.position,f=l.attributes.color,h=l.attributes.normal;for(let p=0;p<u.count;p++){let g=u.getX(p),x=u.getY(p),d=u.getZ(p),m=(g-t)/.8,v=(x-.6)/.6,y=(d-e)/1,b=m*m+v*v+y*y;if(b>=1)continue;let _=(1-b)*(1-b),w=.6+.4*Math.sin(g*9+c)*Math.sin(d*8+x*11+c);u.setXYZ(p,g+n*o*_*w,x-o*.15*_*w,d+i*o*_*w);let S=1-.5*_*a;f.setXYZ(p,f.getX(p)*S,f.getY(p)*S,f.getZ(p)*S),h.setXYZ(p,h.getX(p)+Math.sin(g*13+c)*_*.5,h.getY(p),h.getZ(p)+Math.sin(d*12+c)*_*.5)}u.needsUpdate=f.needsUpdate=h.needsUpdate=!0}this.m.geometry=this.own[Math.max(0,this.lv)]}repair(){this.own&&(this.own.forEach(t=>t.dispose()),this.own=null),this.hurt=0,this.lv=-1}free(){this.repair(),this.root.removeFromParent()}};var je=(r,t,e)=>r<t?t:r>e?e:r,Ao=r=>Math.atan2(Math.sin(r),Math.cos(r)),wn=Math.random;var gr=(r,t)=>{let e=r.cum||(r.cum=[]);if(e[t])return e[t];let n=r.P.at[t],i=r.P.len[t],s=new Float32Array(i);for(let a=1;a<i;a++)s[a]=s[a-1]+Math.hypot(r.X[n+a]-r.X[n+a-1],r.Z[n+a]-r.Z[n+a-1]);return e[t]=s},tm=(r,t,e,n=0)=>{let i=r.P,s=i.lanes[t],a=i.hw[t];if(i.f[t]&fi.ONE){let u=(a*2-.7)/Math.max(1,s);return(n%Math.max(1,s)+.5)*u-a+.35}let c=Math.max(1,Math.floor(s/2)),l=(a-.35)/Math.max(1,s/2);return e*(a-.35-l*(n%c+.5))},Ro=class{constructor(t,e,n,i,s,a=0){this.G=t,this.q=[{c:e,p:n,dir:s}],this.s=i,this.k=a}get cur(){return this.q[0]}ok(){return this.q.length&&this.G.slots[this.cur.c.slot]===this.cur.c}next(t,e){let n=t.c.P,i=t.dir>0?n.b[t.p]:n.a[t.p],s=n.len[t.p],a=n.at[t.p],o=t.dir>0?a+s-1:a,c=t.dir>0?o-1:o+1,l=t.c.X[o]-t.c.X[c],u=t.c.Z[o]-t.c.Z[c],f=Math.hypot(l,u)||1;if(this.plan?.length){for(;this.plan.length;){let x=this.plan.shift();if(x.from===i&&this.G.slots[x.c.slot]===x.c)return x}if(e)return null}let h=[],p=0;for(let x of this.G.arms(i)){if(x.c===t.c&&x.p===t.p)continue;let d=x.c.P,m=d.f[x.p];if(d.c[x.p]===8||m&fi.TUNNEL||m&fi.ONE&&x.e===1)continue;let v=x.e?d.at[x.p+1]-1:d.at[x.p],y=x.e?v-1:v+1,b=x.c.X[y]-x.c.X[v],_=x.c.Z[y]-x.c.Z[v],w=(l*b+u*_)/(f*(Math.hypot(b,_)||1));if(w<-.75)continue;let S=this.straight?Math.pow(Math.max(.02,w+.8),8)*(9-d.c[x.p]):Math.pow(Math.max(.05,w+.9),3)*(9.5-d.c[x.p]);p+=S,h.push([S,{c:x.c,p:x.p,dir:x.e?-1:1}])}if(!h.length)return null;if(this.straight)return h.sort((x,d)=>d[0]-x[0])[0][1];let g=wn()*p;for(let[x,d]of h)if((g-=x)<=0)return d;return h[0][1]}len(t){let e=gr(t.c,t.p);return e[e.length-1]}ahead(t,e){let n=this.s+t,i=0;for(;;){let s=this.q[i],a=this.len(s);if(n<=a)return this.at(s,n,e);if(i===this.q.length-1){let o=this.next(s,this.strict);if(!o||this.q.length>60)return e.end=!0,this.at(s,a,e);this.q.push(o)}n-=a,i++}}at(t,e,n){let i=gr(t.c,t.p),s=i.length,a=i[s-1],o=t.dir>0?e:a-e,c=0;for(;c<s-2&&i[c+1]<o;)c++;let l=t.c.P.at[t.p]+c,u=je((o-i[c])/(i[c+1]-i[c]||1),0,1),f=t.c.X,h=t.c.Z,p=f[l+1]-f[l],g=h[l+1]-h[l],x=Math.hypot(p,g)||1;p/=x,g/=x;let d=tm(t.c,t.p,t.dir,this.k)*(this.mid?.35:1);return n.x=f[l]+(f[l+1]-f[l])*u-g*d,n.z=h[l]+(h[l+1]-h[l])*u+p*d,n.y=t.c.Y[l]+(t.c.Y[l+1]-t.c.Y[l])*u,n.yaw=Math.atan2(p*t.dir,g*t.dir),n.mph=t.c.P.mph[t.p],n.cl=t.c.P.c[t.p],n.e=t,n}track(t,e,n){for(let i=0;i<6;i++){let s=this.cur,a=gr(s.c,s.p),o=s.c.P.at[s.p],c=s.c.X,l=s.c.Z,u=1e9,f=0;for(let p=0;p<a.length-1;p++){let g=c[o+p],x=l[o+p],d=c[o+p+1]-g,m=l[o+p+1]-x,v=d*d+m*m||1e-6,y=je(((t-g)*d+(e-x)*m)/v,0,1),b=(t-g-d*y)**2+(e-x-m*y)**2;b<u&&(u=b,f=a[p]+Math.sqrt(v)*y)}let h=a[a.length-1];if(this.s=s.dir>0?f:h-f,this.off=Math.sqrt(u),this.s>h-.6&&this.q.length>1){this.q.shift(),this.s=0;continue}if(this.s>h-.6){let p=this.next(s,this.strict);if(!p)return!1;this.q=[p],this.s=0;continue}return!0}return!0}};function j1(r,t,e,n){let i=[e.c.P.a[e.p],e.c.P.b[e.p]],s=e.x,a=e.z,o=[],c=new Map,l=t.c.P,u=[[t.dir>0?l.b[t.p]:l.a[t.p],0]];n&&u.push([t.dir>0?l.a[t.p]:l.b[t.p],30]);let f=m=>{let v=r.arms(m)[0];if(!v)return[s,a];let y=v.e?v.c.P.at[v.p+1]-1:v.c.P.at[v.p];return[v.c.X[y],v.c.Z[y]]},h=(m,v,y,b)=>{let _=c.get(m);if(_&&_.g<=v)return;let[w,S]=f(m),M=v+Math.hypot(w-s,S-a)*.55;c.set(m,{g:v,via:y,prev:b});let E=o.length;for(o.push([M,m,v]);E>0;){let A=E-1>>1;if(o[A][0]<=o[E][0])break;[o[A],o[E]]=[o[E],o[A]],E=A}};for(let[m,v]of u)h(m,v,null,null);let p=0,g=null;for(;o.length&&p++<2600;){let m=o[0],v=o.pop();if(o.length){o[0]=v;let _=0;for(;;){let w=2*_+1,S=w+1,M=_;if(w<o.length&&o[w][0]<o[M][0]&&(M=w),S<o.length&&o[S][0]<o[M][0]&&(M=S),M===_)break;[o[M],o[_]]=[o[_],o[M]],_=M}}let[,y,b]=m;if(!(c.get(y).g<b)){if(y===i[0]||y===i[1]){g=y;break}for(let _ of r.arms(y)){let w=_.c.P,S=w.f[_.p];if(w.c[_.p]===8||S&fi.ONE&&_.e===1&&(!n||w.c[_.p]<2))continue;let M=gr(_.c,_.p);h(_.e?w.a[_.p]:w.b[_.p],b+M[M.length-1]*[.55,.7,.75,.8,.9,1.1,1.15,1.4][w.c[_.p]],{c:_.c,p:_.p,dir:_.e?-1:1,from:y},y)}}}if(g===null)return null;let x=[];for(let m=g;m!==null;){let v=c.get(m);v.via&&x.unshift(v.via),m=v.prev}let d=x.length?x[0].from:g;return x.push({c:e.c,p:e.p,dir:g===i[0]?1:-1,from:g}),x.flip=d!==u[0][0],x}var ql=class{constructor(t,e){this.W=t,this.view=e,this.x=this.z=this.yaw=this.v=this.sx=this.sz=this.w=this.y=this.pitch=this.roll=this.steer=0,this.o={},t.scene.add(e.root)}put(t,e,n,i,s){this.x=t,this.z=e,this.yaw=n,this.v=i,this.y=s,this.sx=this.sz=this.w=0,this.fit=!1}go(t,e,n,i,s,a){let o=e-this.x,c=n-this.z,l=Math.hypot(o,c),u=Ao(Math.atan2(o,c)-this.yaw),f=Math.max(0,this.v),h=l>.5?2*Math.sin(je(u,-1.5,1.5))/Math.max(4.5,l):0;Math.abs(u)>1.5&&(h=Math.sign(u)*.19),h=je(h,-.19,.19);let p=a/Math.max(9,f*f);Math.abs(h)>p&&(i=Math.min(i,Math.sqrt(a/Math.max(.001,Math.abs(h)))),h=Math.sign(h)*p);let g=Math.atan(h*2.75);this.steer+=je(g-this.steer,-t*3,t*3),this.v+=je(i-this.v,-11*t,s*t*(this.v>45?.55:1)),this.move(t,Math.tan(this.steer)/2.75*this.v)}move(t,e){this.w*=Math.exp(-2.6*t),this.yaw+=(e+this.w)*t;let n=Math.exp(-2.8*t);this.sx*=n,this.sz*=n,this.x+=(Math.sin(this.yaw)*this.v+this.sx)*t,this.z+=(Math.cos(this.yaw)*this.v+this.sz)*t}show(t,e){let n=this.W.g,i=Math.sin(this.yaw),s=Math.cos(this.yaw),a=Math.hypot(this.x-e.x,this.z-e.z),o=(h,p)=>(n.yref=this.y+.5,n.height(this.x+p*s+h*i,this.z-p*i+h*s,this.o)),c,l=0,u=0;if(a<160){let h=(o(1.35,.7)+o(1.35,-.7))/2,p=(o(-1.35,.7)+o(-1.35,-.7))/2,g=o(0,.8),x=o(0,-.8);c=(h+p)/2,l=-Math.atan2(h-p,2.7),u=Math.atan2(g-x,1.6)}else c=o(0,0);let f=this.fit?Math.min(1,t*14):1;this.fit=!0,this.y+=(c-this.y)*Math.min(1,f*1.6),this.pitch+=(l-this.pitch)*f,this.roll+=(je(u,-.4,.4)-this.roll)*f,this.kind=this.o.kind,this.view.root.visible=a<900,this.dist=a,a<900&&this.view.set(this.x,this.y,this.z,this.yaw,this.pitch,this.roll,this.steer,this.v*t,a)}hit(t,e){let n=this.W,i=Math.sin(this.yaw),s=Math.cos(this.yaw),a=0;if(!t.touch||Math.abs(this.x-t.pos.x)>6||Math.abs(this.z-t.pos.z)>6||Math.abs(this.y-t.pos.y+.46)>1.5)return 0;for(let o of[1.45,.5,-.5,-1.45]){let c=this.x+o*i,l=this.z+o*s,u=t.touch(c,l,.92);if(!u)continue;let f=t.hits.length,h=i*this.v+this.sx,p=s*this.v+this.sz,g=t.bump(u.x,u.z,u.nx,u.nz,.16,.35,Math.min(.35,u.pen*.55),"car",e,h,p),x=Math.min(.35,u.pen*.5);if(this.x-=u.nx*x,this.z-=u.nz*x,g>200){let d=-u.nx*g/e,m=-u.nz*g/e,v=d*i+m*s;this.v+=v,this.sx+=d-v*i,this.sz+=m-v*s,this.w+=je(((u.z-this.z)*-u.nx-(u.x-this.x)*-u.nz)*g/3200,-3.2,3.2);let y=t.hits[f];if(y){let b=u.x-this.x,_=u.z-this.z;a=Math.max(a,y.imp),this.view.dent(je(b*s-_*i,-1,1),je(b*i+_*s,-2.3,2.3),-(u.nx*s-u.nz*i),-(u.nx*i+u.nz*s),y.imp)}}}return a}world(t){let e=this.W.g,n=e.O,i=e.f,s=i.walls.get(i.ck(this.x+n.x,this.z+n.y)),a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=0;for(let l of[1.35,-1.35]){let u=this.x+l*a,f=this.z+l*o,h=(p,g,x)=>{this.x+=p*x,this.z+=g*x;let d=a*this.v*p+o*this.v*g+this.sx*p+this.sz*g;d<0&&(c=Math.max(c,-d),this.v*=je(1-Math.abs(a*p+o*g)*1.05,.02,1),this.sx-=Math.min(0,this.sx*p+this.sz*g)*p,this.w+=(p*o-g*a)*Math.min(1.2,-d*.06)*Math.sign(l))};if(s)for(let p of s){let g=u+n.x-p.ax,x=f+n.y-p.az,d=g*p.tx+x*p.tz,m=g*p.tz-x*p.tx;d>-.3&&d<p.l+.3&&m<1.05&&m>-1.8&&h(p.tz,-p.tx,Math.min(.6,1.05-m))}if(t)for(let p of t){let g=u-p.x,x=f-p.z,d=Math.hypot(g,x),m=p.r+1;d<m&&d>.01&&h(g/d,x/d,m-d)}}return c}},Xl=class{constructor(t,e){this.W=t,this.n=e,this.cars=[],this.t=0,this.a={}}spawn(t,e,n){let i=this.W.g.f,s=this.W.g.O,a=this.W.fleet;for(let o=0;o<6;o++){let c=wn()*6.283,l=n?60+wn()*260:230+wn()*190,u=t.pos.x+Math.sin(c)*l,f=t.pos.z+Math.cos(c)*l,h=i.nearest(u+s.x,f+s.y,60,(S,M)=>S.P.c[M]<(wn()<.7?6:7)&&!(S.P.f[M]&(fi.TUNNEL|fi.ROUND|fi.LINK)));if(!h)continue;let p=h.x-s.x,g=h.z-s.y,x=Math.hypot(p-t.pos.x,g-t.pos.z);if(x<(n?35:170)||x>440||!n&&x<260&&(p-e.position.x)*this.W.look.x+(g-e.position.z)*this.W.look.z>0||this.cars.some(S=>Math.hypot(S.x-p,S.z-g)<16))continue;let d=h.c.P.f[h.p]&fi.ONE||wn()<.5?1:-1,m=gr(h.c,h.p),v=m[h.i-h.c.P.at[h.p]]+h.t*(m[h.i-h.c.P.at[h.p]+1]-m[h.i-h.c.P.at[h.p]]),y=new Ro(i,h.c,h.p,d>0?v:m[m.length-1]-v,d,wn()*4|0),b=y.at(y.cur,y.s,{}),_=a.random(),w=new ql(this.W,a.make(_.body,_.key));return w.route=y,w.put(b.x-s.x,b.z-s.y,b.yaw,b.mph*.447*.8,h.y),w.pace=.82+wn()*.3,w.mass=_.body==="sedan"?1500:2e3,this.cars.push(w),w}return null}update(t,e,n,i){let s=this.W.g.O;this.t-=t,this.t<=0&&(this.t=.35,this.cars.length<this.n&&this.spawn(e,n)),this.cars=this.cars.filter(a=>{let o=Math.hypot(a.x-e.pos.x,a.z-e.pos.z);if(o>520||!a.route.ok()||a.gone)return a.view.free(),!1;if(a.wreck)a.wreck+=t,a.v*=1-Math.min(1,t*1.6),Math.abs(a.v)<.4&&(a.v=0),a.move(t,0),a.wreck>25&&o>150&&(a.gone=!0);else{let l=a.route;l.track(a.x+s.x,a.z+s.y)||(a.gone=o>120,a.v*=.9);let u=l.ahead(je(a.v*.55,5,16),this.a),f=l.ahead(je(a.v*1.7,12,48),this.b||(this.b={})),h=Math.abs(Ao(f.yaw-a.yaw)),p=u.mph*.447*a.pace*(u.cl===6?.8:1);h>.3&&(p=Math.min(p,13/(.6+h))),f.end&&(p=Math.min(p,4));let g=Math.sin(a.yaw),x=Math.cos(a.yaw),d=(b,_,w,S)=>{let M=b-a.x,E=_-a.z,A=M*g+E*x,C=Math.abs(M*x-E*g);A>0&&A<9+a.v*1.3&&C<S&&(p=Math.min(p,Math.max(0,Math.max(0,w)+(A-8.5)*.8)))};o<80&&d(e.pos.x,e.pos.z,e.v.x*g+e.v.z*x,2.1);for(let b of this.cars)b!==a&&Math.abs(b.x-a.x)<40&&Math.abs(b.z-a.z)<40&&d(b.x,b.z,b.v*Math.cos(b.yaw-a.yaw),1.9);let m=u.x-s.x,v=u.z-s.y,y=1e9;for(let b of i)y=Math.min(y,Math.hypot(b.x-a.x,b.z-a.z));y<70&&(p=Math.min(p,5),m+=-Math.cos(u.yaw)*1.3,v+=Math.sin(u.yaw)*1.3),a.go(t,m,v,p,3,5.5)}let c=a.hit(e,a.mass);return c>2.2&&(a.wreck=a.wreck||.01,this.W.onTraffic?.(c)),(Math.abs(a.sx)+Math.abs(a.sz)>1||a.wreck)&&a.world(null),a.show(t,n.position),!0})}shift(t,e){for(let n of this.cars)n.x-=t,n.z-=e}clear(){for(let t of this.cars)t.view.free();this.cars=[]}},K1=["southbound","southeast","eastbound","northeast","northbound","northwest","westbound","southwest"],$p=r=>K1[Math.round((r+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8],Qp=new Set(Object.keys(Ie).filter(r=>/^(Cities|Campuses|Neighbours)/.test(Ie[r].level))),jl=class{constructor(t,e){this.W=t,this.max=e,this.units=[],this.heat=0,this.time=0,this.evade=0,this.bust=0,this.trail=[],this.a={},this.b={},this.next=0,this.calm=6,this.cool=0,this.seen=0,this.down=0,this.block=20,this.agencies=new Set,this.act=new Set,this.num=100+(wn()*80|0),this.sol=[]}get on(){return this.heat>0}who(t,e){let n=this.W.g,i=n.zone(t,e),s=n.h.stations,a=c=>c.sort((l,u)=>Math.hypot(l.x-t,l.z-e)-Math.hypot(u.x-t,u.z-e))[0];if(i>=11){let c=So[i];if(c)return{a:c[0],city:c[1],st:a(s.filter(l=>l.a===c[0]))||((this.none||={})[c[0]]||={a:c[0],n:""})}}let o=i>20?i-20:i;return{a:"ccpd",city:i>20?"Mableton":i?"Cobb County":"Outside Cobb",st:o?s.find(c=>c.n==="Precinct "+o):a(s.slice()),out:!i}}local(t,e,n,i=n){let s=new Set,a=this.W.g,o=(c,l)=>{for(let u of[0,.5,1])for(let f=0;f<(u?8:1);f++){let h=a.zone(t+Math.sin(f*.785)*c*u,e+Math.cos(f*.785)*c*u),p=So[h];p&&(l||h>40)&&s.add(p[0])}};o(n,!0),i>n&&o(i,!1);for(let c of a.h.stations)c.a==="ccsd"&&Math.hypot(c.x-t,c.z-e)<n+900&&s.add(c.a);return s}ground(t,e,n,i=this.heat||1){let s=this.local(t,e,120,500),a=[this.who(t,e).a,"ccpd","ccso",...s],o=["kpd","acpd","aupd","pspd"].some(c=>s.has(c));return(i>1||n===0)&&a.push("gsp"),i>2&&!o&&!(this.W.g.zone(t,e)>40)&&a.push("mcs"),i>3&&a.push("gbi"),[...new Set(a)]}pick(t,e,n){let i=this.ground(t,e,n),s=c=>this.units.filter(l=>l.a===c&&!l.dead&&(l.mode==="chase"||l.mode==="block")).length,a=c=>c===i[0]?/^(nps|ctc|life|ksu)$/.test(c)?2:4:{ccpd:3,ccso:2,gsp:2}[c]||1,o=i.filter(c=>!s(c));return o.length?o[0]:i.sort((c,l)=>(s(c)+.5)/a(c)-(s(l)+.5)/a(l))[0]}start(t,e){if(this.heat)return;this.heat=1,this.time=0,this.evade=0,this.bust=0,this.down=0,this.block=15,this.next=0,this.trail=[],this.agencies=new Set,this.jt=0,this.ghost=!1,this.act=new Set,this.hold=null,this.gt=0,this.gk="",this.home=t,this.seen=0;let n=Ie[t.a];this.W.ui.chase(t,e),this.say(t.a,`${e}. Units responding${t.n?" from "+(t.n===n.call+" Police"?"the station":t.n):""}.`)}say(t,e){this.W.ui.radio(Ie[t].call,e,t)}unit(t,e,n,i,s,a,o){let c=Ie[t],l=new ql(this.W,this.W.fleet.make(c.body[wn()*c.body.length|0],t));return l.a=t,l.put(e,n,i,s,a),l.mode=o,l.role=this.num%4,l.id=this.num++,l.hp=34,l.replan=0,l.stuck=0,l.view.lights(o==="chase"||o==="block"),this.units.push(l),l}call(t,e){let n=this.W,i=n.g.O,s=n.g.f,a=t.speed,o=a>6?t.v.x/a:n.look.x,c=a>6?t.v.z/a:n.look.z,l=s.nearest(t.pos.x+i.x,t.pos.z+i.y,60,null,t.pos.y),u=l?l.c.P.c[l.p]:5,f=this.pick(t.pos.x+i.x,t.pos.z+i.y,u),h=this.units.length,p=wn()<(a>14?.68:.4),g=this.home?.r&&!this.units.length?this.home:null;if(g){let x=g.r.x-i.x,d=g.r.z-i.y,m=Math.hypot(x-t.pos.x,d-t.pos.z);if(m<420&&m>45){let v=Math.abs(Math.sin(Math.atan2(g.r.ux,g.r.uz)-Math.atan2(t.pos.x-x,t.pos.z-d))),y=(t.pos.x-x)*g.r.ux+(t.pos.z-d)*g.r.uz>0?1:-1;return this.unit(g.a,x,d,Math.atan2(g.r.ux*y,g.r.uz*y),12,s.land(g.r.x,g.r.z),"chase")}}for(let x=0;x<9;x++){let d=p?170+a*2.6+wn()*110:95+wn()*90,m=(p?0:Math.PI)+(wn()-.5)*(p?1.1:1.8),v=t.pos.x+(o*Math.cos(m)-c*Math.sin(m))*d,y=t.pos.z+(c*Math.cos(m)+o*Math.sin(m))*d,b=s.nearest(v+i.x,y+i.y,90,(C,D)=>C.P.c[D]<8&&!(C.P.f[D]&fi.TUNNEL));if(!b)continue;let _=b.x-i.x,w=b.z-i.y,S=Math.hypot(_-t.pos.x,w-t.pos.z);if(S<70||(_-e.position.x)*n.look.x+(w-e.position.z)*n.look.z>0&&S<235&&!n.g.hidden(e.position.x,e.position.z,_,w)||this.units.some(C=>Math.hypot(C.x-_,C.z-w)<12))continue;let E=b.c.P.f[b.p]&fi.ONE,A=E||(t.pos.x-_)*b.ux+(t.pos.z-w)*b.uz>0?1:-1;return this.unit(f,_,w,Math.atan2(b.ux*A,b.uz*A),p?E?Math.min(a*.7,30):17:Math.min(a+9,46),b.y,"chase")}return null}barricade(t,e){let n=this.W,i=n.g.O,s=n.g.f,a=s.nearest(t.pos.x+i.x,t.pos.z+i.y,30,(E,A)=>E.P.c[A]<8,t.pos.y);if(!a)return;let o=t.v.x*a.ux+t.v.z*a.uz>0?1:-1;if(a.c.P.f[a.p]&fi.ONE&&o<0)return;let c=gr(a.c,a.p),l=a.i-a.c.P.at[a.p],u=c[l]+a.t*(c[l+1]-c[l]),f=new Ro(s,a.c,a.p,o>0?u:c[c.length-1]-u,o,0);f.straight=!0,f.mid=!0;let h=f.ahead(je(t.speed*7.5,260,430),{});if(h.end)return;let p=h.e.c,g=h.e.p,x=p.P.hw[g],d=p.P.f[g];if(x>9.5||d&fi.BRIDGE)return;for(let E of this.units.filter(A=>A.mode==="chase"&&!A.dead&&!A.los&&A.d>90).sort((A,C)=>C.d-A.d).slice(0,e?1:x>5.5?3:2))E.gone=!0;let m=tm(p,g,h.e.dir,0)*.35,v=Math.sin(h.yaw),y=Math.cos(h.yaw),b=h.x-i.x+y*m*h.e.dir,_=h.z-i.y-v*m*h.e.dir,w=e?1:x>5.5?3:2,S=[0,1,2].map(()=>"");for(let E=0;E<w;E++){S[E]=this.pick(h.x,h.z,h.cl);let A=e?x+2.6:(E-(w-1)/2)*4.7+(E?.8:-.2);this.unit(S[E],b-y*A,_+v*A,h.yaw+Math.PI/2+(E%2?.35:-.3),0,h.y,"block")}let M=p.names[p.P.name[g]].split("|")[0].replace(/ (Northeast|Northwest|Southeast|Southwest)$/,"");e&&n.strip(b,_,h.yaw,x*1.25,h.y),this.say(S[0],e?`Spikes down${M?" on "+M:""}.`:`Roadblock set${M?" on "+M:""}. Hold the line.`)}update(t,e,n){this.px=e.pos.x,this.pz=e.pos.z;let i=this.W,s=i.g.O,a=e.pos.x+s.x,o=e.pos.z+s.y,c=e.speed;if(this.calm=Math.max(0,this.calm-t),!this.on){if(this.next-=t,this.next<0){this.next=3;for(let d of this.local(a,o,120,1500))i.fleet.prep(d);if(this.units.filter(d=>d.mode==="patrol").length<3&&i.free){let d=i.streets.spawn(e,n);if(d){i.streets.cars.pop(),d.view.free();let m=this.who(d.x+s.x,d.z+s.y).a,v=d.route.cur;(v?v.c.P.c[v.p]:5)===0&&wn()<.6?m="gsp":wn()<.2&&!(i.g.zone(d.x+s.x,d.z+s.y)>40)&&(m="ccso");let b=this.unit(m,d.x,d.z,d.yaw,d.v,d.y,"patrol");b.route=d.route}}for(let d of i.g.h.stations)if(Math.hypot(d.x-a,d.z-o)<420&&!this.units.some(v=>v.st===d))for(let v=0;v<3;v++){let y=d.r,b=(d.x-y.x)*-y.uz+(d.z-y.z)*y.ux>0?1:-1,_=(v-1)*4.2,w=y.hw+5.2,S=y.x+y.ux*_-y.uz*w*b,M=y.z+y.uz*_+y.ux*w*b,E=this.unit(d.a,S-s.x,M-s.y,Math.atan2(y.uz*b,-y.ux*b),0,i.g.f.height(S,M),"parked");E.st=d}}let g=i.limit*.447;for(let x of this.units){let d=Math.hypot(x.x-e.pos.x,x.z-e.pos.z);if(this.calm||!i.free)break;if(x.mode==="parked"&&d<75&&c>24&&c>g+9){this.start(x.st,"Speeding past the station");break}if(x.mode==="patrol"&&d<62&&c>g+11&&!i.g.hidden(x.x,x.z,e.pos.x,e.pos.z)){this.start(this.who(a,o).st,`${Math.round(c*2.237)} in a ${Math.round(i.limit)}`);break}}}let l=this.units.filter(g=>g.mode==="chase"&&!g.dead),u=1e9,f=!1,h=0;if(this.on){this.time+=t;let g=this.trail[this.trail.length-1];if(this.ghost||(!g||Math.hypot(g[0]-e.pos.x,g[1]-e.pos.z)>4)&&(this.trail.push([e.pos.x,e.pos.z,c]),this.trail.length>420&&this.trail.shift()),this.lt=(this.lt||0)-t,this.lt<0){this.lt=.3;for(let y of this.units)y.d=Math.hypot(y.x-e.pos.x,y.z-e.pos.z),y.los=!y.dead&&y.mode!=="parked"&&y.d<(this.ghost?24:230)&&(y.d<28||!i.g.hidden(y.x,y.z,e.pos.x,e.pos.z))}for(let y of this.units)if(!y.dead&&(y.mode==="chase"||y.mode==="block")){let b=Math.hypot(y.x-e.pos.x,y.z-e.pos.z);if(u=Math.min(u,b),y.los&&b<150&&(f=!0),b<9.5&&h++,b<260&&(y.los||b<60)&&!this.act.has(y.a)){this.agencies.add(y.a),this.act.add(y.a);let _=this.agencies.size;i.ui.join(y.a,this.act),_>1&&!((this.jt||0)>this.time)&&(this.jt=this.time+5,this.say(y.a,[`${Ie[y.a].call} is with you.`,`${Ie[y.a].call} joining the chase.`,`${Ie[y.a].call} has him in sight.`][_%3]))}}if((this.gt-=t)<0){this.gt=.7;for(let E of this.local(a,o,120,1500))i.fleet.prep(E);let y=this.local(a,o,620),b=this.who(a,o),_=new Set;for(let E of this.units)!E.dead&&(E.mode==="chase"||E.mode==="block")&&Qp.has(E.a)&&!y.has(E.a)&&(E.mode="done",E.view.lights(!1),_.add(E.a));for(let E of[...this.act])Qp.has(E)&&!y.has(E)&&(this.act.delete(E),_.add(E));if(_.size){let E=[..._][0],A=Ie[b.a].call;this.say(E,`${/^(ksu|life|ccsd|ctc)$/.test(E)?"He\u2019s off our campus":E==="nps"?"He\u2019s out of the park":`He\u2019s out of ${Ie[E].call}`}. ${A}, he\u2019s yours.`),this.chat=9,this.jt=this.time+4,this.next=Math.min(this.next,.3)}let w=i.g.f.nearest(a,o,60,null,e.pos.y),S=this.ground(a,o,w?w.c.P.c[w.p]:5,5),M=S.join()+[...this.act].join();M!==this.gk&&(this.gk=M,i.ui.ground(S,this.act))}this.seen+=f?t:0;let x=je(1+Math.floor((this.seen+this.down*7+(this.extra||0))/17),1,5);x>this.heat&&(this.heat=x,i.ui.heat(x),this.say(["","","gsp","ccpd","gbi","ccso"][x],["","","Troopers are on the way.","Roadblocks up. Every city on his route, get ready.","GBI is rolling. We want this one.","Everybody with a car, bring him in."][x]));let d=Math.min(this.max,[0,4,6,8,9,10][this.heat]),m=this.units.filter(y=>!y.dead&&(y.mode==="chase"||y.mode==="block")).length;if(m>d+1){let y=l.filter(b=>!b.los&&b.d>90).sort((b,_)=>_.d-b.d)[0];y&&(y.gone=!0)}if(this.next-=t,m<d&&this.next<0&&this.evade<6&&!this.ghost){let y=this.call(e,n);this.next=y?m<4?.5:2.6-this.heat*.35:.25}if(this.block-=t,this.heat>=2&&this.block<0&&c>15&&f&&(this.block=21-this.heat*2.4,this.sp=!this.sp,this.barricade(e,this.sp&&this.heat>1)),this.ghost&&f&&u<24&&(this.ghost=!1,this.say(l.find(y=>y.los)?.a||"ccpd",`He switched cars. Now it\u2019s ${/^[aeiou]/i.test(i.car)?"an":"a"} ${i.car[0].toLowerCase()+i.car.slice(1)}.`)),this.evade=je(this.evade+(f?-t*3:(this.ghost?2.2:1)*t),0,14),f)this.lost=!1;else if(!this.lost&&this.evade>3){this.lost=!0;let y=i.street;this.say(this.who(a,o).a,`Lost visual${y?" near "+y:""}. Spread out.`)}if(this.evade>=14){this.end("escaped");return}let v=i.foot.on?i.people.list.some(y=>y.kind==="officer"&&!(y.scared>0)&&Math.hypot(y.x-e.pos.x,y.z-e.pos.z)<(i.foot.me.real<1.4?4.6:1.7))&&(h=3):c<2.6&&h>0&&f;if(this.bust=je(this.bust+(v?t*(.55+.2*h):-t*1.4),0,2.6),this.bust>=2.6){this.end("busted");return}if(this.chat=(this.chat??9)-t,this.chat<0&&f){this.chat=11+wn()*8;let y=i.street,b=l.find(_=>_.los)||l[0];b&&y&&c>8&&this.say(b.a,[`${i.car} ${$p(Math.atan2(e.v.x,e.v.z))} on ${y}, ${Math.round(c*2.237)} miles an hour.`,`Still with him on ${y}.`,`${y}, ${$p(Math.atan2(e.v.x,e.v.z))}. He is not slowing down.`][wn()*3|0])}}if(this.on&&l.length>=Math.min(this.max,4)){let g=l.filter(x=>!x.los&&Math.hypot(x.x-e.pos.x,x.z-e.pos.z)>270).sort((x,d)=>d.d-x.d)[0];g&&(this.sw=(this.sw||0)+t)>1.2&&(this.sw=0,g.gone=!0)}[...l].sort((g,x)=>Math.hypot(g.x-e.pos.x,g.z-e.pos.z)-Math.hypot(x.x-e.pos.x,x.z-e.pos.z)).forEach((g,x)=>g.rank=x),this.units=this.units.filter(g=>{let x=Math.hypot(g.x-e.pos.x,g.z-e.pos.z);if(x>(g.mode==="chase"?760:560)||g.gone||g.mode==="patrol"&&!g.route.ok())return g.view.free(),!1;if(g.dead)g.v*=1-Math.min(1,t*1.5),g.move(t,0),g.dead+=t,g.dead>1&&wn()<t*5&&x<160&&i.fx.puff(g.x+Math.sin(g.yaw)*1.5,g.y+1,g.z+Math.cos(g.yaw)*1.5,0,1.4,0,.5,2.4,1.8,.3,[.2,.2,.21]),g.dead>22&&x>160&&(g.gone=!0);else if(g.mode==="chase")this.pursue(g,t,e,x);else if(g.mode==="patrol"){let m=g.route;m.track(g.x+s.x,g.z+s.y)||(g.gone=x>100);let v=m.ahead(je(g.v*.55,5,16),this.a),y=m.ahead(je(g.v*1.7,12,48),this.b),b=Math.abs(Ao(y.yaw-g.yaw)),_=v.mph*.447*.85;b>.3&&(_=Math.min(_,12/(.6+b)));let w=e.pos.x-g.x,S=e.pos.z-g.z,M=w*Math.sin(g.yaw)+S*Math.cos(g.yaw),E=Math.abs(w*Math.cos(g.yaw)-S*Math.sin(g.yaw));M>0&&M<22&&E<2&&(_=Math.min(_,Math.max(0,c+(M-9)*.7))),g.go(t,v.x-s.x,v.z-s.y,_,3,5.5),this.on&&(g.mode="chase",g.view.lights(!0))}else g.v*=1-Math.min(1,t*2),g.move(t,0),this.on&&g.mode==="parked"&&g.st===this.home&&l.length<this.max&&x<200&&(g.mode="chase",g.view.lights(!0)),g.mode==="block"&&x>40&&(e.pos.x-g.x)*e.v.x+(e.pos.z-g.z)*e.v.z>0&&c>4&&(g.mode="chase",g.role=2);let d=g.hit(e,g.view.body==="suv"?2250:1800);if(d>1.2&&(this.W.onCop?.(g,d),g.hp-=Math.max(0,d-1.5)*1.15,!this.on&&d>1.4&&!this.calm&&this.start(this.who(a,o).st,"Hit a patrol car"),this.on&&(this.extra=(this.extra||0)+Math.min(2,d*.18))),x<130&&g.mode!=="parked"){let m=g.world(x<90?i.g.solids(g.x,g.z,this.sol):null);m>5&&(g.hp-=m*.8,g.view.dent(0,2.1,0,-1,m*.7),x<90&&i.fx.spark(g.x+Math.sin(g.yaw)*2,g.y+.5,g.z+Math.cos(g.yaw)*2,0,1,0,8))}g.hp<=0&&!g.dead&&(g.dead=.01,g.view.lights(!1),this.down++,i.ui.down(g));for(let m of this.units)if(m!==g){let v=g.x-m.x,y=g.z-m.z,b=Math.hypot(v,y);if(b<2.5&&b>.01){let _=(2.5-b)*.5;g.x+=v/b*_,g.z+=y/b*_}}return g.show(t,n.position),!0})}pursue(t,e,n,i){if(this.ghost&&!t.los&&(n=this.gh,i=Math.hypot(t.x-n.pos.x,t.z-n.pos.z),i<34)){t.v*=1-Math.min(1,e*1.6),t.move(e,0);return}let s=this.W,a=s.g.O,o=s.g.f,c=n.speed,l=Math.max([0,54,60,66,71,77][this.heat]||54,Math.min(84,c+7)),u,f,h=l;t.replan-=e;let p=Math.sin(t.yaw),g=Math.cos(t.yaw);if(t.los&&i<85){let x=n.pos.x,d=n.pos.z,m=je(i/26,0,1.1),v=c>3?n.v.x/c:p,y=c>3?n.v.z/c:g,b=t.rank%4,_=0,w=0,S=c+je((i-7)*.55,-6,22);if(c>6)if(b===0){let M=t.role&1?1:-1;_=y*M*1.1-v*1.7,w=-v*M*1.1-y*1.7,S=c+(this.heat>1?je(i*.7,3.2,20):je((i-6.5)*.6,-4,14))}else b===1?(_=y*2.9+v*3.5,w=-v*2.9+y*3.5,S=c+je(((x+_-t.x)*v+(d+w-t.z)*y)*.9,-5,16)):b===2?(_=-y*2.9+v*1.5,w=v*2.9+y*1.5,S=c+je(((x+_-t.x)*v+(d+w-t.z)*y)*.9,-5,16)):(_=-v*9,w=-y*9);else{let M=t.role*1.57+t.id,E=s.foot.on?6.5:4.6;_=Math.sin(M)*E,w=Math.cos(M)*E,S=je((i-E-(s.foot.on?1.5:0))*1.1,0,15)}u=x+n.v.x*m*.8+_,f=d+n.v.z*m*.8+w,h=Math.min(l+6,S),t.route=null,t.ti=void 0}else{let x=-1;if(t.ti===void 0||t.replan<0){for(let d=this.trail.length-1;d>0&&d>this.trail.length-220;d--)if(Math.abs(this.trail[d][0]-t.x)<14&&Math.abs(this.trail[d][1]-t.z)<14){x=d;break}x>=0?t.ti=x:t.ti=void 0}if(t.ti!==void 0&&this.trail.length){let d=Math.min(this.trail.length-1,t.ti);for(;d<this.trail.length-1&&Math.hypot(this.trail[d][0]-t.x,this.trail[d][1]-t.z)<7+t.v*.32;)d++;t.ti=d;let m=this.trail[d],v=this.trail[Math.min(this.trail.length-1,d+6)];u=m[0],f=m[1];let y=Math.abs(Ao(Math.atan2(v[0]-t.x,v[1]-t.z)-t.yaw));h=y>.25?Math.min(l,20/(.45+y)):l,d===this.trail.length-1&&i>50&&(t.ti=void 0),t.route=null}else{if(!t.route||!t.route.ok()||t.replan<0){t.replan=1.6+wn();let d=o.nearest(t.x+a.x,t.z+a.y,60,(v,y)=>v.P.c[y]<8,t.y),m=o.nearest(n.pos.x+a.x+n.v.x*1.5,n.pos.z+a.y+n.v.z*1.5,90,(v,y)=>v.P.c[y]<8,n.pos.y);if(d&&m){let v=d.ux*p+d.uz*g>0?1:-1,y=j1(o,{c:d.c,p:d.p,dir:v},m,!0);if(y){let b=gr(d.c,d.p),_=d.i-d.c.P.at[d.p],w=b[_]+d.t*(b[_+1]-b[_]),S=y.flip?-v:v,M=t.route=new Ro(o,d.c,d.p,S>0?w:b[b.length-1]-w,S,0);M.mid=!0,M.plan=y,M.straight=!0}else t.route=null}}if(t.route&&(t.route.track(t.x+a.x,t.z+a.y)||(t.route=null)),t.route){let d=t.route.ahead(je(t.v*.5,6,20),this.a),m=t.route.ahead(je(t.v*1.5,14,60),this.b),v=Math.abs(Ao(m.yaw-t.yaw));u=d.x-a.x,f=d.z-a.y,h=v>.25?Math.min(l,15/(.35+v)):Math.min(l,Math.max(29,d.mph*.447*2.5))}else u=n.pos.x,f=n.pos.z,h=16}i>160&&(h*=1.15)}if(t.out&&s.foot.on&&i>42&&(t.out=0,s.people.drop(t.cop),t.cop=null),t.out){s.foot.on||(t.out-=e,t.out<=0&&(t.out=0,s.people.drop(t.cop))),t.v*=1-Math.min(1,e*6),t.move(e,0);return}if(s.foot.on&&i<19&&Math.abs(t.v)<3.5&&s.people.list.filter(x=>x.kind==="officer").length<5){let x=Math.sin(t.yaw),d=Math.cos(t.yaw);t.cop=s.people.add("officer",t.x+d*1.7,t.y,t.z-x*1.7,t.yaw),t.cop&&(t.cop.scared=.35,t.out=2.2)}if(t.back>0){t.back-=e,t.v+=(-6-t.v)*Math.min(1,e*4),t.steer=-.4*(t.role&1?1:-1),t.move(e,-t.steer*.5);return}t.go(e,u,f,h,10.5+this.heat*.6,12.5),Math.abs(t.v)<2&&i>12?(t.stuck+=e,t.stuck>1.6&&(t.stuck=0,t.jam=(t.jam||0)+1,t.back=1.1,t.jam>3&&i>70&&(t.gone=!0))):t.stuck=Math.max(0,t.stuck-e*.5)}end(t){let e={how:t,station:this.home,time:this.time,heat:this.heat,down:this.down,agencies:[...this.agencies],by:this.units.filter(n=>n.mode==="chase"&&!n.dead).sort((n,i)=>Math.hypot(n.x-this.px,n.z-this.pz)-Math.hypot(i.x-this.px,i.z-this.pz))[0]?.a};this.heat=0,this.extra=0,this.evade=0,this.bust=0,this.calm=9,this.next=4,this.ghost=!1;for(let n of this.units)(n.mode==="chase"||n.mode==="block")&&(n.view.lights(t==="busted"),t==="escaped"&&(n.mode="done"));this.W.ui.end(e)}lose(t,e,n){this.ghost=!0,this.gh={pos:{x:t,y:e,z:n},v:{x:0,z:0},speed:0};for(let i of this.units)i.los=!1}shift(t,e){this.gh&&(this.gh.pos.x-=t,this.gh.pos.z-=e);for(let n of this.units)n.x-=t,n.z-=e;for(let n of this.trail)n[0]-=t,n[1]-=e}clear(){for(let t of this.units)t.view.free();this.units=[],this.heat=0,this.trail=[],this.evade=this.bust=0,this.extra=0,this.ghost=!1}};function Y1(r=1024,t=640){let e=document.createElement("canvas");e.width=r,e.height=t;let n=e.getContext("2d"),i=r/1024;n.scale(i,i);let s=t/i;n.fillStyle="#0d4a33",n.beginPath(),n.roundRect(0,0,1024,s,46),n.fill(),n.strokeStyle="#f3f4ee",n.lineWidth=11,n.beginPath(),n.roundRect(20,20,984,s-40,32),n.stroke(),n.fillStyle="#f3f4ee",n.textAlign="center",n.textBaseline="alphabetic";let a=(o,c,l,u,f,h="")=>{let p=420;do{n.font=`${h} ${c} ${p}px Sw, Arial, sans-serif`;try{n.fontStretch="expanded"}catch{}p-=4}while(n.measureText(o).width>u);return n.fillText(o,512,f),p};return a("Welcome to",700,0,470,148),a("COBB",900,0,900,470),n.font="600 74px Sw, Arial, sans-serif",n.fillText("county",512,566),e}var Co=class{constructor(t,e){this.g=t,this.scene=e,this.on=new Map;let n=new Ls(Y1());n.colorSpace=Ze,n.anisotropy=8,this.face=new ge({map:n,roughness:.45,transparent:!0,alphaTest:.4}),this.back=new ge({color:9146256,roughness:.6,metalness:.4}),this.post=new ge({color:5981748,roughness:.9}),this.pg=new kn(6.2,3.875),this.bg=new jn(6,3.7,.08),this.tg=new jn(.24,1,.24),this.tg.translate(0,.5,0)}spot(t){let e=this.g.f,n={},i=null;if(!e.nearest(t.x,t.z,60,(u,f)=>u.P.c[f]<=4))return null;let a=t.x,o=t.z,c=t.ux,l=t.uz;for(let u=0;u<420;u+=12){let f=e.nearest(a,o,30,(g,x)=>g.P.c[x]<=4&&!(g.P.f[x]&2));if(!f)return i;let h=f.ux*c+f.uz*l>0?1:-1;c=f.ux*h,l=f.uz*h;let p=f.c.P.hw[f.p];for(let g of[6,8]){let x=f.x-l*(p+g),d=f.z+c*(p+g),m=e.height(x,d,n);if(!(f.c.P.f[f.p]&4)&&n.e>3.2&&!n.deck&&!e.isPaved(x,d)&&Math.abs(m-f.y)<3&&this.g.zone(f.x,f.z))return{x,z:d,y:Math.max(m,f.y-.8),g:m,ux:c,uz:l,rx:f.x,rz:f.z,ry:f.y,hw:p}}a=f.x+c*12,o=f.z+l*12}return i}update(t,e){this.g.h.ways.forEach((n,i)=>{let s=Math.hypot(n.x-t,n.z-e),a=this.on.has(i);if(s<1e3&&!a&&this.g.sq.get(Math.floor((n.x-this.g.h.gx)/2048)+"_"+Math.floor((n.z-this.g.h.gz)/2048))){let o=this.spot(n);if(!o){this.on.set(i,null);return}let c=new Ee,l=new oe(this.pg,this.face),u=new oe(this.bg,this.back);l.position.set(0,4.7,.06),u.position.set(0,4.7,0),u.castShadow=!0,c.add(l,u);for(let p of[-2.3,2.3]){let g=new oe(this.tg,this.post);g.position.set(p,-1.2,-.18),g.scale.y=7.4,g.castShadow=!0,c.add(g)}let f=Math.atan2(-o.ux,-o.uz)-.16;c.rotation.y=f,this.scene.add(c);let h=[-2.3,2.3].map(p=>({x:o.x+Math.cos(f)*p,z:o.z-Math.sin(f)*p,y:o.y,r:.2}));(this.g.extra||=[]).push(...h),this.on.set(i,{G:c,s:o,ex:h}),this.place()}else if(a&&s>1500){let o=this.on.get(i);o&&(o.G.removeFromParent(),this.g.extra=this.g.extra.filter(c=>!o.ex.includes(c))),this.on.delete(i)}}),this.g.h.stations.forEach((n,i)=>{let s="s"+i,a=Math.hypot(n.x-t,n.z-e),o=this.on.has(s);if(a<700&&!o&&this.g.sq.get(Math.floor((n.r.x-this.g.h.gx)/2048)+"_"+Math.floor((n.r.z-this.g.h.gz)/2048))){let c=n.r,l=(n.x-c.x)*-c.uz+(n.z-c.z)*c.ux>0?1:-1,u=11,f=c.hw+3.6,h=c.x+c.ux*u-c.uz*f*l,p=c.z+c.uz*u+c.ux*f*l,g=this.g.f.height(h,p),x=new Ee,d=new Ls(this.board(n));d.colorSpace=Ze,d.anisotropy=8;let m=new ge({map:d,roughness:.5}),v=new oe(new jn(4.2,1.6,.3),this.back);v.position.y=1.35,v.castShadow=!0;let y=new oe(new jn(4.6,1.4,.6),new ge({color:8012854,roughness:.9}));y.position.y=-.12;for(let w of[1,-1]){let S=new oe(new kn(4.1,1.5),m);S.position.set(0,1.35,.16*w),w<0&&(S.rotation.y=Math.PI),x.add(S)}x.add(v,y);let b=Math.atan2(c.ux,c.uz);x.rotation.y=b,this.scene.add(x);let _=[-1.7,0,1.7].map(w=>({x:h+Math.cos(b)*w,z:p-Math.sin(b)*w,y:g,r:.3}));(this.g.extra||=[]).push(..._),this.on.set(s,{G:x,s:{x:h,z:p,y:g},ex:_}),this.place()}else if(o&&a>1100){let c=this.on.get(s);c.G.removeFromParent(),this.g.extra=this.g.extra.filter(l=>!c.ex.includes(l)),this.on.delete(s)}})}board(t){let e=document.createElement("canvas");e.width=820,e.height=300;let n=e.getContext("2d"),i=Ie[t.a];n.fillStyle="#f2f1ea",n.fillRect(0,0,820,300),n.fillStyle="#16233c",n.fillRect(0,0,820,22),n.fillRect(0,278,820,22),n.textAlign="center";let s=(o,c,l,u)=>{do n.font=`${u} ${l}px Sw, Arial, sans-serif`,l-=3;while(n.measureText(o).width>760);n.fillText(o,410,c)},a=t.n.startsWith(i.call)||t.n.startsWith(i.text[0]+i.text.slice(1).toLowerCase());return s(t.a==="ccpd"?"Cobb County Police":t.a==="ccso"?"Cobb County Sheriff":t.n,138,96,900),s(t.a==="ccpd"||t.a==="ccso"?t.n:t.w,232,62,600),e}place(){for(let t of this.on.values())t&&t.G.position.set(t.s.x-this.g.O.x,t.s.y,t.s.z-this.g.O.y)}};var Po=r=>document.querySelector(r),Kl=class{constructor(t,e){this.c=t,this.act=e,this.open=!1,this.cells=new WeakMap;let n=t.h,i=n.stations;this.sel=-1,this.list=Po("#alist");let s=Po("#acan");this.cv=s,this.g=s.getContext("2d"),this.paths={};for(let[l,u]of Object.entries(n.map)){let f=new Path2D;for(let h=0;h<u.length;){let p=u[h++];for(let g=0;g<p;g++,h+=2)f[g?"lineTo":"moveTo"](u[h]*2,u[h+1]*2)}this.paths[l]=f}let a=l=>{let u=new Path2D;for(let f of l){for(let h=0;h<f.length;h+=2)u[h?"lineTo":"moveTo"](f[h]*2,f[h+1]*2);u.closePath()}return u};this.county=a(n.county),this.lakes=a(n.lakes),this.cities=Object.entries(n.cities).map(([l,u])=>({n:l,x:u.x,z:u.z,p:a(u.r)}));let o=[1e9,1e9,-1e9,-1e9];for(let l of n.county)for(let u=0;u<l.length;u+=2)o[0]=Math.min(o[0],l[u]*2),o[1]=Math.min(o[1],l[u+1]*2),o[2]=Math.max(o[2],l[u]*2),o[3]=Math.max(o[3],l[u+1]*2);this.b=o;let c=(l,u,f)=>{let h=document.createElement("button");return h.innerHTML="<b></b><span></span>",h.querySelector("b").textContent=l,h.querySelector("span").textContent=u,h.addEventListener("click",()=>this.pick(f)),this.list.append(h),h};this.rows=[c("The county line","Cobb Parkway at the river",-1),...i.map((l,u)=>c(l.w,e.name(l),u))],Po("#ago").addEventListener("click",()=>this.sel<0?e.line():e.start(i[this.sel])),Po("#acl").addEventListener("click",()=>{this.show(!1),e.close()}),s.addEventListener("click",l=>{let u=s.getBoundingClientRect(),[f,h]=this.inv(l.clientX-u.left,l.clientY-u.top),p=1e9,g=-1;i.forEach((x,d)=>{let m=Math.hypot(x.x-f,x.z-h);m<p&&(p=m,g=d)}),p/this.mpp<34&&this.pick(g)}),addEventListener("resize",()=>this.open&&this.draw()),addEventListener("keydown",l=>{l.code==="Escape"&&this.open&&(this.show(!1),e.close())})}pick(t){this.sel=t,this.rows.forEach((e,n)=>e.setAttribute("aria-pressed",n===t+1)),this.rows[t+1].scrollIntoView({block:"nearest",inline:"nearest"}),this.draw()}show(t,e){if(this.open=t,this.ph=e||this.ph,Po("#atlas").hidden=!t,t){let n=this.act.done();this.rows.forEach((i,s)=>s&&i.classList.toggle("done",n.has(s-1))),this.pick(this.sel)}}inv(t,e){return[(t-this.ox)*this.mpp,(e-this.oy)*this.mpp]}draw(){let t=this.cv,e=t.clientWidth,n=t.clientHeight,i=Math.min(2,devicePixelRatio||1),s=this.g,a=this.b;if(!e)return;t.width=e*i,t.height=n*i;let o=this.mpp=Math.max((a[2]-a[0])/(e-28),(a[3]-a[1])/(n-28));this.ox=e/2-(a[0]+a[2])/2/o,this.oy=n/2-(a[1]+a[3])/2/o,s.setTransform(i/o,0,0,i/o,this.ox*i,this.oy*i),s.fillStyle="#1c2a2a",s.fill(this.county),s.save(),s.clip(this.county),s.fillStyle="#263a3a";for(let p of this.cities)s.fill(p.p);s.fillStyle="#1d4254",s.fill(this.lakes),s.lineJoin=s.lineCap="round";for(let[p,g,x]of[[4,.55,"#4a5f5c"],[3,.9,"#647b76"],[2,1.3,"#8ea39b"],[1,1.5,"#a9bab0"],[0,2.4,"#ffb648"]])s.lineWidth=g*o,s.strokeStyle=x,s.stroke(this.paths[p]);s.restore(),s.lineWidth=2*o,s.strokeStyle="#f3f4ee",s.stroke(this.county),s.setTransform(i,0,0,i,0,0);let l=(p,g)=>[p/o+this.ox,g/o+this.oy];s.textAlign="center",s.font=`700 ${e<500?10:12}px Sw, sans-serif`,s.lineWidth=3,s.strokeStyle="#0b1211cc",s.fillStyle="#dfe6df";for(let p of this.cities){let[g,x]=l(p.x,p.z);s.strokeText(p.n,g,x+18),s.fillText(p.n,g,x+18)}let u=this.act.done();this.c.h.stations.forEach((p,g)=>{let[x,d]=l(p.x,p.z),m=g===this.sel;s.beginPath(),s.arc(x,d,m?9:6,0,7),s.fillStyle=u.has(g)?"#39b37a":"#4a8dff",s.fill(),s.lineWidth=m?3:1.6,s.strokeStyle=m?"#fff":"#0b1211",s.stroke()});let{x:f,z:h}=this.c.h.ways.find(p=>p.name.startsWith("Cobb Parkway")&&p.z>0)||this.c.h.ways[0];{let[p,g]=l(f,h),x=this.sel<0;s.fillStyle="#0d4a33",s.strokeStyle="#fff",s.lineWidth=x?3:1.5,s.beginPath(),s.roundRect(p-8,g-6,16,12,2),s.fill(),s.stroke()}if(this.ph&&document.body.classList.contains("drive")){let[p,g]=l(this.ph.pos.x+this.c.O.x,this.ph.pos.z+this.c.O.y);s.beginPath(),s.arc(p,g,6,0,7),s.fillStyle="#ff5a1f",s.fill(),s.lineWidth=2,s.strokeStyle="#fff",s.stroke()}}block(t){let e=this.cells.get(t);if(e)return e;this.cells.set(t,e=new Map);for(let n=0;n<t.P.n;n++){let i=t.P.c[n];if(i===8&&t.P.f[n]&16)continue;let s=t.P.at[n],a=t.P.at[n+1],o=s+(a-s>>1),c=Math.floor((t.X[o]-t.ox)/512)+","+Math.floor((t.Z[o]-t.oz)/512),l=e.get(c);l||e.set(c,l=[new Path2D,new Path2D,new Path2D,new Path2D]);let u=l[i===0?3:i<=4?2:i===8?0:1];for(let f=s;f<a;f++)u[f===s?"moveTo":"lineTo"](t.X[f]-t.ox,t.Z[f]-t.oz)}return e}mini(t,e,n,i,s){let a=this.c.O,o=n.pos.x+a.x,c=n.pos.z+a.y,l=e/330;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e*2,e*2),t.save(),t.beginPath(),t.arc(e,e,e-3,0,7),t.fillStyle="rgba(9,16,17,.62)",t.fill(),t.clip(),t.translate(e,e*1.2),t.scale(l,l),t.rotate(Math.PI+i),t.lineCap=t.lineJoin="round";let u=[];for(let h of this.c.sq.values())if(h&&o>h.ox-520&&o<h.ox+2568&&c>h.oz-520&&c<h.oz+2568){let p=this.block(h);for(let[g,x]of p){let[d,m]=g.split(",").map(Number),v=h.ox+d*512+256,y=h.oz+m*512+256;Math.abs(v-o)<680&&Math.abs(y-c)<680&&u.push([h,x])}}for(let[h,p,g]of[[0,4,"rgba(170,185,180,.35)"],[1,8,"#a8b5b0"],[2,13,"#eef1ea"],[3,19,"#ffb648"]]){t.lineWidth=p,t.strokeStyle=g;for(let[x,d]of u)t.save(),t.translate(x.ox-o,x.oz-c),t.stroke(d[h]),t.restore()}let f=(h,p,g,x)=>{t.beginPath(),t.arc(h-o,p-c,g,0,7),t.fillStyle=x,t.fill()};for(let h of this.c.h.stations)Math.abs(h.x-o)<520&&Math.abs(h.z-c)<520&&(t.save(),t.translate(h.x-o,h.z-c),t.rotate(-Math.PI-i),t.fillStyle="#4a8dff",t.fillRect(-15,-15,30,30),t.lineWidth=4,t.strokeStyle="#fff",t.strokeRect(-15,-15,30,30),t.restore());for(let h of s)!h.dead&&h.mode!=="parked"&&h.mode!=="done"&&f(h.x+a.x,h.z+a.y,12,h.mode==="patrol"?"#9cc0ff":"#4a8dff");t.restore(),t.translate(e,e*1.2),t.beginPath(),t.moveTo(0,-15),t.lineTo(10,12),t.lineTo(0,6),t.lineTo(-10,12),t.closePath(),t.fillStyle="#ff5a1f",t.fill(),t.lineWidth=2,t.strokeStyle="#fff",t.stroke()}};var nm=[3809817,4860958,6043684,7226416,8212277,9329983,10907467,12880485,14725260],pf=[14241597,3895222,15778620,2829104,15658730,4037211,9323693,16747546,1752220,8359053,12597547,1454684,16046256,7032634,15221651,986898,10134961],mf=[2042436,2829104,3951459,5918792,1381656,7240587,12102026,4864815,2571050],im=[1184274,2759186,4007446,8003359,1916810,15132390,13934615,3046706],sm=[921104,1380364,1774092,2890256,4007446,5913122,8014372,9054746,11570519,13677178,13224388,7040885],rm=[15921904,1381658,4864815,12597547,3895222,8359053,14272416,2239044],Ui={cap:1,crop:2,long:4,bun:8,tail:16,afro:32,locs:64,pack:128,hood:256,skirt:512,sneaker:1024,dress:2048,boot:4096},J1=r=>`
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
`;function Z1(r,t){if(r.version!==2)throw new Error("people data: version "+r.version);let e=0;for(let o of r.lods){if(o.reg2.count!==o.verts*3)throw new Error("people data: reg2 is not 3 floats per vertex");for(let c of Object.values(o))c&&typeof c=="object"&&"offset"in c&&"length"in c&&(e=Math.max(e,c.offset+c.length))}if(t.byteLength<e)throw new Error("people data: people2.bin is short");let n=r.variants.length,i=r.frames,s=r.lods.map(o=>{let c=S=>new Uint16Array(t,S.offset,S.length/2),l=S=>new Float32Array(t,S.offset,S.length/4),u=S=>new Uint8Array(t,S.offset,S.length),f=o.verts,h=c(o.stand),p=o.texWidth,g=new Float32Array(f*3),x=new Float32Array(f*3);for(let S=0;S<f;S++)for(let M=0;M<3;M++)g[S*3+M]=Ci.fromHalfFloat(h[2*S*4+M]),x[S*3+M]=Ci.fromHalfFloat(h[(2*S+1)*4+M]);let d=new ue;d.setAttribute("position",new Pt(g,3)),d.setAttribute("normal",new Pt(x,3)),d.setAttribute("aInfo",new Pt(l(o.info).slice(),4)),d.setAttribute("aReg",new Pt(l(o.reg).slice(),4));let m=l(o.reg2),v=new Float32Array(f*4);for(let S=0;S<f;S++)v.set([m[S*3],m[S*3+1],m[S*3+2]],S*4);d.setAttribute("aReg2",new Pt(v,4)),d.setIndex(new Pt(c(o.index).slice(),1)),d.boundingSphere=new Qe(new G(0,.9,0),1.2);let y=(S,M,E,A)=>{let C=new zn(S,M,E,Mn,A);return C.minFilter=C.magFilter=ln,C.generateMipmaps=!1,C.needsUpdate=!0,C},b=y(h.slice(),p,n*o.rowsPerFrame,An),_=y(u(o.anim).slice(),p,n*(i.perVariant-1)*o.rowsPerFrame,Bn),w={tStand:{value:b},tAnim:{value:_},uDmax:{value:Array.from({length:8},(S,M)=>new ae(...o.dmax[Math.min(M,n-1)]))},uH:{value:Array.from({length:8},(S,M)=>r.variants[Math.min(M,n-1)].H)}};return{geo:d,uniforms:w,decl:J1({rowsPerFrame:o.rowsPerFrame,walk:i.walk})}}),a=Array.from({length:8},(o,c)=>new _e(...r.variants[Math.min(c,n-1)].face));return{name:"B",lods:s,face:a,bodies:n,hf:!1,sole:.3,meta:r}}var $1=`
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
`,Q1=`
vRest = pedRest; vReg = aReg; vArmS = aReg2.x; vInfo = aInfo; vPal = iPal; vHair = iHair; vOut = iOut; vVar = iPose.z;
vShoeHF = aReg2.yz;   // a shoe vertex: height above the sole, distance forward of the heel (m)
{ float sb = floor(iAnim.z / 1024.0 + 0.001); vShoeT = mod(sb, 2.0) > 0.5 ? 0.0 : (mod(floor(sb / 2.0), 2.0) > 0.5 ? 1.0 : 2.0); }   // which shoe (mask bits 1024 / 2048 / 4096): sneaker, dress shoe, boot
`,ty=`
#define SHOE_CUFF_SNEAKER 0.112
#define SHOE_CUFF_DRESS 0.118
#define SOLE_SNEAKER 0.030
#define SOLE_DRESS 0.016
#define SOLE_BOOT 0.024
`,ey=`
varying vec3 vRest; varying vec4 vReg; varying float vArmS; varying vec2 vShoeHF;
flat varying vec4 vInfo; flat varying vec4 vPal; flat varying vec4 vHair; flat varying vec4 vOut; flat varying float vVar; flat varying float vShoeT;
uniform vec3 uSkin[${nm.length}]; uniform vec3 uTop[${pf.length}]; uniform vec3 uBot[${mf.length}]; uniform vec3 uAcc[${im.length}];
uniform float uSole; uniform vec3 uHair[${sm.length}]; uniform vec3 uShoe[${rm.length}];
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
`;function em(r,t,e,n){Object.assign(r.uniforms,e.uniforms),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+$1+e.decl);let i=`vec3 pedP = vec3(0.0, 1.1, 0.0), pedN = vec3(0.0, 1.0, 0.0), pedRest = vec3(0.0);
if (!pedHidden()) pedPose(pedP, pedN, pedRest);   // an unworn part is collapsed to a point and never pays for the pose reads
`;n?(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i+`vec3 objectNormal = pedN;
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>",`vec3 transformed = pedP;
`+Q1),r.uniforms.uSkin={value:nm.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uTop={value:pf.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uBot={value:mf.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uAcc={value:im.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uHair={value:sm.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uShoe={value:rm.map(s=>new G(...new Vt(s).toArray()))},r.uniforms.uFace={value:t.face},r.uniforms.uSole={value:t.sole??1},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+ty+ey).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= pedColor();`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.32, pedGloss);
roughnessFactor = mix(roughnessFactor, 1.0, pedMatte);`)):r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",i+`vec3 transformed = pedP;
`)}var df={skin:3,top:3,bot:1,acc:0,hair:1,shoe:0,masc:.9,dress:0,sleeve:1,cover:1,jacket:1,tight:0,variant:1,mask:Ui.crop|Ui.hood|Ui.sneaker},ny={you:()=>({...df,skin:2,top:3,bot:4,shoe:0}),officer:()=>({...df,skin:Math.random()*9|0,top:3,bot:0,shoe:1,jacket:0,sleeve:.36,variant:[1,3,5,0][Math.random()*4|0],mask:Ui.crop|Ui.cap|Ui.boot}),driver:()=>{let r=Math.random()<.5,t=Math.random;return{...df,skin:t()*9|0,top:t()*pf.length|0,bot:t()*mf.length|0,hair:t()*5|0,shoe:t()*4|0,masc:r?.1:.9,jacket:0,sleeve:t()<.5?.36:1,variant:(r?0:1)+2*(t()*3|0),mask:(r?Ui.crop|(t()<.5?Ui.long:Ui.bun):Ui.crop)|Ui.sneaker}}},Yl=class{constructor(t=14){this.max=t,this.list=[]}async load(t,e){let[n,i]=await Promise.all([fetch(t("people.json")).then(h=>h.json()),fetch(t("people.bin")).then(h=>h.arrayBuffer())]),s=new Uint8Array(i);s[0]===31&&s[1]===139&&(s=Vl(s));let a=Z1(n,s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)),o=a.lods[0],c=o.geo;this.at={};for(let h of["iAnim","iPose","iPal","iHair","iOut"])c.setAttribute(h,this.at[h]=new hn(new Float32Array(this.max*4),4));let l=new ge({roughness:.82});l.onBeforeCompile=h=>{em(h,a,o,!0),h.fragmentShader=h.fragmentShader.replace(/}\s*$/,"gl_FragColor.a = 0.0; }")},l.customProgramCacheKey=()=>"people";let u=new Ds({depthPacking:po});u.onBeforeCompile=h=>em(h,a,o,!1),u.customProgramCacheKey=()=>"people-depth";let f=this.mesh=new ti(c,l,this.max);return f.customDepthMaterial=u,f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,f.count=0,e.add(f),this.m4=new $t,this.q=new ze,this.p=new G,this.s=new G(1,1,1),this}add(t,e,n,i,s){if(this.list.length>=this.max){let o=this.list.findIndex(c=>c.kind==="driver");if(o<0)return null;this.list.splice(o,1)}let a={kind:t,x:e,y:n,z:i,yaw:s,v:0,ph:0,up:0,look:ny[t](),t:0};return this.list.push(a),a}drop(t){let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}draw(){let t=0,e=this.at;for(let n of this.list){if(n.hide)continue;let i=n.look;this.mesh.setMatrixAt(t,this.m4.compose(this.p.set(n.x,n.y,n.z),this.q.setFromAxisAngle(Te.DEFAULT_UP,n.yaw),this.s)),e.iAnim.setXYZW(t,n.ph,Math.min(1.15,Math.abs(n.v)/3.2),i.mask,Math.min(.16,Math.max(0,n.v-2)*.035)),e.iPose.setXYZW(t,0,n.up,i.variant,0),e.iPal.setXYZW(t,i.skin,i.top,i.bot,i.acc),e.iHair.setXYZW(t,i.hair,i.shoe,i.masc,i.dress),e.iOut.setXYZW(t,i.sleeve,i.cover,i.jacket,i.tight),t++}if(this.mesh.count=t,this.mesh.visible=t>0,t){this.mesh.instanceMatrix.needsUpdate=!0;for(let n in e)e[n].needsUpdate=!0}}shift(t,e){for(let n of this.list)n.x-=t,n.z-=e}};var iy=(r,t,e)=>r<t?t:r>e?e:r,am={...Di,gears:[...Di.gears],mu:[...Di.mu]},sy={sedan:{mass:1500,Ix:2250,Iy:2550,Iz:700,k:6e4,c:5200,arb:12e3,mu:[1.16,.86,.72],power:185e3,torque:360,redline:6500,gears:[3.6,2.15,1.46,1.08,.84,.66],final:3.55,rearDrive:.1,brake:15500,drag:.46,down:.3,travel:.18},cross:{mass:1750,Ix:2600,Iy:2900,Iz:820,k:68e3,c:6e3,arb:14e3,mu:[1.12,.9,.78],power:205e3,torque:420,redline:6400,gears:[3.7,2.2,1.5,1.1,.85,.66],final:3.6,rearDrive:.35,brake:17e3,drag:.54,down:.25,travel:.2},suv:{mass:2100,Ix:3300,Iy:3600,Iz:1100,k:84e3,c:7400,arb:21e3,mu:[1.08,.92,.82],power:245e3,torque:540,redline:6200,gears:[3.8,2.3,1.55,1.15,.88,.68],final:3.6,rearDrive:.5,brake:20500,drag:.62,down:.25,travel:.22}},ry={power:33e4,torque:640,mu:[1.32,.98,.84]},gf=class{constructor(t,e){this.view=t,this.root=t.root,this.mats={paint1:{color:new Vt(8947848)}},e.add(this.root),this.wheelC=t.b.w,this.radius=t.b.R,this.uMat=ma(!1),t.un.geometry=pa(Ul(t.b),1),t.un.material=this.uMat}get damage(){return this.view.hurt*1.4}dent(t,e,n,i,s){this.view.dent(t,e,n,i,s)}repair(){this.view.repair()}setPaint(){}update(t,e){let n=this.view,i=this._u||(this._u=new G);n.set(0,0,0,0,0,0,e.steer,0,5),this.root.position.copy(e.pos).addScaledVector(i.set(0,1,0).applyQuaternion(e.q),-e.cg),this.root.quaternion.copy(e.q),n.w.forEach((s,a)=>{s.spin.rotation.x=e.w[a].ang*s.s;let o=e.w[a].on?e.w[a].x-.06:-.08;s.piv.position.y=n.b.w[a].y+o,this.uMat.userData.tr.value.setComponent(a,o)})}};function xf(r,t,e){let n=e?{...sy[e.body],...e.cop?ry:{}}:am;Object.assign(Di,am,n),r.r=t.radius,r.cg=e?e.body==="sedan"?.5:.6:.46,r.w.forEach((i,s)=>{i.p.set(t.wheelC[s].x,0,t.wheelC[s].z),i.x=0}),r.flat=0,r.gear=1,r.rpm=900}var Jl=class{constructor(t){this.W=t,this.on=!1,this.loose=[],this.o={},this.sol=[]}near(){let t=this.me,e=this.W,n=3.3,i=null,s=(a,o,c,l,u)=>{if(Math.abs(l)>6.5)return;let f=t.x-a,h=t.z-o,p=Math.sin(c),g=Math.cos(c),x=Math.max(0,Math.abs(f*g-h*p)-1),d=Math.max(0,Math.abs(f*p+h*g)-1.9),m=Math.hypot(x,d);m<n&&(n=m,i={...u,x:a,z:o,yaw:c})};for(let a of e.streets.cars)s(a.x,a.z,a.yaw,a.v,{npc:a});for(let a of e.law.units)a.dead||s(a.x,a.z,a.yaw,a.v,{unit:a});i&&(n=Math.min(n,.5));for(let a of this.loose)s(a.x,a.z,a.yaw,0,{loose:a});return i}leave(t,e,n){let i=new G(0,0,1).applyQuaternion(t.q),s=Math.atan2(i.x,i.z),a=Math.sin(s),o=Math.cos(s),c=this.W.g,l=t.pos.x+o*1.75,u=t.pos.z-a*1.75;c.yref=t.pos.y+.5;let f=this.me=this.W.people.add("you",l,c.height(l,u),u,s);for(this.on=!0,this.loose.push({car:e,hero:n,x:t.pos.x,z:t.pos.z,yaw:s,y:t.pos.y-t.cg,q:t.q.clone(),flat:t.flat,ex:this.solid(t.pos.x,t.pos.z,s,t.pos.y)});this.loose.length>4;){let h=this.loose.findIndex(g=>!g.hero);if(h<0)break;let p=this.loose.splice(h,1)[0];p.car.view.free(),this.unsolid(p)}return f}solid(t,e,n,i){let s=this.W.g.O,a=[-1.3,0,1.3].map(o=>({x:t+s.x+Math.sin(n)*o,z:e+s.y+Math.cos(n)*o,y:i,r:.95}));return(this.W.g.extra||=[]).push(...a),a}unsolid(t){this.W.g.extra=(this.W.g.extra||[]).filter(e=>!t.ex.includes(e))}take(t){let e=this.W,n=Math.sin(t.yaw),i=Math.cos(t.yaw);if(this.on=!1,e.people.drop(this.me),t.loose){let l=t.loose;return this.loose.splice(this.loose.indexOf(l),1),this.unsolid(l),{car:l.car,hero:l.hero,x:l.x,z:l.z,yaw:l.yaw,y:l.y,flat:l.flat}}let s=t.npc||t.unit,a=s.x+i*1.9,o=s.z-n*1.9,c=e.people.add(t.unit?"officer":"driver",a,s.y,o,Math.atan2(this.me.x-a,this.me.z-o));return c&&(c.up=1,c.scared=t.unit?3.4:1.3),t.npc?e.streets.cars.splice(e.streets.cars.indexOf(s),1):(e.law.units.splice(e.law.units.indexOf(s),1),s.view.lights(!1)),{car:new gf(s.view,e.scene),view:s.view,x:s.x,z:s.z,yaw:s.yaw,y:s.y,cop:!!t.unit,a:s.a}}block(t,e=.34){let n=this.W,i=n.g,s=i.O,a=i.f.walls.get(i.f.ck(t.x+s.x,t.z+s.y));if(a)for(let c of a){let l=t.x+s.x-c.ax,u=t.z+s.y-c.az,f=l*c.tx+u*c.tz,h=l*c.tz-u*c.tx;f>-e&&f<c.l+e&&h<e&&h>-1.4&&(t.x+=c.tz*(e-h),t.z-=c.tx*(e-h))}for(let c of i.solids(t.x,t.z,this.sol)){let l=t.x-c.x,u=t.z-c.z,f=Math.hypot(l,u),h=c.r+e;f<h&&f>.01&&(t.x+=l/f*(h-f),t.z+=u/f*(h-f))}let o=c=>{let l=t.x-c.x,u=t.z-c.z;if(Math.abs(l)>4||Math.abs(u)>4)return;let f=Math.sin(c.yaw),h=Math.cos(c.yaw),p=l*h-u*f,g=l*f+u*h,x=1.02+e-Math.abs(p),d=2.35+e-Math.abs(g);if(x>0&&d>0)if(x<d){let m=Math.sign(p||1)*x;t.x+=m*h,t.z-=m*f}else{let m=Math.sign(g)*d;t.x+=m*f,t.z+=m*h}};for(let c of n.streets.cars)o(c);for(let c of n.law.units)o(c)}stand(t,e){let n=this.W.g;n.yref=t.y+.6;let i=n.height(t.x,t.z,this.o);t.y+=(i-t.y)*Math.min(1,e*14),t.ph+=Math.abs(t.v)*e*2.35*Math.sign(t.v||1)}update(t,e){let n=this.me;n.yaw+=e.steer*t*(e.throttle>.1?2.5:3.1);let i=e.throttle>.1?6.6*e.throttle:e.brake>.1?-2.3:0;n.v+=iy(i-n.v,-t*22,t*16);let s=n.x,a=n.z;n.x+=Math.sin(n.yaw)*n.v*t,n.z+=Math.cos(n.yaw)*n.v*t,this.block(n),n.real=(n.real??0)+(Math.min(9,Math.hypot(n.x-s,n.z-a)/Math.max(t,.004))-(n.real??0))*Math.min(1,t*8);let o=n.v;n.v=Math.sign(o)*Math.min(Math.abs(o),n.real+1.2),this.stand(n,t),n.v=o}sight(t,e,n,i,s){let a=this.W.g,o=a.O,c=s,l=!1;for(let u=.5;u<=s+.3;u+=.5){let f=t-n*u+o.x,h=e-i*u+o.y,p=a.f.walls.get(a.f.ck(f,h));if(p)for(let x of p){let d=(f-x.ax)*x.tz-(h-x.az)*x.tx,m=(f-x.ax)*x.tx+(h-x.az)*x.tz,v=(t+o.x-x.ax)*x.tz-(e+o.y-x.az)*x.tx;m>-.2&&m<x.l+.2&&d<.25&&v>0&&(c=Math.min(c,u-.5))}let g=x=>{let d=f-o.x-x.x,m=h-o.y-x.z,v=Math.sin(x.yaw),y=Math.cos(x.yaw);Math.abs(d*y-m*v)<1.35&&Math.abs(d*v+m*y)<2.8&&(l=!0)};if(u<=s){for(let x of this.W.streets.cars)g(x);for(let x of this.W.law.units)g(x);for(let x of this.loose)g(x)}}return{far:Math.max(.9,c),car:l}}others(t,e,n){let i=this.W,s=i.people.list;for(let a=s.length-1;a>=0;a--){let o=s[a];if(o===this.me)continue;o.t+=t;let c=Math.hypot(o.x-e,o.z-n);if(c>150||o.t>60){s.splice(a,1);continue}if(o.scared>0)o.scared-=t,o.v=0,o.scared<=0&&o.kind==="driver"&&(o.run=Math.atan2(o.x-e,o.z-n)+Math.random()-.5);else if(o.up=Math.max(0,o.up-t*3),o.kind==="driver")o.yaw+=Math.atan2(Math.sin(o.run-o.yaw),Math.cos(o.run-o.yaw))*Math.min(1,t*6),o.v=4.6;else{let f=Math.atan2(e-o.x,n-o.z);if(o.yaw+=Math.atan2(Math.sin(f-o.yaw),Math.cos(f-o.yaw))*Math.min(1,t*7),o.v=this.on&&i.law.on&&c>1.1?6.25:0,o.det>0?(o.det-=t,o.yaw=f+o.side*1.35):o.v&&o.real<2.2&&o.t>1&&(o.det=.9+Math.random()*.5,o.side=-(o.side||(Math.random()<.5?1:-1))),!this.on&&o.t>6&&c>40){s.splice(a,1);continue}}let l=o.x,u=o.z;o.x+=Math.sin(o.yaw)*o.v*t,o.z+=Math.cos(o.yaw)*o.v*t,this.block(o),o.real=(o.real??6)+(Math.min(9,Math.hypot(o.x-l,o.z-u)/Math.max(t,.004))-(o.real??6))*Math.min(1,t*6),this.stand(o,t)}}clear(){this.me&&this.W.people.drop(this.me),this.on=!1;for(let t of this.loose)this.unsolid(t),t.hero||t.car.view.free();this.loose=[],this.W.people.list.length=0}shift(t,e){this.W.people.shift(t,e);for(let n of this.loose)n.x-=t,n.z-=e}park(){for(let t of this.loose)t.car.root.visible=!0,t.car.root.position.set(t.x,t.y,t.z),t.car.root.quaternion.copy(t.q)}},om=r=>r.unit?`Take the ${Ie[r.unit.a].call} car`:r.loose?r.loose.hero?"Your car":"Get in":"Take this car";var Hs=new URLSearchParams(location.search),Rt=r=>document.querySelector(r),vf=Hs.has("phone")||matchMedia("(pointer: coarse)").matches,cm=Hs.has("qa"),is=r=>window.__files?window.__files[r]:new URL("assets/"+r,document.baseURI).href,pn=(r,t,e)=>Math.max(t,Math.min(e,r)),lm=(r,t,e)=>r+(t-r)*e,ni=G,be=!Hs.has("practice"),Io={get(r,t){try{return localStorage.getItem("cobb."+r)??t}catch{return t}},set(r,t){try{localStorage.setItem("cobb."+r,t)}catch{}}},Lo=Io.get("gfx","auto"),ay=Hs.get("q")||(Lo!=="auto"?Lo:vf?"low":"high"),ss=ay==="low",gn=ss?{pr:2,res:.8,grass:17e3,gsize:be?48:46,shadow:1536,span:38,ao:!1,msaa:2,blur:5,traffic:3,lod:.72,low:!0,tiles:4,l0:1,l1:2,trees:.62,lawn:{n:128,step:18},cars:7,cops:8}:{pr:1.5,grass:be?76e3:62e3,gsize:be?96:84,shadow:3072,span:58,ao:!0,msaa:4,blur:9,traffic:6,lod:1.15,low:!1,tiles:7,l0:1,l1:3,trees:1,lawn:{n:256,step:44},cars:18,cops:10};if(be&&!ss&&!Hs.get("q")&&Lo==="auto")try{let r=document.createElement("canvas").getContext("webgl2"),t=r.getExtension("WEBGL_debug_renderer_info"),e=t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):"";r.getExtension("WEBGL_lose_context")?.loseContext(),/Intel|UHD|Iris|HD Graphics|Radeon\(TM\) Graphics|Vega/i.test(e)&&!/Arc/i.test(e)&&Object.assign(gn,{grass:15e3,gsize:44,res:.7,shadow:1024,span:34,ao:!1,msaa:2,blur:5,low:!0,tiles:5,l1:2,trees:.62,lawn:{n:128,step:18},cars:9,cops:8,pr:1})}catch{}async function oy(){let r=Rt("#bar"),t=be?12:9,e=0,n=L=>(e++,r.style.transform=`scaleX(${Math.min(1,e/t)})`,L),i;try{i=new El({canvas:Rt("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:cm})}catch{Rt("#msg").textContent="This phone or browser can\u2019t open 3D graphics. Try Safari or Chrome.";return}i.toneMapping=hi,i.outputColorSpace=En,i.shadowMap.enabled=!0,i.shadowMap.type=rr,i.info.autoReset=!1,be?tf(290,3e-4):tf();let s=new Qs,a=new bn(58,1,be?.3:.25,be?15e3:3600);s.fog=new ka(10070715,1,3e3);let o=new ir,c=Math.min(i.capabilities.getMaxAnisotropy(),ss?4:12),l={},u=async(L,X)=>{let ht=await o.loadAsync(is(L+".webp"));ht.colorSpace=X?Ze:Ii,ht.anisotropy=c,ht.wrapS=ht.wrapT=li,l[L]=ht};be&&gn.low&&Np();let f=new Rl().setMeshoptDecoder(Tp),[h,,,p,g,x]=await Promise.all([be?n(null):Ip(is).then(n),Promise.all(["grass_d","rock_d","grav_d","asph_d","leaf_pine","leaf_oak","leaf_aspen","leaf_bush","bark_pine","bark_oak","bark_aspen","impostor"].map(L=>u(L,!0))).then(n),Promise.all(["grass_n","rock_n","grav_n","asph_n","sky"].map(L=>u(L,!1))).then(n),new Il().loadAsync(is("env.hdr")).then(n),f.loadAsync(is("car.glb")).then(n),be?n(null):f.loadAsync(is("car_lo.glb")).then(n)]);await new Promise(L=>setTimeout(L));let d,m,v,y,b,_=null,w=null,S=null,M=null,E=null,A=0,C=0,D=null,I=0,R=null,U=null,V=0,W=null,it=null,k=1,Q=0,tt=0,gt=1,bt="ember",re=[],ee=null;if(be){let L=new zn(new Uint8Array([255,255,255,255]),1,1,Mn);L.needsUpdate=!0,tn.mask.value=L,d=_=new Gl(is,s,l,gn),await _.start(),n()}else{d=new Ll(h),tn.hTex.value=Object.assign(new zn(h.H,1024,1024,ks,_n),{needsUpdate:!0});let L=new zn(h.mask,1024,1024,Mn);L.magFilter=Ce,L.minFilter=Kn,L.generateMipmaps=!0,L.needsUpdate=!0,tn.mask.value=L}p.mapping=ta,s.environment=p,s.environmentRotation.set(0,-.254,0),s.environmentIntensity=1;let Xt=new ni(...bo),et=new sr(16773336,9.4);et.castShadow=!0,et.shadow.mapSize.set(gn.shadow,gn.shadow);let rt=et.shadow.camera,Et=gn.span;rt.left=rt.bottom=-Et,rt.right=rt.top=Et,rt.near=1,rt.far=320,et.shadow.normalBias=.05,et.shadow.bias=-4e-4,et.shadow.radius=ss?1.5:2.2,s.add(et,et.target);let z=new oe(new Ja(3e3,32,16),new yn({side:Gn,depthWrite:!1,uniforms:{t:{value:l.sky},s:{value:Xt}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 s; void main() { vec3 v = normalize(d); float el = degrees(asin(v.y)); float e = el > 0.0 ? el * (1.0 + 0.36 * (1.0 - el / 90.0)) : el; float a = atan(v.z, v.x) - 0.254; vec2 u = vec2(a / 6.2831853 + 0.5, 1.0 - clamp((90.0 - e) / 96.0, 0.002, 0.998)); vec3 c = textureLod(t, u, max(0.0, log2(max(length(dFdx(v)), length(dFdy(v))) * 400.0))).rgb; c = c * c * 6.0; c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.12);
      float g = max(dot(v, s), 0.0); c = c * 1.02 + vec3(1.0, 0.86, 0.62) * (pow(g, 900.0) * 9.0 + smoothstep(0.99985, 0.99996, g) * 30.0 + pow(g, 24.0) * 0.10); vec3 hz = mix(vec3(0.46, 0.60, 0.86), vec3(1.15, 0.98, 0.76), pow(g, 6.0) * 0.55) * 0.92; c = mix(hz, c, smoothstep(-1.0, 13.0, el) * 0.75 + 0.25 * smoothstep(6.0, 26.0, el)); gl_FragColor = vec4(c, 1.0); }`}));z.renderOrder=9,z.material.uniforms.t.value.wrapT=Xn,z.frustumCulled=!1,z.renderOrder=-1,s.add(z),be?(b=ef(gn.grass,gn.gsize,!!gn.low,{tex:_.lawnT,o:_.lawnO,org:_.org}),s.add(b),y={near:(L,X,ht)=>(ht.length=0,ht),knock(){},update(){}},n()):(m=Up(d,l),s.add(m),s.add(zp(d,l)),s.add(Op(d)),b=ef(gn.grass,gn.gsize,ss),s.add(b),n(),await new Promise(L=>setTimeout(L)),v=await kp(d,is,l,ss),s.add(v),y=new Fl(d),s.add(y.group),n(),await new Promise(L=>setTimeout(L)));let O=new Mo(g,{fine:ss?1:2}),J=O;s.add(J.root);let dt=J.wheelC,F=new zl(d,dt,J.radius),lt=new kl(s,ss),jt=40;be||F.place(jt,2.3);let _t=new oe(new kn(2.7,5.3),new yn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{a:{value:.7}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float a; void main() { vec2 q = abs(v); float d = length(max(q - vec2(0.62, 0.78), 0.0) / vec2(0.38, 0.22)); gl_FragColor = vec4(0.0, 0.0, 0.0, a * pow(1.0 - min(d, 1.0), 1.5)); }"}));_t.geometry.rotateX(-Math.PI/2),s.add(_t);let ne=["#d8dadd","#1b2a44","#7d1414","#2c2f33","#b98a1c","#234a35"],fe=[];for(let L=0;L<(be?0:gn.traffic);L++){let X=new Mo(x,{player:!1});X.mats.paint1.color.set(ne[L%ne.length]),X.mats.paint2.color.set("#101113"),X.mats.caliper.color.set("#333333"),s.add(X.root),fe.push({m:X,s:(jt+260+L*d.len/gn.traffic)%d.len,dir:L%2?-1:1,v:0,base:17+L*7%6,wreck:0,ph:{pos:new ni,q:new ze,cg:0,steer:0,speed:0,t:0,w:[0,1,2,3].map(ht=>({on:!0,x:.055,front:ht<2,ang:0}))},x:0,z:0,yaw:0,vx:0,vz:0,w:0})}let Qt=new Ol(i,gn),kt=new Bl(is),se=new Set,B={steer:0,gas:0,brake:0,hand:0,nos:0},Dt="menu",le=0,N=!1,T={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"hand",ShiftLeft:"nos",ShiftRight:"nos",KeyN:"nos"};addEventListener("keydown",L=>{T[L.code]&&(se.add(T[L.code]),L.preventDefault()),!L.repeat&&(L.code==="KeyC"&&Mt(),(L.code==="KeyF"||L.code==="KeyE")&&Fe(),L.code==="KeyR"&&Ot(),(L.code==="Escape"||L.code==="KeyP")&&St(!N),L.code==="Enter"&&Dt==="menu"&&!E?.open&&document.activeElement===document.body&&Gt())}),addEventListener("keyup",L=>se.delete(T[L.code])),addEventListener("blur",()=>se.clear());let K=(L,X)=>{let ht=pt=>{pt.preventDefault(),L.setPointerCapture?.(pt.pointerId),B[X]=1,L.classList.add("on")},At=()=>{B[X]=0,L.classList.remove("on")};L.addEventListener("pointerdown",ht);for(let pt of["pointerup","pointercancel","lostpointercapture"])L.addEventListener(pt,At)};K(Rt("#gas"),"gas"),K(Rt("#brk"),"brake"),K(Rt("#hand"),"hand"),K(Rt("#nos"),"nos"),Rt("#use").addEventListener("pointerdown",L=>{L.preventDefault(),Fe()});{let L=Rt("#steer"),X=Rt("#nub"),ht=null,At=0,pt=Y=>{if(Y.pointerId!==ht)return;let yt=L.clientWidth*.36;B.steer=pn((At-Y.clientX)/yt,-1,1),X.style.transform=`translateX(${-B.steer*yt}px)`};L.addEventListener("pointerdown",Y=>{Y.preventDefault(),ht=Y.pointerId,L.setPointerCapture(ht);let yt=L.getBoundingClientRect();At=pn(Y.clientX,yt.left+yt.width*.32,yt.right-yt.width*.32),At=(At+yt.left+yt.width/2)/2,pt(Y)}),L.addEventListener("pointermove",pt);let ot=Y=>{Y.pointerId===ht&&(ht=null,B.steer=0,X.style.transform="")};L.addEventListener("pointerup",ot),L.addEventListener("pointercancel",ot)}document.addEventListener("contextmenu",L=>L.preventDefault()),document.addEventListener("gesturestart",L=>L.preventDefault()),document.addEventListener("touchmove",L=>{Dt!=="menu"&&L.preventDefault()},{passive:!1});let Z=0,j={throttle:0,brake:0,steer:0,hand:0},ft=L=>{let X=(se.has("left")?1:0)-(se.has("right")?1:0),ht=se.has("gas")?1:0,At=se.has("brake")?1:0,pt=se.has("hand")?1:0;Z+=pn(X-Z,-L*(X?3.2:5.5),L*(X?3.2:5.5)),X=Z,B.steer&&(X=Math.sign(B.steer)*Math.pow(Math.abs(B.steer),1.35)),ht=Math.max(ht,B.gas),At=Math.max(At,B.brake),pt=Math.max(pt,B.hand);let ot=navigator.getGamepads?.()[0];if(ot){let Y=ot.axes[0];Math.abs(Y)>.08&&(X=-Math.sign(Y)*Math.pow((Math.abs(Y)-.08)/.92,1.4)),ht=Math.max(ht,ot.buttons[7]?.value||0),At=Math.max(At,ot.buttons[6]?.value||0),pt=Math.max(pt,ot.buttons[0]?.value||0)}j.throttle+=pn(ht-j.throttle,-L*9,L*6),j.brake+=pn(At-j.brake,-L*10,L*7),j.steer=pn(X,-1,1),j.hand=pt,j.nos=se.has("nos")||B.nos||navigator.getGamepads?.()[0]?.buttons[1]?.pressed?1:0},xt=Rt("#say"),at=0,ct=(L,X="",ht=1.7)=>{xt.innerHTML=`<b>${L}</b>${X?`<span>${X}</span>`:""}`,xt.classList.add("on"),at=ht},Mt=()=>{le=(le+1)%3,Qt.cut=!0},Ot=()=>{if(be){if(W.on){if(S.on){ct("Grab a car");return}Vn()}else S.on||Vn();Ut();return}let L=d.road(F.pos.x,F.pos.z)||d.road(...Tt()),X=L?L.s:jt;F.place(X,2.3),J.repair(),lt.trk.forEach(ht=>ht.last=null),Zt=null,Qt.cut=!0,nn.air=0},Tt=()=>{let L=1e12,X=0;for(let ht=0;ht<d.S;ht+=4){let At=(d.X[ht]-F.pos.x)**2+(d.Z[ht]-F.pos.z)**2;At<L&&(L=At,X=ht)}return[d.X[X],d.Z[X]]},St=L=>{Dt!=="drive"||R||E?.open||(N=L,Rt("#pause").hidden=!L,kt.mute(L),L||(vi=performance.now()))};document.addEventListener("visibilitychange",()=>{document.hidden&&St(!0)});let Gt=()=>{Dt==="menu"&&(Dt="drive",document.body.className=(S?.on?"chase ":"")+"drive"+(be?"":" practice"),kt.start().catch(()=>{}),kt.mute(!1),Zt=null,Qt.cut=!0,be&&(U!==null&&(Ut(V),Kt.set(0,0,1).applyQuaternion(F.q),U=null),w.free=!0,S.calm=4,Ke()),vf||ct("W A S D or arrow keys",be?"Shift nitro \xB7 Space handbrake \xB7 F get out or take a car \xB7 C camera \xB7 R fresh car":"Space handbrake \xB7 C camera \xB7 R reset",5))};Rt("#go").addEventListener("click",Gt),Rt("#cam").addEventListener("click",Mt),Rt("#rst").addEventListener("click",Ot),Rt("#pz").addEventListener("click",()=>St(!0)),Rt("#res").addEventListener("click",()=>St(!1)),Rt("#rep").addEventListener("click",()=>{Ot(),St(!1)}),Rt("#home").addEventListener("click",()=>{St(!1),Dt="menu",document.body.className="menu"+(be?"":" practice"),be?(S.clear(),w.free=!1,de(),Vn(),Ut()):F.place(jt,2.3),J.repair(),kt.mute(!0),Zt=null,Qt.cut=!0});let Jt=Rt("#paint");for(let L in pr){let X=document.createElement("button");X.style.setProperty("--c",pr[L][0]),X.setAttribute("aria-label",L+" paint"),X.setAttribute("aria-pressed",L==="ember"),X.addEventListener("click",()=>{O.setPaint(L),bt=L,w&&J===O&&(w.car=st[L]),Jt.querySelectorAll("button").forEach(ht=>ht.setAttribute("aria-pressed",ht===X))}),Jt.append(X)}{let L=Rt("#set"),X=pt=>{Rt("#smain").hidden=pt,Rt("#scred").hidden=!pt,Rt("#sback").hidden=!pt,Rt("#stitle").textContent=pt?"Credits":"Settings",pt&&(Rt("#scred").scrollTop=0)},ht=pt=>{L.hidden=!pt,X(!1),Rt(pt?"#stitle":Dt==="menu"?"#cog":"#pset").focus({preventScroll:!0})},At=(pt,ot,Y)=>{let yt=[...pt.children],zt=Ne=>yt.forEach(Je=>Je.setAttribute("aria-pressed",Je.dataset.v===Ne));zt(ot),yt.forEach(Ne=>Ne.addEventListener("click",()=>{zt(Ne.dataset.v),Y(Ne.dataset.v)}))};At(Rt("#ssnd"),Io.get("snd","on"),pt=>{Io.set("snd",pt),kt.quiet(pt==="off")}),kt.quiet(Io.get("snd","on")==="off"),At(Rt("#sgfx"),Lo,pt=>{Io.set("gfx",pt),Rt("#gnote").hidden=pt===Lo}),Rt("#grel").addEventListener("click",()=>location.reload()),Rt("#cog").addEventListener("click",()=>ht(!0)),Rt("#pset").addEventListener("click",()=>ht(!0)),Rt("#sx").addEventListener("click",()=>ht(!1)),Rt("#scr").addEventListener("click",()=>X(!0)),Rt("#sback").addEventListener("click",()=>X(!1)),addEventListener("keydown",pt=>{pt.code==="Escape"&&!L.hidden&&(pt.stopImmediatePropagation(),Rt("#scred").hidden?ht(!1):X(!1))},!0)}let ce=Rt("#map"),H=ce.getContext("2d"),wt=132;ce.width=ce.height=wt*2;let ut=new Path2D;for(let L=0;!be&&L<=d.S;L+=6){let X=L%d.S;ut[L?"lineTo":"moveTo"](d.X[X],d.Z[X])}ut.closePath();let Ct=()=>{if(be)return E.mini(H,wt,dn(),W.on?W.me.yaw:Math.atan2(Kt.x,Kt.z),S.units);H.setTransform(1,0,0,1,0,0),H.clearRect(0,0,wt*2,wt*2);let L=Math.atan2(Kt.x,Kt.z);H.save(),H.beginPath(),H.arc(wt,wt,wt-3,0,7),H.fillStyle="rgba(10,14,16,.42)",H.fill(),H.clip(),H.translate(wt,wt*1.25),H.scale(.62,.62),H.rotate(Math.PI+L),H.translate(-F.pos.x,-F.pos.z),H.lineJoin="round",H.lineWidth=22,H.strokeStyle="rgba(0,0,0,.55)",H.stroke(ut),H.lineWidth=12,H.strokeStyle="#f2f4ef",H.stroke(ut);for(let X of fe)H.beginPath(),H.arc(X.ph.pos.x,X.ph.pos.z,9,0,7),H.fillStyle="#ffb21a",H.fill();H.restore(),H.translate(wt,wt*1.25),H.beginPath(),H.moveTo(0,-17),H.lineTo(11,13),H.lineTo(0,7),H.lineTo(-11,13),H.closePath(),H.fillStyle="#ff5a1f",H.fill()},Nt=Rt("#rpm"),mt=Rt("#spd"),ie=Rt("#gear"),qt=0,Oe=0,Kt=new ni(0,0,1),In=new ni,Ae=new ni,Hn=new ni,en=new ni,ws=new ni(0,1,0),Zt=null,Ln=0,Gs=.6,Do=L=>{Kt.set(0,0,1).applyQuaternion(F.q),In.set(1,0,0).applyQuaternion(F.q);let X=F.speed,ht=58;if(Dt==="menu"){Gs+=L*.13;let Y=a.aspect>1.1,yt=Y?(Math.min(380,innerWidth*.44)+40)/innerWidth:0,zt=U!==null?U+Math.sin(Gs*1.1)*.04:Gs,Ne=Y?8.4:pn(6.5/a.aspect,9.2,12.6);Ae.set(F.pos.x+Math.sin(zt)*Ne,0,F.pos.z+Math.cos(zt)*Ne),d.yref=F.pos.y+1,Ae.y=Math.max(d.height(Ae.x,Ae.z)+.55,F.pos.y+(U!==null?.5:.35+.35*Math.sin(zt*.7))),Hn.copy(F.pos),Hn.y+=Y?.12:.1,Y&&(en.subVectors(Hn,Ae).cross(ws).normalize(),Hn.addScaledVector(en,-yt*Ne*.364*a.aspect)),ht=40}else if(be&&W.on){let Y=W.me;(!Zt||!Zt.foot)&&(Zt={h:Y.yaw,y:Y.y,foot:1}),Zt.h+=Math.atan2(Math.sin(Y.yaw-Zt.h),Math.cos(Y.yaw-Zt.h))*Math.min(1,L*6),Zt.y+=(Y.y-Zt.y)*Math.min(1,L*10);let yt=W.sight(Y.x,Y.z,Math.sin(Zt.h),Math.cos(Zt.h),a.aspect<1?4.6:3.9);Zt.D=(Zt.D??yt.far)+(yt.far-(Zt.D??yt.far))*Math.min(1,L*(yt.far<Zt.D?14:4)),Zt.l=(Zt.l??0)+((yt.car||yt.far<2.4?1.45:0)-(Zt.l??0))*Math.min(1,L*5);let zt=Zt.D;Ae.set(Y.x-Math.sin(Zt.h)*zt,Zt.y+2.05+Zt.l,Y.z-Math.cos(Zt.h)*zt),d.yref=Ae.y,Ae.y=Math.max(Ae.y,d.height(Ae.x,Ae.z)+.5),Hn.set(Y.x+Math.sin(Zt.h)*3,Zt.y+1.25,Y.z+Math.cos(Zt.h)*3),ht=60}else if(le===2)Ae.copy(F.pos).addScaledVector(Kt,.95).addScaledVector(en.set(0,1,0).applyQuaternion(F.q),.72),Hn.copy(Ae).addScaledVector(Kt,20),ht=66+Math.min(12,X*.16);else{let Y=F.v.x,yt=F.v.z,zt=Math.hypot(Y,yt),Ne=Math.atan2(Kt.x,Kt.z);if(zt>4&&F.v.dot(Kt)>0){let cn=Math.atan2(Y,yt);Ne+=pn(Math.atan2(Math.sin(cn-Ne),Math.cos(cn-Ne)),-.9,.9)*.62}(!Zt||Zt.foot)&&(Zt={h:Ne,y:F.pos.y,d:5.6,p:0}),Zt.h+=Math.atan2(Math.sin(Ne-Zt.h),Math.cos(Ne-Zt.h))*Math.min(1,L*5.2),Zt.y+=(F.pos.y-Zt.y)*Math.min(1,L*11);let Je=le===1,Ue=pn((X-(Zt.v??X))/Math.max(L,.001),-12,12);if(Zt.v=X,Zt.a=lm(Zt.a||0,Ue,Math.min(1,L*3)),be){let cn=0,Jn=F.pos.x-Math.sin(Zt.h)*6,No=F.pos.z-Math.cos(Zt.h)*6;for(let wa of S.units)Math.hypot(wa.x-Jn,wa.z-No)<4.2&&(cn=1);Zt.up=lm(Zt.up||0,cn,Math.min(1,L*2.5))}let xn=(Je?4.5:5.7)+X*.012+Zt.a*.035+(a.aspect<1?.9:0),Dn=(Zt.up||0)*1.25+(Je?1.15:1.62)+(a.aspect<1?.35:0);Ae.set(F.pos.x-Math.sin(Zt.h)*xn,Zt.y+Dn,F.pos.z-Math.cos(Zt.h)*xn),d.yref=Ae.y;let Se=d.height(Ae.x,Ae.z)+.55;Ae.y<Se&&(Ae.y=Se),Hn.set(F.pos.x+Math.sin(Zt.h)*6,Zt.y+.78+pn(Kt.y*3,-1.4,1.2),F.pos.z+Math.cos(Zt.h)*6),ht=56+Q*11+Math.min(20,X*.24)+(a.aspect<1?8:0)}Ln=Math.max(0,Ln-L*1.9);let At=Dt==="drive"&&F.w.some(Y=>Y.on&&Y.kind)?Math.min(.02,X*5e-4):Math.min(.004,X*5e-5),pt=Ln*Ln*.22+At,ot=F.t*31;Ae.x+=Math.sin(ot*1.1)*pt,Ae.y+=Math.sin(ot*1.7+1)*pt,Ae.z+=Math.cos(ot*1.3)*pt,a.position.copy(Ae),a.up.set(0,1,0),le===2&&Dt!=="menu"&&a.up.applyQuaternion(F.q),a.lookAt(Hn),a.fov+=(ht-a.fov)*Math.min(1,Dt==="menu"?1:L*4),a.updateProjectionMatrix(),a.updateMatrixWorld()},rs=(L,X)=>{let ht=L.ph;if(ht.t+=X,L.wreck){L.wreck+=X;let Ue=Math.hypot(L.vx,L.vz),xn=Math.max(0,1-7.5*X/Math.max(Ue,.01));if(L.vx*=xn,L.vz*=xn,L.w*=1-1.5*X,L.x+=L.vx*X,L.z+=L.vz*X,L.yaw+=L.w*X,L.v=Ue,L.wreck>14&&Math.hypot(L.x-F.pos.x,L.z-F.pos.z)>170){L.wreck=0,L.m.repair();let Dn=d.road(...Tt());L.s=((Dn?Dn.s:0)+420+Math.random()*500)%d.len,L.v=10}}else{let Ue=L.base,xn=d.at(L.s,L.dir*2.3);Ue=Math.min(Ue,5.2/Math.sqrt(Math.max(.004,Math.abs(xn.k))));let Dn=d.road(F.pos.x,F.pos.z);if(Dn&&Dt==="drive"){let cn=(Dn.s-L.s)*L.dir;cn=(cn%d.len+d.len)%d.len,cn<26&&Math.abs(Dn.d-L.dir*2.3)<2.2&&(Ue=Math.min(Ue,Math.max(0,(cn-8)*.8)))}for(let cn of fe)cn!==L&&!cn.wreck&&cn.dir===L.dir&&((cn.s-L.s)*L.dir%d.len+d.len)%d.len<22&&(Ue=Math.min(Ue,cn.v*.8));L.v+=pn(Ue-L.v,-7*X,2.5*X),L.s=(L.s+L.dir*L.v*X+d.len)%d.len;let Se=d.at(L.s,L.dir*2.3);L.x=Se.x,L.z=Se.z,L.yaw=Math.atan2(Se.ux*L.dir,Se.uz*L.dir),L.vx=Math.sin(L.yaw)*L.v,L.vz=Math.cos(L.yaw)*L.v,ht.steer=pn(-Se.k*2.7*L.dir,-.4,.4)}let At=Math.sin(L.yaw),pt=Math.cos(L.yaw),ot=(Ue,xn)=>d.height(L.x+xn*pt+Ue*At,L.z-xn*At+Ue*pt),Y=(ot(1.4,.8)+ot(1.4,-.8))/2,yt=(ot(-1.4,.8)+ot(-1.4,-.8))/2,zt=(ot(1.4,.8)+ot(-1.4,.8))/2,Ne=(ot(1.4,-.8)+ot(-1.4,-.8))/2;ht.pos.set(L.x,(Y+yt)/2,L.z),ht.q.setFromEuler(new $n(-Math.atan2(Y-yt,2.8),L.yaw,Math.atan2(zt-Ne,1.6),"YXZ"));for(let Ue of ht.w)Ue.ang+=L.v/J.radius*X;ht.speed=L.v;let Je=Math.hypot(L.x-a.position.x,L.z-a.position.z);if(L.m.root.visible=Je<700,Je<700&&L.m.update(X,ht,!1,0),Dt==="drive"&&F.touch&&Math.hypot(L.x-F.pos.x,L.z-F.pos.z)<6&&Math.abs(ht.pos.y-F.pos.y+.46)<1.3)for(let Ue of[1.55,.5,-.5,-1.55]){let xn=L.x+Ue*At,Dn=L.z+Ue*pt,Se=F.touch(xn,Dn,.92);if(!Se)continue;let cn=F.hits.length,Jn=F.bump(Se.x,Se.z,Se.nx,Se.nz,.18,.35,Se.pen*.6,"car",1350,L.vx,L.vz);if(L.x-=Se.nx*Se.pen*.5,L.z-=Se.nz*Se.pen*.5,Jn>300){L.vx-=Se.nx*Jn/1350,L.vz-=Se.nz*Jn/1350,L.w+=pn(((Se.z-L.z)*-Se.nx-(Se.x-L.x)*-Se.nz)*Jn/2600,-4,4),L.wreck||(L.wreck=.01);let No=F.hits[cn];if(No){let wa=Se.x-L.x,_f=Se.z-L.z;L.m.dent(pn(wa*pt-_f*At,-1,1),pn(wa*At+_f*pt,-2.3,2.3),-(Se.nx*pt-Se.nz*At),-(Se.nx*At+Se.nz*pt),No.imp,"car")}}}},nn={air:0,drift:0,top:0,smash:0,smT:0},xr=[],ba=[],Vs=0,ya=new ni,Ss=L=>{let X=F.q,ht=en,At=0;for(let Y of F.hits){if(Y.kind==="prop"){let zt=Y.o;if(!zt.up)continue;y.knock(zt,...zt.hit),kt.hit(4,"prop"),Ln=Math.max(Ln,.22),nn.smash++,nn.smT=1.2,lt.chunk(zt.x,zt.y+.6,zt.z,F.v.x*.7,1,F.v.z*.7,zt.m>40?10:7,zt.m>40?["#a5822f","#c4a04a"]:zt.m===9?["#c98d10","#777"]:["#6f5a43","#8a745a","#4f4030"],.08),Y.imp>2&&J.dent(...vr(Y),1.2+Y.imp*.45,"prop");continue}let yt=F.pos.y-.05;if(Y.imp>1.3){if(J.dent(...vr(Y),Y.imp,Y.kind),Y.done||kt.hit(Y.imp,Y.kind),At=Math.max(At,Y.imp),Y.kind!=="tree"&&lt.spark(Y.x,yt,Y.z,F.v.x*.5+Y.nx*3,1,F.v.z*.5+Y.nz*3,6+Y.imp*2),lt.chunk(Y.x,yt,Y.z,F.v.x*.5+Y.nx*2,1,F.v.z*.5+Y.nz*2,Math.min(22,Y.imp*1.6),[J.mats.paint1.color.getHex(),"#111","#888","#cfd8dc"],.05),Y.imp>6)for(let zt=0;zt<6;zt++)lt.puff(Y.x,yt,Y.z,Math.random()*2-1,1,Math.random()*2-1,.6,2.6,1.4,.3,Y.kind==="tree"?[.42,.36,.26]:[.6,.6,.6])}else Y.slide>5&&Y.kind==="rail"&&Math.random()<.7&&(lt.spark(Y.x,yt,Y.z,F.v.x*.7,.5,F.v.z*.7,3),Math.random()<.12&&(J.dent(...vr(Y),2.2,"rail"),kt.hit(1.5,"prop")))}if(At&&(Ln=Math.max(Ln,Math.min(1,At/11))),At>(be?13:9)&&(Ss.w||0)<tn.time.value&&(Ss.w=tn.time.value+7,ct("WRECKED",vf?"tap \u21BA for a fresh car":"R for a fresh car",2.6)),F.landed){let Y=F.landed;if(F.landed=0,Y>2.2){Ln=Math.max(Ln,Math.min(.75,Y/13)),kt.hit(Math.min(7,Y*.7),"land");for(let yt of F.w)for(let zt=0;zt<4;zt++)lt.puff(yt.at.x,yt.at.y+.15,yt.at.z,Math.random()*4-2+F.v.x*.2,1,Math.random()*4-2+F.v.z*.2,.5,2.4,1.2,.32,yt.kind?[.5,.42,.28]:[.66,.66,.66]);Y>9&&J.dent(0,2.1,0,-1,Y*.7,"land")}}if(F.scrape){let Y=F.scrape;F.scrape=null,Y.kind===0&&lt.spark(Y.at.x,Y.at.y,Y.at.z,F.v.x*.6,.5,F.v.z*.6,4),Y.hard>4.5&&(kt.hit(Y.hard,"body"),Ln=Math.max(Ln,.5),en.subVectors(Y.at,F.pos).applyQuaternion(F.q.clone().invert()),J.dent(pn(en.x,-1,1),pn(en.z,-2.3,2.3),-Math.sign(en.x)*.5,-Math.sign(en.z)*.7,Y.hard,"body"))}let pt=F.speed;In.set(1,0,0).applyQuaternion(F.q),F.w.forEach((Y,yt)=>{let zt=Y.on?Y.slip:0;if(lt.mark(yt,Y.at.x,d.height(Y.at.x,Y.at.z)+.025,Y.at.z,In.x,In.z,Y.on?Y.kind===0?zt:Math.min(.55,.25+zt)*(pt>2?1:0):0),!Y.on)return;let Ne=Y.kind===0?zt>.3?zt*34:0:Math.min(1,pt/16)*(Y.front?6:20)*(1+zt);for(Y.owe=(Y.owe||0)+Ne*L;Y.owe>1;){Y.owe--;let Je=()=>Math.random()-.5;Y.kind===0?lt.puff(Y.at.x,Y.at.y+.15,Y.at.z,F.v.x*.22+Je()*1.5,.5+Math.random()*.7,F.v.z*.22+Je()*1.5,.55,2.8+zt,1.1+Math.random(),.3*zt,[.8,.81,.83]):(lt.puff(Y.at.x,Y.at.y+.1,Y.at.z,F.v.x*.25+Je()*2,.7+Math.random(),F.v.z*.25+Je()*2,.5,2.6,1+Math.random()*.8,.2+.1*zt,Y.kind===1?[.62,.55,.43]:[.44,.4,.26]),Math.random()<.35&&pt>8&&lt.chunk(Y.at.x,Y.at.y+.1,Y.at.z,-Kt.x*3+F.v.x*.5,1.5,-Kt.z*3+F.v.z*.5,1,["#2f3a14","#4a3a24","#5b6a22"],.035))}}),J.damage>1.6&&Math.random()<L*9*Math.min(1,J.damage-1.4)&&(en.set((Math.random()-.5)*.8,.5,1.6).applyQuaternion(F.q).add(F.pos),lt.puff(en.x,en.y,en.z,F.v.x*.6,1.2,F.v.z*.6,.35,1.9,1.5,J.damage>3?.3:.17,J.damage>3?[.24,.24,.25]:[.86,.88,.9])),F.air>.3?nn.air=F.air:nn.air&&F.air===0&&(nn.air>.55&&ct(nn.air>1.4?"HUGE AIR":"AIR",nn.air.toFixed(1)+" seconds"),nn.air=0);let ot=pt>9&&!F.air?Math.abs(Math.atan2(F.v.dot(In),Math.abs(F.v.dot(Kt)))):0;ot>.24?nn.drift+=L:(nn.drift>1.1&&ct("DRIFT",nn.drift.toFixed(1)+" seconds"),ot<.12&&(nn.drift=0)),nn.smT>0&&(nn.smT-=L)<=0&&(nn.smash>2&&ct("SMASH",nn.smash+" things flattened"),nn.smash=0)},vr=L=>{let X=L.x-F.pos.x,ht=L.z-F.pos.z,At=Math.atan2(Kt.x,Kt.z),pt=Math.sin(At),ot=Math.cos(At);return[pn(X*ot-ht*pt,-1,1),pn(X*pt+ht*ot,-2.3,2.3),L.nx*ot-L.nz*pt,L.nx*pt+L.nz*ot]},vi=performance.now(),bi=gn.res||1,zi=16,Fo=0,_a=0,Ws=()=>{let L=innerWidth,X=innerHeight,ht=Math.min(devicePixelRatio||1,gn.pr)*bi;i.setPixelRatio(1),i.setSize(Math.round(L*ht),Math.round(X*ht),!1),Qt.size(Math.round(L*ht),Math.round(X*ht)),a.aspect=L/X,a.updateProjectionMatrix()};addEventListener("resize",Ws),Ws();let P=()=>{let L=Et*2/gn.shadow,X=en.copy(Dt==="menu"?F.pos:a.position);Dt!=="menu"&&(a.getWorldDirection(Hn),X.addScaledVector(Hn.setY(0).normalize(),Et*.62),X.y=(be?dn():F).pos.y);let ht=P.l||(P.l=new $t().lookAt(Xt,new ni,ws)),At=P.i||(P.i=ht.clone().invert());X.applyMatrix4(At),X.x=Math.round(X.x/L)*L,X.y=Math.round(X.y/L)*L,X.applyMatrix4(ht),et.target.position.copy(X),et.position.copy(X).addScaledVector(Xt,160),et.target.updateMatrixWorld()},q=L=>{if(tn.time.value+=L,ft(L),yr.drive&&Object.assign(j,yr.drive(F,d)),Dt==="menu"&&Object.assign(j,{throttle:0,brake:0,steer:.35,hand:1}),be?_.solids(F.pos.x,F.pos.z,xr):v.userData.solids(F.pos.x,F.pos.z,xr),y.near(F.pos.x,F.pos.z,ba),ya.copy(F.v),be&&W.on){W.update(L,j);let pt=W.me;ee.pos.set(pt.x,pt.y+.5,pt.z),ee.v.set(Math.sin(pt.yaw)*pt.v,0,Math.cos(pt.yaw)*pt.v),ee.speed=pt.real||0,F.hits.length=0}else{if(be){let pt=Dt==="drive"&&j.nos&&k>.02&&j.throttle>.1&&F.gear>0;F.boost=pt?1:0,k=pn(k+(pt?-L/3.4:L*(.05+(nn.drift>.3?.16:0))),0,1)}Q+=((F.boost||0)-Q)*Math.min(1,L*5),F.step(L,j,xr,ba)}for(let pt of fe)rs(pt,L);be&&Oi(L),Kt.set(0,0,1).applyQuaternion(F.q),Vs=F.v.clone().sub(ya).divideScalar(Math.max(L,.001)).dot(In);let X=be&&W.on;if(Dt==="drive"&&!X&&Ss(L),X||J.update(L,F,j.brake>.1&&F.gear>0,Vs),y.update(L,F.pos),d.yref=F.pos.y+2,lt.update(L,(pt,ot)=>d.height(pt,ot)),d.yref=F.pos.y,F.shifted&&(kt.shift(F.shifted>0),F.shifted=0),en.set(0,1,0).applyQuaternion(F.q),Dt==="drive"&&!X&&en.y<.35&&F.speed<3){if(Oe+=L,Oe>1.8){Oe=0;let pt=Math.atan2(Kt.x,Kt.z);F.q.setFromAxisAngle(ws,pt),F.om.set(0,0,0),F.v.set(0,0,0),d.yref=F.pos.y,F.pos.y=d.height(F.pos.x,F.pos.z)+.8}}else Oe=0;d.yref=F.pos.y+1,!X&&(!be&&Math.hypot(F.pos.x,F.pos.z)>1210||F.pos.y<d.height(F.pos.x,F.pos.z)-3)&&Ot(),X?tn.car.value.set(W.me.x,W.me.z,0,0):tn.car.value.set(F.pos.x,F.pos.z,Math.min(60,F.speed),F.air?0:1),tn.carDir.value.set(Kt.x,Kt.z),Do(L),d.yref=F.pos.y+.3;let ht=d.height(F.pos.x,F.pos.z);_t.position.set(F.pos.x,ht+.03,F.pos.z),d.normal(F.pos.x,F.pos.z,en),_t.quaternion.setFromUnitVectors(ws,en).multiply(new ze().setFromAxisAngle(ws,Math.atan2(Kt.x,Kt.z))),_t.material.uniforms.a.value=.72*pn(1-(F.pos.y-ht-.5)/1.2,0,1),P(),a.getWorldDirection(Hn),be?(w.look.copy(Hn),_.update(dn().pos,Hn,a.position)):(m.userData.lod(a.position,gn.lod),v.userData.update(a.position,Hn)),b.userData.move(a.position,Hn);let At=F.w[2].slip>F.w[3].slip?F.w[2]:F.w[3];kt.update(X?0:F.rpm,X?0:j.throttle,X?0:F.speed,Math.max(...F.w.map(pt=>pt.slip)),At.kind,F.air>.08),at>0&&(at-=L)<=0&&xt.classList.remove("on"),qt+=L,Dt==="drive"&&qt>.05&&(qt=0,mt.textContent=Math.round(dn().speed*2.237),be&&(Nt.parentElement.style.setProperty("--n",k.toFixed(2)),ki()),ie.textContent=F.gear<0?"R":F.gear,Nt.style.setProperty("--r",pn(F.rpm/Di.redline,0,1).toFixed(3)),Ct())},st={ember:"Orange coupe",cobalt:"Blue coupe",lime:"Green coupe",pearl:"White coupe",violet:"Purple coupe"},nt="cobb-outrun",$={get:()=>{try{return new Set(JSON.parse(localStorage.getItem(nt)||"[]"))}catch{return $.m||($.m=new Set)}},put:L=>{$.m=L;try{localStorage.setItem(nt,JSON.stringify([...L]))}catch{}}},It=L=>Ie[L].plain||L==="nps"?Ie[L].call:Ie[L].full.replace(/^City of /,"").replace(" School District"," Schools").replace("Kennesaw State University","KSU").replace("Technical College","Tech").replace(" Police Department"," Police"),Ht=L=>L.replace(/ (Northeast|Northwest|Southeast|Southwest)$/,""),Lt=L=>Math.floor(L/60)+":"+String(Math.floor(L%60)).padStart(2,"0"),Wt=L=>L.a==="ccpd"?"Cobb County Police "+L.n:L.a==="ccso"?L.n.startsWith("Sheriff")?"Cobb County "+L.n:"Sheriff\u2019s "+L.n:L.n==="KSU Police"?"KSU Police, "+L.w:L.n,Yt=()=>S.units.filter(L=>!L.dead&&(L.mode==="chase"||L.mode==="block")).length,de=()=>{let L=S?.on;Rt("#law").classList.toggle("on",!!L),document.body.classList.toggle("chase",!!L),L||Rt("#radio").classList.remove("on")},xe=()=>{let L=$.get().size;Rt("#done").textContent=L?`${L} of ${_.h.stations.length} stations outrun`:""},Ut=(L=Math.atan2(Kt.x,Kt.z))=>{let X=_.street(F.pos.x,F.pos.z,L);X&&(d.yref=X.y+1,F.put(X.x,d.height(X.x,X.z),X.z,X.yaw),J.repair(),lt.trk.forEach(ht=>ht.last=null),Zt=null,Qt.cut=!0,nn.air=0,A=0)},De=()=>{lt.p.length=lt.sp.length=lt.bits.length=0,lt.trk.forEach(L=>{L.A.fill(0),L.last=null,L.m.geometry.attributes.aA.needsUpdate=!0})},$e=async(L,X,ht,At)=>{U=null,Rt("#say").classList.remove("on"),Vn();for(let yt of re)yt.m.removeFromParent();re=[],S.clear(),w.streets.clear(),_.jump(L,X),De();let pt=new ni(L-_.O.x,0,X-_.O.y),ot=new ni(Math.sin(ht),0,Math.cos(ht));for(let yt=0;yt<4e3;yt++){let zt=_.update(pt,ot,null);if(At.bar&&At.bar(9-zt),!zt&&_.lawnW&&(yt>40||!_.queue?.length))break;await new Promise(Ne=>setTimeout(Ne,16))}M.update(L,X);let Y=At.pose?.();Y?(d.yref=Y.y+1,F.put(Y.x-_.O.x,d.height(Y.x-_.O.x,Y.z-_.O.y),Y.z-_.O.y,Y.yaw)):(F.pos.copy(pt),Ut(ht)),J.repair(),Kt.set(0,0,1).applyQuaternion(F.q),Zt=null,Qt.cut=!0;for(let yt=0;yt<30;yt++)F.step(1/60,{throttle:0,brake:1,steer:0,hand:1},[],[]);for(let yt=0;yt<gn.cars*.7;yt++)w.streets.spawn(F,a,!0);S.calm=6},Ke=()=>{let L=F.pos.x+_.O.x,X=F.pos.z+_.O.y,ht=L,At=X,pt=Kt.x,ot=Kt.z,Y=null;for(let Je=0;Je<330;Je+=15){let Ue=_.f.nearest(ht,At,30,(Dn,Se)=>Dn.P.c[Se]<7&&!(Dn.P.f[Se]&6));if(!Ue)break;let xn=Ue.ux*pt+Ue.uz*ot>0?1:-1;pt=Ue.ux*xn,ot=Ue.uz*xn,ht=Ue.x+pt*15,At=Ue.z+ot*15,Je>180&&(Y=Ue)}if(!Y)return;let yt=Y.c.P.hw[Y.p]+2.2,zt=S.who(Y.x,Y.z),Ne=S.unit(zt.a,Y.x-ot*yt-_.O.x,Y.z+pt*yt-_.O.y,Math.atan2(pt,ot)+.25,0,Y.y,"parked");Ne.st=zt.st},We=()=>{let L=_.h.ways,X=L.findIndex(ht=>ht.name.startsWith("Cobb Parkway")&&ht.z>0);return{i:X,w:L[X<0?0:X]}},Sn=L=>{let{i:X,w:ht}=We();return $e(ht.x+ht.ux*90,ht.z+ht.uz*90,Math.atan2(ht.ux,ht.uz),{bar:L,pose:()=>{let At=M.on.get(X)?.s;if(!At)return null;let pt=_.f.nearest(At.rx-At.ux*25,At.rz-At.uz*25,40,(Y,yt)=>Y.P.c[yt]<=4),ot=pt.c.P.hw[pt.p];return U=Math.atan2(At.x-pt.x,At.z-pt.z)+Math.PI+(a.aspect>1.1?.24:.51),V=Math.atan2(At.ux,At.uz),{x:pt.x-At.uz*ot*.3,z:pt.z+At.ux*ot*.3,y:pt.y,yaw:U+.62}}})},Bt=async L=>{E.show(!1),Rt("#hold").hidden=!1,Rt("#hold b").textContent=Wt(L),await new Promise(ht=>setTimeout(ht,60));let X=L.r;await $e(X.x-X.ux*210,X.z-X.uz*210,Math.atan2(X.ux,X.uz),{}),D=L,Rt("#hold").hidden=!0,Rt("#end").hidden=!0,N=!1,vi=performance.now(),R=null,kt.mute(!1),Dt==="menu"&&Gt(),de()},dn=()=>W?.on?ee:F,Re={ember:"orange coupe",cobalt:"blue coupe",lime:"green coupe",pearl:"white coupe",violet:"purple coupe"},ii={sedan:"sedan",suv:"SUV",cross:"crossover"},Vn=()=>{W.clear(),J!==O&&(J.view&&J.view.free(),J=O),O.root.visible=!0,xf(F,O,null),w.car=st[bt],_t.visible=!0,document.body.classList.remove("walk"),Zt=null},pi=null,ki=()=>{pi=W.on?W.near():null;let L=Rt("#use"),X=W.on?pi?om(pi):"":F.speed<5&&Dt==="drive"?"Get out":"";L.hidden=!X,X&&(L.querySelector("span").textContent=X)},Fe=()=>{if(!be||Dt!=="drive"||N)return;if(!W.on){if(F.speed>5)return;W.leave(F,J,J===O),W.last=J,J.lit=0,_t.visible=!1,document.body.classList.add("walk"),F.boost=0,ki();return}let L=W.near();if(!L)return;let X=S.on&&S.units.some(pt=>!pt.dead&&pt.los&&Math.hypot(pt.x-W.me.x,pt.z-W.me.z)<170),ht=W.take(L);J=ht.car,ht.hero&&(J=O),d.yref=ht.y+1,F.put(ht.x,d.height(ht.x,ht.z),ht.z,ht.yaw),xf(F,J,J.view),F.flat=ht.flat||0,_t.visible=!0,document.body.classList.remove("walk"),Zt=null;let At=J.view;w.car=At?At.cop?Ie[At.key].call+" patrol car":ff[+At.key][0].toUpperCase()+ff[+At.key].slice(1)+" "+ii[At.body]:st[bt],lt.trk.forEach(pt=>pt.last=null),L.unit&&!S.on?S.start(S.who(ht.x+_.O.x,ht.z+_.O.y).st,"Stole a patrol car"):ht.car===W.last||(S.on&&!X?(S.lose(ht.x,ht.y,ht.z),ct("SWITCHED","nobody saw it. Drive easy")):L.loose||ct(L.unit?"PATROL CAR":"YOURS NOW",w.car,1.6)),kt.hit(1.6,"prop"),ki()},Be=(L,X,ht,At,pt)=>{let ot=Be.g||(Be.g=(()=>{let Ne=new ja(.05,.13,4),Je=[],Ue=[];for(let Dn=0;Dn<40;Dn++){let Se=Je.length/3,cn=Ne.attributes.position;for(let Jn=0;Jn<cn.count;Jn++)Je.push(cn.getX(Jn)+(Dn/39-.5),cn.getY(Jn)+.06,cn.getZ(Jn)*1+(Dn%2?.1:-.1));Ue.push(...[...Ne.index.array].map(Jn=>Jn+Se))}let xn=new ue;return xn.setAttribute("position",new we(Je,3)),xn.setIndex(Ue),xn.computeVertexNormals(),xn})()),Y=new Ee,yt=new oe(ot,Be.m||(Be.m=new ge({color:12106944,metalness:.9,roughness:.3}))),zt=new oe(Be.b||(Be.b=new jn(1,.035,.42)),Be.n||(Be.n=new ge({color:14201372,roughness:.7})));Y.add(yt,zt),Y.scale.x=At,Y.rotation.y=ht,s.add(Y),re.push({m:Y,x:L,z:X,y:pt,s:Math.sin(ht),c:Math.cos(ht),w:At}),yi()},yi=()=>{for(let L of re)d.yref=L.y+1,L.m.position.set(L.x,d.height(L.x,L.z)+.03,L.z)},Xe=L=>{re=re.filter(X=>{let ht=F.pos.x-X.x,At=F.pos.z-X.z,pt=ht*X.s+At*X.c,ot=Math.abs(ht*X.c-At*X.s),Y=X.f;return X.f=pt,!W.on&&!F.flat&&Y!==void 0&&Math.sign(Y)!==Math.sign(pt)&&Math.abs(pt-Y)<12&&ot<X.w/2+.9&&Math.abs(X.y-F.pos.y)<2.2?(F.flat=1,Ln=Math.max(Ln,.6),kt.hit(3,"prop"),ct("TIRES OUT","you need another car",2.6),X.m.removeFromParent(),!1):Math.hypot(ht,At)>620||!S.on?(X.m.removeFromParent(),!1):!0})},Oi=L=>{let X=dn();if(Math.hypot(X.pos.x,X.pos.z)>1900){let ot=Math.round(X.pos.x/768)*768,Y=Math.round(X.pos.z/768)*768;X.pos.x-=ot,X.pos.z-=Y,W.on&&(yr.ph.pos.x-=ot,yr.ph.pos.z-=Y),W.shift(ot,Y);for(let yt of re)yt.x-=ot,yt.z-=Y;_.rebase(ot,Y),yi(),w.streets.shift(ot,Y),S.shift(ot,Y),M.place();for(let yt of[lt.p,lt.sp,lt.bits])for(let zt of yt)zt.x-=ot,zt.z-=Y;lt.trk.forEach(yt=>{for(let zt=0;zt<yt.P.length;zt+=3)yt.P[zt]-=ot,yt.P[zt+2]-=Y;yt.last&&(yt.last[0]-=ot,yt.last[1]-=Y),yt.m.geometry.attributes.position.needsUpdate=!0}),a.position.x-=ot,a.position.z-=Y,Qt.prev.multiply(new $t().makeTranslation(ot,0,Y))}let ht=X.pos.x+_.O.x,At=X.pos.z+_.O.y;if(C-=L,C<0){C=.22,M.update(ht,At);let ot=_.f.nearest(ht,At,26,(yt,zt)=>yt.P.c[zt]<8||!!yt.names[yt.P.name[zt]],X.pos.y),Y=S.who(ht,At);if(ot){let[yt,zt]=ot.c.names[ot.c.P.name[ot.p]].split("|"),Ne=ot.c.P.c[ot.p];w.limit=ot.c.P.mph[ot.p],w.kind=ot.c.P.f[ot.p]&2?"Ramp":Ne===8?"Path":"Side road",w.street=Ne===0&&zt?zt.split(" / ")[0]:Ht(yt||zt||"")}if(Rt("#sname").textContent=w.street||w.kind||"Off road",Rt("#scity").textContent=Y.city,Dt==="drive"&&!W.on){let yt=_.lake(X.pos.x,X.pos.z);if(yt!==null&&X.pos.y<yt+.25){A+=.22,X.v.multiplyScalar(.55);for(let Je=0;Je<8;Je++)lt.puff(X.pos.x+Math.random()*3-1.5,yt+.2,X.pos.z+Math.random()*3-1.5,Math.random()*4-2,3,Math.random()*4-2,.5,2.4,1,.4,[.75,.82,.86]);A>.9&&(ct("SPLASH","back on the road"),Ut())}else A=0;let zt=ht+X.v.x*1.5,Ne=At+X.v.z*1.5;if(!_.have.has(Math.floor((zt-_.h.gx)/2048)+"_"+Math.floor((Ne-_.h.gz)/2048))){ct("That\u2019s the end of Cobb","turning you around");let Je=Math.atan2(Kt.x,Kt.z)+Math.PI;X.pos.x-=X.v.x*2.5,X.pos.z-=X.v.z*2.5,Ut(Je)}}}if(Dt==="drive"&&S.update(L,X,a),W.others(L,X.pos.x,X.pos.z),W.park(),it.draw(),Xe(L),Q>.3&&!W.on)for(let ot of[-.42,.42])en.set(ot,-.12,-2.2).applyQuaternion(X.q).add(X.pos),lt.puff(en.x,en.y,en.z,X.v.x*.82,.1,X.v.z*.82,.16,.5,.16,.55*Q,[.5,1.3,4.2]);if(X.flat&&X.speed>6&&Math.random()<.5){let ot=X.w[Math.random()*4|0];ot.on&&lt.spark(ot.at.x,ot.at.y+.05,ot.at.z,X.v.x*.5,.6,X.v.z*.5,2)}let pt=S.units.filter(ot=>(ot.mode==="chase"||ot.mode==="block")&&!ot.dead);if(w.streets.update(L,X,a,pt),kt.sirens(S.on&&Dt==="drive"?pt.filter(ot=>ot.mode==="chase").map(ot=>{let Y=ot.x-X.pos.x,yt=ot.z-X.pos.z,zt=Math.hypot(Y,yt)||1;return[zt,((X.v.x-Math.sin(ot.yaw)*ot.v)*Y+(X.v.z-Math.cos(ot.yaw)*ot.v)*yt)/zt]}).sort((ot,Y)=>ot[0]-Y[0]).slice(0,3):[],L),S.on){let ot=S.evade/14,Y=S.bust/2.6;Rt("#lbar").style.setProperty("--w",(Y>.02?Y:ot).toFixed(3)),Rt("#law").dataset.m=Y>.02?"bust":ot>.06?"lose":"",Rt("#lmsg").textContent=Y>.02?"Move. They\u2019ve got you boxed in":ot>.06?"Out of sight. Stay hidden":`${Yt()} police ${Yt()===1?"car":"cars"} on you`}I>0&&(I-=L)<=0&&Rt("#radio").classList.remove("on")};if(be){let L=await new Wl().load(is);n();for(let ot of["sedan","suv","cross"])for(let Y of[0,1,2])L.get(ot,"0",Y);setTimeout(()=>L.warm(),600),w={scene:s,g:_,fleet:L,fx:lt,look:new ni(0,0,1),street:"",limit:35,car:st.ember,free:!1},it=w.people=await new Yl(ss?10:16).load(is,s),w.strip=Be,ee={pos:new ni,v:new ni,speed:0,hits:[],touch:null,q:F.q,flat:0},W=w.foot=new Jl(w),w.streets=new Xl(w,gn.cars),S=w.law=new jl(w,gn.cops),M=new Co(_,s),E=new Kl(_,{start:Bt,line:async()=>{E.show(!1),Rt("#hold").hidden=!1,Rt("#hold b").textContent="The county line",await new Promise(ot=>setTimeout(ot,60)),await Sn(),D=null,R=null,Rt("#hold").hidden=!0,Rt("#end").hidden=!0,N=!1,vi=performance.now(),Dt==="menu"&&Gt(),de()},close:()=>{R?Rt("#end").hidden=!1:Dt==="drive"&&(N=!1,vi=performance.now(),kt.mute(!1))},done:$.get,name:Wt}),w.onCop=(ot,Y)=>{Y>5&&(Ln=Math.max(Ln,.5))},w.onTraffic=()=>{S.on&&(S.extra=(S.extra||0)+1)},w.ui={chase:(ot,Y)=>{de(),w.ui.heat(1),ct("RUN",Y,2.2)},ground(){},join:ot=>{let Y=Object.values(So).find(yt=>yt[0]===ot);ct(It(ot),Y?Ie[ot].level==="Cities"?`You\u2019re in ${Y[1]}`:Ie[ot].level==="Neighbours"?S.who(F.pos.x+_.O.x,F.pos.z+_.O.y).a===ot?`You\u2019re in ${Y[1]}`:"waiting at the county line":Y[1]:"on you",1.9)},heat:ot=>{Rt("#pips").innerHTML=[1,2,3,4,5].map(Y=>`<i class="${Y<=ot?"on":""}"></i>`).join(""),Rt("#pips").setAttribute("aria-label",`Heat ${ot} of 5`)},radio:(ot,Y)=>{Rt("#rwho").textContent=ot,Rt("#rtxt").textContent=Y,Rt("#radio").classList.add("on"),I=6},down:ot=>{Math.hypot(ot.x-F.pos.x,ot.z-F.pos.z)<60&&(tt=1.05,k=Math.min(1,k+.4),ct("TAKEDOWN",It(ot.a),1.8))},end:ot=>{if(de(),ot.how==="escaped"){let Y=$.get(),yt=_.h.stations.indexOf(ot.station);yt>=0&&(Y.add(yt),$.put(Y),xe()),ct("GONE",`You lost ${ot.agencies.length} ${ot.agencies.length===1?"agency":"agencies"} in ${Lt(ot.time)}`,4.5);return}R=ot,N=!0,kt.mute(!0),Rt("#ewho").textContent=`${It(ot.by||ot.station.a)} got you${w.street?" on "+w.street:""}.`,Rt("#estat").innerHTML=[[Lt(ot.time),"on the run"],[ot.heat,"top heat"],[ot.agencies.length,ot.agencies.length===1?"agency":"agencies"],[ot.down,ot.down===1?"unit wrecked":"units wrecked"]].map(([Y,yt])=>`<div><b>${Y}</b><span>${yt}</span></div>`).join(""),Rt("#end").hidden=!1}},Rt("#again").addEventListener("click",()=>{R=null,Rt("#end").hidden=!0,S.clear(),W.on&&(F.pos.x=W.me.x,F.pos.z=W.me.z),Vn(),F.pos.x+=Math.sin(Math.random()*6.28)*60,Ut(),S.calm=8,N=!1,vi=performance.now(),kt.mute(!1),de()});let X=()=>{Dt==="drive"&&(N=!0,kt.mute(!0)),E.show(!0,F)};Rt("#emap").addEventListener("click",()=>{Rt("#end").hidden=!0,X()}),Rt("#pick").addEventListener("click",X),ce.addEventListener("click",X),ce.style.pointerEvents="auto",Rt("#pmap").addEventListener("click",()=>{Rt("#pause").hidden=!0,X()}),Rt("#prac").addEventListener("click",()=>{location.search="?practice"+(Hs.get("q")?"&q="+Hs.get("q"):"")}),addEventListener("keydown",ot=>{ot.code==="KeyM"&&!R&&(E.open?E.show(!1):X())}),xe(),await document.fonts?.load?.("900 40px Sw").catch(()=>{}),M=new Co(_,s);let ht=Hs.get("at"),At=0,pt=ot=>{r.style.transform=`scaleX(${.72+.26*Math.max(At=Math.max(At,ot),0)/9})`};if(ht){let[ot,Y,yt]=ht.split(",").map(Number),zt=_.h;await $e((Y-zt.lon0)*zt.kx,-(ot-zt.lat0)*zt.kz,(yt||0)*Math.PI/180,{bar:pt})}else await Sn(pt)}else document.body.classList.add("practice");let Bi=L=>{i.info.reset(),Qt.render(s,a,L)},_i=null,br=1,Ma=0,bf=20,Zl=ss?.55:.6,hm=()=>{if(Ma>0){Ma--;return}let L=(X,ht=1)=>{bi=X,Ma=ht,Ws()};if(zi>23.5){bi>Zl?(_i||={ema:zi,res:bi},L(Math.max(Zl,bi*.84))):_i&&zi>_i.ema*.88&&(L(_i.res,bf),_i=null,bf*=3);return}if(_i){br=Math.max(Zl,_i.res-.03),_i=null,Ma=6;return}zi<18.4&&bi<br?L(Math.min(br,bi*1.08)):zi<17.4&&br<1&&(br=Math.min(1,br+.05),Ma=12)},yf=L=>{if(requestAnimationFrame(yf),yr.manual)return;let X=L-vi;if(vi=L,N||X<=0)return;tt=Math.max(0,tt-X/1e3),gt+=((tt>0?.3:1)-gt)*Math.min(1,X/140);let ht=Math.min(.05,X/1e3)*gt;q(ht),Bi(ht),_a++,X<200&&(zi+=(X-zi)*.05),_a>90&&(Fo+=X)>900&&(Fo=0,hm())},yr={use:Fe,set menuA(L){U=L,Gs=0},get menuA(){return U},get foot(){return W},get who(){return dn()},set nos(L){k=L},get nos(){return k},W:w,grass:b,law:S,atlas:E,county:_,travel:$e,settle:Ut,goStation:Bt,get paused(){return N},ph:F,g:d,get car(){return J},camera:a,scene:s,renderer:i,post:Qt,traffic:fe,props:y,fx:lt,step:q,draw:Bi,reset:Ot,go:Gt,inp:j,sun:et,manual:cm,drive:null,get state(){return Dt},set cam(L){le=L,Qt.cut=!0},get res(){return bi},set res(L){bi=L,Ws()},get frames(){return _a},get ema(){return zi}};if(window.__game=yr,i.compile(s,a),!be)for(let L=0;L<40;L++)F.step(1/60,{throttle:0,brake:1,steer:0,hand:1},[],[]);q(1/60),Bi(1/60),n(),Rt("#load").classList.add("off"),document.body.className="menu"+(be?"":" practice"),setTimeout(()=>Rt("#load").remove(),900),vi=performance.now(),requestAnimationFrame(yf)}oy().catch(r=>{console.error(r),Rt("#msg").textContent="The game couldn\u2019t load. Check your connection and refresh the page."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
