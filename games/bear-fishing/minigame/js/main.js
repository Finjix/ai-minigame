(()=>{var jx=Object.defineProperty;var zo=(i,e)=>{for(var t in e)jx(i,t,{get:e[t],enumerable:!0})};var Ln=typeof GameGlobal!="undefined"?GameGlobal:null;if(Ln){if(typeof Ln.self=="undefined"&&(Ln.self=Ln),typeof Ln.navigator=="undefined"&&(Ln.navigator={userAgent:"wechatgame",maxTouchPoints:5}),typeof Ln.performance=="undefined"||typeof Ln.performance.now!="function"){let i=null;try{i=typeof wx!="undefined"&&typeof wx.getPerformance=="function"?wx.getPerformance():null}catch(t){}let e=!1;try{e=!!i&&typeof i.now=="function"&&Number.isFinite(i.now())}catch(t){}Ln.performance={now:e?()=>i.now()/1e3:()=>Date.now()}}if(typeof Ln.AbortController=="undefined"){class i{constructor(){this.aborted=!1,this.reason=void 0,this.onabort=null,this._l=[]}addEventListener(t,n){this._l.push(n)}removeEventListener(t,n){this._l=this._l.filter(s=>s!==n)}throwIfAborted(){if(this.aborted)throw this.reason}}Ln.AbortSignal=i,Ln.AbortController=class{constructor(){this.signal=new i}abort(t){let n=this.signal;if(!n.aborted){n.aborted=!0,n.reason=t;for(let s of n._l)try{s({type:"abort"})}catch(r){}n.onabort&&n.onabort({type:"abort"})}}}}typeof Ln.TextDecoder=="undefined"&&(Ln.TextDecoder=class{decode(e){let t=e instanceof Uint8Array?e:new Uint8Array(e.buffer?e.buffer:e,e.byteOffset||0,e.byteLength),n="",s=0;for(;s<t.length;){let r=t[s++];if(r>127)if(r>191&&r<224)r=(r&31)<<6|t[s++]&63;else if(r>223&&r<240)r=(r&15)<<12|(t[s++]&63)<<6|t[s++]&63;else{r=(r&7)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63,r-=65536,n+=String.fromCharCode(55296+(r>>10),56320+(r&1023));continue}n+=String.fromCharCode(r)}return n}})}var zm=0,of=1,Hm=2;var cr=1,Vm=2,fo=3,zi=0,cn=1,Bt=2,Hi=0,Ps=1,Ls=2,af=3,Na=4,Dc=5;var ur=100,Gm=101,Wm=102,Xm=103,qm=104,Ym=200,Ua=201,Zm=202,Km=203,lf=204,po=205,Jm=206,$m=207,jm=208,Qm=209,e0=210,t0=211,n0=212,i0=213,s0=214,sc=0,qr=1,rc=2,Yr=3,oc=4,ac=5,lc=6,cc=7,Nc=0,r0=1,o0=2,vi=0,cf=1,uf=2,hf=3,ff=4,df=5,pf=6,mf=7,Wh="attached",a0="detached",gf=300,Ds=301,hr=302,Uc=303,Fc=304,Fa=306,Ts=1e3,ii=1001,Zr=1002,Vt=1003,Oc=1004;var fr=1005;var Pt=1006,mo=1007;var Zn=1008;var On=1009,xf=1010,_f=1011,go=1012,Bc=1013,Kn=1014,Jn=1015,yi=1016,kc=1017,zc=1018,xo=1020,vf=35902,yf=35899,Mf=1021,Sf=1022,$n=1023,Pi=1026,Ns=1027,Hc=1028,Vc=1029,Us=1030,Gc=1031;var Wc=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Xc=35840,qc=35841,Yc=35842,Zc=35843,Kc=36196,Jc=37492,$c=37496,jc=37488,Qc=37489,Ha=37490,eu=37491,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,lu=37815,cu=37816,uu=37817,hu=37818,fu=37819,du=37820,pu=37821,mu=36492,gu=36494,xu=36495,_u=36283,vu=36284,Va=36285,yu=36286;var Ks=2300,Js=2301,tc=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402,l0=2500;var bf=0,Ga=1,_o=2,c0=3200;var Wa=0,u0=1,jn="",pt="srgb",En="srgb-linear",ia="linear",vt="srgb";var nc=7680;var h0=519,f0=512,d0=513,p0=514,Mu=515,m0=516,g0=517,Su=518,x0=519,Tf=35044,Rn=35048;var wf="300 es",gi=2e3,Kr=2001;function Qx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function e1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=Jr("canvas");return i.style.display="block",i}var Kp={},$r=null;function sa(...i){let e="THREE."+i.shift();$r?$r("log",e,...i):console.log(e,...i)}function v0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=v0(i);let e="THREE."+i.shift();if($r)$r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=v0(i);let e="THREE."+i.shift();if($r)$r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zs(...i){let e=i.join(" ");e in Kp||(Kp[e]=!0,ke(...i))}function y0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var M0={[sc]:qr,[rc]:lc,[oc]:cc,[Yr]:ac,[qr]:sc,[lc]:rc,[cc]:oc,[ac]:Yr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,Qo=Math.PI/180,$s=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function t1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n1(i,e,t){return i!==e?(t-i)/(e-i):0}function ea(i,e,t){return(1-t)*i+t*e}function i1(i,e,t,n){return ea(i,e,1-Math.exp(-t*n))}function s1(i,e=1){return e-Math.abs(Ef(i,e*2)-e)}function r1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function o1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function a1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l1(i,e){return i+Math.random()*(e-i)}function c1(i){return i*(.5-Math.random())}function u1(i){i!==void 0&&(Jp=i);let e=Jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h1(i){return i*Qo}function f1(i){return i*$s}function d1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function m1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Af={DEG2RAD:Qo,RAD2DEG:$s,generateUUID:ri,clamp:st,euclideanModulo:Ef,mapLinear:t1,inverseLerp:n1,lerp:ea,damp:i1,pingpong:s1,smoothstep:r1,smootherstep:o1,randInt:a1,randFloat:l1,randFloatSpread:c1,seededRandom:u1,degToRad:h1,radToDeg:f1,isPowerOfTwo:d1,ceilPowerOfTwo:p1,floorPowerOfTwo:m1,setQuaternionFromProperEuler:g1,normalize:yt,denormalize:mi},Df=class Df{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;var le=Df,Gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(h!==y||c!==f||l!==d||u!==p){let g=c*f+l*d+u*p+h*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);m=Math.sin(m*x)/S,a=Math.sin(a*x)/S,c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+y*a}else{c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+y*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nf=class Nf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nf.prototype.isVector3=!0;var I=Nf,gh=new I,$p=new Gt,Uf=class Uf{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],x=s[1],S=s[4],_=s[7],w=s[2],b=s[5],E=s[8];return r[0]=o*y+a*x+c*w,r[3]=o*g+a*S+c*b,r[6]=o*m+a*_+c*E,r[1]=l*y+u*x+h*w,r[4]=l*g+u*S+h*b,r[7]=l*m+u*_+h*E,r[2]=f*y+d*x+p*w,r[5]=f*g+d*S+p*b,r[8]=f*m+d*_+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;var $e=Uf,xh=new $e,jp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x1(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:jp,fromXYZ:Qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:jp,fromXYZ:Qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}var ot=x1();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Jr("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_1=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var v1=0,vh=new I,Lt=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=Pt,o=Zn,a=$n,c=On,l=i.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=ri(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=gf;Lt.DEFAULT_ANISOTROPY=1;var Ff=class Ff{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,w=(m+1)/2,b=(u+f)/4,E=(h+y)/4,v=(p+g)/4;return S>_&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=E/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-y)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;var mt=Ff,hc=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Lt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lc=class Lc{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,y=l*h;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,M1)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),_s.crossVectors(n,Xn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),_s.crossVectors(n,Xn)),_s.normalize(),wl.crossVectors(Xn,_s),s[0]=_s.x,s[4]=wl.x,s[8]=Xn.x,s[1]=_s.y,s[5]=wl.y,s[9]=Xn.y,s[2]=_s.z,s[6]=wl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],x=n[3],S=n[7],_=n[11],w=n[15],b=s[0],E=s[4],v=s[8],T=s[12],C=s[1],P=s[5],L=s[9],F=s[13],D=s[2],k=s[6],J=s[10],X=s[14],G=s[3],O=s[7],Y=s[11],Q=s[15];return r[0]=o*b+a*C+c*D+l*G,r[4]=o*E+a*P+c*k+l*O,r[8]=o*v+a*L+c*J+l*Y,r[12]=o*T+a*F+c*X+l*Q,r[1]=u*b+h*C+f*D+d*G,r[5]=u*E+h*P+f*k+d*O,r[9]=u*v+h*L+f*J+d*Y,r[13]=u*T+h*F+f*X+d*Q,r[2]=p*b+y*C+g*D+m*G,r[6]=p*E+y*P+g*k+m*O,r[10]=p*v+y*L+g*J+m*Y,r[14]=p*T+y*F+g*X+m*Q,r[3]=x*b+S*C+_*D+w*G,r[7]=x*E+S*P+_*k+w*O,r[11]=x*v+S*L+_*J+w*Y,r[15]=x*T+S*F+_*X+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],x=c*d-l*f,S=a*d-l*h,_=a*f-c*h,w=o*d-l*u,b=o*f-c*u,E=o*h-a*u;return t*(y*x-g*S+m*_)-n*(p*x-g*w+m*b)+s*(p*S-y*w+m*E)-r*(p*_-y*b+g*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],x=t*a-n*o,S=t*c-s*o,_=t*l-r*o,w=n*c-s*a,b=n*l-r*a,E=s*l-r*c,v=u*y-h*p,T=u*g-f*p,C=u*m-d*p,P=h*g-f*y,L=h*m-d*y,F=f*m-d*g,D=x*F-S*L+_*P+w*C-b*T+E*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*F-c*L+l*P)*k,e[1]=(s*L-n*F-r*P)*k,e[2]=(y*E-g*b+m*w)*k,e[3]=(f*b-h*E-d*w)*k,e[4]=(c*C-o*F-l*T)*k,e[5]=(t*F-s*C+r*T)*k,e[6]=(g*_-p*E-m*S)*k,e[7]=(u*E-f*_+d*S)*k,e[8]=(o*L-a*C+l*v)*k,e[9]=(n*C-t*L-r*v)*k,e[10]=(p*b-y*_+m*x)*k,e[11]=(h*_-u*b-d*x)*k,e[12]=(a*T-o*P-c*v)*k,e[13]=(t*P-n*T+s*v)*k,e[14]=(y*S-p*w-g*x)*k,e[15]=(u*w-h*S+f*x)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,y=o*u,g=o*h,m=a*h,x=c*l,S=c*u,_=c*h,w=n.x,b=n.y,E=n.z;return s[0]=(1-(y+m))*w,s[1]=(d+_)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+m))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(p+S)*E,s[9]=(g-x)*E,s[10]=(1-(f+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),c=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let l=1/o,u=1/a,h=1/c;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===gi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===gi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Kr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Lc.prototype.isMatrix4=!0;var Ze=Lc,Rr=new I,hi=new Ze,y1=new I(0,0,0),M1=new I(1,1,1),_s=new I,wl=new I,Xn=new I,em=new Ze,tm=new Gt,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tm.setFromEuler(this),this.setFromQuaternion(tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,nm=new I,Cr=new Gt,Ji=new Ze,El=new I,Ho=new I,b1=new I,T1=new Gt,im=new I(1,0,0),sm=new I(0,1,0),rm=new I(0,0,1),om={type:"added"},w1={type:"removed"},Ir={type:"childadded",child:null},yh={type:"childremoved",child:null},Mt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Dn,n=new Gt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(im,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(im,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?El.copy(e):El.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ho,El,this.up):Ji.lookAt(El,Ho,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(om),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w1),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(om),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,b1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,T1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new I(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Ef(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mh(o,r,e+1/3),this.g=Mh(o,r,e),this.b=Mh(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=S0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return ot.workingToColorSpace(gn.copy(this),e),Math.round(st(gn.r*255,0,255))*65536+Math.round(st(gn.g*255,0,255))*256+Math.round(st(gn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=pt){ot.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(Al);let n=ea(vs.h,Al.h,t),s=ea(vs.s,Al.s,t),r=ea(vs.l,Al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ie;Ie.NAMES=S0;var Di=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new I,$i=new I,Sh=new I,ji=new I,Pr=new I,Lr=new I,am=new I,bh=new I,Th=new I,wh=new I,Eh=new mt,Ah=new mt,Rh=new mt,ns=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),$i.subVectors(n,t),Sh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot($i),c=fi.dot(Sh),l=$i.dot($i),u=$i.dot(Sh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eh.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Eh.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),$i.subVectors(e,t),fi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),fi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),bh.subVectors(e,n);let c=Pr.dot(bh),l=Lr.dot(bh);if(c<=0&&l<=0)return t.copy(n);Th.subVectors(e,s);let u=Pr.dot(Th),h=Lr.dot(Th);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Pr,o);wh.subVectors(e,r);let d=Pr.dot(wh),p=Lr.dot(wh);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Lr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return am.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(am,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Cl.subVectors(this.max,Vo),Dr.subVectors(e.a,Vo),Nr.subVectors(e.b,Vo),Ur.subVectors(e.c,Vo),ys.subVectors(Nr,Dr),Ms.subVectors(Ur,Nr),Ws.subVectors(Dr,Ur);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Ws.z,Ws.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Ws.z,0,-Ws.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Ws.y,Ws.x,0];return!Ch(t,Dr,Nr,Ur,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,Dr,Nr,Ur,Cl))?!1:(Il.crossVectors(ys,Ms),t=[Il.x,Il.y,Il.z],Ch(t,Dr,Nr,Ur,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new I,new I,new I,new I,new I,new I,new I,new I],di=new I,Rl=new An,Dr=new I,Nr=new I,Ur=new I,ys=new I,Ms=new I,Ws=new I,Vo=new I,Cl=new I,Il=new I,Xs=new I;function Ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kt=new I,Pl=new le,A1=0,ut=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tf,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var aa=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},R1=new An,Go=new I,Ih=new I,$t=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Ih)),this.expandByPoint(Go.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C1=0,ni=new Ze,Ph=new Mt,Fr=new I,qn=new An,Wo=new An,an=new I,tt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qx(e)?la:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(qn.min,Wo.min),qn.expandByPoint(an),an.addVectors(qn.max,Wo.max),qn.expandByPoint(an)):(qn.expandByPoint(Wo.min),qn.expandByPoint(Wo.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),an.add(Fr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new I,c[v]=new I;let l=new I,u=new I,h=new I,f=new le,d=new le,p=new le,y=new I,g=new I;function m(v,T,C){l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,C),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,C),u.sub(l),h.sub(l),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(P),a[v].add(y),a[T].add(y),a[C].add(y),c[v].add(g),c[T].add(g),c[C].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,T=x.length;v<T;++v){let C=x[v],P=C.start,L=C.count;for(let F=P,D=P+L;F<D;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new I,_=new I,w=new I,b=new I;function E(v){w.fromBufferAttribute(s,v),b.copy(w);let T=a[v];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),_.crossVectors(b,T);let P=_.dot(c[v])<0?-1:1;o.setXYZW(v,S.x,S.y,S.z,P)}for(let v=0,T=x.length;v<T;++v){let C=x[v],P=C.start,L=C.count;for(let F=P,D=P+L;F<D;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new ut(f,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tf,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},wn=new I,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lh=new I,I1=new I,P1=new $e,pi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lh.subVectors(n,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P1.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L1=0,ln=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ps,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=po,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Es=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,Xo=new I,Br=new I,kr=new I,zr=new le,qo=new le,b0=new Ze,Ll=new I,Yo=new I,Dl=new I,lm=new le,Dh=new le,cm=new le,Qs=class extends Mt{constructor(e=new Es){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new ws(n,3,0,!1)),Or.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=Or,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),b0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nl(Ll.set(-.5,-.5,0),kr,o,Br,s,r),Nl(Yo.set(.5,-.5,0),kr,o,Br,s,r),Nl(Dl.set(.5,.5,0),kr,o,Br,s,r),lm.set(0,0),Dh.set(1,0),cm.set(1,1);let a=e.ray.intersectTriangle(Ll,Yo,Dl,!1,Xo);if(a===null&&(Nl(Yo.set(-.5,.5,0),kr,o,Br,s,r),Dh.set(0,1),a=e.ray.intersectTriangle(Ll,Dl,Yo,!1,Xo),a===null))return;let c=e.ray.origin.distanceTo(Xo);c<e.near||c>e.far||t.push({distance:c,point:Xo.clone(),uv:ns.getInterpolation(Xo,Ll,Yo,Dl,lm,Dh,cm,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Nl(i,e,t,n,s,r){zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qo.x=r*zr.x-s*zr.y,qo.y=s*zr.x+r*zr.y):qo.copy(zr),i.copy(e),i.x+=qo.x,i.y+=qo.y,i.applyMatrix4(b0)}var es=new I,Nh=new I,Ul=new I,Fl=new I,er=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nh.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Fl.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ul),a=Fl.dot(this.direction),c=-Fl.dot(Ul),l=Fl.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nh).addScaledVector(Ul,f),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=n.x-o.x,x=n.y-o.y,S=n.z-o.z,_=Math.abs(c),w=Math.abs(l),b=Math.abs(u),E,v,T,C,P,L,F,D,k,J,X,G;if(_>=w&&_>=b?(T=c,L=h,k=p,G=m,c>=0?(E=l,v=u,C=f,P=d,F=y,D=g,J=x,X=S):(E=u,v=l,C=d,P=f,F=g,D=y,J=S,X=x)):w>=b?(T=l,L=f,k=y,G=x,l>=0?(E=u,v=c,C=d,P=h,F=g,D=p,J=S,X=m):(E=c,v=u,C=h,P=d,F=p,D=g,J=m,X=S)):(T=u,L=d,k=g,G=S,u>=0?(E=c,v=l,C=h,P=f,F=p,D=y,J=m,X=x):(E=l,v=c,C=f,P=h,F=y,D=p,J=x,X=m)),T===0)return null;let O=E/T,Y=v/T,Q=1/T,me=C-O*L,ne=P-Y*L,Ee=F-O*k,_e=D-Y*k,ce=J-O*G,z=X-Y*G,N=ce*_e-z*Ee,ee=me*z-ne*ce,se=Ee*ne-_e*me;if(s){if(N<0||ee<0||se<0)return null}else if((N<0||ee<0||se<0)&&(N>0||ee>0||se>0))return null;let ae=N+ee+se;if(ae===0)return null;let ve=Q*(N*L+ee*k+se*G);return(ae>0?ve<0:ve>0)?null:this.at(ve/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},um=new Ze,qs=new er,Ol=new $t,hm=new I,Bl=new I,kl=new I,zl=new I,Uh=new I,Hl=new I,fm=new I,Vl=new I,Xe=class extends Mt{constructor(e=new tt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Uh.fromBufferAttribute(h,e),o?Hl.addScaledVector(Uh,u):Hl.addScaledVector(Uh.sub(t),u))}t.add(Hl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(Ol.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ol,hm)===null||qs.origin.distanceToSquared(hm)>(e.far-e.near)**2))&&(um.copy(r).invert(),qs.copy(e.ray).applyMatrix4(um),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,w=S;_<w;_+=3){let b=a.getX(_),E=a.getX(_+1),v=a.getX(_+2);s=Gl(this,m,e,n,l,u,h,b,E,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let x=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=Gl(this,o,e,n,l,u,h,x,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,w=S;_<w;_+=3){let b=_,E=_+1,v=_+2;s=Gl(this,m,e,n,l,u,h,b,E,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let x=g,S=g+1,_=g+2;s=Gl(this,o,e,n,l,u,h,x,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function D1(i,e,t,n,s,r,o,a){let c;if(e.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zi,a),c===null)return null;Vl.copy(a),Vl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vl);return l<t.near||l>t.far?null:{distance:l,point:Vl.clone(),object:i}}function Gl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Bl),i.getVertexPosition(c,kl),i.getVertexPosition(l,zl);let u=D1(i,e,t,n,Bl,kl,zl,fm);if(u){let h=new I;ns.getBarycoord(fm,Bl,kl,zl,h),s&&(u.uv=ns.getInterpolatedAttribute(s,a,c,l,h,new le)),r&&(u.uv1=ns.getInterpolatedAttribute(r,a,c,l,h,new le)),o&&(u.normal=ns.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};ns.getNormal(Bl,kl,zl,f.normal),u.face=f,u.barycoord=h}return u}var Zo=new mt,dm=new mt,pm=new mt,N1=new mt,mm=new Ze,Wl=new I,Fh=new $t,gm=new Ze,Oh=new er,ca=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wl),this.boundingBox.expandByPoint(Wl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wl),this.boundingSphere.expandByPoint(Wl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(s),e.ray.intersectsSphere(Fh)!==!1&&(gm.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(gm),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dm.fromBufferAttribute(s.attributes.skinIndex,e),pm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zo.copy(t),t.set(0,0,0,0)):(Zo.set(...t,1),t.set(0,0,0)),Zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pm.getComponent(r);if(o!==0){let a=dm.getComponent(r);mm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(N1.copy(Zo).applyMatrix4(mm),o)}}return t.isVector4&&(t.w=Zo.w),t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},to=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Vt,u=Vt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xm=new Ze,U1=new Ze,ua=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:U1;xm.multiplyMatrices(a,t[r]),xm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new to(t,e,e,$n,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xi=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Ze,_m=new Ze,Xl=[],vm=new An,F1=new Ze,Ko=new Xe,Jo=new $t,_i=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),vm.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Jo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),_m.multiplyMatrices(n,Hr),Ko.matrixWorld=_m,Ko.raycast(e,Xl);for(let o=0,a=Xl.length;o<a;o++){let c=Xl[o];c.instanceId=r,c.object=this,t.push(c)}Xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(s*this.count),s,this.count,Hc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new $t,O1=new le(.5,.5),ql=new I,As=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],x=r[12],S=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,m-p,w-x).normalize(),s[1].setComponents(l+o,d+u,m+p,w+x).normalize(),s[2].setComponents(l+a,d+h,m+y,w+S).normalize(),s[3].setComponents(l-a,d-h,m-y,w-S).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,m-g,w-_).normalize();else if(s[4].setComponents(l-c,d-f,m-g,w-_).normalize(),t===gi)s[5].setComponents(l+c,d+f,m+g,w+_).normalize();else if(t===Kr)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=O1.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new I,pc=new I,ym=new Ze,$o=new er,Yl=new $t,Bh=new I,Mm=new I,tr=class extends Mt{constructor(e=new tt,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dc.distanceTo(pc);e.setAttribute("lineDistance",new qe(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;ym.copy(s).invert(),$o.copy(e.ray).applyMatrix4(ym);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=l){let m=u.getX(y),x=u.getX(y+1),S=Zl(this,e,$o,c,m,x,y);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(p-1),g=u.getX(d),m=Zl(this,e,$o,c,y,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=l){let m=Zl(this,e,$o,c,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Zl(this,e,$o,c,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(dc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(dc,pc,Bh,Mm)>n)return;Bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bh);if(!(l<e.near||l>e.far))return{distance:l,point:Mm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sm=new I,bm=new I,ha=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sm.fromBufferAttribute(t,s),bm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sm.distanceTo(bm);e.setAttribute("lineDistance",new qe(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},io=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tm=new Ze,Kh=new er,Kl=new $t,Jl=new I,nr=class extends Mt{constructor(e=new tt,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;Tm.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(Tm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=l.getX(p);Jl.fromBufferAttribute(h,g),wm(Jl,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Jl.fromBufferAttribute(h,p),wm(Jl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wm(i,e,t,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<t){let c=new I;Kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends Lt{constructor(e=[],t=Ds,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Lt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Lt{constructor(e,t,n=Kn,s,r,o,a=Vt,c=Vt,l,u=Pi,h=1){if(u!==Pi&&u!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mc=class extends Ni{constructor(e,t=Kn,n=Ds,s,r,o=Vt,a=Vt,c,l=Pi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function p(y,g,m,x,S,_,w,b,E,v,T){let C=_/E,P=w/v,L=_/2,F=w/2,D=b/2,k=E+1,J=v+1,X=0,G=0,O=new I;for(let Y=0;Y<J;Y++){let Q=Y*P-F;for(let me=0;me<k;me++){let ne=me*C-L;O[y]=ne*x,O[g]=Q*S,O[m]=D,l.push(O.x,O.y,O.z),O[y]=0,O[g]=0,O[m]=b>0?1:-1,u.push(O.x,O.y,O.z),h.push(me/E),h.push(1-Y/v),X+=1}}for(let Y=0;Y<v;Y++)for(let Q=0;Q<E;Q++){let me=f+Q+k*Y,ne=f+Q+k*(Y+1),Ee=f+(Q+1)+k*(Y+1),_e=f+(Q+1)+k*Y;c.push(me,ne,_e),c.push(ne,Ee,_e),G+=6}a.addGroup(d,G,T),d+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ui=class i extends tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,u=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fi=class i extends tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,y=[],g=n/2,m=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function x(){let _=new I,w=new I,b=0,E=(t-e)/n;for(let v=0;v<=r;v++){let T=[],C=v/r,P=C*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,D=F*c+a,k=Math.sin(D),J=Math.cos(D);w.x=P*k,w.y=-C*n+g,w.z=P*J,h.push(w.x,w.y,w.z),_.set(k,E,J).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-C),T.push(p++)}y.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let C=y[T][v],P=y[T+1][v],L=y[T+1][v+1],F=y[T][v+1];(e>0||T!==0)&&(u.push(C,P,F),b+=3),(t>0||T!==r-1)&&(u.push(P,L,F),b+=3)}l.addGroup(m,b,0),m+=b}function S(_){let w=p,b=new le,E=new I,v=0,T=_===!0?e:t,C=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let D=L/s*c+a,k=Math.cos(D),J=Math.sin(D);E.x=T*J,E.y=g*C,E.z=T*k,h.push(E.x,E.y,E.z),f.push(0,C,0),b.x=k*.5+.5,b.y=J*.5*C+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let F=w+L,D=P+L;_===!0?u.push(D,D+1,F):u.push(D+1,D,F),v+=3}l.addGroup(m,v,_===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ma=class i extends tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new I,_=new I,w=new I;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],_),d(t[b+2],w),c(S,_,w,x)}function c(x,S,_,w){let b=w+1,E=[];for(let v=0;v<=b;v++){E[v]=[];let T=x.clone().lerp(_,v/b),C=S.clone().lerp(_,v/b),P=b-v;for(let L=0;L<=P;L++)L===0&&v===b?E[v][L]=T:E[v][L]=T.clone().lerp(C,L/P)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){let C=Math.floor(T/2);T%2===0?(f(E[v][C+1]),f(E[v+1][C]),f(E[v][C])):(f(E[v][C+1]),f(E[v+1][C+1]),f(E[v+1][C]))}}function l(x){let S=new I;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(x),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let x=new I;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let _=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(_,1-w)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let S=o[x+0],_=o[x+2],w=o[x+4],b=Math.max(S,_,w),E=Math.min(S,_,w);b>.9&&E<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,S){let _=x*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let x=new I,S=new I,_=new I,w=new I,b=new le,E=new le,v=new le;for(let T=0,C=0;T<r.length;T+=9,C+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),b.set(o[C+0],o[C+1]),E.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),w.copy(x).add(S).add(_).divideScalar(3);let P=g(w);y(b,C+0,x,P),y(E,C+2,S,P),y(v,C+4,_,P)}}function y(x,S,_,w){w<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new le:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,c=new Ze;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},so=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Em=new I,Am=new I,kh=new Rf,zh=new Rf,Hh=new Rf,ro=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Am.subVectors(s[0],s[1]).add(s[0]),l=Am);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Em.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Em),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),kh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,y,g),zh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,y,g),Hh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),zh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Hh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(kh.calc(c),zh.calc(c),Hh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function B1(i,e){let t=1-i;return t*t*e}function k1(i,e){return 2*(1-i)*i*e}function z1(i,e){return i*i*e}function ta(i,e,t,n){return B1(i,e)+k1(i,t)+z1(i,n)}function H1(i,e){let t=1-i;return t*t*t*e}function V1(i,e){let t=1-i;return 3*t*t*i*e}function G1(i,e){return 3*(1-i)*i*i*e}function W1(i,e){return i*i*i*e}function na(i,e,t,n,s){return H1(i,e)+V1(i,t)+G1(i,n)+W1(i,s)}var ga=class extends Yn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Yn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y),na(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends Yn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Yn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Yn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends Yn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y),ta(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Rm(a,c.x,l.x,u.x,h.x),Rm(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:ro,CubicBezierCurve:ga,CubicBezierCurve3:xc,EllipseCurve:so,LineCurve:xa,LineCurve3:_c,QuadraticBezierCurve:_a,QuadraticBezierCurve3:sr,SplineCurve:va}),yc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}},Rs=class extends yc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _a(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ga(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new so(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class extends Rs{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rs().fromJSON(s))}return this}};function X1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=T0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=J1(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ya(r,o,t,a,c,l,0),o}function T0(i,e,t,n,s){let r;if(s===a_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cm(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cm(o/n|0,i[o],i[o+1],r);return r&&oo(r,r.next)&&(Sa(r),r=r.next),r}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||zt(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&t_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Y1(i,n,s,r):q1(i)){e.push(c.i,i.i,l.i),Sa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Z1(rr(i),e),ya(i,e,t,n,s,r,2)):o===2&&K1(i,e,t,n,s,r):ya(rr(i),e,t,n,s,r,1);break}}}function q1(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&jo(s,a,r,c,o,l,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Y1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),y=Math.max(a,c,l),g=Math.max(u,h,f),m=Jh(d,p,e,t,n),x=Jh(y,g,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=m&&_&&_.z<=x;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&jo(a,u,c,h,l,f,S.x,S.y)&&zt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&jo(a,u,c,h,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&jo(a,u,c,h,l,f,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&jo(a,u,c,h,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Z1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oo(n,s)&&E0(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return rr(t)}function K1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s_(o,a)){let c=A0(o,a);o=rr(o,o.next),c=rr(c,c.next),ya(o,e,t,n,s,r,0),ya(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function J1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=T0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(i_(l))}s.sort($1);for(let r=0;r<s.length;r++)t=j1(s[r],t);return t}function $1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function j1(i,e){let t=Q1(i,e);if(!t)return e;let n=A0(t,i);return rr(n,n.next),rr(t,t.next)}function Q1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&w0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&e_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function e_(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function t_(i,e,t,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n_(s)}function n_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Jh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function w0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&w0(i,e,t,n,s,r,o,a)}function s_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!r_(i,e)&&(Ma(i,e)&&Ma(e,i)&&o_(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||oo(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=jl(zt(i,e,t)),r=jl(zt(i,e,n)),o=jl(zt(t,n,i)),a=jl(zt(t,n,e));return!!(s!==r&&o!==a||s===0&&$l(i,t,e)||r===0&&$l(i,n,e)||o===0&&$l(t,i,n)||a===0&&$l(t,e,n))}function $l(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jl(i){return i>0?1:i<0?-1:0}function r_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function o_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function A0(i,e){let t=$h(i.i,i.x,i.y),n=$h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cm(i,e,t,n){let s=$h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jh=class{static triangulate(e,t,n=2){return X1(e,t,n)}},si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Im(e),Pm(n,e);let o=e.length;t.forEach(Im);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Pm(n,t[c]);let a=jh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Im(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends tt{constructor(e=new ai([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:l_,S,_=!1,w,b,E,v;if(m){S=m.getSpacedPoints(u),_=!0,f=!1;let q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,q),b=new I,E=new I,v=new I}f||(g=0,d=0,p=0,y=0);let T=a.extractPoints(l),C=T.shape,P=T.holes;if(!si.isClockWise(C)){C=C.reverse();for(let q=0,ue=P.length;q<ue;q++){let de=P[q];si.isClockWise(de)&&(P[q]=de.reverse())}}function F(q){let de=10000000000000001e-36,fe=q[0];for(let pe=1;pe<=q.length;pe++){let ze=pe%q.length,Ne=q[ze],Ge=Ne.x-fe.x,Je=Ne.y-fe.y,U=Ge*Ge+Je*Je,dt=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(fe.x),Math.abs(fe.y)),nt=de*dt*dt;if(U<=nt){q.splice(ze,1),pe--;continue}fe=Ne}}F(C),P.forEach(F);let D=P.length,k=C;for(let q=0;q<D;q++){let ue=P[q];C=C.concat(ue)}function J(q,ue,de){return ue||Ke("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ue,de)}let X=C.length;function G(q,ue,de){let fe,pe,ze,Ne=q.x-ue.x,Ge=q.y-ue.y,Je=de.x-q.x,U=de.y-q.y,dt=Ne*Ne+Ge*Ge,nt=Ne*U-Ge*Je;if(Math.abs(nt)>Number.EPSILON){let R=Math.sqrt(dt),M=Math.sqrt(Je*Je+U*U),W=ue.x-Ge/R,$=ue.y+Ne/R,te=de.x-U/M,ge=de.y+Je/M,xe=((te-W)*U-(ge-$)*Je)/(Ne*U-Ge*Je);fe=W+Ne*xe-q.x,pe=$+Ge*xe-q.y;let ie=fe*fe+pe*pe;if(ie<=2)return new le(fe,pe);ze=Math.sqrt(ie/2)}else{let R=!1;Ne>Number.EPSILON?Je>Number.EPSILON&&(R=!0):Ne<-Number.EPSILON?Je<-Number.EPSILON&&(R=!0):Math.sign(Ge)===Math.sign(U)&&(R=!0),R?(fe=-Ge,pe=Ne,ze=Math.sqrt(dt)):(fe=Ne,pe=Ge,ze=Math.sqrt(dt/2))}return new le(fe/ze,pe/ze)}let O=[];for(let q=0,ue=k.length,de=ue-1,fe=q+1;q<ue;q++,de++,fe++)de===ue&&(de=0),fe===ue&&(fe=0),O[q]=G(k[q],k[de],k[fe]);let Y=[],Q,me=O.concat();for(let q=0,ue=D;q<ue;q++){let de=P[q];Q=[];for(let fe=0,pe=de.length,ze=pe-1,Ne=fe+1;fe<pe;fe++,ze++,Ne++)ze===pe&&(ze=0),Ne===pe&&(Ne=0),Q[fe]=G(de[fe],de[ze],de[Ne]);Y.push(Q),me=me.concat(Q)}let ne;if(g===0)ne=si.triangulateShape(k,P);else{let q=[],ue=[];for(let de=0;de<g;de++){let fe=de/g,pe=d*Math.cos(fe*Math.PI/2),ze=p*Math.sin(fe*Math.PI/2)+y;for(let Ne=0,Ge=k.length;Ne<Ge;Ne++){let Je=J(k[Ne],O[Ne],ze);ee(Je.x,Je.y,-pe),fe===0&&q.push(Je)}for(let Ne=0,Ge=D;Ne<Ge;Ne++){let Je=P[Ne];Q=Y[Ne];let U=[];for(let dt=0,nt=Je.length;dt<nt;dt++){let R=J(Je[dt],Q[dt],ze);ee(R.x,R.y,-pe),fe===0&&U.push(R)}fe===0&&ue.push(U)}}ne=si.triangulateShape(q,ue)}let Ee=ne.length,_e=p+y;for(let q=0;q<X;q++){let ue=f?J(C[q],me[q],_e):C[q];_?(E.copy(w.normals[0]).multiplyScalar(ue.x),b.copy(w.binormals[0]).multiplyScalar(ue.y),v.copy(S[0]).add(E).add(b),ee(v.x,v.y,v.z)):ee(ue.x,ue.y,0)}for(let q=1;q<=u;q++)for(let ue=0;ue<X;ue++){let de=f?J(C[ue],me[ue],_e):C[ue];_?(E.copy(w.normals[q]).multiplyScalar(de.x),b.copy(w.binormals[q]).multiplyScalar(de.y),v.copy(S[q]).add(E).add(b),ee(v.x,v.y,v.z)):ee(de.x,de.y,h/u*q)}for(let q=g-1;q>=0;q--){let ue=q/g,de=d*Math.cos(ue*Math.PI/2),fe=p*Math.sin(ue*Math.PI/2)+y;for(let pe=0,ze=k.length;pe<ze;pe++){let Ne=J(k[pe],O[pe],fe);ee(Ne.x,Ne.y,h+de)}for(let pe=0,ze=P.length;pe<ze;pe++){let Ne=P[pe];Q=Y[pe];for(let Ge=0,Je=Ne.length;Ge<Je;Ge++){let U=J(Ne[Ge],Q[Ge],fe);_?ee(U.x,U.y+S[u-1].y,S[u-1].x+de):ee(U.x,U.y,h+de)}}}ce(),z();function ce(){let q=s.length/3;if(f){let ue=0,de=X*ue;for(let fe=0;fe<Ee;fe++){let pe=ne[fe];se(pe[2]+de,pe[1]+de,pe[0]+de)}ue=u+g*2,de=X*ue;for(let fe=0;fe<Ee;fe++){let pe=ne[fe];se(pe[0]+de,pe[1]+de,pe[2]+de)}}else{for(let ue=0;ue<Ee;ue++){let de=ne[ue];se(de[2],de[1],de[0])}for(let ue=0;ue<Ee;ue++){let de=ne[ue];se(de[0]+X*u,de[1]+X*u,de[2]+X*u)}}n.addGroup(q,s.length/3-q,0)}function z(){let q=s.length/3,ue=0;N(k,ue),ue+=k.length;for(let de=0,fe=P.length;de<fe;de++){let pe=P[de];N(pe,ue),ue+=pe.length}n.addGroup(q,s.length/3-q,1)}function N(q,ue){let de=q.length;for(;--de>=0;){let fe=de,pe=de-1;pe<0&&(pe=q.length-1);for(let ze=0,Ne=u+g*2;ze<Ne;ze++){let Ge=X*ze,Je=X*(ze+1),U=ue+fe+Ge,dt=ue+pe+Ge,nt=ue+pe+Je,R=ue+fe+Je;ae(U,dt,nt,R)}}}function ee(q,ue,de){c.push(q),c.push(ue),c.push(de)}function se(q,ue,de){ve(q),ve(ue),ve(de);let fe=s.length/3,pe=x.generateTopUV(n,s,fe-3,fe-2,fe-1);je(pe[0]),je(pe[1]),je(pe[2])}function ae(q,ue,de,fe){ve(q),ve(ue),ve(fe),ve(ue),ve(de),ve(fe);let pe=s.length/3,ze=x.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);je(ze[0]),je(ze[1]),je(ze[3]),je(ze[1]),je(ze[2]),je(ze[3])}function ve(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function je(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new i(n,e.options)}},l_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new le(r,o),new le(a,c),new le(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new le(o,1-c),new le(l,1-h),new le(f,1-p),new le(y,1-m)]:[new le(a,1-c),new le(u,1-h),new le(d,1-p),new le(g,1-m)]}};function c_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ao=class i extends ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ba=class i extends tt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,f=new le,d=new I,p=new I,y=new I,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=t;x++){let S=n+x*u*s,_=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*_,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),f.x=x/t,f.y=b/(e.length-1),a.push(f.x,f.y);let E=c[3*b+0]*_,v=c[3*b+1],T=c[3*b+0]*w;l.push(E,v,T)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let _=S+x*e.length,w=_,b=_+e.length,E=_+e.length+1,v=_+1;r.push(w,b,v),r.push(E,v,b)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ta=class i extends ma{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_n=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let x=m*f-o;for(let S=0;S<l;S++){let _=S*h-r;p.push(_,-x,0),y.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let S=x+l*m,_=x+l*(m+1),w=x+1+l*(m+1),b=x+1+l*m;d.push(S,_,b),d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var lo=class i extends tt{constructor(e=new ai([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];si.isClockWise(x)===!0&&(p[g]=x.reverse())}let y=si.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];d=d.concat(x)}for(let g=0,m=d.length;g<m;g++){let x=d[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=y.length;g<m;g++){let x=y[g],S=x[0]+h,_=x[1]+h,w=x[2]+h;n.push(S,_,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return u_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function u_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ss=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,f=new I,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let x=[],S=m/n,_=o+S*a,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w),E=0;m===0&&o===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){let T=v/t,C=s+T*r;h.x=-b*Math.cos(C),h.y=w,h.z=b*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(T+E,1-S),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let S=u[m][x+1],_=u[m][x],w=u[m+1][x],b=u[m+1][x+1];(m!==0||o>0)&&d.push(S,_,b),(m!==n-1||c<Math.PI)&&d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wa=class i extends tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new I,d=new I,p=new I;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,_=(s+1)*y+g;c.push(m,x,_),c.push(x,S,_)}this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var or=class i extends tt{constructor(e=new sr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new le,u=new I,h=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function y(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),x(),m()}function g(S){u=e.getPointAt(S/t,u);let _=o.normals[S],w=o.binormals[S];for(let b=0;b<=s;b++){let E=b/s*Math.PI*2,v=Math.sin(E),T=-Math.cos(E);c.x=T*_.x+v*w.x,c.y=T*_.y+v*w.y,c.z=T*_.z+v*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let _=1;_<=s;_++){let w=(s+1)*(S-1)+(_-1),b=(s+1)*S+(_-1),E=(s+1)*S+_,v=(s+1)*(S-1)+_;p.push(w,b,v),p.push(b,E,v)}}function x(){for(let S=0;S<=t;S++)for(let _=0;_<=s;_++)l.x=S/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lm(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Lm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var R0={clone:dr,merge:vn},f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=h_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mc=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ea=class extends ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var co=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ic(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function p_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function m_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,c=2*n-t;break;case Zh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,x=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*y+.5*p,_=d*g-d*y;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+x*o[l+w]+S*o[c+w]+_*o[h+w];return r}},Tc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},wc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],g=o[c+p],m=d*f+p*2,x=h[m],S=h[m+1],_=e*f+p*2,w=u[_],b=u[_+1],E=x_(n,t,x,w,s);r[p]=C0(E,y,S,b,g)}return r}};function C0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function g_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function x_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=C0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=g_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ic(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ic(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&e1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let y=t[h+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Js;var rs=class extends Un{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ks;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="color";var os=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};os.prototype.ValueTypeName="number";var Ac=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Gt.slerpFlat(r,0,o,l-a,o,l,c);return r}},as=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Un{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ks;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Is.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],s=l0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(v_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=p_(c);c=Dm(c,1,u),l=Dm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new os(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function __(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return Is;case"color":return Aa;case"quaternion":return as;case"bool":case"boolean":return rs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=__(i.type);if(i.times===void 0){let n=[],s=[];m_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ic(i.settings)&&(t.settings={inTangents:bs(i.settings.inTangents,Float32Array),outTangents:bs(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Um(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Um(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Um(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Rc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},I0=new Rc,Bi=class{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},uo=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let u=ts[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,g=new ReadableStream({start(m){x();function x(){h.read().then(({done:S,value:_})=>{if(S)m.close();else{y+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let b=0,E=u.length;b<E;b++){let v=u[b];v.onProgress&&v.onProgress(w)}m.enqueue(_),x()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Qh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ii.add(`file:${e}`,l);let u=ts[e];delete ts[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ts[e];if(u===void 0)throw this.manager.itemError(e),l;delete ts[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,Cc=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Vr.get(o);h===void 0&&(h=[],Vr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Jr("img");function c(){u(),t&&t(this);let h=Vr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ii.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ca=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new Cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ar=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lr=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new Ze,Fm=new I,Om=new I,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fm),Om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=new I,ec=new Gt,Ci=new I,Ia=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,ec,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ql,ec,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new I,Bm=new le,km=new le,Jt=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Bm,km),t.subVectors(km,Bm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ef=class extends ho{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tf=class extends ho{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fn=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends ho{constructor(){super(new Fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Gh=new WeakMap,Da=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Gh.has(o)===!0?(s&&s(Gh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ii.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Gh.set(c,l),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=-90,Wr=1,Ic=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var If="\\[\\]\\.:\\/",y_=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",M_="[^"+If.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",Pf),b_=/(WCOD+)?/.source.replace("WCOD",M_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),E_=new RegExp("^"+S_+b_+T_+w_+"$"),A_=["material","materials","bones","map"],sf=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=sf;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xT=new Float32Array(1);var Of=class Of{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Of.prototype.isMatrix2=!0;var rf=Of;function Lf(i,e,t,n){let s=R_(n);switch(t){case Mf:return i*e;case Hc:return i*e/s.components*s.byteLength;case Vc:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case Gc:return i*e*2/s.components*s.byteLength;case Sf:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Wc:return i*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Zc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case Jc:case jc:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:case Ha:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mu:case gu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R_(i){switch(i){case On:case xf:return{byteLength:1,components:1};case go:case _f:case yi:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case Kn:case Bc:case Jn:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function j0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I_(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],y=h[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L_=`#ifdef USE_ALPHAHASH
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
#endif`,D_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O_=`#ifdef USE_AOMAP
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
#endif`,B_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k_=`#ifdef USE_BATCHING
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
#endif`,z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W_=`#ifdef USE_IRIDESCENCE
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
#endif`,X_=`#ifdef USE_BUMPMAP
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ev=`#define PI 3.141592653589793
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
} // validated`,tv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nv=`vec3 transformedNormal = objectNormal;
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
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_v=`#ifdef USE_GRADIENTMAP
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
}`,vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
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
#endif`,Cv=`uniform sampler2D dfgLUT;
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
}`,Iv=`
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,by=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,By=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Ky=`#define MATCAP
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
}`,Jy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,tM=`#define STANDARD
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
}`,nM=`#define STANDARD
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
}`,iM=`#define TOON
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
}`,sM=`#define TOON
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
}`,rM=`uniform float size;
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,lM=`uniform vec3 color;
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
}`,cM=`uniform float rotation;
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
}`,uM=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:P_,alphahash_pars_fragment:L_,alphamap_fragment:D_,alphamap_pars_fragment:N_,alphatest_fragment:U_,alphatest_pars_fragment:F_,aomap_fragment:O_,aomap_pars_fragment:B_,batching_pars_vertex:k_,batching_vertex:z_,begin_vertex:H_,beginnormal_vertex:V_,bsdfs:G_,iridescence_fragment:W_,bumpmap_pars_fragment:X_,clipping_planes_fragment:q_,clipping_planes_pars_fragment:Y_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:K_,color_fragment:J_,color_pars_fragment:$_,color_pars_vertex:j_,color_vertex:Q_,common:ev,cube_uv_reflection_fragment:tv,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:sv,emissivemap_fragment:rv,emissivemap_pars_fragment:ov,colorspace_fragment:av,colorspace_pars_fragment:lv,envmap_fragment:cv,envmap_common_pars_fragment:uv,envmap_pars_fragment:hv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:bv,envmap_vertex:dv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:xv,gradientmap_pars_fragment:_v,lightmap_pars_fragment:vv,lights_lambert_fragment:yv,lights_lambert_pars_fragment:Mv,lights_pars_begin:Sv,lights_toon_fragment:Tv,lights_toon_pars_fragment:wv,lights_phong_fragment:Ev,lights_phong_pars_fragment:Av,lights_physical_fragment:Rv,lights_physical_pars_fragment:Cv,lights_fragment_begin:Iv,lights_fragment_maps:Pv,lights_fragment_end:Lv,lightprobes_pars_fragment:Dv,logdepthbuf_fragment:Nv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Ov,map_fragment:Bv,map_pars_fragment:kv,map_particle_fragment:zv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Gv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:qv,morphtarget_pars_vertex:Yv,morphtarget_vertex:Zv,normal_fragment_begin:Kv,normal_fragment_maps:Jv,normal_pars_fragment:$v,normal_pars_vertex:jv,normal_vertex:Qv,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:ly,dithering_fragment:cy,dithering_pars_fragment:uy,roughnessmap_fragment:hy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:vy,skinnormal_vertex:yy,specularmap_fragment:My,specularmap_pars_fragment:Sy,tonemapping_fragment:by,tonemapping_pars_fragment:Ty,transmission_fragment:wy,transmission_pars_fragment:Ey,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Iy,background_vert:Py,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Ny,cube_vert:Uy,cube_frag:Fy,depth_vert:Oy,depth_frag:By,distance_vert:ky,distance_frag:zy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:Ky,meshmatcap_frag:Jy,meshnormal_vert:$y,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:eM,meshphysical_vert:tM,meshphysical_frag:nM,meshtoon_vert:iM,meshtoon_frag:sM,points_vert:rM,points_frag:oM,shadow_vert:aM,shadow_frag:lM,sprite_vert:cM,sprite_frag:uM},we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Gi={basic:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:vn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:vn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:vn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:vn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:vn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:vn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:vn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:vn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:vn([we.common,we.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:vn([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Gi.physical={uniforms:vn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var bu={r:0,b:0,g:0},hM=new Ze,Q0=new $e;Q0.set(-1,0,0,0,1,0,0,0,1);function fM(i,e,t,n,s,r){let o=new Ie(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=e.get(S,_)}return S}function p(x){let S=!1,_=d(x);_===null?g(o,a):_&&_.isColor&&(g(_,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,S){let _=d(S);_&&(_.isCubeTexture||_.mapping===Fa)?(l===void 0&&(l=new Xe(new oi(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:dr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Q0),l.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xe(new _n(2,2),new St({name:"BackgroundMaterial",uniforms:dr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,S){x.getRGB(bu,Cf(i)),t.buffers.color.setClear(bu.r,bu.g,bu.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:y,dispose:m}}function dM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,L,F,D,k){let J=!1,X=h(P,D,F,L);r!==X&&(r=X,l(r.object)),J=d(P,D,F,k),J&&p(P,D,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(P,L,F,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,L,F,D){let k=D.wireframe===!0,J=n[L.id];J===void 0&&(J={},n[L.id]=J);let X=P.isInstancedMesh===!0?P.id:0,G=J[X];G===void 0&&(G={},J[X]=G);let O=G[F.id];O===void 0&&(O={},G[F.id]=O);let Y=O[k];return Y===void 0&&(Y=f(c()),O[k]=Y),Y}function f(P){let L=[],F=[],D=[];for(let k=0;k<t;k++)L[k]=0,F[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,L,F,D){let k=r.attributes,J=L.attributes,X=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let Q=k[O],me=J[O];if(me===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(P,L,F,D){let k={},J=L.attributes,X=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let Q=J[O];Q===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),k[O]=me,X++}r.attributes=k,r.attributesNum=X,r.index=D}function y(){let P=r.newAttributes;for(let L=0,F=P.length;L<F;L++)P[L]=0}function g(P){m(P,0)}function m(P,L){let F=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;F[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),k[P]!==L&&(i.vertexAttribDivisor(P,L),k[P]=L)}function x(){let P=r.newAttributes,L=r.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==P[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function S(P,L,F,D,k,J,X){X===!0?i.vertexAttribIPointer(P,L,F,k,J):i.vertexAttribPointer(P,L,F,D,k,J)}function _(P,L,F,D){y();let k=D.attributes,J=F.getAttributes(),X=L.defaultAttributeValues;for(let G in J){let O=J[G];if(O.location>=0){let Y=k[G];if(Y===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let Q=Y.normalized,me=Y.itemSize,ne=e.get(Y);if(ne===void 0)continue;let Ee=ne.buffer,_e=ne.type,ce=ne.bytesPerElement,z=_e===i.INT||_e===i.UNSIGNED_INT||Y.gpuType===Bc;if(Y.isInterleavedBufferAttribute){let N=Y.data,ee=N.stride,se=Y.offset;if(N.isInstancedInterleavedBuffer){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,N.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ae=0;ae<O.locationSize;ae++)S(O.location+ae,me/O.locationSize,_e,Q,ee*ce,(se+me/O.locationSize*ae)*ce,z)}else{if(Y.isInstancedBufferAttribute){for(let N=0;N<O.locationSize;N++)m(O.location+N,Y.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let N=0;N<O.locationSize;N++)g(O.location+N);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let N=0;N<O.locationSize;N++)S(O.location+N,me/O.locationSize,_e,Q,me*ce,me/O.locationSize*N*ce,z)}}else if(X!==void 0){let Q=X[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}x()}function w(){T();for(let P in n){let L=n[P];for(let F in L){let D=L[F];for(let k in D){let J=D[k];for(let X in J)u(J[X].object),delete J[X];delete D[k]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let F in L){let D=L[F];for(let k in D){let J=D[k];for(let X in J)u(J[X].object),delete J[X];delete D[k]}}delete n[P.id]}function E(P){for(let L in n){let F=n[L];for(let D in F){let k=F[D];if(k[P.id]===void 0)continue;let J=k[P.id];for(let X in J)u(J[X].object),delete J[X];delete k[P.id]}}}function v(P){for(let L in n){let F=n[L],D=P.isInstancedMesh===!0?P.id:0,k=F[D];if(k!==void 0){for(let J in k){let X=k[J];for(let G in X)u(X[G].object),delete X[G];delete k[J]}delete F[D],Object.keys(F).length===0&&delete n[L]}}}function T(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function pM(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==$n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let v=E===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==On&&E!==Jn&&!v&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function gM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let x=r?0:n,S=x*4,_=m.clippingState||null;c.value=_,_=u(p,f,S,d);for(let w=0;w!==S;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=d;S!==y;++S,_+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var yo=4,xM=6,_M=20,vM=256,Xa=new Fn,P0=new Ie,Bf=null,kf=0,zf=0,Hf=!1,yM=new I,pr=new I,wu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=yM}=r;Bf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bf,kf,zf),this._renderer.xr.enabled=Hf,e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:yi,format:$n,colorSpace:En,depthBuffer:!1},s=L0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L0(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=MM(r)),this._blurMaterial=bM(r,e,t),this._ggxMaterial=SM(r,e,t)}return s}_compileMaterial(e){let t=new Xe(new tt,e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,s,r){let c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(P0),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xe(new oi,new Nt({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,m=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,m=!0):(g.color.copy(P0),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let w=this._cubeSize;vo(s,_*w,S>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(y,c),h.render(e,c)}h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ds||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;vo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=l*1.25,d=h*f,{_lodMax:p}=this,y=this._sizeLods[n],g=3*y*(n>p-yo?n-p+yo:0),m=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,vo(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(a,Xa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,vo(e,g,m,3*y,2*y),s.setRenderTarget(e),s.render(a,Xa)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-yo?s-this._lodMax+yo:0),f=4*(this._cubeSize-u);vo(t,h,f,3*u,2*u),o.setRenderTarget(t),o.render(c,Xa)}};function MM(i){let e=[],t=[],n=i,s=i-yo+1+xM;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),c=-a,l=1+a,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,f=6,d=3,p=new Float32Array(d*f*h),y=new Float32Array(d*f*h);for(let m=0;m<h;m++){let x=m%3*2/3-1,S=m>2?0:-1,_=[x,S,0,x+2/3,S,0,x+2/3,S+1,0,x,S,0,x+2/3,S+1,0,x,S+1,0];p.set(_,d*f*m);for(let w=0;w<f;w++){let b=u[w*2]*2-1,E=u[w*2+1]*2-1;m===0?pr.set(1,E,b):m===1?pr.set(-b,1,-E):m===2?pr.set(-b,E,1):m===3?pr.set(-1,E,-b):m===4?pr.set(-b,-1,E):pr.set(b,E,-1),pr.toArray(y,(m*f+w)*d)}}let g=new tt;g.setAttribute("position",new ut(p,d)),g.setAttribute("outputDirection",new ut(y,d)),t.push(new Xe(g,null)),n>yo&&n--}return{lodMeshes:t,sizeLods:e}}function L0(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function SM(i,e,t){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function bM(i,e,t){return new St({name:"SphericalGaussianBlur",defines:{SAMPLES:_M,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function D0(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function N0(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Ru(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Eu=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Pt),new Ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function TM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Uc||d===Fc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Eu(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,p=d===Uc||d===Fc,y=d===Ds||d===hr;if(p||y){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new wu(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new wu(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Uc?f.mapping=Ds:d===Fc&&(f.mapping=hr),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function wM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function EM(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,p=h.attributes.position,y=0;if(p===void 0)return;if(d!==null){let x=d.array;y=d.version;for(let S=0,_=x.length;S<_;S+=3){let w=x[S+0],b=x[S+1],E=x[S+2];f.push(w,b,b,E,E,w)}}else{let x=p.array;y=p.version;for(let S=0,_=x.length/3-1;S<_;S+=3){let w=S+0,b=S+1,E=S+2;f.push(w,b,b,E,E,w)}}let g=new(p.count>=65535?la:aa)(f,1);g.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function AM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function RM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function CM(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*h),E=new ra(b,_,w,h);E.type=Jn,E.needsUpdate=!0;let v=S*4;for(let C=0;C<h;C++){let P=g[C],L=m[C],F=x[C],D=_*w*4*C;for(let k=0;k<P.count;k++){let J=k*v;d===!0&&(s.fromBufferAttribute(P,k),b[D+J+0]=s.x,b[D+J+1]=s.y,b[D+J+2]=s.z,b[D+J+3]=0),p===!0&&(s.fromBufferAttribute(L,k),b[D+J+4]=s.x,b[D+J+5]=s.y,b[D+J+6]=s.z,b[D+J+7]=0),y===!0&&(s.fromBufferAttribute(F,k),b[D+J+8]=s.x,b[D+J+9]=s.y,b[D+J+10]=s.z,b[D+J+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new le(_,w)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function IM(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var PM={[cf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[ff]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[mf]:"NEUTRAL_TONE_MAPPING",[df]:"CUSTOM_TONE_MAPPING"};function LM(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new tt;l.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new qe([0,2,0,0,2,0],2));let u=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Xe(l,u),f=new Fn(-1,1,1,-1,0,1),d=null,p=null,y=!1,g,m=null,x=[],S=!1;this.setSize=function(_,w){o.setSize(_,w),a!==null&&a.setSize(_,w),c!==null&&c.setSize(_,w);for(let b=0;b<x.length;b++){let E=x[b];E.setSize&&E.setSize(_,w)}},this.setEffects=function(_){x=_,S=x.length>0&&x[0].isRenderPass===!0;let w=o.width,b=o.height;x.length>0&&a===null&&(a=new xn(w,b,{type:yi,depthBuffer:!1,stencilBuffer:!1}),c=new xn(w,b,{type:yi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){let v=x[E];v.setSize&&v.setSize(w,b)}},this.begin=function(_,w){if(y||_.toneMapping===vi&&x.length===0)return!1;if(m=w,w!==null){let b=w.width,E=w.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return S===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(_,w){_.toneMapping=g,y=!0;let b=o,E=a;for(let v=0;v<x.length;v++){let T=x[v];T.enabled!==!1&&(T.render(_,E,b,w),T.needsSwap!==!1&&(b=E,E=E===a?c:a))}if(d!==_.outputColorSpace||p!==_.toneMapping){d=_.outputColorSpace,p=_.toneMapping,u.defines={},ot.getTransfer(d)===vt&&(u.defines.SRGB_TRANSFER="");let v=PM[p];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(m),_.render(h,f),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var eg=new Lt,Wf=new Ni(1,1),tg=new ra,ng=new fc,ig=new da,U0=[],F0=[],O0=new Float32Array(16),B0=new Float32Array(9),k0=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=U0[s];if(r===void 0&&(r=new Float32Array(s),U0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cu(i,e){let t=F0[e];t===void 0&&(t=new Int32Array(e),F0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function OM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;k0.set(n),i.uniformMatrix2fv(this.addr,!1,k0),tn(t,n)}}function BM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),tn(t,n)}}function kM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),tn(t,n)}}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function WM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function YM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function ZM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wf.compareFunction=t.isReversedDepthBuffer()?Su:Mu,r=Wf):r=eg,t.setTexture2D(e||r,s)}function KM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ng,s)}function JM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ig,s)}function $M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tg,s)}function jM(i){switch(i){case 5126:return DM;case 35664:return NM;case 35665:return UM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return kM;case 5124:case 35670:return zM;case 35667:case 35671:return HM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return $M}}function QM(i,e){i.uniform1fv(this.addr,e)}function eS(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function tS(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function nS(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function iS(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sS(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rS(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oS(i,e){i.uniform1iv(this.addr,e)}function aS(i,e){i.uniform2iv(this.addr,e)}function lS(i,e){i.uniform3iv(this.addr,e)}function cS(i,e){i.uniform4iv(this.addr,e)}function uS(i,e){i.uniform1uiv(this.addr,e)}function hS(i,e){i.uniform2uiv(this.addr,e)}function fS(i,e){i.uniform3uiv(this.addr,e)}function dS(i,e){i.uniform4uiv(this.addr,e)}function pS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wf:o=eg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function mS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ng,r[o])}function gS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ig,r[o])}function xS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tg,r[o])}function _S(i){switch(i){case 5126:return QM;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return uS;case 36294:return hS;case 36295:return fS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return xS}}var Xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jM(t.type)}},qf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_S(t.type)}},Yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function z0(i,e){i.seq.push(e),i.map[e.id]=e}function vS(i,e,t){let n=i.name,s=n.length;for(Vf.lastIndex=0;;){let r=Vf.exec(n),o=Vf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){z0(t,l===void 0?new Xf(a,i,e):new qf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yf(a),z0(t,h)),t=h}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);vS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function H0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yS=37297,MS=0;function SS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var V0=new $e;function bS(i){ot._getMatrix(V0,ot.workingColorSpace,i);let e=`mat3( ${V0.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function G0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+SS(i.getShaderSource(e),a)}else return r}function TS(i,e){let t=bS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var wS={[cf]:"Linear",[uf]:"Reinhard",[hf]:"Cineon",[ff]:"ACESFilmic",[pf]:"AgX",[mf]:"Neutral",[df]:"Custom"};function ES(i,e){let t=wS[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tu=new I;function AS(){ot.getLuminanceCoefficients(Tu);let i=Tu.x.toFixed(4),e=Tu.y.toFixed(4),t=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function CS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function W0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function X0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(i){return i.replace(PS,DS)}var LS=new Map;function DS(i,e){let t=rt[e];if(t===void 0){let n=LS.get(e);if(n!==void 0)t=rt[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Zf(t)}var NS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(i){return i.replace(NS,US)}function US(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var FS={[cr]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function OS(i){return FS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BS={[Ds]:"ENVMAP_TYPE_CUBE",[hr]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE_UV"};function kS(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":BS[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var zS={[hr]:"ENVMAP_MODE_REFRACTION"};function HS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VS={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[o0]:"ENVMAP_BLENDING_ADD"};function GS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VS[i.combine]||"ENVMAP_BLENDING_NONE"}function WS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function XS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=OS(t),l=kS(t),u=HS(t),h=GS(t),f=WS(t),d=RS(t),p=CS(r),y=s.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ya).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(g=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?rt.tonemapping_pars_fragment:"",t.toneMapping!==vi?ES("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,TS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Zf(o),o=W0(o,t),o=X0(o,t),a=Zf(a),a=W0(a,t),a=X0(a,t),o=q0(o),a=q0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+g+o,_=x+m+a,w=H0(s,s.VERTEX_SHADER,S),b=H0(s,s.FRAGMENT_SHADER,_);s.attachShader(y,w),s.attachShader(y,b),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(y)||"",F=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(b)||"",k=L.trim(),J=F.trim(),X=D.trim(),G=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,b);else{let Y=G0(s,w,"vertex"),Q=G0(s,b,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+Y+`
`+Q)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(J===""||X==="")&&(O=!1);O&&(P.diagnostics={runnable:G,programLog:k,vertexShader:{log:J,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(w),s.deleteShader(b),v=new Mo(s,y),T=IS(s,y)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(y,yS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=b,this}var qS=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jf(e),t.set(e,n)),n}},Jf=class{constructor(e){this.id=qS++,this.code=e,this.usedTimes=0}};function YS(i){return i===Us||i===Ha||i===Va}function ZS(i,e,t,n,s,r){let o=new oa,a=new Kf,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,T,C,P,L,F){let D=P.fog,k=L.geometry,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||J,X),O=G&&G.mapping===Fa?G.image.height:null,Y=d[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=Q!==void 0?Q.length:0,ne=0;k.morphAttributes.position!==void 0&&(ne=1),k.morphAttributes.normal!==void 0&&(ne=2),k.morphAttributes.color!==void 0&&(ne=3);let Ee,_e,ce,z;if(Y){let Ct=Gi[Y];Ee=Ct.vertexShader,_e=Ct.fragmentShader}else{Ee=v.vertexShader,_e=v.fragmentShader;let Ct=a.getVertexShaderStage(v),xt=a.getFragmentShaderStage(v);a.update(v,Ct,xt),ce=Ct.id,z=xt.id}let N=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),se=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,ve=!!v.map,je=!!v.matcap,q=!!G,ue=!!v.aoMap,de=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,ze=!!v.displacementMap,Ne=!!v.emissiveMap,Ge=!!v.metalnessMap,Je=!!v.roughnessMap,U=v.anisotropy>0,dt=v.clearcoat>0,nt=v.dispersion>0,R=v.retroreflectivity>0,M=v.iridescence>0,W=v.sheen>0,$=v.transmission>0,te=U&&!!v.anisotropyMap,ge=dt&&!!v.clearcoatMap,xe=dt&&!!v.clearcoatNormalMap,ie=dt&&!!v.clearcoatRoughnessMap,oe=M&&!!v.iridescenceMap,ye=M&&!!v.iridescenceThicknessMap,He=W&&!!v.sheenColorMap,Te=W&&!!v.sheenRoughnessMap,Me=!!v.specularMap,Ve=!!v.specularColorMap,Ye=!!v.specularIntensityMap,et=$&&!!v.transmissionMap,H=$&&!!v.thicknessMap,Se=!!v.gradientMap,re=!!v.alphaMap,be=v.alphaTest>0,Pe=!!v.alphaHash,he=!!v.extensions,We=vi;v.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(We=i.toneMapping);let Oe={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Ee,fragmentShader:_e,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:se,instancingColor:se&&L.instanceColor!==null,instancingMorph:se&&L.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:je,envMap:q,envMapMode:q&&G.mapping,envMapCubeUVHeight:O,aoMap:ue,lightMap:de,bumpMap:fe,normalMap:pe,displacementMap:ze,emissiveMap:Ne,normalMapObjectSpace:pe&&v.normalMapType===u0,normalMapTangentSpace:pe&&v.normalMapType===Wa,packedNormalMap:pe&&v.normalMapType===Wa&&YS(v.normalMap.format),metalnessMap:Ge,roughnessMap:Je,anisotropy:U,anisotropyMap:te,clearcoat:dt,clearcoatMap:ge,clearcoatNormalMap:xe,clearcoatRoughnessMap:ie,dispersion:nt,retroreflection:R,iridescence:M,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:W,sheenColorMap:He,sheenRoughnessMap:Te,specularMap:Me,specularColorMap:Ve,specularIntensityMap:Ye,transmission:$,transmissionMap:et,thicknessMap:H,gradientMap:Se,opaque:v.transparent===!1&&v.blending===Ps&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:be,alphaHash:Pe,combine:v.combine,mapUv:ve&&p(v.map.channel),aoMapUv:ue&&p(v.aoMap.channel),lightMapUv:de&&p(v.lightMap.channel),bumpMapUv:fe&&p(v.bumpMap.channel),normalMapUv:pe&&p(v.normalMap.channel),displacementMapUv:ze&&p(v.displacementMap.channel),emissiveMapUv:Ne&&p(v.emissiveMap.channel),metalnessMapUv:Ge&&p(v.metalnessMap.channel),roughnessMapUv:Je&&p(v.roughnessMap.channel),anisotropyMapUv:te&&p(v.anisotropyMap.channel),clearcoatMapUv:ge&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:He&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(v.sheenRoughnessMap.channel),specularMapUv:Me&&p(v.specularMap.channel),specularColorMapUv:Ve&&p(v.specularColorMap.channel),specularIntensityMapUv:Ye&&p(v.specularIntensityMap.channel),transmissionMapUv:et&&p(v.transmissionMap.channel),thicknessMapUv:H&&p(v.thicknessMap.channel),alphaMapUv:re&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||U),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(ve||re),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ne,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Bt,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&v.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(T,v),x(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let T=d[v.type],C;if(T){let P=Gi[T];C=R0.clone(P.uniforms)}else C=v.uniforms;return C}function _(v,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new XS(i,T,v,s),l.push(C),u.set(T,C)),C}function w(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function E(){a.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:S,acquireProgram:_,releaseProgram:w,releaseShaderCache:b,programs:l,dispose:E}}function KS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function K0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,g,m){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=g,x.group=m),e++,x}function c(f,d,p,y,g,m,x){x.reversedDepth===!0&&(g=-g);let S=a(f,d,p,y,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(f,d,p,y,g,m){let x=a(f,d,p,y,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||JS),n.length>1&&n.sort(d||Z0),s.length>1&&s.sort(d||Z0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function $S(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new K0,i.set(n,[o])):s>=r.length?(o=new K0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ie};break;case"SpotLight":t={position:new I,direction:new I,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function QS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eb=0;function tb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nb(i){let e=new jS,t=QS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ze,o=new Ze;function a(l){let u=0,h=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,x=0,S=0,_=0,w=0,b=0,E=0,v=0,T=0,C=0;l.sort(tb);for(let L=0,F=l.length;L<F;L++){let D=l[L],k=D.color,J=D.intensity,X=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Us?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*J,h+=k.g*J,f+=k.b*J;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],J);C++}else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,Q=t.get(D);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=G;let me=Y.getViewportCount();for(let ne=0;ne<me;ne++)n.sunShadowMatrix[y+ne]=Y.getMatrix(ne),n.sunShadowCascade[y+ne]=Y._cascadeData[ne];y+=me,p++}n.sun[d]=O,d++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,Q=t.get(D);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=O,g++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(k).multiplyScalar(J),O.distance=X,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[x]=O;let Y=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,Y.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=Y.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=G,E++}x++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(k).multiplyScalar(J),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=O,S++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let Y=D.shadow,Q=t.get(D);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=O,m++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(J),O.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=O,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==E||P.numSpotMaps!==v||P.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.sunLength=d,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=E,P.numSpotMaps=v,P.numLightProbes=C,n.version=eb++)}function c(l,u){let h=0,f=0,d=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let _=l[x];if(_.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function J0(i){let e=new nb(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){t.push(f)}function a(f){n.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function ib(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new J0(i),e.set(s,[a])):r>=o.length?(a=new J0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`,ob=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ab=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],$0=new Ze,qa=new I,Gf=new I;function lb(i,e,t){let n=new As,s=new le,r=new le,o=new mt,a=new co,c=new Sc,l={},u=t.maxTextureSize,h={[zi]:cn,[cn]:zi,[Bt]:Bt},f=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let m=this.type;this.render=function(b,E,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Vm&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let T=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&E.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let J=b[D],X=J.shadow;if(X===void 0){ke("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let G=X.getFrameExtents();s.multiply(G),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,X.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=O,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===fo){if(J.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xn(s.x,s.y,{format:Us,type:yi,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Ni(s.x,s.y,Jn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Pi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Vt,X.map.depthTexture.magFilter=Vt}else J.isPointLight?(X.map=new Eu(s.x),X.map.depthTexture=new mc(s.x,Kn)):(X.map=new xn(s.x,s.y),X.map.depthTexture=new Ni(s.x,s.y,Kn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Pi,this.type===cr?(X.map.depthTexture.compareFunction=O?Su:Mu,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Vt,X.map.depthTexture.magFilter=Vt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Y=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,v);for(let Q=0;Q<Y;Q++){let me=X.getCamera(Q);if(J.isPointLight){let ne=X.camera,Ee=X.matrix,_e=J.distance||ne.far;_e!==ne.far&&(ne.far=_e,ne.updateProjectionMatrix()),qa.setFromMatrixPosition(J.matrixWorld),ne.position.copy(qa),Gf.copy(ne.position),Gf.add(ob[Q]),ne.up.copy(ab[Q]),ne.lookAt(Gf),ne.updateMatrixWorld(),Ee.makeTranslation(-qa.x,-qa.y,-qa.z),$0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix($0,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(X.map),i.clear());let ne=X.getViewport(Q);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),L.viewport(o)}n=X.getFrustum(Q),_(E,v,me,J,this.type)}X.isPointLightShadow!==!0&&this.type===fo&&x(X,v),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,C,P)};function x(b,E){let v=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new xn(s.x,s.y,{format:Us,type:yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,v,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,v,d,y,null)}function S(b,E,v,T){let C=null,P=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=v.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=C.uuid,F=E.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let k=D[F];k===void 0&&(k=C.clone(),D[F]=k,E.addEventListener("dispose",w)),C=k}if(C.visible=E.visible,C.wireframe=E.wireframe,T===fo?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:h[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=v}return C}function _(b,E,v,T,C){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===fo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let F=e.update(b),D=b.material;if(Array.isArray(D)){let k=F.groups;for(let J=0,X=k.length;J<X;J++){let G=k[J],O=D[G.materialIndex];if(O&&O.visible){let Y=S(b,O,T,C);b.onBeforeShadow(i,b,E,v,F,Y,G),i.renderBufferDirect(v,null,F,Y,b,G),b.onAfterShadow(i,b,E,v,F,Y,G)}}}else if(D.visible){let k=S(b,D,T,C);b.onBeforeShadow(i,b,E,v,F,k,null),i.renderBufferDirect(v,null,F,k,b,null),b.onAfterShadow(i,b,E,v,F,k,null)}}let L=b.children;for(let F=0,D=L.length;F<D;F++)_(L[F],E,v,T,C)}function w(b){b.target.removeEventListener("dispose",w);for(let v in l){let T=l[v],C=b.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function cb(i,e){function t(){let H=!1,Se=new mt,re=null,be=new mt(0,0,0,0);return{setMask:function(Pe){re!==Pe&&!H&&(i.colorMask(Pe,Pe,Pe,Pe),re=Pe)},setLocked:function(Pe){H=Pe},setClear:function(Pe,he,We,Oe,Ct){Ct===!0&&(Pe*=Oe,he*=Oe,We*=Oe),Se.set(Pe,he,We,Oe),be.equals(Se)===!1&&(i.clearColor(Pe,he,We,Oe),be.copy(Se))},reset:function(){H=!1,re=null,be.set(-1,0,0,0)}}}function n(){let H=!1,Se=!1,re=null,be=null,Pe=null;return{setReversed:function(he){if(Se!==he){let We=e.get("EXT_clip_control");he?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Se=he;let Oe=Pe;Pe=null,this.setClear(Oe)}},getReversed:function(){return Se},setTest:function(he){he?N(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(he){re!==he&&!H&&(i.depthMask(he),re=he)},setFunc:function(he){if(Se&&(he=M0[he]),be!==he){switch(he){case sc:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=he}},setLocked:function(he){H=he},setClear:function(he){Pe!==he&&(Pe=he,Se&&(he=1-he),i.clearDepth(he))},reset:function(){H=!1,re=null,be=null,Pe=null,Se=!1}}}function s(){let H=!1,Se=null,re=null,be=null,Pe=null,he=null,We=null,Oe=null,Ct=null;return{setTest:function(xt){H||(xt?N(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(xt){Se!==xt&&!H&&(i.stencilMask(xt),Se=xt)},setFunc:function(xt,ui,Ai){(re!==xt||be!==ui||Pe!==Ai)&&(i.stencilFunc(xt,ui,Ai),re=xt,be=ui,Pe=Ai)},setOp:function(xt,ui,Ai){(he!==xt||We!==ui||Oe!==Ai)&&(i.stencilOp(xt,ui,Ai),he=xt,We=ui,Oe=Ai)},setLocked:function(xt){H=xt},setClear:function(xt){Ct!==xt&&(i.clearStencil(xt),Ct=xt)},reset:function(){H=!1,Se=null,re=null,be=null,Pe=null,he=null,We=null,Oe=null,Ct=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,x=null,S=null,_=null,w=null,b=null,E=null,v=new Ie(0,0,0),T=0,C=!1,P=null,L=null,F=null,D=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),X=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),X=G>=2);let Y=null,Q={},me=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),Ee=new mt().fromArray(me),_e=new mt().fromArray(ne);function ce(H,Se,re,be){let Pe=new Uint8Array(4),he=i.createTexture();i.bindTexture(H,he),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<re;We++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return he}let z={};z[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(Yr),fe(!1),pe(of),N(i.CULL_FACE),ue(Hi);function N(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ee(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function se(H,Se){return f[H]!==Se?(i.bindFramebuffer(H,Se),f[H]=Se,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Se),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ae(H,Se){let re=p,be=!1;if(H){re=d.get(Se),re===void 0&&(re=[],d.set(Se,re));let Pe=H.textures;if(re.length!==Pe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let he=0,We=Pe.length;he<We;he++)re[he]=i.COLOR_ATTACHMENT0+he;re.length=Pe.length,be=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,be=!0);be&&i.drawBuffers(re)}function ve(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let je={[ur]:i.FUNC_ADD,[Gm]:i.FUNC_SUBTRACT,[Wm]:i.FUNC_REVERSE_SUBTRACT};je[Xm]=i.MIN,je[qm]=i.MAX;let q={[Ym]:i.ZERO,[Ua]:i.ONE,[Zm]:i.SRC_COLOR,[lf]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[jm]:i.DST_COLOR,[Jm]:i.DST_ALPHA,[Km]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[Qm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[t0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(H,Se,re,be,Pe,he,We,Oe,Ct,xt){if(H===Hi){g===!0&&(ee(i.BLEND),g=!1);return}if(g===!1&&(N(i.BLEND),g=!0),H!==Dc){if(H!==m||xt!==C){if((x!==ur||w!==ur)&&(i.blendEquation(i.FUNC_ADD),x=ur,w=ur),xt)switch(H){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Na:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",H);break}else switch(H){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case af:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Na:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",H);break}S=null,_=null,b=null,E=null,v.set(0,0,0),T=0,m=H,C=xt}return}Pe=Pe||Se,he=he||re,We=We||be,(Se!==x||Pe!==w)&&(i.blendEquationSeparate(je[Se],je[Pe]),x=Se,w=Pe),(re!==S||be!==_||he!==b||We!==E)&&(i.blendFuncSeparate(q[re],q[be],q[he],q[We]),S=re,_=be,b=he,E=We),(Oe.equals(v)===!1||Ct!==T)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Ct),v.copy(Oe),T=Ct),m=H,C=!1}function de(H,Se){H.side===Bt?ee(i.CULL_FACE):N(i.CULL_FACE);let re=H.side===cn;Se&&(re=!re),fe(re),H.blending===Ps&&H.transparent===!1?ue(Hi):ue(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let be=H.stencilWrite;a.setTest(be),be&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(H){P!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),P=H)}function pe(H){H!==zm?(N(i.CULL_FACE),H!==L&&(H===of?i.cullFace(i.BACK):H===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),L=H}function ze(H){H!==F&&(X&&i.lineWidth(H),F=H)}function Ne(H,Se,re){H?(N(i.POLYGON_OFFSET_FILL),(D!==Se||k!==re)&&(D=Se,k=re,o.getReversed()&&(Se=-Se),i.polygonOffset(Se,re))):ee(i.POLYGON_OFFSET_FILL)}function Ge(H){H?N(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Je(H){H===void 0&&(H=i.TEXTURE0+J-1),Y!==H&&(i.activeTexture(H),Y=H)}function U(H,Se,re){re===void 0&&(Y===null?re=i.TEXTURE0+J-1:re=Y);let be=Q[re];be===void 0&&(be={type:void 0,texture:void 0},Q[re]=be),(be.type!==H||be.texture!==Se)&&(Y!==re&&(i.activeTexture(re),Y=re),i.bindTexture(H,Se||z[H]),be.type=H,be.texture=Se)}function dt(){let H=Q[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function M(){try{i.texSubImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function W(){try{i.texSubImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function ge(){try{i.texStorage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function xe(){try{i.texStorage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function ie(){try{i.texImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function oe(){try{i.texImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function ye(H){return h[H]!==void 0?h[H]:i.getParameter(H)}function He(H,Se){h[H]!==Se&&(i.pixelStorei(H,Se),h[H]=Se)}function Te(H){Ee.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ee.copy(H))}function Me(H){_e.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),_e.copy(H))}function Ve(H,Se){let re=l.get(Se);re===void 0&&(re=new WeakMap,l.set(Se,re));let be=re.get(H);be===void 0&&(be=i.getUniformBlockIndex(Se,H.name),re.set(H,be))}function Ye(H,Se){let be=l.get(Se).get(H);c.get(Se)!==be&&(i.uniformBlockBinding(Se,be,H.__bindingPointIndex),c.set(Se,be))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,Q={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,x=null,S=null,_=null,w=null,b=null,E=null,v=new Ie(0,0,0),T=0,C=!1,P=null,L=null,F=null,D=null,k=null,Ee.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:ee,bindFramebuffer:se,drawBuffers:ae,useProgram:ve,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:ze,setPolygonOffset:Ne,setScissorTest:Ge,activeTexture:Je,bindTexture:U,unbindTexture:dt,compressedTexImage2D:nt,compressedTexImage3D:R,texImage2D:ie,texImage3D:oe,pixelStorei:He,getParameter:ye,updateUBOMapping:Ve,uniformBlockBinding:Ye,texStorage2D:ge,texStorage3D:xe,texSubImage2D:M,texSubImage3D:W,compressedTexSubImage2D:$,compressedTexSubImage3D:te,scissor:Te,viewport:Me,reset:et}}function ub(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h=new Set,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function y(R,M){return p?new OffscreenCanvas(R,M):Jr("canvas")}function g(R,M,W){let $=1,te=nt(R);if((te.width>W||te.height>W)&&($=W/Math.max(te.width,te.height)),$<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ge=Math.floor($*te.width),xe=Math.floor($*te.height);f===void 0&&(f=y(ge,xe));let ie=M?y(ge,xe):f;return ie.width=ge,ie.height=xe,ie.getContext("2d").drawImage(R,0,0,ge,xe),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+xe+")."),ie}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,M,W,$,te,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;$&&(xe=e.get("EXT_texture_norm16"),xe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===i.RED&&(W===i.FLOAT&&(ie=i.R32F),W===i.HALF_FLOAT&&(ie=i.R16F),W===i.UNSIGNED_BYTE&&(ie=i.R8),W===i.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),W===i.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.R8UI),W===i.UNSIGNED_SHORT&&(ie=i.R16UI),W===i.UNSIGNED_INT&&(ie=i.R32UI),W===i.BYTE&&(ie=i.R8I),W===i.SHORT&&(ie=i.R16I),W===i.INT&&(ie=i.R32I)),M===i.RG&&(W===i.FLOAT&&(ie=i.RG32F),W===i.HALF_FLOAT&&(ie=i.RG16F),W===i.UNSIGNED_BYTE&&(ie=i.RG8),W===i.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),W===i.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RG8UI),W===i.UNSIGNED_SHORT&&(ie=i.RG16UI),W===i.UNSIGNED_INT&&(ie=i.RG32UI),W===i.BYTE&&(ie=i.RG8I),W===i.SHORT&&(ie=i.RG16I),W===i.INT&&(ie=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),W===i.UNSIGNED_INT&&(ie=i.RGB32UI),W===i.BYTE&&(ie=i.RGB8I),W===i.SHORT&&(ie=i.RGB16I),W===i.INT&&(ie=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),W===i.UNSIGNED_INT&&(ie=i.RGBA32UI),W===i.BYTE&&(ie=i.RGBA8I),W===i.SHORT&&(ie=i.RGBA16I),W===i.INT&&(ie=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),W===i.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),M===i.RGBA){let oe=ge?ia:ot.getTransfer(te);W===i.FLOAT&&(ie=i.RGBA32F),W===i.HALF_FLOAT&&(ie=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ie=oe===vt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),W===i.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function w(R,M){let W;return R?M===null||M===Kn||M===xo?W=i.DEPTH24_STENCIL8:M===Jn?W=i.DEPTH32F_STENCIL8:M===go&&(W=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Kn||M===xo?W=i.DEPTH_COMPONENT24:M===Jn?W=i.DEPTH_COMPONENT32F:M===go&&(W=i.DEPTH_COMPONENT16),W}function b(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==Pt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){let M=R.target;M.removeEventListener("dispose",E),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&h.delete(M)}function v(R){let M=R.target;M.removeEventListener("dispose",v),P(M)}function T(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,$=d.get(W);if($){let te=$[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&C(R),Object.keys($).length===0&&d.delete(W)}n.remove(R)}function C(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let W=R.source,$=d.get(W);delete $[M.__cacheKey],o.memory.textures--}function P(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let te=0;te<M.__webglFramebuffer[$].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[$][te]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=R.textures;for(let $=0,te=W.length;$<te;$++){let ge=n.get(W[$]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(R)}let L=0;function F(){L=0}function D(){return L}function k(R){L=R}function J(){let R=L;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function X(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){let W=n.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let $=R.image;if($===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(W,R,M);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function O(R,M){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ee(W,R,M);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Y(R,M){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ee(W,R,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Q(R,M){let W=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&W.__version!==R.version){se(W,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let me={[Ts]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ne={[Vt]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ee={[f0]:i.NEVER,[x0]:i.ALWAYS,[d0]:i.LESS,[Mu]:i.LEQUAL,[p0]:i.EQUAL,[Su]:i.GEQUAL,[m0]:i.GREATER,[g0]:i.NOTEQUAL};function _e(R,M){if(M.type===Jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Pt||M.magFilter===mo||M.magFilter===fr||M.magFilter===Zn||M.minFilter===Pt||M.minFilter===mo||M.minFilter===fr||M.minFilter===Zn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,me[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,me[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,me[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ne[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==fr&&M.minFilter!==Zn||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,te=d.get($);te===void 0&&(te={},d.set($,te));let ge=X(M);if(ge!==R.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[ge].usedTimes++;let xe=te[R.__cacheKey];xe!==void 0&&(te[R.__cacheKey].usedTimes--,xe.usedTimes===0&&C(M)),R.__cacheKey=ge,R.__webglTexture=te[ge].texture}return W}function z(R,M,W){return Math.floor(Math.floor(R/W)/M)}function N(R,M,W,$){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,$,M.data);else{ge.sort((He,Te)=>He.start-Te.start);let xe=0;for(let He=1;He<ge.length;He++){let Te=ge[xe],Me=ge[He],Ve=Te.start+Te.count,Ye=z(Me.start,M.width,4),et=z(Te.start,M.width,4);Me.start<=Ve+1&&Ye===et&&z(Me.start+Me.count-1,M.width,4)===Ye?Te.count=Math.max(Te.count,Me.start+Me.count-Te.start):(++xe,ge[xe]=Me)}ge.length=xe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let He=0,Te=ge.length;He<Te;He++){let Me=ge[He],Ve=Math.floor(Me.start/4),Ye=Math.ceil(Me.count/4),et=Ve%M.width,H=Math.floor(Ve/M.width),Se=Ye,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,et),t.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,et,H,Se,re,W,$,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ee(R,M,W){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);let te=ce(R,M),ge=M.source;t.bindTexture($,R.__webglTexture,i.TEXTURE0+W);let xe=n.get(ge);if(ge.version!==xe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let re=ot.getPrimaries(ot.workingColorSpace),be=M.colorSpace===jn?null:ot.getPrimaries(M.colorSpace),Pe=M.colorSpace===jn||re===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let oe=g(M.image,!1,s.maxTextureSize);oe=dt(M,oe);let ye=r.convert(M.format,M.colorSpace),He=r.convert(M.type),Te=_(M.internalFormat,ye,He,M.normalized,M.colorSpace,M.isVideoTexture);_e($,M);let Me,Ve=M.mipmaps,Ye=M.isVideoTexture!==!0,et=xe.__version===void 0||te===!0,H=ge.dataReady,Se=b(M,oe);if(M.isDepthTexture)Te=w(M.format===Ns,M.type),et&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Te,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Te,oe.width,oe.height,0,ye,He,null));else if(M.isDataTexture)if(Ve.length>0){Ye&&et&&t.texStorage2D(i.TEXTURE_2D,Se,Te,Ve[0].width,Ve[0].height);for(let re=0,be=Ve.length;re<be;re++)Me=Ve[re],Ye?H&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,ye,He,Me.data):t.texImage2D(i.TEXTURE_2D,re,Te,Me.width,Me.height,0,ye,He,Me.data);M.generateMipmaps=!1}else Ye?(et&&t.texStorage2D(i.TEXTURE_2D,Se,Te,oe.width,oe.height),H&&N(M,oe,ye,He)):t.texImage2D(i.TEXTURE_2D,0,Te,oe.width,oe.height,0,ye,He,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Te,Ve[0].width,Ve[0].height,oe.depth);for(let re=0,be=Ve.length;re<be;re++)if(Me=Ve[re],M.format!==$n)if(ye!==null)if(Ye){if(H)if(M.layerUpdates.size>0){let Pe=Lf(Me.width,Me.height,M.format,M.type);for(let he of M.layerUpdates){let We=Me.data.subarray(he*Pe/Me.data.BYTES_PER_ELEMENT,(he+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,he,Me.width,Me.height,1,ye,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Me.width,Me.height,oe.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Te,Me.width,Me.height,oe.depth,0,Me.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Me.width,Me.height,oe.depth,ye,He,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Te,Me.width,Me.height,oe.depth,0,ye,He,Me.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ye&&et&&t.texStorage2D(i.TEXTURE_2D,Se,Te,Ve[0].width,Ve[0].height);for(let re=0,be=Ve.length;re<be;re++)Me=Ve[re],M.format!==$n?ye!==null?Ye?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Te,Me.width,Me.height,0,Me.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?H&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,ye,He,Me.data):t.texImage2D(i.TEXTURE_2D,re,Te,Me.width,Me.height,0,ye,He,Me.data)}else if(M.isDataArrayTexture)if(Ye){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Te,oe.width,oe.height,oe.depth),H)if(M.layerUpdates.size>0){let re=Lf(oe.width,oe.height,M.format,M.type);for(let be of M.layerUpdates){let Pe=oe.data.subarray(be*re/oe.data.BYTES_PER_ELEMENT,(be+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,oe.width,oe.height,1,ye,He,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,He,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,oe.width,oe.height,oe.depth,0,ye,He,oe.data);else if(M.isData3DTexture)Ye?(et&&t.texStorage3D(i.TEXTURE_3D,Se,Te,oe.width,oe.height,oe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,He,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Te,oe.width,oe.height,oe.depth,0,ye,He,oe.data);else if(M.isFramebufferTexture){if(et)if(Ye)t.texStorage2D(i.TEXTURE_2D,Se,Te,oe.width,oe.height);else{let re=oe.width,be=oe.height;for(let Pe=0;Pe<Se;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Te,re,be,0,ye,He,null),re>>=1,be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),oe.parentNode!==re){re.appendChild(oe),h.add(M),re.onpaint=be=>{let Pe=be.changedElements;for(let he of h)Pe.includes(he.image)&&(he.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Pe=i.RGBA,he=i.RGBA,We=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,he,We,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Ye&&et){let re=nt(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Se,Te,re.width,re.height)}for(let re=0,be=Ve.length;re<be;re++)Me=Ve[re],Ye?H&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ye,He,Me):t.texImage2D(i.TEXTURE_2D,re,Te,ye,He,Me);M.generateMipmaps=!1}else if(Ye){if(et){let re=nt(oe);t.texStorage2D(i.TEXTURE_2D,Se,Te,re.width,re.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,He,oe)}else t.texImage2D(i.TEXTURE_2D,0,Te,ye,He,oe);m(M)&&x($),xe.__version=ge.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function se(R,M,W){if(M.image.length!==6)return;let $=ce(R,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ge=n.get(te);if(te.version!==ge.__version||$===!0){t.activeTexture(i.TEXTURE0+W);let xe=ot.getPrimaries(ot.workingColorSpace),ie=M.colorSpace===jn?null:ot.getPrimaries(M.colorSpace),oe=M.colorSpace===jn||xe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ye=M.isCompressedTexture||M.image[0].isCompressedTexture,He=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!ye&&!He?Te[he]=g(M.image[he],!0,s.maxCubemapSize):Te[he]=He?M.image[he].image:M.image[he],Te[he]=dt(M,Te[he]);let Me=Te[0],Ve=r.convert(M.format,M.colorSpace),Ye=r.convert(M.type),et=_(M.internalFormat,Ve,Ye,M.normalized,M.colorSpace),H=M.isVideoTexture!==!0,Se=ge.__version===void 0||$===!0,re=te.dataReady,be=b(M,Me);_e(i.TEXTURE_CUBE_MAP,M);let Pe;if(ye){H&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,et,Me.width,Me.height);for(let he=0;he<6;he++){Pe=Te[he].mipmaps;for(let We=0;We<Pe.length;We++){let Oe=Pe[We];M.format!==$n?Ve!==null?H?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,Oe.width,Oe.height,Ve,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,et,Oe.width,Oe.height,0,Oe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,Oe.width,Oe.height,Ve,Ye,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,et,Oe.width,Oe.height,0,Ve,Ye,Oe.data)}}}else{if(Pe=M.mipmaps,H&&Se){Pe.length>0&&be++;let he=nt(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,et,he.width,he.height)}for(let he=0;he<6;he++)if(He){H?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Ve,Ye,Te[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Te[he].width,Te[he].height,0,Ve,Ye,Te[he].data);for(let We=0;We<Pe.length;We++){let Ct=Pe[We].image[he].image;H?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,Ct.width,Ct.height,Ve,Ye,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,et,Ct.width,Ct.height,0,Ve,Ye,Ct.data)}}else{H?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ve,Ye,Te[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Ve,Ye,Te[he]);for(let We=0;We<Pe.length;We++){let Oe=Pe[We];H?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,Ve,Ye,Oe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,et,Ve,Ye,Oe.image[he])}}}m(M)&&x(i.TEXTURE_CUBE_MAP),ge.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ae(R,M,W,$,te,ge){let xe=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),oe=_(W.internalFormat,xe,ie,W.normalized,W.colorSpace),ye=n.get(M),He=n.get(W);if(He.__renderTarget=M,!ye.__hasExternalTextures){let Te=Math.max(1,M.width>>ge),Me=Math.max(1,M.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,oe,Te,Me,M.depth,0,xe,ie,null):t.texImage2D(te,ge,oe,Te,Me,0,xe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Je(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,te,He.__webglTexture,0,Ge(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,te,He.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let $=M.depthTexture,te=$&&$.isDepthTexture?$.type:null,ge=w(M.stencilBuffer,te),xe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Je(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),ge,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,R)}else{let $=M.textures;for(let te=0;te<$.length;te++){let ge=$[te],xe=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),oe=_(ge.internalFormat,xe,ie,ge.normalized,ge.colorSpace);Je(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),oe,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(R,M,W){let $=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);if(te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$){if(te.__webglInit===void 0&&(te.__webglInit=!0,M.depthTexture.addEventListener("dispose",E)),te.__webglTexture===void 0){te.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M.depthTexture);let ye=r.convert(M.depthTexture.format),He=r.convert(M.depthTexture.type),Te;M.depthTexture.format===Pi?Te=i.DEPTH_COMPONENT24:M.depthTexture.format===Ns&&(Te=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Te,M.width,M.height,0,ye,He,null)}}else G(M.depthTexture,0);let ge=te.__webglTexture,xe=Ge(M),ie=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,oe=M.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Pi)Je(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,ge,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,ge,0);else if(M.depthTexture.format===Ns)Je(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,ge,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",te)};$.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=$}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let $=0;$<6;$++)je(M.__webglFramebuffer[$],R,$);else{let $=R.texture.mipmaps;$&&$.length>0?je(M.__webglFramebuffer[0],R,0):je(M.__webglFramebuffer,R,0)}else if(W){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),ve(M.__webglDepthbuffer[$],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else{let $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ve(M.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,M,W){let $=n.get(R);M!==void 0&&ae($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&q(R)}function de(R){let M=R.texture,W=n.get(R),$=n.get(M);R.addEventListener("dispose",v);let te=R.textures,ge=R.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,o.memory.textures++),ge){W.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[ie]=[];for(let oe=0;oe<M.mipmaps.length;oe++)W.__webglFramebuffer[ie][oe]=i.createFramebuffer()}else W.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)W.__webglFramebuffer[ie]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ie=0,oe=te.length;ie<oe;ie++){let ye=n.get(te[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Je(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ie=0;ie<te.length;ie++){let oe=te[ie];W.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);let ye=r.convert(oe.format,oe.colorSpace),He=r.convert(oe.type),Te=_(oe.internalFormat,ye,He,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),Me=Ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,W.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)ae(W.__webglFramebuffer[ie][oe],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else ae(W.__webglFramebuffer[ie],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(M)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ie=0,oe=te.length;ie<oe;ie++){let ye=te[ie],He=n.get(ye),Te=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,He.__webglTexture),_e(Te,ye),ae(W.__webglFramebuffer,R,ye,i.COLOR_ATTACHMENT0+ie,Te,0),m(ye)&&x(Te)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),_e(ie,M),M.mipmaps&&M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)ae(W.__webglFramebuffer[oe],R,M,i.COLOR_ATTACHMENT0,ie,oe);else ae(W.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ie,0);m(M)&&x(ie),t.unbindTexture()}R.depthBuffer&&q(R)}function fe(R){let M=R.textures;for(let W=0,$=M.length;W<$;W++){let te=M[W];if(m(te)){let ge=S(R),xe=n.get(te).__webglTexture;t.bindTexture(ge,xe),x(ge),t.unbindTexture()}}}let pe=[],ze=[];function Ne(R){if(R.samples>0){if(Je(R)===!1){let M=R.textures,W=R.width,$=R.height,te=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(R),ie=M.length>1;if(ie)for(let ye=0;ye<M.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let oe=R.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ye=0;ye<M.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ye]);let He=n.get(M[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,te,i.NEAREST),c===!0&&(pe.length=0,ze.length=0,pe.push(i.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(pe.push(ge),ze.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<M.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ye]);let He=n.get(M[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ge(R){return Math.min(s.maxSamples,R.samples)}function Je(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(R){let M=o.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function dt(R,M){let W=R.colorSpace,$=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==En&&W!==jn&&(ot.getTransfer(W)===vt?($!==$n||te!==On)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),M}function nt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=Q,this.rebindTextures=ue,this.setupRenderTarget=de,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function hb(i,e){function t(n,s=jn){let r,o=ot.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===_f)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===$n)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Jc||n===$c||n===jc||n===Qc||n===Ha||n===eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Jc)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jc)return r.COMPRESSED_R11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===iu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===su)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ru)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ou)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===au)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===du)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mu||n===gu||n===xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mu)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===vu||n===Va||n===yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:fb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,y=typeof XRWebGLBinding!="undefined",g=new $f,m={},x=t.getContextAttributes(),S=null,_=null,w=[],b=[],E=new le,v=null,T=null,C=new Jt;C.viewport=new mt;let P=new Jt;P.viewport=new mt;let L=[C,P],F=new Pc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let N=w[z];return N===void 0&&(N=new Qr,w[z]=N),N.getTargetRaySpace()},this.getControllerGrip=function(z){let N=w[z];return N===void 0&&(N=new Qr,w[z]=N),N.getGripSpace()},this.getHand=function(z){let N=w[z];return N===void 0&&(N=new Qr,w[z]=N),N.getHandSpace()};function J(z){let N=b.indexOf(z.inputSource);if(N===-1)return;let ee=w[N];ee!==void 0&&(ee.update(z.inputSource,z.frame,l||o),ee.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let z=0;z<w.length;z++){let N=b[z];N!==null&&(b[z]=null,w[z].disconnect(N))}D=null,k=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),T!==null){let z=T.camera;z.fov=T.fov,z.zoom=T.zoom,z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,se=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Ns:Pi,se=x.stencil?xo:Kn);let ve={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new xn(f.textureWidth,f.textureHeight,{format:$n,type:On,depthTexture:new Ni(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new xn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(z){for(let N=0;N<z.removed.length;N++){let ee=z.removed[N],se=b.indexOf(ee);se>=0&&(b[se]=null,w[se].disconnect(ee))}for(let N=0;N<z.added.length;N++){let ee=z.added[N],se=b.indexOf(ee);if(se===-1){for(let ve=0;ve<w.length;ve++)if(ve>=b.length){b.push(ee),se=ve;break}else if(b[ve]===null){b[ve]=ee,se=ve;break}if(se===-1)break}let ae=w[se];ae&&ae.connect(ee)}}let O=new I,Y=new I;function Q(z,N,ee){O.setFromMatrixPosition(N.matrixWorld),Y.setFromMatrixPosition(ee.matrixWorld);let se=O.distanceTo(Y),ae=N.projectionMatrix.elements,ve=ee.projectionMatrix.elements,je=ae[14]/(ae[10]-1),q=ae[14]/(ae[10]+1),ue=(ae[9]+1)/ae[5],de=(ae[9]-1)/ae[5],fe=(ae[8]-1)/ae[0],pe=(ve[8]+1)/ve[0],ze=je*fe,Ne=je*pe,Ge=se/(-fe+pe),Je=Ge*-fe;if(N.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Je),z.translateZ(Ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ae[10]===-1)z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let U=je+Ge,dt=q+Ge,nt=ze-Je,R=Ne+(se-Je),M=ue*q/dt*U,W=de*q/dt*U;z.projectionMatrix.makePerspective(nt,R,M,W,U,dt),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function me(z,N){N===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(N.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let N=z.near,ee=z.far;g.texture!==null&&(g.depthNear>0&&(N=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),F.near=P.near=C.near=N,F.far=P.far=C.far=ee,(D!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,k=F.far),F.layers.mask=z.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let se=z.parent,ae=F.cameras;me(F,se);for(let ve=0;ve<ae.length;ve++)me(ae[ve],se);ae.length===2?Q(F,C,P):F.projectionMatrix.copy(C.projectionMatrix),T===null&&z.isPerspectiveCamera&&(T={camera:z,fov:z.fov,zoom:z.zoom}),ne(z,F,se)};function ne(z,N,ee){ee===null?z.matrix.copy(N.matrixWorld):(z.matrix.copy(ee.matrixWorld),z.matrix.invert(),z.matrix.multiply(N.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=$s*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(z){return m[z]};let Ee=null;function _e(z,N){if(u=N.getViewerPose(l||o),p=N,u!==null){let ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let se=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,se=!0);for(let q=0;q<ee.length;q++){let ue=ee[q],de=null;if(d!==null)de=d.getViewport(ue);else{let pe=h.getViewSubImage(f,ue);de=pe.viewport,q===0&&(e.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(_))}let fe=L[q];fe===void 0&&(fe=new Jt,fe.layers.enable(q),fe.viewport=new mt,L[q]=fe),fe.matrix.fromArray(ue.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ue.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(de.x,de.y,de.width,de.height),q===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),se===!0&&F.cameras.push(fe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let q=h.getDepthInformation(ee[0]);q&&q.isValid&&q.texture&&g.init(q,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let q=0;q<ee.length;q++){let ue=ee[q].camera;if(ue){let de=m[ue];de||(de=new pa,m[ue]=de);let fe=h.getCameraImage(ue);de.sourceTexture=fe}}}}for(let ee=0;ee<w.length;ee++){let se=b[ee],ae=w[ee];se!==null&&ae!==void 0&&ae.update(se,N,l||o)}Ee&&Ee(z,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}let ce=new j0;ce.setAnimationLoop(_e),this.setAnimationLoop=function(z){Ee=z},this.dispose=function(){}}},pb=new Ze,sg=new $e;sg.set(-1,0,0,0,1,0,0,0,1);function mb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,_=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,w){let b=w.program;n.uniformBlockBinding(_,b)}function l(_,w){let b=s[_.id];b===void 0&&(g(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",x));let E=w.program;n.updateUBOMapping(_,E);let v=e.render.frame;r[_.id]!==v&&(f(_),r[_.id]=v)}function u(_){let w=h();_.__bindingPointIndex=w;let b=i.createBuffer(),E=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let w=s[_.id],b=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,T=b.length;v<T;v++){let C=b[v];if(Array.isArray(C))for(let P=0,L=C.length;P<L;P++)d(C[P],v,P,E);else d(C,v,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,b,E){if(y(_,w,b,E)===!0){let v=_.__offset,T=_.value;if(Array.isArray(T)){let C=0;for(let P=0;P<T.length;P++){let L=T[P],F=m(L);p(L,_.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function p(_,w,b){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,b)}function y(_,w,b,E){let v=_.value,T=w+"_"+b;if(E[T]===void 0)return typeof v=="number"||typeof v=="boolean"?E[T]=v:ArrayBuffer.isView(v)?E[T]=v.slice():E[T]=v.clone(),!0;{let C=E[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function g(_){let w=_.uniforms,b=0,E=16;for(let T=0,C=w.length;T<C;T++){let P=Array.isArray(w[T])?w[T]:[w[T]];for(let L=0,F=P.length;L<F;L++){let D=P[L],k=Array.isArray(D.value)?D.value:[D.value];for(let J=0,X=k.length;J<X;J++){let G=k[J],O=m(G),Y=b%E,Q=Y%O.boundary,me=Y+Q;b+=Q,me!==0&&E-me<O.storage&&(b+=E-me),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=O.storage}}}let v=b%E;return v>0&&(b+=E-v),_.__size=b,_.__cache={},this}function m(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),w}function x(_){let w=_.target;w.removeEventListener("dispose",x);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function S(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:S}}var xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function _b(){return Vi===null&&(Vi=new to(xb,16,16,Us,yi),Vi.name="DFG_LUT",Vi.minFilter=Pt,Vi.magFilter=Pt,Vi.wrapS=ii,Vi.wrapT=ii,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Au=class{constructor(e={}){let{canvas:t=_0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([Wc,Gc,Vc]),m=new Set([On,Kn,go,xo,kc,zc]),x=new Uint32Array(4),S=new Int32Array(4),_=new I,w=null,b=null,E=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,L=null,F=null,D=null,k=null;this._outputColorSpace=pt;let J=0,X=0,G=null,O=-1,Y=null,Q=new mt,me=new mt,ne=null,Ee=new Ie(0),_e=0,ce=t.width,z=t.height,N=1,ee=null,se=null,ae=new mt(0,0,ce,z),ve=new mt(0,0,ce,z),je=!1,q=new As,ue=!1,de=!1,fe=new Ze,pe=new I,ze=new mt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Je(){return G===null?N:1}let U=n;function dt(A,B){return t.getContext(A,B)}let nt,R,M,W,$,te,ge,xe,ie,oe,ye,He,Te,Me,Ve,Ye,et,H,Se,re,be,Pe,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",ui,!1),U===null){let B="webgl2";if(U=dt(B,A),U===null)throw dt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),Ke("WebGLRenderer: "+A.message),A}function We(){nt=new wM(U),nt.init(),be=new hb(U,nt),R=new mM(U,nt,e,be),M=new cb(U,nt),R.reversedDepthBuffer&&f&&M.buffers.depth.setReversed(!0),F=U.createFramebuffer(),D=U.createFramebuffer(),k=U.createFramebuffer(),W=new RM(U),$=new KS,te=new ub(U,nt,M,$,R,be,W),ge=new TM(C),xe=new I_(U),Pe=new dM(U,xe),ie=new EM(U,xe,W,Pe),oe=new IM(U,ie,xe,Pe,W),H=new CM(U,R,te),Ve=new gM($),ye=new ZS(C,ge,nt,R,Pe,Ve),He=new mb(C,$),Te=new $S,Me=new ib(nt),et=new fM(C,ge,M,oe,p,c),Ye=new lb(C,oe,R),he=new gb(U,W,R,M),Se=new pM(U,nt,W),re=new AM(U,nt,W),W.programs=ye.programs,C.capabilities=R,C.extensions=nt,C.properties=$,C.renderLists=Te,C.shadowMap=Ye,C.state=M,C.info=W}y!==On&&(T=new LM(y,t.width,t.height,a,s,r));let Oe=new jf(C,U);this.xr=Oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(ce,z,!1))},this.getSize=function(A){return A.set(ce,z)},this.setSize=function(A,B,j=!0){if(Oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,z=B,t.width=Math.floor(A*N),t.height=Math.floor(B*N),j===!0&&(t.style.width=A+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ce*N,z*N).floor()},this.setDrawingBufferSize=function(A,B,j){ce=A,z=B,N=j,t.width=Math.floor(A*j),t.height=Math.floor(B*j),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===On){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,B,j,Z){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,B,j,Z),M.viewport(Q.copy(ae).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,B,j,Z){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,B,j,Z),M.scissor(me.copy(ve).multiplyScalar(N).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){M.setScissorTest(je=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,j=!0){let Z=0;if(A){let K=!1;if(G!==null){let Ce=G.texture.format;K=g.has(Ce)}if(K){let Ce=G.texture.type,De=m.has(Ce),Ae=et.getClearColor(),Ue=et.getClearAlpha(),Be=Ae.r,it=Ae.g,ct=Ae.b;De?(x[0]=Be,x[1]=it,x[2]=ct,x[3]=Ue,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Be,S[1]=it,S[2]=ct,S[3]=Ue,U.clearBufferiv(U.COLOR,0,S))}else Z|=U.COLOR_BUFFER_BIT}B&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",ui,!1),et.dispose(),Te.dispose(),Me.dispose(),$.dispose(),ge.dispose(),oe.dispose(),Pe.dispose(),he.dispose(),ye.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",zp),Oe.removeEventListener("sessionend",Hp),Gs.stop()};function Ct(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),P=!0}function xt(){sa("WebGLRenderer: Context Restored."),P=!1;let A=W.autoReset,B=Ye.enabled,j=Ye.autoUpdate,Z=Ye.needsUpdate,K=Ye.type;We(),W.autoReset=A,Ye.enabled=B,Ye.autoUpdate=j,Ye.needsUpdate=Z,Ye.type=K}function ui(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ai(A){let B=A.target;B.removeEventListener("dispose",Ai),Xx(B)}function Xx(A){qx(A),$.remove(A)}function qx(A){let B=$.get(A).programs;B!==void 0&&(B.forEach(function(j){ye.releaseProgram(j)}),A.isShaderMaterial&&ye.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,j,Z,K,Ce){B===null&&(B=Ne);let De=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ae=Kx(A,B,j,Z,K);M.setMaterial(Z,De);let Ue=j.index,Be=1;if(Z.wireframe===!0){if(Ue=ie.getWireframeAttribute(j),Ue===void 0)return;Be=2}let it=j.drawRange,ct=j.attributes.position,Fe=it.start*Be,_t=(it.start+it.count)*Be;Ce!==null&&(Fe=Math.max(Fe,Ce.start*Be),_t=Math.min(_t,(Ce.start+Ce.count)*Be)),Ue!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Ue.count)):ct!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,ct.count));let Zt=_t-Fe;if(Zt<0||Zt===1/0)return;Pe.setup(K,Z,Ae,j,Ue);let Dt,Et=Se;if(Ue!==null&&(Dt=xe.get(Ue),Et=re,Et.setIndex(Dt)),K.isMesh)Z.wireframe===!0?(M.setLineWidth(Z.wireframeLinewidth*Je()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(K.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),M.setLineWidth(pn*Je()),K.isLineSegments?Et.setMode(U.LINES):K.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else K.isPoints?Et.setMode(U.POINTS):K.isSprite&&Et.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let pn=K._multiDrawStarts,Le=K._multiDrawCounts,Tn=K._multiDrawCount,ht=Ue?xe.get(Ue).bytesPerElement:1,ti=$.get(Z).currentProgram.getUniforms();for(let Ri=0;Ri<Tn;Ri++)ti.setValue(U,"_gl_DrawID",Ri),Et.render(pn[Ri]/ht,Le[Ri])}else if(K.isInstancedMesh)Et.renderInstances(Fe,Zt,K.count);else if(j.isInstancedBufferGeometry){let pn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,pn);Et.renderInstances(Fe,Zt,Le)}else Et.render(Fe,Zt)};function kp(A,B,j,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),ue===!0&&Ve.setState(A,j,!1),A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,Tl(A,B,Z),A.side=zi,A.needsUpdate=!0,Tl(A,B,Z),A.side=Bt):Tl(A,B,Z)}this.compile=function(A,B,j=null){j===null&&(j=A),L!==null&&L.renderStart(A,B,j),b=Me.get(j),b.init(B),v.push(b),j.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),A!==j&&A.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),de=this.localClippingEnabled,ue=Ve.init(this.clippingPlanes,de),ue===!0&&Ve.setGlobalState(this.clippingPlanes,B),L!==null&&Ye.render(b.state.shadowsArray,j,B);let Z=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let De=0;De<Ce.length;De++){let Ae=Ce[De];kp(Ae,j,B,K),Z.add(Ae)}else kp(Ce,j,B,K),Z.add(Ce)}),b=v.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,B,j=null){let Z=this.compile(A,B,j);return new Promise(K=>{function Ce(){if(Z.forEach(function(De){let Ue=$.get(De).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(De)}),Z.size===0){K(A);return}setTimeout(Ce,10)}nt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ph=null;function Yx(A){ph&&ph(A)}function zp(){Gs.stop()}function Hp(){Gs.start()}let Gs=new j0;Gs.setAnimationLoop(Yx),typeof self!="undefined"&&Gs.setContext(self),this.setAnimationLoop=function(A){ph=A,Oe.setAnimationLoop(A),A===null?Gs.stop():Gs.start()},Oe.addEventListener("sessionstart",zp),Oe.addEventListener("sessionend",Hp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,B);let j=Oe.enabled===!0&&Oe.isPresenting===!0,Z=T!==null&&(G===null||j)&&T.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(B),B=Oe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,G),b=Me.get(A,v.length),b.init(B),b.state.textureUnits=te.getTextureUnits(),v.push(b),fe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(fe,gi,B.reversedDepth),de=this.localClippingEnabled,ue=Ve.init(this.clippingPlanes,de),w=Te.get(A,E.length),w.init(),E.push(w),Oe.enabled===!0&&Oe.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&mh(De,B,-1/0,C.sortObjects)}mh(A,B,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(ee,se),Ge=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ge&&et.addToRenderList(w,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ve.beginShadows();let K=b.state.shadowsArray;if(Ye.render(K,A,B),ue===!0&&Ve.endShadows(),(Z&&T.hasRenderPass())===!1){let De=w.opaque,Ae=w.transmissive;if(b.setupLights(),B.isArrayCamera){let Ue=B.cameras;if(Ae.length>0)for(let Be=0,it=Ue.length;Be<it;Be++){let ct=Ue[Be];Gp(De,Ae,A,ct)}Ge&&et.render(A);for(let Be=0,it=Ue.length;Be<it;Be++){let ct=Ue[Be];Vp(w,A,ct,ct.viewport)}}else Ae.length>0&&Gp(De,Ae,A,B),Ge&&et.render(A),Vp(w,A,B)}G!==null&&X===0&&(te.updateMultisampleRenderTarget(G),te.updateRenderTargetMipmap(G)),Z&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),Pe.resetDefaultState(),O=-1,Y=null,v.pop(),v.length>0?(b=v[v.length-1],te.setTextureUnits(b.state.textureUnits),ue===!0&&Ve.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,L!==null&&L.renderEnd()};function mh(A,B,j,Z){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLightProbeGrid)b.pushLightProbeGrid(A);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(q)){Z&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let De=oe.update(A),Ae=A.material;Ae.visible&&w.push(A,De,Ae,j,ze.z,null,B)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(q))){let De=oe.update(A),Ae=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ze.copy(De.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){let Ue=De.groups;for(let Be=0,it=Ue.length;Be<it;Be++){let ct=Ue[Be],Fe=Ae[ct.materialIndex];Fe&&Fe.visible&&w.push(A,De,Fe,j,ze.z,ct,B)}}else Ae.visible&&w.push(A,De,Ae,j,ze.z,null,B)}}let Ce=A.children;for(let De=0,Ae=Ce.length;De<Ae;De++)mh(Ce[De],B,j,Z)}function Vp(A,B,j,Z){let{opaque:K,transmissive:Ce,transparent:De}=A;b.setupLightsView(j),ue===!0&&Ve.setGlobalState(C.clippingPlanes,j),Z&&M.viewport(Q.copy(Z)),K.length>0&&bl(K,B,j),Ce.length>0&&bl(Ce,B,j),De.length>0&&bl(De,B,j),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Gp(A,B,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Fe=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new xn(1,1,{generateMipmaps:!0,type:Fe?yi:On,minFilter:Zn,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ce=b.state.transmissionRenderTarget[Z.id],De=Z.viewport||Q;Ce.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let Ae=C.getRenderTarget(),Ue=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(Ee),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&et.render(j);let it=C.toneMapping;C.toneMapping=vi;let ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),ue===!0&&Ve.setGlobalState(C.clippingPlanes,Z),bl(A,j,Z),te.updateMultisampleRenderTarget(Ce),te.updateRenderTargetMipmap(Ce),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,Zt=B.length;_t<Zt;_t++){let Dt=B[_t],{object:Et,geometry:pn,material:Le,group:Tn}=Dt;if(Le.side===Bt&&Et.layers.test(Z.layers)){let ht=Le.side;Le.side=cn,Le.needsUpdate=!0,Wp(Et,j,Z,pn,Le,Tn),Le.side=ht,Le.needsUpdate=!0,Fe=!0}}Fe===!0&&(te.updateMultisampleRenderTarget(Ce),te.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ae,Ue,Be),C.setClearColor(Ee,_e),ct!==void 0&&(Z.viewport=ct),C.toneMapping=it}function bl(A,B,j){let Z=B.isScene===!0?B.overrideMaterial:null;for(let K=0,Ce=A.length;K<Ce;K++){let De=A[K],{object:Ae,geometry:Ue,group:Be}=De,it=De.material;it.allowOverride===!0&&Z!==null&&(it=Z),Ae.layers.test(j.layers)&&Wp(Ae,B,j,Ue,it,Be)}}function Wp(A,B,j,Z,K,Ce){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(C,B,j,Z,K,Ce),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(C,B,j,Z,A,Ce),K.transparent===!0&&K.side===Bt&&K.forceSinglePass===!1?(K.side=cn,K.needsUpdate=!0,C.renderBufferDirect(j,B,Z,K,A,Ce),K.side=zi,K.needsUpdate=!0,C.renderBufferDirect(j,B,Z,K,A,Ce),K.side=Bt):C.renderBufferDirect(j,B,Z,K,A,Ce),A.onAfterRender(C,B,j,Z,K,Ce)}function Tl(A,B,j){B.isScene!==!0&&(B=Ne);let Z=$.get(A),K=b.state.lights,Ce=b.state.shadowsArray,De=K.state.version,Ae=ye.getParameters(A,K.state,Ce,B,j,b.state.lightProbeGridArray),Ue=ye.getProgramCacheKey(Ae),Be=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=ge.get(A.envMap||Z.environment,it),Z.envMapRotation=Z.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Ai),Be=new Map,Z.programs=Be);let ct=Be.get(Ue);if(ct!==void 0){if(Z.currentProgram===ct&&Z.lightsStateVersion===De)return qp(A,Ae),ct}else Ae.uniforms=ye.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,j,Ae),A.onBeforeCompile(Ae,C),ct=ye.acquireProgram(Ae,Ue),Be.set(Ue,ct),Z.uniforms=Ae.uniforms;let Fe=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=Ve.uniform),qp(A,Ae),Z.needsLights=$x(A),Z.lightsStateVersion=De,Z.needsLights&&(Fe.ambientLightColor.value=K.state.ambient,Fe.lightProbe.value=K.state.probe,Fe.sunLights.value=K.state.sun,Fe.sunLightShadows.value=K.state.sunShadow,Fe.directionalLights.value=K.state.directional,Fe.directionalLightShadows.value=K.state.directionalShadow,Fe.spotLights.value=K.state.spot,Fe.spotLightShadows.value=K.state.spotShadow,Fe.rectAreaLights.value=K.state.rectArea,Fe.ltc_1.value=K.state.rectAreaLTC1,Fe.ltc_2.value=K.state.rectAreaLTC2,Fe.pointLights.value=K.state.point,Fe.pointLightShadows.value=K.state.pointShadow,Fe.hemisphereLights.value=K.state.hemi,Fe.sunShadowMatrix.value=K.state.sunShadowMatrix,Fe.sunShadowCascade.value=K.state.sunShadowCascade,Fe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Fe.spotLightMatrix.value=K.state.spotLightMatrix,Fe.spotLightMap.value=K.state.spotLightMap,Fe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=b.state.lightProbeGridArray.length>0,Z.currentProgram=ct,Z.uniformsList=null,ct}function Xp(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Mo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function qp(A,B){let j=$.get(A);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Zx(A,B){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(B.matrixWorld);for(let j=0,Z=A.length;j<Z;j++){let K=A[j];if(K.texture!==null&&K.boundingBox.containsPoint(_))return K}return null}function Kx(A,B,j,Z,K){B.isScene!==!0&&(B=Ne),te.resetTextureUnits();let Ce=B.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Ae=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ot.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=ge.get(Z.envMap||De,Ue),it=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ct=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!j.morphAttributes.position,_t=!!j.morphAttributes.normal,Zt=!!j.morphAttributes.color,Dt=vi;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pn=Et!==void 0?Et.length:0,Le=$.get(Z),Tn=b.state.lights;if(ue===!0&&(de===!0||A!==Y)){let It=A===Y&&Z.id===O;Ve.setState(Z,A,It)}let ht=!1;Z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Tn.state.version||Le.outputColorSpace!==Ae||K.isBatchedMesh&&Le.batching===!1||!K.isBatchedMesh&&Le.batching===!0||K.isBatchedMesh&&Le.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Le.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Le.instancing===!1||!K.isInstancedMesh&&Le.instancing===!0||K.isSkinnedMesh&&Le.skinning===!1||!K.isSkinnedMesh&&Le.skinning===!0||K.isInstancedMesh&&Le.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Le.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Le.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Le.instancingMorph===!1&&K.morphTexture!==null||Le.envMap!==Be||Z.fog===!0&&Le.fog!==Ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Ve.numPlanes||Le.numIntersection!==Ve.numIntersection)||Le.vertexAlphas!==it||Le.vertexTangents!==ct||Le.morphTargets!==Fe||Le.morphNormals!==_t||Le.morphColors!==Zt||Le.toneMapping!==Dt||Le.morphTargetsCount!==pn||!!Le.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Le.__version=Z.version);let ti=Le.currentProgram;ht===!0&&(ti=Tl(Z,B,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,ti,Le));let Ri=!1,ms=!1,wr=!1,bt=ti.getUniforms(),Xt=Le.uniforms;if(M.useProgram(ti.program)&&(Ri=!0,ms=!0,wr=!0),Z.id!==O&&(O=Z.id,ms=!0),Le.needsLights){let It=Zx(b.state.lightProbeGridArray,K);Le.lightProbeGrid!==It&&(Le.lightProbeGrid=It,ms=!0)}if(Ri||Y!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",A.projectionMatrix),bt.setValue(U,"viewMatrix",A.matrixWorldInverse);let xs=bt.map.cameraPosition;xs!==void 0&&xs.setValue(U,pe.setFromMatrixPosition(A.matrixWorld)),R.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&bt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,ms=!0,wr=!0)}if(Le.needsLights&&(Tn.state.sunShadowMap.length>0&&bt.setValue(U,"sunShadowMap",Tn.state.sunShadowMap,te),Tn.state.directionalShadowMap.length>0&&bt.setValue(U,"directionalShadowMap",Tn.state.directionalShadowMap,te),Tn.state.spotShadowMap.length>0&&bt.setValue(U,"spotShadowMap",Tn.state.spotShadowMap,te),Tn.state.pointShadowMap.length>0&&bt.setValue(U,"pointShadowMap",Tn.state.pointShadowMap,te)),K.isSkinnedMesh){bt.setOptional(U,K,"bindMatrix"),bt.setOptional(U,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),bt.setValue(U,"boneTexture",It.boneTexture,te))}K.isBatchedMesh&&(bt.setOptional(U,K,"batchingTexture"),bt.setValue(U,"batchingTexture",K._matricesTexture,te),bt.setOptional(U,K,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",K._indirectTexture,te),bt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",K._colorsTexture,te));let gs=j.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&H.update(K,j,ti),(ms||Le.receiveShadow!==K.receiveShadow)&&(Le.receiveShadow=K.receiveShadow,bt.setValue(U,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(Xt.envMapIntensity.value=B.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=_b()),ms){if(bt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&Jx(Xt,wr),Ce&&Z.fog===!0&&He.refreshFogUniforms(Xt,Ce),He.refreshMaterialUniforms(Xt,Z,N,z,b.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.lightProbeGrid){let It=Le.lightProbeGrid;Xt.probesSH.value=It.texture,Xt.probesMin.value.copy(It.boundingBox.min),Xt.probesMax.value.copy(It.boundingBox.max),Xt.probesResolution.value.copy(It.resolution)}Mo.upload(U,Xp(Le),Xt,te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mo.upload(U,Xp(Le),Xt,te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&bt.setValue(U,"center",K.center),bt.setValue(U,"modelViewMatrix",K.modelViewMatrix),bt.setValue(U,"normalMatrix",K.normalMatrix),bt.setValue(U,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let It=Z.uniformsGroups;for(let xs=0,Er=It.length;xs<Er;xs++){let Zp=It[xs];he.update(Zp,ti),he.bind(Zp,ti)}}return ti}function Jx(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function $x(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,B,j){let Z=$.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=B,$.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let j=$.get(A);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,j=0){G=A,J=B,X=j;let Z=null,K=!1,Ce=!1;if(A){let Ae=$.get(A);if(Ae.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(U.FRAMEBUFFER,Ae.__webglFramebuffer),Q.copy(A.viewport),me.copy(A.scissor),ne=A.scissorTest,M.viewport(Q),M.scissor(me),M.setScissorTest(ne),O=-1;return}else if(Ae.__webglFramebuffer===void 0)te.setupRenderTarget(A);else if(Ae.__hasExternalTextures)te.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let it=A.depthTexture;if(Ae.__boundDepthTexture!==it){if(it!==null&&$.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Be=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?Z=Be[B][j]:Z=Be[B],K=!0):A.samples>0&&te.useMultisampledRTT(A)===!1?Z=$.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[j]:Z=Be,Q.copy(A.viewport),me.copy(A.scissor),ne=A.scissorTest}else Q.copy(ae).multiplyScalar(N).floor(),me.copy(ve).multiplyScalar(N).floor(),ne=je;if(j!==0&&(Z=F),M.bindFramebuffer(U.FRAMEBUFFER,Z)&&M.drawBuffers(A,Z),M.viewport(Q),M.scissor(me),M.setScissorTest(ne),K){let Ae=$.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,j)}else if(Ce){let Ae=B;for(let Ue=0;Ue<A.textures.length;Ue++){let Be=$.get(A.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,j,Ae)}}else if(A!==null&&j!==0){let Ae=$.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ae.__webglTexture,j)}O=-1};function Yp(A){let B=$.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=R.textureFormatReadable(A.format),B.__typeReadable=R.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,j,Z,K,Ce,De,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){M.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let Be=A.textures[Ae],it=Be.format,ct=Be.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);let Fe=Yp(Be);if(Fe.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Z&&j>=0&&j<=A.height-K&&U.readPixels(B,j,Z,K,be.convert(it),be.convert(ct),Ce)}finally{let Be=G!==null?$.get(G).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,j,Z,K,Ce,De,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue)if(B>=0&&B<=A.width-Z&&j>=0&&j<=A.height-K){M.bindFramebuffer(U.FRAMEBUFFER,Ue);let Be=A.textures[Ae],it=Be.format,ct=Be.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);let Fe=Yp(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),U.readPixels(B,j,Z,K,be.convert(it),be.convert(ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Zt=G!==null?$.get(G).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Zt);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await y0(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_t),U.deleteSync(Dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,j=0){let Z=Math.pow(2,-j),K=Math.floor(A.image.width*Z),Ce=Math.floor(A.image.height*Z),De=B!==null?B.x:0,Ae=B!==null?B.y:0;te.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,De,Ae,K,Ce),M.unbindTexture()},this.copyTextureToTexture=function(A,B,j=null,Z=null,K=0,Ce=0){let De,Ae,Ue,Be,it,ct,Fe,_t,Zt,Dt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(j!==null)De=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,it=j.min.y,ct=j.isBox3?j.min.z:0;else{let Xt=Math.pow(2,-K);De=Math.floor(Dt.width*Xt),Ae=Math.floor(Dt.height*Xt),A.isDataArrayTexture?Ue=Dt.depth:A.isData3DTexture?Ue=Math.floor(Dt.depth*Xt):Ue=1,Be=0,it=0,ct=0}Z!==null?(Fe=Z.x,_t=Z.y,Zt=Z.z):(Fe=0,_t=0,Zt=0);let Et=be.convert(B.format),pn=be.convert(B.type),Le;B.isData3DTexture?(te.setTexture3D(B,0),Le=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(te.setTexture2DArray(B,0),Le=U.TEXTURE_2D_ARRAY):(te.setTexture2D(B,0),Le=U.TEXTURE_2D),M.activeTexture(U.TEXTURE0),M.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),M.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),M.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Tn=M.getParameter(U.UNPACK_ROW_LENGTH),ht=M.getParameter(U.UNPACK_IMAGE_HEIGHT),ti=M.getParameter(U.UNPACK_SKIP_PIXELS),Ri=M.getParameter(U.UNPACK_SKIP_ROWS),ms=M.getParameter(U.UNPACK_SKIP_IMAGES);M.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),M.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),M.pixelStorei(U.UNPACK_SKIP_ROWS,it),M.pixelStorei(U.UNPACK_SKIP_IMAGES,ct);let wr=A.isDataArrayTexture||A.isData3DTexture,bt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Xt=$.get(A),gs=$.get(B),It=$.get(Xt.__renderTarget),xs=$.get(gs.__renderTarget);M.bindFramebuffer(U.READ_FRAMEBUFFER,It.__webglFramebuffer),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,xs.__webglFramebuffer);for(let Er=0;Er<Ue;Er++)wr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(A).__webglTexture,K,ct+Er),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(B).__webglTexture,Ce,Zt+Er)),U.blitFramebuffer(Be,it,De,Ae,Fe,_t,De,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||$.has(A)){let Xt=$.get(A),gs=$.get(B);M.bindFramebuffer(U.READ_FRAMEBUFFER,D),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let It=0;It<Ue;It++)wr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,K,ct+It):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,K),bt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gs.__webglTexture,Ce,Zt+It):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gs.__webglTexture,Ce),K!==0?U.blitFramebuffer(Be,it,De,Ae,Fe,_t,De,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):bt?U.copyTexSubImage3D(Le,Ce,Fe,_t,Zt+It,Be,it,De,Ae):U.copyTexSubImage2D(Le,Ce,Fe,_t,Be,it,De,Ae);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bt?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Le,Ce,Fe,_t,Zt,De,Ae,Ue,Et,pn,Dt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,Ce,Fe,_t,Zt,De,Ae,Ue,Et,Dt.data):U.texSubImage3D(Le,Ce,Fe,_t,Zt,De,Ae,Ue,Et,pn,Dt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,Fe,_t,De,Ae,Et,pn,Dt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,Fe,_t,Dt.width,Dt.height,Et,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,Fe,_t,De,Ae,Et,pn,Dt);M.pixelStorei(U.UNPACK_ROW_LENGTH,Tn),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht),M.pixelStorei(U.UNPACK_SKIP_PIXELS,ti),M.pixelStorei(U.UNPACK_SKIP_ROWS,Ri),M.pixelStorei(U.UNPACK_SKIP_IMAGES,ms),Ce===0&&B.generateMipmaps&&U.generateMipmap(Le),M.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?te.setTextureCube(A,0):A.isData3DTexture?te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?te.setTexture2DArray(A,0):te.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){J=0,X=0,G=null,M.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Qa={};zo(Qa,{FONT:()=>Eo,atlas:()=>bb,begin:()=>hd,bill:()=>ku,buildAtlas:()=>cd,flush:()=>fd,num:()=>ja,quads:()=>ld,rect:()=>Eb,rr:()=>kn,setCover:()=>ud,spr:()=>wt,sprite:()=>Sb,text:()=>Os});var Rt=typeof wx!="undefined"&&typeof GameGlobal!="undefined",td=Rt?"":typeof location!="undefined"?location.pathname.replace(/[^/]*$/,""):"",hs=!Rt&&typeof window!="undefined"?window.__ASSETS:null,lg=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},vb={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp"},mr=(()=>{if(Rt)try{let e=typeof wx.getLaunchOptionsSync=="function"&&wx.getLaunchOptionsSync();return e&&e.query||{}}catch(e){return{}}let i={};return new URLSearchParams(location.search).forEach((e,t)=>{i[t]=e}),i})(),bo=(i,...e)=>{try{return Rt&&typeof wx[i]=="function"&&wx[i](...e)||null}catch(t){return null}},us=(...i)=>i.find(e=>typeof e=="number"&&Number.isFinite(e)&&e>0),Za=null;function Iu(){if(Za)return Za;if(Rt){let i=bo("getWindowInfo")||{},e=bo("getSystemInfoSync")||{},t=bo("getDeviceInfo")||{},n=GameGlobal.__mainCanvas,s=us(i.pixelRatio,e.pixelRatio)||2,r=us(i.windowWidth,e.windowWidth,e.screenWidth)||(n&&us(n.width)?n.width/s:375),o=us(i.windowHeight,e.windowHeight,e.screenHeight)||(n&&us(n.height)?n.height/s:812),a=i.safeArea&&us(i.safeArea.top)||e.safeArea&&us(e.safeArea.top),c=bo("getMenuButtonBoundingClientRect");return(!c||!us(c.bottom))&&(c=null),Za={w:r,h:o,dpr:s,platform:t.platform||e.platform||"unknown",model:t.model||e.model||"",menu:c,safeTop:a||us(i.statusBarHeight,e.statusBarHeight)||0},console.log("[flow] sysinfo "+JSON.stringify(Za)),Za}return{w:innerWidth,h:innerHeight,dpr:devicePixelRatio||1,platform:"browser",model:navigator.userAgent,menu:null,safeTop:0}}var Bn=null;function Pu(){return Bn||(Rt?Bn=GameGlobal.__mainCanvas||wx.createCanvas():(Bn=document.createElement("canvas"),Object.assign(Bn.style,{position:"fixed",left:"0",top:"0",width:"100%",height:"100%",display:"block",touchAction:"none"}),document.body.appendChild(Bn)),Bn.addEventListener||(Bn.addEventListener=()=>{}),Bn.removeEventListener||(Bn.removeEventListener=()=>{}),Bn.style||(Bn.style={}),Bn)}function Si(i,e){Rt&&!Bn&&Pu();let t=Rt?wx.createCanvas():document.createElement("canvas");return t.width=i,t.height=e,t.addEventListener||(t.addEventListener=()=>{}),t}function To(i){return new Promise((e,t)=>{let n=Rt?wx.createImage():new Image;n.onload=()=>e(n),n.onerror=s=>t(new Error("image "+i+" "+(s&&s.errMsg||""))),n.src=hs&&hs[i]?"data:"+(vb[i.split(".").pop()]||"image/png")+";base64,"+hs[i]:td+i})}function Ka(i){return Rt?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,success:n=>e(n.data),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):hs&&hs[i]?Promise.resolve(lg(hs[i])):fetch(td+i).then(e=>{if(!e.ok)throw new Error("fetch "+i+" "+e.status);return e.arrayBuffer()})}function nd(i){return Rt?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,encoding:"utf8",success:n=>e(JSON.parse(n.data)),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):hs&&hs[i]?Promise.resolve(JSON.parse(new TextDecoder().decode(lg(hs[i])))):fetch(td+i).then(e=>e.json())}function cg(i,e,t){let n=o=>({id:o.identifier,x:o.clientX,y:o.clientY});if(Rt){wx.onTouchStart(o=>{for(let a of o.changedTouches)i(n(a))}),wx.onTouchMove(o=>{for(let a of o.changedTouches)e(n(a))}),wx.onTouchEnd(o=>{for(let a of o.changedTouches)t(n(a))}),wx.onTouchCancel(o=>{for(let a of o.changedTouches)t(n(a))});return}let s=Pu(),r=o=>({id:o.pointerId,x:o.clientX,y:o.clientY});s.addEventListener("pointerdown",o=>{try{s.setPointerCapture(o.pointerId)}catch(a){}i(r(o))}),s.addEventListener("pointermove",o=>e(r(o))),s.addEventListener("pointerup",o=>t(r(o))),s.addEventListener("pointercancel",o=>t(r(o)))}var id=i=>Rt?requestAnimationFrame(i):mr.raf==="timer"?setTimeout(()=>i(performance.now()),16):window.requestAnimationFrame(i),Ja=()=>typeof performance!="undefined"&&performance.now?performance.now():Date.now();function ug(){try{if(Rt)return wx.createWebAudioContext?wx.createWebAudioContext():null;let i=window.AudioContext||window.webkitAudioContext;return i?new i:null}catch(i){return console.warn("audio ctx",i),null}}function Lu(i,e){if(Rt){bo("onShow",i),bo("onHide",e);return}document.addEventListener("visibilitychange",()=>document.hidden?e():i())}var yb=Ja(),rg=new Set;function nn(i,e=1,t=!0){if(!(t&&rg.has(i))){rg.add(i);try{Rt&&wx.reportGameEvent&&wx.reportGameEvent({eventId:i,costTime:Math.round(Ja()-yb),result:e})}catch(n){}}}var Qf=[30,60,70,80,90,100,110,120],ed=0;function hg(i){for(;ed<Qf.length&&i>=Qf[ed];){let e=Qf[ed++];console.log("[flow] time "+e+"s \u2192 "+(3e3+e)+" t="+i.toFixed(1)),nn(3e3+e)}}var sd=()=>typeof window!="undefined"&&window.super_html||null,fg=()=>{try{Rt&&wx.notifyMiniProgramPlayableStatus&&wx.notifyMiniProgramPlayableStatus({isEnd:!0})}catch(i){}},og=!1;function rd(){if(!og){og=!0,console.log("game end");try{let i=sd();i&&i.game_end&&i.game_end()}catch(i){}}}function $a(){if(console.log("# playable_controller download: "+(typeof window!="undefined"&&window.super_html_channel||"common")+" #"),nn(1012,1,!1),Rt){fg();return}try{let i=sd();i&&i.download&&i.download()}catch(i){}}var ag=!1;function od(){if(!ag){if(ag=!0,console.log("# playable_controller download: auto #"),Rt){fg();return}try{let i=sd();i&&i.download&&i.download()}catch(i){}rd()}}var xg=null,Eo='"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';function kn(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Os(i,e,t,n,{size:s=40,fill:r="#fff",stroke:o="#222",lw:a=7,align:c="center",alpha:l=1,weight:u=900}={}){i.save(),i.globalAlpha=l,i.font=`${u} ${s}px ${Eo}`,i.textAlign=c,i.textBaseline="middle",i.lineJoin="round",a>0&&(i.lineWidth=a,i.strokeStyle=o,i.strokeText(e,t,n)),i.fillStyle=r,i.fillText(e,t,n),i.restore()}function ku(i,e,t,n){i.save(),i.translate(e,t),i.lineJoin="round";let s=n*2,r=n*1.15;for(let[o,a,c]of[[n*.12,n*.12,"#2e9a3a"],[0,0,"#56d25c"]])kn(i,-s/2+o,-r/2+a,s,r,n*.16),i.fillStyle=c,i.fill(),i.lineWidth=n*.1,i.strokeStyle="#1b5e22",i.stroke();kn(i,-s/2+n*.22,-r/2+n*.2,s-n*.44,r-n*.4,n*.1),i.lineWidth=n*.07,i.strokeStyle="rgba(25,100,35,0.8)",i.stroke(),i.beginPath(),i.ellipse(0,0,n*.3,n*.3,0,0,7),i.fillStyle="#2f9e3c",i.fill(),i.fillStyle="#f3f6ea",i.fillRect(-n*.12,-r/2-n*.02,n*.24,r+n*.04),i.restore()}function Mb(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n);for(let[s,r]of[[0,8],[3,0],[-2,-8]])ku(i,s,r,22);i.restore()}function dg(i,e,t,n,s){kn(i,-e/2,-t/2+6,e,t,t/2),i.fillStyle="#1f7a17",i.fill(),kn(i,-e/2,-t/2,e,t,t/2);let r=i.createLinearGradient(0,-t/2,0,t/2);r.addColorStop(0,"#8ef05a"),r.addColorStop(1,"#2fb52a"),i.fillStyle=r,i.fill(),i.lineWidth=4,i.strokeStyle="#ffffff",i.stroke(),Os(i,n,0,2,{size:s,fill:"#ffffff",stroke:"#1d6e15",lw:7})}function pg(i,e=1){i.save(),i.rotate(-.35),i.scale(e,e),i.fillStyle="#ffffff",i.strokeStyle="#1d2a44",i.lineWidth=6,i.lineJoin="round",i.beginPath(),i.moveTo(-10,0),i.lineTo(-10,-70),i.quadraticCurveTo(0,-84,10,-70),i.lineTo(10,-20),i.lineTo(30,-24),i.quadraticCurveTo(44,-22,44,-8),i.lineTo(44,40),i.quadraticCurveTo(40,74,6,78),i.lineTo(-18,78),i.quadraticCurveTo(-40,66,-44,40),i.lineTo(-48,8),i.quadraticCurveTo(-46,-6,-30,-2),i.lineTo(-10,6),i.closePath(),i.fill(),i.stroke(),i.restore()}function mg(i,e,t,n){n&&(i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,e*1.34,Math.PI*.64,Math.PI*2.36),i.lineTo(0,e*1.62),i.closePath(),i.fill(),i.lineWidth=2.5,i.strokeStyle="rgba(60,60,70,0.45)",i.stroke());let s=i.createLinearGradient(0,-e,0,e);if(t==="angry"?(s.addColorStop(0,"#ffc93e"),s.addColorStop(.5,"#ff9324"),s.addColorStop(1,"#ef4a1b")):(s.addColorStop(0,"#fff176"),s.addColorStop(.55,"#ffd23f"),s.addColorStop(1,"#f5a623")),i.fillStyle=s,i.beginPath(),i.arc(0,0,e,0,7),i.fill(),i.lineWidth=e*.07,i.strokeStyle=t==="angry"?"rgba(150,40,10,0.55)":"rgba(160,90,10,0.55)",i.stroke(),i.fillStyle="rgba(255,255,255,0.38)",i.beginPath(),i.ellipse(-e*.3,-e*.62,e*.32,e*.14,-.25,0,7),i.fill(),i.strokeStyle="#4a1a08",i.fillStyle="#4a1a08",i.lineCap="round",i.lineWidth=e*.15,t==="angry"){i.beginPath(),i.moveTo(-e*.66,-e*.36),i.lineTo(-e*.14,-e*.12),i.moveTo(e*.66,-e*.36),i.lineTo(e*.14,-e*.12),i.stroke();for(let r of[-1,1])i.beginPath(),i.ellipse(r*e*.3,e*.08,e*.1,e*.15,0,0,7),i.fill();i.lineWidth=e*.12,i.beginPath(),i.arc(0,e*.72,e*.34,-Math.PI*.8,-Math.PI*.2),i.stroke()}else if(t==="smile"){for(let r of[-1,1])i.beginPath(),i.arc(r*e*.32,-e*.12,e*.16,Math.PI*1.1,Math.PI*1.9),i.stroke();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.5,e*.15),i.quadraticCurveTo(0,e*.95,e*.5,e*.15),i.closePath(),i.fill()}else{i.fillStyle="#ff3b5c";for(let r of[-1,1])i.save(),i.translate(r*e*.34,-e*.1),i.scale(e*.017,e*.017),i.beginPath(),i.moveTo(0,6),i.bezierCurveTo(-14,-4,-8,-16,0,-8),i.bezierCurveTo(8,-16,14,-4,0,6),i.fill(),i.restore();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.42,e*.22),i.quadraticCurveTo(0,e*.85,e*.42,e*.22),i.closePath(),i.fill()}}function gg(i){i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,30,0,7),i.fill(),i.fillStyle="#3ccf3c",i.beginPath(),i.arc(0,0,25,0,7),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=7,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(-11,1),i.lineTo(-3,9),i.lineTo(12,-8),i.stroke()}var Wi={},fs=null,Du=2048,Nu=2048,Sb=i=>Wi[i],bb=()=>fs,ld=()=>Ao;function Tb(i){try{let e=i.width,t=i.height,n=Si(e,t),s=n.getContext("2d");s.drawImage(i,0,0);let r=s.getImageData(0,0,e,t).data,o=e,a=t,c=-1,l=-1;for(let u=0;u<t;u++)for(let h=0;h<e;h++)r[(u*e+h)*4+3]>20&&(h<o&&(o=h),h>c&&(c=h),u<a&&(a=u),u>l&&(l=u));if(c>=o)return[o,a,c-o+1,l-a+1]}catch(e){console.warn("alphaBox",e)}return[0,0,i.width,i.height]}function cd({W:i,H:e,logo:t,bubIcon:n,packIcon:s,coverImg:r,renderer:o,extra:a}){xg=o,n=n||s;let c=[],l=(x,S,_)=>c.push({key:x,b:S,draw:_}),u={w:300,h:300*t.height/t.width};l("white",[0,0,8,8],x=>{x.fillStyle="#fff",x.fillRect(-2,-2,12,12)}),l("black",[0,0,8,8],x=>{x.fillStyle="#000",x.fillRect(-2,-2,12,12)}),l("logo",[-24,-24,u.w+36,u.h+36],x=>{x.save(),x.shadowColor="rgba(0,0,0,0.6)",x.shadowOffsetX=x.shadowOffsetY=3,x.shadowBlur=5,x.drawImage(t,0,0,u.w,u.h),x.restore()});{let[x,S,_,w]=Tb(t),b=560,E=b*w/_;l("logoBig",[-b/2-30,-E/2-30,b/2+30,E/2+40],v=>{v.save(),v.shadowColor="rgba(0,0,0,0.5)",v.shadowOffsetY=4,v.shadowBlur=12,v.drawImage(t,x,S,_,w,-b/2,-E/2,b,E),v.restore()})}{let S=600*t.height/t.width;l("logoLoad",[-600/2-30,-S/2-30,600/2+30,S/2+40],_=>{_.save(),_.shadowColor="rgba(0,0,0,0.5)",_.shadowOffsetY=4,_.shadowBlur=14,_.drawImage(t,-600/2,-S/2,600,S),_.restore()})}l("btnTop",[-158,-65,158,71],x=>dg(x,268,82,"\u7ACB\u5373\u4F53\u9A8C",40)),l("btnEnd",[-324,-99,324,105],x=>dg(x,600,150,"\u7ACB\u5373\u4F53\u9A8C",66)),l("hudBg",[-90,-90,274,90],x=>{kn(x,0,-30,250,60,20),x.fillStyle="rgba(40,44,58,0.55)",x.fill(),Mb(x,4,0,1.45)}),l("check",[-44,-44,44,44],gg),l("bub",[-48,-48,48,60],x=>{x.fillStyle="#ffffff",x.beginPath(),x.arc(0,0,33,Math.PI*.62,Math.PI*2.38),x.lineTo(0,46),x.closePath(),x.fill(),x.lineWidth=2.5,x.strokeStyle="rgba(60,60,70,0.5)",x.stroke()}),l("bubFill",[-30,-30,30,30],x=>{x.fillStyle="#4fd34f",x.beginPath(),x.arc(0,0,29,0,7),x.fill()}),l("bubIcon",[-30,-30,30,30],x=>{n&&x.drawImage(n,-30,-30,60,60)});for(let[x,S,_]of[["ang0","angry",0],["ang1","angry",1],["smile1","smile",1],["heart1","heart",1]])l(x,[-58,-54,58,64],w=>mg(w,32,S,_));let h=1.35,f=e-510;l("tutLine",[-170*h-30,-30,170*h+30,30],x=>{x.strokeStyle="rgba(255,255,255,0.75)",x.lineWidth=10*h,x.lineCap="round",x.setLineDash([2,22*h]),x.beginPath(),x.moveTo(-170*h,0),x.lineTo(170*h,0),x.stroke(),x.setLineDash([])}),l("tutText",[-330,-90,330,90],x=>Os(x,"\u8F7B\u5212\u79FB\u52A8",0,0,{size:Math.round(64*h),fill:"#ffffff",stroke:"#1d2a44",lw:Math.round(10*h)})),l("hand",[-150,-170,150,170],x=>pg(x,h)),l("joyBase",[-120,-120,120,120],x=>{x.fillStyle="rgba(255,255,255,0.22)",x.strokeStyle="rgba(255,255,255,0.7)",x.lineWidth=6,x.beginPath(),x.arc(0,0,104,0,7),x.fill(),x.stroke()}),l("joyKnob",[-60,-60,60,60],x=>{x.fillStyle="rgba(255,255,255,0.8)",x.beginPath(),x.arc(0,0,48,0,7),x.fill()}),l("full",[-110,-46,110,46],x=>{kn(x,-96,-34,192,68,34),x.fillStyle="rgba(214,40,30,0.92)",x.fill(),x.lineWidth=4,x.strokeStyle="#fff",x.stroke(),Os(x,"\u6EE1\u4E86",0,2,{size:40,fill:"#fff",stroke:"#7a120a",lw:6})});for(let x=1;x<=5;x++)l("midTip"+x,[-280,-40,280,40],S=>Os(S,x+" \u79D2\u540E\u7EE7\u7EED\u6E38\u620F",0,0,{size:44,fill:"#fff",stroke:"rgba(0,0,0,0.6)",lw:7,weight:700}));l("loading",[-140,-40,140,40],x=>Os(x,"\u52A0\u8F7D\u4E2D",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("pct",[-30,-40,40,40],x=>Os(x,"%",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("barBg",[-4,-4,724,20],x=>{kn(x,0,0,720,16,8),x.fillStyle="rgba(255,255,255,0.18)",x.fill(),x.lineWidth=2,x.strokeStyle="rgba(255,255,255,0.35)",x.stroke()}),l("barFill",[0,0,16,16],x=>{let S=x.createLinearGradient(0,0,16,0);S.addColorStop(0,"#7fd8ff"),S.addColorStop(1,"#ffffff"),x.fillStyle=S,x.fillRect(-2,-2,20,20)}),l("snow",[-8,-8,8,8],x=>{let S=x.createRadialGradient(0,0,0,0,0,7);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=S,x.beginPath(),x.arc(0,0,7,0,7),x.fill()});for(let[x,S,_,w,b]of[["a",46,7,"#2c2f3a","#ffffff"],["r",46,7,"#2c2f3a","#ff4a3a"],["p",40,6,"rgba(0,0,0,0.55)","#ffffff"]])for(let E of"0123456789")l(x+E,[-_-6,-S-_,S*.8+_,S+_],v=>{v.font=`900 ${S}px ${Eo}`,v.textAlign="left",v.textBaseline="middle",v.lineJoin="round",v.lineWidth=_,v.strokeStyle=w,v.strokeText(E,0,0),v.fillStyle=b,v.fillText(E,0,0)});a&&a(l,{rr:kn,text:Os,bill:ku,face:mg,check:gg,hand:pg,FONT:Eo,W:i,H:e});let d=Si(Du,Nu),p=d.getContext("2d"),y=2,g=2,m=0;for(let x of c){let S=Math.ceil(x.b[2]-x.b[0])+2,_=Math.ceil(x.b[3]-x.b[1])+2;if(y+S>Du&&(y=2,g+=m+2,m=0),g+_>Nu){console.warn("ui atlas full",x.key);break}p.save(),p.beginPath(),p.rect(y,g,S,_),p.clip(),p.translate(y+1-x.b[0],g+1-x.b[1]),x.draw(p),p.restore(),Wi[x.key]={u0:(y+1)/Du,v0:(g+1)/Nu,u1:(y+1+x.b[2]-x.b[0])/Du,v1:(g+1+x.b[3]-x.b[1])/Nu,b:x.b},y+=S+2,m=Math.max(m,_)}p.font=`900 46px ${Eo}`;for(let x of"0123456789")Wi["a"+x].adv=Wi["r"+x].adv=p.measureText(x).width;p.font=`900 40px ${Eo}`;for(let x of"0123456789")Wi["p"+x].adv=p.measureText(x).width;return fs=new Lt(d),fs.colorSpace=pt,fs.premultiplyAlpha=!0,fs.flipY=!1,fs.generateMipmaps=!1,fs.minFilter=Pt,fs.needsUpdate=!0,wb(i,e,r),{LOGO:u}}var wo=1600,Fs,ad,Uu,_g,Fu,Ou,Bu,Ao=0,gr;function wb(i,e,t){Fs=new tt,Fu=new ut(new Float32Array(wo*4*2),2).setUsage(Rn),Ou=new ut(new Float32Array(wo*4*2),2).setUsage(Rn),Bu=new ut(new Float32Array(wo*4),1).setUsage(Rn),Fs.setAttribute("position",Fu),Fs.setAttribute("uv",Ou),Fs.setAttribute("aA",Bu);let n=new Uint16Array(wo*6);for(let r=0;r<wo;r++)n.set([r*4,r*4+1,r*4+2,r*4,r*4+2,r*4+3],r*6);Fs.setIndex(new ut(n,1)),Fs.boundingSphere=new $t(new I,1e9);let s=new St({uniforms:{t:{value:fs},uWH:{value:new le(i,e)}},vertexShader:"attribute float aA; varying vec2 vU; varying float vA; uniform vec2 uWH; void main(){ vU = uv; vA = aA; gl_Position = vec4(position.x / uWH.x * 2.0 - 1.0, 1.0 - position.y / uWH.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying float vA; void main(){ gl_FragColor = texture2D(t, vU) * vA; }",transparent:!0,side:Bt,depthTest:!1,depthWrite:!1,blending:Dc,blendSrc:Ua,blendDst:po,blendSrcAlpha:Ua,blendDstAlpha:po});if(ad=new Xe(Fs,s),ad.frustumCulled=!1,Uu=new Di,Uu.add(ad),_g=new Fn(-1,1,1,-1,-1,1),t){let r=new Lt(t);r.colorSpace=pt,r.needsUpdate=!0;let o=t.width/t.height,a=i/e,c=o>a?a/o:1,l=o>a?1:o/a,u=new _n(2,2),h=u.attributes.uv;for(let f=0;f<h.count;f++)h.setXY(f,.5+(h.getX(f)-.5)*c,.5+(h.getY(f)-.5)*l);gr=new Xe(u,new St({uniforms:{t:{value:r},uA:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA; varying vec2 vU; void main(){ gl_FragColor = vec4(texture2D(t, vU).rgb, uA); }",transparent:!0,depthTest:!1,depthWrite:!1})),gr.frustumCulled=!1,gr.renderOrder=-1,Uu.add(gr)}}function ud(i){gr&&(gr.visible=i>.003,gr.material.uniforms.uA.value=i)}function wt(i,e,t,n={}){var _,w,b,E,v;let s=Wi[i];if(!s||Ao>=wo)return;let r=(_=n.a)!=null?_:1;if(r<=.003)return;let o=(b=(w=n.sx)!=null?w:n.s)!=null?b:1,a=(v=(E=n.sy)!=null?E:n.s)!=null?v:1,[c,l,u,h]=s.b,f=s.v0;if(n.w!==void 0){let T=n.w/(u-c),C=n.h/(h-l);c*=T,u*=T,l*=C,h*=C}if(n.crop!==void 0){let T=Math.max(0,Math.min(1,n.crop)),C=h-(h-l)*T;f=s.v1-(s.v1-s.v0)*T,l=C}let d=Math.cos(n.rot||0),p=Math.sin(n.rot||0),y=Fu.array,g=Ou.array,m=Bu.array,x=Ao*4,S=[[c,l,s.u0,f],[u,l,s.u1,f],[u,h,s.u1,s.v1],[c,h,s.u0,s.v1]];for(let T=0;T<4;T++){let[C,P,L,F]=S[T],D=C*o,k=P*a;y[(x+T)*2]=e+D*d-k*p,y[(x+T)*2+1]=t+D*p+k*d,g[(x+T)*2]=L,g[(x+T)*2+1]=F,m[x+T]=r}Ao++}function Eb(i,e,t,n,s){wt("white",i,e,{w:t,h:n,a:s})}function ja(i,e,t,{set:n="a",align:s="right",sc:r=1,a:o=1}={}){i=String(i);let a=0;for(let l of i)a+=(Wi[n+l]?Wi[n+l].adv:20)*r;let c=s==="right"?e-a:s==="center"?e-a/2:e;for(let l of i)wt(n+l,c,t,{s:r,a:o}),c+=(Wi[n+l]?Wi[n+l].adv:20)*r;return a}function hd(){Ao=0}function fd(){Fu.needsUpdate=Ou.needsUpdate=Bu.needsUpdate=!0,Fs.setDrawRange(0,Ao*6),xg.render(Uu,_g)}function dd(i,e){if(e===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_o||e===Ga){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_o)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function vg(i){let e=new Map,t=new Map,n=i.clone();return yg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function yg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)yg(i.children[n],e.children[n],t)}var zu=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Hu(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hu(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=cs.extractUrlBase(e);o=cs.resolveURL(l,this.path)}else o=cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new uo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wg){try{o[at.KHR_BINARY_GLTF]=new Nd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case at.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ud(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[h]=new Fd;break;case at.KHR_MESH_QUANTIZATION:o[h]=new Od;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ab(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],En);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ki(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new La(u),l.distance=h;break;case"spot":l=new Pa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},_d=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],En),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],En),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pt)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pd=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ld=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Dd=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==li.TRIANGLES&&l.mode!==li.TRIANGLE_STRIP&&l.mode!==li.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let y=new Ze,g=new I,m=new Gt,x=new I(1,1,1),S=new _i(p.geometry,p.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),S.setMatrixAt(w,y.compose(g,m,x));let _=null;for(let w in c)if(w==="_COLOR_0"){let b=c[w];S.instanceColor=new xi(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let E=S.geometry;_=new tt,_.name=E.name;for(let v in E.attributes)_.setAttribute(v,E.attributes[v]);for(let v in E.morphAttributes)_.morphAttributes[v]=E.morphAttributes[v];E.index!==null&&_.setIndex(E.index),_.morphTargetsRelative=E.morphTargetsRelative;for(let v of E.groups)_.addGroup(v.start,v.count,v.materialIndex);E.boundingBox!==null&&(_.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(_.boundingSphere=E.boundingSphere.clone()),_.drawRange.start=E.drawRange.start,_.drawRange.count=E.drawRange.count,_.userData=Object.assign({},E.userData),S.geometry=_}let b=c[w];_.setAttribute(w,new xi(b.array,b.itemSize,b.normalized))}Mt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},wg="glTF",el=12,Mg={JSON:1313821514,BIN:5130562},Nd=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-el,r=new DataView(e,el),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Mg.JSON){let l=new Uint8Array(e,el+o,a);this.content=n.decode(l)}else if(c===Mg.BIN){let l=el+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=kd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=kd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Ro[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],g=c[p];g!==void 0&&(y.normalized=g)}h(d)},a,l,En,f)})})}},Fd=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Od=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Vu=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,y=p-l,g=-2*d+3*f,m=d-f,x=1-g,S=m-f+h;for(let _=0;_!==a;_++){let w=o[y+_+a],b=o[y+_+c]*u,E=o[p+_+a],v=o[p+_]*u;r[_]=x*w+S*b+g*E+m*v}return r}},Rb=new Gt,Bd=class extends Vu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Rb.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sg={9728:Vt,9729:Pt,9984:Oc,9985:mo,9986:fr,9987:Zn},bg={33071:ii,33648:Zr,10497:Ts},pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cb={CUBICSPLINE:void 0,LINEAR:Js,STEP:Ks},md={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ib(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Lb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Db(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gd(t.attributes):e=i.indices+":"+gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gd(i.targets[n]);return e}function gd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ub=new Ze,Hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new Ca(this.options.manager):this.textureLoader=new Da(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xr(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pd[s.type],a=Ro[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ut(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=pd[s.type],l=Ro[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==h){let m=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(x);S||(y=new l(a,m*d,s.count*d/u),S=new js(y,d/u),t.cache.add(x,S)),g=new ws(S,c,f%d/u,p)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),g=new ut(y,c,p);if(s.sparse!==void 0){let m=pd.SCALAR,x=Ro[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new x(o[1],S,s.sparse.count*m),b=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new ut(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,v=w.length;E<v;E++){let T=w[E];if(g.setX(T,b[E*c]),c>=2&&g.setY(T,b[E*c+1]),c>=3&&g.setZ(T,b[E*c+2]),c>=4&&g.setW(T,b[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sg[f.magFilter]||Pt,u.minFilter=Sg[f.minFilter]||Zn,u.wrapS=bg[f.wrapS]||Ts,u.wrapT=bg[f.wrapT]||Ts,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let g=new Lt(y);g.needsUpdate=!0,f(g)}),t.load(cs.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Xi(h,o),h.userData.mimeType=o.mimeType||Nb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new io,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new no,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let h=s[at.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],En),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);let u=r.alphaMode||md.OPAQUE;if(u===md.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===md.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],En)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&xr(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Tg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Db(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Tg(new tt,l,t),l.mode===li.TRIANGLE_STRIP?f=f.then(d=>dd(d,Ga)):l.mode===li.TRIANGLE_FAN&&(f=f.then(d=>dd(d,_o))),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Ib(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],g=o[d],m,x=l[d];if(g.mode===li.TRIANGLES||g.mode===li.TRIANGLE_STRIP||g.mode===li.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&_?new ca(y,x):new Xe(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===li.LINES)m=new ha(y,x);else if(g.mode===li.LINE_STRIP)m=new tr(y,x);else if(g.mode===li.LINE_LOOP)m=new fa(y,x);else if(g.mode===li.POINTS)m=new nr(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Lb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xi(m,r),g.extensions&&xr(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&xr(s,h[0],r),h[0];let f=new Ht;r.extensions&&xr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Af.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Fn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ua(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],y=d.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],y=h[3],g=h[4],m=[];for(let S=0,_=f.length;S<_;S++){let w=f[S],b=d[S],E=p[S],v=y[S],T=g[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,b,E,v,T);if(C)for(let P=0;P<C.length;P++)m.push(C[P])}let x=new Ra(r,void 0,m);return Xi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ub)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new eo:l.length>1?u=new Ht:l.length===1?u=l[0]:u=new Mt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&xr(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&xr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(vg(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof ln||f instanceof Lt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Bs[r.path]===Bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Bs[r.path]){case Bs.weights:u=os;break;case Bs.rotation:u=as;break;case Bs.translation:case Bs.scale:u=Is;break;default:switch(n.itemSize){case 1:u=os;break;case 2:case 3:default:u=Is;break}break}let h=s.interpolation!==void 0?Cb[s.interpolation]:Js,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let y=new u(c[d]+"."+Bs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof as?Bd:Vu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fb(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=zd(Ro[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=zd(Ro[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new $t;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=kd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Xi(i,e),Fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Pb(i,e.targets,t):i})}var Ob=null,Eg=i=>{Ob=i};var a3=new zu;function Ag(){return{id:null,x:0,y:0,dx:0,dy:0,vx:0,vz:0,start(i,e,t){this.id=i,this.x=e,this.y=t},move(i,e,{R:t,U:n}){let s=i-this.x,r=e-this.y,o=Math.hypot(s,r),a=o>36?36/o:1;if(this.dx=s*a,this.dy=r*a,o>36&&(this.x=i-this.dx,this.y=e-this.dy),o===0){this.vx=this.vz=0;return}let c=t[0]*n[2]-t[2]*n[0],l=(s*n[2]+r*t[2])/c,u=(-r*t[0]-s*n[0])/c,f=Math.sqrt(Math.min(1,o/36))/Math.hypot(l,u);this.vx=l*f,this.vz=u*f},reset(){this.id=null,this.dx=this.dy=this.vx=this.vz=0}}}function Rg(i,e,t,n,s){!e.vx&&!e.vz||(i.heading=Math.atan2(e.vx,e.vz),s(i,e.vx*t,e.vz*t,n))}var Gu=i=>Math.min(1,Math.max(0,i)),Cn=(i,e,t)=>Math.min(t,Math.max(e,i)),bi=(i,e,t)=>i+(e-i)*t,lt=i=>(i=Gu(i),i*i*(3-2*i)),ks=i=>{i=Gu(i);let e=1.7;return 1+(e+1)*(i-1)**3+e*(i-1)**2};var fn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},In=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),tl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Cg=(i,e,t)=>i+tl(e-i)*t;function _r(i,e,t,n){return bi(i,e,1-Math.exp(-t*n))}function Ig({W:i,H:e,at:t=60,dur:n=5}){let s={x:i/2,y:e*.55,w:600,h:150},r={at:t,dur:n,on:!1,done:!1,t0:0,closeT:-9},o=(a,c)=>{r.on=!1,r.done=!0,r.closeT=c,console.log("[flow] mid close "+a),a==="timeout"&&nn(3201)};return r.check=(a,c,l)=>r.done||r.on||l||a<t?!1:(r.on=!0,r.t0=c,console.log("[flow] mid open t="+a.toFixed(1)),nn(3200),!0),r.update=a=>{r.on&&a-r.t0>=n&&o("timeout",a)},r.touch=(a,c,l)=>r.on?(l-r.t0>.4&&Math.abs(a-s.x)<=s.w/2+10&&Math.abs(c-s.y)<=s.h/2+10&&($a(),o("click",l)),!0):!1,r.draw=a=>{if(!r.on){let y=1-lt((a-r.closeT)/.2);y>.01&&wt("black",0,0,{w:i,h:e,a:.55*y});return}let c=a-r.t0,l=lt(c/.25),u=ks((c-.1)/.45),h=ks((c-.3)/.45);wt("black",0,0,{w:i,h:e,a:.55*l}),u>.01&&wt("logoBig",i/2,e*.4,{s:u}),h>.01&&wt("btnEnd",s.x,s.y,{s:h*(1+.05*Math.sin(c*6))});let f=Math.max(0,n-c),d=Math.min(Math.ceil(n),Math.max(1,Math.ceil(f))),p=lt((c-.3)/.3);wt("midTip"+d,i/2,e*.65,{a:p})},r}var Ut=null,Wd=null,Co=null,Xd=null,Lg={},Po=null,nl=null,Io=null,Bb=!1,Vd={},Gd=i=>new Promise((e,t)=>{try{let n=Ut.decodeAudioData(i,e,t);n&&n.then&&n.then(e,t)}catch(n){t(n)}}),Pg=5e3,Wu=null,Dg=!1;function Ng(i="assets/audio/"){let e=kb(i).catch(t=>console.warn("audio",t));return Promise.race([e,new Promise(t=>setTimeout(()=>{Co||console.warn("[flow] audio not ready after "+Pg+"ms"),t()},Pg))])}async function kb(i){if(Ut=ug(),!!Ut){Po=Ut.createGain(),Po.gain.value=.9,Po.connect(Ut.destination);try{Io=await nd(i+"audio.json"),Lg=Io.clips;let[e,t,n]=await Promise.all([Ka(i+"sfx.mp3"),Ka(i+"bgm.mp3"),Ka(i+"endcard.mp3")]);await Promise.all([Gd(e).then(s=>{Wd=s}),Gd(t).then(s=>{Co=s,Wu&&qd(Wu)}),Gd(n).then(s=>{Xd=s})].map(s=>s.catch(r=>console.warn("audio decode",r))))}catch(e){console.warn("audio load",e)}Lu(()=>{try{Ut.resume&&Ut.resume()}catch(e){}},()=>{try{Ut.suspend&&Ut.suspend()}catch(e){}})}}function Ug(){try{Ut&&Ut.state==="suspended"&&Ut.resume()}catch(i){}}function dn(i,{vol:e=1,gap:t=.04,rate:n=1}={}){if(!Ut||!Wd||Bb)return;let s=Lg[i];if(!s)return;let r=Ut.currentTime;if(!(Vd[i]!==void 0&&r-Vd[i]<t)){Vd[i]=r;try{let o=Ut.createBufferSource();o.buffer=Wd,o.playbackRate.value=n;let a=Ut.createGain();a.gain.value=e,o.connect(a),a.connect(Po),o.start(0,s[0],s[1])}catch(o){}}}function qd(i=.42){if(!Dg){if(Ut&&!Co){Wu=i;return}if(!(!Ut||!Co||nl))try{let e=Ut.createBufferSource();e.buffer=Co,e.loop=!0,Io&&Io.loop&&(e.loopStart=Io.loop[0],e.loopEnd=Math.min(Co.duration,Io.loop[1]));let t=Ut.createGain();t.gain.value=i,e.connect(t),t.connect(Po),e.start(0),nl={s:e,g:t}}catch(e){}}}function Fg(){if(Dg=!0,Wu=null,!!Ut){try{nl&&(nl.g.gain.setTargetAtTime(0,Ut.currentTime,.15),nl.s.stop(Ut.currentTime+.8))}catch(i){}try{if(Xd){let i=Ut.createBufferSource();i.buffer=Xd;let e=Ut.createGain();e.gain.value=.8,i.connect(e),e.connect(Po),i.start(0)}}catch(i){}}}function Og({T:i,GM:e,world:t,stage:n}){let s=Rt?GameGlobal:window,r=Iu(),o=Ag(),a=+(mr.speed||1),c=+(mr.zoom||1),l={touching:!1,lastTouch:0,relT:0,firstTouch:1/0,auto:!1,autoT:0,ended:!1,endT:1/0,jumped:!1,joy:null},u={x:44,y:0,w:268,h:82},h=Ja(),f=()=>(Ja()-h)/1e3,d,p,y,g,m,x=!1,S=!1,_=0,w=0,b=0,E=-1,v=0,T=.05,C=0,P=1,L=[0,0,0],F=0,D=s.__dbg={UI:Qa,GM:e,world:t,flow:l,T:i,mid:()=>m,paused:!1,look:null,st:()=>({coverA:P,readyT:E,ready:x,progress:T,shown:C,gameT:b,frames:_,fps:v})},k=[];Rt&&wx.onError&&wx.onError(ce=>k.push(String(ce.message||ce).slice(0,300)));let J=Hb(t,D,k,r.platform);async function X(){var ae;nn(1001),{W:d,H:p}=t.initRenderer();let ce=p/r.h;g=Math.max(34,r.safeTop*ce+10),y={W:d,H:p,hudY:Math.max(92,(((ae=r.menu)==null?void 0:ae.bottom)||0)*ce+48),flow:l};let[z,N,ee]=await Promise.all([To("assets/ui/logo.png"),To("assets/ui/cover.jpg"),n.atlas()]),{LOGO:se}=cd({W:d,H:p,logo:z,coverImg:N,renderer:t.renderer,...ee});u.y=g+se.h+10,m=Ig({W:d,H:p,at:i.mid,dur:i.midDur}),Eg(ve=>{T=Math.max(T,.08+ve*.82)}),id(Ee),await Promise.all([n.build(),Ng()]),!S&&(me(0,!0),t.renderer.compile(t.scene,t.camera),cg(G,O,ve=>{ve.id===o.id&&Y()}),Lu(()=>{w=f()},Y),T=1,x=!0,qd())}function G(ce){Ug();let z=ce.x*d/r.w,N=ce.y*p/r.h;if(!m.touch(z,N,f())){if(l.ended){b-l.endT>.5&&$a();return}if(z>=u.x-10&&z<=u.x+u.w+10&&N>=u.y-10&&N<=u.y+u.h+10){$a();return}o.id===null&&(o.start(ce.id,z,N),l.touching=!0,l.auto=!1,l.firstTouch===1/0&&(l.firstTouch=b,nn(1004),nn(2001)))}}function O(ce){ce.id===o.id&&o.move(ce.x*d/r.w,ce.y*p/r.h,t.inputAxes)}function Y(){l.touching&&(l.lastTouch=l.relT=b),o.reset(),l.touching=!1,l.joy=null,e.input.vx=e.input.vz=0}function Q(ce){if(l.jumped)return;if(hg(ce),l.ended){ce-l.endT>=i.endJump&&(l.jumped=!0,console.log("[flow] jump t="+ce.toFixed(1)),od());return}if(ce>=Math.min(e.G.endAt,i.cap)){l.ended=e.G.ended=!0,l.endT=ce,e.input.active=!1,Y(),console.log("[flow] end t="+ce.toFixed(1)+" served="+e.G.served+" fps~"+(_/Math.max(1,ce)).toFixed(0)),nn(1011),nn(1013),Fg(),rd();return}let z=l.firstTouch!==1/0;l.touching?(l.auto=!1,l.lastTouch=l.relT=ce):l.auto||(z&&ce-l.relT<i.busyMax&&e.busy(ce)&&(l.lastTouch=ce),ce-l.lastTouch>=(z?i.idle:i.start)&&(z&&(l.autoT=ce),l.auto=!0,console.log("[flow] auto t="+ce.toFixed(2)))),l.joy=l.touching?o:null,e.input.active=!l.auto,e.input.vx=l.touching?o.vx:0,e.input.vz=l.touching?o.vz:0}function me(ce,z=!1){var je;let N=D.look||e.heroFocus(),ee=z?1:1-Math.exp(-ce*(l.auto?4.5:16));for(let q=0;q<3;q++)L[q]=bi(L[q],N[q],ee);let se=((je=N[3])!=null?je:t.VIEW_M)*c;F=z?se:bi(F,se,1-Math.exp(-ce*2.2));let[ae,ve]=t.bigPx(...L);t.setView(ae,ve,F)}function ne(ce){if(hd(),x&&P<1){if(n.draw(Math.min(b,l.endT),y),!m.on&&!l.ended){if(l.joy)wt("joyBase",o.x,o.y),wt("joyKnob",o.x+o.dx,o.y+o.dy);else if(l.auto||l.firstTouch===1/0){let z=lt((b-l.autoT)/.3),N=d/2,ee=p-510;wt("tutLine",N,ee,{a:z}),wt("hand",N+Math.sin(b/1.6*Math.PI*2)*202.5,ee+24,{a:z}),wt("tutText",N,ee+202.5,{a:z})}}if(wt("logo",28,g),wt("btnTop",u.x+u.w/2,u.y+u.h/2,{s:l.ended?1:1+.05*Math.sin(b*6)}),l.ended){let z=b-l.endT,N=ks((z-.1)/.45),ee=ks((z-.3)/.45);wt("black",0,0,{w:d,h:p,a:.55*lt(z/.25)}),N>.01&&wt("logoBig",d/2,p*.4,{s:N}),ee>.01&&wt("btnEnd",d/2,p*.55,{s:ee*(1+.05*Math.sin(z*6))})}m.draw(ce)}ud(P),P>.003&&(C=T===1?1:bi(C,Math.min(.97,T+.12),C<T?.18:.015),zb(d,p,ce,P,C)),Rt||(s.__nq=ld()),fd()}function Ee(){var z,N;if(S)return;id(Ee);let ce=f();if(!x)t.renderer.setRenderTarget(null),t.renderer.clear(),ce>25&&_e("timeout");else{if(E<0){w=E=ce,nn(1003);let{canvas:ae,renderer:ve}=t;console.log("[flow] first frame load="+ce.toFixed(2)+"s canvas="+ae.width+"x"+ae.height+" webgl2="+ve.capabilities.isWebGL2),(z=s.__ready)==null||z.call(s)}P=1-lt((ce-E-.15)/.5);let ee=Math.max(0,ce-w);w=ce,ee>0&&(v=bi(v,1/ee,.05));let se=D.paused||m.on?0:Math.min(.5,ee)*a;for(;se>1e-4;){let ae=se<.041666666666666664?se:.03333333333333333;if(se-=ae,b=Math.min(b+ae,l.ended?i.cap+i.endJump:i.cap),Q(b),m.check(b,ce,l.ended||e.G.endAt<1/0)){Y();break}l.ended||(t.U.uTime.value=b,e.update(b,ae,l.auto),me(ae))}D.paused&&D.look&&me(0,!0),m.update(ce),(N=n.beforeRender)==null||N.call(n,Math.min(b,l.endT),L,F),t.render([L[0],L[2]]),_++}if(ne(ce),x&&J(ce,d,p),!Rt&&s.__cap){let ee=s.__cap;s.__cap=null,ee(t.canvas.toDataURL("image/jpeg",.88))}}function _e(ce){S=!0,console.error("playable fail:",ce),Rt&&od()}X().catch(_e)}function zb(i,e,t,n,s){for(let c=0;c<28;c++){let l=fn(c*3.1)*i,u=.08+fn(c*5.7)*.08,h=(t*u+fn(c*1.7))%1.05*e;wt("snow",l+Math.sin(t*2.4+c)*9,h,{s:.25+fn(c*9.3)*.5,a:n*(.35+fn(c)*.5)})}wt("logoLoad",i/2,e*.31,{a:n,s:1+.04*Math.sin(t*2.4)});let r=i*.17,o=e*.52,a=Math.floor(s*100);wt("barBg",r,o,{w:i*.66,h:16,a:n}),wt("barFill",r,o,{w:Math.max(2,i*.66*s),h:16,a:n}),wt("loading",i/2-60,o+52,{a:n}),ja(a,i/2+46,o+52,{set:"p",align:"left",a:n}),wt("pct",i/2+62+String(a).length*22,o+52,{a:n})}function Hb(i,e,t,n){let s,r,o,a,c=-1;return(l,u,h)=>{var f;if(!(mr.debug!=="1"&&!(n==="devtools"&&t.length))){if(!s){s=Si(512,256),a=new Lt(s),a.colorSpace=pt;let d=new Xe(new _n(2,2),new Nt({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));d.frustumCulled=!1,d.scale.set(.46,.115*(u/h)/.5625,1),d.position.set(-.52,-.46,0),r=new Di,r.add(d),o=new Fn(-1,1,1,-1,-1,1)}if(l-c>.5){c=l;let{GM:d,flow:p}=e,{gameT:y,fps:g}=e.st(),{G:m}=d,x=s.getContext("2d");x.clearRect(0,0,512,256),x.fillStyle="rgba(0,0,0,0.55)",x.fillRect(0,0,512,256),x.font="20px monospace",x.fillStyle="#9f9",x.fillText("t="+y.toFixed(1)+" fps="+g.toFixed(0)+" auto="+ +p.auto+" end="+ +p.ended,8,26),x.fillText("unl="+Object.keys(m.unlocked||{}).join("+"),8,50),x.fillText("served="+m.served+" target="+((f=m.target)==null?void 0:f.kind),8,74),x.fillStyle="#f88",t.slice(-5).forEach((S,_)=>x.fillText(S.slice(0,44),8,105+_*30)),a.needsUpdate=!0}i.renderer.render(r,o)}}}var gt={start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,mid:60,midDur:5,endAfter:5.09,cap:115,endJump:5,speed:3.39,stride:3.85,billDisplay:27,cashArc:2.18,payGap:.049,cast:2.65,beltLength:18.55,beltBuild:1.09,beltSpeed:10.4,beltPitch:1.12,school:268},Yd=[.12,16.22],il=[-2.82,2.27],qi=[{kind:"guard1",p:[.19,-1.98],price:10},{kind:"guard2",p:[.19,-1.98],price:20},{kind:"guard3",p:[.19,-1.98],price:30},{kind:"towers",p:[3.42,3.29],price:30},{kind:"belt",p:[1.62,3.26],price:30}],Bg=[-4.42,4.39,-4.3,16.52],kg=[[-5,-3.04,-2.47,4.02],[-1.16,1.45,-5,-2.75],[3.04,5,-5,-2.91],[-5,-.97,4.43,5.8],[1.28,5,4.43,5.8],[-5,-2.86,5.8,17],[2.98,5,5.8,17]];var Qd={};zo(Qd,{G:()=>V,busy:()=>Vb,customerX:()=>Yu,customerZ:()=>Zu,engine:()=>sn,h:()=>kt,heroFocus:()=>$b,input:()=>jd,load:()=>vr,onNet:()=>ds,rawPos:()=>Ku,recoil:()=>ol,state:()=>Gb,steakPos:()=>rl,update:()=>Jb});var Ti=1e-7,Xu=(i,e,t)=>t.some(([n,s,r,o])=>i>n+Ti&&i<s-Ti&&e>r+Ti&&e<o-Ti);function Zd([i,e],t,n){if(i=Cn(i,n[0],n[1]),e=Cn(e,n[2],n[3]),!Xu(i,e,t))return[i,e];let s=[i],r=[e];for(let[c,l,u,h]of t)s.push(c,l),r.push(u,h);let o=1/0,a;for(let c of s)for(let l of r){if(c<n[0]||c>n[1]||l<n[2]||l>n[3]||Xu(c,l,t))continue;let u=(c-i)**2+(l-e)**2;u<o&&(o=u,a=[c,l])}return a}function Hg([i,e],t,n,s){let r=1,o=-1;for(let[a,c,l,u]of s){if(!t&&(i<=a+Ti||i>=c-Ti)||!n&&(e<=l+Ti||e>=u-Ti))continue;let h=t?((t>0?a:c)-i)/t:-1/0,f=n?((n>0?l:u)-e)/n:-1/0,d=Math.max(h,f,0);if(d>=r-Ti)continue;let p=t?((t>0?c:a)-i)/t:1/0,y=n?((n>0?u:l)-e)/n:1/0;d>=Math.min(p,y)-Ti||(r=d,o=h>f?0:1)}return o<0?null:{t:r,axis:o}}function Kd(i,e,t,n,s){Xu(i[0],i[1],n)&&([i[0],i[1]]=Zd(i,n,s)),e=Cn(i[0]+e,s[0],s[1])-i[0],t=Cn(i[1]+t,s[2],s[3])-i[1];for(let r=0;r<2&&(e||t);r++){let o=Hg(i,e,t,n),a=o?o.t:1;if(i[0]+=e*a,i[1]+=t*a,!o)break;e=o.axis===0?0:e*(1-a),t=o.axis===1?0:t*(1-a)}}var Vg=(i,e,t)=>!Hg(i,e[0]-i[0],e[1]-i[1],t);function zg(i,e,t,n,s){let r=[i,e];for(let[u,h,f,d]of t)for(let p of[u-s,h+s])for(let y of[f-s,d+s])p<n[0]||p>n[1]||y<n[2]||y>n[3]||Xu(p,y,t)||r.push([p,y]);let o=r.map(()=>1/0),a=[],c=[];for(o[0]=0;;){let u=-1;for(let h=0;h<r.length;h++)!c[h]&&o[h]<(u<0?1/0:o[u])&&(u=h);if(u<0)return null;if(u===1)break;c[u]=!0;for(let h=1;h<r.length;h++){if(c[h])continue;let f=o[u]+In(r[u],r[h]);f>=o[h]||!Vg(r[u],r[h],t)||(o[h]=f,a[h]=u)}}let l=[];for(let u=1;u!==0;u=a[u])l.unshift(r[u]);return l}function Gg(i,e,t,n){let s=Zd(i,t,n),r=Zd(e,t,n),o=Vg(s,r,t)?[r]:zg(s,r,t,n,.1)||zg(s,r,t,n,0)||[s];return In(i,s)>Ti&&o.unshift(s),o}function Wg(i,e,t,n){let s=0,r=0,o=Array.from({length:e},(l,u)=>i.slot(u)),a=()=>o[Math.min(i.n,e-1)]();function c(l){r--,i.n<e?i.put(l):(s++,l.kill()),n()}return{get n(){return i.n+s},get pending(){return r},receive(l,u){for(let h=0;h<u;h++)r++,t(l,{pop:!0}).goto(a,.24+h*.05,.85,c)},pop(){if(!s)return i.pop();s--;let l=i.items[i.n-1];return t(l.p,{ry:l.ry})}}}var qu=(i,e)=>[i[0],e,i[1]];function Jd(i,e,t,n=0){let s=Math.sin(i.heading),r=Math.cos(i.heading);return[i.p[0]+s*e+r*n,t,i.p[1]+r*e-s*n]}function Lo(i,e,t,n=18){let s=tl(e-i)*(1-Math.exp(-n*t));return i+Cn(s,-12*t,12*t)}function Xg(i,e,t){let n=tl(i+(e<0?Math.PI:0)),s=2.04,r=n/s;if(Math.abs(r)>=1)return{z:(Math.sign(n)*Math.PI-n)/t,lift:0,pitch:0};let o=Math.PI/(2*s),a=(1-r*r)**2;return{z:n*(o*(3-r*r)-1)/t,lift:a*(1-.65*r),pitch:a*(.54-1.26*r)}}function qg(i,e,t,n){let s={p:t.slice(),heading:0,run:0,phase:0,actT:-100,waitT:-100,wait:!1,path:[]},r=s.motion={pace:0,drive:0,turn:0,hold:0,weight:0,reach:0,dip:0,lift:0,sway:0},o={active:!0,vx:0,vz:0},a={hero:s,t:0,served:0,endAt:1/0,ended:!1,step:0,due:e[0].price,unlocked:{},flights:[],target:null,spent:0,income:0,paidAt:-1},c=()=>{s.actT=a.t},l=_=>_-s.actT<i.busyGap||s.wait&&_-s.waitT<i.busyWait;function u(_){_&&!s.wait&&(s.waitT=a.t),s.wait=!!_}let h=0;function f(_,w,b=!1){return{kind:_,p:[...w],kill(){this.dead=!0},goto(E,v,T,C){if(b){let P=h++;this.angle=P*2.4,this.spin=fn(P)*5-2.5,v+=.19+.08*fn(P+1),T=i.cashArc*(.72+.48*fn(P+2)),b=!1}else this.spin=0;return Object.assign(this,{to:E,start:this.p.slice(),duration:v,height:T,done:C,age:0}),a.flights.push(this),this}}}function d(_,w,b,E,v,T){return f(_,w).goto(typeof b=="function"?b:()=>b,E,v,T)}let p={items:[],get n(){return this.items.length},slot:_=>()=>n(s,_),put(_){this.items.push(_)},pop(){return this.items.pop()}};s.cash=Wg(p,i.billDisplay,(_,w)=>f("bill",_,w.pop),()=>{c(),dn("coin",{vol:.67,gap:.07})});function y(_,w,b,E,v,T,C){let P=a.queue.reserve(a.t+b),L=d(_,w,P.to,b,E,F=>{P.pay(a.t,F.p),a.lastSale=a.t,a.income+=T,s.cash.receive(F.p,T),C()});L.hold=v}function g(_,w){var b;a.t=_,a.queue.update(_);for(let E=a.flights.length-1;E>=0;E--){let v=a.flights[E],T=Math.min(1,(v.age+=w)/v.duration),C=v.to(),P=v.spin?T*T:T;for(let L=0;L<3;L++)v.p[L]=bi(v.start[L],C[L],P);if(v.spin){let L=4*T*(1-T)*i.cashArc*.42;v.p[0]+=L*Math.cos(v.angle),v.p[2]+=L*Math.sin(v.angle)}v.p[1]+=4*T*(1-T)*v.height,v.age>=v.duration+(v.hold||0)&&(a.flights.splice(E,1),(b=v.done)==null||b.call(v,v))}}function m(_,w,b){var T;let E=s,v=tl(E.heading-((T=r.heading)!=null?T:E.heading));r.heading=E.heading,r.turn=_r(r.turn,Cn(v/(_*9),-1,1),13,_),r.pace=_r(r.pace,E.run,21,_),r.drive=_r(r.drive,r.pace,12,_),r.hold=_r(r.hold,+!!w,w?23:14,_),r.weight=_r(r.weight,r.hold,11,_),r.reach=_r(r.reach,b,b>r.reach?19:12,_),r.dip=Math.max(0,r.drive-r.pace)+.85*Math.max(0,r.hold-r.weight),r.lift=r.pace*(.15+.85*Math.sin(E.phase-.16)**2)-r.dip,r.sway=r.pace*Math.sin(E.phase-.4)-r.turn,p.items.forEach((C,P)=>C.p=n(E,P))}function x(_,w,b){var v;let E=e[a.step];if(!E||!_){a.payTime=0;return}if(a.payTime=(a.payTime||0)-w,!s.cash.n){a.payTime=0;return}for(;a.payTime<=0&&s.cash.n&&a.due>0;)a.payTime+=i.payGap,s.cash.pop().goto(()=>qu(E.p,.12),.2,.55,T=>T.kill()),a.spent++,a.due--,a.paidAt=a.t,c(),dn("pay",{gap:.055,vol:.66});a.due||(a.unlocked[E.kind]=a.t,console.log("[flow] unlock "+E.kind+" t="+a.t.toFixed(2)),nn(Math.min(1010,1008+a.step)),nn(2010+a.step),dn("unlock"),a.step++,a.due=((v=e[a.step])==null?void 0:v.price)||0,a.step===e.length&&(a.endAt=a.t+i.endAfter),b(E))}function S(_,w,b,E,v){var L;a.target=b;let T=s,C=T.p.slice();if(T.path=b?Gg(T.p,b.p,E,v):[],!w)Rg(T,o,i.speed,_,(F,D,k,J)=>Kd(F.p,D*J,k*J,E,v));else if(T.path.length){let F=T.path[0],D=In(T.p,F);if(D>(T.path.length>1?.001:(L=b.stop)!=null?L:.07)){let k=F[0]-T.p[0],J=F[1]-T.p[1],X=Math.min(1,i.speed*_/D);T.heading=Lo(T.heading,Math.atan2(k,J),_,21),Kd(T.p,k*X,J*X,E,v)}}let P=In(C,T.p);T.run=Math.min(1,P/(i.speed*_)),T.phase+=P*i.stride}return{G:a,hero:s,input:o,bills:p,act:c,busy:l,wait:u,fly:d,serve:y,pay:x,move:S,tick:g,animate:m}}function Yg(i,e,t,n){let s=[];for(let c=i;c<i+e;c++){let l=t(c),u=Array.from({length:l},(h,f)=>({col:c,id:f,row:f,step:0,scale:1,catchAt:1/0,paid:1/0}));s[c]={slots:u.slice(),people:u,head:0,reserved:0,sales:[]}}let r=0;function o(c){let l=s[i+r];r=(r+1)%e;let u=l.people[l.reserved++];return u.catchAt=c,{to:()=>n(u.col,u.row),pay(h,f){u.paid=h,l.sales.push({id:u.id,t:h,p:f})}}}function a(c){for(let l of s){if(!(l!=null&&l.sales.length))continue;let u=l.people.length;for(;c-l.people[0].paid>=.067;){let h=l.people.shift();h.paid=h.catchAt=1/0,h.id+=u,l.people.push(h),l.reserved--,l.head++}for(let h of l.people){let f=h.id-l.head,d=0;for(let p of l.sales){if(p.id>=l.head)continue;let y=.29+.016*(h.id-p.id-1),g=lt((c-p.t-y)/.46);f+=1-g,d=Math.max(d,4*g*(1-g))}h.row=f,h.step=d,h.scale=lt(u-f)}for(;l.sales.length&&c-l.sales[0].t>1.25;)l.sales.shift()}}return{columns:s,reserve:o,update:a}}var sn=qg(gt,qi,[.12,15.03],(i,e)=>Jd(i,-.55,.71+e*.146+.051*i.motion.lift,.02*i.motion.sway)),{G:V,hero:kt,input:jd,busy:Vb}=sn,Gb=()=>V,Yu=i=>-6.49-i*.788,Zu=i=>-3.84+i*.762;V.queue=Yg(2,8,()=>11,(i,e)=>[Yu(e)+.35,1.69,Zu(i)]);Object.assign(V,{gate:0,gateUntil:-1,guards:0,hiredAt:-100,trip:0,castAt:-100,fish:0,landed:0,stolen:0,cut:0,raw:0,food:0,loading:0,selling:0,cutTime:0,cutAt:-10,sendTime:0,passAt:-10,lastSale:-100,raid:[],guardsList:[],hitAt:-100,defended:0});var Zg=()=>kt.cash.n+kt.cash.pending,sl=(i,e)=>In(i,kt.p)<e,ds=()=>V.t-V.castAt<gt.cast;function ol(i){let e=i-V.hitAt;if(e<0||e>.53)return{lean:0,x:0,y:0,z:0};let t=lt(e/.064)*(1-lt((e-.07)/.46)),n=.256*t-.055*Math.sin(Math.PI*e/.53);return{lean:t,x:V.knockX*n,y:.194*Math.sin(Math.min(1,e/.246)*Math.PI),z:V.knockZ*n}}function vr(i){let e=ol(V.t),t=kt.motion,n=Jd(kt,.824+.12*t.reach,1.03+i*.224+.057*t.lift+.056*t.reach,.024*t.sway-.006*i*t.turn);return[n[0]+e.x*(1-.14*i),n[1]+e.y+.136*e.lean,n[2]+e.z*(1-.14*i)]}var rl=i=>[-4.94+i%2*.754,.943+Math.floor(i/6)*.174,.19-Math.floor(i%6/2)*.821],Ku=i=>[-4.47,1.05+i*.22,2.59];function Wb(){let i=qi[V.step];return i?V.fish||V.loading||V.raw||V.food||V.selling||V.slice?{kind:"sell",p:il}:Zg()>=V.due||V.paying&&Zg()>0?{kind:"tile",p:i.p}:{kind:"fish",p:Yd}:null}function Xb(i){var e;!V.started||V.castAt+gt.cast>i||V.unlocked.belt||!sl(Yd,1.24)||V.fish||V.loading||V.raw||V.food||V.selling||V.slice||!V.auto&&kt.run>.01||V.auto&&((e=V.target)==null?void 0:e.kind)!=="fish"||(V.castAt=i,V.trip++,V.launched=!1,V.raiders=0,V.castPoint=[Cn(kt.p[0]+.47,-1.8,1.8),.05,20.32],V.paying=!1,sn.act(),dn("whoosh"),nn(2021))}function qb(i){let e=i-V.castAt;if(!V.launched&&e>.62&&!V.splashed&&(V.splashed=!0,dn("splash")),e<1.67||V.launched)return;V.launched=!0,V.splashed=!1;let t=V.guards?11:10;V.loading+=t,V.landed+=t;for(let n=0;n<t;n++){let[s,,r]=V.castPoint;sn.fly("fish",[s+.66*Math.cos(n*2.4),.3,r+.66*Math.sin(n*2.4)],()=>vr(n),.58+n*.035,3.16,()=>{V.loading--,V.fish++,sn.act(),dn("pickup",{gap:.1})})}}function $d(i,e,t,n){let s=In(i.p,e);if(s<1e-4)return 0;let r=e[0]-i.p[0],o=e[1]-i.p[1],a=Math.min(1,t*n/s);i.p[0]+=r*a,i.p[1]+=o*a,i.yaw=Lo(i.yaw,Math.atan2(r,o),n,16);let c=s*a;return i.travel+=c,c}function Kg(i,e,t,n=!1){V.raid.push({p:[i*3.62,e],born:t,side:i,travel:0,rear:0,yaw:-i*1.57,tower:n,id:(V.trip*2+V.raiders)%12}),V.raiders++,dn("warn",{vol:.53})}function Yb(i,e){var s,r;let t=kt.p[1];if(V.fish&&!V.loading&&t>5.6){let o=V.guards===0?[15.75,11.36]:V.guards===1?[15.75,13.9,10.6]:[15.75,14.74,13.1,10.4];t<o[V.raiders]&&Kg(V.raiders%2?1:-1,t-2.22,i)}let n=i-((s=V.unlocked.towers)!=null?s:1/0);n>0&&V.towerWave<5&&n>1.11+.54*V.towerWave&&(Kg(V.towerWave%2?1:-1,9.2+V.towerWave%3,i,!0),V.towerWave++);for(let[o,a]of V.guardsList.entries()){let c=V.unlocked.towers&&o<2,l=Cn(t+(o===2?-2.15:.88),o===2?-3.16:-2,16.32),u=lt((2.13-Math.abs(l-5.11))/1.16),h=Cn(kt.p[0],-1.05,1.05)*(1-u)+.12*u,d=c?[o?2.84:-2.68,6.37]:[h+(o===0?-1:o===1?1:0)*(1.48-.63*u),l],p=$d(a,d,c?6.4:4.57,e);a.run+=(Math.min(1,p/(e*gt.speed))-a.run)*(1-Math.exp(-e*21)),a.height=c?Math.max(0,1-In(a.p,d)/1.4)*1.16:0,c&&a.run<.02&&(a.yaw=Lo(a.yaw,0,e,9))}V.raid=V.raid.filter(o=>{var a;return i-((a=o.hit)!=null?a:1/0)<1.75&&i-o.born<7&&Math.abs(o.p[0])<6.3});for(let o of V.raid){if(o.hit)continue;if(o.escape){let d=lt((i-o.escape)/.23);o.rear=o.caught?1-d:0,$d(o,[o.side*7,o.p[1]+1.4],4.36*d,e);continue}let a=o.tower?[0,o.p[1]]:kt.p,c=V.guardsList.find(d=>d.next<=i&&In(d.p,o.p)<(o.tower?7:5.7));if(c&&!o.shot){c.next=i+1.19,c.fire=i,c.throwYaw=Math.atan2(o.p[0]-c.p[0],o.p[1]-c.p[1]),o.shot=!0;let d=qu(c.p,1.27+c.height),p=sn.fly("spear",d,()=>qu(o.p,1.1),.195,.24,()=>{o.hit=V.t,V.defended++,dn("hit",{vol:.75})});p.yaw=c.throwYaw,dn("arrow",{vol:.85})}let l=In(o.p,a);if($d(o,a,Math.min(5.51,Math.max(0,l-1.12)/e),e),o.shot||o.tower)continue;if(!V.fish){o.escape=i;continue}let u=In(o.p,a);if(u>1.53){o.grab=null,o.rear=0;continue}if((r=o.grab)!=null||(o.grab=i),o.rear=lt((i-o.grab)/.17),o.rear<1)continue;let h=Math.min(3,V.fish);V.stolen+=h,V.hitAt=i,o.escape=i,o.caught=h,V.knockX=(kt.p[0]-o.p[0])/u,V.knockZ=(kt.p[1]-o.p[1])/u;let f=()=>[o.p[0]+Math.sin(o.yaw)*1.26,1.28+o.rear,o.p[1]+Math.cos(o.yaw)*1.26];for(let d=0;d<h;d++)sn.fly("stolen",vr(--V.fish),f,.29,.99+d*.32);dn("hit",{vol:.64}),dn("hurt",{vol:.92,rate:o.side<0?1:.91}),nn(2022)}}function Zb(i,e){let t=sl(il,1.48),n=V.guards>=2?4:3;if(t&&V.fish&&!V.loading&&i>V.castAt+gt.cast&&(V.sendTime-=e,V.sendTime<=0)){let s=vr(--V.fish);V.loading++,V.passAt=i,sn.fly("fish",s,()=>Ku(V.raw),.155,.8,()=>{V.raw++,V.loading--,dn("drop"),sn.act()}),V.sendTime=.02,sn.act()}if(V.raw&&V.food<54&&(V.cutTime-=e,V.cutTime<=0)){V.cutTime+=.22,V.raw--,V.cut++,V.cutAt=i,dn("cut",{vol:.64});for(let s=0;s<n;s++)V.slice++,sn.fly("steak",[-4.42,1.2,1.04],()=>rl(V.food+s),.205+s*.026,.57,()=>{V.slice--,V.food++})}if(V.food&&(V.unlocked.belt||!V.raw&&!V.fish&&!V.loading&&!V.slice))for(V.saleTime-=e;V.food&&V.saleTime<=0;){V.saleTime+=.042;let s=.063+.031*(7-V.served%8),r=V.guards?2:1;V.selling++,sn.serve("steak",rl(--V.food),.28,.83,s,r,()=>{V.selling--,dn("sell",{gap:.09}),nn(2023)}),V.served++}if(V.unlocked.belt){let s=i-V.unlocked.belt;V.beltTravel=s*gt.beltSpeed,V.beltTravel>=gt.beltLength+V.beltCount*gt.beltPitch&&(V.raw++,V.beltCount++,dn("conv",{gap:.6}))}}Object.assign(V,{slice:0,saleTime:0,beltCount:0,towerWave:0});function Kb(i,e){let t=([s,r])=>Math.abs(r-5.425)<2.65&&Math.abs(s-.14)<2.35;(t(kt.p)||V.guardsList.some(s=>t(s.p)))&&(V.gateUntil=i+1.15);let n=V.unlocked.belt||i<V.gateUntil;V.gate=Cn(V.gate+(n?e/.47:-e/.78),0,1)}function Jb(i,e,t){sn.tick(i,e),V.auto=t,(t||jd.vx||jd.vz)&&(V.started=!0);let n=Wb();sn.move(e,t,ds()?null:n,kg,Bg),ds()||Xb(i),ds()&&(kt.run||(kt.heading=Lo(kt.heading,.1,e)),qb(i)),sl(il,1.48)&&!kt.run&&(kt.heading=Lo(kt.heading,-1.66,e,14)),Yb(i,e),Kb(i,e),Zb(i,e);let s=qi[V.step],r=s&&sl(s.p,1.03);r&&kt.cash.n&&(!t||(n==null?void 0:n.kind)==="tile")&&(V.paying=!0),sn.pay(r&&(!t||(n==null?void 0:n.kind)==="tile"),e,a=>{a.kind.startsWith("guard")&&(V.guards++,V.hiredAt=i,V.guardsList.push({p:[.16,-4.13],travel:0,run:0,yaw:0,fire:-10,next:i+.55,height:0})),V.paying=!1}),sn.wait(ds()||sl(il,1.48)&&(V.raw||V.food||V.selling||V.loading||kt.cash.pending)||r&&kt.cash.pending);let o=ds()&&i-V.castAt>2.02;sn.animate(e,o||V.fish||i-V.passAt<.09,i-V.passAt<.105?1:0)}function $b(){let[i,e]=kt.p;if(V.unlocked.belt)return[-.38,.35,7.51,13.96];if(V.unlocked.towers&&V.t-V.unlocked.towers<1.44)return[1,0,5.64,10.6];let t=V.fish||V.loading?lt((V.t-V.castAt-1.83)/.74):0,n=lt((e-10.55)/4.45)*(1-.48*t);return[i+(.17-i)*.72*n,.56,e+(19.95-e)*n,e>6?9.44:9.17]}var nh={};zo(nh,{U:()=>zn,VIEW_M:()=>m2,bigPx:()=>rp,camera:()=>Ot,canvas:()=>hn,initRenderer:()=>ip,inputAxes:()=>up,render:()=>x2,renderer:()=>Wt,scene:()=>Yt,setView:()=>g2,setup:()=>hp,toUI:()=>op});var cl={};zo(cl,{BAKE_VP:()=>$g,GRADE_GLSL:()=>ap,H:()=>ju,SUN:()=>np,U:()=>zn,VIEW_M:()=>jb,W:()=>$u,WATER_Y:()=>ep,bigPx:()=>rp,camera:()=>Ot,canvas:()=>hn,envMat:()=>ll,envMesh:()=>Ju,initCamera:()=>sp,initEnv:()=>n2,initLights:()=>i2,initRenderer:()=>ip,inputAxes:()=>Jg,meta:()=>un,realLook:()=>s2,render:()=>o2,renderer:()=>Wt,scene:()=>Yt,setView:()=>Qb,shadow:()=>yn,toUI:()=>op,view:()=>al});var Ft=i=>i<=-2.54?i:i<=5.904?-2.54+(i- -2.54)*1.25:i+2.1109999999999998,ep=-.22,V3={plaza:[-4.565,4.174,-2.54,Ft(5.904)],walk:{yard:[-4.1,3.75,-2.15,6.8],gate:[-.3,1.32,-2.75,-2],pier:[-.38,1.42,-4.78,-2.55],pond:[-4,3.6,-13,-3.3]},pondRect:[-3.5,3.2,-11,-3.9],table:{x:-3.7,z:Ft(2.2),len:3.5,wid:1.2,top:.62},tableBlock:[-4.4,-3.05,Ft(2.2)-1.75,Ft(2.2)+1.75],intake:[-3.98,Ft(1.25)],cutSpot:[-3.38,Ft(2.28)],outStack:[[-3.98,Ft(2.6)],[-3.98,Ft(3.42)]],chef:[-2.78,Ft(2.28)],dropSpot:[-2.5,Ft(1.25)],pickSpot:[-2.5,Ft(3.6)-.35],counter:{x0:-1.233,x1:1.901,z:Ft(5.486),top:.78},stand:[-.2,1.55,Ft(4.121),Ft(4.892)],front:[[-.55,Ft(6.36)],[.45,Ft(6.36)],[1.45,Ft(6.36)]],crowd:{x0:-4.1,x1:3.7,z0:Ft(6.85),z1:Ft(15)},pads:{hire:{c:[-1.687,Ft(-1.548)],price:200,icon:"worker"},belt:{c:[-3.32,Ft(-.264)],price:200,icon:"conv"},staff:{c:[2.901,Ft(1.762)],price:400,icon:"staff"}},frame:[-3.3,Ft(-1.75)],belt:[[-3.72,Ft(-1.08)],[-3.72,Ft(2.2)-1.75+.05]],start:[.6,1.2],gateX:.52};var Yi={};var Wt,Yt,Ot,un,$u=1080,ju=1920,hn,zn={uRes:{value:new le(1,1)},uTime:{value:0},uVig:{value:0},uGr:{value:new mt(...(mr.gr||"1,1,1,1").split(",").map(Number))},uMS:{value:1},uMK:{value:1},uMT:{value:new I(1,1,1)}},np=new I(Math.cos(Math.PI/3)*Math.cos(2.2602),Math.sin(Math.PI/3),Math.cos(Math.PI/3)*Math.sin(2.2602)).normalize();function ip(){hn=Pu();let i=Iu(),e=Math.min(i.dpr,2);hn.width=Math.round(i.w*e),hn.height=Math.round(i.h*e);let t={alpha:!1,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"},n=hn.getContext("webgl2",t);if(!n)throw new Error("WebGL2 \u4E0D\u53EF\u7528");return Wt=new Au({canvas:hn,context:n,antialias:!0}),Wt.setPixelRatio(1),Wt.setSize(hn.width,hn.height,!1),Wt.outputColorSpace=pt,Wt.setClearColor(2765888,1),Wt.autoClear=!1,$u=1080,ju=Math.round(1080*hn.height/hn.width),zn.uRes.value.set(hn.width,hn.height),Yt=new Di,{renderer:Wt,W:$u,H:ju}}var yr=null,al={cx:0,cy:0,w:0,h:0,zoom:1},Jg;function sp(i){var n;un=i,Jg=Yi.mirror?{R:i.R.map(s=>-s),U:i.U}:i;let e=new I(...i.L),t=new I(...i.F);Ot=new Jt(i.fov,i.aspect,i.near,i.far),Ot.position.copy(e).addScaledVector(t,-i.D),Ot.up.set(0,1,0),Ot.lookAt(e),Ot.updateMatrixWorld(),yr=Ot.clone(),yr.updateProjectionMatrix(),yr.updateMatrixWorld(),$g.multiplyMatrices(yr.projectionMatrix,yr.matrixWorldInverse),(n=Yi.mirror)==null||n.project(yr)}var $g=new Ze,Do=new I;function rp(i,e,t,n=[0,0]){return Do.set(i,e,t).project(yr),n[0]=(Do.x*.5+.5)*un.fullW,n[1]=(.5-Do.y*.5)*un.fullH,n}var jb=9.6;function Qb(i,e,t){var c;let n=t*un.ppm,s=n*hn.height/hn.width,r=i-n/2,o=e-s/2;r=Math.max(0,Math.min(un.fullW-n,r)),o=Math.max(0,Math.min(un.fullH-70-s,o)),al.cx=r+n/2,al.cy=o+s/2,al.w=n,al.h=s;let a=Yi.mirror?un.fullW-r-n:r;Ot.setViewOffset(un.fullW,un.fullH,a,o,n,s),Ot.updateProjectionMatrix(),(c=Yi.mirror)==null||c.project(Ot),ll.uniforms.uWin.value.set(Yi.mirror?1-r/un.fullW:r/un.fullW,o/un.fullH,(Yi.mirror?-n:n)/un.fullW,s/un.fullH)}function op(i,e,t,n=[0,0]){return Do.set(i,e,t).project(Ot),n[0]=(Do.x*.5+.5)*$u,n[1]=(.5-Do.y*.5)*ju,n}var ap="vec3 grade_(vec3 c, vec4 g){ c = pow(max(c * g.x, 0.0), vec3(g.y)); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, g.z); return clamp((c - 0.5) * g.w + 0.5, 0.0, 1.0); }",e2="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",t2=`precision highp float;
uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tFlow; uniform sampler2D tSh;
uniform vec4 uWin; uniform vec2 uRes; uniform vec2 uNF; uniform float uTime;
uniform vec3 uCamPos; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform float uWm; uniform float uHm; uniform float uD;
uniform mat4 uShVP; uniform float uShOn; uniform vec3 uShCol; uniform float uVig; uniform vec2 uBig; uniform vec4 uGr;
${ap}
float hn(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hn(i), hn(i + vec2(1.0, 0.0)), f.x), mix(hn(i + vec2(0.0, 1.0)), hn(i + vec2(1.0, 1.0)), f.x), f.y); }
void main(){
  vec2 s = gl_FragCoord.xy / uRes;
  vec2 bt = vec2(uWin.x + s.x * uWin.z, uWin.y + (1.0 - s.y) * uWin.w);
  vec2 tuv = vec2(bt.x, 1.0 - bt.y);
  vec3 dp = texture2D(tDep, tuv).rgb;
  float d16 = (floor(dp.r * 255.0 + 0.5) * 256.0 + floor(dp.g * 255.0 + 0.5)) / 65535.0;
  float vz = mix(uNF.x, uNF.y, d16);
  bool water = dp.b > 0.5;
  vec3 col;
  if (water) {
    vec3 fw = texture2D(tFlow, tuv).rgb;
    vec2 fl = (fw.rg * 2.0 - 1.0) * 6.0 * step(0.3, fw.b);
    vec2 fv = vec2(fl.x / uWm, fl.y / uHm);
    float sp = length(fl), T = 1.4, kd = sp * T > 0.6 ? 0.6 / (sp * T) : 1.0;
    float ph = fract(uTime / T), ph2 = fract(uTime / T + 0.5), wb = abs(ph * 2.0 - 1.0);
    vec2 wob = (vec2(vn(bt * uBig * 0.03 + uTime * 0.5), vn(bt.yx * uBig * 0.03 - uTime * 0.45)) - 0.5) * 2.2 / uBig;   // \u5858\u9762\uFF08\u6CA1\u6709\u6D41\u5411\uFF09\u8F7B\u8F7B\u6643
    vec2 u1 = tuv - fv * T * ph * kd + wob, u2 = tuv - fv * T * ph2 * kd + wob;
    vec3 base = textureLod(tCol, tuv + wob * 0.5, 3.0).rgb;
    vec3 h1 = texture2D(tCol, u1).rgb - textureLod(tCol, u1, 3.0).rgb, h2 = texture2D(tCol, u2).rgb - textureLod(tCol, u2, 3.0).rgb;
    col = base + mix(h1, h2, wb) * 1.15;
  } else col = texture2D(tCol, tuv).rgb;
  // \u4E16\u754C\u5750\u6807\uFF08\u70D8\u7119\u76F8\u673A\u7684\u5C04\u7EBF\uFF09\uFF0C\u67E5\u4F1A\u52A8\u7684\u4E1C\u897F\u7684\u5F71\u5B50
  vec2 q = vec2((bt.x - 0.5) * uWm, (0.5 - bt.y) * uHm);
  vec3 P = uCamPos + (uR * q.x + uU * q.y) * (vz / uD) + uF * vz;
  if (uShOn > 0.5) {
    vec4 sc = uShVP * vec4(P, 1.0); vec3 sp3 = sc.xyz / sc.w * 0.5 + 0.5;
    if (sp3.x > 0.0 && sp3.x < 1.0 && sp3.y > 0.0 && sp3.y < 1.0) {
      float sh = 0.0, b = 0.004; vec2 o = vec2(1.0 / 1024.0);
      sh += step(texture2D(tSh, sp3.xy).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(o.x, o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(-o.x, o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(o.x, -o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy - vec2(o.x, o.y) * 1.5).r, sp3.z - b);
      sh /= 5.0;
      col *= mix(vec3(1.0), uShCol, sh * (water ? 0.45 : 1.0));
    }
  }
  col = grade_(col, uGr);
  // \u6210\u7247\u7684\u9897\u7C92 + \u6697\u89D2
  vec2 d = s - 0.5; col *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d * vec2(1.0, 1.25)));
  col += (hn(gl_FragCoord.xy + floor(uTime * 30.0) * 17.13) + hn(gl_FragCoord.xy * 1.7 + 3.1) - 1.0) * 2.5 / 255.0;
  gl_FragColor = vec4(col, 1.0);
  float vzd = water ? vz + 0.55 : vz;   // \u6C34\u9762\u5F80\u4E0B\u8BA9 0.55m\uFF1A\u6C34\u4E0B\u7684\u9C7C\u3001\u4EBA\u6CE1\u5728\u6C34\u91CC\u7684\u90A3\u622A\u7167\u6837\u753B\uFF08\u67D3\u6C34\u8272\uFF09\uFF0C\u6C34\u9762\u4EE5\u4E0A\u7167\u5E38\u5224\u6321
  float zn = (uNF.y + uNF.x) / (uNF.y - uNF.x) - 2.0 * uNF.y * uNF.x / ((uNF.y - uNF.x) * vzd);
  gl_FragDepth = d16 > 0.9998 ? 1.0 : zn * 0.5 + 0.5;
}`,ll,Ju,yn={rt:null,cam:null,on:!0};function n2(i){let{col:e,dep:t,flow:n}=i;e.colorSpace=jn,e.generateMipmaps=!0,e.minFilter=Zn,e.magFilter=Pt,e.anisotropy=4,e.needsUpdate=!0,t.colorSpace=jn,t.generateMipmaps=!1,t.minFilter=t.magFilter=Vt,t.needsUpdate=!0,n.colorSpace=jn,n.generateMipmaps=!1,n.minFilter=n.magFilter=Pt,n.needsUpdate=!0,yn.rt=new xn(1024,1024,{depthBuffer:!0}),yn.rt.depthTexture=new Ni(1024,1024),yn.rt.depthTexture.type=Kn,yn.cam=new Fn(-13,13,13,-13,1,80);let s=un,r=new I(...s.L),o=new I(...s.F);ll=new St({vertexShader:e2,fragmentShader:t2,uniforms:{tCol:{value:e},tDep:{value:t},tFlow:{value:n},tSh:{value:yn.rt.depthTexture},uWin:{value:new mt(0,0,1,1)},uRes:zn.uRes,uNF:{value:new le(s.near,s.far)},uTime:zn.uTime,uCamPos:{value:r.clone().addScaledVector(o,-s.D)},uR:{value:new I(...s.R)},uU:{value:new I(...s.U)},uF:{value:o},uWm:{value:s.Wm},uHm:{value:s.Hm},uD:{value:s.D},uBig:{value:new le(s.fullW,s.fullH)},uShVP:{value:new Ze},uShOn:{value:1},uShCol:{value:new I(.6,.64,.74)},uVig:zn.uVig,uGr:zn.uGr},depthTest:!0,depthWrite:!0,depthFunc:qr});let a=new tt;a.setAttribute("position",new ut(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Ju=new Xe(a,ll),Ju.frustumCulled=!1,jg.add(Ju)}var jg=new Di;function i2(){Yt.add(new lr(13951743,13483954,1.7));let i=new ki(16773340,3);i.position.copy(np).multiplyScalar(50),Yt.add(i,i.target)}function s2(i,{k:e=1}={}){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t!==ln.prototype.onBeforeCompile&&t(s,r),Object.assign(s.uniforms,{uRes:zn.uRes,uVig:zn.uVig,uMS:zn.uMS,uMK:zn.uMK,uMT:zn.uMT,uGr:zn.uGr}),s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec2 uRes; uniform float uVig; uniform float uMS; uniform float uMK; uniform vec3 uMT; uniform vec4 uGr;
`+ap+`
void main() {`).replace("#include <opaque_fragment>",`{ float l_ = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)); outgoingLight = mix(vec3(l_), outgoingLight, uMS) * uMK * uMT * ${e.toFixed(3)};
  outgoingLight = pow(grade_(pow(max(outgoingLight, 0.0), vec3(1.0 / 2.2)), uGr), vec3(2.2));
  vec2 d_ = gl_FragCoord.xy / uRes - 0.5; outgoingLight *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d_ * vec2(1.0, 1.25))); }
#include <opaque_fragment>`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>n+"|real"+e,i}var tp=new I,r2=new co;function o2(i){if(yn.on&&yn.rt){let e=.025390625;tp.set(Math.round(i[0]/e)*e,0,Math.round(i[1]/e)*e),yn.cam.position.copy(tp).addScaledVector(np,40),yn.cam.lookAt(tp),yn.cam.updateMatrixWorld(),yn.cam.updateProjectionMatrix();let t=[];Yt.traverseVisible(n=>{((n.isMesh||n.isSkinnedMesh||n.isInstancedMesh)&&!n.castShadow||n.isPoints)&&t.push(n)});for(let n of t)n.visible=!1;Yt.overrideMaterial=r2,Wt.setRenderTarget(yn.rt),Wt.clear(),Wt.render(Yt,yn.cam),Yt.overrideMaterial=null;for(let n of t)n.visible=!0;Wt.setRenderTarget(null),ll.uniforms.uShVP.value.multiplyMatrices(yn.cam.projectionMatrix,yn.cam.matrixWorldInverse)}Wt.setRenderTarget(null),Wt.clear(),Wt.render(jg,Ot),Yi.mirror?Yi.mirror.render(Wt,Yt,Ot):Wt.render(Yt,Ot)}var hl=(i,e,t)=>{let n=Si(i,e),s=n.getContext("2d");t(s);let r=new Lt(n);return r.colorSpace=pt,r.needsUpdate=!0,r.anisotropy=4,r},tx=(i,e)=>{let t=new _n(i,e);return t.rotateX(-Math.PI/2),t};var Q3=hl(256,256,i=>{i.lineCap="round";for(let[e,t]of[[26,"rgba(16,24,32,0.42)"],[12,"#ffffff"]]){i.lineWidth=e,i.strokeStyle=t;for(let n=0;n<20;n++){let s=n/20*Math.PI*2;i.beginPath(),i.arc(128,128,112,s,s+Math.PI*2/20*.55),i.stroke()}}}),eA=new Ie("#ffffff"),tA=new Ie("#1fff19"),nA=new Ie("#ff2a1a");var cp=new St({uniforms:{uT:{value:0},uA:{value:0},uC:{value:new Ie("#fff0b8")}},vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC; varying vec2 vU;
void main(){
  float r = length(vU), aa = max(fwidth(r) * 1.2, 1e-3);
  float ring = smoothstep(0.78 - aa, 0.84, r) * (1.0 - smoothstep(0.92, 0.98 + aa, r));
  float ph = fract(uT * 0.7), rr = mix(0.25, 0.86, ph);
  float wave = (1.0 - smoothstep(0.0, 0.07 + aa, abs(r - rr))) * (1.0 - ph) * 0.8;
  float fill = (1.0 - smoothstep(0.5, 0.9, r)) * 0.12;
  float a = max(max(ring * (0.75 + 0.25 * sin(uT * 4.0)), wave), fill) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uC, a);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1}),ci=new Xe(tx(2,2),cp);ci.renderOrder=4;ci.visible=!1;var Qg="",ex=0,Qu=0;function nx(i,e,t,n){var c;let s=t?t.kind==="tile"?1.15:t.kind==="fish"?1.3:.9:0,r=t?t.kind+(t.kind==="fish"?"":t.p[0].toFixed(1)+t.p[1].toFixed(1)):"";r&&r!==Qg&&(Qg=r,ex=i);let o=t&&Math.hypot(t.p[0]-n[0],t.p[1]-n[1])<Math.max(.8,s*.9);if(Qu+=((t&&!o?1:0)-Qu)*Math.min(1,e*10),Qu<.01){ci.visible=!1;return}let a=ks((i-ex)/.3);t&&(ci.position.set(t.p[0],((c=t.y)!=null?c:0)+.04,t.p[1]),ci.userData.R=s),ci.scale.setScalar((ci.userData.R||1)*(.6+.4*a)),cp.uniforms.uT.value=i,cp.uniforms.uA.value=Qu*Gu(a),ci.visible=!0}var ul=90,iA=.18*.6/.46*.6,ix=new Float32Array(ul*2*3),sx=new Float32Array(ul*2*2),Uo=new tt;Uo.setAttribute("position",new ut(ix,3).setUsage(Rn));Uo.setAttribute("aU",new ut(sx,2).setUsage(Rn));{let i=[];for(let e=0;e<ul-1;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}Uo.setIndex(i)}var No=new St({uniforms:{uTime:{value:0},uS0:{value:0},uS1:{value:1},uA:{value:0},uC:{value:new Ie("#ffd23f")},uO:{value:new Ie("#5a3200")}},vertexShader:"attribute vec2 aU; varying vec2 vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uS0, uS1, uA; uniform vec3 uC, uO; varying vec2 vU;
void main(){
  const float k = 0.75, P = 1.0, hw = 0.1, ow = 0.05, arm = 0.38;
  float m = mod(vU.x + abs(vU.y) * k - uTime * 1.4, P);
  float sd = max(abs(m - 0.5 * P) * inversesqrt(1.0 + k * k) - hw, abs(vU.y) - arm);
  float aa = max(length(fwidth(vU)) * 0.75, 1e-4);
  float fill = 1.0 - smoothstep(-aa, aa, sd), edge = 1.0 - smoothstep(ow - aa, ow + aa, sd);
  float a = edge * smoothstep(uS0, uS0 + 0.5, vU.x) * (1.0 - smoothstep(uS1 - 0.45, uS1, vU.x)) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(uO, uC, fill), a);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,side:Bt}),ps=new Xe(Uo,No);ps.frustumCulled=!1;ps.renderOrder=4;ps.visible=!1;var a2=i=>{for(let e=0;e<2&&i.length>2;e++){let t=[i[0]];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1];n>0&&t.push([s*.75+o*.25,r*.75+a*.25]),n<i.length-2&&t.push([s*.25+o*.75,r*.25+a*.75])}t.push(i[i.length-1]),i=t}return i},eh=0;function rx(i,e,t,n,s){if(eh+=((s&&t&&t.length>1?1:0)-eh)*Math.min(1,e*8),eh<.01||!t||t.length<2){ps.visible=!1;return}let r=a2(t),o=[0];for(let h=1;h<r.length;h++)o.push(o[h-1]+Math.hypot(r[h][0]-r[h-1][0],r[h][1]-r[h-1][1]));let a=o[o.length-1];if(a<1.2){ps.visible=!1;return}let c=.42,l=1/(2*c),u=0;for(let h=0;h<ul;h++){let f=Math.min(a,h/(ul-1)*a);for(;u<o.length-2&&o[u+1]<f;)u++;let d=r[u],p=r[u+1],y=(f-o[u])/Math.max(1e-6,o[u+1]-o[u]),g=bi(d[0],p[0],y),m=bi(d[1],p[1],y),x=p[0]-d[0],S=p[1]-d[1],_=Math.hypot(x,S)||1,w=-S/_,b=x/_,E=n(g,m)+.03;ix.set([g+w*c,E,m+b*c,g-w*c,E,m-b*c],h*6),sx.set([f*l,.5,f*l,-.5],h*4)}Uo.attributes.position.needsUpdate=!0,Uo.attributes.aU.needsUpdate=!0,Object.assign(No.uniforms,{}),No.uniforms.uTime.value=i,No.uniforms.uS0.value=.9*l,No.uniforms.uS1.value=(a-.6)*l,No.uniforms.uA.value=eh*.95,ps.visible=!0}var ox=new Ui(1,40,-.95,1.9);ox.rotateX(-Math.PI/2);ox.rotateY(-Math.PI/2);var sA=new St({uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA, uT; varying vec2 vP;
void main(){ float r = length(vP); float edge = smoothstep(0.86, 0.97, r) * (1.0 - smoothstep(0.97, 1.0, r));
  float rip = 0.5 + 0.5 * sin(r * 24.0 - uT * 7.0);
  float a = (0.26 + 0.18 * rip * smoothstep(0.15, 0.9, r) + 0.45 * edge) * uA;
  gl_FragColor = vec4(vec3(0.62, 0.17, 0.18) + edge * 0.25, a);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,side:Bt});var l2=hl(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,240,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),c2=hl(128,128,i=>{for(let e=0;e<7;e++){let t=64+Math.cos(e*.9)*22,n=64+Math.sin(e*1.7)*18,s=26+e%3*6,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,0.85)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.arc(t,n,s,0,7),i.fill()}}),u2=hl(128,128,i=>{i.strokeStyle="rgba(255,255,255,0.95)",i.lineWidth=9,i.beginPath(),i.arc(64,64,52,0,7),i.stroke(),i.lineWidth=4,i.beginPath(),i.arc(64,64,38,0,7),i.stroke()}),h2=hl(64,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.6,"rgba(255,250,220,0.7)"),e.addColorStop(1,"rgba(255,255,255,0.95)"),i.fillStyle=e;let t=i.createLinearGradient(0,0,64,0);i.fillRect(0,0,64,256),i.globalCompositeOperation="destination-in",t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.5,"rgba(0,0,0,1)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,64,256)}),th=[],f2=new _n(1,1),d2=tx(1,1);function lp(i,e,t,n={}){let s=i==="glow"?l2:i==="puff"?c2:i==="pillar"?h2:u2,r=new Xe(i==="splash"?d2:f2,new Nt({map:s,transparent:!0,depthWrite:!1,depthTest:i!=="glow",blending:i==="puff"?Ps:Ls}));r.renderOrder=8,r.position.set(e[0],e[1],e[2]),Yt.add(r),th.push({m:r,kind:i,t0:t,dur:n.dur||(i==="puff"?.55:i==="pillar"?.9:.6),size:n.size||1,p:[...e]})}var ax=(i,e)=>{lp("glow",[i[0],.6,i[1]],e,{size:4.2,dur:.55}),lp("pillar",[i[0],2,i[1]],e,{size:1.6,dur:.9}),lp("splash",[i[0],.06,i[1]],e,{size:3.2,dur:.6})};function lx(i){for(let e=th.length-1;e>=0;e--){let t=th[e],n=(i-t.t0)/t.dur;if(n>=1){Yt.remove(t.m),t.m.material.dispose(),th.splice(e,1);continue}t.kind!=="splash"&&t.m.quaternion.copy(Ot.quaternion),t.kind==="glow"?(t.m.scale.setScalar(t.size*(.4+.8*lt(n))),t.m.material.opacity=1-n):t.kind==="pillar"?(t.m.scale.set(t.size*(1-.6*n),t.size*3.2,1),t.m.material.opacity=Math.sin(Math.PI*Math.min(1,n*1.3))):t.kind==="puff"?(t.m.scale.setScalar(t.size*(.5+.9*n)),t.m.position.y=t.p[1]+n*.5,t.m.material.opacity=.8*(1-n)):(t.m.scale.setScalar(t.size*(.3+.9*lt(n))),t.m.material.opacity=.9*(1-n))}}function cx(){Yt.add(ci,ps)}function ux(i=720){let e=new Float32Array(i*3);for(let r=0;r<i*3;r++)e[r]=Math.random();let t=new tt;t.setAttribute("position",new ut(new Float32Array(i*3),3)),t.setAttribute("aSeed",new ut(e,3)),t.boundingSphere=new $t(new I,1e9);let n=new St({uniforms:{uT:{value:0},uC:{value:new I},uBox:{value:new I(16,9,30)},uPx:{value:1}},vertexShader:`attribute vec3 aSeed; uniform float uT; uniform vec3 uC; uniform vec3 uBox; uniform float uPx; varying float vA;
void main(){
  vec3 p = aSeed * uBox; float sp = 0.7 + aSeed.x * 0.7;
  p.y -= uT * sp; p.x += sin(uT * 0.8 + aSeed.z * 30.0) * 0.35 + uT * 0.22; p.z += cos(uT * 0.6 + aSeed.y * 20.0) * 0.25 + uT * 0.08;
  vec3 w; w.xz = uC.xz + mod(p.xz - uC.xz + uBox.xz * 0.5, uBox.xz) - uBox.xz * 0.5; w.y = mod(p.y, uBox.y) - 0.3;
  vA = 0.5 + 0.5 * aSeed.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  gl_PointSize = (2.6 + aSeed.z * 4.4) * uPx;
}`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.0), a); }",transparent:!0,depthWrite:!1}),s=new nr(t,n);return s.frustumCulled=!1,s.renderOrder=9,Yt.add(s),{p:s,update(r,o,a){n.uniforms.uT.value=r,n.uniforms.uC.value.set(o[0],0,o[1]),n.uniforms.uPx.value=a}}}function hx(i,e,t,n,s=1){cx(),ps.scale.setScalar(s);let r=(c,l)=>n(c*s,l*s)/s,o=0,a=0;return{frame(c){let l=i.hero,u=i.target;i.step>a&&(ax(e[i.step-1].p,c),a=i.step),nx(c,c-o,u&&{...u,y:n(...u.p)},l.p),ci.visible&&ci.scale.multiplyScalar(s);let h=[l.p,...l.path].map(([f,d])=>[f/s,d/s]);rx(c,c-o,h,r,u&&In(l.p,u.p)>1.45*s),lx(c),o=c},draw({W:c,hudY:l}){wt("hudBg",c-278,l),ja(i.hero.cash.n*t,c-59,l)}}}function fx(i,e,t,n,s){let r=n.map(o=>{let a=new Qs(e);return a.position.set(...o),i.add(a),a});return(o,a)=>{r.forEach((c,l)=>{let u=a(l);c.position.y=n[l][1]+.09*Math.sin(o*4+l),c.material=o>=u.catchAt?t:e,c.scale.setScalar(s*(1+.045*Math.sin(o*4+l))*lt(1-u.row))})}}function dx(i,[e,t]){let{R:n,U:s,F:r}=un,o=Ot.position,a=h=>(e-o.x)*h[0]-o.y*h[1]+(t-o.z)*h[2],c=a(r),l=a(n)/c,u=a(s)/c;for(let h of[0,2])i.R[h]=n[h]-r[h]*l,i.U[h]=s[h]-r[h]*u}function px(i,e,t){let{meta:n,canvas:s,camera:r}=cl,o=t*n.ppm,a=o*s.height/s.width,c=Math.max(0,Math.min(n.fullW-o,i-o/2)),l=Math.max(0,Math.min(n.fullH-a,e-a/2));return r.setViewOffset(n.fullW,n.fullH,c,l,o,a),r.updateProjectionMatrix(),[c/n.fullW,l/n.fullH,o/n.fullW,a/n.fullH]}var up={R:[1,0,0],U:[0,0,-1]},m2=9.23,g2=px,Qn;function hp(){let i=40*Math.PI/180,e=50*Math.PI/180,t=new I(-Math.sin(i)*Math.cos(e),-Math.sin(e),-Math.cos(i)*Math.cos(e)),n=new I(Math.cos(i),0,-Math.sin(i)),s=new I().crossVectors(n,t);sp({R:n.toArray(),U:s.toArray(),F:t.toArray(),L:[0,0,8],D:76,fullW:6400,fullH:6400,ppm:100,fov:Math.atan(32/76)*360/Math.PI,aspect:1,near:20,far:135});let{scene:r,renderer:o}=cl;r.background=new Ie(14476783);let a=new ki(12707327,.61);a.position.set(-6,4,-9),Qn=new ki(16773608,2.05),Qn.castShadow=!0,Qn.shadow.mapSize.set(1024,1024),Qn.shadow.bias=-11e-5,Qn.shadow.normalBias=.012,Qn.shadow.radius=2,Object.assign(Qn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.15,far:64}),Qn.shadow.camera.updateProjectionMatrix(),o.shadowMap.enabled=!0,o.shadowMap.type=cr,r.add(Qn,Qn.target,a,new lr(15725055,13750764,1.56))}function x2([,i]){Qn.target.position.set(0,0,Math.round(i*16)/16),Qn.position.set(9.3,24,Qn.target.position.z+1.35),Wt.clear(),Wt.render(Yt,Ot)}var Bp={};zo(Bp,{atlas:()=>uT,beforeRender:()=>fT,build:()=>dT,draw:()=>hT});var Qe=(i=0,e=0,t=0)=>new I(i,e,t),hA=Qe(1),_2=Qe(0,1),mx=Qe(0,0,1),{PI:Sn,sin:ft,cos:Vn,max:Hn,min:dl,sqrt:v2,abs:Sx}=Math,ml=2*Sn,jt=[-1,1],pl=i=>Hn(0,dl(1,i)),Mn=(i,e,t)=>(t=pl((t-i)/(e-i)),t*t*(3-2*t)),fp=new Map,dp=new Map;function Sr(i){return i.isColor?i:(dp.has(i)||dp.set(i,new Ie(i)),dp.get(i))}var zs=new Tt({vertexColors:!0,roughness:.84}),bp=new Tt({vertexColors:!0,roughness:.33,metalness:.08}),y2=new Tt({vertexColors:!0,roughness:.57,emissive:404481});var Bo=16382975;var ih=11292699,gp=16758315,xp=2366497,M2=12370127,pp=new Map,mp=new Map;function S2(i){return pp.has(i)||pp.set(i,new ss(1,i,Hn(4,Math.ceil(i*.61)))),pp.get(i)}function b2(i){return mp.has(i)||mp.set(i,new Fi(1,1,1,i)),mp.get(i)}var Re=(i=0,e=0,t=0)=>new Gt().setFromEuler(new Dn(i,e,t)),bx=(i,e)=>new Gt().setFromUnitVectors(_2,e.clone().sub(i).normalize()),_p=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}stamp(e,t,n=Qe(),s=Qe(1,1,1),r=Re()){var p,y;let o=new Ze().compose(n,r,s),a=new $e().getNormalMatrix(o),c=e.attributes,l=this.p.length/3,u=Qe(),h=Qe(),f=typeof t=="function",d=f?null:Sr(t);for(let g=0;g<c.position.count;g++){u.fromBufferAttribute(c.position,g);let m=f?Sr(t(u,g)):d;this.c.push(m.r,m.g,m.b),u.applyMatrix4(o),h.fromBufferAttribute(c.normal,g).applyNormalMatrix(a),this.p.push(u.x,u.y,u.z),this.n.push(h.x,h.y,h.z)}for(let g=0;g<((y=(p=e.index)==null?void 0:p.count)!=null?y:c.position.count);g++)this.i.push(l+(e.index?e.index.array[g]:g));return this}ball(e,t,n,s,r,o=r,a=r,c=Re(),l=10){return this.stamp(S2(l),e,Qe(t,n,s),Qe(r,o,a),c)}bar(e,t,n,s,r=s,o=8){return t=Qe(...t),n=Qe(...n),this.stamp(b2(o),e,t.clone().lerp(n,.5),Qe(s,t.distanceTo(n),r),bx(t,n))}box(e,t,n,s,r,o,a,c=Re()){return this.stamp(T2,e,Qe(t,n,s),Qe(r,o,a),c)}stroke(e,t,n,s=5,r=6,o=!1){let a=new ro(t.map(c=>Qe(...c)),o);return this.stamp(new or(a,s,n,r,o),e)}lathe(e,t=14,n=Re(),s=Qe(),r=1){let o=[],a=[],c=u=>Math.sign(u)*Sx(u)**r;e.forEach(([u,h,f=h,d=0,p,y=0],g)=>{for(let m=0;m<t;m++){let x=ml*m/t;o.push(y+h*c(ft(x)),u,d+f*c(Vn(x)));let S=g*t+m,_=g*t+(m+1)%t;g&&a.push(S-t,_-t,S,_-t,_,S)}});let l=new tt;return l.setAttribute("position",new qe(o,3)),l.setIndex(a),l.computeVertexNormals(),this.stamp(l,(u,h)=>{var d;let f=(d=e[Math.floor(h/t)][4])!=null?d:e[0][4];return typeof f=="function"?f(u,h%t):f},s,Qe(1,1,1),n)}done(){let e=new tt;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new qe(n,3));return e.setIndex(this.i),e.computeBoundingSphere(),e}},T2=new oi(1,1,1);function rn(i,e,t,n=zs,s=0,r=0,o=0){let a;if(t){if(!fp.has(e)){let c=new _p;t(c);let l=c.done();l.name=e,fp.set(e,l)}a=new Xe(fp.get(e),n),a.castShadow=a.receiveShadow=!0}else a=new Ht;return a.name=e,a.position.set(s,r,o),i&&i.add(a),a}function Zi(i,e,t=0,n=0,s=0){return rn(i,e,null,null,t,n,s)}function Tp(i,e,t,n,s,r,o,a=13,c=Bo){i.lathe([[-.94*o,s-.12*o,r-.12*o,0,c],[-.71*o,s+.75*o,r+.75*o],[0,s+.91*o,r+.91*o],[.71*o,s+.75*o,r+.75*o],[.94*o,s-.12*o,r-.12*o]],a,Re(),Qe(e,t,n)),i.ball(c,e,t,n,s+o*.63,o*.99,r+o*.63);for(let l=0;l<a;l++){let u=ml*l/a;i.ball(c,e+s*ft(u),t+ft(u*3)*o*.06,n+r*Vn(u),o,o*1.05,o,Re(),7)}}function w2(i,e){let t=e?2365705:2169111,n=e?11367474:3679518;if(i.lathe([[-.102,.001,.001,.04,t],[-.102,.105,.172,.047],[-.063,.112,.181,.045],[-.055,.111,.176,.047,n],[.014,.107,.17,.046],[.054,.103,.133,.015],[.099,.104,.104,-.018],[.122,.108,.102,-.018],[.122,.001,.001,-.016]],10,Re(),Qe(),.78),e){i.bar(16236085,[0,.052,-.014],[0,.09,-.014],.114,.122,12).bar(15774772,[-.086,.055,.064],[.086,.036,.086],.018,.019,6).box(gp,.079,.066,.085,.044,.039,.021,Re(0,.5,0)).ball(12157752,0,-.011,.145,.11,.063,.09,Re(),10).bar(7622684,[-.098,-.034,.118],[.098,-.034,.118],.012,.026);for(let s=0;s<5;s++)i.box(2365449,0,-.103,s*.059-.073,.162,.008,.023)}}function E2(i){i.lathe([[-.295,.002,.002,0,1127531],[-.261,.472,.374,-.016,412046],[-.222,.458,.364,-.013,746920],[-.091,.393,.332,-.004,819641],[.019,.359,.291,0,1136801],[.061,.31,.24,0,1071530]],20),Tp(i,0,-.258,-.014,.443,.339,.068,23),i.box(15115831,.012,-.126,-.342,.246,.158,.033,Re(-.33,.014,.073)),i.box(12088358,.012,-.126,-.361,.208,.126,.024,Re(-.33,.014,.073));for(let e of jt)i.box(11495197,.012,-.126+.037*e,-.377+.014*e,.147,.011,.009,Re(-.33,.014,.073));i.ball(13272609,.019,-.172,.338,.095,.063,.027)}function A2(i){i.lathe([[.671,.011,.011,0,1127531],[.716,.35,.28,0,1136801],[.967,.404,.31,0,950723],[1.154,.47,.32,0,497878],[1.258,.446,.29,0,634599],[1.33,.351,.226,0,1224923],[1.34,.001,.001,0,1816556]],18),i.lathe([[.704,.371,.307,0,7681048],[.72,.381,.314,0,ih],[.812,.381,.314],[.826,.37,.306,0,7944211]],18);for(let e of jt){let t=[[e*.154,.775,.28],[e*.229,1.08,.306],[e*.29,1.298,.18],[e*.29,1.35,.014],[e*.267,1.3,-.172],[e*.21,1.15,-.288],[e*.136,.939,-.301],[e*.105,.796,-.295]];i.stroke(ih,t,.058,18,8),i.stroke(15172132,t.map(([n,s,r])=>[n+e*.002,s+.024,r*1.036]),.041,15,7),i.box(7680018,.278*e,.684,.241,.146,.219,.127,Re(.1,e*.63,0)).box(ih,.293*e,.718,.257,.152,.107,.13,Re(.1,e*.63,0)).ball(gp,.333*e,.706,.31,.02)}i.box(7286287,0,.709,.321,.369,.231,.14).box(ih,0,.731,.358,.359,.15,.097).box(13399847,0,.784,.368,.339,.05,.088).box(gp,0,.684,.414,.108,.082,.022).box(9323542,0,.686,.427,.065,.043,.011);for(let e of jt)i.box(16100657,.126*e,.714,.408,.025,.146,.013);for(let e of jt){let t=e*.37;i.ball(952757,t,1.254,0,.108,.116,.218,Re(),12),i.stroke(1602712,[[t,1.222,.201],[t,1.302,.133],[t,1.32,0],[t,1.313,-.127],[t,1.218,-.196]],.059,10,7);for(let n=0;n<4;n++){let s=(n-1.5)*.108,r=1.382-2.72*s*s;i.stroke(16692525,[[t-.064*e,r+.004,s-.022],[t+.009*e,r+.003,s-.01],[t+.083*e,r-.036,s+.032]],.0185,5)}i.stroke(12347420,[[t+.076*e,1.293,.188],[t+.076*e,1.344,.003],[t+.076*e,1.285,-.192]],.009,8)}i.stroke(Bo,[[-.23,1.35,.135],[-.183,1.262,.293],[0,1.108,.36],[.109,1.03,.338]],.076,9),i.stroke(Bo,[[.215,1.36,.145],[.175,1.254,.299],[.029,1.137,.322]],.065,9),i.ball(Bo,0,1.216,.27,.16,.115,.067);for(let e=0;e<6;e++)i.ball(Bo,.048*e-.134,1.201-.036*e,.335+.016*ft(e/2),.075,.07,.065,Re(),8)}function R2(i,e){let t=e?16767664:16764603;i.ball(t,0,-.024,.037,.199,.218,.193,Re(),14),i.ball(t,0,-.089,.109,.159,.146,.149);for(let n of jt)i.ball(e?14914664:15963253,.104*n,-.058,.192,.058,.03,.032),i.ball(16773071,.075*n,-.019,.21,.051,.027,.014,Re(0,.16*n,0)),i.ball(2496794,.065*n,-.022,.225,.019,.025,.011),i.ball(xp,.081*n,.022,.221,.059,.016,.016,Re(0,.276*n,.23*n)),i.ball(3022104,.058*n,-.103,.244,.078,e?.024:.048,.027,Re(0,.25*n,-n*(e?.46:.39))),e&&i.stroke(2628890,[[0,-.082,.263],[n*.092,-.113,.241],[n*.114,-.177,.211]],.019,6),e||(i.ball(xp,.194*n,-.013,.069,.021,.092,.061),i.ball(t,.199*n,-.04,.009,.042,.059,.045));if(i.ball(e?16761472:16762021,0,-.058,.237,e?.05:.066,e?.052:.061,e?.051:.067),i.ball(7549992,0,-.159,.237,.054,.009,.01),e){i.lathe([[-.188,.001,.001,0,1333141],[-.124,.214,.129,-.067,419759],[-.015,.238,.19,-.065,493777],[.126,.216,.191,-.069,767970],[.214,.157,.156,-.095,1755367],[.27,.103,.096,-.138,2281439],[.287,.067,.063,-.151,2938597],[.296,.001,.001,-.157,3331557]],18);for(let n=0;n<16;n++){let s=ml*n/16,r=1+.101*Vn(7*s);i.ball(Bo,.217*ft(s),.195*Vn(s),.14+.032*Vn(s),.084*r,.101*r,.096*r,Re(),10)}Tp(i,0,-.101,-.039,.239,.219,.082,15)}else{i.ball(3745054,0,.008,-.035,.226,.22,.211),i.lathe([[-.016,.241,.248,0,5977643],[.013,.251,.261,0,10846313],[.047,.262,.263,0,11898481],[.061,.258,.253,0,9594446],[.07,.241,.241,0,7688256],[.087,.231,.235,0,7360576],[.161,.211,.212,0,7819582],[.227,.143,.149,-.018,8873040],[.246,.001,.001,-.031,10053977]],18),i.ball(6899509,0,.04,-.242,.078,.07,.078),i.stroke(10780775,[[-.122,.216,-.12],[-.052,.178,-.181],[.031,.125,-.217],[.032,.071,-.251]],.012,7);for(let n of jt)i.ball(8544847,.068*n,-.019,-.316,.052,.052,.142,Re(-.65,n*-.514,0)),i.stroke(10517600,[[0,.042,-.271],[n*.055,-.017,-.361],[n*.101,-.085,-.396]],.017,7);i.ball(4335138,0,-.221,.165,.081,.038,.063)}}function C2(i){i.lathe([[.293,.002,.002,0,2627605],[.299,.325,.259],[.363,.361,.279,0,5125161],[.62,.31,.25,0,4468004],[.708,.291,.216,0,4927783],[.86,.299,.25,0,4796712],[1.086,.328,.247,0,5650482],[1.226,.239,.208,0,5519921],[1.234,.001,.001]],14),i.ball(14929584,0,1.202,0,.22,.118,.201),i.bar(8144178,[0,.668,0],[0,.736,0],.305,.234,16).box(9987650,0,.707,.245,.085,.056,.022);for(let e of jt)i.stroke(4270366,[[e*.159,.908,.224],[e*.214,1.199,.11],[e*.2,1.217,-.111],[e*.168,.962,-.197]],.043,9).ball(12548919,e*.172,1.031,.217,.02)}function I2(i,e){let t=e?8413500:10906173;i.ball(t,0,0,0,.115,.099,.129);for(let n=0;n<4;n++)i.ball(e?9464641:t,(n-1.5)*.047,-.028,.097-.009*Sx(n-2),.025,.047,.083,Re(.23,0,0),8);i.ball(t,.082,.032,.069,.043,.046,.079,Re(0,-.4,0))}function wp(){let i=rn(null,"Orange spear",e=>{e.bar(15169807,[0,0,-.916],[0,0,.76],.061,.061,10).bar(16751369,[0,0,-.816],[0,0,.776],.064,.064,10).bar(8338717,[0,0,.715],[0,0,.802],.067,.067),e.lathe([[.734,.001,.001,0,9010821],[.819,.157,.085,0,M2],[1.205,.002,.002,0,16184062]],4,Re(Sn/2,0,0))},bp);return i.userData.pose=()=>{},i}function Fo(i,e,t){return rn(i,e,t)}function P2(i,e,t){let n=e?"ParkA":"Ranger",s=Fo(i,n+" thigh",u=>u.ball(e?6898219:4008486,0,-.132,0,.124,.178,.129)),r=Fo(i,n+" calf",u=>{u.ball(e?9853992:4533280,0,-.119,0,.114,.167,.12),e&&u.bar(11431465,[0,-.129,0],[0,-.065,0],.126,.126,10).bar(16036660,[0,-.11,0],[0,-.08,0],.13,.13,10)}),o=Fo(i,n+" boot",u=>w2(u,e)),a=Fo(i,n+" upper arm",u=>{u.ball(e?964328:15588049,0,-.142,0,e?.186:.13,.298,e?.188:.127,Re(),14)}),c=Fo(i,n+" forearm",u=>{u.lathe([[-.326,.04,.04,0,e?616619:12691853],[-.269,e?.154:.113,e?.162:.117],[-.063,e?.171:.123,e?.177:.123,0,e?961505:15983824],[.039,e?.159:.113,e?.154:.109,0,e?635878:16114630],[.119,.023,.025]],12),e?(Tp(u,0,-.234,0,.143,.145,.077,11),u.ball(765926,0,.013,0,.167,.133,.162,Re(),12)):u.bar(16309958,[0,-.249,0],[0,-.143,0],.134,.127,12)}),l=Fo(i,n+" glove",u=>I2(u,e));return t===1&&(l.rotation.y=Sn),{thigh:s,shin:r,shoe:o,arm:a,wrist:c,palm:l,s:t}}var gx=Qe(0,-1,0);function xx(i,e,t,n,s,r,o){let a=n.clone().sub(t),c=Hn(.001,a.length());a.multiplyScalar(1/c),s.addScaledVector(a,-s.dot(a)).normalize();let l=(r*r-o*o+c*c)/(2*c),u=v2(Hn(0,r*r-l*l));i.position.copy(t),e.position.copy(t).addScaledVector(a,l).addScaledVector(s,u);let h=e.position.clone().sub(t);i.scale.y=h.length()/r,i.quaternion.setFromUnitVectors(gx,h.normalize()),h.subVectors(n,e.position),e.scale.y=h.length()/o,e.quaternion.setFromUnitVectors(gx,h.normalize())}var Oo=[[26,0,.06,0,.14,-.53,.82,.49,.51,.85,.31],[28,.58,.09,-.04,.168,.08,1.04,.62,.49,1.05,.38],[31,1.67,.122,-.08,.176,.49,1.041,.395,.698,1.184,.123],[36,2.587,.018,-.042,.04,.374,1.352,-.316,-.703,1.578,-.66],[42,2.683,.055,-.055,.11,.42,1.481,-.414,-.722,1.564,-.703],[46,2.76,.025,-.053,.08,.63,.979,.054,-.37,1.562,-.809],[50,.83,.11,-.041,.045,.153,.97,.61,.74,1.47,-.4],[54,.162,-.072,0,-.256,-1.093,1.325,.224,.536,1.448,.627],[59,.023,-.084,.039,-.292,-1.191,1.511,.105,.396,1.348,.71],[69,.007,.025,.005,-.139,-1.127,1.311,.095,.271,1.077,.814],[76,-.07,.202,-.038,.12,-.86,.899,.401,.21,.907,.772],[81,-.078,.243,-.117,.228,-.351,.648,.787,.149,.809,.793],[86,.077,.291,-.149,.199,-.103,.645,.799,.153,.687,.836],[97,.184,.461,-.196,.123,-.071,.62,.964,.081,.642,.968],[111,.232,.49,-.214,.129,-.05,.654,.931,.093,.683,.978],[115,-.049,-.296,-.038,-.312,-.07,.839,.706,.074,.831,.698],[120,-.182,-.62,.012,-.397,-.075,1.581,.411,.088,1.56,.409],[125,-.191,-.64,.01,-.411,-.074,1.793,.381,.085,1.772,.38],[131,-.188,-.571,.012,-.352,-.065,1.653,.462,.074,1.64,.451],[137,-.093,-.28,-.024,-.125,-.086,1.209,.61,.089,1.204,.63],[141,-.057,.119,-.104,.115,-.296,.947,.605,.28,.814,.626],[146,-.016,.16,-.14,.138,-.404,.973,.526,.414,.806,.54],[151,0,.072,0,.211,-.516,.678,.339,.506,.659,.224],[157,0,.01,0,.122,-.597,.563,.089,.598,.561,.073],[164,0,-.062,0,.04,-.471,.832,.553,.47,.824,.568]];function L2(i){let e=0;for(;e<Oo.length-2&&Oo[e+1][0]<i;)e++;let t=Oo[e],n=Oo[e+1],s=Oo[e-1]||t,r=Oo[e+2]||n,o=n[0]-t[0],a=pl((i-t[0])/o);function c(l,u,h,f){return(u[f]-l[f])*(h[f]-u[f])<=0?0:o*(h[f]-l[f])/(h[0]-l[0])}return t.map((l,u)=>l+(n[u]-l)*a*a*(3-2*a)+a*(1-a)*((1-a)*c(s,t,n,u)-a*c(t,n,r,u)))}function Tx(i){let e=Zi(null,i?"Fisher":"Watchman"),t=Zi(e,"Centre of gravity"),n=rn(t,i?"Hooded parka":"Overalls",i?A2:C2),s=i?rn(t,"Swinging hem",E2,zs,0,.787,0):null,r=rn(n,i?"Fur hood":"Bandana",c=>R2(c,i),zs,0,i?1.503:1.425,.038);i?n.scale.set(.975,1.056,.981):n.scale.set(1.036,1.014,1.045);let o=jt.map(c=>P2(t,i,c)),a=e.userData;return a.grip=Zi(o[1].palm,"Rope anchor",0,.03,.025),i||(a.weapon=wp(),o[0].palm.add(a.weapon)),a.pose=(c=0,l="idle",u=0)=>{var G,O,Y,Q,me,ne,Ee,_e,ce;let h=a.motion,f=(G=h==null?void 0:h.load)!=null?G:+(l==="carry"),d=(O=h==null?void 0:h.speed)!=null?O:+(l==="run"||l==="carry"),p=(Y=h==null?void 0:h.cast)!=null?Y:l==="fish"?26+c%2.31*60:-1,y=Mn(26,31,p)*(1-Mn(138,157,p)),g=y?L2(p):null,m=(z,N)=>g?z+(g[N]-z)*y:z,x=(Q=h==null?void 0:h.flinch)!=null?Q:+(l==="hit"),S=l==="dead",_=(me=h==null?void 0:h.drive)!=null?me:d,w=(h==null?void 0:h.turn)||0,b=(h==null?void 0:h.dip)||0,E=(h==null?void 0:h.reach)||0,v=(ne=h==null?void 0:h.phase)!=null?ne:(c*60-836)*Sn*.075+Sn/2+u,T=ft(v),C=ft(3.83*c+u),P=(Ee=h==null?void 0:h.throw)!=null?Ee:+(l==="attack"),L=(_e=h==null?void 0:h.thrust)!=null?_e:P,F=d*(1-y),D=m(F*(.01+.082*T*T)*(1-.23*f)-.104*b-.027*E,3)+.016*C,k=(h==null?void 0:h.twist)||0,J=f*(1-d)*.029;t.position.y=S?.336:D,t.rotation.z=S?1.52:F*.033*T-.078*w+((h==null?void 0:h.roll)||0);let X=g?g[1]*y/2.76:0;t.position.x=S?.65:-.035*X+.035*F*Vn(v)+.011*ft(c*2.13+u),n.rotation.x=m(_*(i?.191:.168)-.1*f-.398*x+.17*L+(i?.015:.031)+J+.078*E+.12*(d-_)+.022*C,2),n.rotation.y=m(d*(i?.306:.232)*(1-.67*f)*ft(v+.31)-.29*L+.17*w+.053*ft(c*2.4+u)+k,1),n.rotation.z=F*.047*ft(v-.44)-.039*w-.062*E+.012*C,n.position.z=-.665*n.rotation.x,n.updateMatrix(),i&&(s.position.set(0,.739+.037*d,.006).applyMatrix4(n.matrix),s.rotation.set(.026+.185*_-.18*y,n.rotation.y-.41*F*T-.67*k-.23*w-.73*X,.156*F*ft(v-.56)+.059*w,"YXZ"),s.scale.set(.983+.069*d,.998+.011*C,1+.108*d)),r.rotation.set(m((i?.154:-.084)-.063*_-.034*f-.43*x+.012*C+.036*E,4),(-.68+.47*y)*n.rotation.y+.042*ft(c*1.96+u)+.069*w,.021*C-.083*x-.025*F*T+.037*w);for(let z of o){let N=z.s,ee=N*T,se=Xg(v,N,i?gt.stride:4.08),ae=y*.081*ft(Sn*Hn(0,X))*(N===1?1:.32),ve=F*se.lift,je=(1-y)*(i?.019:.065)*N+y*(.231*N-.034),q=z.shoe.position.set((i?.158:.146)*N-t.position.x,.108-D+.255*ve+ae,F*(se.z-.031)+(1-F)*je);q.applyAxisAngle(mx,-t.rotation.z),i&&z.shoe.scale.set(1.041,1.035,1.01),z.shoe.rotation.set(F*se.pitch,N*.139+.51*X,N*ve*.105-t.rotation.z);let ue=Qe((i?.157:.132)*N,.643,0).applyMatrix4(n.matrix);xx(z.thigh,z.shin,ue,q,Qe(N*.123,0,1),.338,.317);let de=Qe((i?.391:.313)*N,i?1.181:1.101,.009).applyMatrix4(n.matrix),fe=Qe(N*((i?.61:.483)+.017*C),(i?.507:.596)+.023*C,.076+.045*ft(c*2.4+u+N)),pe=ft(v-.23)*N;if(fe.lerp(i?Qe(N*(.505+.042*pe),.823-.178*pe+.077*pe*pe,.239-.424*pe):Qe(N*.464,.892-.164*pe,.225-.41*pe),d),fe.lerp(Qe(.449*N+.219*k,.911+.07*x+.014*pe*d-D+.057*((h==null?void 0:h.lift)||0)+.056*E,.536-.051*x-.262*N*k+.12*E),f),g&&fe.lerp(Qe().fromArray(g,N===1?8:5),y),z.palm.rotation.set(i?g&&p<150?.07:(1-d)*1.093+.286*d-.672*f:.03,N===1?Sn:0,.072*N,"YXZ"),!i&&N===-1){let Ne=c*60,Ge=(ce=a.ready)!=null?ce:u===1?0:Math.max(Mn(896,911,Ne)*(1-Mn(1365,1416,Ne)),Mn(1952,1972,Ne)*(1-Mn(2385,2424,Ne)),u===0||Math.abs(u-2.13)<.01?Mn(2934,2950,Ne):0),Je=Ge+(1-Ge)*P;fe.set(-.461+.085*L,1.043-.052*d*ee+Je*.294+.11*P-.19*L+.023*C,.363-.052*d*ee-.258*Je+.564*L-.08*P);let U=(1-Ge)*(-Sn/2+.135*d+.053*d*ee)+Ge*(-.128+.112*d*ee)+.047*C;a.weapon.rotation.set(U,Ge*.078,0)}x&&fe.lerp(h?Qe(.401*N,1.032,.537):Qe(.721*N,1.206,.059),x),z.palm.position.copy(fe);let ze=Qe(N*(i?.532:.247),-.465,-1.202);if(d>.01&&ze.lerp(Qe(N*.81,-.299,-.566),d),f>.01&&ze.lerp(Qe(N*.613,-1.162,-.531),f),xx(z.arm,z.wrist,de,fe,ze,i?.368:.305,i?.395:.324),i){let Ne=fe.clone().sub(z.wrist.position).normalize();z.palm.quaternion.setFromUnitVectors(mx,Ne),z.palm.rotateZ(-N*(.711+.859*f)),z.palm.scale.setScalar(1-.179*f)}}},a.pose(),e}function Ex(){return Tx(!0)}function Ep(){return Tx(!1)}var Ax=new Ie(1.29,1.26,.001),vp=new Tt({vertexColors:!0,roughness:.82});vp.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    float yellowPanel = smoothstep(.37,.75,min(diffuseColor.r,diffuseColor.g)-diffuseColor.b);
    totalEmissiveRadiance += diffuseColor.rgb*(.115+.30*yellowPanel);
  `)};function D2(i){let n=Ax,s=16775936,r=5066326;for(let a of jt){let c=a*.128;i.ball((l,u)=>l.z>.46&&Math.sin(u*2.28)>.03?9077633:4207933,c,.085,.056,.115,.092,.193,Re(0,a*.099,0),8).lathe([[.062,.1,.101,0,4207933,c],[.283,.114,.107,0,3748920,c],[.292,.117,.108,0,16776186,c],[.353,.117,.109,0,16776186,c],[.361,.119,.118,0,2170154,c],[.633,.129,.138,0,1578529,c]],8)}i.lathe([[.508,.002,.002,0,11169792],[.515,.282,.242,0,15386371],[.637,.292,.254,0,s],[.837,.274,.217,0,n],[1.059,.307,.249,0,n],[1.158,.242,.213,0,16773157],[1.204,.006,.005]],10),i.stroke(8736025,[[-.128,.824,.214],[-.064,.882,.236],[.074,.882,.236],[.145,.824,.222]],.029,5,5).ball(5582370,0,.888,.247,.062,.026,.023,Re(),6).ball(n,.309,.909,.028,.124,.29,.128,Re(-.245,0,.083),8).ball(4207933,.335,.601,.118,.093,.143,.104,Re(),8).bar(6709088,[.334,.642,.102],[.328,.714,.069],.118,.111,8).lathe([[.997,.172,.166,.036,12104102],[1.034,.304,.297,.073,15458016],[1.122,.344,.319,.064,16776186],[1.199,.337,.302,.056,16776186],[1.255,.282,.248,.036,16776440],[1.291,.105,.095,.044,16776186]],12).ball(16762545,0,1.36,.115,.178,.168,.206,Re(),10).ball(16763572,0,1.352,.31,.033,.038,.046,Re(),6).ball(r,0,1.489,.028,.182,.14,.193,Re(),10);for(let a of jt)i.ball(2628643,a*.071,1.377,.31,.018,.022,.014,Re(),6).ball(xp,a*.073,1.403,.31,.051,.015,.014,Re(0,.35*a,.138*a),6).ball(r,a*.139,1.46,.114,.068,.108,.115,Re(.33,0,a*.28),7);let o=[[-.132,1.48,.091,-.225,1.651,-.026,.112],[.011,1.49,.121,.087,1.716,-.015,.156],[.117,1.478,.095,.207,1.676,.012,.103],[-.067,1.491,.092,-.118,1.694,-.071,.133],[.048,1.473,-.034,.097,1.668,-.201,.13],[.001,1.518,.172,-.043,1.362,.297,.105],[.096,1.468,.092,.144,1.377,.25,.095]];for(let[a,c,l,u,h,f,d]of o){let p=Qe(.85*a,1.498+.85*(c-1.49),.85*l),y=Qe(.85*u,1.498+.85*(h-1.49),.85*f),g=p.distanceTo(y),m=.85*d;i.lathe([[0,m,m,0,r],[g*.56,m*.71,m*.7,0,5461339],[g,.002,.002,0,6185060]],6,bx(p,y),p)}}function Rx(){let i=Zi(null,"Guest"),e=rn(i,"Yellow down jacket",D2,vp),t=rn(e,"Waving sleeve",n=>{n.ball(Ax,0,-.181,0,.121,.278,.124,Re(),7).bar(6707021,[0,-.415,0],[0,-.346,0],.114,.12,7).ball(4273719,0,-.503,.034,.106,.119,.106,Re(),7).ball(5850170,.083,-.493,.074,.036,.059,.052,Re(),5);for(let s of[-.054,0,.054])n.ball(7034963,s,-.561,.086,.03,.039,.05,Re(),5)},vp,-.27,1.088,.011);return i.userData.pose=(n=0,s=0,r=0)=>{let o=n*4.07+r,a=n*1.61+r*3.143,c=Mn(.353,.851,ft(a));e.rotation.y=.102*ft(o*.622)+.013-.094*s,e.rotation.x=.059+.039*ft(o)+.095*s,e.scale.y=1+.013*ft(o)+.039*c,t.rotation.set((-.19-c*(2.49+.438*ft(n*14.23+r)))*(1-s)-1.95*s,.08+.14*s,-.127-c*.127+.12*ft(o))},i.userData.pose(),i}var yp=class extends Tt{constructor(){super({vertexColors:!0,roughness:.94})}onBeforeCompile(e){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float facingBear=abs(dot(normal,normalize(vViewPosition)));
      float edgeBear=1.-smoothstep(.08,.229,facingBear);
      float hitBear=clamp(emissive.r*5.26,0.,1.);
      float snowBear=smoothstep(.39,.89,diffuseColor.r);
      vec3 neutralBear=outgoingLight*vec3(.958,1.031,1.008);
      float furLight=dot(neutralBear,vec3(.22,.67,.11));
      vec3 icyBear=mix(neutralBear,vec3(.983,1.,1.02)*furLight,.46);
      icyBear=mix(icyBear,vec3(.847,.857,.878),.59*(1.-smoothstep(.68,1.55,furLight)));
      outgoingLight=mix(outgoingLight,icyBear,snowBear*(1.-hitBear));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.75,.64,.61),.47*(1.-snowBear));
      outgoingLight+=hitBear*vec3(.002,.29,.253)*smoothstep(.23,.82,furLight);
      outgoingLight*=mix(vec3(1.),vec3(1.,.57,.58),hitBear*(1.-smoothstep(.25,.87,facingBear)));
      outgoingLight*=1.-edgeBear*.154;
      #include <opaque_fragment>`)}},_x=new yp,Mp=class extends Tt{constructor(){super({side:cn})}onBeforeCompile(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0076;"),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=vec3(.089,.082,.106)+emissive*.22;
#include <opaque_fragment>`)}},N2=new Mp;function U2(i){i.lathe([[-1.084,.003,.003,-.684,14737891],[-1.039,.181,.199,-.683,15658734],[-.967,.313,.322,-.697,15987699],[-.863,.394,.391,-.716,16185336],[-.704,.44,.438,-.723,16382714],[-.526,.431,.422,-.71,16316664],[-.328,.39,.391,-.702,16185337],[-.105,.376,.376,-.687,16119800],[.081,.393,.402,-.687,16250872],[.24,.424,.441,-.704,16316922],[.392,.426,.453,-.722,16514043],[.526,.4,.426,-.736,16448508],[.65,.361,.394,-.734,16448251],[.773,.329,.358,-.72,16382458],[.855,.302,.307,-.711,16185079],[.94,.274,.255,-.708,16053750],[1.012,.217,.202,-.709,15856371],[1.084,.104,.106,-.703,15592941],[1.122,.003,.003,-.7,15395562]],24,Re(Sn/2)),i.ball(15658735,0,.703,-1.002,.062,.062,.109,Re(.32),10)}function F2(i){i.lathe([[-.311,.002,.002,.005,15658734],[-.239,.213,.195,.004,16119285],[-.151,.294,.262,.003,16316665],[-.047,.32,.284,.013,16645629],[.045,.309,.275,.014,16645629],[.159,.268,.235,.017,16579836],[.243,.218,.18,.027,16448251],[.302,.174,.144,.039,16250871],[.369,.162,.118,.051,16316664],[.434,.15,.1,.053,16382457],[.493,.13,.082,.052,16250871],[.525,.088,.06,.051,15198184],[.541,.003,.003,.054,14145495]],24,Re(Sn/2));for(let e of jt){i.ball(15658735,e*.254,.17,-.037,.071,.106,.04,Re(-.31,e*.73,-e*.43),15).ball(11700108,e*.271,.191,-.019,.048,.072,.022,Re(-.26,e*.69,-e*.42),13).ball(8409686,e*.277,.183,-.012,.035,.046,.018,Re(-.32,e*.69,-e*.4),12).ball(16053492,e*.249,.118,.022,.059,.082,.067,Re(),11).ball(8944508,e*.162,.055,.254,.046,.031,.036,Re(0,e*.61,e*.23),12).ball(1052174,e*.156,.051,.269,.035,.029,.033,Re(0,e*.62,e*.28),13).ball(16316663,e*.149,.062,.297,.006).ball(16382457,e*.169,.106,.195,.103,.037,.061,Re(0,e*.54,e*.31),12).ball(16119285,e*.071,-.101,.41,.089,.068,.109,Re(),12).ball(6510424,e*.131,-.098,.446,.007).ball(6707288,e*.107,-.118,.485,.006).ball(6313045,e*.126,-.127,.462,.007).lathe([[-.234,.001,.001,0,16775399],[-.196,.019,.02],[-.142,.026,.031]],9,Re(),Qe(e*.103,0,.418));for(let t of[.026,.064])i.lathe([[-.19,.01,.009,0,16775401],[-.163,.019,.017],[-.139,.019,.016]],8,Re(),Qe(e*t,0,.448))}i.ball(1446934,0,-.043,.522,.089,.051,.043,Re(.34,0,0),17).ball(3747634,0,-.016,.537,.047,.012,.016).ball(3737878,0,-.163,.313,.148,.026,.16).ball(4720157,0,-.194,.244,.141,.103,.111)}function Cx(){let i=Zi(null,"Polar bear"),e=Zi(i,"Balance",0,.65,0),t=Zi(e,"Shoulder girdle",0,-.65,0),n=rn(t,"White coat",U2,_x),s=rn(n,"Polar bear head",F2,zs,0,.767,.847),r=rn(s,"Lower jaw",u=>{u.ball(16185078,0,-.047,.135,.145,.073,.193,Re(),14).ball(5770790,0,-.004,.135,.122,.048,.163,Re(),13).ball(13056084,0,.019,.154,.086,.027,.111);for(let h of jt)u.lathe([[.018,.02,.017,0,16118758],[.078,.001,.001]],7,Re(),Qe(h*.091,0,.217))},zs,0,-.174,.151);i.userData.mouth=Zi(s,"Bite",0,-.216,.357);let o=[];for(let u of jt)for(let h of jt){let f=h===1,d=rn(t,f?"Foreleg":"Haunch",g=>{let m=f?-.067:.058,x=f?1:1.095;g.lathe([[-.463,.012,.012,m,15527150],[-.435,.112,.119,m,15790321],[-.371,.17,.175,m,15987700],[-.305,.189,.207,m*.88,16053493],[-.185,.212,.238*x,m*.64,16119286],[-.065,.222,.265*x,m*.29,16316664],[.065,.215,.258*x,0,16316664],[.161,.177,.209*x,.007,16316664],[.238,.109,.133*x,.014,16316664],[.275,.017,.021,.012,16316664]],18)},zs,.264*u,.72,f?.468:-.639),p=rn(d,f?"Forearm":"Hock",g=>{g.lathe([[-.357,.001,.001,.018,14803682],[-.322,.117,.123,.015,15856114],[-.224,.144,.147,.003,15987700],[-.11,.156,.162,f?-.011:-.024,16053493],[-.029,.17,.173,-.009,16185079],[.048,.168,.172,0,16185079],[.117,.123,.125,0,16185079],[.151,.002,.002,0,16185079]],16)},zs,0,-.344,f?-.061:.055),y=rn(p,"Bear paw",g=>{g.ball(16053492,0,.009,.042,.15,.12,.18,Re(.19,0,0),16).ball(7958125,0,-.107,.059,.079,.011,.077);for(let m=-2;m<=2;m++){let x=m*.048,S=.154-m*m*.012;g.ball(15921907,x,-.035,S,.05,.064,.076,Re(),9).ball(3550513,x*1.06,-.066,S+.053,.014,.017,.035,Re(.19,0,0),8).ball(6903392,x,-.096,S-.002,.018,.011,.019,Re(),7)}},zs,0,-.283,.002);o.push({limb:d,shank:p,paw:y,s:u,k:h})}let a=[];i.traverse(u=>{u.isMesh&&(u.material=_x,a.push(u))});for(let u of a){let h=new Xe(u.geometry,N2);h.name="Bear silhouette",h.castShadow=h.receiveShadow=!1,u.add(h)}let c=Qe(),l=(u,h,f,d)=>{c.set(h,f,d);for(let p=u;p!==i;p=p.parent)c.multiply(p.scale).applyQuaternion(p.quaternion).add(p.position);return c.y};return i.userData.pose=(u=0,h="idle",f=0,d=0,p=-1,y="h",g=0)=>{let m=h==="attack",x=h==="carry",S=pl(d),_=f%2===0,w=p>=0?p:h==="dead"?.6:0,b=p>=0||h==="dead"||h==="hit",E=b?Mn(-.037,.053,w):0,v=y==="v"&&(f===6||f===8),T=!v&&(f===6||f===8||f===11),C=f===4||T,P=f===1||f===3||f===7||f===10||f===12?-1:1,L=b?Mn(0,.094,w)*(1-Mn(.095,.333,w)):0,F=b?Mn(.112,.392,w):0,D=b?Mn(.239,.461,w):0,k=b?ft(pl((w-.206)/.317)*Sn):0,J=v?Mn(.052,.389,w):0,X=m?.17*ft(Sn*S)*(1-E):0,G=x?.27*ft(Sn*S):0,O=(h==="idle"?0:1-S)*(1-E),Y=g*ml/2.19+f*.81,Q=Vn(Y),me=ft(Y),ne=.93,Ee=O*ne*Q,_e=-(_?1.237:1.214)*S,ce=m?Hn(Mn(.12,.68,S),.49*X):0;e.rotation.order="YXZ",e.rotation.x=_e-.121*X+.036*O*me+.215*L+.118*F-.063*D,e.rotation.y=.033*O*me+(T?-.094:.109)*L*P,e.rotation.z=.033*O*me+P*(C?T?-.37*L+.153*F+.31*D:.29*E+.36*F-.12*D:1.49*F+.176*k+.156*L),v&&(e.rotation.z=.34*E+1.23*J+.17*k,e.rotation.y-=.19*L+(f===6?.905:1.036)*J,e.rotation.x+=.08*J),e.position.x=-.291*J,e.position.z=-.191*J,e.position.y=.651+.64*ft(-_e)+.022*S+.755*X-.076*G+O*(.037+.073*ne*Hn(0,Q))+.175*L-(C?.173:.143)*F+.048*k,n.scale.set(1.05+.064*S+.057*E,1.002+.013*S,1+.063*Ee+.043*X-.038*E),n.position.y=.008*ft(u*4.28+f)-.042*F,n.rotation.set(.036*O*me-.006*S+.034*L,-.041*P*F,.018*Ee),s.position.set(0,.712+.029*S-.016*x-.088*F,.856+.071*S+.029*X);let z=_?-.217*S:.137*S;s.rotation.set(.126+.062*O*ft(Y-.41)+(_?.116:.611)*S-.187*X+.025*x+.155*F-.161*k,z+.045*Vn(u*2.34+f)-P*.144*F+.062*L,.032*me-.055*F+.123*S*(_?0:1)),r.rotation.x=.014+ce*(_?1.06:.163)+(x?.22:0)+.104*F+.117*L;let N=10;for(let{limb:ee,shank:se,paw:ae,s:ve,k:je}of o){let q=je===1,ue=ve===1,de=q&&_?S:0,fe=Y+(ue?-.17:.34)+(q?.714:-.12),pe=Vn(fe)*ne,ze=ft(fe),Ne=Hn(0,pe),Ge=q?.581:1.465,Je=q?_?.701:1.22:_?1.157:.775,U=q?.307-.799*pe:-.105+.89*pe,dt=q?-.57-.394*Hn(0,-pe):.591+.158*Hn(0,pe),nt=q?.23:-.236,R=nt+(U-nt)*O,M=q?-.474:.496;M+=(dt-M)*O,R+=(Ge-R)*X,M+=((q?-.78:.201)-M)*X,R+=(Je-R)*S,M+=((q?-.651:.234)-M)*S,R+=((T?q?-.936:ue?.78:-.468:f===4?q?1.17:.483:f===5?q?.068:-.031:f===7||f===10?q?.4:.43:q?-.728:.563)-R)*E+(.31*L+.178*k)*ve,M+=((q?-.49:.659)-M)*E,v&&(R+=(q?.28:ve===1?.09:.86)*L,R+=(q?.587:-.838)*J,M+=(q?.246:-.186)*J);let te=T?q?.21:.612-.449*D:f===4?q?.88:.786:f===1||f===3||f===5?(q?.344:.676)*(1-.987*F):.22,ge=(q?.085:.078)+S*(q?_?1.067:.791:.102)+(q?.678:.131)*X+te*E+.113*L+O*(q?.133:.204);ee.rotation.set(R,0,ve*(ge+(v&&!q?.208*L:0))),ee.scale.set(q?1.06:1.083,1+.087*X+.072*Ne*O,1.048),ee.position.set(ve*((q?.292:.276)+.055*S+.055*X+.034*O),.748-.087*G+.025*S-.087*O*pe*pe-.039*E,(q?.443:-.631)+(q?.047:-.078)*Ee+(q?.043:-.099)*X),se.rotation.set(M,.073*ve*L,-ve*(.758*de+.077*X+.16*E));let xe=q?0:1.175*X+1.296*Ne*O;ae.scale.set(1.044,1.06,1.146),ae.rotation.set(-(R+M+_e)*.872+.193*O*Hn(0,-ze)+xe+(q?.421:.023)*S+.322*E+(q?.387:0)*X,0,-.068*ve*O*ze-.162*ve*E),N=dl(N,l(ae,0,-.116,.032),l(ae,0,-.089,.196)),b&&(N=dl(N,l(ae,.142,0,.042),l(ae,-.142,0,.042),l(ae,0,.116,.023),l(ae,0,.012,-.127)))}if(b)e.position.y+=Hn(0,dl(.265,-.03-N));else{let ee=ne*O*Hn(0,Vn(Y-.15))**2*.106;e.position.y+=Hn(-.141,dl(.141,ee-N))*(1-X)*(1-.42*G)}},i.userData.grab=(u,h)=>{e.position.y+=.138*h,i.updateMatrixWorld(!0);let f=new I(1,0,0).applyQuaternion(i.quaternion);for(let{limb:d,shank:p,paw:y,s:g,k:m}of o){if(m!==1)continue;let x=u.clone().addScaledVector(f,g*.226),S=d.getWorldPosition(Qe()),_=x.distanceTo(S),w=[d,p].map(E=>E.quaternion.clone());for(let E=0;E<5;E++)for(let v of[p,d]){let T=v.getWorldPosition(Qe()),C=v.parent.getWorldQuaternion(new Gt).invert(),P=y.getWorldPosition(Qe()).sub(T).applyQuaternion(C).normalize(),L=x.clone().sub(T).applyQuaternion(C).normalize(),F=new Gt().setFromUnitVectors(P,L);v.quaternion.premultiply(F),v.updateMatrixWorld(!0)}let b=h*(.95-.27*Mn(.84,1.4,_));d.quaternion.slerp(w[0],1-b),p.quaternion.slerp(w[1],1-b),y.rotation.x*=1-b*.62}i.updateMatrixWorld(!0)},i.userData.pose(),i}var fl=[[0,16775925],[.265,16579317],[.47,15856879],[.52,13036763],[.58,4450237],[.655,825529],[.731,1908677],[.83,1050265],[1,721746]],Sp={value:0};function Ix(i){let e=bp.clone();return e.roughness=i?.345:.282,e.metalness=.02,i&&(e.defines={...e.defines,SUBMERGED_TUNA:1}),e.onBeforeCompile=t=>{t.uniforms.fishClock=Sp,t.vertexShader=`
      varying vec3 bodyLocal; varying vec3 bodyWorld; varying float depthFish;
      #ifdef SUBMERGED_TUNA
        attribute vec3 swimStroke;
        // A travelling lateral wave bends the tail, finlets and caudal fork
        // together. The steering bias points to the inside of a turn.
        vec2 bendFish(float z) {
          float arm=max(0.,.57-z);
          float phase=swimStroke.x+3.78*z;
          float wave=swimStroke.y*sin(phase)+swimStroke.z;
          return vec2(arm*arm*wave,arm*(arm*3.78*swimStroke.y*cos(phase)-2.*wave));
        }
      #endif
    `+t.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      #ifdef SUBMERGED_TUNA
        objectNormal.z-=objectNormal.x*bendFish(position.z).y;
        objectNormal=normalize(objectNormal);
      #endif
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 swimmer=modelMatrix;
        #ifdef USE_INSTANCING
          swimmer=swimmer*instanceMatrix;
        #endif
        bodyLocal=position;
        depthFish=-swimmer[3].y;
        #ifdef SUBMERGED_TUNA
          vec2 stroke=bendFish(position.z);
          transformed.x+=stroke.x;
          transformed.z+=.41*stroke.x*stroke.x;
        #endif
        bodyWorld=(swimmer*vec4(transformed,1.)).xyz;
      `),t.fragmentShader=`varying vec3 bodyLocal; varying vec3 bodyWorld; varying float depthFish; uniform float fishClock;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
        float z=bodyLocal.z;
        // Streak of reflected skylight along the dorsal ridge.
        float stripe=exp(-pow(abs(bodyLocal.x-.053-.009*sin(6.*z)),2.)*9400.);
        float crest=stripe*smoothstep(.097,.165,bodyLocal.y)*(1.-smoothstep(.076,.36,abs(z-.14)));
        float facing=max(0.,dot(normal,normalize(vViewPosition)));
        float nacre=pow(max(0.,1.-facing),3.);
        float blue=smoothstep(.015,.143,bodyLocal.y)*(1.-smoothstep(.43,.631,z));
        #ifdef SUBMERGED_TUNA
          float sunlight=sin(5.5*bodyWorld.x+fishClock*1.85)+cos(7.5*bodyWorld.z-fishClock*2.05);
          float scattering=.98*smoothstep(.393,1.48,depthFish);
          float silver=(1.-smoothstep(-.052,.105,bodyLocal.y))*smoothstep(.048,.113,abs(bodyLocal.x));
          outgoingLight*=vec3(.168,.803,.625)*(.89+.096*sunlight);
          outgoingLight+=vec3(.001,.014,.132)+vec3(.004,.002,.095)*blue;
          outgoingLight+=vec3(.068,.589,.094)*silver*(1.-smoothstep(.54,1.02,depthFish));
          outgoingLight+=vec3(2.43,1.37,.83)*crest*(1.-smoothstep(.46,.855,depthFish));
          float tip=smoothstep(.227,.287,bodyLocal.y)*smoothstep(.116,.21,z);
          outgoingLight+=vec3(1.7,.36,.074)*tip*(1.-smoothstep(.45,.765,depthFish));
          outgoingLight=mix(outgoingLight,vec3(.039,.79,.735),scattering);
        #else
          // The dorsal stripe reflects blue sky even between adjacent fish.
          outgoingLight+=vec3(.008,.006,.091)*blue;
          outgoingLight+=vec3(.048,.051,.131)*nacre+vec3(.64,.75,.98)*crest*.34;
          float gill=exp(-pow(abs(z-.437),2.)*46.-pow(abs(bodyLocal.y-.046),2.)*380.);
          outgoingLight+=vec3(.012,.159,.065)*gill;
          outgoingLight+=vec3(.036,.048,.039)*(1.-smoothstep(-.095,.04,bodyLocal.y));
        #endif
        #include <opaque_fragment>`)},e}var vx=Ix(!1),O2=Ix(!0);function B2(i){for(let e=1;e<fl.length;e++){let[t,n]=fl[e-1],[s,r]=fl[e];if(i<=s)return Sr(n).clone().lerp(Sr(r),pl((i-t)/(s-t)))}return Sr(fl[fl.length-1][1])}function Mr(i,e,t,n,s,r=0){let o=e.map(([f,d])=>new le(f,d)),a=si.triangulateShape(o,[]),c=o.length,l=[],u=[];for(let f of jt)for(let d of o)l.push(r+f*s,d.x,d.y);for(let[f,d,p]of a)u.push(f,p,d,c+f,c+d,c+p);for(let f=0;f<c;f++){let d=(f+1)%c;u.push(f,d,c+d,f,c+d,c+f)}let h=new tt;h.setAttribute("position",new qe(l,3)),h.setIndex(u),h.computeVertexNormals(),i.stamp(h,(f,d)=>d%c===0?t:n)}function yx(i){let e=[[-.526,.022,.037,.009],[-.475,.028,.047,.013],[-.408,.04,.064,.017],[-.281,.063,.103,.015],[-.112,.102,.152,.017],[-.028,.117,.177,.018],[.065,.133,.201,.016],[.167,.144,.216,.009],[.263,.149,.221,.004],[.353,.146,.218,.001],[.429,.139,.205,0],[.502,.124,.181,0],[.595,.105,.145,.004],[.661,.079,.108,.011],[.723,.059,.072,.013],[.771,.038,.039,.015],[.809,.017,.014,.011],[.819,.002,.002,.01]];i.lathe(e.map(([t,n,s,r])=>[t,n,s,-r,(o,a)=>{let c=.5-.5*Vn(ml*a/24),l=B2(c);return t>.453&&l.lerp(Sr(c>.58?8614786:13944e3),.78*(t-.45)/.367),t<-.275&&l.lerp(Sr(3308433),.74*(-t-.28)/.25),l}]),24,Re(Sn/2));for(let t of jt)i.ball(11445667,t*.099,.035,.605,.013,.058,.056,Re(0,t*.31,0),10).ball(5325141,t*.112,.035,.604,.016,.039,.038,Re(0,t*.25,0),10).ball(1248546,t*.121,.036,.608,.012,.028,.027,Re(),8).ball(15399423,t*.133,.047,.614,.005,.007,.007,Re(),6),i.stroke(10262161,[[t*.099,.139,.422],[t*.14,.028,.427],[t*.117,-.087,.395],[t*.051,-.176,.413]],.0037,7,4),Mr(i,[[.017,.319],[.031,.263],[.027,.193],[-.006,.053],[-.042,-.068],[-.047,.106],[-.034,.263]],4809106,9411256,.009,.149*t),i.stroke(2241133,[[t*.159,.024,.269],[t*.159,.019,.154],[t*.156,-.031,-.055]],.006,6,4),i.bar(15055958,[t*.158,-.035,.074],[t*.158,-.041,-.058],.006,.006,4),i.stroke(13238271,[[t*.053,-.006,-.331],[t*.097,-.013,-.109],[t*.152,-.01,.233]],.004,6,4);i.ball(14340547,0,-.063,.714,.051,.024,.094,Re(.106,0,0),10).ball(2429993,0,-.033,.739,.054,.018,.069,Re(.36,0,0),8),Mr(i,[[.195,.42],[.283,.324],[.357,.205],[.343,.176],[.308,.164],[.251,.108],[.19,.078]],13618912,8884913,.016),Mr(i,[[.165,.054],[.275,-.111],[.279,-.154],[.241,-.108],[.146,-.104]],9409405,2504295,.009),Mr(i,[[-.145,.018],[-.271,-.1],[-.25,-.024],[-.218,.063],[-.166,.141]],14600544,5464458,.009),Mr(i,[[-.181,.408],[-.337,.322],[-.27,.293],[-.175,.246]],14342870,11118232,.008);for(let t of jt)for(let n=0;n<7;n++){let s=-.145-.045*n,r=.146-.0146*n+t*.013;Mr(i,[[t*r,s],[t*(r+.026),s-.039],[t*(r-.018),s-.033]],14067013,2503518,.005)}}function Mx(i){i.lathe([[-.118,.024,.032,-.006,799580],[-.048,.031,.036,-.007,1341330],[.025,.037,.042,-.007,4100494]],8,Re(Sn/2));for(let e of jt)Mr(i,[[e*.027,.014],[e*.101,-.016],[e*.158,-.048],[e*.215,-.106],[e*.261,-.179],[e*.283,-.248],[e*.261,-.239],[e*.203,-.189],[e*.145,-.148],[e*.072,-.117],[0,-.108],[-e*.013,-.039]],2066840,1057866,.015),i.stroke(2576489,[[0,0,-.047],[0,e*.119,-.064],[0,e*.219,-.138],[0,e*.277,-.229]],.007,7,5)}var Px=new Tt({color:463161,roughness:.9,emissive:329761,side:cn});Px.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=normal*.0122;`)};function sh(i=0){let e=i>0;if(e){let r=Zi(null,"Swimming bluefin"),o=rn(r,"Flexing torso and caudal fork",a=>{yx(a);let c=a.p.length;Mx(a);for(let l=c+2;l<a.p.length;l+=3)a.p[l]-=.51},O2);return o.geometry.setAttribute("swimStroke",new xi(new Float32Array(i*3),3).setUsage(Rn)),r.userData.pose=(a=0,c="run",l=0)=>{Sp.value=a,o.rotation.z=.079*Vn(.478*l),o.rotation.y=.029*ft(l+1.47)},r}let t=Zi(null,"Bluefin"),n=rn(t,"Tuna",yx,vx),s=rn(n,"Caudal fin",Mx,vx,0,0,-.51);if(!e)for(let r of[n,s]){let o=new Xe(r.geometry,Px);o.name=r.name+" \u2022 contour",r.add(o)}return t.userData.pose=(r=0,o="idle",a=0)=>{Sp.value=r;let c=(12.4+1.65*Vn(a*7.123))*r+a*3.7,l=o==="run"||o==="fish";n.rotation.y=l?.068*ft(c):0,n.rotation.z=l?.134*Vn(c*.48):0,s.rotation.y=l?.55*ft(c-1.27):0},t}function k2(i){let e=new ai;e.moveTo(.131,.31),e.bezierCurveTo(.284,.27,.332,.072,.321,-.043),e.bezierCurveTo(.299,-.387,-.297,-.387,-.32,-.016),e.bezierCurveTo(-.337,.158,-.242,.306,-.148,.304),e.bezierCurveTo(-.064,.312,-.063,.272,-.114,.16),e.bezierCurveTo(-.205,-.046,.19,-.06,.095,.157),e.bezierCurveTo(.05,.253,.049,.3,.131,.31);let t=(n,s,r,o,a=.005)=>{let c=new Cs(e,{depth:r,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:5});i.stamp(c,n,Qe(0,s,0),Qe(o,o,1),Re(-Sn/2))};t(2692908,-.078,.132,1.045,.009),t(2602474,-.055,.086,1.079,.007),t(16774623,.057,.006,.984,.003),t(16736276,.065,.005,.849,.002);for(let n of jt)i.stroke(16767923,[[n*.138,.074,-.22],[n*.205,.074,-.108],[n*.209,.074,.045],[n*.169,.074,.156]],.006,9,4).stroke(16769734,[[n*.043,.074,-.032],[n*.156,.074,-.029],[n*.272,.074,-.047]],.006,6,4).stroke(16489316,[[n*.094,.074,-.199],[n*.111,.074,-.091],[n*.079,.074,-.061]],.007,6,4);i.ball(16773867,0,.074,.067,.039,.008,.041,Re(),10).bar(16771798,[0,.073,.067],[0,.073,.256],.007,.007,5)}function Lx(){let i=rn(null,"Salmon slice",k2,bp);return i.userData.pose=()=>{},i}function z2(i){i.lathe([[-.059,.001,.001,0,26642],[-.059,.215,.124,0,33301],[-.048,.23,.134,0,41472],[.042,.23,.134,0,4520192],[.059,.218,.122,0,3600389],[.06,.201,.106,0,8388352],[.06,.191,.101,0,12975881],[.061,.001,.001,0,13041408]],16,Re(),Qe(),.21),i.ball(16580571,0,.061,0,.093,.005,.093);for(let e of jt)i.ball(16580489,.145*e,.062,0,.021,.006,.021,Re(),8);i.stroke(45840,[[.044,.068,-.045],[.014,.068,-.055],[-.039,.068,-.044],[-.038,.068,-.014],[.033,.068,.012],[.04,.068,.042],[.002,.068,.056],[-.046,.068,.044]],.012,14,5).bar(300544,[0,.068,-.08],[0,.068,.081],.007,.007,6)}function Dx(){let i=rn(null,"Banknotes",z2,y2);return i.userData.pose=()=>{},i}var{PI:H2,cos:pA,sin:mA}=Math,Gn=class{constructor(e,t,n,s=!0){this.model=t,this.parts=[],this.root=new Ht,e.add(this.root),t.traverse(r=>{if(!r.isMesh)return;let o=new _i(r.geometry,r.material,n);o.count=0,o.frustumCulled=!1,o.castShadow=s,o.receiveShadow=!0,o.instanceMatrix.setUsage(Rn),this.root.add(o),this.parts.push([r,o])})}begin(){for(let[,e]of this.parts)e.count=0}put(e,t=0,n=1,s=0,r=0,o=null){let a=this.model;a.position.copy(e),a.scale.setScalar(n),a.rotation.set(r,t,s,"YXZ"),o&&a.userData.pose(...o),a.updateMatrixWorld(!0);for(let[c,l]of this.parts)l.setMatrixAt(l.count++,c.matrixWorld)}flush(){for(let[,e]of this.parts)e.instanceMatrix.needsUpdate=!0,e.visible=e.count>0}};function Ap(i=!1){let e=Si(192,192);e.width=e.height=192;let t=e.getContext("2d");t.translate(96,86),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#2f2332",t.fillStyle="#fffdfa",t.beginPath(),t.arc(0,0,79,0,H2*2),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-13,75),t.lineTo(0,100),t.lineTo(13,75),t.stroke(),t.fill(),t.rotate(.69),t.lineWidth=7;for(let[s,r,o]of[[49,"#2e91bc",5],[46,"#ff5726",-4]])t.beginPath(),t.ellipse(0,o,s,s*1.12,0,1.96,7.465),t.bezierCurveTo(1,o+58,14,o+36,15,o+15),t.bezierCurveTo(16,o-7,-16,o-7,-15,o+15),t.bezierCurveTo(-13,o+35,-2,o+56,-s*.38,o+s*1.04),t.closePath(),t.fillStyle=r,t.strokeStyle="#261e2d",t.stroke(),t.fill();t.strokeStyle="#fff1bb",t.lineWidth=4,t.stroke();for(let s of[-1,1])t.beginPath(),t.moveTo(0,-4),t.quadraticCurveTo(s*43,-34,s*29,-41),t.stroke(),t.beginPath(),t.moveTo(0,-4),t.quadraticCurveTo(s*35,-7,s*46,9),t.stroke();i&&(t.resetTransform(),t.lineJoin="round",t.lineCap="round",t.beginPath(),t.moveTo(95,139),t.lineTo(122,165),t.lineTo(181,103),t.lineWidth=30,t.strokeStyle="#211923",t.stroke(),t.lineWidth=18,t.strokeStyle="#36ff10",t.stroke());let n=new ir(e);return n.colorSpace=pt,new Es({map:n,transparent:!0,depthWrite:!1})}var wi=Math.PI,Wn=wi/2,gl=(i,e,t)=>new I(i,e,t),ch=i=>new Ie(i),Ux=i=>Math.max(0,Math.min(1,i)),Ki=(i,e,t)=>{let n=Ux((i-e)/(t-e));return n*n*(3-2*n)},ah=(i,e,t,n=.24)=>Ki(i,e,e+n)*(1-Ki(i,t-n,t)),rh=26.15,V2=9.1,Rp=.15,Cp=2.68,G2=i=>gt.beltLength*Ux((i-50.98)/gt.beltBuild);function Dp(i){let e=Math.min(Wn,Math.max(0,(i-12.3)/3.15));return{x:3.15*(Math.cos(e)-1)-Math.max(0,i-12.3-3.15*Wn),y:.36-.75*(1-Ki(i,-.4,1.9)),z:17.5+.45*(1-Ki(i,0,4))-Math.min(12.3,i)-3.15*Math.sin(e),yaw:Wn+e}}var br=[0],oh=Dp(0);for(let i=1;i<=256;i++){let e=Dp(i*gt.beltLength/256);br.push(br[i-1]+Math.hypot(e.x-oh.x,e.y-oh.y,e.z-oh.z)),oh=e}function Fx(i){let e=i/gt.beltLength*br[256],t=0,n=256;for(;n-t>1;){let s=n+t>>1;br[s]<=e?t=s:n=s}return Dp((t+(e-br[t])/(br[n]-br[t]))*gt.beltLength/256)}function lh(i,e=16){let t=new ba(i.map(([s,r])=>new le(s,r)),e),n=[];for(let s=0;s<=e;s++)for(let[r,o,a]of i)n.push(...ch(a).toArray());return t.setAttribute("color",new qe(n,3)),t}function ei(i,e,t=0,n=0,s=0){let r=new Ht;i.add(r),r.position.set(t,n,s),r.name=e;let o=new Map,a=new Mt,c=new Tt({roughness:.79,metalness:.007}),l=new Tt({roughness:.9,vertexColors:!0}),u=new oi,h=new Fi(1,1,1,18),f=new ss(1,14,9);function d(S,_,w,b,E,v=1,T=1,C=1,P=0,L=0,F=0){o.has(S)||o.set(S,[]),a.position.set(w,b,E),a.scale.set(v,T,C),P.isQuaternion?a.quaternion.copy(P):a.rotation.set(P,L,F,"YXZ"),a.updateMatrix(),o.get(S).push([a.matrix.clone(),ch(_)])}function p(){for(let[S,_]of o){let w=new _i(S,S.attributes.color?l:c,_.length);w.castShadow=w.receiveShadow=!0,e.endsWith("firs")&&S.attributes.position.count>80&&(w.material=l.clone(),w.material.emissive.setRGB(.027,.04,.045));for(let b=0;b<_.length;b++)w.setMatrixAt(b,_[b][0]),w.setColorAt(b,_[b][1]);w.computeBoundingSphere(),r.add(w)}return o.clear(),r}let y=(...S)=>d(u,...S),g=(...S)=>d(f,...S);function m(S,_,w,b,E,v){d(h,S,_,w,b,E,v,E)}function x(S,_,w,b,E=null){let v=gl(..._),T=gl(...w),C=T.clone().sub(v),P=v.lerp(T,.5),L=C.length(),F=new Gt().setFromUnitVectors(gl(0,1,0),C.normalize());d(E?u:h,S,...P.toArray(),b,L,E||b,F)}return{g:r,instance:d,box:y,round:g,post:m,beam:x,finish:p}}function W2(i,e){let t=new ai;t.moveTo(-55,-50),t.lineTo(-55,52),t.lineTo(55,52),t.lineTo(55,-50),t.closePath();let n=new Rs,s=new ai;for(let f=0;f<240;f++){let d=f*wi/120,p=Math.cos(d),y=Math.sin(d),g=V2/Math.pow(Math.abs(p)**Cp+Math.abs(y)**Cp,1/Cp),m=g*p,x=g*y,S=f===0?"moveTo":"lineTo";n[S](Rp+m,x-rh),s[S](m*1.001,x*1.001)}n.closePath(),s.closePath(),t.holes.push(n);let r=new lo(t,124);r.rotateX(-Wn);let o=new Tt({roughness:.91});o.onBeforeCompile=f=>{f.vertexShader=`varying vec2 coord;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coord=position.xz;`),f.fragmentShader=`
            varying vec2 coord;
            float noiseXZ(vec2 p) {
                vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
                v+=dot(v,v.yzx+33.33);
                return fract((v.x+v.y)*v.z);
            }
            float boxDist(vec2 p,vec2 halfSize){
                vec2 d=abs(p)-halfSize;
                return length(max(vec2(0),d))+min(max(d.x,d.y),0.);
            }
        `+f.fragmentShader.replace("#include <map_fragment>",`
            vec2 p = coord;
            float grain=noiseXZ(floor(p*125.));
            float fine=noiseXZ(floor(p*49.));
            float grit=(grain-.5)*.032+(fine-.5)*.013;
            float camp=boxDist(p,vec2(4.98));
            float road=boxDist(p-vec2(.08,8.),vec2(1.53,7.51));
            float side=boxDist(p-vec2(12.,.8),vec2(9.,1.54));
            float secondary=boxDist(p-vec2(17.8,.8),vec2(5.));
            float earth=max(1.-smoothstep(-.27,.24,min(secondary,camp)),
                            1.-smoothstep(-.31,.38,side));
            earth=max(earth,(1.-smoothstep(-.31,.38,road))*(1.-smoothstep(14.05,16.54,p.y)));
            vec3 snow = vec3(.686,.728,.758) + grit;
            vec2 l=pow(abs(p-vec2(.15,26.15)),vec2(2.68));
            float h = pow(l.x+l.y,1./2.68)-9.1;
            snow += .133*exp(-h*h*160.) + max(grain-.955,0.)*3.*exp(-abs(h)*.61);
            float rim = exp(-2.*abs(camp));
            float n = sin(dot(p,vec2(.39,.35)))*.38+sin(p.y*.55)*.25;
            vec3 pathColor = vec3(.626,.332,.234)*(1.+grit+n*.052)
                           - vec3(.155,.102,.059)*rim;
            vec3 base = mix(snow,pathColor,earth);
            // Cold fill from the crown mass, extending slightly beyond the trunks.
            float trees=boxDist(vec2(abs(p.x-.56)-17.89,p.y-11.47),vec2(13.,5.14));
            base *= mix(vec3(.76,.81,.96),vec3(1.),smoothstep(-.15,.95,trees));
            vec2 lightOffset=vec2(-.29,.055);
            float fenceGap=max(.0,1.-smoothstep(.3,.58,abs(camp)));
            if((p.y>4. && abs(p.x)<1.74)||(p.x>4. && abs(p.y-.8)<1.58)||
                (p.x< -4. && abs(p.y-.54)<2.95)) fenceGap=0.;
            float cabin=boxDist(p-vec2(.16,-5.23),vec2(1.45,.78));
            float table=boxDist(p-vec2(-4.47,.84)-lightOffset,vec2(.96,2.72));
            float occ=max((1.-smoothstep(-.23,.6,cabin))*.36,
                          (1.-smoothstep(-.25,.5,table))*.42);
            float cargo=boxDist(p-vec2(3.8,-3.98),vec2(.55,.49));
            occ=max(occ,(1.-smoothstep(-.15,.47,cargo))*.29);
            base *= vec3(1.)-vec3(1.0,1.18,.66)*max(.135*fenceGap,occ);
            diffuseColor.rgb=base;
        `)};let a=new Xe(r,o);a.name="Snow, paths & camp floor",a.receiveShadow=!0,i.add(a);let c=new Xe(new Ui(14,112),new Nt({color:3729374}));c.rotation.x=-Wn,c.position.set(0,-2.2,rh),i.add(c);let l=new lo(s),u=new Xe(l,new Nt({color:new Ie(.079,.519,.879),transparent:!0,depthWrite:!1,blending:Na,premultipliedAlpha:!0}));u.rotation.x=-Wn,u.position.set(Rp,.011,rh),u.renderOrder=0,u.name="Water absorption",i.add(u);let h=new Xe(l,new St({uniforms:{clock:e},transparent:!0,depthWrite:!1,vertexShader:`
            varying vec2 p;
            void main(){
                p=position.xy;
                gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
            }`,fragmentShader:`
            varying vec2 p;
            uniform float clock;
            float h(vec2 c){
                vec3 a=fract(vec3(c.xyx)*vec3(.1031,.1030,.0973));
                a+=dot(a,a.yzx+33.33);
                return fract((a.x+a.y)*a.z);
            }
            float n(vec2 c){
                vec2 i=floor(c), f=fract(c);
                f=f*f*(3.-2.*f);
                return mix(mix(h(i),h(i+vec2(1,0)),f.x),
                           mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
            }
            void main(){
                float t=clock*.45;
                vec2 l=pow(abs(p),vec2(2.68));
                float edge=9.1-pow(l.x+l.y,1./2.68);
                float ripple=n(p*2.6+vec2(t,-t*.76))-.5;
                float swell=n(p*1.1+vec2(-t,t*.6))-.5;
                float shore=edge+.069*ripple+.082*swell;
                vec3 blue=vec3(.002,.382,.718)+vec3(0.,.042,.032)*swell;
                float froth=1.-smoothstep(.36,1.43,shore);
                vec3 water=mix(blue,vec3(.0,.757,.772),1.-smoothstep(.66,2.18,shore));
                water=mix(water,vec3(.45,.668,.745),1.-smoothstep(.09,.88,shore));
                float foam=pow(n(p*12.+ripple+vec2(0.,t)),7.);
                float crack=1.-smoothstep(.002,.103,abs(shore-.152));
                float icicles=pow(h(floor(p*55.)),19.);
                water += (foam*.38+icicles*.16+crack*.20)*froth;
                float fleck=pow(n(p*vec2(3.8,9.1)+vec2(-t,t)+ripple*.63),10.);
                float reflection=pow(max(0.,.6*cos(p.y*5.+ripple*2.+t*3.)+.4*swell+.28),6.);
                water+=vec3(.54,.92,1.)*(fleck*.16+reflection*.18)*(.49+.51*froth);
                gl_FragColor=vec4(water,mix(.06,.905,1.-smoothstep(.101,1.32,shore)));
                #include <colorspace_fragment>
            }`}));h.rotation.x=-Wn,h.position.set(Rp,.019,rh),h.name="Glacier melt",h.renderOrder=1,i.add(h)}function X2(i){let e=lh([[.02,.68,6718916],[.59,.792,8625119],[.663,.849,10075386],[.65,1.18,10863871],[.592,1.627,11653887],[.583,1.703,11982591],[.491,1.967,12903679],[.346,2.24,14086143],[.334,2.269,12902655],[.373,2.279,13166847],[.381,2.312,12968191],[.32,2.473,13823743],[.102,2.794,14940671],[.05,2.847,14874623],[0,2.867,15333375]],9);e.scale(1,1.01,1);let t=lh([[.128,-.02,15112565],[.106,1.12,10051145]],9),n=4409,s=()=>(n=n*16807%2147483647,n/2147483647);for(let o of[-1,1]){let a=ei(i,o===1?"Eastern firs":"Western firs");for(let c=0;c<12;c++)for(let l=0;l<=9+Math.min(5,Math.max(0,c-1));l++){let u=o*((o<0?4.345:5.595)+1.102*c);u+=.006;let h=16.564+1.105*(l-9),f=1+(s()-.5)*.021,d=s()*6;a.instance(t,16777215,u,0,h,1,1,1,0,d),a.instance(e,15397366,u,0,h,f,f,f,0,d)}a.finish()}let r=ei(i,"Northern firs");for(let o=0;o<10;o++)for(let a=0;a<9;a++){let c=5.59+o*1.102,l=-4.38-a*1.113;r.instance(t,16777215,c,0,l),r.instance(e,15397366,c,0,l,1,1,1,0,s()*6)}r.finish()}var q2=()=>lh([[.262,-.06,10307622],[.265,.09,13655095],[.263,.94,16225625],[.266,1.12,14583376],[.263,1.132,15510631],[.245,1.144,16763266],[.22,1.144,16773592],[.001,1.144,16769721]],20);function Y2(i){let e=ei(i,"Log rampart");e.g.position.set(.085,0,.047),e.g.scale.z=1.013;let t=q2();for(let l=0;l<=18;l++){let u=5*(l-9)/9;(u<-1.14||u>1.46)&&e.instance(t,16777215,u,0,-5),Math.abs(u)>1.64&&e.instance(t,16777215,u,0,5),!(l===0||l===18)&&((u<-2.52||u>3.49)&&e.instance(t,16777215,-5,0,u),(u<-.78||u>2.34)&&e.instance(t,16777215,5,0,u))}for(let l=-9;l<=9;l++){let u=l*5/9+.8;Math.abs(l)>2&&e.instance(t,16777215,12.8,0,u),l!==9&&(e.instance(t,16777215,17.8-u+.8,0,-4.2),e.instance(t,16777215,17.8-u+.8,0,5.8))}for(let l of[-1,1])for(let h of[5,12.8]){let f=h<6,d=f?10527915:15242047,p=f?5396319:9386781,y=.81+l*.795;e.box(p,h,.57,y,.269,1.14,1.59),e.box(f?7896192:1143507,h,.57,y,.28,1.04,1.4);for(let g of[-1,1])e.box(p,h,.59,y+g*.67,.302,1.2,.256),e.box(d,h,.59,y+g*.67,.314,1.192,.232);for(let g of[.1,1.07])e.box(d,h,g,y,.308,.184,1.16);e.box(p,h,.58,y,.298,.176,1.39,-l*.535),e.box(d,h,.58,y,.302,.155,1.36,-l*.535)}e.finish();let n=ei(i,"Cast lock",5.64,-.011,.87),s=new wa(.423,.105,10,24,wi);n.instance(s,11848421,0,1.125,0,1,1,1,0,Wn);for(let l of[-1,1])n.post(11387097,0,1.019,l*.422,.105,.399);n.box(2503241,-.125,.5,0,.073,.83,.86),n.finish();let r=new ai;r.moveTo(-.605,.975),r.lineTo(.605,.975),r.lineTo(.598,.505),r.absarc(0,.505,.598,0,-wi,!0),r.closePath();let o=new Rs;o.moveTo(-.109,.22),o.lineTo(.109,.22),o.lineTo(.07,.406),o.absarc(0,.56,.169,-1.14,4.285,!1),o.closePath(),r.holes.push(o);let a=new Xe(new Cs(r,{depth:.25,steps:1,bevelEnabled:!0,bevelSegments:3,bevelSize:.031,bevelThickness:.034}),new Tt({color:11979247,metalness:.09,roughness:.47}));a.rotation.y=Wn,a.position.x=-.1,a.castShadow=a.receiveShadow=!0,n.g.add(a);let c=[];for(let l of[-1,1]){let u=ei(i,l<0?"Left slide":"Right slide",.15,.012,5.425);u.box(7812893,0,.552,0,1.525,1.094,.26);for(let h=-2;h<=2;h++)u.box(h%2?820979:1345772,h*.23,.57,.025,.228,.86,.23);for(let h of[-1,1])u.box(6959132,h*.667,.571,0,.235,1.151,.33),u.box(13926710,h*.667,.573,0,.215,1.137,.344),u.box(15508046,h*.667,1.143,0,.209,.02,.33);for(let h of[.09,1.047])u.box(7615512,0,h,0,1.14,.21,.3),u.box(14979131,0,h,0,1.12,.194,.309);u.box(16758092,0,1.159,0,1.114,.021,.298),u.box(6894365,0,.571,.058,1.355,.168,.187,0,0,-l*.576),u.box(11558187,0,.571,.065,1.315,.148,.184,0,0,-l*.576),c.push(u.finish())}return(l,u)=>{let h=Ki(l,0,1);for(let f=0;f<2;f++){let d=c[f];d.position.x=.14+(f===0?-1:1)*(.79+1.48*h),d.position.y=.01-1.36*Ki(u,.38,.67),d.visible=u<.67}}}function Nx(i,e,t,n=.114,s=.034){let r=gl(...e),o=gl(...t),a=r.clone().lerp(o,.5);a.y-=n*2;let c=new sr(r,a,o),l=new or(c,98,s,8,!1),u=[];for(let f=0;f<l.attributes.uv.count;f++){let d=l.attributes.uv,p=Math.sin((d.getX(f)*22-d.getY(f)*3)*wi*2),y=ch(16764787).multiplyScalar(.87+.18*p);u.push(...y.toArray())}l.setAttribute("color",new qe(u,3));let h=new Xe(l,new Tt({vertexColors:!0}));h.castShadow=h.receiveShadow=!0,i.add(h)}function Z2(i){let e=ei(i,"Recruitment lodge",.08,0,-5.59);for(let a of[-1,1]){for(let c=0;c<5;c++)e.box(c%2===0?9457966:10376751,a*1.048,.796,(c-2)*.338,.184,1.586,.334);for(let c=0;c<3;c++)e.box(c%2===0?8076836:9519909,a*(.643+.185*c),.764,.838,.181,1.523,.153);e.box(5842196,a*.546,.777,.912,.158,1.547,.168),e.box(10310703,a*.535,.777,.963,.135,1.53,.107),e.box(6172448,a*1.054,.755,.855,.147,1.53,.192),e.box(5842708,a*1.048,.755,-.801,.175,1.53,.174),e.box(8537384,a*.636,2.125,0,1.97,.32,2.17,0,0,-a*.828),e.box(6304550,a*.643,2.094,1.075,2.012,.19,.054,0,0,-a*.83)}e.box(3742999,0,.88,-.62,2.1,1.76,.18),e.box(5581856,0,.035,.124,1.2,.06,1.34),e.box(6500380,0,1.431,.909,1.285,.181,.16);for(let a=0;a<6;a++)e.box(a%2===0?10837044:9455142,0,1.57+a*.183,.764,2.27-.351*a,.179,.254);e.finish();let t=new ai;t.moveTo(-1.28,1.5),t.bezierCurveTo(-1.49,1.49,-1.47,1.86,-1.25,2.064),t.lineTo(-.275,3.103),t.bezierCurveTo(-.112,3.28,.127,3.28,.3,3.092),t.lineTo(1.325,1.976),t.bezierCurveTo(1.472,1.79,1.499,1.42,1.263,1.51),t.lineTo(.03,2.88),t.closePath();let n=new Cs(t,{depth:2.01,steps:7,bevelSegments:5,bevelThickness:.125,bevelSize:.079}),s=n.attributes.position;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a);s.setY(a,s.getY(a)+.04*Math.sin(2.91*c+3.24*l)+.022*Math.sin(6*c-3.9*l))}n.computeVertexNormals();let r=new Xe(n,new Tt({color:14804980,roughness:.86}));r.position.z=-1.004,r.castShadow=r.receiveShadow=!0,e.g.add(r);let o=ei(i,"Rope line",.19,0,-3.025);for(let a of[-1,1])o.post(11755569,a*.915,.41,0,.189,.82),o.post(16369798,a*.915,.824,0,.187,.035),o.post(16772031,a*.915,.845,0,.171,.008),Nx(o.g,[a*.915,.58,0],[a*.915,.67,-1.56],.121,.036);return Nx(o.g,[-.915,.55,0],[.915,.55,0],.143,.037),o.finish(),a=>{let c=1-ah(a,12.54,14.19,.14)-ah(a,28.69,29.86,.12)-ah(a,30.24,31.4,.12);o.g.visible=c>.01,o.g.scale.y=Math.max(c,.001)}}function K2(i){let e=ei(i,"Bucket and gear"),t=lh([[.217,.016,9978904],[.256,.09,12281894],[.312,.52,13993004],[.33,.6,15833907],[.309,.651,16762456],[.25,.644,16760911],[.24,.586,11825186],[.212,.251,11031068]],15);e.instance(t,16777215,-4.26,0,-4.13),e.post(1826530,-4.26,.497,-4.13,.244,.031),e.post(7750190,-4.26,.186,-4.13,.27,.046);for(let n of[.18,.46])e.post(7750190,-4.26,n,-4.13,n>.4?.313:.28,.069);e.beam(7419671,[3.24,.07,-3.27],[3.51,1.48,-4.49],.052),e.beam(12486729,[3.32,.43,-3.61],[3.51,1.49,-4.5],.032),e.round(3745568,3.37,.487,-3.58,.102,.105,.157),e.beam(11967330,[3.51,1.49,-4.5],[3.33,.521,-3.6],.008),e.finish();for(let[n,s,r,o]of[[3.62,0,-4.194,-.21],[4.13,0,-3.41,.17],[3.82,.626,-3.992,.41]]){let a=ei(i,"Supplies",n,s,r);a.g.rotation.y=o,a.box(11368529,0,.317,0,.593,.598,.591);for(let c=-2;c<=2;c++){let l=c%2===0?12160880:11766121;a.box(l,0,.317,.117*c,.598,.61,.109),a.box(l,.117*c,.317,0,.113,.597,.604)}for(let c of[-1,1])for(let l of[-1,1])a.box(14265987,c*.288,.317,l*.288,.079,.648,.079),a.box(15845794,c*.288,.317+l*.285,0,.08,.082,.646),a.box(16107676,0,.317+l*.285,c*.288,.646,.081,.08);a.finish()}}function Ox(i=512){let e=Si(i,i),t=new ir(e);t.colorSpace=pt,t.anisotropy=4;let n=e.getContext("2d");return n.lineJoin="round",n.lineCap="round",{ctx:n,map:t}}function Lp(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100);let s=i.createLinearGradient(0,-27,0,27);s.addColorStop(0,"#c6ff06"),s.addColorStop(.5,"#70f801"),s.addColorStop(1,"#32bb03"),i.beginPath(),kn(i,-49,-27,98,54,6),i.lineWidth=5,i.strokeStyle="#121900",i.stroke(),i.fillStyle=s,i.fill(),i.fillStyle="#ffffce",i.beginPath(),i.ellipse(0,0,22,20,0,0,2*wi),i.fill();for(let r of[-1,1])for(let o of[-1,1])i.beginPath(),i.arc(r*36,o*14,3,0,2*wi),i.fill();i.font="900 36px Arial",i.textAlign="center",i.fillStyle="#48c709",i.fillText("$",0,12),i.restore()}function Bx(i,e,t,n,s=158){i.save(),i.textAlign="center",i.font='900 147px Impact, "Arial Black", sans-serif',i.translate(e,t),i.scale(s/i.measureText(n).width,1),i.strokeStyle="#110e0b",i.lineWidth=29,i.strokeText(n,0,9),i.strokeText(n,0,0),i.fillStyle="#ffffff",i.fillText(n,0,0),i.restore()}function J2(i,e){i.save(),i.translate(256,171);function t(n,s=!0,r=14){i.beginPath();for(let[o,a]of n)i.lineTo(o,a);s&&i.closePath(),i.lineWidth=r,i.strokeStyle="#180e0b",i.fillStyle="#fbf7f3",i.stroke(),s&&i.fill()}if(e==="land")for(let n=0;n<4;n++)t([[-16,-29],[-16,-74],[-48,-74],[0,-119],[48,-74],[16,-74],[16,-29]]),i.rotate(Wn);if(e==="tower"&&(t([[-128,5],[0,85],[128,5]],!1,25),i.strokeStyle="#fff",i.lineWidth=10,i.stroke(),t([[-14,98],[-14,-54],[-40,-54],[0,-110],[40,-54],[14,-54],[14,98]]),i.beginPath(),i.moveTo(-134,14),i.bezierCurveTo(-80,-63,80,-63,134,14),i.lineWidth=51,i.strokeStyle="#180e0b",i.stroke(),i.lineWidth=27,i.strokeStyle="#f6f4f0",i.stroke()),e==="belt"){i.rotate(.54),i.beginPath(),kn(i,-134,-10,268,60,30),i.strokeStyle="#1b1511",i.lineWidth=11,i.stroke(),i.fillStyle="#fff9f0",i.fill();for(let n of[-105,105])i.beginPath(),i.arc(n,20,18,0,2*wi),i.lineWidth=6,i.stroke();t([[-114,-10],[-65,-95],[143,-95],[101,-10]]);for(let n of[-50,5,60])t([[n,-12],[n+46,-94]],!1,9);t([[112,-7],[147,-87],[150,-33],[123,28]])}i.restore()}function Ip(i,e,t,n,s,r,o){let{ctx:a,map:c}=Ox(),l=new Xe(new _n(s,s),new Nt({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));l.rotation.x=-Wn,l.position.set(t,.016,n),l.name="Upgrade: "+e,l.renderOrder=2,i.add(l);let u=-1,h=r;return(f=r,d=r)=>{if(l.visible=f!==0,!(!l.visible||u===f&&d===h)){if(u=f,h=d,a.clearRect(0,0,512,512),a.save(),a.fillStyle=e==="collect"?"#a36b59":"#74493f",a.beginPath(),kn(a,28,28,456,456,49),a.fill(),f<h&&(a.save(),a.clip(),a.fillStyle="#29fc00",a.fillRect(0,512*f/h,512,512),a.restore()),e==="collect")a.lineWidth=37,a.strokeStyle="#301915",a.stroke(),a.lineWidth=26,a.strokeStyle="#fafaf4",a.stroke(),Lp(a,256,256,206);else{for(let p=0;p<4;p++)a.beginPath(),a.moveTo(28,157),a.lineTo(28,72),a.quadraticCurveTo(28,28,72,28),a.lineTo(157,28),a.lineWidth=43,a.strokeStyle="#291815",a.stroke(),a.lineWidth=32,a.strokeStyle="#fff9f5",a.stroke(),a.translate(512,0),a.rotate(Wn);o?(a.save(),a.translate(256,164),a.rotate(Wn),a.drawImage(o,69,90,78,76,-105,-105,210,210),a.restore()):J2(a,e),Lp(a,149,360,152),Bx(a,334,408,f,Math.max(105,String(f).length*(f===100?73:91)))}a.restore(),c.needsUpdate=!0}}}function $2(i,e){let t=Ip(i,"recruit",...qi[0].p,1.92,qi[0].price,e),n=Ip(i,"tower",3.42,3.29,1.75,30),s=Ip(i,"belt",1.62,3.26,1.75,30),{ctx:r,map:o}=Ox(384),a=new Qs(new Es({map:o,depthWrite:!1,depthTest:!1,toneMapped:!1}));a.position.set(.19,2.01,-4.18),a.scale.set(1.3,1.36,1),a.center.set(.5,.025),a.renderOrder=3,a.name="Hiring price",i.add(a);let c=-1;function l(u,h){if(c===u||(c=u,a.visible=u>0,!a.visible))return;r.clearRect(0,0,384,384),r.save(),r.beginPath(),r.moveTo(192,371),r.lineTo(148,329),r.arc(192,174,162,1.84,7.585),r.closePath();let f=r.createLinearGradient(0,12,0,368);f.addColorStop(0,"#f4f7f8"),f.addColorStop(1,"#ccd1d3"),r.strokeStyle="#433829",r.lineWidth=3,r.stroke(),r.fillStyle=f,r.fill(),h<1&&(r.save(),r.clip(),r.fillStyle="#23fa08",r.fillRect(0,376*h,384,384),r.restore()),r.translate(207,6),r.rotate(.156),Lp(r,0,95,163),r.scale(.84,.85),Bx(r,0,287,u,u<10?83:157),r.restore(),o.needsUpdate=!0}return({guards:u,due:h,unlocked:f})=>{let d=u<3?h:0,p=qi[u].price;t(d,p),l(d,d/p),n(f.towers?0:u===3?h:30),s(f.belt?0:f.towers?h:30)}}function j2(i){let e=ei(i,"Fish counter",-4.43,0,.79);e.box(12677696,0,.736,0,1.98,.158,5.66),e.box(16757361,0,.816,0,1.958,.048,5.636);for(let n of[-1,1])for(let s of[-1,1])e.box(11886123,n*.75,.35,s*2.5,.204,.7,.345);e.box(6971491,-.768,.879,.24,.513,.076,.45),e.box(6642788,-.767,1.289,.24,.322,.818,.356),e.box(9933980,-.769,1.689,.24,.38,.082,.396),e.box(1220570,-.769,1.764,.24,.237,.079,.216),e.box(3155238,-.58,1.28,.24,.045,.626,.134),e.finish();let t=ei(i,"Guillotine",-4.44,0,1.08);return t.box(13221059,.077,.18,0,1.377,.333,.042),t.box(15062996,.077,.034,0,1.38,.048,.049),t.box(6308680,.079,.346,0,1.394,.113,.098),t.box(9204594,.079,.401,0,1.385,.02,.095),t.finish(),n=>{let s=n<0?0:Math.pow(.5-.5*Math.cos(n*2*wi*6),2);t.g.position.y=1.061-.243*s}}var Q2=`
    varying vec2 st;
    void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;function kx(i,e,t,n=!1){let s=new St({transparent:!0,depthWrite:!1,side:Bt,blending:Ls,uniforms:{clock:t,fade:{value:1},tint:{value:ch(n?2412287:16755995)}},vertexShader:Q2,fragmentShader:`
            uniform float clock;
            uniform float fade;
            uniform vec3 tint;
            varying vec2 st;
            void main(){
                float cell=floor(st.x*25.);
                float ray=.5+.5*sin(cell*9.73+16.*clock);
                float pulse=.6+.4*cos(cell*5.52-clock*1.);
                float h=max(0.,1.-st.y);
                float amount=.48*h+.61*pow(h,8.)+pow(ray,8.)*pulse*h;
                float fadeAt=1.;
                #ifdef BELT
                    float head=${gt.beltLength.toFixed(3)}*clamp((clock-50.98)/${gt.beltBuild.toFixed(3)},0.,1.);
                    fadeAt=1.-smoothstep(.2,5.7,head-st.x);
                #endif
                gl_FragColor=vec4(tint+vec3(.72)*pow(ray,22.),amount*fadeAt*fade);
                #include <colorspace_fragment>
            }`}),r=new Xe(e,s);return r.renderOrder=4,i.add(r),r}function Pp(i,e,t,n,s,r,o,a,c=!1,l=4){let u=l===4?s*1.41:s,h=new Fi(u,u,r,l,1,!0,wi/4),f=h.attributes.uv;for(let y=0;y<f.count;y++)f.setX(y,f.getX(y)*s*7);let d=kx(i,h,e,c);d.position.set(t,r/2,n);let p=new Xe(new Ui(u,l,Math.PI/4),new Nt({color:c?6094847:16768095,transparent:!0,blending:Ls,depthWrite:!1}));return p.position.set(t,.05,n),p.rotation.x=-Wn,p.renderOrder=4,i.add(p),y=>{let g=(y-o)/a;if(p.visible=d.visible=g>=0&&g<=1,!d.visible)return;let m=Math.min(1,1.7*Math.sin(wi*g));d.scale.y=.3+.7*Ki(g,0,.17),d.position.y=r*d.scale.y*.5,d.material.uniforms.fade.value=1.26*m,p.material.opacity=m}}function eT(i,e){let t=[];for(let n of[-1,1]){let s=ei(i,"Watchtower frame",n*2.76+.08,0,6.37),r=ei(i,"Raised platform",n*2.76+.08,0,6.37);for(let o of[-1,1]){for(let a of[-1,1])s.beam(10903093,[o*.434,0,a*.443],[o*.39,.94,a*.39],.122,.122);s.box(10048815,o*.43,.101,0,.103,.11,.869),s.box(9324845,0,.124,o*.43,.879,.12,.11),s.box(9456171,o*.417,.465,0,.119,.146,1.09,.728),s.box(8536867,0,.464,o*.415,1.11,.142,.124,0,0,.71)}for(let o=-1;o<=1;o++){r.box(o===0?14125637:13797191,0,.955,o*.366,1.103,.13,.358);for(let a of[-1,1])r.post(7820361,a*.415,1.022,o*.364,.017,.014)}s.finish(),r.finish(),t.push(Pp(i,e,n*2.76,6.21,.6,2.95,48.16,.52)),t.push(Pp(i,e,n*2.76,6.21,.6,3.45,n<0?48.81:49.19,.424,!0)),t.push(o=>{let a=Ki(o,47.915,48.09);s.g.visible=a>0,s.g.scale.y=Math.max(.005,a),r.g.visible=o>47.93,r.g.position.y=3.65*(1-Ki(o,47.909,48.219))+.085*ah(o,48.22,48.34,.058)})}return t.push(...[12.56,28.77,30.29].map(n=>Pp(i,e,.19,-4.17,.879,3.44,n,.48,!0,36))),n=>t.forEach(s=>s(n))}function tT(i,e){let t=new Ht;t.name="Moving conveyor",i.add(t);let n=256,s=gt.beltLength,r=[];function o(u,h,f,d,p){let y=new tt,g=[],m=[],x=[];for(let _=0;_<=n;_++){let w=s*_/n,b=Fx(w),E=Math.sin(b.yaw),v=Math.cos(b.yaw);if(g.push(b.x+E*u,b.y+h,b.z+v*u,b.x+E*f,b.y+d,b.z+v*f),m.push(w,0,w,1),_>0){let T=(_-1)*2;x.push(T,T+1,T+2,T+1,T+3,T+2)}}if(y.setAttribute("position",new qe(g,3)),y.setAttribute("uv",new qe(m,2)),y.setIndex(x),y.computeVertexNormals(),y.computeBoundingSphere(),r.push(y),!p)return y;let S=new Xe(y,p);S.castShadow=S.receiveShadow=!0,t.add(S)}let a=new Tt({color:16777215,roughness:.72});a.onBeforeCompile=u=>{u.uniforms.clock=e,u.vertexShader=`varying vec2 track;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 track=uv;`),u.fragmentShader=`varying vec2 track;
uniform float clock;
`+u.fragmentShader.replace("#include <map_fragment>",`
            float cycles=(track.x-${gt.beltSpeed.toFixed(3)}*(clock-50.98))/${gt.beltPitch.toFixed(3)};
            float teeth=1.-smoothstep(.129,.145,abs(fract(cycles)-.5));
            float edge=smoothstep(0.,.11,min(track.y,1.-track.y));
            float at=${gt.beltLength.toFixed(3)}*clamp((clock-50.98)/${gt.beltBuild.toFixed(3)},0.,1.);
            float front=(1.-smoothstep(.45,4.4,at-track.x))*(1.-smoothstep(52.22,52.48,clock));
            diffuseColor.rgb=mix(vec3(.056,.052,.065),vec3(.003,.002,.005),teeth)*(.68+.32*edge);
            totalEmissiveRadiance += vec3(1.96,1.32,.09)*front;
        `)};let c=new Tt({color:15899462,roughness:.63,side:Bt}),l=new Tt({color:12741425,roughness:.73,side:Bt});o(-.76,0,.76,0,a);for(let u of[-1,1]){o(u*.758,.048,u*.926,.048,c),o(u*.758,.048,u*.758,-.21,l),o(u*.926,.048,u*.926,-.175,l);let h=kx(t,o(u*.927,.044,u*.927,2.26,null),e);h.material.defines={BELT:1}}return u=>{if(t.visible=u>50.98,!t.visible)return;let h=Math.min(n,Math.ceil(n*G2(u)/s))*6;for(let f of r)f.setDrawRange(0,h);for(let f of t.children)f.isMesh&&f.material.isShaderMaterial&&(f.visible=u<52.47,f.material.uniforms.fade.value=1.63*(1-Ki(u,52.24,52.68)))}}function zx(i){let e=new Ht;e.name="Frozen outpost";let t={value:0};W2(e,t),X2(e),K2(e);let n=Y2(e),s=Z2(e),r=j2(e),o=$2(e,i),a={value:0},c=eT(e,t),l=tT(e,a);return e.userData.update=(u,h)=>{let f=m=>{var x;return u-((x=h.unlocked[m])!=null?x:1/0)},d=f("belt"),p=f("towers"),y=u-h.hiredAt;t.value=u,n(h.gate,d),s(y<1.4?12.56+y:0),o(h),r(h.raw?u:-1);let g=p>=0?47.92+p:y<.55?12.56+y:0;c(g),a.value=d>=0?50.98+d:0,l(a.value)},e.userData.belt=Fx,e}var uh=.15,hh=24.77,_l=8.43,vl=7.08,dh=2.68,{sin:ko,cos:fh,abs:Hs,sqrt:nT,PI:xl}=Math,iT=(i,e)=>Hs((i-uh)/_l)**dh+Hs((e-hh)/vl)**dh,Hx=(i,e,t)=>.84*ko(.46*i+.22*e+t*.42)+.68*fh(.62*e-.21*i-t*.35);function Vx(i){let e=[],t=1917,n=()=>fn(++t);for(let o=0;o<i;o++){let a=uh,c=hh,l=-1;for(let h=0;h<36&&l<.78**2;h++){let f=uh+(2*n()-1)*_l,d=hh+(2*n()-1)*vl;if(iT(f,d)>.93)continue;let p=1/0;for(let y of e)p=Math.min(p,(f-y.x)**2+(d-y.z)**2);p>l&&(a=f,c=d,l=p)}let u=xl/2+Hx(a,c,0)+(n()-.5)*.98+(n()<.35?xl:0);e.push({x:a,z:c,yaw:u,dx:ko(u),dz:fh(u),phase:n()*2*xl,size:.51+.29*n(),speed:.79+.91*n(),depth:.38+.5*n(),rate:.8+.88*n(),bias:n()*2*xl,fx:0,fz:0})}let s=0;function r(o){for(let a of e)a.fx=0,a.fz=0;for(let a=0;a<e.length;a++){let c=e[a];for(let l=0;l<a;l++){let u=e[l],h=c.x-u.x,f=c.z-u.z;if(Hs(h)>1.62||Hs(f)>1.62)continue;let d=h*h+f*f;if(d>1.62**2)continue;let p=nT(d),y=(Math.max(0,.84-p)*5.3+.52*(1.62-p))/Math.max(p,.01),g=.16*(1-p/1.62);c.fx+=h*y+u.dx*g,c.fz+=f*y+u.dz*g,u.fx+=-h*y+c.dx*g,u.fz+=-f*y+c.dz*g}}for(let a of e){let c=s*a.rate+a.bias,l=xl/2+Hx(a.x,a.z,s),u=.68*ko(c)+.41*fh(1.71*c)+.36*ko(2*(l-a.yaw)),h=(a.x-uh)/_l,f=(a.z-hh)/vl,d=h*Hs(h)**(dh-2),p=f*Hs(f)**(dh-2)*_l/vl,y=d*h+p*f*vl/_l,m=Math.max(0,y-.5)*(4.6+4*Math.max(0,d*a.dx+p*a.dz))+15*Math.max(0,y-.89),x=a.fx-d*m,S=a.fz-p*m,_=Cn(u+x*a.dz-S*a.dx,-3.35,3.35);a.yaw+=_*o,a.dx=ko(a.yaw),a.dz=fh(a.yaw);let w=a.speed*(1+.2*ko(c*1.57))*(1-.12*Hs(_));a.x+=o*(w*a.dx+.55*x),a.z+=o*(w*a.dz+.55*S),a.phase+=o*(5.2+3.15*w+.85*Hs(_))}}return o=>{for(;o-s>1e-6;){let a=Math.min(o-s,.03333333333333333);r(a),s+=a}return e}}var{PI:Vs,sin:bn,cos:yl,max:Gx,min:sT}=Math,Ml=Vs*2,Pn=(i=0,e=0,t=0)=>new I(i,e,t),Np=i=>sT(1,Gx(0,i)),on=(i,e,t)=>(t=Np((t-i)/(e-i)),t*t*(3-2*t)),Sl=(i,e,t)=>i+(e-i)*t,Tr=i=>{let e=bn(76.27*i+7.343)*27418.6273;return e-Math.floor(e)};function rT(i){let e=new tt,t=5,n=[],s=[],r=[],o=new Ie(16768648),a=new Ie(12810289),c=new Ie,l=0;function u(T,C,P,L){let F=[],D=P>0;for(let k=0;k<=T;k++){let J=D?k*Ml/T:L;F.push({x:yl(J),z:bn(J),d:D?P:k/T,p:Pn()});let X=l+k*t;for(let G=0;G<t;G++){let O=X+G,Y=X+(G+1)%t;k<T&&s.push(O,Y,O+t,Y,Y+t,O+t),c.copy(a).lerp(o,.413+.359*yl(2.522*k+Ml*G/t)),r.push(c.r,c.g,c.b)}}n.push({n:T,rad:C,closed:D,points:F}),l+=t*(T+1)}for(let T=1;T<=5;T++)u(20+12*T,T===5?.026:.019,T*.2,0);for(let T=0;T<8;T++)u(24,.021,0,T*Vs/4);u(36,.011,0,0);let h=[new ut(new Float32Array(l*3),3),new ut(new Float32Array(l*3),3)];for(let T of h)T.setUsage(Rn);e.setAttribute("position",h[0]),e.setAttribute("normal",h[1]),e.setAttribute("color",new qe(r,3)),e.setIndex(s);let f=new Tt({vertexColors:!0,roughness:.73,emissive:6896905,side:Bt}),d=new Xe(e,f);d.name="Braided casting net",d.frustumCulled=!1,d.receiveShadow=!0,i.add(d);let p=new Xe(new Fi(.174,.169,.115,18),new Tt({color:16167752,roughness:.65}));p.name="Cork",p.castShadow=!0,i.add(p);let y=Pn(),g=Pn(),m=Pn(),x=Pn(),S=Pn(0,1,0),_=Pn(1,0,0),w=[],b=[];for(let T=0;T<t;T++)w.push(yl(Ml*T/t)),b.push(bn(Ml*T/t));let E=new Gt,v=new Dn(0,0,0,"YXZ");return(T,C,P,L,F,D,k,J,X)=>{E.setFromEuler(v.set(F,L,0,"YXZ")),p.position.copy(P),p.quaternion.copy(E),p.scale.setScalar(X),p.visible=X>.13,d.castShadow=P.y>.2;let G=0;for(let O=0;O<n.length;O++){let{n:Y,rad:Q,closed:me,points:ne}=n[O],Ee=O===n.length-1;for(let{x:_e,z:ce,d:z,p:N}of ne)if(Ee){N.copy(C).lerp(P,z);let ee=bn(Vs*z)*(1-on(.427,.85,T));N.y+=ee*(.204*bn(7*T+3*z)+.095),N.x+=ee*.15*bn(8*z-4*T)}else{let ee=Sl(z,bn(z*2.67),J)*D,se=Sl(k*bn(z*1.54),-.758*(1-yl(z*2.49)),J),ae=.044*bn(6.5*_e+5*ce+T*19)*bn(4.2*z)*on(.446,.695,T)*(1-on(1.21,1.407,T));N.set(_e*ee,se+ae,ce*ee).applyQuaternion(E).add(P)}for(let _e=0;_e<=Y;_e++){let ce=ne[_e].p,z=_e?_e-1:me?Y-1:0,N=_e<Y?_e+1:me?1:Y;m.subVectors(ne[N].p,ne[z].p).normalize(),Ee?y.crossVectors(m,Math.abs(m.y)>.98?_:S).normalize():me?y.set(ne[_e].x,0,ne[_e].z).applyQuaternion(E):y.set(-ne[_e].z,0,ne[_e].x).applyQuaternion(E),g.crossVectors(m,y).normalize(),y.crossVectors(g,m).normalize();for(let ee=0;ee<t;ee++,G++){x.copy(y).multiplyScalar(w[ee]).addScaledVector(g,b[ee]);let se=Q*X;h[0].setXYZ(G,ce.x+x.x*se,ce.y+x.y*se,ce.z+x.z*se),h[1].setXYZ(G,x.x,x.y,x.z)}}}for(let O of h)O.needsUpdate=!0}}var Up=`
  float hash(vec2 p) {
    vec3 r=fract(p.xyx*vec3(.1031,.11369,.13787));
    r+=dot(r,r.yxz+19.19);
    return fract((r.x+r.y)*r.z);
  }
  float n(vec2 p){
    vec2 a=floor(p),b=fract(p); b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
               mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.)),b.x),b.y);
  }
  mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
`;function oT(i,e){let t=new St({uniforms:{clock:e},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Up+`
      uniform float clock;
      varying vec2 p;
      void main(){
        float t=clock-.45;
        float r=length(p);
        float a=atan(p.y,p.x);
        vec2 q=turn(-t*1.47-r*1.33)*p;
        float a1=n(q*3.+.54)-.5,a2=n(q*6.+t*.713)-.5;
        float d=r+.175*a1+.077*a2+.045*cos(3.*a-t*3.);
        float foam=0.,shine=0.;
        for(int j=0;j<5;j++){
          float b=t-.186*float(j);
          float pos=.045+2.51*smoothstep(0.,1.25,b);
          float env=smoothstep(0.,.134,b)*(1.-smoothstep(.42,1.124,b));
          float r1=abs(d-pos);
          foam+=env*exp(-r1*r1*35.);
          shine+=env*exp(-r1*r1*1575.);
        }
        float annulus=exp(-pow(abs(d-1.16)*1.76,2.));
        float swirl=n(vec2(d*14.,2.05*a+.9*d-4.*t));
        float grain=n(q*17.14-2.*t);
        float lift=smoothstep(.875,1.061,t)*(1.-smoothstep(1.11,1.65,t));
        float bubbles=pow(n(q*29.31-t*.9),9.);
        float ring=smoothstep(.01,.176,t)*(1.-smoothstep(.99,1.77,t));
        float white=ring*annulus*(.078+.263*swirl*swirl+.116*grain*grain*grain+1.23*bubbles);
        float collapse=lift*exp(-r*r*.9);
        float alpha=.177*foam+.56*shine+white*1.32+collapse*.475;
        alpha*=1.-smoothstep(2.48,2.91,r);
        gl_FragColor=vec4(mix(vec3(.37,.899,1.),vec3(1.),min(1.,.32+.46*shine+white+collapse)),min(.977,alpha));
        #include <colorspace_fragment>
      }`}),n=new Xe(new Ui(2.94,80),t);n.rotation.x=-Vs/2,n.renderOrder=3,n.name="Surface vortex",i.add(n)}function aT(i,e){let t=new St({uniforms:{clock:e},transparent:!0,depthWrite:!1,side:Bt,vertexShader:Up+`
      uniform float clock;
      varying vec3 uvh;
      varying float power;
      void main(){
        float t1=clamp((clock-.451)/.578,0.,1.);
        float t2=clamp((clock-1.359)/.681,0.,1.);
        float first=1.-step(1.32,clock);
        float t=mix(t2,t1,first);
        float a=uv.x*6.283185307;
        float v=uv.y;
        vec2 d=vec2(cos(a),sin(a));
        float j=n(d*15.+t*.329),k=n(d*6.23+t*.215);
        float h=sin(3.14159265*pow(t,.786));
        float r=mix(.559,.91,first)+(1.042*t+.15*k)*mix(1.,.56,first);
        r+=v*v*h*(.14+.32*j)+.062*sin(19.*a+t*5.);
        float y=v*h*pow(.284+.842*j+.446*k,1.34)*mix(1.01,.66,first);
        power=h*mix(1.,.52,first);
        uvh=vec3(d*12.,v);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(r*d.x,.013+y,r*d.y,1.);
      }`,fragmentShader:Up+`
      uniform float clock;
      varying vec3 uvh;
      varying float power;
      void main(){
        float u=uvh.z;
        float f=n(uvh.xy+vec2(2.*u-clock*3.4,.36*clock));
        float g=n(uvh.xy*2.+u*1.1);
        float breaks=smoothstep(.254,.665,f*.63+g*.37+u*.19);
        float edge=smoothstep(.74,.957,u);
        float alpha=power*(breaks*(.191+u*u*.67)+edge*.267+.117)*smoothstep(.213,.63,g+.143);
        gl_FragColor=vec4(mix(vec3(.417,.89,.99),vec3(1.),edge+.346*f),min(1.,alpha));
        #include <colorspace_fragment>
      }`}),n=new Xe(new _n(1,1,256,5),t);n.name="Breaking water",n.frustumCulled=!1,n.renderOrder=4,i.add(n)}function lT(i){let e=new Ea({color:14875135,emissive:7976156,shininess:60,transparent:!0,depthWrite:!1,opacity:.68}),t=174,n=new _i(new ss(1,6,4),e,t);n.name="Ballistic droplets",n.frustumCulled=!1,n.renderOrder=5,n.instanceMatrix.setUsage(Rn),i.add(n);let s=new Mt,r=Pn(0,1,0),o=Pn(),a=[];for(let c=0;c<t;c++){let l=Ml*Tr(c+4);a.push({x:yl(l),z:bn(l),start:Tr(c+21)*.271,flight:.49+Tr(c+811)*.478,height:.54+Tr(c+87)*1.726,dist:.41+Tr(c+63)*1.291,r:.021+.093*Math.pow(Tr(c+317),2.36),side:(Tr(c+453)-.5)*.563})}return c=>{n.count=0;for(let l of a)for(let u=0;u<2;u++){let h=(c-(u?1.363:.469)-l.start*.574)/(l.flight*(u?.901:.851));if(h<0||h>1)continue;let f=u?1:.744,d=(.726+l.dist*h)*f,p=l.side*h,y=l.r*f*Math.pow(4*h*(1-h),.515),g=1+Math.pow(1-2*h,2)*2.237;s.position.set(d*l.x+p*l.z,f*l.height*4*h*(1-h),d*l.z-p*l.x),o.set(f*l.dist*l.x+l.side*l.z,f*l.height*4*(1-2*h),f*l.dist*l.z-l.side*l.x),s.quaternion.setFromUnitVectors(r,o.normalize()),s.scale.set(y/Math.sqrt(g),y*g,y/Math.sqrt(g)),s.updateMatrix(),n.setMatrixAt(n.count++,s.matrix)}n.instanceMatrix.needsUpdate=!0}}var cT=[.68];function Wx(i){let e=new Ht,t=new Ht,n=new Ht;e.name="Fishing",t.name="Net and line",n.name="Splash",e.add(t,n),i.add(e),e.visible=!1;let s={value:0},r=rT(t),o=lT(n);oT(n,s),aT(n,s);let a=Pn(),c=Pn(),l=Pn(),u=Pn(),h=Pn(),f=Pn();return function(p,y,g){let m=cT.find(D=>p>=D-.25&&p<D+2.681);if(e.visible=m!==void 0,!e.visible)return;let x=p-m;if(s.value=x,n.visible=x>.44,t.visible=x<1.72,n.visible&&(n.position.copy(g),n.position.y=Gx(.039,g.y),o(x)),!t.visible)return;y.updateWorldMatrix(!0,!1),y.getWorldPosition(c),y.userData.grip?y.userData.grip.getWorldPosition(a):a.set(.164,1.166,.478).applyMatrix4(y.matrixWorld);let S=Np((x-.202)/.268),_=on(.407,.534,x),w=on(.526,1.217,x),b=on(.522,1.307,x)*(1-on(1.538,1.787,x)),E=Np((x-1.255)/.423),v=on(1.48,1.72,x),T=on(-.25,-.14,x)*(1-on(1.59,1.72,x));u.set(Sl(.238,1.079,on(-.075,.086,x)),1.191,Sl(-.733,.174,on(-.02,.121,x))).applyMatrix4(y.matrixWorld),h.set(-.258,1.425,1.165).applyMatrix4(y.matrixWorld),l.copy(u).lerp(h,on(.105,.214,x)).lerp(g,S),l.x-=.244*bn(Vs*S),l.y+=bn(Vs*S)*1.132+.019*_+.176*w,E>0&&(f.set(0,2.99,.912).applyMatrix4(y.matrixWorld),l.lerp(f,on(0,1,E)),l.y+=1.48*bn(Vs*E));let C=Math.atan2(g.x-c.x,g.z-c.z)+1.89*(1-on(.024,.199,x))+.327*bn(x*4.14)-.892*(1-on(.294,.51,x)),P=Sl(-.96,-.094,on(.281,.493,x))*(1-_)+E*.934,L=(.543+1.43*on(.206,.47,x)-.77*w+.67*v)*(.243+.757*T),F=.165+.07*bn(Vs*S)-.412*on(.492,.696,x)-.15*w+.598*v;if(r(x,a,l,C,P,L,F,b,T),x>.47&&x<1.5)return l}}var Qt=(...i)=>new I(...i),Ei=Math.PI/2,Op,Fp,uT=()=>({});function hT(i,e){Op.draw(e)}function fT(i,e){Fp(i,e),Op.frame(i),dx(up,V.hero.p)}async function dT(){hp();let i=Yt,e=G=>(i.add(G),G),t=e(zx(await To("assets/ui/Training.png"))),n=e(Ex()),s=e(Ep());s.position.set(.15,0,-4.17);let r=n.getObjectByName("Hooded parka").material.clone();n.traverse(G=>{G.isMesh&&(G.material=r)});let o=Array.from({length:3},()=>e(Ep())),a=Array.from({length:6},()=>{let G=e(Cx()),O=new Map;return G.traverse(Y=>{Y.isMesh&&(O.has(Y.material)||O.set(Y.material,Y.material.clone()),Y.material=O.get(Y.material))}),G.userData.fur=[...O.values()],G}),c=Wx(i),l=ux(176),u=new Gn(i,sh(gt.school),gt.school,!1),h=new Gn(i,sh(),100),f=new Gn(i,Lx(),140),d=new Gn(i,Dx(),128),p=new Gn(i,Rx(),160,!1),y=new Gn(i,wp(),12),g=new Gn(i,new Xe(new ao(.049,1).scale(1,.91,1.68),new Nt({color:9110291})),120,!1),m=new Gn(i,new Xe(new Ta(.055),new Nt({color:16774800})),100,!1),x=new Gn(i,new Xe(new ao(.35,1),new Nt({color:16185087,transparent:!0,opacity:.47,depthWrite:!1})),144,!1),S=new Gn(i,new Xe(new oi(.13,.037,.091),new Nt({color:9106944})),144,!1),_=new Gn(i,sh(),10,!1);for(let[,G]of _.parts)G.material=G.material.clone(),G.material.emissive.setHex(16717413),G.material.emissiveIntensity=.39;let w=[u,h,f,d,p,y,g,m,_,x,S];function b({p:[G,O,Y],t:Q,id:me},ne){let Ee=(ne-Q-.042)/.55;if(!(Ee<0||Ee>=1))for(let _e=0;_e<6;_e++){let ce=_e*2.4+me+Y,z=.22+.47*Ee,N=z*Math.cos(ce),ee=z*Math.sin(ce);x.put(Qt(G-.31+N,O-1.24+.18*_e+Ee*.7,Y+ee),ce,(1-lt(Ee))*(.74+.52*fn(ce))),S.put(Qt(G-.16+N*1.52,O-.65+Ee*(3+fn(ce)*2.4-5*Ee),Y+ee*1.52),ce+Ee*7,1.14-Ee,ce-Ee*6)}}function E(G,O,Y,Q){if(!(Q<0||Q>=1))for(let me=0;me<12;me++){let ne=me*2.4,Ee=(1+fn(me))*Q;g.put(Qt(G+Ee*Math.cos(ne),O+Q*(2+fn(me+1)*3-5*Q),Y+Ee*Math.sin(ne)),ne,1-Q,Q*6)}}let v=u.parts[0][1].geometry.getAttribute("swimStroke"),T=fx(i,Ap(),Ap(!0),[-2.13,-.48,1.23,3.02].map((G,O)=>[-7.14-O%2*.72,2.53,G]),1.01),C=G=>V.queue.columns[2+G*2].people[0];Op=hx(V,qi,1,()=>0);let P=Vx(gt.school),L=new As,F=new Ze,D=new $t(Qt(),.99),k=new An(Qt(-15.6,-.6,-5.2),Qt(-5.15,3.2,5.9));p.root.name="Market queue";function J(G){for(let O of P(G)){let Y=D.center.set(O.x,-O.depth+.068*Math.sin(.73*G+O.bias),O.z);L.intersectsSphere(D)&&(v.setXYZ(u.parts[0][1].count,O.phase,.088,.025),u.put(Y,O.yaw,O.size,.065*Math.sin(O.phase*.44),0,[G,"run",O.phase]))}v.needsUpdate=!0}function X(G){var _e,ce,z;let O=V.hero,Y=G-V.castAt,Q=ol(G),me=G-V.hitAt;n.position.set(O.p[0]+Q.x,Q.y,O.p[1]+Q.z),n.rotation.y=O.heading;let ne=-(Q.x*Math.cos(O.heading)-Q.z*Math.sin(O.heading))*1.12;n.userData.motion={...O.motion,load:O.motion.hold,speed:O.motion.pace,phase:O.phase,cast:ds()?26+Y*60:-1,flinch:Q.lean,roll:ne,twist:ne*.71};let Ee=1-lt(me/.18)+.42*(1-lt(Math.abs(me-.25)/.083));if(r.emissive.setRGB(.87*Ee,.05*Ee,.016*Ee),me<.42)for(let N=0;N<8;N++){let ee=N*.785+me*4,se=.53+me*1.65;m.put(Qt(O.p[0]+se*Math.cos(ee),1.75+.37*Math.sin(ee)+me*1.5,O.p[1]+se*Math.sin(ee)),ee,2.78*(1-me/.42),ee)}if(n.userData.pose(G),s.visible=V.guards<3&&G-V.hiredAt>.64,s.userData.pose(G,"idle",1),o.forEach((N,ee)=>{var je;let se=V.guardsList[ee];if(N.visible=!!se,!se)return;let ae=G-se.fire,ve=lt(ae/.105)*(1-lt((ae-.15)/.28));N.position.set(se.p[0],se.height,se.p[1]),N.rotation.y=Cg(se.yaw,(je=se.throwYaw)!=null?je:se.yaw,ve),N.userData.ready=lt((se.p[1]-4.38)/1.34),N.userData.motion={speed:se.run,phase:se.travel*4.08+2.13*ee,throw:ve,thrust:lt(ae/.087)*(1-lt((ae-.093)/.19))},N.userData.pose(G,"idle",ee*2.13),N.userData.weapon.visible=ae>=.32,N.userData.weapon.scale.setScalar(lt((ae-.32)/.13))}),a.forEach((N,ee)=>{let se=V.raid[ee];if(N.visible=!!se,!se)return;let ae=se.hit?G-se.hit:-1;N.position.set(se.p[0],0,se.p[1]),N.rotation.y=se.yaw,N.scale.setScalar(1-lt((ae-1.35)/.35));let ve=se.escape?"carry":se.rear>0?"attack":"run";N.userData.pose(G,ve,se.id,se.rear,ae,"v",se.travel),!se.hit&&se.rear>0&&(ve==="attack"&&V.fish&&(se.grip=vr(Math.min(4,V.fish-1))),se.grip&&N.userData.grab(Qt(...se.grip),se.rear*.86*(se.escape?1-lt((G-se.escape)/.15):1)));for(let je of N.userData.fur){let q=ae>=0?1-lt(ae/.36):0;je.color.setRGB(1,1-.81*q,1-.78*q)}E(se.p[0],1.17,se.p[1],ae/.47),se.caught&&G-se.escape>=.29&&h.put(N.userData.mouth.getWorldPosition(Qt()),se.yaw+Ei,.77,Ei)}),L.intersectsBox(k)){for(let N=0;N<11;N++)for(let ee=0;ee<12;ee++){let se=(_e=V.queue.columns[ee])==null?void 0:_e.slots[N];if((se==null?void 0:se.scale)===0)continue;let ae=N*2.22+ee*4.42,ve=(ce=se==null?void 0:se.row)!=null?ce:N,je=se?lt((G-se.catchAt+.2)/.2):0,q=(se==null?void 0:se.step)||0,ue=Math.sin(G*15+ae)*q,de=.16*je+.056*Math.max(0,Math.sin(G*7.47+ae))**3+.09*Math.abs(ue);p.put(Qt(Yu(ve)+.068*Math.sin(ae+G*3)+.11*je,de,Zu(ee)+.094*Math.cos(ae)+.046*ue),1.27+.15*Math.sin(ae)+.13*ue,1.03*((z=se==null?void 0:se.scale)!=null?z:1),.032*Math.sin(ae+G*4)+.08*ue,-.087+.11*je+.14*q,[G,je,ae])}for(let N of V.queue.columns)if(N)for(let ee of N.sales)b(ee,G)}T(G,C)}Fp=(G,O)=>{w.forEach(ne=>ne.begin()),t.userData.update(G,V),l.update(G,[O[0],O[2]],hn.width/810),F.multiplyMatrices(Ot.projectionMatrix,Ot.matrixWorldInverse),L.setFromProjectionMatrix(F),X(G),J(G);let Y=V.hero;E(-4.42,1.15,1.04,(G-V.cutAt)/.19);let Q=c(ds()?G-V.castAt+.43:-1,n,Qt(...V.castPoint||[0,0,0]));if(Q)for(let ne=0;ne<8;ne++)h.put(Q.clone().add(Qt(.71*Math.cos(ne*2.4),-.42,.71*Math.sin(ne*2.4))),ne*2,.61,Ei);for(let ne=0;ne<V.fish;ne++)h.put(Qt(...vr(ne)),Y.heading-Ei,.954,Ei+.16+.043*Math.sin(ne+G*6));for(let ne=0;ne<V.raw;ne++)h.put(Qt(...Ku(ne)),Math.PI,1,-Ei);for(let ne=0;ne<V.food;ne++)f.put(Qt(...rl(ne)),3.03,1.06);let me=ol(G);for(let ne of sn.bills.items)d.put(Qt(...ne.p).add(Qt(me.x,me.y,me.z)),Ei+Y.heading,1.34);for(let ne of V.flights){let Ee=Qt(...ne.p),_e=Math.min(1,ne.age/ne.duration);if(ne.kind==="bill"?d.put(Ee,Y.heading+Ei+ne.spin*Math.sin(_e*Math.PI),1.34,.47*Math.sin(_e*Math.PI)):ne.kind==="spear"?y.put(Ee,ne.yaw,1,0,-.3+.66*_e):ne.kind==="steak"?f.put(Ee,Math.PI+_e,1.06,0,.34*Math.sin(_e*3.14)):(ne.kind==="stolen"?_:h).put(Ee,Y.heading-Ei+Math.sin(Math.PI*_e),.96,Ei+.37*Math.sin(6*_e)),ne.kind==="bill"||ne.kind==="fish"){let ce=_e*6+Ee.y;m.put(Ee.add(Qt(.47*Math.cos(ce),.25,.47*Math.sin(ce))),ce,1.37*Math.sin(Math.PI*_e),ce)}}if(V.unlocked.belt)for(let ne=V.beltTravel-V.beltCount*gt.beltPitch;ne>=0;ne-=gt.beltPitch){let Ee=t.userData.belt(ne);h.put(Qt(Ee.x,Ee.y+.17,Ee.z),Ee.yaw,1.01,Ei+.32)}w.forEach(ne=>ne.flush())},Fp(0,[0,0,15])}Og({T:gt,GM:Qd,world:nh,stage:Bp});})();
