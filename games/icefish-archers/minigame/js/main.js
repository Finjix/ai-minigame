(()=>{var L1=Object.defineProperty;var To=(i,e)=>{for(var t in e)L1(i,t,{get:e[t],enumerable:!0})};var Ln=typeof GameGlobal!="undefined"?GameGlobal:null;if(Ln){if(typeof Ln.self=="undefined"&&(Ln.self=Ln),typeof Ln.navigator=="undefined"&&(Ln.navigator={userAgent:"wechatgame",maxTouchPoints:5}),typeof Ln.performance=="undefined"||typeof Ln.performance.now!="function"){let i=null;try{i=typeof wx!="undefined"&&typeof wx.getPerformance=="function"?wx.getPerformance():null}catch(t){}let e=!1;try{e=!!i&&typeof i.now=="function"&&Number.isFinite(i.now())}catch(t){}Ln.performance={now:e?()=>i.now()/1e3:()=>Date.now()}}if(typeof Ln.AbortController=="undefined"){class i{constructor(){this.aborted=!1,this.reason=void 0,this.onabort=null,this._l=[]}addEventListener(t,n){this._l.push(n)}removeEventListener(t,n){this._l=this._l.filter(s=>s!==n)}throwIfAborted(){if(this.aborted)throw this.reason}}Ln.AbortSignal=i,Ln.AbortController=class{constructor(){this.signal=new i}abort(t){let n=this.signal;if(!n.aborted){n.aborted=!0,n.reason=t;for(let s of n._l)try{s({type:"abort"})}catch(r){}n.onabort&&n.onabort({type:"abort"})}}}}typeof Ln.TextDecoder=="undefined"&&(Ln.TextDecoder=class{decode(e){let t=e instanceof Uint8Array?e:new Uint8Array(e.buffer?e.buffer:e,e.byteOffset||0,e.byteLength),n="",s=0;for(;s<t.length;){let r=t[s++];if(r>127)if(r>191&&r<224)r=(r&31)<<6|t[s++]&63;else if(r>223&&r<240)r=(r&15)<<12|(t[s++]&63)<<6|t[s++]&63;else{r=(r&7)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63,r-=65536,n+=String.fromCharCode(55296+(r>>10),56320+(r&1023));continue}n+=String.fromCharCode(r)}return n}})}var xd=0,ih=1,_d=2;var sa=1,vd=2,Vr=3,Bn=0,rn=1,kt=2,Ri=0,xs=1,ra=2,sh=3,rh=4,Vl=5;var ks=100,yd=101,Md=102,Sd=103,bd=104,Td=200,oa=201,wd=202,Ed=203,oh=204,Gr=205,Ad=206,Rd=207,Cd=208,Id=209,Pd=210,Ld=211,Nd=212,Dd=213,Ud=214,_l=0,ds=1,vl=2,wr=3,yl=4,Ml=5,Sl=6,bl=7,ah=0,Fd=1,Od=2,xi=0,lh=1,ch=2,uh=3,hh=4,fh=5,dh=6,ph=7,Xu="attached",Bd="detached",mh=300,_s=301,Hs=302,Gl=303,Wl=304,aa=306,ni=1e3,Nn=1001,Er=1002,Lt=1003,Xl=1004;var Vs=1005;var Mt=1006,Wr=1007;var Wn=1008;var zn=1009,gh=1010,xh=1011,Xr=1012,ql=1013,Xn=1014,qn=1015,Yn=1016,Yl=1017,Kl=1018,qr=1020,_h=35902,vh=35899,yh=1021,Mh=1022,wn=1023,bi=1026,vs=1027,Zl=1028,Jl=1029,ys=1030,$l=1031;var jl=1033,la=33776,ca=33777,ua=33778,ha=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,fa=37490,lc=37491,cc=37808,uc=37809,hc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,yc=37819,Mc=37820,Sc=37821,bc=36492,Tc=36494,wc=36495,Ec=36283,Ac=36284,da=36285,Rc=36286;var Ls=2300,Ns=2301,ml=2302,qu=2303,Yu=2400,Ku=2401,Zu=2402,zd=2500;var Sh=0,pa=1,Yr=2,kd=3200;var Cc=0,Hd=1,En="",ft="srgb",Tn="srgb-linear",Uo="linear",gt="srgb";var gl=7680;var Vd=519,Gd=512,Wd=513,Xd=514,Ic=515,qd=516,Yd=517,Pc=518,Kd=519,bh=35044,Zt=35048;var Th="300 es",pi=2e3,Ar=2001;function N1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function D1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=Rr("canvas");return i.style.display="block",i}var Df={},Cr=null;function Fo(...i){let e="THREE."+i.shift();Cr?Cr("log",e,...i):console.log(e,...i)}function Jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Jd(i);let e="THREE."+i.shift();if(Cr)Cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Jd(i);let e="THREE."+i.shift();if(Cr)Cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ps(...i){let e=i.join(" ");e in Df||(Df[e]=!0,Le(...i))}function $d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jd={[_l]:ds,[vl]:Sl,[yl]:bl,[wr]:Ml,[ds]:_l,[Sl]:vl,[bl]:yl,[Ml]:wr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,No=Math.PI/180,Ds=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function U1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function F1(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function O1(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function B1(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function z1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function k1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function H1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function V1(i,e){return i+Math.random()*(e-i)}function G1(i){return i*(.5-Math.random())}function W1(i){i!==void 0&&(Uf=i);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X1(i){return i*No}function q1(i){return i*Ds}function Y1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Z1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function J1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ma={DEG2RAD:No,RAD2DEG:Ds,generateUUID:mi,clamp:Je,euclideanModulo:wh,mapLinear:U1,inverseLerp:F1,lerp:Do,damp:O1,pingpong:B1,smoothstep:z1,smootherstep:k1,randInt:H1,randFloat:V1,randFloatSpread:G1,seededRandom:W1,degToRad:X1,radToDeg:q1,isPowerOfTwo:Y1,ceilPowerOfTwo:K1,floorPowerOfTwo:Z1,setQuaternionFromProperEuler:J1,normalize:_t,denormalize:di},Ih=class Ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var Ge=Ih,Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(h!==y||c!==f||l!==d||u!==p){let g=c*f+l*d+u*p+h*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);m=Math.sin(m*_)/w,a=Math.sin(a*_)/w,c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+y*a}else{c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+y*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mu.copy(this).projectOnVector(e),this.sub(Mu)}reflect(e){return this.sub(Mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var N=Ph,Mu=new N,Ff=new Ot,Lh=class Lh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],_=s[1],w=s[4],M=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*y+a*_+c*T,r[3]=o*g+a*w+c*b,r[6]=o*m+a*M+c*A,r[1]=l*y+u*_+h*T,r[4]=l*g+u*w+h*b,r[7]=l*m+u*M+h*A,r[2]=f*y+d*_+p*T,r[5]=f*g+d*w+p*b,r[8]=f*m+d*M+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Su.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lh.prototype.isMatrix3=!0;var We=Lh,Su=new We,Of=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===En?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}var Ke=$1();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Rr("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j1=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bu(s[o].image)):r.push(bu(s[o]))}else r=bu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Q1=0,Tu=new N,St=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Mt,o=Wn,a=wn,c=zn,l=i.DEFAULT_ANISOTROPY,u=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=mi(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=mh;St.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(d+1)/2,T=(m+1)/2,b=(u+f)/4,A=(h+y)/4,x=(p+g)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=A/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=x/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var rt=Nh,wl=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new St(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Hl=class Hl{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,y=l*h;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,y=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eg,e,tg)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),os.crossVectors(n,Hn),os.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),os.crossVectors(n,Hn)),os.normalize(),Wa.crossVectors(Hn,os),s[0]=os.x,s[4]=Wa.x,s[8]=Hn.x,s[1]=os.y,s[5]=Wa.y,s[9]=Hn.y,s[2]=os.z,s[6]=Wa.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],w=n[7],M=n[11],T=n[15],b=s[0],A=s[4],x=s[8],E=s[12],L=s[1],O=s[5],z=s[9],P=s[13],I=s[2],U=s[6],W=s[10],H=s[14],j=s[3],V=s[7],G=s[11],Z=s[15];return r[0]=o*b+a*L+c*I+l*j,r[4]=o*A+a*O+c*U+l*V,r[8]=o*x+a*z+c*W+l*G,r[12]=o*E+a*P+c*H+l*Z,r[1]=u*b+h*L+f*I+d*j,r[5]=u*A+h*O+f*U+d*V,r[9]=u*x+h*z+f*W+d*G,r[13]=u*E+h*P+f*H+d*Z,r[2]=p*b+y*L+g*I+m*j,r[6]=p*A+y*O+g*U+m*V,r[10]=p*x+y*z+g*W+m*G,r[14]=p*E+y*P+g*H+m*Z,r[3]=_*b+w*L+M*I+T*j,r[7]=_*A+w*O+M*U+T*V,r[11]=_*x+w*z+M*W+T*G,r[15]=_*E+w*P+M*H+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],_=c*d-l*f,w=a*d-l*h,M=a*f-c*h,T=o*d-l*u,b=o*f-c*u,A=o*h-a*u;return t*(y*_-g*w+m*M)-n*(p*_-g*T+m*b)+s*(p*w-y*T+m*A)-r*(p*M-y*b+g*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],_=t*a-n*o,w=t*c-s*o,M=t*l-r*o,T=n*c-s*a,b=n*l-r*a,A=s*l-r*c,x=u*y-h*p,E=u*g-f*p,L=u*m-d*p,O=h*g-f*y,z=h*m-d*y,P=f*m-d*g,I=_*P-w*z+M*O+T*L-b*E+A*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=(a*P-c*z+l*O)*U,e[1]=(s*z-n*P-r*O)*U,e[2]=(y*A-g*b+m*T)*U,e[3]=(f*b-h*A-d*T)*U,e[4]=(c*L-o*P-l*E)*U,e[5]=(t*P-s*L+r*E)*U,e[6]=(g*M-p*A-m*w)*U,e[7]=(u*A-f*M+d*w)*U,e[8]=(o*z-a*L+l*x)*U,e[9]=(n*L-t*z-r*x)*U,e[10]=(p*b-y*M+m*_)*U,e[11]=(h*M-u*b-d*_)*U,e[12]=(a*E-o*O-c*x)*U,e[13]=(t*O-n*E+s*x)*U,e[14]=(y*w-p*T-g*_)*U,e[15]=(u*T-h*w+f*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,y=o*u,g=o*h,m=a*h,_=c*l,w=c*u,M=c*h,T=n.x,b=n.y,A=n.z;return s[0]=(1-(y+m))*T,s[1]=(d+M)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+w)*A,s[9]=(g-_)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let l=1/o,u=1/a,h=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===pi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===pi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ar)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hl.prototype.isMatrix4=!0;var Fe=Hl,hr=new N,ci=new Fe,eg=new N(0,0,0),tg=new N(1,1,1),os=new N,Wa=new N,Hn=new N,zf=new Fe,kf=new Ot,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ng=0,Hf=new N,fr=new Ot,zi=new Fe,Xa=new N,wo=new N,ig=new N,sg=new Ot,Vf=new N(1,0,0),Gf=new N(0,1,0),Wf=new N(0,0,1),Xf={type:"added"},rg={type:"removed"},dr={type:"childadded",child:null},wu={type:"childremoved",child:null},et=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new gi,n=new Ot,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(wo,Xa,this.up):zi.lookAt(Xa,wo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(zi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),dr.child=e,this.dispatchEvent(dr),dr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};et.DEFAULT_UP=new N(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=wh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Ke.workingToColorSpace(hn.copy(this),e),Math.round(Je(hn.r*255,0,255))*65536+Math.round(Je(hn.g*255,0,255))*256+Math.round(Je(hn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=ft){Ke.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(qa);let n=Do(as.h,qa.h,t),s=Do(as.s,qa.s,t),r=Do(as.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ce;Ce.NAMES=Qd;var ii=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new N,ki=new N,Au=new N,Hi=new N,pr=new N,mr=new N,qf=new N,Ru=new N,Cu=new N,Iu=new N,Pu=new rt,Lu=new rt,Nu=new rt,fs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),ki.subVectors(n,t),Au.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(ki),c=ui.dot(Au),l=ki.dot(ki),u=ki.dot(Au),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),Nu.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Nu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Nu,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),ki.subVectors(e,t),ui.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ui.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;pr.subVectors(s,n),mr.subVectors(r,n),Ru.subVectors(e,n);let c=pr.dot(Ru),l=mr.dot(Ru);if(c<=0&&l<=0)return t.copy(n);Cu.subVectors(e,s);let u=pr.dot(Cu),h=mr.dot(Cu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(pr,o);Iu.subVectors(e,r);let d=pr.dot(Iu),p=mr.dot(Iu);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(mr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return qf.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(qf,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Ka.subVectors(this.max,Eo),gr.subVectors(e.a,Eo),xr.subVectors(e.b,Eo),_r.subVectors(e.c,Eo),ls.subVectors(xr,gr),cs.subVectors(_r,xr),As.subVectors(gr,_r);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-As.z,As.y,ls.z,0,-ls.x,cs.z,0,-cs.x,As.z,0,-As.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return!Du(t,gr,xr,_r,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,gr,xr,_r,Ka))?!1:(Za.crossVectors(ls,cs),t=[Za.x,Za.y,Za.z],Du(t,gr,xr,_r,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,Ya=new Gn,gr=new N,xr=new N,_r=new N,ls=new N,cs=new N,As=new N,Eo=new N,Ka=new N,Za=new N,Rs=new N;function Du(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=e.dot(Rs),l=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Xi=ag();function ag(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lg(i){Math.abs(i)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),i=Je(i,-65504,65504),Xi.floatView[0]=i;let e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function cg(i){let e=i>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(i&1023)]+Xi.exponentTable[e],Xi.floatView[0]}var zo=class{static toHalfFloat(e){return lg(e)}static fromHalfFloat(e){return cg(e)}},qt=new N,Ja=new Ge,ug=0,nt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hg=new Gn,Ao=new N,Uu=new N,Kt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Uu)),this.expandByPoint(Ao.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fg=0,ti=new Fe,Fu=new et,vr=new N,Vn=new Gn,Ro=new Gn,en=new N,bt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N1(e)?Ho:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Fu.lookAt(e),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Vn.min,Ro.min),Vn.expandByPoint(en),en.addVectors(Vn.max,Ro.max),Vn.expandByPoint(en)):(Vn.expandByPoint(Ro.min),Vn.expandByPoint(Ro.max))}Vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(e,l),en.add(vr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let x=0;x<n.count;x++)a[x]=new N,c[x]=new N;let l=new N,u=new N,h=new N,f=new Ge,d=new Ge,p=new Ge,y=new N,g=new N;function m(x,E,L){l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,x),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,L),u.sub(l),h.sub(l),d.sub(f),p.sub(f);let O=1/(d.x*p.y-p.x*d.y);isFinite(O)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(O),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(O),a[x].add(y),a[E].add(y),a[L].add(y),c[x].add(g),c[E].add(g),c[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let x=0,E=_.length;x<E;++x){let L=_[x],O=L.start,z=L.count;for(let P=O,I=O+z;P<I;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let w=new N,M=new N,T=new N,b=new N;function A(x){T.fromBufferAttribute(s,x),b.copy(T);let E=a[x];w.copy(E),w.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(b,E);let O=M.dot(c[x])<0?-1:1;o.setXYZW(x,w.x,w.y,w.z,O)}for(let x=0,E=_.length;x<E;++x){let L=_[x],O=L.start,z=L.count;for(let P=O,I=O+z;P<I;P+=3)A(e.getX(P+0)),A(e.getX(P+1)),A(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new nt(f,u,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Sn=new N,Nr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ou=new N,dg=new N,pg=new We,fi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ou.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pg.getNormalMatrix(e),s=this.coplanarPoint(Ou).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mg=0,dn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=xs,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=Gr,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new N,Bu=new N,$a=new N,ja=new N,Us=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bu.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Bu);let r=e.distanceTo(t)*.5,o=-this.direction.dot($a),a=ja.dot(this.direction),c=-ja.dot($a),l=ja.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bu).addScaledVector($a,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,m=n.x-o.x,_=n.y-o.y,w=n.z-o.z,M=Math.abs(c),T=Math.abs(l),b=Math.abs(u),A,x,E,L,O,z,P,I,U,W,H,j;if(M>=T&&M>=b?(E=c,z=h,U=p,j=m,c>=0?(A=l,x=u,L=f,O=d,P=y,I=g,W=_,H=w):(A=u,x=l,L=d,O=f,P=g,I=y,W=w,H=_)):T>=b?(E=l,z=f,U=y,j=_,l>=0?(A=u,x=c,L=d,O=h,P=g,I=p,W=w,H=m):(A=c,x=u,L=h,O=d,P=p,I=g,W=m,H=w)):(E=u,z=d,U=g,j=w,u>=0?(A=c,x=l,L=h,O=f,P=p,I=y,W=m,H=_):(A=l,x=c,L=f,O=h,P=y,I=p,W=_,H=m)),E===0)return null;let V=A/E,G=x/E,Z=1/E,se=L-V*z,oe=O-G*z,ke=P-V*U,Ne=I-G*U,le=W-V*j,X=H-G*j,J=le*Ne-X*ke,re=se*X-oe*le,ge=ke*oe-Ne*se;if(s){if(J<0||re<0||ge<0)return null}else if((J<0||re<0||ge<0)&&(J>0||re>0||ge>0))return null;let ce=J+re+ge;if(ce===0)return null;let Be=Z*(J*z+re*U+ge*j);return(ce>0?Be<0:Be>0)?null:this.at(Be/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new Fe,Cs=new Us,Qa=new Kt,Kf=new N,el=new N,tl=new N,nl=new N,zu=new N,il=new N,Zf=new N,sl=new N,tt=class extends et{constructor(e=new bt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(zu.fromBufferAttribute(h,e),o?il.addScaledVector(zu,u):il.addScaledVector(zu.sub(t),u))}t.add(il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Qa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Qa,Kf)===null||Cs.origin.distanceToSquared(Kf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){let b=a.getX(M),A=a.getX(M+1),x=a.getX(M+2);s=rl(this,m,e,n,l,u,h,b,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);s=rl(this,o,e,n,l,u,h,_,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){let b=M,A=M+1,x=M+2;s=rl(this,m,e,n,l,u,h,b,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=g,w=g+1,M=g+2;s=rl(this,o,e,n,l,u,h,_,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function gg(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Bn,a),c===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sl);return l<t.near||l>t.far?null:{distance:l,point:sl.clone(),object:i}}function rl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,el),i.getVertexPosition(c,tl),i.getVertexPosition(l,nl);let u=gg(i,e,t,n,el,tl,nl,Zf);if(u){let h=new N;fs.getBarycoord(Zf,el,tl,nl,h),s&&(u.uv=fs.getInterpolatedAttribute(s,a,c,l,h,new Ge)),r&&(u.uv1=fs.getInterpolatedAttribute(r,a,c,l,h,new Ge)),o&&(u.normal=fs.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};fs.getNormal(el,tl,nl,f.normal),u.face=f,u.barycoord=h}return u}var Co=new rt,Jf=new rt,$f=new rt,xg=new rt,jf=new Fe,ol=new N,ku=new Kt,Qf=new Fe,Hu=new Us,Vo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xu,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ku.copy(this.boundingSphere),ku.applyMatrix4(s),e.ray.intersectsSphere(ku)!==!1&&(Qf.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&Hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jf.fromBufferAttribute(s.attributes.skinIndex,e),$f.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Co.copy(t),t.set(0,0,0,0)):(Co.set(...t,1),t.set(0,0,0)),Co.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$f.getComponent(r);if(o!==0){let a=Jf.getComponent(r);jf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xg.copy(Co).applyMatrix4(jf),o)}}return t.isVector4&&(t.w=Co.w),t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends St{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Lt,u=Lt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new Fe,_g=new Fe,Go=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_g;ed.multiplyMatrices(a,t[r]),ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ps(t,e,e,wn,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},pn=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Fe,td=new Fe,al=[],nd=new Gn,vg=new Fe,Io=new tt,Po=new Kt,Dn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),nd.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Po.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),td.multiplyMatrices(n,yr),Io.matrixWorld=td,Io.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,t.push(c)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Zl,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new Kt,yg=new Ge(.5,.5),ll=new N,ms=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,m-p,T-_).normalize(),s[1].setComponents(l+o,d+u,m+p,T+_).normalize(),s[2].setComponents(l+a,d+h,m+y,T+w).normalize(),s[3].setComponents(l-a,d-h,m-y,T-w).normalize(),n)s[4].setComponents(c,f,g,M).normalize(),s[5].setComponents(l-c,d-f,m-g,T-M).normalize();else if(s[4].setComponents(l-c,d-f,m-g,T-M).normalize(),t===pi)s[5].setComponents(l+c,d+f,m+g,T+M).normalize();else if(t===Ar)s[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=yg.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ur=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Al=new N,Rl=new N,id=new Fe,Lo=new Us,cl=new Kt,Vu=new N,sd=new N,Fs=class extends et{constructor(e=new bt,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Al.fromBufferAttribute(t,s-1),Rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Al.distanceTo(Rl);e.setAttribute("lineDistance",new Vt(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;id.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=l){let m=u.getX(y),_=u.getX(y+1),w=ul(this,e,Lo,c,m,_,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(p-1),g=u.getX(d),m=ul(this,e,Lo,c,y,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=l){let m=ul(this,e,Lo,c,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ul(this,e,Lo,c,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Al.fromBufferAttribute(a,s),Rl.fromBufferAttribute(a,r),t.distanceSqToSegment(Al,Rl,Vu,sd)>n)return;Vu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vu);if(!(l<e.near||l>e.far))return{distance:l,point:sd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var rd=new N,od=new N,Wo=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rd.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rd.distanceTo(od);e.setAttribute("lineDistance",new Vt(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ad=new Fe,Ju=new Us,hl=new Kt,fl=new N,Or=class extends et{constructor(e=new bt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;ad.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=l.getX(p);fl.fromBufferAttribute(h,g),ld(fl,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,y=d;p<y;p++)fl.fromBufferAttribute(h,p),ld(fl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ld(i,e,t,n,s,r,o){let a=Ju.distanceSqToPoint(i);if(a<t){let c=new N;Ju.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends St{constructor(e=[],t=_s,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends St{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends St{constructor(e,t,n=Xn,s,r,o,a=Lt,c=Lt,l,u=bi,h=1){if(u!==bi&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cl=class extends wi{constructor(e,t=Xn,n=_s,s,r,o=Lt,a=Lt,c,l=bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Br=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function p(y,g,m,_,w,M,T,b,A,x,E){let L=M/A,O=T/x,z=M/2,P=T/2,I=b/2,U=A+1,W=x+1,H=0,j=0,V=new N;for(let G=0;G<W;G++){let Z=G*O-P;for(let se=0;se<U;se++){let oe=se*L-z;V[y]=oe*_,V[g]=Z*w,V[m]=I,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[m]=b>0?1:-1,u.push(V.x,V.y,V.z),h.push(se/A),h.push(1-G/x),H+=1}}for(let G=0;G<x;G++)for(let Z=0;Z<A;Z++){let se=f+Z+U*G,oe=f+Z+U*(G+1),ke=f+(Z+1)+U*(G+1),Ne=f+(Z+1)+U*G;c.push(se,oe,Ne),c.push(oe,ke,Ne),j+=6}a.addGroup(d,j,E),d+=j,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zo=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var zt=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let _=m*f-o;for(let w=0;w<l;w++){let M=w*h-r;p.push(M,-_,0),y.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let w=_+l*m,M=_+l*(m+1),T=_+1+l*(m+1),b=_+1+l*m;d.push(w,M,b),d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cd(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var ep={clone:Gs,merge:mn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends Os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zr=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Tg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function wg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:r=e,a=2*t-n;break;case Zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ku:o=e,c=2*n-t;break;case Zu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,w=(-1-d)*g+(1.5+d)*y+.5*p,M=d*g-d*y;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+_*o[l+T]+w*o[c+T]+M*o[h+T];return r}},Nl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Dl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ul=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],g=o[c+p],m=d*f+p*2,_=h[m],w=h[m+1],M=e*f+p*2,T=u[M],b=u[M+1],A=Ag(n,t,_,T,s);r[p]=tp(A,y,w,b,g)}return r}};function tp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Eg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ag(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Eg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xl(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xl(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ve("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ve("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&D1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let y=t[h+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ns;var Yi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ls;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ki=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="number";var Fl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ot.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zi=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ls;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var $o=class{constructor(e="",t=-1,n=[],s=zd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Cg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Tg(c);c=ud(c,1,u),l=ud(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Jo;case"quaternion":return Zi;case"bool":case"boolean":return Yi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rg(i.type);if(i.times===void 0){let n=[],s=[];wg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),xl(i.settings)&&(t.settings={inTangents:hs(i.settings.inTangents,Float32Array),outTangents:hs(i.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Ol=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Ol,Ai=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends Ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let u=Wi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:w,value:M})=>{if(w)m.close();else{y+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let b=0,A=u.length;b<A;b++){let x=u[b];x.onProgress&&x.onProgress(T)}m.enqueue(M),_()}},w=>{m.error(w)})}}});return new Response(g)}else throw new $u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Si.add(`file:${e}`,l);let u=Wi[e];delete Wi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Wi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,Bl=class extends Ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Mr.get(o);h===void 0&&(h=[],Mr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Rr("img");function c(){u(),t&&t(this);let h=Mr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Si.remove(`image:${e}`);let f=Mr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var jo=class extends Ai{constructor(e){super(e)}load(e,t,n,s){let r=new St,o=new Bl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bs=class extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gu=new Fe,dd=new N,pd=new N,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dl=new N,pl=new Ot,Mi=new N,ea=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dl,pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new N,md=new Ge,gd=new Ge,Yt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ju=class extends Hr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ta=class extends Bs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qu=class extends Hr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends Bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},On=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends Hr{constructor(){super(new On(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wu=new WeakMap,ia=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Wu.has(o)===!0?(s&&s(Wu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wu.set(c,l),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=-90,br=1,zl=class extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Sr,br,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Sr,br,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Sr,br,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Sr,br,e,t);a.layers=this.layers,this.add(a);let c=new Yt(Sr,br,e,t);c.layers=this.layers,this.add(c);let l=new Yt(Sr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},kl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",Ig=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Pg="[^"+Ah.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Ng=/(WCOD+)?/.source.replace("WCOD",Pg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Fg=new RegExp("^"+Lg+Ng+Dg+Ug+"$"),Og=["material","materials","bones","map"],th=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=th;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var Dh=class Dh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var nh=Dh;function Ch(i,e,t,n){let s=Bg(n);switch(t){case yh:return i*e;case Zl:return i*e/s.components*s.byteLength;case Jl:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case fa:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case da:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(i){switch(i){case zn:case gh:return{byteLength:1,components:1};case Xr:case xh:case Yn:return{byteLength:2,components:1};case Yl:case Kl:return{byteLength:2,components:4};case Xn:case ql:case qn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Tp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],y=h[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,kx=`uniform sampler2D dfgLUT;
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
}`,Hx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#define LAMBERT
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
}`,r2=`#define LAMBERT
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
}`,o2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,l2=`#define NORMAL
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
}`,c2=`#define NORMAL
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
}`,u2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,f2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,p2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,x2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,v2=`uniform vec3 color;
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
}`,y2=`uniform float rotation;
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
}`,M2=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Hg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Kg,batching_pars_vertex:Zg,batching_vertex:Jg,begin_vertex:$g,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:lx,color_vertex:cx,common:ux,cube_uv_reflection_fragment:hx,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Dx,envmap_vertex:bx,fog_vertex:Tx,fog_pars_vertex:Ex,fog_fragment:Ax,fog_pars_fragment:Rx,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Ix,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Lx,lights_pars_begin:Nx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Fx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Bx,lights_physical_fragment:zx,lights_physical_pars_fragment:kx,lights_fragment_begin:Hx,lights_fragment_maps:Vx,lights_fragment_end:Gx,lightprobes_pars_fragment:Wx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Kx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:$x,map_particle_pars_fragment:jx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:u_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:x_,premultiplied_alpha_fragment:__,project_vertex:v_,dithering_fragment:y_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:w_,shadowmap_vertex:E_,shadowmask_pars_fragment:A_,skinbase_vertex:R_,skinning_pars_vertex:C_,skinning_vertex:I_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:N_,tonemapping_fragment:D_,tonemapping_pars_fragment:U_,transmission_fragment:F_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:k_,worldpos_vertex:H_,background_vert:V_,background_frag:G_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:K_,depth_frag:Z_,distance_vert:J_,distance_frag:$_,equirect_vert:j_,equirect_frag:Q_,linedashed_vert:e2,linedashed_frag:t2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:s2,meshlambert_frag:r2,meshmatcap_vert:o2,meshmatcap_frag:a2,meshnormal_vert:l2,meshnormal_frag:c2,meshphong_vert:u2,meshphong_frag:h2,meshphysical_vert:f2,meshphysical_frag:d2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:x2,shadow_vert:_2,shadow_frag:v2,sprite_vert:y2,sprite_frag:M2},ve={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ii={basic:{uniforms:mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:mn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:mn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:mn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:mn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:mn([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:mn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:mn([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:mn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:mn([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:mn([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:mn([ve.lights,ve.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ii.physical={uniforms:mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Lc={r:0,b:0,g:0},S2=new Fe,wp=new We;wp.set(-1,0,0,0,1,0,0,0,1);function b2(i,e,t,n,s,r){let o=new Ce(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=e.get(w,M)}return w}function p(_){let w=!1,M=d(_);M===null?g(o,a):M&&M.isColor&&(g(M,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,w){let M=d(w);M&&(M.isCubeTexture||M.mapping===aa)?(l===void 0&&(l=new tt(new Br(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:Gs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(S2.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wp),l.material.toneMapped=Ke.getTransfer(M.colorSpace)!==gt,(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new tt(new zt(2,2),new it({name:"BackgroundMaterial",uniforms:Gs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,w){_.getRGB(Lc,Eh(i)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,w,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:y,dispose:m}}function T2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,z,P,I,U){let W=!1,H=h(O,I,P,z);r!==H&&(r=H,l(r.object)),W=d(O,I,P,U),W&&p(O,I,P,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(O,z,P,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function h(O,z,P,I){let U=I.wireframe===!0,W=n[z.id];W===void 0&&(W={},n[z.id]=W);let H=O.isInstancedMesh===!0?O.id:0,j=W[H];j===void 0&&(j={},W[H]=j);let V=j[P.id];V===void 0&&(V={},j[P.id]=V);let G=V[U];return G===void 0&&(G=f(c()),V[U]=G),G}function f(O){let z=[],P=[],I=[];for(let U=0;U<t;U++)z[U]=0,P[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:I,object:O,attributes:{},index:null}}function d(O,z,P,I){let U=r.attributes,W=z.attributes,H=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let Z=U[V],se=W[V];if(se===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(O,z,P,I){let U={},W=z.attributes,H=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let Z=W[V];Z===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor));let se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),U[V]=se,H++}r.attributes=U,r.attributesNum=H,r.index=I}function y(){let O=r.newAttributes;for(let z=0,P=O.length;z<P;z++)O[z]=0}function g(O){m(O,0)}function m(O,z){let P=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;P[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),U[O]!==z&&(i.vertexAttribDivisor(O,z),U[O]=z)}function _(){let O=r.newAttributes,z=r.enabledAttributes;for(let P=0,I=z.length;P<I;P++)z[P]!==O[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function w(O,z,P,I,U,W,H){H===!0?i.vertexAttribIPointer(O,z,P,U,W):i.vertexAttribPointer(O,z,P,I,U,W)}function M(O,z,P,I){y();let U=I.attributes,W=P.getAttributes(),H=z.defaultAttributeValues;for(let j in W){let V=W[j];if(V.location>=0){let G=U[j];if(G===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let Z=G.normalized,se=G.itemSize,oe=e.get(G);if(oe===void 0)continue;let ke=oe.buffer,Ne=oe.type,le=oe.bytesPerElement,X=Ne===i.INT||Ne===i.UNSIGNED_INT||G.gpuType===ql;if(G.isInterleavedBufferAttribute){let J=G.data,re=J.stride,ge=G.offset;if(J.isInstancedInterleavedBuffer){for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce,J.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<V.locationSize;ce++)g(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ce=0;ce<V.locationSize;ce++)w(V.location+ce,se/V.locationSize,Ne,Z,re*le,(ge+se/V.locationSize*ce)*le,X)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)m(V.location+J,G.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let J=0;J<V.locationSize;J++)w(V.location+J,se/V.locationSize,Ne,Z,se*le,se/V.locationSize*J*le,X)}}else if(H!==void 0){let Z=H[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}_()}function T(){E();for(let O in n){let z=n[O];for(let P in z){let I=z[P];for(let U in I){let W=I[U];for(let H in W)u(W[H].object),delete W[H];delete I[U]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let z=n[O.id];for(let P in z){let I=z[P];for(let U in I){let W=I[U];for(let H in W)u(W[H].object),delete W[H];delete I[U]}}delete n[O.id]}function A(O){for(let z in n){let P=n[z];for(let I in P){let U=P[I];if(U[O.id]===void 0)continue;let W=U[O.id];for(let H in W)u(W[H].object),delete W[H];delete U[O.id]}}}function x(O){for(let z in n){let P=n[z],I=O.isInstancedMesh===!0?O.id:0,U=P[I];if(U!==void 0){for(let W in U){let H=U[W];for(let j in H)u(H[j].object),delete H[j];delete U[W]}delete P[I],Object.keys(P).length===0&&delete n[z]}}}function E(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function w2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let x=A===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&A!==qn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:b}}function A2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fi,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,w=_*4,M=m.clippingState||null;c.value=M,M=u(p,f,w,d);for(let T=0;T!==w;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=c.value,p!==!0||g===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=d;w!==y;++w,M+=4)o.copy(h[w]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Zr=4,R2=6,C2=20,I2=256,ga=new On,ip=new Ce,Uh=null,Fh=0,Oh=0,Bh=!1,P2=new N,Ws=new N,Dc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=P2}=r;Uh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Fh,Oh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Yn,format:wn,colorSpace:Tn,depthBuffer:!1},s=sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=L2(r)),this._blurMaterial=D2(r,e,t),this._ggxMaterial=N2(r,e,t)}return s}_compileMaterial(e){let t=new tt(new bt,e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,n,s,r){let c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ip),h.toneMapping=xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tt(new Br,new Bt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(ip),m=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):M===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let T=this._cubeSize;Kr(s,M*T,w>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(y,c),h.render(e,c)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_s||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=l*1.25,d=h*f,{_lodMax:p}=this,y=this._sizeLods[n],g=3*y*(n>p-Zr?n-p+Zr:0),m=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,Kr(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(a,ga),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,Kr(e,g,m,3*y,2*y),s.setRenderTarget(e),s.render(a,ga)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-Zr?s-this._lodMax+Zr:0),f=4*(this._cubeSize-u);Kr(t,h,f,3*u,2*u),o.setRenderTarget(t),o.render(c,ga)}};function L2(i){let e=[],t=[],n=i,s=i-Zr+1+R2;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),c=-a,l=1+a,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,f=6,d=3,p=new Float32Array(d*f*h),y=new Float32Array(d*f*h);for(let m=0;m<h;m++){let _=m%3*2/3-1,w=m>2?0:-1,M=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];p.set(M,d*f*m);for(let T=0;T<f;T++){let b=u[T*2]*2-1,A=u[T*2+1]*2-1;m===0?Ws.set(1,A,b):m===1?Ws.set(-b,1,-A):m===2?Ws.set(-b,A,1):m===3?Ws.set(-1,A,-b):m===4?Ws.set(-b,-1,A):Ws.set(b,A,-1),Ws.toArray(y,(m*f+T)*d)}}let g=new bt;g.setAttribute("position",new nt(p,d)),g.setAttribute("outputDirection",new nt(y,d)),t.push(new tt(g,null)),n>Zr&&n--}return{lodMeshes:t,sizeLods:e}}function sp(i,e,t){let n=new fn(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function N2(i,e,t){return new it({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:I2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function D2(i,e,t){return new it({name:"SphericalGaussianBlur",defines:{SAMPLES:C2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function rp(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function op(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Oc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Uc=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Br(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ri});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Mt),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function U2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Gl||d===Wl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Uc(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,p=d===Gl||d===Wl,y=d===_s||d===Hs;if(p||y){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Dc(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Dc(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Gl?f.mapping=_s:d===Wl&&(f.mapping=Hs),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function F2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function O2(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,p=h.attributes.position,y=0;if(p===void 0)return;if(d!==null){let _=d.array;y=d.version;for(let w=0,M=_.length;w<M;w+=3){let T=_[w+0],b=_[w+1],A=_[w+2];f.push(T,b,b,A,A,T)}}else{let _=p.array;y=p.version;for(let w=0,M=_.length/3-1;w<M;w+=3){let T=w+0,b=w+1,A=w+2;f.push(T,b,b,A,A,T)}}let g=new(p.count>=65535?Ho:ko)(f,1);g.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function B2(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function z2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k2(i,e,t){let n=new WeakMap,s=new rt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*h),A=new Oo(b,M,T,h);A.type=qn,A.needsUpdate=!0;let x=w*4;for(let L=0;L<h;L++){let O=g[L],z=m[L],P=_[L],I=M*T*4*L;for(let U=0;U<O.count;U++){let W=U*x;d===!0&&(s.fromBufferAttribute(O,U),b[I+W+0]=s.x,b[I+W+1]=s.y,b[I+W+2]=s.z,b[I+W+3]=0),p===!0&&(s.fromBufferAttribute(z,U),b[I+W+4]=s.x,b[I+W+5]=s.y,b[I+W+6]=s.z,b[I+W+7]=0),y===!0&&(s.fromBufferAttribute(P,U),b[I+W+8]=s.x,b[I+W+9]=s.y,b[I+W+10]=s.z,b[I+W+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Ge(M,T)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H2(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var V2={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function G2(i,e,t,n,s,r){let o=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new bt;l.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new tt(l,u),f=new On(-1,1,1,-1,0,1),d=null,p=null,y=!1,g,m=null,_=[],w=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),c!==null&&c.setSize(M,T);for(let b=0;b<_.length;b++){let A=_[b];A.setSize&&A.setSize(M,T)}},this.setEffects=function(M){_=M,w=_.length>0&&_[0].isRenderPass===!0;let T=o.width,b=o.height;_.length>0&&a===null&&(a=new fn(T,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new fn(T,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<_.length;A++){let x=_[A];x.setSize&&x.setSize(T,b)}},this.begin=function(M,T){if(y||M.toneMapping===xi&&_.length===0)return!1;if(m=T,T!==null){let b=T.width,A=T.height;(o.width!==b||o.height!==A)&&this.setSize(b,A)}return w===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=xi,!0},this.hasRenderPass=function(){return w},this.end=function(M,T){M.toneMapping=g,y=!0;let b=o,A=a;for(let x=0;x<_.length;x++){let E=_[x];E.enabled!==!1&&(E.render(M,A,b,T),E.needsSwap!==!1&&(b=A,A=A===a?c:a))}if(d!==M.outputColorSpace||p!==M.toneMapping){d=M.outputColorSpace,p=M.toneMapping,u.defines={},Ke.getTransfer(d)===gt&&(u.defines.SRGB_TRANSFER="");let x=V2[p];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(m),M.render(h,f),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Ep=new St,Hh=new wi(1,1),Ap=new Oo,Rp=new El,Cp=new qo,ap=[],lp=[],cp=new Float32Array(16),up=new Float32Array(9),hp=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function K2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),$t(t,n)}}function Z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),$t(t,n)}}function J2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),$t(t,n)}}function $2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=t.isReversedDepthBuffer()?Pc:Ic,r=Hh):r=Ep,t.setTexture2D(e||r,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rp,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cp,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ap,s)}function cv(i){switch(i){case 5126:return W2;case 35664:return X2;case 35665:return q2;case 35666:return Y2;case 35674:return K2;case 35675:return Z2;case 35676:return J2;case 5124:case 35670:return $2;case 35667:case 35671:return j2;case 35668:case 35672:return Q2;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(i,e){i.uniform1fv(this.addr,e)}function hv(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function dv(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function pv(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mv(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gv(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xv(i,e){i.uniform1iv(this.addr,e)}function _v(i,e){i.uniform2iv(this.addr,e)}function vv(i,e){i.uniform3iv(this.addr,e)}function yv(i,e){i.uniform4iv(this.addr,e)}function Mv(i,e){i.uniform1uiv(this.addr,e)}function Sv(i,e){i.uniform2uiv(this.addr,e)}function bv(i,e){i.uniform3uiv(this.addr,e)}function Tv(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hh:o=Ep;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ev(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rp,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cp,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ap,r[o])}function Cv(i){switch(i){case 5126:return uv;case 35664:return hv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function fp(i,e){i.seq.push(e),i.map[e.id]=e}function Iv(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),o=zh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fp(t,l===void 0?new Vh(a,i,e):new Gh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Wh(a),fp(t,h)),t=h}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Iv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pv=37297,Lv=0;function Nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pp=new We;function Dv(i){Ke._getMatrix(pp,Ke.workingColorSpace,i);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nv(i.getShaderSource(e),a)}else return r}function Uv(i,e){let t=Dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Fv={[lh]:"Linear",[ch]:"Reinhard",[uh]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function Ov(i,e){let t=Fv[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new N;function Bv(){Ke.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _a(i){return i!==""}function gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Vv,Wv)}var Gv=new Map;function Wv(i,e){let t=Ye[e];if(t===void 0){let n=Gv.get(e);if(n!==void 0)t=Ye[n],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Xh(t)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Xv,qv)}function qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Yv={[sa]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Kv(i){return Yv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[_s]:"ENVMAP_TYPE_CUBE",[Hs]:"ENVMAP_TYPE_CUBE",[aa]:"ENVMAP_TYPE_CUBE_UV"};function Jv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Zv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var $v={[Hs]:"ENVMAP_MODE_REFRACTION"};function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function ey(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[i.combine]||"ENVMAP_BLENDING_NONE"}function ty(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ny(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Kv(t),l=Jv(t),u=jv(t),h=ey(t),f=ty(t),d=zv(t),p=kv(r),y=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(g=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==xi?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Xh(o),o=gp(o,t),o=xp(o,t),a=Xh(a),a=gp(a,t),a=xp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=_+g+o,M=_+m+a,T=dp(s,s.VERTEX_SHADER,w),b=dp(s,s.FRAGMENT_SHADER,M);s.attachShader(y,T),s.attachShader(y,b),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(O){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(b)||"",U=z.trim(),W=P.trim(),H=I.trim(),j=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,b);else{let G=mp(s,T,"vertex"),Z=mp(s,b,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+U+`
`+G+`
`+Z)}else U!==""?Le("WebGLProgram: Program Info Log:",U):(W===""||H==="")&&(V=!1);V&&(O.diagnostics={runnable:j,programLog:U,vertexShader:{log:W,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(T),s.deleteShader(b),x=new Jr(s,y),E=Hv(s,y)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(y,Pv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=b,this}var iy=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(i){return i===ys||i===fa||i===da}function ry(i,e,t,n,s,r){let o=new Bo,a=new qh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function y(x,E,L,O,z,P){let I=O.fog,U=z.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?O.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||W,H),V=j&&j.mapping===aa?j.image.height:null,G=d[x.type];x.precision!==null&&(f=n.getMaxPrecision(x.precision),f!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=Z!==void 0?Z.length:0,oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let ke,Ne,le,X;if(G){let xt=Ii[G];ke=xt.vertexShader,Ne=xt.fragmentShader}else{ke=x.vertexShader,Ne=x.fragmentShader;let xt=a.getVertexShaderStage(x),Qe=a.getFragmentShaderStage(x);a.update(x,xt,Qe),le=xt.id,X=Qe.id}let J=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ge=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,Be=!!x.map,dt=!!x.matcap,De=!!j,ze=!!x.aoMap,He=!!x.lightMap,Xe=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,st=!!x.displacementMap,pt=!!x.emissiveMap,at=!!x.metalnessMap,vt=!!x.roughnessMap,B=x.anisotropy>0,It=x.clearcoat>0,Ze=x.dispersion>0,R=x.retroreflectivity>0,v=x.iridescence>0,D=x.sheen>0,q=x.transmission>0,Q=B&&!!x.anisotropyMap,ue=It&&!!x.clearcoatMap,pe=It&&!!x.clearcoatNormalMap,ee=It&&!!x.clearcoatRoughnessMap,ne=v&&!!x.iridescenceMap,ae=v&&!!x.iridescenceThicknessMap,Re=D&&!!x.sheenColorMap,xe=D&&!!x.sheenRoughnessMap,me=!!x.specularMap,Te=!!x.specularColorMap,Ie=!!x.specularIntensityMap,he=q&&!!x.transmissionMap,F=q&&!!x.thicknessMap,de=!!x.gradientMap,te=!!x.alphaMap,fe=x.alphaTest>0,_e=!!x.alphaHash,ie=!!x.extensions,Ue=xi;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let we={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:ke,fragmentShader:Ne,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:ge,instancingColor:ge&&z.instanceColor!==null,instancingMorph:ge&&z.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:dt,envMap:De,envMapMode:De&&j.mapping,envMapCubeUVHeight:V,aoMap:ze,lightMap:He,bumpMap:Xe,normalMap:ut,displacementMap:st,emissiveMap:pt,normalMapObjectSpace:ut&&x.normalMapType===Hd,normalMapTangentSpace:ut&&x.normalMapType===Cc,packedNormalMap:ut&&x.normalMapType===Cc&&sy(x.normalMap.format),metalnessMap:at,roughnessMap:vt,anisotropy:B,anisotropyMap:Q,clearcoat:It,clearcoatMap:ue,clearcoatNormalMap:pe,clearcoatRoughnessMap:ee,dispersion:Ze,retroreflection:R,iridescence:v,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:D,sheenColorMap:Re,sheenRoughnessMap:xe,specularMap:me,specularColorMap:Te,specularIntensityMap:Ie,transmission:q,transmissionMap:he,thicknessMap:F,gradientMap:de,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:fe,alphaHash:_e,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:ze&&p(x.aoMap.channel),lightMapUv:He&&p(x.lightMap.channel),bumpMapUv:Xe&&p(x.bumpMap.channel),normalMapUv:ut&&p(x.normalMap.channel),displacementMapUv:st&&p(x.displacementMap.channel),emissiveMapUv:pt&&p(x.emissiveMap.channel),metalnessMapUv:at&&p(x.metalnessMap.channel),roughnessMapUv:vt&&p(x.roughnessMap.channel),anisotropyMapUv:Q&&p(x.anisotropyMap.channel),clearcoatMapUv:ue&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(x.sheenRoughnessMap.channel),specularMapUv:me&&p(x.specularMap.channel),specularColorMapUv:Te&&p(x.specularColorMap.channel),specularIntensityMapUv:Ie&&p(x.specularIntensityMap.channel),transmissionMapUv:he&&p(x.transmissionMap.channel),thicknessMapUv:F&&p(x.thicknessMap.channel),alphaMapUv:te&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ut||B),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Be||te),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function g(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(E,x),_(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function w(x){let E=d[x.type],L;if(E){let O=Ii[E];L=ep.clone(O.uniforms)}else L=x.uniforms;return L}function M(x,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new ny(i,E,x,s),l.push(L),u.set(E,L)),L}function T(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function A(){a.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:M,releaseProgram:T,releaseShaderCache:b,programs:l,dispose:A}}function oy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ay(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function c(f,d,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let w=a(f,d,p,y,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(f,d,p,y,g,m){let _=a(f,d,p,y,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||ay),n.length>1&&n.sort(d||yp),s.length>1&&s.sort(d||yp)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function ly(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ce};break;case"SpotLight":t={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hy=0;function fy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dy(i){let e=new cy,t=uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Fe,o=new Fe;function a(l){let u=0,h=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,_=0,w=0,M=0,T=0,b=0,A=0,x=0,E=0,L=0;l.sort(fy);for(let z=0,P=l.length;z<P;z++){let I=l[z],U=I.color,W=I.intensity,H=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*W,h+=U.g*W,f+=U.b*W;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],W);L++}else if(I.isSunLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=j;let se=G.getViewportCount();for(let oe=0;oe<se;oe++)n.sunShadowMatrix[y+oe]=G.getMatrix(oe),n.sunShadowCascade[y+oe]=G._cascadeData[oe];y+=se,p++}n.sun[d]=V,d++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=V,g++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(W),V.distance=H,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;let G=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,G.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=G.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=j,A++}_++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(U).multiplyScalar(W),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=V,w++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=V,m++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(W),V.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[M]=V,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let O=n.hash;(O.sunLength!==d||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==_||O.rectAreaLength!==w||O.hemiLength!==M||O.numSunShadows!==p||O.numDirectionalShadows!==T||O.numPointShadows!==b||O.numSpotShadows!==A||O.numSpotMaps!==x||O.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,O.sunLength=d,O.directionalLength=g,O.pointLength=m,O.spotLength=_,O.rectAreaLength=w,O.hemiLength=M,O.numSunShadows=p,O.numDirectionalShadows=T,O.numPointShadows=b,O.numSpotShadows=A,O.numSpotMaps=x,O.numLightProbes=L,n.version=hy++)}function c(l,u){let h=0,f=0,d=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let M=l[_];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Sp(i){let e=new dy(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){t.push(f)}function a(f){n.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function py(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sp(i),e.set(s,[a])):r>=o.length?(a=new Sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`,xy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],_y=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],bp=new Fe,xa=new N,kh=new N;function vy(i,e,t){let n=new ms,s=new Ge,r=new Ge,o=new rt,a=new zr,c=new Pl,l={},u=t.maxTextureSize,h={[Bn]:rn,[rn]:Bn,[kt]:kt},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:my,fragmentShader:gy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let m=this.type;this.render=function(b,A,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===vd&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let E=i.getRenderTarget(),L=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ri),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=m!==this.type;P&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=b.length;I<U;I++){let W=b[I],H=W.shadow;if(H===void 0){Le("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vr){if(W.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:ys,type:Yn,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new wi(s.x,s.y,qn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=bi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else W.isPointLight?(H.map=new Uc(s.x),H.map.depthTexture=new Cl(s.x,Xn)):(H.map=new fn(s.x,s.y),H.map.depthTexture=new wi(s.x,s.y,Xn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=bi,this.type===sa?(H.map.depthTexture.compareFunction=V?Pc:Ic,H.map.depthTexture.minFilter=Mt,H.map.depthTexture.magFilter=Mt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let G=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,x);for(let Z=0;Z<G;Z++){let se=H.getCamera(Z);if(W.isPointLight){let oe=H.camera,ke=H.matrix,Ne=W.distance||oe.far;Ne!==oe.far&&(oe.far=Ne,oe.updateProjectionMatrix()),xa.setFromMatrixPosition(W.matrixWorld),oe.position.copy(xa),kh.copy(oe.position),kh.add(xy[Z]),oe.up.copy(_y[Z]),oe.lookAt(kh),oe.updateMatrixWorld(),ke.makeTranslation(-xa.x,-xa.y,-xa.z),bp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bp,oe.coordinateSystem,oe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(H.map),i.clear());let oe=H.getViewport(Z);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),z.viewport(o)}n=H.getFrustum(Z),M(A,x,se,W,this.type)}H.isPointLightShadow!==!0&&this.type===Vr&&_(H,x),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,L,O)};function _(b,A){let x=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(s.x,s.y,{format:ys,type:Yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,x,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,x,d,y,null)}function w(b,A,x,E){let L=null,O=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)L=O;else if(L=x.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=L.uuid,P=A.uuid,I=l[z];I===void 0&&(I={},l[z]=I);let U=I[P];U===void 0&&(U=L.clone(),I[P]=U,A.addEventListener("dispose",T)),L=U}if(L.visible=A.visible,L.wireframe=A.wireframe,E===Vr?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:h[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=x}return L}function M(b,A,x,E,L){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let P=e.update(b),I=b.material;if(Array.isArray(I)){let U=P.groups;for(let W=0,H=U.length;W<H;W++){let j=U[W],V=I[j.materialIndex];if(V&&V.visible){let G=w(b,V,E,L);b.onBeforeShadow(i,b,A,x,P,G,j),i.renderBufferDirect(x,null,P,G,b,j),b.onAfterShadow(i,b,A,x,P,G,j)}}}else if(I.visible){let U=w(b,I,E,L);b.onBeforeShadow(i,b,A,x,P,U,null),i.renderBufferDirect(x,null,P,U,b,null),b.onAfterShadow(i,b,A,x,P,U,null)}}let z=b.children;for(let P=0,I=z.length;P<I;P++)M(z[P],A,x,E,L)}function T(b){b.target.removeEventListener("dispose",T);for(let x in l){let E=l[x],L=b.target.uuid;L in E&&(E[L].dispose(),delete E[L])}}}function yy(i,e){function t(){let F=!1,de=new rt,te=null,fe=new rt(0,0,0,0);return{setMask:function(_e){te!==_e&&!F&&(i.colorMask(_e,_e,_e,_e),te=_e)},setLocked:function(_e){F=_e},setClear:function(_e,ie,Ue,we,xt){xt===!0&&(_e*=we,ie*=we,Ue*=we),de.set(_e,ie,Ue,we),fe.equals(de)===!1&&(i.clearColor(_e,ie,Ue,we),fe.copy(de))},reset:function(){F=!1,te=null,fe.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,te=null,fe=null,_e=null;return{setReversed:function(ie){if(de!==ie){let Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),de=ie;let we=_e;_e=null,this.setClear(we)}},getReversed:function(){return de},setTest:function(ie){ie?J(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ie){te!==ie&&!F&&(i.depthMask(ie),te=ie)},setFunc:function(ie){if(de&&(ie=jd[ie]),fe!==ie){switch(ie){case _l:i.depthFunc(i.NEVER);break;case ds:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ie}},setLocked:function(ie){F=ie},setClear:function(ie){_e!==ie&&(_e=ie,de&&(ie=1-ie),i.clearDepth(ie))},reset:function(){F=!1,te=null,fe=null,_e=null,de=!1}}}function s(){let F=!1,de=null,te=null,fe=null,_e=null,ie=null,Ue=null,we=null,xt=null;return{setTest:function(Qe){F||(Qe?J(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Qe){de!==Qe&&!F&&(i.stencilMask(Qe),de=Qe)},setFunc:function(Qe,sn,Pn){(te!==Qe||fe!==sn||_e!==Pn)&&(i.stencilFunc(Qe,sn,Pn),te=Qe,fe=sn,_e=Pn)},setOp:function(Qe,sn,Pn){(ie!==Qe||Ue!==sn||we!==Pn)&&(i.stencilOp(Qe,sn,Pn),ie=Qe,Ue=sn,we=Pn)},setLocked:function(Qe){F=Qe},setClear:function(Qe){xt!==Qe&&(i.clearStencil(Qe),xt=Qe)},reset:function(){F=!1,de=null,te=null,fe=null,_e=null,ie=null,Ue=null,we=null,xt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,w=null,M=null,T=null,b=null,A=null,x=new Ce(0,0,0),E=0,L=!1,O=null,z=null,P=null,I=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let G=null,Z={},se=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ke=new rt().fromArray(se),Ne=new rt().fromArray(oe);function le(F,de,te,fe){let _e=new Uint8Array(4),ie=i.createTexture();i.bindTexture(F,ie),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<te;Ue++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(de+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ie}let X={};X[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(wr),Xe(!1),ut(ih),J(i.CULL_FACE),ze(Ri);function J(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function re(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ge(F,de){return f[F]!==de?(i.bindFramebuffer(F,de),f[F]=de,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ce(F,de){let te=p,fe=!1;if(F){te=d.get(de),te===void 0&&(te=[],d.set(de,te));let _e=F.textures;if(te.length!==_e.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ue=_e.length;ie<Ue;ie++)te[ie]=i.COLOR_ATTACHMENT0+ie;te.length=_e.length,fe=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,fe=!0);fe&&i.drawBuffers(te)}function Be(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let dt={[ks]:i.FUNC_ADD,[yd]:i.FUNC_SUBTRACT,[Md]:i.FUNC_REVERSE_SUBTRACT};dt[Sd]=i.MIN,dt[bd]=i.MAX;let De={[Td]:i.ZERO,[oa]:i.ONE,[wd]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[Rd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(F,de,te,fe,_e,ie,Ue,we,xt,Qe){if(F===Ri){g===!0&&(re(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),F!==Vl){if(F!==m||Qe!==L){if((_!==ks||T!==ks)&&(i.blendEquation(i.FUNC_ADD),_=ks,T=ks),Qe)switch(F){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",F);break}else switch(F){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",F);break}w=null,M=null,b=null,A=null,x.set(0,0,0),E=0,m=F,L=Qe}return}_e=_e||de,ie=ie||te,Ue=Ue||fe,(de!==_||_e!==T)&&(i.blendEquationSeparate(dt[de],dt[_e]),_=de,T=_e),(te!==w||fe!==M||ie!==b||Ue!==A)&&(i.blendFuncSeparate(De[te],De[fe],De[ie],De[Ue]),w=te,M=fe,b=ie,A=Ue),(we.equals(x)===!1||xt!==E)&&(i.blendColor(we.r,we.g,we.b,xt),x.copy(we),E=xt),m=F,L=!1}function He(F,de){F.side===kt?re(i.CULL_FACE):J(i.CULL_FACE);let te=F.side===rn;de&&(te=!te),Xe(te),F.blending===xs&&F.transparent===!1?ze(Ri):ze(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let fe=F.stencilWrite;a.setTest(fe),fe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function ut(F){F!==xd?(J(i.CULL_FACE),F!==z&&(F===ih?i.cullFace(i.BACK):F===_d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),z=F}function st(F){F!==P&&(H&&i.lineWidth(F),P=F)}function pt(F,de,te){F?(J(i.POLYGON_OFFSET_FILL),(I!==de||U!==te)&&(I=de,U=te,o.getReversed()&&(de=-de),i.polygonOffset(de,te))):re(i.POLYGON_OFFSET_FILL)}function at(F){F?J(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function vt(F){F===void 0&&(F=i.TEXTURE0+W-1),G!==F&&(i.activeTexture(F),G=F)}function B(F,de,te){te===void 0&&(G===null?te=i.TEXTURE0+W-1:te=G);let fe=Z[te];fe===void 0&&(fe={type:void 0,texture:void 0},Z[te]=fe),(fe.type!==F||fe.texture!==de)&&(G!==te&&(i.activeTexture(te),G=te),i.bindTexture(F,de||X[F]),fe.type=F,fe.texture=de)}function It(){let F=Z[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function v(){try{i.texSubImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function D(){try{i.texSubImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function ue(){try{i.texStorage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function pe(){try{i.texStorage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function ee(){try{i.texImage2D(...arguments)}catch(F){Ve("WebGLState:",F)}}function ne(){try{i.texImage3D(...arguments)}catch(F){Ve("WebGLState:",F)}}function ae(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function Re(F,de){h[F]!==de&&(i.pixelStorei(F,de),h[F]=de)}function xe(F){ke.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ke.copy(F))}function me(F){Ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ne.copy(F))}function Te(F,de){let te=l.get(de);te===void 0&&(te=new WeakMap,l.set(de,te));let fe=te.get(F);fe===void 0&&(fe=i.getUniformBlockIndex(de,F.name),te.set(F,fe))}function Ie(F,de){let fe=l.get(de).get(F);c.get(de)!==fe&&(i.uniformBlockBinding(de,fe,F.__bindingPointIndex),c.set(de,fe))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,Z={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,w=null,M=null,T=null,b=null,A=null,x=new Ce(0,0,0),E=0,L=!1,O=null,z=null,P=null,I=null,U=null,ke.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:re,bindFramebuffer:ge,drawBuffers:ce,useProgram:Be,setBlending:ze,setMaterial:He,setFlipSided:Xe,setCullFace:ut,setLineWidth:st,setPolygonOffset:pt,setScissorTest:at,activeTexture:vt,bindTexture:B,unbindTexture:It,compressedTexImage2D:Ze,compressedTexImage3D:R,texImage2D:ee,texImage3D:ne,pixelStorei:Re,getParameter:ae,updateUBOMapping:Te,uniformBlockBinding:Ie,texStorage2D:ue,texStorage3D:pe,texSubImage2D:v,texSubImage3D:D,compressedTexSubImage2D:q,compressedTexSubImage3D:Q,scissor:xe,viewport:me,reset:he}}function My(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h=new Set,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function y(R,v){return p?new OffscreenCanvas(R,v):Rr("canvas")}function g(R,v,D){let q=1,Q=Ze(R);if((Q.width>D||Q.height>D)&&(q=D/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ue=Math.floor(q*Q.width),pe=Math.floor(q*Q.height);f===void 0&&(f=y(ue,pe));let ee=v?y(ue,pe):f;return ee.width=ue,ee.height=pe,ee.getContext("2d").drawImage(R,0,0,ue,pe),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+pe+")."),ee}else return"data"in R&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,v,D,q,Q,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;q&&(pe=e.get("EXT_texture_norm16"),pe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(D===i.FLOAT&&(ee=i.R32F),D===i.HALF_FLOAT&&(ee=i.R16F),D===i.UNSIGNED_BYTE&&(ee=i.R8),D===i.UNSIGNED_SHORT&&pe&&(ee=pe.R16_EXT),D===i.SHORT&&pe&&(ee=pe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.R8UI),D===i.UNSIGNED_SHORT&&(ee=i.R16UI),D===i.UNSIGNED_INT&&(ee=i.R32UI),D===i.BYTE&&(ee=i.R8I),D===i.SHORT&&(ee=i.R16I),D===i.INT&&(ee=i.R32I)),v===i.RG&&(D===i.FLOAT&&(ee=i.RG32F),D===i.HALF_FLOAT&&(ee=i.RG16F),D===i.UNSIGNED_BYTE&&(ee=i.RG8),D===i.UNSIGNED_SHORT&&pe&&(ee=pe.RG16_EXT),D===i.SHORT&&pe&&(ee=pe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RG8UI),D===i.UNSIGNED_SHORT&&(ee=i.RG16UI),D===i.UNSIGNED_INT&&(ee=i.RG32UI),D===i.BYTE&&(ee=i.RG8I),D===i.SHORT&&(ee=i.RG16I),D===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),D===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),D===i.UNSIGNED_INT&&(ee=i.RGB32UI),D===i.BYTE&&(ee=i.RGB8I),D===i.SHORT&&(ee=i.RGB16I),D===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),D===i.UNSIGNED_INT&&(ee=i.RGBA32UI),D===i.BYTE&&(ee=i.RGBA8I),D===i.SHORT&&(ee=i.RGBA16I),D===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_SHORT&&pe&&(ee=pe.RGB16_EXT),D===i.SHORT&&pe&&(ee=pe.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){let ne=ue?Uo:Ke.getTransfer(Q);D===i.FLOAT&&(ee=i.RGBA32F),D===i.HALF_FLOAT&&(ee=i.RGBA16F),D===i.UNSIGNED_BYTE&&(ee=ne===gt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&pe&&(ee=pe.RGBA16_EXT),D===i.SHORT&&pe&&(ee=pe.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function T(R,v){let D;return R?v===null||v===Xn||v===qr?D=i.DEPTH24_STENCIL8:v===qn?D=i.DEPTH32F_STENCIL8:v===Xr&&(D=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===qr?D=i.DEPTH_COMPONENT24:v===qn?D=i.DEPTH_COMPONENT32F:v===Xr&&(D=i.DEPTH_COMPONENT16),D}function b(R,v){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Lt&&R.minFilter!==Mt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function A(R){let v=R.target;v.removeEventListener("dispose",A),E(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&h.delete(v)}function x(R){let v=R.target;v.removeEventListener("dispose",x),O(v)}function E(R){let v=n.get(R);if(v.__webglInit===void 0)return;let D=R.source,q=d.get(D);if(q){let Q=q[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&L(R),Object.keys(q).length===0&&d.delete(D)}n.remove(R)}function L(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let D=R.source,q=d.get(D);delete q[v.__cacheKey],o.memory.textures--}function O(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let Q=0;Q<v.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=R.textures;for(let q=0,Q=D.length;q<Q;q++){let ue=n.get(D[q]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(D[q])}n.remove(R)}let z=0;function P(){z=0}function I(){return z}function U(R){z=R}function W(){let R=z;return R>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function H(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function j(R,v){let D=n.get(R);if(R.isVideoTexture&&B(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&D.__version!==R.version){let q=R.image;if(q===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{re(D,R,v);return}}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function V(R,v){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){re(D,R,v);return}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function G(R,v){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){re(D,R,v);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function Z(R,v){let D=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&D.__version!==R.version){ge(D,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let se={[ni]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},oe={[Lt]:i.NEAREST,[Xl]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},ke={[Gd]:i.NEVER,[Kd]:i.ALWAYS,[Wd]:i.LESS,[Ic]:i.LEQUAL,[Xd]:i.EQUAL,[Pc]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Ne(R,v){if(v.type===qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Mt||v.magFilter===Wr||v.magFilter===Vs||v.magFilter===Wn||v.minFilter===Mt||v.minFilter===Wr||v.minFilter===Vs||v.minFilter===Wn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,se[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,se[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,se[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,oe[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,oe[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Lt||v.minFilter!==Vs&&v.minFilter!==Wn||v.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function le(R,v){let D=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",A));let q=v.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let ue=H(v);if(ue!==R.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Q[ue].usedTimes++;let pe=Q[R.__cacheKey];pe!==void 0&&(Q[R.__cacheKey].usedTimes--,pe.usedTimes===0&&L(v)),R.__cacheKey=ue,R.__webglTexture=Q[ue].texture}return D}function X(R,v,D){return Math.floor(Math.floor(R/D)/v)}function J(R,v,D,q){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,q,v.data);else{ue.sort((Re,xe)=>Re.start-xe.start);let pe=0;for(let Re=1;Re<ue.length;Re++){let xe=ue[pe],me=ue[Re],Te=xe.start+xe.count,Ie=X(me.start,v.width,4),he=X(xe.start,v.width,4);me.start<=Te+1&&Ie===he&&X(me.start+me.count-1,v.width,4)===Ie?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++pe,ue[pe]=me)}ue.length=pe+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Re=0,xe=ue.length;Re<xe;Re++){let me=ue[Re],Te=Math.floor(me.start/4),Ie=Math.ceil(me.count/4),he=Te%v.width,F=Math.floor(Te/v.width),de=Ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,he,F,de,te,D,q,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function re(R,v,D){let q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=i.TEXTURE_3D);let Q=le(R,v),ue=v.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+D);let pe=n.get(ue);if(ue.version!==pe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let te=Ke.getPrimaries(Ke.workingColorSpace),fe=v.colorSpace===En?null:Ke.getPrimaries(v.colorSpace),_e=v.colorSpace===En||te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=g(v.image,!1,s.maxTextureSize);ne=It(v,ne);let ae=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),xe=M(v.internalFormat,ae,Re,v.normalized,v.colorSpace,v.isVideoTexture);Ne(q,v);let me,Te=v.mipmaps,Ie=v.isVideoTexture!==!0,he=pe.__version===void 0||Q===!0,F=ue.dataReady,de=b(v,ne);if(v.isDepthTexture)xe=T(v.format===vs,v.type),he&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,xe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,xe,ne.width,ne.height,0,ae,Re,null));else if(v.isDataTexture)if(Te.length>0){Ie&&he&&t.texStorage2D(i.TEXTURE_2D,de,xe,Te[0].width,Te[0].height);for(let te=0,fe=Te.length;te<fe;te++)me=Te[te],Ie?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,ae,Re,me.data):t.texImage2D(i.TEXTURE_2D,te,xe,me.width,me.height,0,ae,Re,me.data);v.generateMipmaps=!1}else Ie?(he&&t.texStorage2D(i.TEXTURE_2D,de,xe,ne.width,ne.height),F&&J(v,ne,ae,Re)):t.texImage2D(i.TEXTURE_2D,0,xe,ne.width,ne.height,0,ae,Re,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,xe,Te[0].width,Te[0].height,ne.depth);for(let te=0,fe=Te.length;te<fe;te++)if(me=Te[te],v.format!==wn)if(ae!==null)if(Ie){if(F)if(v.layerUpdates.size>0){let _e=Ch(me.width,me.height,v.format,v.type);for(let ie of v.layerUpdates){let Ue=me.data.subarray(ie*_e/me.data.BYTES_PER_ELEMENT,(ie+1)*_e/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ie,me.width,me.height,1,ae,Ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ne.depth,ae,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,xe,me.width,me.height,ne.depth,0,me.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ne.depth,ae,Re,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,xe,me.width,me.height,ne.depth,0,ae,Re,me.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ie&&he&&t.texStorage2D(i.TEXTURE_2D,de,xe,Te[0].width,Te[0].height);for(let te=0,fe=Te.length;te<fe;te++)me=Te[te],v.format!==wn?ae!==null?Ie?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,ae,me.data):t.compressedTexImage2D(i.TEXTURE_2D,te,xe,me.width,me.height,0,me.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,ae,Re,me.data):t.texImage2D(i.TEXTURE_2D,te,xe,me.width,me.height,0,ae,Re,me.data)}else if(v.isDataArrayTexture)if(Ie){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,xe,ne.width,ne.height,ne.depth),F)if(v.layerUpdates.size>0){let te=Ch(ne.width,ne.height,v.format,v.type);for(let fe of v.layerUpdates){let _e=ne.data.subarray(fe*te/ne.data.BYTES_PER_ELEMENT,(fe+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ne.width,ne.height,1,ae,Re,_e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ae,Re,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ne.width,ne.height,ne.depth,0,ae,Re,ne.data);else if(v.isData3DTexture)Ie?(he&&t.texStorage3D(i.TEXTURE_3D,de,xe,ne.width,ne.height,ne.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ae,Re,ne.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ne.width,ne.height,ne.depth,0,ae,Re,ne.data);else if(v.isFramebufferTexture){if(he)if(Ie)t.texStorage2D(i.TEXTURE_2D,de,xe,ne.width,ne.height);else{let te=ne.width,fe=ne.height;for(let _e=0;_e<de;_e++)t.texImage2D(i.TEXTURE_2D,_e,xe,te,fe,0,ae,Re,null),te>>=1,fe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ne.parentNode!==te){te.appendChild(ne),h.add(v),te.onpaint=fe=>{let _e=fe.changedElements;for(let ie of h)_e.includes(ie.image)&&(ie.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let _e=i.RGBA,ie=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_e,ie,Ue,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ie&&he){let te=Ze(Te[0]);t.texStorage2D(i.TEXTURE_2D,de,xe,te.width,te.height)}for(let te=0,fe=Te.length;te<fe;te++)me=Te[te],Ie?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae,Re,me):t.texImage2D(i.TEXTURE_2D,te,xe,ae,Re,me);v.generateMipmaps=!1}else if(Ie){if(he){let te=Ze(ne);t.texStorage2D(i.TEXTURE_2D,de,xe,te.width,te.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Re,ne)}else t.texImage2D(i.TEXTURE_2D,0,xe,ae,Re,ne);m(v)&&_(q),pe.__version=ue.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ge(R,v,D){if(v.image.length!==6)return;let q=le(R,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+D);let ue=n.get(Q);if(Q.version!==ue.__version||q===!0){t.activeTexture(i.TEXTURE0+D);let pe=Ke.getPrimaries(Ke.workingColorSpace),ee=v.colorSpace===En?null:Ke.getPrimaries(v.colorSpace),ne=v.colorSpace===En||pe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ae=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,xe=[];for(let ie=0;ie<6;ie++)!ae&&!Re?xe[ie]=g(v.image[ie],!0,s.maxCubemapSize):xe[ie]=Re?v.image[ie].image:v.image[ie],xe[ie]=It(v,xe[ie]);let me=xe[0],Te=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),he=M(v.internalFormat,Te,Ie,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,de=ue.__version===void 0||q===!0,te=Q.dataReady,fe=b(v,me);Ne(i.TEXTURE_CUBE_MAP,v);let _e;if(ae){F&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,he,me.width,me.height);for(let ie=0;ie<6;ie++){_e=xe[ie].mipmaps;for(let Ue=0;Ue<_e.length;Ue++){let we=_e[Ue];v.format!==wn?Te!==null?F?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,he,we.width,we.height,0,we.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,we.width,we.height,Te,Ie,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,he,we.width,we.height,0,Te,Ie,we.data)}}}else{if(_e=v.mipmaps,F&&de){_e.length>0&&fe++;let ie=Ze(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,he,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Re){F?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe[ie].width,xe[ie].height,Te,Ie,xe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,he,xe[ie].width,xe[ie].height,0,Te,Ie,xe[ie].data);for(let Ue=0;Ue<_e.length;Ue++){let xt=_e[Ue].image[ie].image;F?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,xt.width,xt.height,Te,Ie,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,he,xt.width,xt.height,0,Te,Ie,xt.data)}}else{F?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te,Ie,xe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,he,Te,Ie,xe[ie]);for(let Ue=0;Ue<_e.length;Ue++){let we=_e[Ue];F?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Te,Ie,we.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,he,Te,Ie,we.image[ie])}}}m(v)&&_(i.TEXTURE_CUBE_MAP),ue.__version=Q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ce(R,v,D,q,Q,ue){let pe=r.convert(D.format,D.colorSpace),ee=r.convert(D.type),ne=M(D.internalFormat,pe,ee,D.normalized,D.colorSpace),ae=n.get(v),Re=n.get(D);if(Re.__renderTarget=v,!ae.__hasExternalTextures){let xe=Math.max(1,v.width>>ue),me=Math.max(1,v.height>>ue);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,ne,xe,me,v.depth,0,pe,ee,null):t.texImage2D(Q,ue,ne,xe,me,0,pe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,Re.__webglTexture,0,at(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,Re.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(R,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let q=v.depthTexture,Q=q&&q.isDepthTexture?q.type:null,ue=T(v.stencilBuffer,Q),pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(v),ue,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let q=v.textures;for(let Q=0;Q<q.length;Q++){let ue=q[Q],pe=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),ne=M(ue.internalFormat,pe,ee,ue.normalized,ue.colorSpace);vt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(v),ne,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(v),ne,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ne,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(R,v,D){let q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v.depthTexture);let ae=r.convert(v.depthTexture.format),Re=r.convert(v.depthTexture.type),xe;v.depthTexture.format===bi?xe=i.DEPTH_COMPONENT24:v.depthTexture.format===vs&&(xe=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,xe,v.width,v.height,0,ae,Re,null)}}else j(v.depthTexture,0);let ue=Q.__webglTexture,pe=at(v),ee=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ne=v.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===bi)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,ue,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,ue,0);else if(v.depthTexture.format===vs)vt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,ue,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(R){let v=n.get(R),D=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=q}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let q=0;q<6;q++)dt(v.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?dt(v.__webglFramebuffer[0],R,0):dt(v.__webglFramebuffer,R,0)}else if(D){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=i.createRenderbuffer(),Be(v.__webglDepthbuffer[q],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Be(v.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,v,D){let q=n.get(R);v!==void 0&&ce(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&De(R)}function He(R){let v=R.texture,D=n.get(R),q=n.get(v);R.addEventListener("dispose",x);let Q=R.textures,ue=R.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=v.version,o.memory.textures++),ue){D.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[ee]=[];for(let ne=0;ne<v.mipmaps.length;ne++)D.__webglFramebuffer[ee][ne]=i.createFramebuffer()}else D.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)D.__webglFramebuffer[ee]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ee=0,ne=Q.length;ee<ne;ee++){let ae=n.get(Q[ee]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let ne=Q[ee];D.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[ee]);let ae=r.convert(ne.format,ne.colorSpace),Re=r.convert(ne.type),xe=M(ne.internalFormat,ae,Re,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),me=at(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,xe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,D.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(D.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)ce(D.__webglFramebuffer[ee][ne],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else ce(D.__webglFramebuffer[ee],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(v)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ee=0,ne=Q.length;ee<ne;ee++){let ae=Q[ee],Re=n.get(ae),xe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Re.__webglTexture),Ne(xe,ae),ce(D.__webglFramebuffer,R,ae,i.COLOR_ATTACHMENT0+ee,xe,0),m(ae)&&_(xe)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,q.__webglTexture),Ne(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)ce(D.__webglFramebuffer[ne],R,v,i.COLOR_ATTACHMENT0,ee,ne);else ce(D.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,ee,0);m(v)&&_(ee),t.unbindTexture()}R.depthBuffer&&De(R)}function Xe(R){let v=R.textures;for(let D=0,q=v.length;D<q;D++){let Q=v[D];if(m(Q)){let ue=w(R),pe=n.get(Q).__webglTexture;t.bindTexture(ue,pe),_(ue),t.unbindTexture()}}}let ut=[],st=[];function pt(R){if(R.samples>0){if(vt(R)===!1){let v=R.textures,D=R.width,q=R.height,Q=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),ee=v.length>1;if(ee)for(let ae=0;ae<v.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ne=R.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ae=0;ae<v.length;ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Re=n.get(v[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,D,q,0,0,D,q,Q,i.NEAREST),c===!0&&(ut.length=0,st.length=0,ut.push(i.COLOR_ATTACHMENT0+ae),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(ut.push(ue),st.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ae=0;ae<v.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ae]);let Re=n.get(v[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function at(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function B(R){let v=o.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function It(R,v){let D=R.colorSpace,q=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||D!==Tn&&D!==En&&(Ke.getTransfer(D)===gt?(q!==wn||Q!==zn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",D)),v}function Ze(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=P,this.getTextureUnits=I,this.setTextureUnits=U,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=Z,this.rebindTextures=ze,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=vt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Sy(i,e){function t(n,s=En){let r,o=Ke.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===wn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===la||n===ca||n===ua||n===ha)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===fa||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===da||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:by,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,y=typeof XRWebGLBinding!="undefined",g=new Kh,m={},_=t.getContextAttributes(),w=null,M=null,T=[],b=[],A=new Ge,x=null,E=null,L=new Yt;L.viewport=new rt;let O=new Yt;O.viewport=new rt;let z=[L,O],P=new kl,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=T[X];return J===void 0&&(J=new Pr,T[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=T[X];return J===void 0&&(J=new Pr,T[X]=J),J.getGripSpace()},this.getHand=function(X){let J=T[X];return J===void 0&&(J=new Pr,T[X]=J),J.getHandSpace()};function W(X){let J=b.indexOf(X.inputSource);if(J===-1)return;let re=T[J];re!==void 0&&(re.update(X.inputSource,X.frame,l||o),re.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let X=0;X<T.length;X++){let J=b[X];J!==null&&(b[X]=null,T[X].disconnect(J))}I=null,U=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(w),d=null,f=null,h=null,s=null,M=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ge=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?vs:bi,ge=_.stencil?qr:Xn);let Be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new fn(f.textureWidth,f.textureHeight,{format:wn,type:zn,depthTexture:new wi(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(X){for(let J=0;J<X.removed.length;J++){let re=X.removed[J],ge=b.indexOf(re);ge>=0&&(b[ge]=null,T[ge].disconnect(re))}for(let J=0;J<X.added.length;J++){let re=X.added[J],ge=b.indexOf(re);if(ge===-1){for(let Be=0;Be<T.length;Be++)if(Be>=b.length){b.push(re),ge=Be;break}else if(b[Be]===null){b[Be]=re,ge=Be;break}if(ge===-1)break}let ce=T[ge];ce&&ce.connect(re)}}let V=new N,G=new N;function Z(X,J,re){V.setFromMatrixPosition(J.matrixWorld),G.setFromMatrixPosition(re.matrixWorld);let ge=V.distanceTo(G),ce=J.projectionMatrix.elements,Be=re.projectionMatrix.elements,dt=ce[14]/(ce[10]-1),De=ce[14]/(ce[10]+1),ze=(ce[9]+1)/ce[5],He=(ce[9]-1)/ce[5],Xe=(ce[8]-1)/ce[0],ut=(Be[8]+1)/Be[0],st=dt*Xe,pt=dt*ut,at=ge/(-Xe+ut),vt=at*-Xe;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(vt),X.translateZ(at),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ce[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let B=dt+at,It=De+at,Ze=st-vt,R=pt+(ge-vt),v=ze*De/It*B,D=He*De/It*B;X.projectionMatrix.makePerspective(Ze,R,v,D,B,It),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,re=X.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(re=g.depthFar)),P.near=O.near=L.near=J,P.far=O.far=L.far=re,(I!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,U=P.far),P.layers.mask=X.layers.mask|6,L.layers.mask=P.layers.mask&-5,O.layers.mask=P.layers.mask&-3;let ge=X.parent,ce=P.cameras;se(P,ge);for(let Be=0;Be<ce.length;Be++)se(ce[Be],ge);ce.length===2?Z(P,L,O):P.projectionMatrix.copy(L.projectionMatrix),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),oe(X,P,ge)};function oe(X,J,re){re===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(re.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ds*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(X){return m[X]};let ke=null;function Ne(X,J){if(u=J.getViewerPose(l||o),p=J,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ge=!1;re.length!==P.cameras.length&&(P.cameras.length=0,ge=!0);for(let De=0;De<re.length;De++){let ze=re[De],He=null;if(d!==null)He=d.getViewport(ze);else{let ut=h.getViewSubImage(f,ze);He=ut.viewport,De===0&&(e.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(M))}let Xe=z[De];Xe===void 0&&(Xe=new Yt,Xe.layers.enable(De),Xe.viewport=new rt,z[De]=Xe),Xe.matrix.fromArray(ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(He.x,He.y,He.width,He.height),De===0&&(P.matrix.copy(Xe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ge===!0&&P.cameras.push(Xe)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let De=h.getDepthInformation(re[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<re.length;De++){let ze=re[De].camera;if(ze){let He=m[ze];He||(He=new Ko,m[ze]=He);let Xe=h.getCameraImage(ze);He.sourceTexture=Xe}}}}for(let re=0;re<T.length;re++){let ge=b[re],ce=T[re];ge!==null&&ce!==void 0&&ce.update(ge,J,l||o)}ke&&ke(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let le=new Tp;le.setAnimationLoop(Ne),this.setAnimationLoop=function(X){ke=X},this.dispose=function(){}}},wy=new Fe,Ip=new We;Ip.set(-1,0,0,0,1,0,0,0,1);function Ey(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),w=_.envMap,M=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ip),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ay(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let b=T.program;n.uniformBlockBinding(M,b)}function l(M,T){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",_));let A=T.program;n.updateUBOMapping(M,A);let x=e.render.frame;r[M.id]!==x&&(f(M),r[M.id]=x)}function u(M){let T=h();M.__bindingPointIndex=T;let b=i.createBuffer(),A=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Ve("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let T=s[M.id],b=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let x=0,E=b.length;x<E;x++){let L=b[x];if(Array.isArray(L))for(let O=0,z=L.length;O<z;O++)d(L[O],x,O,A);else d(L,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,T,b,A){if(y(M,T,b,A)===!0){let x=M.__offset,E=M.value;if(Array.isArray(E)){let L=0;for(let O=0;O<E.length;O++){let z=E[O],P=m(z);p(z,M.__data,L),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(L+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(E,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function p(M,T,b){typeof M=="number"||typeof M=="boolean"?T[0]=M:M.isMatrix3?(T[0]=M.elements[0],T[1]=M.elements[1],T[2]=M.elements[2],T[3]=0,T[4]=M.elements[3],T[5]=M.elements[4],T[6]=M.elements[5],T[7]=0,T[8]=M.elements[6],T[9]=M.elements[7],T[10]=M.elements[8],T[11]=0):ArrayBuffer.isView(M)?T.set(new M.constructor(M.buffer,M.byteOffset,T.length)):M.toArray(T,b)}function y(M,T,b,A){let x=M.value,E=T+"_"+b;if(A[E]===void 0)return typeof x=="number"||typeof x=="boolean"?A[E]=x:ArrayBuffer.isView(x)?A[E]=x.slice():A[E]=x.clone(),!0;{let L=A[E];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return A[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function g(M){let T=M.uniforms,b=0,A=16;for(let E=0,L=T.length;E<L;E++){let O=Array.isArray(T[E])?T[E]:[T[E]];for(let z=0,P=O.length;z<P;z++){let I=O[z],U=Array.isArray(I.value)?I.value:[I.value];for(let W=0,H=U.length;W<H;W++){let j=U[W],V=m(j),G=b%A,Z=G%V.boundary,se=G+Z;b+=Z,se!==0&&A-se<V.storage&&(b+=A-se),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=V.storage}}}let x=b%A;return x>0&&(b+=A-x),M.__size=b,M.__cache={},this}function m(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",M),T}function _(M){let T=M.target;T.removeEventListener("dispose",_);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function w(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:w}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Cy(){return Ci===null&&(Ci=new ps(Ry,16,16,ys,Yn),Ci.name="DFG_LUT",Ci.minFilter=Mt,Ci.magFilter=Mt,Ci.wrapS=Nn,Ci.wrapT=Nn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Fc=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([jl,$l,Jl]),m=new Set([zn,Xn,Xr,qr,Yl,Kl]),_=new Uint32Array(4),w=new Int32Array(4),M=new N,T=null,b=null,A=[],x=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,z=null,P=null,I=null,U=null;this._outputColorSpace=ft;let W=0,H=0,j=null,V=-1,G=null,Z=new rt,se=new rt,oe=null,ke=new Ce(0),Ne=0,le=t.width,X=t.height,J=1,re=null,ge=null,ce=new rt(0,0,le,X),Be=new rt(0,0,le,X),dt=!1,De=new ms,ze=!1,He=!1,Xe=new Fe,ut=new N,st=new rt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function vt(){return j===null?J:1}let B=n;function It(S,k){return t.getContext(S,k)}let Ze,R,v,D,q,Q,ue,pe,ee,ne,ae,Re,xe,me,Te,Ie,he,F,de,te,fe,_e,ie;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",sn,!1),B===null){let k="webgl2";if(B=It(k,S),B===null)throw It(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(S){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",sn,!1),Ve("WebGLRenderer: "+S.message),S}function Ue(){Ze=new F2(B),Ze.init(),fe=new Sy(B,Ze),R=new E2(B,Ze,e,fe),v=new yy(B,Ze),R.reversedDepthBuffer&&f&&v.buffers.depth.setReversed(!0),P=B.createFramebuffer(),I=B.createFramebuffer(),U=B.createFramebuffer(),D=new z2(B),q=new oy,Q=new My(B,Ze,v,q,R,fe,D),ue=new U2(L),pe=new kg(B),_e=new T2(B,pe),ee=new O2(B,pe,D,_e),ne=new H2(B,ee,pe,_e,D),F=new k2(B,R,Q),Te=new A2(q),ae=new ry(L,ue,Ze,R,_e,Te),Re=new Ey(L,q),xe=new ly,me=new py(Ze),he=new b2(L,ue,v,ne,p,c),Ie=new vy(L,ne,R),ie=new Ay(B,D,R,v),de=new w2(B,Ze,D),te=new B2(B,Ze,D),D.programs=ae.programs,L.capabilities=R,L.extensions=Ze,L.properties=q,L.renderLists=xe,L.shadowMap=Ie,L.state=v,L.info=D}y!==zn&&(E=new G2(y,t.width,t.height,a,s,r));let we=new Zh(L,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(le,X,!1))},this.getSize=function(S){return S.set(le,X)},this.setSize=function(S,k,$=!0){if(we.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}le=S,X=k,t.width=Math.floor(S*J),t.height=Math.floor(k*J),$===!0&&(t.style.width=S+"px",t.style.height=k+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(le*J,X*J).floor()},this.setDrawingBufferSize=function(S,k,$){le=S,X=k,J=$,t.width=Math.floor(S*$),t.height=Math.floor(k*$),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(y===zn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Z)},this.getViewport=function(S){return S.copy(ce)},this.setViewport=function(S,k,$,Y){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,k,$,Y),v.viewport(Z.copy(ce).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,k,$,Y){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,k,$,Y),v.scissor(se.copy(Be).multiplyScalar(J).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(S){v.setScissorTest(dt=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,$=!0){let Y=0;if(S){let K=!1;if(j!==null){let Me=j.texture.format;K=g.has(Me)}if(K){let Me=j.texture.type,be=m.has(Me),ye=he.getClearColor(),Ee=he.getClearAlpha(),Pe=ye.r,qe=ye.g,je=ye.b;be?(_[0]=Pe,_[1]=qe,_[2]=je,_[3]=Ee,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=Pe,w[1]=qe,w[2]=je,w[3]=Ee,B.clearBufferiv(B.COLOR,0,w))}else Y|=B.COLOR_BUFFER_BIT}k&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",sn,!1),he.dispose(),xe.dispose(),me.dispose(),q.dispose(),ue.dispose(),ne.dispose(),_e.dispose(),ie.dispose(),ae.dispose(),we.dispose(),we.removeEventListener("sessionstart",rr),we.removeEventListener("sessionend",or),Bi.stop()};function xt(S){S.preventDefault(),Fo("WebGLRenderer: Context Lost."),O=!0}function Qe(){Fo("WebGLRenderer: Context Restored."),O=!1;let S=D.autoReset,k=Ie.enabled,$=Ie.autoUpdate,Y=Ie.needsUpdate,K=Ie.type;Ue(),D.autoReset=S,Ie.enabled=k,Ie.autoUpdate=$,Ie.needsUpdate=Y,Ie.type=K}function sn(S){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Pn(S){let k=S.target;k.removeEventListener("dispose",Pn),So(k)}function So(S){bo(S),q.remove(S)}function bo(S){let k=q.get(S).programs;k!==void 0&&(k.forEach(function($){ae.releaseProgram($)}),S.isShaderMaterial&&ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,$,Y,K,Me){k===null&&(k=pt);let be=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=C1(S,k,$,Y,K);v.setMaterial(Y,be);let Ee=$.index,Pe=1;if(Y.wireframe===!0){if(Ee=ee.getWireframeAttribute($),Ee===void 0)return;Pe=2}let qe=$.drawRange,je=$.attributes.position,Ae=qe.start*Pe,mt=(qe.start+qe.count)*Pe;Me!==null&&(Ae=Math.max(Ae,Me.start*Pe),mt=Math.min(mt,(Me.start+Me.count)*Pe)),Ee!==null?(Ae=Math.max(Ae,0),mt=Math.min(mt,Ee.count)):je!=null&&(Ae=Math.max(Ae,0),mt=Math.min(mt,je.count));let Xt=mt-Ae;if(Xt<0||Xt===1/0)return;_e.setup(K,Y,ye,$,Ee);let Pt,wt=de;if(Ee!==null&&(Pt=pe.get(Ee),wt=te,wt.setIndex(Pt)),K.isMesh)Y.wireframe===!0?(v.setLineWidth(Y.wireframeLinewidth*vt()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(K.isLine){let cn=Y.linewidth;cn===void 0&&(cn=1),v.setLineWidth(cn*vt()),K.isLineSegments?wt.setMode(B.LINES):K.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else K.isPoints?wt.setMode(B.POINTS):K.isSprite&&wt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let cn=K._multiDrawStarts,Se=K._multiDrawCounts,Mn=K._multiDrawCount,lt=Ee?pe.get(Ee).bytesPerElement:1,ei=q.get(Y).currentProgram.getUniforms();for(let yi=0;yi<Mn;yi++)ei.setValue(B,"_gl_DrawID",yi),wt.render(cn[yi]/lt,Se[yi])}else if(K.isInstancedMesh)wt.renderInstances(Ae,Xt,K.count);else if($.isInstancedBufferGeometry){let cn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,cn);wt.renderInstances(Ae,Xt,Se)}else wt.render(Ae,Xt)};function Ha(S,k,$,Y){z!==null&&S.isNodeMaterial&&z.setObject(Y,S),ze===!0&&Te.setState(S,$,!1),S.transparent===!0&&S.side===kt&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,Ga(S,k,Y),S.side=Bn,S.needsUpdate=!0,Ga(S,k,Y),S.side=kt):Ga(S,k,Y)}this.compile=function(S,k,$=null){$===null&&($=S),z!==null&&z.renderStart(S,k,$),b=me.get($),b.init(k),x.push(b),$.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),S!==$&&S.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),He=this.localClippingEnabled,ze=Te.init(this.clippingPlanes,He),ze===!0&&Te.setGlobalState(this.clippingPlanes,k),z!==null&&Ie.render(b.state.shadowsArray,$,k);let Y=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Me=K.material;if(Me)if(Array.isArray(Me))for(let be=0;be<Me.length;be++){let ye=Me[be];Ha(ye,$,k,K),Y.add(ye)}else Ha(Me,$,k,K),Y.add(Me)}),b=x.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(S,k,$=null){let Y=this.compile(S,k,$);return new Promise(K=>{function Me(){if(Y.forEach(function(be){let Ee=q.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&Y.delete(be)}),Y.size===0){K(S);return}setTimeout(Me,10)}Ze.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let li=null;function Oi(S){li&&li(S)}function rr(){Bi.stop()}function or(){Bi.start()}let Bi=new Tp;Bi.setAnimationLoop(Oi),typeof self!="undefined"&&Bi.setContext(self),this.setAnimationLoop=function(S){li=S,we.setAnimationLoop(S),S===null?Bi.stop():Bi.start()},we.addEventListener("sessionstart",rr),we.addEventListener("sessionend",or),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(S,k);let $=we.enabled===!0&&we.isPresenting===!0,Y=E!==null&&(j===null||$)&&E.begin(L,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(k),k=we.getCamera()),S.isScene===!0&&S.onBeforeRender(L,S,k,j),b=me.get(S,x.length),b.init(k),b.state.textureUnits=Q.getTextureUnits(),x.push(b),Xe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),De.setFromProjectionMatrix(Xe,pi,k.reversedDepth),He=this.localClippingEnabled,ze=Te.init(this.clippingPlanes,He),T=xe.get(S,A.length),T.init(),A.push(T),we.enabled===!0&&we.isPresenting===!0){let be=L.xr.getDepthSensingMesh();be!==null&&ht(be,k,-1/0,L.sortObjects)}ht(S,k,0,L.sortObjects),T.finish(),z!==null&&z.updateLights(b.state.lightsArray),L.sortObjects===!0&&T.sort(re,ge),at=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,at&&he.addToRenderList(T,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ze===!0&&Te.beginShadows();let K=b.state.shadowsArray;if(Ie.render(K,S,k),ze===!0&&Te.endShadows(),(Y&&E.hasRenderPass())===!1){let be=T.opaque,ye=T.transmissive;if(b.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(ye.length>0)for(let Pe=0,qe=Ee.length;Pe<qe;Pe++){let je=Ee[Pe];Rf(be,ye,S,je)}at&&he.render(S);for(let Pe=0,qe=Ee.length;Pe<qe;Pe++){let je=Ee[Pe];ar(T,S,je,je.viewport)}}else ye.length>0&&Rf(be,ye,S,k),at&&he.render(S),ar(T,S,k)}j!==null&&H===0&&(Q.updateMultisampleRenderTarget(j),Q.updateRenderTargetMipmap(j)),Y&&E.end(L),S.isScene===!0&&S.onAfterRender(L,S,k),_e.resetDefaultState(),V=-1,G=null,x.pop(),x.length>0?(b=x[x.length-1],Q.setTextureUnits(b.state.textureUnits),ze===!0&&Te.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?T=A[A.length-1]:T=null,z!==null&&z.renderEnd()};function ht(S,k,$,Y){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLightProbeGrid)b.pushLightProbeGrid(S);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(De)){Y&&st.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Xe);let be=ne.update(S),ye=S.material;ye.visible&&T.push(S,be,ye,$,st.z,null,k)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(De))){let be=ne.update(S),ye=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),st.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),st.copy(be.boundingSphere.center)),st.applyMatrix4(S.matrixWorld).applyMatrix4(Xe)),Array.isArray(ye)){let Ee=be.groups;for(let Pe=0,qe=Ee.length;Pe<qe;Pe++){let je=Ee[Pe],Ae=ye[je.materialIndex];Ae&&Ae.visible&&T.push(S,be,Ae,$,st.z,je,k)}}else ye.visible&&T.push(S,be,ye,$,st.z,null,k)}}let Me=S.children;for(let be=0,ye=Me.length;be<ye;be++)ht(Me[be],k,$,Y)}function ar(S,k,$,Y){let{opaque:K,transmissive:Me,transparent:be}=S;b.setupLightsView($),ze===!0&&Te.setGlobalState(L.clippingPlanes,$),Y&&v.viewport(Z.copy(Y)),K.length>0&&Va(K,k,$),Me.length>0&&Va(Me,k,$),be.length>0&&Va(be,k,$),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Rf(S,k,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Ae=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new fn(1,1,{generateMipmaps:!0,type:Ae?Yn:zn,minFilter:Wn,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let Me=b.state.transmissionRenderTarget[Y.id],be=Y.viewport||Z;Me.setSize(be.z*L.transmissionResolutionScale,be.w*L.transmissionResolutionScale);let ye=L.getRenderTarget(),Ee=L.getActiveCubeFace(),Pe=L.getActiveMipmapLevel();L.setRenderTarget(Me),L.getClearColor(ke),Ne=L.getClearAlpha(),Ne<1&&L.setClearColor(16777215,.5),L.clear(),at&&he.render($);let qe=L.toneMapping;L.toneMapping=xi;let je=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ze===!0&&Te.setGlobalState(L.clippingPlanes,Y),Va(S,$,Y),Q.updateMultisampleRenderTarget(Me),Q.updateRenderTargetMipmap(Me),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let mt=0,Xt=k.length;mt<Xt;mt++){let Pt=k[mt],{object:wt,geometry:cn,material:Se,group:Mn}=Pt;if(Se.side===kt&&wt.layers.test(Y.layers)){let lt=Se.side;Se.side=rn,Se.needsUpdate=!0,Cf(wt,$,Y,cn,Se,Mn),Se.side=lt,Se.needsUpdate=!0,Ae=!0}}Ae===!0&&(Q.updateMultisampleRenderTarget(Me),Q.updateRenderTargetMipmap(Me))}L.setRenderTarget(ye,Ee,Pe),L.setClearColor(ke,Ne),je!==void 0&&(Y.viewport=je),L.toneMapping=qe}function Va(S,k,$){let Y=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Me=S.length;K<Me;K++){let be=S[K],{object:ye,geometry:Ee,group:Pe}=be,qe=be.material;qe.allowOverride===!0&&Y!==null&&(qe=Y),ye.layers.test($.layers)&&Cf(ye,k,$,Ee,qe,Pe)}}function Cf(S,k,$,Y,K,Me){z!==null&&K.isNodeMaterial&&z.setObject(S,K),S.onBeforeRender(L,k,$,Y,K,Me),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(L,k,$,Y,S,Me),K.transparent===!0&&K.side===kt&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,L.renderBufferDirect($,k,Y,K,S,Me),K.side=Bn,K.needsUpdate=!0,L.renderBufferDirect($,k,Y,K,S,Me),K.side=kt):L.renderBufferDirect($,k,Y,K,S,Me),S.onAfterRender(L,k,$,Y,K,Me)}function Ga(S,k,$){k.isScene!==!0&&(k=pt);let Y=q.get(S),K=b.state.lights,Me=b.state.shadowsArray,be=K.state.version,ye=ae.getParameters(S,K.state,Me,k,$,b.state.lightProbeGridArray),Ee=ae.getProgramCacheKey(ye),Pe=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=ue.get(S.envMap||Y.environment,qe),Y.envMapRotation=Y.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",Pn),Pe=new Map,Y.programs=Pe);let je=Pe.get(Ee);if(je!==void 0){if(Y.currentProgram===je&&Y.lightsStateVersion===be)return Pf(S,ye),je}else ye.uniforms=ae.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,$,ye),S.onBeforeCompile(ye,L),je=ae.acquireProgram(ye,Ee),Pe.set(Ee,je),Y.uniforms=ye.uniforms;let Ae=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=Te.uniform),Pf(S,ye),Y.needsLights=P1(S),Y.lightsStateVersion=be,Y.needsLights&&(Ae.ambientLightColor.value=K.state.ambient,Ae.lightProbe.value=K.state.probe,Ae.sunLights.value=K.state.sun,Ae.sunLightShadows.value=K.state.sunShadow,Ae.directionalLights.value=K.state.directional,Ae.directionalLightShadows.value=K.state.directionalShadow,Ae.spotLights.value=K.state.spot,Ae.spotLightShadows.value=K.state.spotShadow,Ae.rectAreaLights.value=K.state.rectArea,Ae.ltc_1.value=K.state.rectAreaLTC1,Ae.ltc_2.value=K.state.rectAreaLTC2,Ae.pointLights.value=K.state.point,Ae.pointLightShadows.value=K.state.pointShadow,Ae.hemisphereLights.value=K.state.hemi,Ae.sunShadowMatrix.value=K.state.sunShadowMatrix,Ae.sunShadowCascade.value=K.state.sunShadowCascade,Ae.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ae.spotLightMatrix.value=K.state.spotLightMatrix,Ae.spotLightMap.value=K.state.spotLightMap,Ae.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.lightProbeGrid=b.state.lightProbeGridArray.length>0,Y.currentProgram=je,Y.uniformsList=null,je}function If(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Jr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Pf(S,k){let $=q.get(S);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function R1(S,k){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;M.setFromMatrixPosition(k.matrixWorld);for(let $=0,Y=S.length;$<Y;$++){let K=S[$];if(K.texture!==null&&K.boundingBox.containsPoint(M))return K}return null}function C1(S,k,$,Y,K){k.isScene!==!0&&(k=pt),Q.resetTextureUnits();let Me=k.fog,be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,ye=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ke.workingColorSpace,Ee=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Pe=ue.get(Y.envMap||be,Ee),qe=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ae=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Xt=!!$.morphAttributes.color,Pt=xi;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=L.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,cn=wt!==void 0?wt.length:0,Se=q.get(Y),Mn=b.state.lights;if(ze===!0&&(He===!0||S!==G)){let Ct=S===G&&Y.id===V;Te.setState(Y,S,Ct)}let lt=!1;Y.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Mn.state.version||Se.outputColorSpace!==ye||K.isBatchedMesh&&Se.batching===!1||!K.isBatchedMesh&&Se.batching===!0||K.isBatchedMesh&&Se.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Se.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Se.instancing===!1||!K.isInstancedMesh&&Se.instancing===!0||K.isSkinnedMesh&&Se.skinning===!1||!K.isSkinnedMesh&&Se.skinning===!0||K.isInstancedMesh&&Se.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Se.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Se.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Se.instancingMorph===!1&&K.morphTexture!==null||Se.envMap!==Pe||Y.fog===!0&&Se.fog!==Me||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Te.numPlanes||Se.numIntersection!==Te.numIntersection)||Se.vertexAlphas!==qe||Se.vertexTangents!==je||Se.morphTargets!==Ae||Se.morphNormals!==mt||Se.morphColors!==Xt||Se.toneMapping!==Pt||Se.morphTargetsCount!==cn||!!Se.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,Se.__version=Y.version);let ei=Se.currentProgram;lt===!0&&(ei=Ga(Y,k,K),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,ei,Se));let yi=!1,is=!1,lr=!1,yt=ei.getUniforms(),Ht=Se.uniforms;if(v.useProgram(ei.program)&&(yi=!0,is=!0,lr=!0),Y.id!==V&&(V=Y.id,is=!0),Se.needsLights){let Ct=R1(b.state.lightProbeGridArray,K);Se.lightProbeGrid!==Ct&&(Se.lightProbeGrid=Ct,is=!0)}if(yi||G!==S){v.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(B,"projectionMatrix",S.projectionMatrix),yt.setValue(B,"viewMatrix",S.matrixWorldInverse);let rs=yt.map.cameraPosition;rs!==void 0&&rs.setValue(B,ut.setFromMatrixPosition(S.matrixWorld)),R.logarithmicDepthBuffer&&yt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&yt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,is=!0,lr=!0)}if(Se.needsLights&&(Mn.state.sunShadowMap.length>0&&yt.setValue(B,"sunShadowMap",Mn.state.sunShadowMap,Q),Mn.state.directionalShadowMap.length>0&&yt.setValue(B,"directionalShadowMap",Mn.state.directionalShadowMap,Q),Mn.state.spotShadowMap.length>0&&yt.setValue(B,"spotShadowMap",Mn.state.spotShadowMap,Q),Mn.state.pointShadowMap.length>0&&yt.setValue(B,"pointShadowMap",Mn.state.pointShadowMap,Q)),K.isSkinnedMesh){yt.setOptional(B,K,"bindMatrix"),yt.setOptional(B,K,"bindMatrixInverse");let Ct=K.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),yt.setValue(B,"boneTexture",Ct.boneTexture,Q))}K.isBatchedMesh&&(yt.setOptional(B,K,"batchingTexture"),yt.setValue(B,"batchingTexture",K._matricesTexture,Q),yt.setOptional(B,K,"batchingIdTexture"),yt.setValue(B,"batchingIdTexture",K._indirectTexture,Q),yt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(B,"batchingColorTexture",K._colorsTexture,Q));let ss=$.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&F.update(K,$,ei),(is||Se.receiveShadow!==K.receiveShadow)&&(Se.receiveShadow=K.receiveShadow,yt.setValue(B,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Ht.envMapIntensity.value=k.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Cy()),is){if(yt.setValue(B,"toneMappingExposure",L.toneMappingExposure),Se.needsLights&&I1(Ht,lr),Me&&Y.fog===!0&&Re.refreshFogUniforms(Ht,Me),Re.refreshMaterialUniforms(Ht,Y,J,X,b.state.transmissionRenderTarget[S.id]),Se.needsLights&&Se.lightProbeGrid){let Ct=Se.lightProbeGrid;Ht.probesSH.value=Ct.texture,Ht.probesMin.value.copy(Ct.boundingBox.min),Ht.probesMax.value.copy(Ct.boundingBox.max),Ht.probesResolution.value.copy(Ct.resolution)}Jr.upload(B,If(Se),Ht,Q)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(B,If(Se),Ht,Q),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&yt.setValue(B,"center",K.center),yt.setValue(B,"modelViewMatrix",K.modelViewMatrix),yt.setValue(B,"normalMatrix",K.normalMatrix),yt.setValue(B,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Ct=Y.uniformsGroups;for(let rs=0,cr=Ct.length;rs<cr;rs++){let Nf=Ct[rs];ie.update(Nf,ei),ie.bind(Nf,ei)}}return ei}function I1(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function P1(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,k,$){let Y=q.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),q.get(S.texture).__webglTexture=k,q.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let $=q.get(S);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,$=0){j=S,W=k,H=$;let Y=null,K=!1,Me=!1;if(S){let ye=q.get(S);if(ye.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),Z.copy(S.viewport),se.copy(S.scissor),oe=S.scissorTest,v.viewport(Z),v.scissor(se),v.setScissorTest(oe),V=-1;return}else if(ye.__webglFramebuffer===void 0)Q.setupRenderTarget(S);else if(ye.__hasExternalTextures)Q.rebindTextures(S,q.get(S.texture).__webglTexture,q.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&q.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(S)}}let Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Me=!0);let Pe=q.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?Y=Pe[k][$]:Y=Pe[k],K=!0):S.samples>0&&Q.useMultisampledRTT(S)===!1?Y=q.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?Y=Pe[$]:Y=Pe,Z.copy(S.viewport),se.copy(S.scissor),oe=S.scissorTest}else Z.copy(ce).multiplyScalar(J).floor(),se.copy(Be).multiplyScalar(J).floor(),oe=dt;if($!==0&&(Y=P),v.bindFramebuffer(B.FRAMEBUFFER,Y)&&v.drawBuffers(S,Y),v.viewport(Z),v.scissor(se),v.setScissorTest(oe),K){let ye=q.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,$)}else if(Me){let ye=k;for(let Ee=0;Ee<S.textures.length;Ee++){let Pe=q.get(S.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Pe.__webglTexture,$,ye)}}else if(S!==null&&$!==0){let ye=q.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,$)}V=-1};function Lf(S){let k=q.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=R.textureFormatReadable(S.format),k.__typeReadable=R.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,$,Y,K,Me,be,ye=0){if(!(S&&S.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){v.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Pe=S.textures[ye],qe=Pe.format,je=Pe.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let Ae=Lf(Pe);if(Ae.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Y&&$>=0&&$<=S.height-K&&B.readPixels(k,$,Y,K,fe.convert(qe),fe.convert(je),Me)}finally{let Pe=j!==null?q.get(j).__webglFramebuffer:null;v.bindFramebuffer(B.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,k,$,Y,K,Me,be,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if(k>=0&&k<=S.width-Y&&$>=0&&$<=S.height-K){v.bindFramebuffer(B.FRAMEBUFFER,Ee);let Pe=S.textures[ye],qe=Pe.format,je=Pe.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let Ae=Lf(Pe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(k,$,Y,K,fe.convert(qe),fe.convert(je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Xt=j!==null?q.get(j).__webglFramebuffer:null;v.bindFramebuffer(B.FRAMEBUFFER,Xt);let Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $d(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mt),B.deleteSync(Pt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,$=0){let Y=Math.pow(2,-$),K=Math.floor(S.image.width*Y),Me=Math.floor(S.image.height*Y),be=k!==null?k.x:0,ye=k!==null?k.y:0;Q.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,be,ye,K,Me),v.unbindTexture()},this.copyTextureToTexture=function(S,k,$=null,Y=null,K=0,Me=0){let be,ye,Ee,Pe,qe,je,Ae,mt,Xt,Pt=S.isCompressedTexture?S.mipmaps[Me]:S.image;if($!==null)be=$.max.x-$.min.x,ye=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,qe=$.min.y,je=$.isBox3?$.min.z:0;else{let Ht=Math.pow(2,-K);be=Math.floor(Pt.width*Ht),ye=Math.floor(Pt.height*Ht),S.isDataArrayTexture?Ee=Pt.depth:S.isData3DTexture?Ee=Math.floor(Pt.depth*Ht):Ee=1,Pe=0,qe=0,je=0}Y!==null?(Ae=Y.x,mt=Y.y,Xt=Y.z):(Ae=0,mt=0,Xt=0);let wt=fe.convert(k.format),cn=fe.convert(k.type),Se;k.isData3DTexture?(Q.setTexture3D(k,0),Se=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Q.setTexture2DArray(k,0),Se=B.TEXTURE_2D_ARRAY):(Q.setTexture2D(k,0),Se=B.TEXTURE_2D),v.activeTexture(B.TEXTURE0),v.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),v.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),v.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Mn=v.getParameter(B.UNPACK_ROW_LENGTH),lt=v.getParameter(B.UNPACK_IMAGE_HEIGHT),ei=v.getParameter(B.UNPACK_SKIP_PIXELS),yi=v.getParameter(B.UNPACK_SKIP_ROWS),is=v.getParameter(B.UNPACK_SKIP_IMAGES);v.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),v.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),v.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),v.pixelStorei(B.UNPACK_SKIP_ROWS,qe),v.pixelStorei(B.UNPACK_SKIP_IMAGES,je);let lr=S.isDataArrayTexture||S.isData3DTexture,yt=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Ht=q.get(S),ss=q.get(k),Ct=q.get(Ht.__renderTarget),rs=q.get(ss.__renderTarget);v.bindFramebuffer(B.READ_FRAMEBUFFER,Ct.__webglFramebuffer),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let cr=0;cr<Ee;cr++)lr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(S).__webglTexture,K,je+cr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(k).__webglTexture,Me,Xt+cr)),B.blitFramebuffer(Pe,qe,be,ye,Ae,mt,be,ye,B.DEPTH_BUFFER_BIT,B.NEAREST);v.bindFramebuffer(B.READ_FRAMEBUFFER,null),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||q.has(S)){let Ht=q.get(S),ss=q.get(k);v.bindFramebuffer(B.READ_FRAMEBUFFER,I),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Ct=0;Ct<Ee;Ct++)lr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,K,je+Ct):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,K),yt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ss.__webglTexture,Me,Xt+Ct):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ss.__webglTexture,Me),K!==0?B.blitFramebuffer(Pe,qe,be,ye,Ae,mt,be,ye,B.COLOR_BUFFER_BIT,B.NEAREST):yt?B.copyTexSubImage3D(Se,Me,Ae,mt,Xt+Ct,Pe,qe,be,ye):B.copyTexSubImage2D(Se,Me,Ae,mt,Pe,qe,be,ye);v.bindFramebuffer(B.READ_FRAMEBUFFER,null),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yt?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Se,Me,Ae,mt,Xt,be,ye,Ee,wt,cn,Pt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Se,Me,Ae,mt,Xt,be,ye,Ee,wt,Pt.data):B.texSubImage3D(Se,Me,Ae,mt,Xt,be,ye,Ee,wt,cn,Pt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Ae,mt,be,ye,wt,cn,Pt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Ae,mt,Pt.width,Pt.height,wt,Pt.data):B.texSubImage2D(B.TEXTURE_2D,Me,Ae,mt,be,ye,wt,cn,Pt);v.pixelStorei(B.UNPACK_ROW_LENGTH,Mn),v.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),v.pixelStorei(B.UNPACK_SKIP_PIXELS,ei),v.pixelStorei(B.UNPACK_SKIP_ROWS,yi),v.pixelStorei(B.UNPACK_SKIP_IMAGES,is),Me===0&&k.generateMipmaps&&B.generateMipmap(Se),v.unbindTexture()},this.initRenderTarget=function(S){q.get(S).__webglFramebuffer===void 0&&Q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Q.setTextureCube(S,0):S.isData3DTexture?Q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Q.setTexture2DArray(S,0):Q.setTexture2D(S,0),v.unbindTexture()},this.resetState=function(){W=0,H=0,j=null,v.reset(),_e.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var ba={};To(ba,{FONT:()=>eo,atlas:()=>Dy,begin:()=>a0,bill:()=>no,buildAtlas:()=>r0,flush:()=>l0,num:()=>Sa,quads:()=>s0,rect:()=>Oy,rr:()=>si,setCover:()=>o0,spr:()=>Tt,sprite:()=>Ny,text:()=>Pi});var At=typeof wx!="undefined"&&typeof GameGlobal!="undefined",jh=At?"":typeof location!="undefined"?location.pathname.replace(/[^/]*$/,""):"",Qi=!At&&typeof window!="undefined"?window.__ASSETS:null,Dp=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},Iy={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp"},Xs=(()=>{if(At)try{let e=typeof wx.getLaunchOptionsSync=="function"&&wx.getLaunchOptionsSync();return e&&e.query||{}}catch(e){return{}}let i={};return new URLSearchParams(location.search).forEach((e,t)=>{i[t]=e}),i})(),jr=(i,...e)=>{try{return At&&typeof wx[i]=="function"&&wx[i](...e)||null}catch(t){return null}},ji=(...i)=>i.find(e=>typeof e=="number"&&Number.isFinite(e)&&e>0),va=null;function zc(){if(va)return va;if(At){let i=jr("getWindowInfo")||{},e=jr("getSystemInfoSync")||{},t=jr("getDeviceInfo")||{},n=GameGlobal.__mainCanvas,s=ji(i.pixelRatio,e.pixelRatio)||2,r=ji(i.windowWidth,e.windowWidth,e.screenWidth)||(n&&ji(n.width)?n.width/s:375),o=ji(i.windowHeight,e.windowHeight,e.screenHeight)||(n&&ji(n.height)?n.height/s:812),a=i.safeArea&&ji(i.safeArea.top)||e.safeArea&&ji(e.safeArea.top),c=jr("getMenuButtonBoundingClientRect");return(!c||!ji(c.bottom))&&(c=null),va={w:r,h:o,dpr:s,platform:t.platform||e.platform||"unknown",model:t.model||e.model||"",menu:c,safeTop:a||ji(i.statusBarHeight,e.statusBarHeight)||0},console.log("[flow] sysinfo "+JSON.stringify(va)),va}return{w:innerWidth,h:innerHeight,dpr:devicePixelRatio||1,platform:"browser",model:navigator.userAgent,menu:null,safeTop:0}}var kn=null;function kc(){return kn||(At?kn=GameGlobal.__mainCanvas||wx.createCanvas():(kn=document.createElement("canvas"),Object.assign(kn.style,{position:"fixed",left:"0",top:"0",width:"100%",height:"100%",display:"block",touchAction:"none"}),document.body.appendChild(kn)),kn.addEventListener||(kn.addEventListener=()=>{}),kn.removeEventListener||(kn.removeEventListener=()=>{}),kn.style||(kn.style={}),kn)}function es(i,e){At&&!kn&&kc();let t=At?wx.createCanvas():document.createElement("canvas");return t.width=i,t.height=e,t.addEventListener||(t.addEventListener=()=>{}),t}function qs(i){return new Promise((e,t)=>{let n=At?wx.createImage():new Image;n.onload=()=>e(n),n.onerror=s=>t(new Error("image "+i+" "+(s&&s.errMsg||""))),n.src=Qi&&Qi[i]?"data:"+(Iy[i.split(".").pop()]||"image/png")+";base64,"+Qi[i]:jh+i})}function Ys(i){return At?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,success:n=>e(n.data),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):Qi&&Qi[i]?Promise.resolve(Dp(Qi[i])):fetch(jh+i).then(e=>{if(!e.ok)throw new Error("fetch "+i+" "+e.status);return e.arrayBuffer()})}function Hc(i){return At?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,encoding:"utf8",success:n=>e(JSON.parse(n.data)),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):Qi&&Qi[i]?Promise.resolve(JSON.parse(new TextDecoder().decode(Dp(Qi[i])))):fetch(jh+i).then(e=>e.json())}function Up(i,e,t){let n=o=>({id:o.identifier,x:o.clientX,y:o.clientY});if(At){wx.onTouchStart(o=>{for(let a of o.changedTouches)i(n(a))}),wx.onTouchMove(o=>{for(let a of o.changedTouches)e(n(a))}),wx.onTouchEnd(o=>{for(let a of o.changedTouches)t(n(a))}),wx.onTouchCancel(o=>{for(let a of o.changedTouches)t(n(a))});return}let s=kc(),r=o=>({id:o.pointerId,x:o.clientX,y:o.clientY});s.addEventListener("pointerdown",o=>{try{s.setPointerCapture(o.pointerId)}catch(a){}i(r(o))}),s.addEventListener("pointermove",o=>e(r(o))),s.addEventListener("pointerup",o=>t(r(o))),s.addEventListener("pointercancel",o=>t(r(o)))}var Qh=i=>At?requestAnimationFrame(i):Xs.raf==="timer"?setTimeout(()=>i(performance.now()),16):window.requestAnimationFrame(i),ya=()=>typeof performance!="undefined"&&performance.now?performance.now():Date.now();function Fp(){try{if(At)return wx.createWebAudioContext?wx.createWebAudioContext():null;let i=window.AudioContext||window.webkitAudioContext;return i?new i:null}catch(i){return console.warn("audio ctx",i),null}}function Vc(i,e){if(At){jr("onShow",i),jr("onHide",e);return}document.addEventListener("visibilitychange",()=>document.hidden?e():i())}var Py=ya(),Pp=new Set;function jt(i,e=1,t=!0){if(!(t&&Pp.has(i))){Pp.add(i);try{At&&wx.reportGameEvent&&wx.reportGameEvent({eventId:i,costTime:Math.round(ya()-Py),result:e})}catch(n){}}}var Jh=[30,60,70,80,90,100,110,120],$h=0;function Op(i){for(;$h<Jh.length&&i>=Jh[$h];){let e=Jh[$h++];console.log("[flow] time "+e+"s \u2192 "+(3e3+e)+" t="+i.toFixed(1)),jt(3e3+e)}}var e0=()=>typeof window!="undefined"&&window.super_html||null,Bp=()=>{try{At&&wx.notifyMiniProgramPlayableStatus&&wx.notifyMiniProgramPlayableStatus({isEnd:!0})}catch(i){}},Lp=!1;function t0(){if(!Lp){Lp=!0,console.log("game end");try{let i=e0();i&&i.game_end&&i.game_end()}catch(i){}}}function Ma(){if(console.log("# playable_controller download: "+(typeof window!="undefined"&&window.super_html_channel||"common")+" #"),jt(1012,1,!1),At){Bp();return}try{let i=e0();i&&i.download&&i.download()}catch(i){}}var Np=!1;function n0(){if(!Np){if(Np=!0,console.log("# playable_controller download: auto #"),At){Bp();return}try{let i=e0();i&&i.download&&i.download()}catch(i){}t0()}}var Gp=null,eo='"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';function si(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Pi(i,e,t,n,{size:s=40,fill:r="#fff",stroke:o="#222",lw:a=7,align:c="center",alpha:l=1,weight:u=900}={}){i.save(),i.globalAlpha=l,i.font=`${u} ${s}px ${eo}`,i.textAlign=c,i.textBaseline="middle",i.lineJoin="round",a>0&&(i.lineWidth=a,i.strokeStyle=o,i.strokeText(e,t,n)),i.fillStyle=r,i.fillText(e,t,n),i.restore()}function no(i,e,t,n){i.save(),i.translate(e,t),i.lineJoin="round";let s=n*2,r=n*1.15;for(let[o,a,c]of[[n*.12,n*.12,"#2e9a3a"],[0,0,"#56d25c"]])si(i,-s/2+o,-r/2+a,s,r,n*.16),i.fillStyle=c,i.fill(),i.lineWidth=n*.1,i.strokeStyle="#1b5e22",i.stroke();si(i,-s/2+n*.22,-r/2+n*.2,s-n*.44,r-n*.4,n*.1),i.lineWidth=n*.07,i.strokeStyle="rgba(25,100,35,0.8)",i.stroke(),i.beginPath(),i.ellipse(0,0,n*.3,n*.3,0,0,7),i.fillStyle="#2f9e3c",i.fill(),i.fillStyle="#f3f6ea",i.fillRect(-n*.12,-r/2-n*.02,n*.24,r+n*.04),i.restore()}function Ly(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n);for(let[s,r]of[[0,8],[3,0],[-2,-8]])no(i,s,r,22);i.restore()}function zp(i,e,t,n,s){si(i,-e/2,-t/2+6,e,t,t/2),i.fillStyle="#1f7a17",i.fill(),si(i,-e/2,-t/2,e,t,t/2);let r=i.createLinearGradient(0,-t/2,0,t/2);r.addColorStop(0,"#8ef05a"),r.addColorStop(1,"#2fb52a"),i.fillStyle=r,i.fill(),i.lineWidth=4,i.strokeStyle="#ffffff",i.stroke(),Pi(i,n,0,2,{size:s,fill:"#ffffff",stroke:"#1d6e15",lw:7})}function kp(i,e=1){i.save(),i.rotate(-.35),i.scale(e,e),i.fillStyle="#ffffff",i.strokeStyle="#1d2a44",i.lineWidth=6,i.lineJoin="round",i.beginPath(),i.moveTo(-10,0),i.lineTo(-10,-70),i.quadraticCurveTo(0,-84,10,-70),i.lineTo(10,-20),i.lineTo(30,-24),i.quadraticCurveTo(44,-22,44,-8),i.lineTo(44,40),i.quadraticCurveTo(40,74,6,78),i.lineTo(-18,78),i.quadraticCurveTo(-40,66,-44,40),i.lineTo(-48,8),i.quadraticCurveTo(-46,-6,-30,-2),i.lineTo(-10,6),i.closePath(),i.fill(),i.stroke(),i.restore()}function Hp(i,e,t,n){n&&(i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,e*1.34,Math.PI*.64,Math.PI*2.36),i.lineTo(0,e*1.62),i.closePath(),i.fill(),i.lineWidth=2.5,i.strokeStyle="rgba(60,60,70,0.45)",i.stroke());let s=i.createLinearGradient(0,-e,0,e);if(t==="angry"?(s.addColorStop(0,"#ffc93e"),s.addColorStop(.5,"#ff9324"),s.addColorStop(1,"#ef4a1b")):(s.addColorStop(0,"#fff176"),s.addColorStop(.55,"#ffd23f"),s.addColorStop(1,"#f5a623")),i.fillStyle=s,i.beginPath(),i.arc(0,0,e,0,7),i.fill(),i.lineWidth=e*.07,i.strokeStyle=t==="angry"?"rgba(150,40,10,0.55)":"rgba(160,90,10,0.55)",i.stroke(),i.fillStyle="rgba(255,255,255,0.38)",i.beginPath(),i.ellipse(-e*.3,-e*.62,e*.32,e*.14,-.25,0,7),i.fill(),i.strokeStyle="#4a1a08",i.fillStyle="#4a1a08",i.lineCap="round",i.lineWidth=e*.15,t==="angry"){i.beginPath(),i.moveTo(-e*.66,-e*.36),i.lineTo(-e*.14,-e*.12),i.moveTo(e*.66,-e*.36),i.lineTo(e*.14,-e*.12),i.stroke();for(let r of[-1,1])i.beginPath(),i.ellipse(r*e*.3,e*.08,e*.1,e*.15,0,0,7),i.fill();i.lineWidth=e*.12,i.beginPath(),i.arc(0,e*.72,e*.34,-Math.PI*.8,-Math.PI*.2),i.stroke()}else if(t==="smile"){for(let r of[-1,1])i.beginPath(),i.arc(r*e*.32,-e*.12,e*.16,Math.PI*1.1,Math.PI*1.9),i.stroke();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.5,e*.15),i.quadraticCurveTo(0,e*.95,e*.5,e*.15),i.closePath(),i.fill()}else{i.fillStyle="#ff3b5c";for(let r of[-1,1])i.save(),i.translate(r*e*.34,-e*.1),i.scale(e*.017,e*.017),i.beginPath(),i.moveTo(0,6),i.bezierCurveTo(-14,-4,-8,-16,0,-8),i.bezierCurveTo(8,-16,14,-4,0,6),i.fill(),i.restore();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.42,e*.22),i.quadraticCurveTo(0,e*.85,e*.42,e*.22),i.closePath(),i.fill()}}function Vp(i){i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,30,0,7),i.fill(),i.fillStyle="#3ccf3c",i.beginPath(),i.arc(0,0,25,0,7),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=7,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(-11,1),i.lineTo(-3,9),i.lineTo(12,-8),i.stroke()}var Li={},ts=null,Gc=2048,Wc=2048,Ny=i=>Li[i],Dy=()=>ts,s0=()=>to;function Uy(i){try{let e=i.width,t=i.height,n=es(e,t),s=n.getContext("2d");s.drawImage(i,0,0);let r=s.getImageData(0,0,e,t).data,o=e,a=t,c=-1,l=-1;for(let u=0;u<t;u++)for(let h=0;h<e;h++)r[(u*e+h)*4+3]>20&&(h<o&&(o=h),h>c&&(c=h),u<a&&(a=u),u>l&&(l=u));if(c>=o)return[o,a,c-o+1,l-a+1]}catch(e){console.warn("alphaBox",e)}return[0,0,i.width,i.height]}function r0({W:i,H:e,logo:t,bubIcon:n,packIcon:s,coverImg:r,renderer:o,extra:a}){Gp=o,n=n||s;let c=[],l=(_,w,M)=>c.push({key:_,b:w,draw:M}),u={w:300,h:300*t.height/t.width};l("white",[0,0,8,8],_=>{_.fillStyle="#fff",_.fillRect(-2,-2,12,12)}),l("black",[0,0,8,8],_=>{_.fillStyle="#000",_.fillRect(-2,-2,12,12)}),l("logo",[-24,-24,u.w+36,u.h+36],_=>{_.save(),_.shadowColor="rgba(0,0,0,0.6)",_.shadowOffsetX=_.shadowOffsetY=3,_.shadowBlur=5,_.drawImage(t,0,0,u.w,u.h),_.restore()});{let[_,w,M,T]=Uy(t),b=560,A=b*T/M;l("logoBig",[-b/2-30,-A/2-30,b/2+30,A/2+40],x=>{x.save(),x.shadowColor="rgba(0,0,0,0.5)",x.shadowOffsetY=4,x.shadowBlur=12,x.drawImage(t,_,w,M,T,-b/2,-A/2,b,A),x.restore()})}{let w=600*t.height/t.width;l("logoLoad",[-600/2-30,-w/2-30,600/2+30,w/2+40],M=>{M.save(),M.shadowColor="rgba(0,0,0,0.5)",M.shadowOffsetY=4,M.shadowBlur=14,M.drawImage(t,-600/2,-w/2,600,w),M.restore()})}l("btnTop",[-158,-65,158,71],_=>zp(_,268,82,"\u7ACB\u5373\u4F53\u9A8C",40)),l("btnEnd",[-324,-99,324,105],_=>zp(_,600,150,"\u7ACB\u5373\u4F53\u9A8C",66)),l("hudBg",[-90,-90,274,90],_=>{si(_,0,-30,250,60,20),_.fillStyle="rgba(40,44,58,0.55)",_.fill(),Ly(_,4,0,1.45)}),l("check",[-44,-44,44,44],Vp),l("bub",[-48,-48,48,60],_=>{_.fillStyle="#ffffff",_.beginPath(),_.arc(0,0,33,Math.PI*.62,Math.PI*2.38),_.lineTo(0,46),_.closePath(),_.fill(),_.lineWidth=2.5,_.strokeStyle="rgba(60,60,70,0.5)",_.stroke()}),l("bubFill",[-30,-30,30,30],_=>{_.fillStyle="#4fd34f",_.beginPath(),_.arc(0,0,29,0,7),_.fill()}),l("bubIcon",[-30,-30,30,30],_=>{n&&_.drawImage(n,-30,-30,60,60)});for(let[_,w,M]of[["ang0","angry",0],["ang1","angry",1],["smile1","smile",1],["heart1","heart",1]])l(_,[-58,-54,58,64],T=>Hp(T,32,w,M));let h=1.35,f=e-510;l("tutLine",[-170*h-30,-30,170*h+30,30],_=>{_.strokeStyle="rgba(255,255,255,0.75)",_.lineWidth=10*h,_.lineCap="round",_.setLineDash([2,22*h]),_.beginPath(),_.moveTo(-170*h,0),_.lineTo(170*h,0),_.stroke(),_.setLineDash([])}),l("tutText",[-330,-90,330,90],_=>Pi(_,"\u8F7B\u5212\u79FB\u52A8",0,0,{size:Math.round(64*h),fill:"#ffffff",stroke:"#1d2a44",lw:Math.round(10*h)})),l("hand",[-150,-170,150,170],_=>kp(_,h)),l("joyBase",[-120,-120,120,120],_=>{_.fillStyle="rgba(255,255,255,0.22)",_.strokeStyle="rgba(255,255,255,0.7)",_.lineWidth=6,_.beginPath(),_.arc(0,0,104,0,7),_.fill(),_.stroke()}),l("joyKnob",[-60,-60,60,60],_=>{_.fillStyle="rgba(255,255,255,0.8)",_.beginPath(),_.arc(0,0,48,0,7),_.fill()}),l("full",[-110,-46,110,46],_=>{si(_,-96,-34,192,68,34),_.fillStyle="rgba(214,40,30,0.92)",_.fill(),_.lineWidth=4,_.strokeStyle="#fff",_.stroke(),Pi(_,"\u6EE1\u4E86",0,2,{size:40,fill:"#fff",stroke:"#7a120a",lw:6})});for(let _=1;_<=5;_++)l("midTip"+_,[-280,-40,280,40],w=>Pi(w,_+" \u79D2\u540E\u7EE7\u7EED\u6E38\u620F",0,0,{size:44,fill:"#fff",stroke:"rgba(0,0,0,0.6)",lw:7,weight:700}));l("loading",[-140,-40,140,40],_=>Pi(_,"\u52A0\u8F7D\u4E2D",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("pct",[-30,-40,40,40],_=>Pi(_,"%",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("barBg",[-4,-4,724,20],_=>{si(_,0,0,720,16,8),_.fillStyle="rgba(255,255,255,0.18)",_.fill(),_.lineWidth=2,_.strokeStyle="rgba(255,255,255,0.35)",_.stroke()}),l("barFill",[0,0,16,16],_=>{let w=_.createLinearGradient(0,0,16,0);w.addColorStop(0,"#7fd8ff"),w.addColorStop(1,"#ffffff"),_.fillStyle=w,_.fillRect(-2,-2,20,20)}),l("snow",[-8,-8,8,8],_=>{let w=_.createRadialGradient(0,0,0,0,0,7);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=w,_.beginPath(),_.arc(0,0,7,0,7),_.fill()});for(let[_,w,M,T,b]of[["a",46,7,"#2c2f3a","#ffffff"],["r",46,7,"#2c2f3a","#ff4a3a"],["p",40,6,"rgba(0,0,0,0.55)","#ffffff"]])for(let A of"0123456789")l(_+A,[-M-6,-w-M,w*.8+M,w+M],x=>{x.font=`900 ${w}px ${eo}`,x.textAlign="left",x.textBaseline="middle",x.lineJoin="round",x.lineWidth=M,x.strokeStyle=T,x.strokeText(A,0,0),x.fillStyle=b,x.fillText(A,0,0)});a&&a(l,{rr:si,text:Pi,bill:no,face:Hp,check:Vp,hand:kp,FONT:eo,W:i,H:e});let d=es(Gc,Wc),p=d.getContext("2d"),y=2,g=2,m=0;for(let _ of c){let w=Math.ceil(_.b[2]-_.b[0])+2,M=Math.ceil(_.b[3]-_.b[1])+2;if(y+w>Gc&&(y=2,g+=m+2,m=0),g+M>Wc){console.warn("ui atlas full",_.key);break}p.save(),p.beginPath(),p.rect(y,g,w,M),p.clip(),p.translate(y+1-_.b[0],g+1-_.b[1]),_.draw(p),p.restore(),Li[_.key]={u0:(y+1)/Gc,v0:(g+1)/Wc,u1:(y+1+_.b[2]-_.b[0])/Gc,v1:(g+1+_.b[3]-_.b[1])/Wc,b:_.b},y+=w+2,m=Math.max(m,M)}p.font=`900 46px ${eo}`;for(let _ of"0123456789")Li["a"+_].adv=Li["r"+_].adv=p.measureText(_).width;p.font=`900 40px ${eo}`;for(let _ of"0123456789")Li["p"+_].adv=p.measureText(_).width;return ts=new St(d),ts.colorSpace=ft,ts.premultiplyAlpha=!0,ts.flipY=!1,ts.generateMipmaps=!1,ts.minFilter=Mt,ts.needsUpdate=!0,Fy(i,e,r),{LOGO:u}}var Qr=1600,Ms,i0,Xc,Wp,qc,Yc,Kc,to=0,Ks;function Fy(i,e,t){Ms=new bt,qc=new nt(new Float32Array(Qr*4*2),2).setUsage(Zt),Yc=new nt(new Float32Array(Qr*4*2),2).setUsage(Zt),Kc=new nt(new Float32Array(Qr*4),1).setUsage(Zt),Ms.setAttribute("position",qc),Ms.setAttribute("uv",Yc),Ms.setAttribute("aA",Kc);let n=new Uint16Array(Qr*6);for(let r=0;r<Qr;r++)n.set([r*4,r*4+1,r*4+2,r*4,r*4+2,r*4+3],r*6);Ms.setIndex(new nt(n,1)),Ms.boundingSphere=new Kt(new N,1e9);let s=new it({uniforms:{t:{value:ts},uWH:{value:new Ge(i,e)}},vertexShader:"attribute float aA; varying vec2 vU; varying float vA; uniform vec2 uWH; void main(){ vU = uv; vA = aA; gl_Position = vec4(position.x / uWH.x * 2.0 - 1.0, 1.0 - position.y / uWH.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying float vA; void main(){ gl_FragColor = texture2D(t, vU) * vA; }",transparent:!0,side:kt,depthTest:!1,depthWrite:!1,blending:Vl,blendSrc:oa,blendDst:Gr,blendSrcAlpha:oa,blendDstAlpha:Gr});if(i0=new tt(Ms,s),i0.frustumCulled=!1,Xc=new ii,Xc.add(i0),Wp=new On(-1,1,1,-1,-1,1),t){let r=new St(t);r.colorSpace=ft,r.needsUpdate=!0;let o=t.width/t.height,a=i/e,c=o>a?a/o:1,l=o>a?1:o/a,u=new zt(2,2),h=u.attributes.uv;for(let f=0;f<h.count;f++)h.setXY(f,.5+(h.getX(f)-.5)*c,.5+(h.getY(f)-.5)*l);Ks=new tt(u,new it({uniforms:{t:{value:r},uA:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA; varying vec2 vU; void main(){ gl_FragColor = vec4(texture2D(t, vU).rgb, uA); }",transparent:!0,depthTest:!1,depthWrite:!1})),Ks.frustumCulled=!1,Ks.renderOrder=-1,Xc.add(Ks)}}function o0(i){Ks&&(Ks.visible=i>.003,Ks.material.uniforms.uA.value=i)}function Tt(i,e,t,n={}){var M,T,b,A,x;let s=Li[i];if(!s||to>=Qr)return;let r=(M=n.a)!=null?M:1;if(r<=.003)return;let o=(b=(T=n.sx)!=null?T:n.s)!=null?b:1,a=(x=(A=n.sy)!=null?A:n.s)!=null?x:1,[c,l,u,h]=s.b,f=s.v0;if(n.w!==void 0){let E=n.w/(u-c),L=n.h/(h-l);c*=E,u*=E,l*=L,h*=L}if(n.crop!==void 0){let E=Math.max(0,Math.min(1,n.crop)),L=h-(h-l)*E;f=s.v1-(s.v1-s.v0)*E,l=L}let d=Math.cos(n.rot||0),p=Math.sin(n.rot||0),y=qc.array,g=Yc.array,m=Kc.array,_=to*4,w=[[c,l,s.u0,f],[u,l,s.u1,f],[u,h,s.u1,s.v1],[c,h,s.u0,s.v1]];for(let E=0;E<4;E++){let[L,O,z,P]=w[E],I=L*o,U=O*a;y[(_+E)*2]=e+I*d-U*p,y[(_+E)*2+1]=t+I*p+U*d,g[(_+E)*2]=z,g[(_+E)*2+1]=P,m[_+E]=r}to++}function Oy(i,e,t,n,s){Tt("white",i,e,{w:t,h:n,a:s})}function Sa(i,e,t,{set:n="a",align:s="right",sc:r=1,a:o=1}={}){i=String(i);let a=0;for(let l of i)a+=(Li[n+l]?Li[n+l].adv:20)*r;let c=s==="right"?e-a:s==="center"?e-a/2:e;for(let l of i)Tt(n+l,c,t,{s:r,a:o}),c+=(Li[n+l]?Li[n+l].adv:20)*r;return a}function a0(){to=0}function l0(){qc.needsUpdate=Yc.needsUpdate=Kc.needsUpdate=!0,Ms.setDrawRange(0,to*6),Gp.render(Xc,Wp)}function c0(i,e){if(e===Sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yr||e===pa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Yr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xp(i){let e=new Map,t=new Map,n=i.clone();return qp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qp(i.children[n],e.children[n],t)}var Zc=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new g0(t)}),this.register(function(t){return new x0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new A0(t)}),this.register(function(t){return new R0(t)}),this.register(function(t){return new v0(t)}),this.register(function(t){return new y0(t)}),this.register(function(t){return new M0(t)}),this.register(function(t){return new S0(t)}),this.register(function(t){return new m0(t)}),this.register(function(t){return new b0(t)}),this.register(function(t){return new _0(t)}),this.register(function(t){return new w0(t)}),this.register(function(t){return new T0(t)}),this.register(function(t){return new d0(t)}),this.register(function(t){return new Jc(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jc(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new C0(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=$i.extractUrlBase(e);o=$i.resolveURL(l,this.path)}else o=$i.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$p){try{o[$e.KHR_BINARY_GLTF]=new I0(e)}catch(h){s&&s(h);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new O0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:o[h]=new p0;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[h]=new P0(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[h]=new L0;break;case $e.KHR_MESH_QUANTIZATION:o[h]=new N0;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function By(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},d0=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Tn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new na(u),l.distance=h;break;case"spot":l=new ta(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},p0=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(s)}},m0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},g0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(s)}},x0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},v0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},y0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},M0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},S0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},b0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(s)}},T0=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},w0=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},E0=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},A0=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},R0=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},C0=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let y=new Fe,g=new N,m=new Ot,_=new N(1,1,1),w=new Dn(p.geometry,p.material,f);for(let T=0;T<f;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),w.setMatrixAt(T,y.compose(g,m,_));let M=null;for(let T in c)if(T==="_COLOR_0"){let b=c[T];w.instanceColor=new pn(b.array,b.itemSize,b.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let A=w.geometry;M=new bt,M.name=A.name;for(let x in A.attributes)M.setAttribute(x,A.attributes[x]);for(let x in A.morphAttributes)M.morphAttributes[x]=A.morphAttributes[x];A.index!==null&&M.setIndex(A.index),M.morphTargetsRelative=A.morphTargetsRelative;for(let x of A.groups)M.addGroup(x.start,x.count,x.materialIndex);A.boundingBox!==null&&(M.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(M.boundingSphere=A.boundingSphere.clone()),M.drawRange.start=A.drawRange.start,M.drawRange.count=A.drawRange.count,M.userData=Object.assign({},A.userData),w.geometry=M}let b=c[T];M.setAttribute(T,new pn(b.array,b.itemSize,b.normalized))}et.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},$p="glTF",Ta=12,Yp={JSON:1313821514,BIN:5130562},I0=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Yp.JSON){let l=new Uint8Array(e,Ta+o,a);this.content=n.decode(l)}else if(c===Yp.BIN){let l=Ta+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},P0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=U0[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=U0[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=io[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],g=c[p];g!==void 0&&(y.normalized=g)}h(d)},a,l,Tn,f)})})}},L0=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},N0=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},$c=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,y=p-l,g=-2*d+3*f,m=d-f,_=1-g,w=m-f+h;for(let M=0;M!==a;M++){let T=o[y+M+a],b=o[y+M+c]*u,A=o[p+M+a],x=o[p+M]*u;r[M]=_*T+w*b+g*A+m*x}return r}},zy=new Ot,D0=class extends $c{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return zy.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kp={9728:Lt,9729:Mt,9984:Xl,9985:Wr,9986:Vs,9987:Wn},Zp={33071:Nn,33648:Er,10497:ni},u0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},U0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ls},h0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Gy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wy(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+f0(t.attributes):e=i.indices+":"+f0(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+f0(i.targets[n]);return e}function f0(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function F0(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qy=new Fe,O0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new By,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new jo(this.options.manager):this.textureLoader=new ia(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Zs(r,a,s),Ni(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=u0[s.type],a=io[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new nt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=u0[s.type],l=io[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(_);w||(y=new l(a,m*d,s.count*d/u),w=new Lr(y,d/u),t.cache.add(_,w)),g=new Nr(w,c,f%d/u,p)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),g=new nt(y,c,p);if(s.sparse!==void 0){let m=u0.SCALAR,_=io[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new _(o[1],w,s.sparse.count*m),b=new l(o[2],M,s.sparse.count*c);a!==null&&(g=new nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,x=T.length;A<x;A++){let E=T[A];if(g.setX(E,b[A*c]),c>=2&&g.setY(E,b[A*c+1]),c>=3&&g.setZ(E,b[A*c+2]),c>=4&&g.setW(E,b[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Kp[f.magFilter]||Mt,u.minFilter=Kp[f.minFilter]||Wn,u.wrapS=Zp[f.wrapS]||ni,u.wrapT=Zp[f.wrapT]||ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Lt&&u.minFilter!==Mt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let g=new St(y);g.needsUpdate=!0,f(g)}),t.load($i.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ni(h,o),h.userData.mimeType=o.mimeType||Xy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ur,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Os}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let h=s[$e.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ft)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kt);let u=r.alphaMode||h0.OPAQUE;if(u===h0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===h0.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],Tn)}return r.emissiveTexture!==void 0&&o!==Bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ft)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ni(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zs(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Wy(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jp(new bt,l,t),l.mode===ri.TRIANGLE_STRIP?f=f.then(d=>c0(d,pa)):l.mode===ri.TRIANGLE_FAN&&(f=f.then(d=>c0(d,Yr))),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Hy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],g=o[d],m,_=l[d];if(g.mode===ri.TRIANGLES||g.mode===ri.TRIANGLE_STRIP||g.mode===ri.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,M=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&M?new Vo(y,_):new tt(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ri.LINES)m=new Wo(y,_);else if(g.mode===ri.LINE_STRIP)m=new Fs(y,_);else if(g.mode===ri.LINE_LOOP)m=new Xo(y,_);else if(g.mode===ri.POINTS)m=new Or(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Gy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),g.extensions&&Zs(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Zs(s,h[0],r),h[0];let f=new bn;r.extensions&&Zs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(ma.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new On(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Fe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Go(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],y=d.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],y=h[3],g=h[4],m=[];for(let w=0,M=f.length;w<M;w++){let T=f[w],b=d[w],A=p[w],x=y[w],E=g[w];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let L=n._createAnimationTracks(T,b,A,x,E);if(L)for(let O=0;O<L.length;O++)m.push(L[O])}let _=new $o(r,void 0,m);return Ni(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,qy)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Dr:l.length>1?u=new bn:l.length===1?u=l[0]:u=new et,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ni(u,r),r.extensions&&Zs(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bn;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(Xp(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof dn||f instanceof St)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ss[r.path]===Ss.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Ss[r.path]){case Ss.weights:u=Ki;break;case Ss.rotation:u=Zi;break;case Ss.translation:case Ss.scale:u=gs;break;default:switch(n.itemSize){case 1:u=Ki;break;case 2:case 3:default:u=gs;break}break}let h=s.interpolation!==void 0?ky[s.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let y=new u(c[d]+"."+Ss[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=F0(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zi?D0:$c;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yy(i,e,t){let n=e.attributes,s=new Gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let u=F0(io[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=F0(io[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Kt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=U0[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ke.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Ni(i,e),Yy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Vy(i,e.targets,t):i})}var jp=0,z0=0,B0=null,Qp=i=>{B0=i},em=()=>{jp++,B0&&B0(jp/Math.max(1,z0))};async function so(i,{srgb:e=!0,flipY:t=!0,repeat:n=!1}={}){z0++;let s=await qs(i),r=new St(s);return r.colorSpace=e?ft:En,r.flipY=t,n&&(r.wrapS=r.wrapT=ni),r.needsUpdate=!0,em(),r}var C4=new Zc;async function jc(i){z0++;let e=await Hc(i);return em(),e}function tm(){return{id:null,x:0,y:0,dx:0,dy:0,vx:0,vz:0,start(i,e,t){this.id=i,this.x=e,this.y=t},move(i,e,{R:t,U:n}){let s=i-this.x,r=e-this.y,o=Math.hypot(s,r),a=o>36?36/o:1;if(this.dx=s*a,this.dy=r*a,o>36&&(this.x=i-this.dx,this.y=e-this.dy),o===0){this.vx=this.vz=0;return}let c=t[0]*n[2]-t[2]*n[0],l=(s*n[2]+r*t[2])/c,u=(-r*t[0]-s*n[0])/c,f=Math.sqrt(Math.min(1,o/36))/Math.hypot(l,u);this.vx=l*f,this.vz=u*f},reset(){this.id=null,this.dx=this.dy=this.vx=this.vz=0}}}function nm(i,e,t,n,s){!e.vx&&!e.vz||(i.heading=Math.atan2(e.vx,e.vz),s(i,e.vx*t,e.vz*t,n))}var Qc=i=>Math.min(1,Math.max(0,i)),Kn=(i,e,t)=>Math.min(t,Math.max(e,i)),An=(i,e,t)=>i+(e-i)*t,ot=i=>(i=Qc(i),i*i*(3-2*i)),bs=i=>{i=Qc(i);let e=1.7;return 1+(e+1)*(i-1)**3+e*(i-1)**2};var Zn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Di=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),ro=i=>Math.atan2(Math.sin(i),Math.cos(i));function Js(i,e,t,n){return An(i,e,1-Math.exp(-t*n))}function im({W:i,H:e,at:t=60,dur:n=5}){let s={x:i/2,y:e*.55,w:600,h:150},r={at:t,dur:n,on:!1,done:!1,t0:0,closeT:-9},o=(a,c)=>{r.on=!1,r.done=!0,r.closeT=c,console.log("[flow] mid close "+a),a==="timeout"&&jt(3201)};return r.check=(a,c,l)=>r.done||r.on||l||a<t?!1:(r.on=!0,r.t0=c,console.log("[flow] mid open t="+a.toFixed(1)),jt(3200),!0),r.update=a=>{r.on&&a-r.t0>=n&&o("timeout",a)},r.touch=(a,c,l)=>r.on?(l-r.t0>.4&&Math.abs(a-s.x)<=s.w/2+10&&Math.abs(c-s.y)<=s.h/2+10&&(Ma(),o("click",l)),!0):!1,r.draw=a=>{if(!r.on){let y=1-ot((a-r.closeT)/.2);y>.01&&Tt("black",0,0,{w:i,h:e,a:.55*y});return}let c=a-r.t0,l=ot(c/.25),u=bs((c-.1)/.45),h=bs((c-.3)/.45);Tt("black",0,0,{w:i,h:e,a:.55*l}),u>.01&&Tt("logoBig",i/2,e*.4,{s:u}),h>.01&&Tt("btnEnd",s.x,s.y,{s:h*(1+.05*Math.sin(c*6))});let f=Math.max(0,n-c),d=Math.min(Math.ceil(n),Math.max(1,Math.ceil(f))),p=ot((c-.3)/.3);Tt("midTip"+d,i/2,e*.65,{a:p})},r}var Nt=null,V0=null,oo=null,G0=null,rm={},lo=null,wa=null,ao=null,Ky=!1,k0={},H0=i=>new Promise((e,t)=>{try{let n=Nt.decodeAudioData(i,e,t);n&&n.then&&n.then(e,t)}catch(n){t(n)}}),sm=5e3,eu=null,om=!1;function am(i="assets/audio/"){let e=Zy(i).catch(t=>console.warn("audio",t));return Promise.race([e,new Promise(t=>setTimeout(()=>{oo||console.warn("[flow] audio not ready after "+sm+"ms"),t()},sm))])}async function Zy(i){if(Nt=Fp(),!!Nt){lo=Nt.createGain(),lo.gain.value=.9,lo.connect(Nt.destination);try{ao=await Hc(i+"audio.json"),rm=ao.clips;let[e,t,n]=await Promise.all([Ys(i+"sfx.mp3"),Ys(i+"bgm.mp3"),Ys(i+"endcard.mp3")]);await Promise.all([H0(e).then(s=>{V0=s}),H0(t).then(s=>{oo=s,eu&&W0(eu)}),H0(n).then(s=>{G0=s})].map(s=>s.catch(r=>console.warn("audio decode",r))))}catch(e){console.warn("audio load",e)}Vc(()=>{try{Nt.resume&&Nt.resume()}catch(e){}},()=>{try{Nt.suspend&&Nt.suspend()}catch(e){}})}}function lm(){try{Nt&&Nt.state==="suspended"&&Nt.resume()}catch(i){}}function Jn(i,{vol:e=1,gap:t=.04,rate:n=1}={}){if(!Nt||!V0||Ky)return;let s=rm[i];if(!s)return;let r=Nt.currentTime;if(!(k0[i]!==void 0&&r-k0[i]<t)){k0[i]=r;try{let o=Nt.createBufferSource();o.buffer=V0,o.playbackRate.value=n;let a=Nt.createGain();a.gain.value=e,o.connect(a),a.connect(lo),o.start(0,s[0],s[1])}catch(o){}}}function W0(i=.42){if(!om){if(Nt&&!oo){eu=i;return}if(!(!Nt||!oo||wa))try{let e=Nt.createBufferSource();e.buffer=oo,e.loop=!0,ao&&ao.loop&&(e.loopStart=ao.loop[0],e.loopEnd=Math.min(oo.duration,ao.loop[1]));let t=Nt.createGain();t.gain.value=i,e.connect(t),t.connect(lo),e.start(0),wa={s:e,g:t}}catch(e){}}}function cm(){if(om=!0,eu=null,!!Nt){try{wa&&(wa.g.gain.setTargetAtTime(0,Nt.currentTime,.15),wa.s.stop(Nt.currentTime+.8))}catch(i){}try{if(G0){let i=Nt.createBufferSource();i.buffer=G0;let e=Nt.createGain();e.gain.value=.8,i.connect(e),e.connect(lo),i.start(0)}}catch(i){}}}function um({T:i,GM:e,world:t,stage:n}){let s=At?GameGlobal:window,r=zc(),o=tm(),a=+(Xs.speed||1),c=+(Xs.zoom||1),l={touching:!1,lastTouch:0,relT:0,firstTouch:1/0,auto:!1,autoT:0,ended:!1,endT:1/0,jumped:!1,joy:null},u={x:44,y:0,w:268,h:82},h=ya(),f=()=>(ya()-h)/1e3,d,p,y,g,m,_=!1,w=!1,M=0,T=0,b=0,A=-1,x=0,E=.05,L=0,O=1,z=[0,0,0],P=0,I=s.__dbg={UI:ba,GM:e,world:t,flow:l,T:i,mid:()=>m,paused:!1,look:null,st:()=>({coverA:O,readyT:A,ready:_,progress:E,shown:L,gameT:b,frames:M,fps:x})},U=[];At&&wx.onError&&wx.onError(le=>U.push(String(le.message||le).slice(0,300)));let W=$y(t,I,U,r.platform);async function H(){var ce;jt(1001),{W:d,H:p}=t.initRenderer();let le=p/r.h;g=Math.max(34,r.safeTop*le+10),y={W:d,H:p,hudY:Math.max(92,(((ce=r.menu)==null?void 0:ce.bottom)||0)*le+48),flow:l};let[X,J,re]=await Promise.all([qs("assets/ui/logo.png"),qs("assets/ui/cover.jpg"),n.atlas()]),{LOGO:ge}=r0({W:d,H:p,logo:X,coverImg:J,renderer:t.renderer,...re});u.y=g+ge.h+10,m=im({W:d,H:p,at:i.mid,dur:i.midDur}),Qp(Be=>{E=Math.max(E,.08+Be*.82)}),Qh(ke),await Promise.all([n.build(),am()]),!w&&(se(0,!0),t.renderer.compile(t.scene,t.camera),Up(j,V,Be=>{Be.id===o.id&&G()}),Vc(()=>{T=f()},G),E=1,_=!0,W0())}function j(le){lm();let X=le.x*d/r.w,J=le.y*p/r.h;if(!m.touch(X,J,f())){if(l.ended){b-l.endT>.5&&Ma();return}if(X>=u.x-10&&X<=u.x+u.w+10&&J>=u.y-10&&J<=u.y+u.h+10){Ma();return}o.id===null&&(o.start(le.id,X,J),l.touching=!0,l.auto=!1,l.firstTouch===1/0&&(l.firstTouch=b,jt(1004),jt(2001)))}}function V(le){le.id===o.id&&o.move(le.x*d/r.w,le.y*p/r.h,t.inputAxes)}function G(){l.touching&&(l.lastTouch=l.relT=b),o.reset(),l.touching=!1,l.joy=null,e.input.vx=e.input.vz=0}function Z(le){if(l.jumped)return;if(Op(le),l.ended){le-l.endT>=i.endJump&&(l.jumped=!0,console.log("[flow] jump t="+le.toFixed(1)),n0());return}if(le>=Math.min(e.G.endAt,i.cap)){l.ended=e.G.ended=!0,l.endT=le,e.input.active=!1,G(),console.log("[flow] end t="+le.toFixed(1)+" served="+e.G.served+" fps~"+(M/Math.max(1,le)).toFixed(0)),jt(1011),jt(1013),cm(),t0();return}let X=l.firstTouch!==1/0;l.touching?(l.auto=!1,l.lastTouch=l.relT=le):l.auto||(X&&le-l.relT<i.busyMax&&e.busy(le)&&(l.lastTouch=le),le-l.lastTouch>=(X?i.idle:i.start)&&(X&&(l.autoT=le),l.auto=!0,console.log("[flow] auto t="+le.toFixed(2)))),l.joy=l.touching?o:null,e.input.active=!l.auto,e.input.vx=l.touching?o.vx:0,e.input.vz=l.touching?o.vz:0}function se(le,X=!1){var dt;let J=I.look||e.heroFocus(),re=X?1:1-Math.exp(-le*(l.auto?4.5:16));for(let De=0;De<3;De++)z[De]=An(z[De],J[De],re);let ge=((dt=J[3])!=null?dt:t.VIEW_M)*c;P=X?ge:An(P,ge,1-Math.exp(-le*2.2));let[ce,Be]=t.bigPx(...z);t.setView(ce,Be,P)}function oe(le){if(a0(),_&&O<1){if(n.draw(Math.min(b,l.endT),y),!m.on&&!l.ended){if(l.joy)Tt("joyBase",o.x,o.y),Tt("joyKnob",o.x+o.dx,o.y+o.dy);else if(l.auto||l.firstTouch===1/0){let X=ot((b-l.autoT)/.3),J=d/2,re=p-510;Tt("tutLine",J,re,{a:X}),Tt("hand",J+Math.sin(b/1.6*Math.PI*2)*202.5,re+24,{a:X}),Tt("tutText",J,re+202.5,{a:X})}}if(Tt("logo",28,g),Tt("btnTop",u.x+u.w/2,u.y+u.h/2,{s:l.ended?1:1+.05*Math.sin(b*6)}),l.ended){let X=b-l.endT,J=bs((X-.1)/.45),re=bs((X-.3)/.45);Tt("black",0,0,{w:d,h:p,a:.55*ot(X/.25)}),J>.01&&Tt("logoBig",d/2,p*.4,{s:J}),re>.01&&Tt("btnEnd",d/2,p*.55,{s:re*(1+.05*Math.sin(X*6))})}m.draw(le)}o0(O),O>.003&&(L=E===1?1:An(L,Math.min(.97,E+.12),L<E?.18:.015),Jy(d,p,le,O,L)),At||(s.__nq=s0()),l0()}function ke(){var X,J;if(w)return;Qh(ke);let le=f();if(!_)t.renderer.setRenderTarget(null),t.renderer.clear(),le>25&&Ne("timeout");else{if(A<0){T=A=le,jt(1003);let{canvas:ce,renderer:Be}=t;console.log("[flow] first frame load="+le.toFixed(2)+"s canvas="+ce.width+"x"+ce.height+" webgl2="+Be.capabilities.isWebGL2),(X=s.__ready)==null||X.call(s)}O=1-ot((le-A-.15)/.5);let re=Math.max(0,le-T);T=le,re>0&&(x=An(x,1/re,.05));let ge=I.paused||m.on?0:Math.min(.5,re)*a;for(;ge>1e-4;){let ce=ge<.041666666666666664?ge:.03333333333333333;if(ge-=ce,b=Math.min(b+ce,l.ended?i.cap+i.endJump:i.cap),Z(b),m.check(b,le,l.ended||e.G.endAt<1/0)){G();break}l.ended||(t.U.uTime.value=b,e.update(b,ce,l.auto),se(ce))}I.paused&&I.look&&se(0,!0),m.update(le),(J=n.beforeRender)==null||J.call(n,Math.min(b,l.endT),z,P),t.render([z[0],z[2]]),M++}if(oe(le),_&&W(le,d,p),!At&&s.__cap){let re=s.__cap;s.__cap=null,re(t.canvas.toDataURL("image/jpeg",.88))}}function Ne(le){w=!0,console.error("playable fail:",le),At&&n0()}H().catch(Ne)}function Jy(i,e,t,n,s){for(let c=0;c<28;c++){let l=Zn(c*3.1)*i,u=.08+Zn(c*5.7)*.08,h=(t*u+Zn(c*1.7))%1.05*e;Tt("snow",l+Math.sin(t*2.4+c)*9,h,{s:.25+Zn(c*9.3)*.5,a:n*(.35+Zn(c)*.5)})}Tt("logoLoad",i/2,e*.31,{a:n,s:1+.04*Math.sin(t*2.4)});let r=i*.17,o=e*.52,a=Math.floor(s*100);Tt("barBg",r,o,{w:i*.66,h:16,a:n}),Tt("barFill",r,o,{w:Math.max(2,i*.66*s),h:16,a:n}),Tt("loading",i/2-60,o+52,{a:n}),Sa(a,i/2+46,o+52,{set:"p",align:"left",a:n}),Tt("pct",i/2+62+String(a).length*22,o+52,{a:n})}function $y(i,e,t,n){let s,r,o,a,c=-1;return(l,u,h)=>{var f;if(!(Xs.debug!=="1"&&!(n==="devtools"&&t.length))){if(!s){s=es(512,256),a=new St(s),a.colorSpace=ft;let d=new tt(new zt(2,2),new Bt({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));d.frustumCulled=!1,d.scale.set(.46,.115*(u/h)/.5625,1),d.position.set(-.52,-.46,0),r=new ii,r.add(d),o=new On(-1,1,1,-1,-1,1)}if(l-c>.5){c=l;let{GM:d,flow:p}=e,{gameT:y,fps:g}=e.st(),{G:m}=d,_=s.getContext("2d");_.clearRect(0,0,512,256),_.fillStyle="rgba(0,0,0,0.55)",_.fillRect(0,0,512,256),_.font="20px monospace",_.fillStyle="#9f9",_.fillText("t="+y.toFixed(1)+" fps="+g.toFixed(0)+" auto="+ +p.auto+" end="+ +p.ended,8,26),_.fillText("unl="+Object.keys(m.unlocked||{}).join("+"),8,50),_.fillText("served="+m.served+" target="+((f=m.target)==null?void 0:f.kind),8,74),_.fillStyle="#f88",t.slice(-5).forEach((w,M)=>_.fillText(w.slice(0,44),8,105+M*30)),a.needsUpdate=!0}i.renderer.render(r,o)}}}var ct={start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,mid:60,midDur:5,endAfter:2.4,cap:115,endJump:5,speed:8.28,stride:1.79,billDisplay:34,payGap:.033,unit:10,volley:.1,spread:[-19,-9.5,0,9.5,19],swimSpeed:4.3,crewDamage:.2,customers:392,lanes:4,school:56,spacing:5.85,maxStock:24,maxFood:90,carry:25},co=2.3,tu=co-ct.spacing*ct.school/ct.lanes,$s={feeder:{model:"Feeder",x:10.228,z:-10.373,dx:1,dz:0,length:6.368,load:.54,drop:4.02,speed:7.3,gap:.58},dispatch:{model:"Dispatch",x:17.484,z:-15.526,dx:0,dz:-1,length:8.664,load:1.04,drop:6.22,speed:12.5,gap:.17}},X0=[1.5,-12.3],Ts=[9.28,-7.06],Ea=[14.52,-10.11],Aa=[14.21,-15.66],nu=[17.6,-20.86],ws=[{kind:"pair",p:[7.34,-20.97],price:10,icon:"Training"},{kind:"squad",p:[7.34,-20.97],price:10,icon:"Training"},{kind:"feeder",p:[13.25,-10.35],price:50,icon:"Transfer"},{kind:"dispatch",p:[17.98,-20.94],price:50,icon:"Serving"},{kind:"gate",p:[25.18,-10.27],price:50,icon:"Unlock"},{kind:"stove",p:[33.67,-10.26],price:10,icon:"Annex"}],hm=[.76,35.1,-24.2,1.45],fm=[[-2,7,-25,-18.79],[-2,3.28,-1,3],[15.7,21.03,-13.96,-6.02],[13.9,21.42,-26,-21.26],[27.67,30,-25,-13.05],[27.67,30,-7.81,3]],uo=(i,e)=>i<6.6&&e<-.1&&e>-19?0:-.18;var j0={};To(j0,{G:()=>C,busy:()=>Qy,catchSlot:()=>Ra,dish:()=>fo,engine:()=>Ft,h:()=>Rt,hands:()=>Ca,heroFocus:()=>u3,input:()=>J0,stack:()=>po,state:()=>e3,update:()=>l3});var _i=1e-7,iu=(i,e,t)=>t.some(([n,s,r,o])=>i>n+_i&&i<s-_i&&e>r+_i&&e<o-_i);function q0([i,e],t,n){if(i=Kn(i,n[0],n[1]),e=Kn(e,n[2],n[3]),!iu(i,e,t))return[i,e];let s=[i],r=[e];for(let[c,l,u,h]of t)s.push(c,l),r.push(u,h);let o=1/0,a;for(let c of s)for(let l of r){if(c<n[0]||c>n[1]||l<n[2]||l>n[3]||iu(c,l,t))continue;let u=(c-i)**2+(l-e)**2;u<o&&(o=u,a=[c,l])}return a}function pm([i,e],t,n,s){let r=1,o=-1;for(let[a,c,l,u]of s){if(!t&&(i<=a+_i||i>=c-_i)||!n&&(e<=l+_i||e>=u-_i))continue;let h=t?((t>0?a:c)-i)/t:-1/0,f=n?((n>0?l:u)-e)/n:-1/0,d=Math.max(h,f,0);if(d>=r-_i)continue;let p=t?((t>0?c:a)-i)/t:1/0,y=n?((n>0?u:l)-e)/n:1/0;d>=Math.min(p,y)-_i||(r=d,o=h>f?0:1)}return o<0?null:{t:r,axis:o}}function Y0(i,e,t,n,s){iu(i[0],i[1],n)&&([i[0],i[1]]=q0(i,n,s)),e=Kn(i[0]+e,s[0],s[1])-i[0],t=Kn(i[1]+t,s[2],s[3])-i[1];for(let r=0;r<2&&(e||t);r++){let o=pm(i,e,t,n),a=o?o.t:1;if(i[0]+=e*a,i[1]+=t*a,!o)break;e=o.axis===0?0:e*(1-a),t=o.axis===1?0:t*(1-a)}}var mm=(i,e,t)=>!pm(i,e[0]-i[0],e[1]-i[1],t);function dm(i,e,t,n,s){let r=[i,e];for(let[u,h,f,d]of t)for(let p of[u-s,h+s])for(let y of[f-s,d+s])p<n[0]||p>n[1]||y<n[2]||y>n[3]||iu(p,y,t)||r.push([p,y]);let o=r.map(()=>1/0),a=[],c=[];for(o[0]=0;;){let u=-1;for(let h=0;h<r.length;h++)!c[h]&&o[h]<(u<0?1/0:o[u])&&(u=h);if(u<0)return null;if(u===1)break;c[u]=!0;for(let h=1;h<r.length;h++){if(c[h])continue;let f=o[u]+Di(r[u],r[h]);f>=o[h]||!mm(r[u],r[h],t)||(o[h]=f,a[h]=u)}}let l=[];for(let u=1;u!==0;u=a[u])l.unshift(r[u]);return l}function gm(i,e,t,n){let s=q0(i,t,n),r=q0(e,t,n),o=mm(s,r,t)?[r]:dm(s,r,t,n,.1)||dm(s,r,t,n,0)||[s];return Di(i,s)>_i&&o.unshift(s),o}function xm(i,e,t,n){let s=0,r=0,o=Array.from({length:e},(l,u)=>i.slot(u)),a=()=>o[Math.min(i.n,e-1)]();function c(l){r--,i.n<e?i.put(l):(s++,l.kill()),n()}return{get n(){return i.n+s},get pending(){return r},receive(l,u){for(let h=0;h<u;h++)r++,t(l,{pop:!0}).goto(a,.24+h*.05,.85,c)},pop(){if(!s)return i.pop();s--;let l=i.items[i.n-1];return t(l.p,{ry:l.ry})}}}var jy=(i,e)=>[i[0],e,i[1]];function K0(i,e,t,n=0){let s=Math.sin(i.heading),r=Math.cos(i.heading);return[i.p[0]+s*e+r*n,t,i.p[1]+r*e-s*n]}function su(i,e,t,n=18){let s=ro(e-i)*(1-Math.exp(-n*t));return i+Kn(s,-12*t,12*t)}function _m(i,e,t){let n=ro(i+(e<0?Math.PI:0)),s=2.04,r=n/s;if(Math.abs(r)>=1)return{z:(Math.sign(n)*Math.PI-n)/t,lift:0,pitch:0};let o=Math.PI/(2*s),a=(1-r*r)**2;return{z:n*(o*(3-r*r)-1)/t,lift:a*(1-.65*r),pitch:a*(.54-1.26*r)}}function vm(i,e,t,n){let s={p:t.slice(),heading:0,run:0,phase:0,actT:-100,waitT:-100,wait:!1,path:[]},r=s.motion={pace:0,drive:0,turn:0,hold:0,weight:0,reach:0,dip:0,lift:0,sway:0},o={active:!0,vx:0,vz:0},a={hero:s,t:0,served:0,endAt:1/0,ended:!1,step:0,due:e[0].price,unlocked:{},flights:[],target:null,spent:0,income:0,paidAt:-1},c=()=>{s.actT=a.t},l=w=>w-s.actT<i.busyGap||s.wait&&w-s.waitT<i.busyWait;function u(w){w&&!s.wait&&(s.waitT=a.t),s.wait=!!w}function h(w,M){return{kind:w,p:[...M],kill(){this.dead=!0},goto(T,b,A,x){return Object.assign(this,{to:T,start:this.p.slice(),duration:b,height:A,done:x,age:0}),a.flights.push(this),this}}}function f(w,M,T,b,A,x){return h(w,M).goto(typeof T=="function"?T:()=>T,b,A,x)}let d={items:[],get n(){return this.items.length},slot:w=>()=>n(s,w),put(w){this.items.push(w)},pop(){return this.items.pop()}};s.cash=xm(d,i.billDisplay,w=>h("bill",w),()=>{c(),Jn("coin",{vol:.67,gap:.07})});function p(w,M){a.income+=M,s.cash.receive(w,M)}function y(w,M){var T;a.t=w;for(let b=a.flights.length-1;b>=0;b--){let A=a.flights[b],x=Math.min(1,(A.age+=M)/A.duration),E=A.to();for(let L=0;L<3;L++)A.p[L]=An(A.start[L],E[L],x);A.p[1]+=4*x*(1-x)*A.height,x===1&&(a.flights.splice(b,1),(T=A.done)==null||T.call(A,A))}}function g(w,M,T){var x;let b=s,A=ro(b.heading-((x=r.heading)!=null?x:b.heading));r.heading=b.heading,r.turn=Js(r.turn,Kn(A/(w*9),-1,1),13,w),r.pace=Js(r.pace,b.run,21,w),r.drive=Js(r.drive,r.pace,12,w),r.hold=Js(r.hold,+!!M,M?23:14,w),r.weight=Js(r.weight,r.hold,11,w),r.reach=Js(r.reach,T,T>r.reach?19:12,w),r.dip=Math.max(0,r.drive-r.pace)+.85*Math.max(0,r.hold-r.weight),r.lift=r.pace*(.15+.85*Math.sin(b.phase-.16)**2)-r.dip,r.sway=r.pace*Math.sin(b.phase-.4)-r.turn,d.items.forEach((E,L)=>E.p=n(b,L))}function m(w,M,T){var A;let b=e[a.step];if(!b||!w){a.payTime=0;return}if(a.payTime=(a.payTime||0)-M,!s.cash.n){a.payTime=0;return}for(;a.payTime<=0&&s.cash.n&&a.due>0;)a.payTime+=i.payGap,s.cash.pop().goto(()=>jy(b.p,.12),.2,.55,x=>x.kill()),a.spent++,a.due--,a.paidAt=a.t,c(),Jn("pay",{gap:.055,vol:.66});a.due||(a.unlocked[b.kind]=a.t,console.log("[flow] unlock "+b.kind+" t="+a.t.toFixed(2)),jt(Math.min(1010,1008+a.step)),jt(2010+a.step),Jn("unlock"),a.step++,a.due=((A=e[a.step])==null?void 0:A.price)||0,a.step===e.length&&(a.endAt=a.t+i.endAfter),T(b))}function _(w,M,T,b,A){var O;a.target=T;let x=s,E=x.p.slice();if(x.path=T?gm(x.p,T.p,b,A):[],!M)nm(x,o,i.speed,w,(z,P,I,U)=>Y0(z.p,P*U,I*U,b,A));else if(x.path.length){let z=x.path[0],P=Di(x.p,z);if(P>(x.path.length>1?.001:(O=T.stop)!=null?O:.07)){let I=z[0]-x.p[0],U=z[1]-x.p[1],W=Math.min(1,i.speed*w/P);x.heading=su(x.heading,Math.atan2(I,U),w,21),Y0(x.p,I*W,U*W,b,A)}}let L=Di(E,x.p);x.run=Math.min(1,L/(i.speed*w)),x.phase+=L*i.stride}return{G:a,hero:s,input:o,bills:d,act:c,busy:l,wait:u,fly:f,earn:p,pay:m,move:_,tick:y,animate:g}}var Ft=vm(ct,ws,[1.57,-13.42],(i,e)=>K0(i,-1.42,uo(...i.p)+1.03+e*.403+.1*i.motion.lift,.04*i.motion.sway)),{G:C,hero:Rt,input:J0,busy:Qy}=Ft,e3=()=>C;Rt.heading=-Math.PI*.725;Rt.shotAt=-20;Object.assign(Rt.motion,{aim:1,upper:-2.24});var ru=Array.from({length:ct.school},(i,e)=>({id:e,lane:e%ct.lanes,z:1-e*ct.spacing/ct.lanes,life:0,hit:-10,caught:!1}));function Sm(i){let e=i.id+i.life++*ct.school;i.big=Zn(e+8)>.73,i.hp=i.big?22:15,i.caught=!1,i.speed=ct.swimSpeed*(.94+.041*i.lane),i.x=i.center=-2.48-i.lane*3.13+.59*(Zn(e*3)-.5),i.hit=-100}ru.forEach(i=>Sm(i));Object.assign(C,{shoal:ru,cargo:[],bolts:[],shots:0,volleys:0,kills:0,hits:0,crew:[],raw:0,fish:0,lifting:0,drawAt:0,plating:0,food:0,tray:0,plateFlight:0,rawFlight:0,feeding:0,cut:0,portions:0,selling:0,handoffs:Array(15).fill(-10),lastSale:-20,cutAt:-20,nextShot:0,sellTime:0,loadTime:0,feedTime:0,readyAt:0,recruit:[],passAt:-10,boardAt:1/0});var Rn=(i,e)=>Di(Rt.p,i)<e,bm=()=>Rt.p[0]<4.85&&Rt.p[1]<-.25&&Rt.p[1]>-18.96,ho=()=>Rt.cash.n+Rt.cash.pending,$0=()=>ho()+C.selling>=C.due,Z0=[17.71,1.95,-10.08],po=i=>[8.18+1.66*(i%2),.41+Math.floor(i/2)*1.23,-10.31],fo=i=>[15.89+i%3*1.67,.11+Math.floor(i/3)*.47,-15.63];function Tm(i,e,t){let n=Rt.motion;return K0(Rt,i+.22*n.reach,e+.115*n.lift+.18*n.reach,.052*n.sway-.007*t*n.turn)}var Ra=i=>Tm(1.66,1.87+i*1.22,i),Ca=i=>Tm(1.56,1.77+i*.47,i),t3=i=>[15.96+i%3*1.66,1.82,-22.87],n3=()=>{let i=ws[C.step];return i?C.fish||C.lifting?{kind:"chop",p:Ea}:C.tray||C.plateFlight?{kind:"serve",p:nu}:$0()||C.unlocked.dispatch||C.paying&&ho()?{kind:"tile",p:i.p}:C.food||C.portions||C.plating||C.feeding||C.unlocked.feeder?{kind:"plate",p:Aa}:C.raw||C.rawFlight||C.crew.length?{kind:"cut",p:Ts}:{kind:"fish",p:X0}:null};function ym(i,e){let[t,n]=i.p,s=Math.sin(e*4.6)*.082;for(let r of ct.spread){let o=r*Math.PI/180+s;C.bolts.push({x:t-1.63,z:n,vx:-Math.cos(o)*42,vz:Math.sin(o)*42,yaw:o-Math.PI/2,age:0,y:1.48,damage:i===Rt?1:ct.crewDamage})}C.shots+=ct.spread.length,C.volleys++,i.shotAt=e,Jn("arrow",{gap:.093,rate:1.35,vol:.41}),jt(2021)}function i3(i,e,t){if(i.hit=e,C.hits++,C.raw+C.rawFlight>=ct.maxStock||(i.hp-=t,i.hp>0))return;let n=[i.x,.31,i.z];C.kills++,Jn("fish",{gap:.17,vol:.59}),jt(2022),i.caught=!0;let s=C.raw+C.rawFlight++;Ft.fly("fish",n,()=>po(Math.min(C.raw,s)),.57,4.17,()=>{C.rawFlight--,C.raw++,Jn("drop",{vol:.54}),Rn(Ts,3)&&Ft.act()})}function s3(i,e){for(let n of ru)n.z+=e*n.speed*(1+.069*C.crew.length),n.z>co&&(n.z=tu+(n.z-co),Sm(n)),n.x=n.center+.42*Math.sin(n.id*23.7+i*1.27);let t=!C.crew.length&&C.raw+C.rawFlight<4;C.aim=bm()&&!C.tray&&!C.fish&&!C.lifting&&(!C.auto||t),C.aim?(Rt.run||(Rt.heading=su(Rt.heading,-2.24,e,19)),C.started&&i+1e-7>=C.nextShot&&(ym(Rt,i),C.nextShot=Math.max(i-e,C.nextShot)+ct.volley)):C.nextShot=i;for(let n of C.crew){let s=Kn((i-n.begin)/n.duration,0,1),r=n.p[0],o=n.p[1];n.p[0]=5.21+(1.05-5.21)*Math.min(1,s*1.52),n.p[1]=-20.76+(20.76-n.z)*s,n.travel+=Math.hypot(n.p[0]-r,n.p[1]-o),s===1&&i>=n.nextShot&&(ym(n,i),n.nextShot=Math.max(i-e,n.nextShot)+ct.volley)}C.bolts=C.bolts.filter(n=>{let s=n.x;if(n.x+=n.vx*e,n.z+=n.vz*e,n.age+=e,n.y=Math.max(.23,1.48-n.age*4.6),n.x<-15||n.z>2.5||n.z<-26)return!1;for(let r of ru){let o=r.big?1.05:.75;if(r.caught||r.z>1.25||r.x<n.x-o||r.x>s+o)continue;let a=n.z+(r.x-n.x)*n.vz/n.vx;if(!(Math.abs(a-r.z)>(r.big?2.94:1.96)))return i3(r,i,n.damage),!1}return!0})}function wm(i,e,t,n,s){let r=$s[i],o=i==="feeder",a=o?po(e):fo(e),c=o?.26:.195,l=(r.drop-r.load)/r.speed,u=c;o&&(C.boardAt=C.t+c+l+u),C.cargo.push({key:i,column:e,start:a,finish:t,done:s,layer:n,at:C.t,rise:c,ride:l,exit:u,p:a.slice(),on:0})}function r3(i){for(let e=C.cargo.length-1;e>=0;e--){let t=C.cargo[e],n=$s[t.key],s=i-t.at-t.rise;if(s>=t.ride+t.exit){C.cargo.splice(e,1),t.done();continue}let r=n.load+n.speed*Kn(s,0,t.ride),o=n.x+n.dx*r,a=n.z+n.dz*r,c=t.key==="feeder"?.694:.4+.47*t.layer,l=s<0?t.start:t.finish,u=s<0?ot(-s/t.rise):ot((s-t.ride)/t.exit);t.on=1-u,t.p[0]=An(o,l[0],u),t.p[1]=An(c,l[1],u)+4*u*(1-u)*(s<0?.24:1.04),t.p[2]=An(a,l[2],u)}}function Mm(i,e){let t=C.served+C.selling,n=t3(t),s=[14.86+t%5*1.41,2.78,-25.04-Math.floor(t%15/5)*1.54];C.selling++;let r=()=>{Ft.fly("dish",n,s,.29,2,()=>{C.selling--,C.served++,C.lastSale=C.t,C.handoffs[t%15]=C.t,Ft.earn(s,1),Jn("sell",{gap:.092,vol:.67}),jt(2023)})};i?(C.passAt=C.t,Ft.fly("dish",i,n,.18,1.4,r)):wm("dispatch",--C.food%3,n,e,r)}function o3(i,e){var f,d;let t=C.unlocked.feeder,n=C.unlocked.dispatch,s=Rn(Ea,1.96),r=ct.maxFood-C.food-C.portions-C.plating-C.feeding*5,o=C.auto?Math.min(5,Math.ceil((C.due-ho()-C.selling)/5)):5;if((Rn(Ts,1.77)||Rn([8.98,-10.31],2.77))&&(!C.auto||Rn(Ts,1.73)&&((f=C.target)==null?void 0:f.kind)==="cut")&&!t&&C.raw&&!C.tray&&!C.plateFlight&&C.fish+C.lifting<o&&i>=C.drawAt&&r>=5*(C.fish+C.lifting+1)){C.drawAt=i+.102;let p=C.fish+C.lifting++;Ft.fly("pickup",po(--C.raw),()=>Ra(p),.17,1.32,()=>{C.lifting--,C.fish++,Ft.act(),Jn("pickup",{vol:.65})}),Ft.act()}let c=s&&C.fish&&!C.lifting;if((c||t&&C.raw)&&i>=C.feedTime&&r>=5){C.feedTime=i+(t?$s.feeder.gap:.51),C.feeding++;let p=()=>{C.feeding--,C.cut++,C.cutAt=C.t,C.portions+=5,Jn("chop",{vol:.65})};c?(C.passAt=i,C.boardAt=i+.31,Ft.fly("fish",Ra(--C.fish),Z0,.31,1.07,p)):wm("feeder",--C.raw%2,Z0,0,p),s&&Ft.act()}if(C.portions&&i>=C.readyAt&&i-C.cutAt>.092){C.portions--,C.readyAt=i+.086;let p=C.food+C.plating++;Ft.fly("slice",Z0,()=>fo(Math.min(C.food,p)),.23,1.28,()=>{C.plating--,C.food++}),Jn("cut",{gap:.132,vol:.47})}let l=(Rn(Aa,1.82)||Rn([17.45,-15.55],2.86))&&!n&&!C.fish&&!C.lifting,u=Math.min(ct.carry,Math.max(0,C.due-ho()-C.selling)),h=C.auto?u:ct.carry;if(l&&i>=C.loadTime&&C.food&&C.tray+C.plateFlight<h&&(!C.auto||((d=C.target)==null?void 0:d.kind)==="plate")){C.loadTime=i+.064;let p=fo(--C.food),y=C.tray+C.plateFlight++;Ft.fly("dish",p,()=>Ca(Math.min(y,C.tray)),.184,1.53,()=>{C.plateFlight--,C.tray++,Ft.act(),Jn("pickup",{gap:.086,vol:.56})}),Ft.act()}if(Rn(nu,2.11)&&C.tray&&!C.plateFlight)for(C.sellTime-=e;C.sellTime<=0&&C.tray;)C.sellTime+=.049,Mm(Ca(--C.tray)),Ft.act();else if(n&&C.food){if(C.sellTime-=e,C.sellTime<=0){C.sellTime+=$s.dispatch.gap;for(let p=0;p<2&&C.food;p++)Mm(null,p)}}else C.sellTime=0}function a3(i){if(C.paying=!1,i.kind==="feeder"&&(C.feedTime=C.t+.04),i.kind!=="pair"&&i.kind!=="squad")return;let e=i.kind==="pair"?2:4;for(let t=0;t<e;t++){let n=5-C.crew.length,s=C.t+t*.53,r=.61+.16*(5-n);C.crew.push({p:[5.21,-20.76],begin:s,duration:r,travel:0,z:2.24+2.856*n,nextShot:s+r,shotAt:-1}),C.recruit.push(s*60)}}function l3(i,e,t){C.auto=t,Ft.tick(i,e),r3(i),(t||J0.vx||J0.vz)&&(C.started=!0);let n=n3(),s=bm()&&!C.crew.length&&C.raw+C.rawFlight<4&&!C.fish&&!C.lifting&&!C.tray&&!C.food&&!C.portions&&!$0(),r=Rn(Aa,1.82)&&!C.fish&&!C.lifting&&!C.unlocked.dispatch&&C.tray+C.plateFlight<Math.min(ct.carry,C.due-ho()-C.selling)&&(C.food||C.plating||C.portions||C.feeding||C.unlocked.feeder);s&&C.started&&(n={kind:"fish",p:X0}),r&&(n={kind:"plate",p:Aa}),Rn(Ts,1.77)&&!C.unlocked.feeder&&!C.tray&&!$0()&&(C.raw||C.rawFlight)&&C.fish+C.lifting<Math.min(5,Math.ceil((C.due-ho()-C.selling)/5))&&C.food+C.plating+C.portions+5*(C.feeding+C.fish+C.lifting)<ct.maxFood-4&&(n={kind:"cut",p:Ts});let o=[...hm];C.unlocked.gate||(o[1]=27.5);let a=fm.slice();C.raw&&a.push([6.87,11.14,-13.18,-7.53]),C.food&&a.push([14.59,20.43,-17.11,-14.02]),Ft.move(e,t,n,a,o),!Rt.run&&C.fish&&Rn(Ea,1.96)&&(Rt.heading=su(Rt.heading,Math.PI/2,e,14)),s3(i,e),o3(i,e);let c=ws[C.step],l=c&&Rn(c.p,1.68);l&&Rt.cash.n&&!C.fish&&!C.lifting&&(!t||(n==null?void 0:n.kind)==="tile")&&(C.paying=!0),Ft.pay(l&&!C.fish&&!C.lifting&&(!t||(n==null?void 0:n.kind)==="tile"),e,a3),Ft.wait(s||r||c3()||Rn(Ts,2.15)&&(C.rawFlight||C.feeding||C.crew.length)||Rn(nu,2.11)&&(C.selling||Rt.cash.pending)||l&&Rt.cash.pending);let u=C.plateFlight||C.lifting,h=i-C.passAt<.11;Ft.animate(e,h||u||C.tray||C.fish,h?1:u?.56:0);let f=Rt.motion;f.aim=Kn(f.aim+(C.aim?1:-1)*e/.235,0,1);let d=C.aim?-2.24:Rt.heading;f.upper=f.aim||C.aim?f.upper+Kn(ro(d-f.upper),-14*e,14*e):Rt.heading}function c3(){return Rn(Ea,1.96)&&(C.fish||C.feeding)||C.lifting||C.plateFlight}function u3(){let[i,e]=Rt.p;return C.unlocked.stove?[37.8,1.2,-13.7,25.9]:C.auto&&C.unlocked.dispatch&&!C.unlocked.gate?[18.83,1.45,-15.73,27.1]:i<6.6&&e>-19?[i-4.46,0,e-1.82,23.9]:C.unlocked.squad&&C.t-C.unlocked.squad<4.72?[1.5,0,-11.64,26.72]:[i,1.44,e-.46,24.3]}var Ua={};To(Ua,{U:()=>an,VIEW_M:()=>R3,animate:()=>ff,bigPx:()=>rf,camera:()=>Ut,canvas:()=>gn,initRenderer:()=>nf,inputAxes:()=>uf,render:()=>I3,renderer:()=>Qt,scene:()=>_n,setView:()=>C3,setup:()=>hf,toUI:()=>of});var La={};To(La,{BAKE_VP:()=>Am,GRADE_GLSL:()=>af,H:()=>lu,SUN:()=>tf,U:()=>an,VIEW_M:()=>h3,W:()=>au,WATER_Y:()=>Q0,bigPx:()=>rf,camera:()=>Ut,canvas:()=>gn,envMat:()=>Pa,envMesh:()=>ou,initCamera:()=>sf,initEnv:()=>m3,initLights:()=>g3,initRenderer:()=>nf,inputAxes:()=>Em,meta:()=>tn,realLook:()=>x3,render:()=>v3,renderer:()=>Qt,scene:()=>_n,setView:()=>f3,shadow:()=>xn,toUI:()=>of,view:()=>Ia});var Dt=i=>i<=-2.54?i:i<=5.904?-2.54+(i- -2.54)*1.25:i+2.1109999999999998,Q0=-.22,aT={plaza:[-4.565,4.174,-2.54,Dt(5.904)],walk:{yard:[-4.1,3.75,-2.15,6.8],gate:[-.3,1.32,-2.75,-2],pier:[-.38,1.42,-4.78,-2.55],pond:[-4,3.6,-13,-3.3]},pondRect:[-3.5,3.2,-11,-3.9],table:{x:-3.7,z:Dt(2.2),len:3.5,wid:1.2,top:.62},tableBlock:[-4.4,-3.05,Dt(2.2)-1.75,Dt(2.2)+1.75],intake:[-3.98,Dt(1.25)],cutSpot:[-3.38,Dt(2.28)],outStack:[[-3.98,Dt(2.6)],[-3.98,Dt(3.42)]],chef:[-2.78,Dt(2.28)],dropSpot:[-2.5,Dt(1.25)],pickSpot:[-2.5,Dt(3.6)-.35],counter:{x0:-1.233,x1:1.901,z:Dt(5.486),top:.78},stand:[-.2,1.55,Dt(4.121),Dt(4.892)],front:[[-.55,Dt(6.36)],[.45,Dt(6.36)],[1.45,Dt(6.36)]],crowd:{x0:-4.1,x1:3.7,z0:Dt(6.85),z1:Dt(15)},pads:{hire:{c:[-1.687,Dt(-1.548)],price:200,icon:"worker"},belt:{c:[-3.32,Dt(-.264)],price:200,icon:"conv"},staff:{c:[2.901,Dt(1.762)],price:400,icon:"staff"}},frame:[-3.3,Dt(-1.75)],belt:[[-3.72,Dt(-1.08)],[-3.72,Dt(2.2)-1.75+.05]],start:[.6,1.2],gateX:.52};var Ui={};var Qt,_n,Ut,tn,au=1080,lu=1920,gn,an={uRes:{value:new Ge(1,1)},uTime:{value:0},uVig:{value:0},uGr:{value:new rt(...(Xs.gr||"1,1,1,1").split(",").map(Number))},uMS:{value:1},uMK:{value:1},uMT:{value:new N(1,1,1)}},tf=new N(Math.cos(Math.PI/3)*Math.cos(2.2602),Math.sin(Math.PI/3),Math.cos(Math.PI/3)*Math.sin(2.2602)).normalize();function nf(){gn=kc();let i=zc(),e=Math.min(i.dpr,2);gn.width=Math.round(i.w*e),gn.height=Math.round(i.h*e);let t={alpha:!1,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"},n=gn.getContext("webgl2",t);if(!n)throw new Error("WebGL2 \u4E0D\u53EF\u7528");return Qt=new Fc({canvas:gn,context:n,antialias:!0}),Qt.setPixelRatio(1),Qt.setSize(gn.width,gn.height,!1),Qt.outputColorSpace=ft,Qt.setClearColor(2765888,1),Qt.autoClear=!1,au=1080,lu=Math.round(1080*gn.height/gn.width),an.uRes.value.set(gn.width,gn.height),_n=new ii,{renderer:Qt,W:au,H:lu}}var js=null,Ia={cx:0,cy:0,w:0,h:0,zoom:1},Em;function sf(i){var n;tn=i,Em=Ui.mirror?{R:i.R.map(s=>-s),U:i.U}:i;let e=new N(...i.L),t=new N(...i.F);Ut=new Yt(i.fov,i.aspect,i.near,i.far),Ut.position.copy(e).addScaledVector(t,-i.D),Ut.up.set(0,1,0),Ut.lookAt(e),Ut.updateMatrixWorld(),js=Ut.clone(),js.updateProjectionMatrix(),js.updateMatrixWorld(),Am.multiplyMatrices(js.projectionMatrix,js.matrixWorldInverse),(n=Ui.mirror)==null||n.project(js)}var Am=new Fe,mo=new N;function rf(i,e,t,n=[0,0]){return mo.set(i,e,t).project(js),n[0]=(mo.x*.5+.5)*tn.fullW,n[1]=(.5-mo.y*.5)*tn.fullH,n}var h3=9.6;function f3(i,e,t){var c;let n=t*tn.ppm,s=n*gn.height/gn.width,r=i-n/2,o=e-s/2;r=Math.max(0,Math.min(tn.fullW-n,r)),o=Math.max(0,Math.min(tn.fullH-70-s,o)),Ia.cx=r+n/2,Ia.cy=o+s/2,Ia.w=n,Ia.h=s;let a=Ui.mirror?tn.fullW-r-n:r;Ut.setViewOffset(tn.fullW,tn.fullH,a,o,n,s),Ut.updateProjectionMatrix(),(c=Ui.mirror)==null||c.project(Ut),Pa.uniforms.uWin.value.set(Ui.mirror?1-r/tn.fullW:r/tn.fullW,o/tn.fullH,(Ui.mirror?-n:n)/tn.fullW,s/tn.fullH)}function of(i,e,t,n=[0,0]){return mo.set(i,e,t).project(Ut),n[0]=(mo.x*.5+.5)*au,n[1]=(.5-mo.y*.5)*lu,n}var af="vec3 grade_(vec3 c, vec4 g){ c = pow(max(c * g.x, 0.0), vec3(g.y)); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, g.z); return clamp((c - 0.5) * g.w + 0.5, 0.0, 1.0); }",d3="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",p3=`precision highp float;
uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tFlow; uniform sampler2D tSh;
uniform vec4 uWin; uniform vec2 uRes; uniform vec2 uNF; uniform float uTime;
uniform vec3 uCamPos; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform float uWm; uniform float uHm; uniform float uD;
uniform mat4 uShVP; uniform float uShOn; uniform vec3 uShCol; uniform float uVig; uniform vec2 uBig; uniform vec4 uGr;
${af}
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
}`,Pa,ou,xn={rt:null,cam:null,on:!0};function m3(i){let{col:e,dep:t,flow:n}=i;e.colorSpace=En,e.generateMipmaps=!0,e.minFilter=Wn,e.magFilter=Mt,e.anisotropy=4,e.needsUpdate=!0,t.colorSpace=En,t.generateMipmaps=!1,t.minFilter=t.magFilter=Lt,t.needsUpdate=!0,n.colorSpace=En,n.generateMipmaps=!1,n.minFilter=n.magFilter=Mt,n.needsUpdate=!0,xn.rt=new fn(1024,1024,{depthBuffer:!0}),xn.rt.depthTexture=new wi(1024,1024),xn.rt.depthTexture.type=Xn,xn.cam=new On(-13,13,13,-13,1,80);let s=tn,r=new N(...s.L),o=new N(...s.F);Pa=new it({vertexShader:d3,fragmentShader:p3,uniforms:{tCol:{value:e},tDep:{value:t},tFlow:{value:n},tSh:{value:xn.rt.depthTexture},uWin:{value:new rt(0,0,1,1)},uRes:an.uRes,uNF:{value:new Ge(s.near,s.far)},uTime:an.uTime,uCamPos:{value:r.clone().addScaledVector(o,-s.D)},uR:{value:new N(...s.R)},uU:{value:new N(...s.U)},uF:{value:o},uWm:{value:s.Wm},uHm:{value:s.Hm},uD:{value:s.D},uBig:{value:new Ge(s.fullW,s.fullH)},uShVP:{value:new Fe},uShOn:{value:1},uShCol:{value:new N(.6,.64,.74)},uVig:an.uVig,uGr:an.uGr},depthTest:!0,depthWrite:!0,depthFunc:ds});let a=new bt;a.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),ou=new tt(a,Pa),ou.frustumCulled=!1,Rm.add(ou)}var Rm=new ii;function g3(){_n.add(new Qo(13951743,13483954,1.7));let i=new zs(16773340,3);i.position.copy(tf).multiplyScalar(50),_n.add(i,i.target)}function x3(i,{k:e=1}={}){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t!==dn.prototype.onBeforeCompile&&t(s,r),Object.assign(s.uniforms,{uRes:an.uRes,uVig:an.uVig,uMS:an.uMS,uMK:an.uMK,uMT:an.uMT,uGr:an.uGr}),s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec2 uRes; uniform float uVig; uniform float uMS; uniform float uMK; uniform vec3 uMT; uniform vec4 uGr;
`+af+`
void main() {`).replace("#include <opaque_fragment>",`{ float l_ = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)); outgoingLight = mix(vec3(l_), outgoingLight, uMS) * uMK * uMT * ${e.toFixed(3)};
  outgoingLight = pow(grade_(pow(max(outgoingLight, 0.0), vec3(1.0 / 2.2)), uGr), vec3(2.2));
  vec2 d_ = gl_FragCoord.xy / uRes - 0.5; outgoingLight *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d_ * vec2(1.0, 1.25))); }
#include <opaque_fragment>`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>n+"|real"+e,i}var ef=new N,_3=new zr;function v3(i){if(xn.on&&xn.rt){let e=.025390625;ef.set(Math.round(i[0]/e)*e,0,Math.round(i[1]/e)*e),xn.cam.position.copy(ef).addScaledVector(tf,40),xn.cam.lookAt(ef),xn.cam.updateMatrixWorld(),xn.cam.updateProjectionMatrix();let t=[];_n.traverseVisible(n=>{((n.isMesh||n.isSkinnedMesh||n.isInstancedMesh)&&!n.castShadow||n.isPoints)&&t.push(n)});for(let n of t)n.visible=!1;_n.overrideMaterial=_3,Qt.setRenderTarget(xn.rt),Qt.clear(),Qt.render(_n,xn.cam),_n.overrideMaterial=null;for(let n of t)n.visible=!0;Qt.setRenderTarget(null),Pa.uniforms.uShVP.value.multiplyMatrices(xn.cam.projectionMatrix,xn.cam.matrixWorldInverse)}Qt.setRenderTarget(null),Qt.clear(),Qt.render(Rm,Ut),Ui.mirror?Ui.mirror.render(Qt,_n,Ut):Qt.render(_n,Ut)}var Da=(i,e,t)=>{let n=es(i,e),s=n.getContext("2d");t(s);let r=new St(n);return r.colorSpace=ft,r.needsUpdate=!0,r.anisotropy=4,r},Pm=(i,e)=>{let t=new zt(i,e);return t.rotateX(-Math.PI/2),t};var _T=Da(256,256,i=>{i.lineCap="round";for(let[e,t]of[[26,"rgba(16,24,32,0.42)"],[12,"#ffffff"]]){i.lineWidth=e,i.strokeStyle=t;for(let n=0;n<20;n++){let s=n/20*Math.PI*2;i.beginPath(),i.arc(128,128,112,s,s+Math.PI*2/20*.55),i.stroke()}}}),vT=new Ce("#ffffff"),yT=new Ce("#1fff19"),MT=new Ce("#ff2a1a");var cf=new it({uniforms:{uT:{value:0},uA:{value:0},uC:{value:new Ce("#fff0b8")}},vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC; varying vec2 vU;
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
}`,transparent:!0,depthWrite:!1}),oi=new tt(Pm(2,2),cf);oi.renderOrder=4;oi.visible=!1;var Cm="",Im=0,cu=0;function Lm(i,e,t,n){var c;let s=t?t.kind==="tile"?1.15:t.kind==="fish"?1.3:.9:0,r=t?t.kind+(t.kind==="fish"?"":t.p[0].toFixed(1)+t.p[1].toFixed(1)):"";r&&r!==Cm&&(Cm=r,Im=i);let o=t&&Math.hypot(t.p[0]-n[0],t.p[1]-n[1])<Math.max(.8,s*.9);if(cu+=((t&&!o?1:0)-cu)*Math.min(1,e*10),cu<.01){oi.visible=!1;return}let a=bs((i-Im)/.3);t&&(oi.position.set(t.p[0],((c=t.y)!=null?c:0)+.04,t.p[1]),oi.userData.R=s),oi.scale.setScalar((oi.userData.R||1)*(.6+.4*a)),cf.uniforms.uT.value=i,cf.uniforms.uA.value=cu*Qc(a),oi.visible=!0}var Na=90,ST=.18*.6/.46*.6,Nm=new Float32Array(Na*2*3),Dm=new Float32Array(Na*2*2),xo=new bt;xo.setAttribute("position",new nt(Nm,3).setUsage(Zt));xo.setAttribute("aU",new nt(Dm,2).setUsage(Zt));{let i=[];for(let e=0;e<Na-1;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}xo.setIndex(i)}var go=new it({uniforms:{uTime:{value:0},uS0:{value:0},uS1:{value:1},uA:{value:0},uC:{value:new Ce("#ffd23f")},uO:{value:new Ce("#5a3200")}},vertexShader:"attribute vec2 aU; varying vec2 vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uS0, uS1, uA; uniform vec3 uC, uO; varying vec2 vU;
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
}`,transparent:!0,depthWrite:!1,side:kt}),ns=new tt(xo,go);ns.frustumCulled=!1;ns.renderOrder=4;ns.visible=!1;var y3=i=>{for(let e=0;e<2&&i.length>2;e++){let t=[i[0]];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1];n>0&&t.push([s*.75+o*.25,r*.75+a*.25]),n<i.length-2&&t.push([s*.25+o*.75,r*.25+a*.75])}t.push(i[i.length-1]),i=t}return i},uu=0;function Um(i,e,t,n,s){if(uu+=((s&&t&&t.length>1?1:0)-uu)*Math.min(1,e*8),uu<.01||!t||t.length<2){ns.visible=!1;return}let r=y3(t),o=[0];for(let h=1;h<r.length;h++)o.push(o[h-1]+Math.hypot(r[h][0]-r[h-1][0],r[h][1]-r[h-1][1]));let a=o[o.length-1];if(a<1.2){ns.visible=!1;return}let c=.42,l=1/(2*c),u=0;for(let h=0;h<Na;h++){let f=Math.min(a,h/(Na-1)*a);for(;u<o.length-2&&o[u+1]<f;)u++;let d=r[u],p=r[u+1],y=(f-o[u])/Math.max(1e-6,o[u+1]-o[u]),g=An(d[0],p[0],y),m=An(d[1],p[1],y),_=p[0]-d[0],w=p[1]-d[1],M=Math.hypot(_,w)||1,T=-w/M,b=_/M,A=n(g,m)+.03;Nm.set([g+T*c,A,m+b*c,g-T*c,A,m-b*c],h*6),Dm.set([f*l,.5,f*l,-.5],h*4)}xo.attributes.position.needsUpdate=!0,xo.attributes.aU.needsUpdate=!0,Object.assign(go.uniforms,{}),go.uniforms.uTime.value=i,go.uniforms.uS0.value=.9*l,go.uniforms.uS1.value=(a-.6)*l,go.uniforms.uA.value=uu*.95,ns.visible=!0}var Fm=new Zo(1,40,-.95,1.9);Fm.rotateX(-Math.PI/2);Fm.rotateY(-Math.PI/2);var bT=new it({uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA, uT; varying vec2 vP;
void main(){ float r = length(vP); float edge = smoothstep(0.86, 0.97, r) * (1.0 - smoothstep(0.97, 1.0, r));
  float rip = 0.5 + 0.5 * sin(r * 24.0 - uT * 7.0);
  float a = (0.26 + 0.18 * rip * smoothstep(0.15, 0.9, r) + 0.45 * edge) * uA;
  gl_FragColor = vec4(vec3(0.62, 0.17, 0.18) + edge * 0.25, a);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,side:kt});var M3=Da(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,240,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),S3=Da(128,128,i=>{for(let e=0;e<7;e++){let t=64+Math.cos(e*.9)*22,n=64+Math.sin(e*1.7)*18,s=26+e%3*6,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,0.85)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.arc(t,n,s,0,7),i.fill()}}),b3=Da(128,128,i=>{i.strokeStyle="rgba(255,255,255,0.95)",i.lineWidth=9,i.beginPath(),i.arc(64,64,52,0,7),i.stroke(),i.lineWidth=4,i.beginPath(),i.arc(64,64,38,0,7),i.stroke()}),T3=Da(64,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.6,"rgba(255,250,220,0.7)"),e.addColorStop(1,"rgba(255,255,255,0.95)"),i.fillStyle=e;let t=i.createLinearGradient(0,0,64,0);i.fillRect(0,0,64,256),i.globalCompositeOperation="destination-in",t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.5,"rgba(0,0,0,1)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,64,256)}),hu=[],w3=new zt(1,1),E3=Pm(1,1);function lf(i,e,t,n={}){let s=i==="glow"?M3:i==="puff"?S3:i==="pillar"?T3:b3,r=new tt(i==="splash"?E3:w3,new Bt({map:s,transparent:!0,depthWrite:!1,depthTest:i!=="glow",blending:i==="puff"?xs:ra}));r.renderOrder=8,r.position.set(e[0],e[1],e[2]),_n.add(r),hu.push({m:r,kind:i,t0:t,dur:n.dur||(i==="puff"?.55:i==="pillar"?.9:.6),size:n.size||1,p:[...e]})}var Om=(i,e)=>{lf("glow",[i[0],.6,i[1]],e,{size:4.2,dur:.55}),lf("pillar",[i[0],2,i[1]],e,{size:1.6,dur:.9}),lf("splash",[i[0],.06,i[1]],e,{size:3.2,dur:.6})};function Bm(i){for(let e=hu.length-1;e>=0;e--){let t=hu[e],n=(i-t.t0)/t.dur;if(n>=1){_n.remove(t.m),t.m.material.dispose(),hu.splice(e,1);continue}t.kind!=="splash"&&t.m.quaternion.copy(Ut.quaternion),t.kind==="glow"?(t.m.scale.setScalar(t.size*(.4+.8*ot(n))),t.m.material.opacity=1-n):t.kind==="pillar"?(t.m.scale.set(t.size*(1-.6*n),t.size*3.2,1),t.m.material.opacity=Math.sin(Math.PI*Math.min(1,n*1.3))):t.kind==="puff"?(t.m.scale.setScalar(t.size*(.5+.9*n)),t.m.position.y=t.p[1]+n*.5,t.m.material.opacity=.8*(1-n)):(t.m.scale.setScalar(t.size*(.3+.9*ot(n))),t.m.material.opacity=.9*(1-n))}}function zm(){_n.add(oi,ns)}function km(i,e,t,n,s=1){zm(),ns.scale.setScalar(s);let r=(c,l)=>n(c*s,l*s)/s,o=0,a=0;return{frame(c){let l=i.hero,u=i.target;i.step>a&&(Om(e[i.step-1].p,c),a=i.step),Lm(c,c-o,u&&{...u,y:n(...u.p)},l.p),oi.visible&&oi.scale.multiplyScalar(s);let h=[l.p,...l.path].map(([f,d])=>[f/s,d/s]);Um(c,c-o,h,r,u&&Di(l.p,u.p)>1.45*s),Bm(c),o=c},draw({W:c,hudY:l}){Tt("hudBg",c-278,l),Sa(i.hero.cash.n*t,c-59,l)}}}function Hm(i,[e,t]){let{R:n,U:s,F:r}=tn,o=Ut.position,a=h=>(e-o.x)*h[0]-o.y*h[1]+(t-o.z)*h[2],c=a(r),l=a(n)/c,u=a(s)/c;for(let h of[0,2])i.R[h]=n[h]-r[h]*l,i.U[h]=s[h]-r[h]*u}function Vm(i,e,t){let{meta:n,canvas:s,camera:r}=La,o=t*n.ppm,a=o*s.height/s.width,c=Math.max(0,Math.min(n.fullW-o,i-o/2)),l=Math.max(0,Math.min(n.fullH-a,e-a/2));return r.setViewOffset(n.fullW,n.fullH,c,l,o,a),r.updateProjectionMatrix(),[c/n.fullW,l/n.fullH,o/n.fullW,a/n.fullH]}var uf={R:[1,0,0],U:[0,0,-1]},R3=24,Gm={value:new rt},Wm={value:0},Xm=new ii;function C3(...i){Gm.value.fromArray(Vm(...i))}async function hf(){let i="assets/env/",e=await jc(i+"meta.json");sf(e);let t={win:Gm,gate:Wm,time:an.uTime,res:an.uRes,origin:{value:Ut.position},R:{value:new N(...e.R)},U:{value:new N(...e.U)},F:{value:new N(...e.F)}},n=["base","gate"];await Promise.all(n.map(async(o,a)=>{let[c,l]=await Promise.all([".jpg",".png"].map(u=>so(i+o+u,{srgb:!1})));l.generateMipmaps=!1,l.magFilter=l.minFilter=Lt,t["c"+a]={value:c},t["h"+a]={value:l},t["w"+a]={value:new N(...e.boxes[o])}}));let s=new it({uniforms:t,depthFunc:ds,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform vec4 win;uniform vec2 res;uniform float time;
      uniform vec3 origin,R,U,F; uniform float gate;
      uniform sampler2D c0,h0,c1,h1;
      uniform vec3 w1;
      void blendPlot(vec2 p,vec3 box,float k,sampler2D col,sampler2D dep,inout vec3 rgb,inout float h){
        vec2 uv=(p-box.xy)/box.z;
        if(k<=0.||any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return;
        uv.y=1.-uv.y;
        vec2 a=min(uv,1.-uv);
        float b=k*smoothstep(.0,.036,min(a.x,a.y));
        rgb=mix(rgb,texture2D(col,uv).rgb,b);
        if(b>.48)h=texture2D(dep,uv).r;
      }
      void main(){
        vec2 q=gl_FragCoord.xy/res;
        vec2 p=win.xy+vec2(q.x,1.-q.y)*win.zw;
        vec2 uv=vec2(p.x,1.-p.y);
        vec3 dir=F+((uv.x-.5)*R+(uv.y-.5)*U)*(88./120.8);
        vec3 pos=origin-dir*((origin.y+.36)/dir.y);
        bool river=pos.x<-.05&&pos.x>-14.77&&pos.z<2.26&&texture2D(h0,uv).r<.085;
        if(river)uv+=.00051*vec2(sin(pos.z*5.1+pos.x*2.7-time*3.),cos(pos.x*4.12+pos.z*1.9-time*2.43));
        vec3 rgb=texture2D(c0,uv).rgb;
        float h=texture2D(h0,uv).r;
        blendPlot(p,w1,gate*smoothstep(23.,26.,pos.x),c1,h1,rgb,h);
        float y=h*12.-1.;
        if(y<.04&&y>-.12)y=0.;
        if(y<-.12&&y>-.27)y=-.18;
        // Leave room for the submerged fins without moving swimmers in front of the dock.
        if(river)y=-1.88;
        float d=(y-.029-origin.y)/dir.y;
        gl_FragDepth=195./150.*(1.-45./d);
        gl_FragColor=vec4(rgb,1.);
      }`}),r=new tt(new zt(2,2),s);r.frustumCulled=!1,Xm.add(r)}function ff(i,e){var t;Wm.value=ot((i-((t=e.gate)!=null?t:1/0))/.41)}function I3(){let{renderer:i,camera:e,scene:t}=La;i.clear(),i.render(Xm,e),i.render(t,e)}var Af={};To(Af,{atlas:()=>iM,beforeRender:()=>rM,build:()=>lM,draw:()=>sM});var vn=Math.PI,P3=2*vn,pf=vn/180,Oe=(i,e,t)=>i+(e-i)*t,Qs=i=>Math.min(1,Math.max(0,i)),L3=(i,e)=>i-e*Math.floor(i/e),mf=(i,e,t)=>i+(L3(e-i+vn,P3)-vn)*t,yn=([i,e,t],[n,s,r],o)=>[Oe(i,n,o),Oe(e,s,o),Oe(t,r,o)],fu=(i,e,t)=>new N(i,t,-e),gf=new N(0,-1,0),qm=new N(0,1,0);function Cn(i,e,t){let n=Qs((t-i)/(e-i));return n*n*(3-2*n)}function _o(i,e,t=0,n=0,s=0){let r=new bn;return r.name=e,r.position.set(t,s,-n),i.add(r),r}function xf(i,e){let t=0,n=e.length-1;if(i<=e[0][0])return e[0][1];if(i>=e[n][0])return e[n][1];for(;n-t>1;){let c=n+t>>1;i>=e[c][0]?t=c:n=c}let[s,r]=e[t],[o,a]=e[n];return Oe(r,a,(i-s)/(o-s))}function Ym(i,e){return Math.atan2(i,-e)}function $n(i,e=0,t=0,n=0){return i.rotation.set(e,n,-t,"YXZ"),i}function nn(i,e,t,n){return i.position.set(e,n,-t),i}var df=new N;function vo(i,e,t,n=1,s=gf){let[r,o,a]=e;nn(i,r,o,a),df.set(t[0]-r,t[2]-a,o-t[1]);let c=df.length();return i.quaternion.setFromUnitVectors(s,df.multiplyScalar(1/Math.max(c,1e-6))),i.scale.y=c/n,i}function er(i,e,t,n,s=0,r=0,o=0){let a=e[t];if(!a)throw new Error("Missing cast mesh "+t);let c=new tt(a,n);return c.name=t,nn(c,s,r,o),i.add(c),c}function tr(i,e,t,n,s){let r=new Dn(e,t,n);return r.name=s,r.instanceMatrix.setUsage(Zt),r.frustumCulled=!1,r.count=0,i.add(r),r}function Km(i="Uniforms"){let e=new it({uniforms:{flash:{value:0}},vertexColors:!0,vertexShader:`
      varying vec3 vPigment;
      varying vec3 vNormalEye;
      void main(){
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          mat3 m=mat3(instanceMatrix);
          n/=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
          n=m*n;
        #endif
        vNormalEye=normalize(normalMatrix*n);
        vPigment=color.rgb;
        #ifdef USE_INSTANCING_COLOR
          vPigment*=instanceColor;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }
    `,fragmentShader:`
      varying vec3 vPigment;
      varying vec3 vNormalEye;
      uniform float flash;
      void main(){
        vec3 n=normalize(vNormalEye);
        float top=dot(n,vec3(.0,.7071,.7071));
        float sun=dot(n,vec3(-.43,.56,.708));
        float base=max(vPigment.r,max(vPigment.g,vPigment.b));
        // Soft light over wool. A second blue lobe catches the snow bounce.
        float fill=smoothstep(-.52,.84,.31*top+.69*sun);
        vec3 lit=mix(vec3(.34,.42,.60),vec3(1.048,1.015,1.),fill);
        float blue=smoothstep(.27,.93,1.-vPigment.r/max(.001,vPigment.b))*smoothstep(.129,.37,vPigment.b);
        float wool=smoothstep(.002,.15,vPigment.b-vPigment.r);
        float white=smoothstep(.77,.98,min(vPigment.r,vPigment.g));
        float loft=smoothstep(-.12,.91,.71*top+.29*sun);
        vec3 contrast=mix(vec3(.136,.159,.359),vec3(1.086,1.031,1.049),loft);
        lit=mix(lit,contrast,blue*.92);
        lit*=mix(1.,.933,white);
        lit*=mix(vec3(1),vec3(.971,.984,.991),wool*(1.-blue));
        vec3 c=vPigment*lit;
        float rim=smoothstep(.78,.96,dot(n,vec3(.91,.38,.165)));
        c+=vec3(.025,.037,.058)*rim*base;
        c=mix(vPigment*.91,c,smoothstep(.028,.083,base));
        gl_FragColor=vec4(mix(c,vec3(1),flash),1.);
        #include <colorspace_fragment>
      }
    `});return e.name=i,e}function _f(i,e,t,n=.31,s=4527656){let r=new zt(2,2);r.rotateX(-vn/2);let o=new it({uniforms:{dye:{value:new Ce(s)},dark:{value:n}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vCircle;
      void main(){
        vCircle=2.*uv-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 vCircle;
      uniform vec3 dye;
      uniform float dark;
      void main(){
        float d=length(vCircle);
        if(d>1.)discard;
        float a=.65*(1.-smoothstep(.16,1.,d))+.35*(1.-smoothstep(.33,.64,d));
        gl_FragColor=vec4(dye,dark*a);
        #include <colorspace_fragment>
      }
    `});o.name=t;let a=tr(i,r,o,e,t);a.renderOrder=-14;let c=new et;return{begin(){a.count=0},add(l,u,h,f,d,p=0){nn(c,l,u,h+.016).rotation.y=p,c.scale.set(f,1,d),c.updateMatrix(),a.setMatrixAt(a.count++,c.matrix)},end(){a.visible=a.count>0,a.instanceMatrix.needsUpdate=!0}}}var Fa=[[414,-.3496,1.088,1.7301,-1.0097,.4323,.3519],[415,-.3139,1.0884,1.6997,-1.0345,.431,.3225],[416,-.2524,1.0798,1.674,-1.0501,.4262,.2744],[417,-.1728,1.0591,1.6522,-1.0589,.4194,.2061],[418,-.1193,1.0401,1.6153,-1.0864,.4176,.1374],[419,-.1409,1.034,1.5514,-1.1578,.4278,.0882],[420,-.2389,1.0317,1.4752,-1.2725,.4466,.0613],[421,-.3498,1.0111,1.4236,-1.3965,.4667,.0483],[422,-.4285,.9726,1.4111,-1.4987,.4872,.0484],[423,-.4637,.928,1.4341,-1.5645,.5081,.0589],[424,-.4519,.8934,1.4829,-1.5924,.5302,.0658],[425,-.4051,.8819,1.5445,-1.5924,.5526,.0499],[426,-.3469,.8814,1.6082,-1.5757,.5719,-.0173],[427,-.304,.8845,1.6584,-1.5444,.5883,-.0927],[428,-.2984,.8838,1.6813,-1.5103,.5961,-.1431],[429,-.3324,.878,1.6753,-1.4825,.5938,-.1543],[430,-.3899,.8686,1.6511,-1.4658,.5836,-.1307],[431,-.4467,.8567,1.625,-1.4592,.5702,-.085],[432,-.4836,.8446,1.6109,-1.4579,.5586,-.0311],[434,-.4997,.8266,1.6219,-1.4551,.5422,.0857],[436,-.4828,.7958,1.6631,-1.4582,.5284,.1809],[438,-.4447,.7496,1.7178,-1.4743,.5203,.2431],[439,-.4411,.7297,1.7283,-1.4848,.513,.2677],[440,-.4579,.7164,1.7179,-1.4897,.499,.2832],[441,-.4789,.7153,1.6946,-1.4904,.4857,.2796],[442,-.4963,.725,1.6647,-1.489,.4761,.25],[443,-.5067,.7369,1.6353,-1.4882,.4714,.1968],[445,-.4885,.7276,1.6095,-1.5001,.4777,.0545],[446,-.4609,.71,1.6151,-1.5145,.4839,-.0109],[448,-.3901,.6917,1.6432,-1.5517,.4925,-.1157],[450,-.3071,.684,1.6847,-1.5776,.5084,-.1856],[451,-.2753,.6817,1.7028,-1.5805,.5201,-.2082],[452,-.2594,.6895,1.7142,-1.5708,.5369,-.2226],[453,-.2732,.6999,1.707,-1.5484,.5504,-.2321],[454,-.3107,.7145,1.6831,-1.5206,.5579,-.2307],[456,-.3952,.7718,1.6227,-1.4641,.56,-.1845],[457,-.4164,.8158,1.605,-1.4435,.5585,-.1513],[458,-.4169,.8597,1.6025,-1.4371,.5569,-.1295],[459,-.3946,.8989,1.6178,-1.442,.5557,-.1286],[460,-.3425,.9365,1.6545,-1.4468,.5562,-.1521],[462,-.1774,.9954,1.7733,-1.4413,.5612,-.2172],[463,-.0987,1.0106,1.8327,-1.4174,.5635,-.2303],[464,-.0424,1.0095,1.8792,-1.388,.5658,-.2204],[465,-.022,.9938,1.9011,-1.3551,.5664,-.1904],[466,-.0464,.9698,1.8906,-1.3238,.5622,-.1424],[467,-.1083,.948,1.8525,-1.3024,.5527,-.0862],[468,-.1867,.9409,1.8042,-1.296,.5396,-.0377],[469,-.2548,.9435,1.7617,-1.2927,.5278,-.0012],[470,-.2958,.9487,1.7329,-1.2839,.522,.0207],[471,-.3122,.9533,1.7172,-1.2728,.5208,.0317],[473,-.3108,.9595,1.7083,-1.2615,.5205,.0393],[479,-.2706,.9486,1.7012,-1.2637,.5091,.0436],[483,-.2412,.9062,1.6602,-1.2483,.5045,.0944],[486,-.2324,.8929,1.6384,-1.2389,.5127,.1001],[487,-.2419,.8911,1.6283,-1.2504,.5153,.0973],[488,-.2663,.8873,1.6108,-1.2795,.5123,.0935],[489,-.3004,.8817,1.59,-1.3237,.4999,.0788],[491,-.318,.8697,1.5865,-1.4143,.4689,-.0254],[493,-.2948,.8477,1.6175,-1.5241,.47,-.1396],[494,-.2826,.8358,1.6364,-1.573,.4776,-.1779],[495,-.2761,.8271,1.6525,-1.6093,.4851,-.1984],[496,-.2761,.8233,1.6643,-1.6299,.491,-.2013],[498,-.2908,.83,1.6735,-1.6289,.4952,-.1674],[501,-.3187,.8458,1.6625,-1.5754,.49,-.0733],[503,-.3172,.8392,1.6533,-1.5422,.4914,-.0157],[505,-.2941,.8147,1.6468,-1.5253,.5016,.0197],[506,-.2802,.7999,1.6413,-1.5244,.5072,.023],[508,-.2571,.7738,1.6158,-1.5331,.515,.0028],[510,-.2434,.7547,1.5549,-1.5438,.5189,-.0182],[512,-.2378,.7336,1.4464,-1.5527,.5191,-.0165],[515,-.233,.6829,1.2399,-1.5739,.4991,-.0139],[516,-.2139,.6716,1.1998,-1.5814,.4894,-.0249],[517,-.1798,.665,1.1883,-1.5898,.481,-.0437],[518,-.1401,.6645,1.2046,-1.5969,.4734,-.0677],[520,-.0838,.6966,1.3036,-1.5955,.4626,-.1211],[521,-.0772,.7106,1.3568,-1.5877,.4588,-.1415],[523,-.1104,.7297,1.4336,-1.564,.4543,-.1513],[525,-.1702,.7386,1.4682,-1.5316,.4574,-.1057],[528,-.2068,.7555,1.5175,-1.4685,.4821,-.0012],[529,-.2003,.773,1.5473,-1.4348,.4921,.0137],[530,-.1877,.7993,1.5829,-1.3887,.5016,.0148],[532,-.154,.8621,1.6568,-1.2741,.5158,-.0063],[533,-.1478,.8868,1.6804,-1.2429,.5133,-.0038],[535,-.1454,.906,1.6964,-1.223,.5062,.0107],[551,-.1433,.9121,1.699,-1.2168,.5039,.0152],[567,-.141,.9137,1.6972,-1.2167,.5034,.0147],[577,-.1539,.9139,1.7038,-1.2083,.5045,.0327],[590,-.151,.912,1.7026,-1.2096,.5035,.0284],[604,-.1536,.9156,1.7019,-1.2064,.4998,.0197],[606,-.1763,.918,1.6772,-1.2167,.5082,.0226],[607,-.2103,.9236,1.6474,-1.2407,.5139,.0362],[609,-.3211,.9611,1.5559,-1.3104,.5279,.0854],[611,-.4707,1.0492,1.4415,-1.3799,.5391,.1576],[612,-.5237,1.0924,1.3978,-1.4118,.5384,.1862],[613,-.5131,1.1013,1.3933,-1.4273,.5303,.1837],[615,-.4139,1.0681,1.4538,-1.4383,.5113,.1468],[616,-.3973,1.0228,1.4945,-1.4549,.507,.1434],[618,-.4298,.9113,1.5761,-1.4991,.5005,.1667],[619,-.4641,.8662,1.6048,-1.514,.4943,.1827],[620,-.5008,.8389,1.6186,-1.5178,.4853,.192],[621,-.529,.8329,1.6174,-1.509,.4737,.1846],[622,-.5408,.846,1.6054,-1.4898,.4606,.1539],[623,-.5396,.8681,1.5892,-1.4709,.4491,.1054],[624,-.5223,.8901,1.5777,-1.4763,.4453,.0572],[626,-.4392,.8841,1.6092,-1.544,.4554,-.0385],[628,-.3544,.8202,1.6797,-1.5713,.4684,-.16],[630,-.2659,.776,1.7528,-1.5993,.4936,-.236],[631,-.223,.7699,1.7829,-1.6076,.5087,-.2644],[632,-.1895,.7765,1.8005,-1.6024,.5226,-.292],[633,-.1774,.8023,1.7944,-1.5843,.531,-.3136],[634,-.1748,.845,1.7716,-1.5551,.5307,-.3333],[636,-.1516,.9487,1.7233,-1.484,.5042,-.3533],[637,-.1203,.9782,1.7278,-1.445,.4895,-.3507],[638,-.078,.9797,1.7641,-1.3928,.4812,-.3474],[640,-.0144,.9464,1.8773,-1.2682,.4759,-.3275],[641,-.0124,.9423,1.9173,-1.2273,.4764,-.2887],[642,-.0277,.9506,1.9395,-1.2068,.4787,-.2319],[643,-.053,.9634,1.9503,-1.1943,.4788,-.1842],[645,-.0857,.9835,1.9638,-1.1802,.4761,-.137],[648,-.0985,.9929,1.9741,-1.1747,.473,-.12],[656,-.1115,.9862,1.9817,-1.1825,.4689,-.1043],[663,-.0944,.9688,2,-1.1717,.4663,-.1232],[665,-.0918,.9578,1.9776,-1.1819,.4648,-.1242],[666,-.1062,.9612,1.9399,-1.2137,.4624,-.1201],[668,-.1688,1.0032,1.8027,-1.359,.4503,-.0948],[669,-.1761,1.0049,1.7628,-1.4208,.4364,-.0971],[670,-.1584,.9881,1.7561,-1.4563,.4166,-.1132],[672,-.0946,.9473,1.7825,-1.4789,.3687,-.1618],[674,-.0559,.9347,1.7913,-1.4825,.3245,-.2066],[677,-.0809,.9372,1.7594,-1.4925,.2709,-.2259],[678,-.1032,.9343,1.749,-1.4952,.2595,-.2156],[680,-.1764,.9173,1.7352,-1.4797,.2822,-.1543],[683,-.2844,.8386,1.7757,-1.4276,.3623,-.0242],[685,-.3714,.7727,1.7963,-1.4187,.4095,.0545],[686,-.4159,.7453,1.7944,-1.4238,.4248,.0841],[688,-.487,.7062,1.7754,-1.4456,.437,.1177],[691,-.5828,.6725,1.7388,-1.4847,.435,.1459],[693,-.6281,.6559,1.7607,-1.5126,.4264,.1493],[694,-.6167,.6526,1.8012,-1.5222,.4201,.1299],[695,-.5774,.6581,1.8547,-1.5254,.4099,.0953],[697,-.4566,.6867,1.9533,-1.522,.3808,.0157],[698,-.4075,.706,1.9735,-1.5172,.3634,-.002],[699,-.3839,.7304,1.9647,-1.5059,.3473,.0101],[700,-.3765,.7545,1.9427,-1.486,.3389,.0442],[701,-.3688,.7759,1.9243,-1.4545,.3432,.0859],[702,-.3467,.793,1.9218,-1.4097,.3596,.1216],[704,-.2743,.8348,1.9458,-1.3163,.4006,.1514],[706,-.2176,.8891,1.9694,-1.2588,.4226,.1448],[708,-.1775,.9401,1.9841,-1.2214,.4265,.1273],[710,-.1223,.9723,2.0031,-1.1772,.4286,.0905],[711,-.1087,.9778,2.0093,-1.1644,.4323,.0793],[715,-.1061,.98,2.0106,-1.1563,.4385,.0739],[718,-.1442,.9648,2.0047,-1.1599,.4381,.1008],[723,-.1661,.9614,1.9964,-1.1557,.4411,.1223],[724,-.1567,.9619,2.0004,-1.1521,.4398,.1147],[728,-.1406,.9656,2.0078,-1.1491,.4411,.0983],[732,-.1057,.9775,2.0179,-1.1412,.4472,.0647],[748,-.1047,.9785,2.0169,-1.1419,.4474,.0647],[765,-.1071,.9782,2.0175,-1.1388,.4473,.068],[781,-.1068,.9781,2.0174,-1.1388,.4472,.0681],[798,-.107,.9799,2.0191,-1.138,.447,.0687],[802,-.0891,.9786,2.0075,-1.1376,.4471,.0696],[803,-.0866,.9671,1.997,-1.143,.4476,.0624],[804,-.0853,.9519,1.9765,-1.163,.4511,.0516],[805,-.0962,.9332,1.9385,-1.2047,.4581,.0363],[806,-.1069,.9104,1.8895,-1.2617,.4672,.0124],[809,-.1142,.8403,1.7324,-1.4447,.4928,-.0838],[810,-.1146,.8246,1.6954,-1.4867,.4981,-.1056],[811,-.1186,.8143,1.6707,-1.5144,.5014,-.1151],[812,-.1276,.8083,1.6572,-1.5295,.5033,-.1116],[813,-.142,.8054,1.6521,-1.5347,.5042,-.0958]];var du={aim:[[.02814,-1.03011,1.21807,.19793,.26785,.63607,.07004,1],[-.05025,-1.00374,1.21234,.14243,.29987,.62978,-.07247,1],[-.12294,-.96936,1.19706,.12832,.32614,.58219,-.10258,0],[-.17009,-.94432,1.18032,.10463,.33405,.53367,-.0893,0],[-.17422,-.93447,1.16269,.08948,.3309,.52128,-.06453,0],[-.1737,-.93626,1.14466,.08731,.32114,.51918,-.04069,0],[-.17739,-.94423,1.12632,.09116,.30885,.5199,-.02063,0],[-.18532,-.94377,1.10045,.11149,.29586,.532,-.00274,0],[-.17834,-.95676,1.08659,.12477,.2667,.55116,.01673,0],[-.17609,-.95331,1.06494,.13929,.25831,.56542,.04271,0],[-.1574,-.95069,1.04895,.14171,.25696,.58138,.08075,0],[-.13178,-.94927,1.03982,.15266,.25303,.5941,.13563,0],[-.10796,-.95201,1.04076,.16672,.24613,.60449,.20784,0],[-.095,-.95545,1.04897,.19337,.22579,.60913,.28529,1],[-.06461,-.9788,1.07684,.19596,.21476,.62287,.32617,1],[-.02744,-1.00325,1.1078,.20177,.21287,.63438,.3488,1],[.02561,-1.02543,1.13697,.20683,.20851,.63969,.3617,1],[.04574,-1.05257,1.17222,.21769,.19958,.65083,.36651,1],[.04796,-1.06709,1.20033,.23175,.19361,.65325,.3517,1],[.04934,-1.04745,1.20531,.23245,.197,.64927,.28134,1],[.03683,-.99892,1.1926,.19476,.22462,.64468,.13327,1],[.03676,-.9631,1.18968,.15467,.24856,.64451,-.01398,1],[.07883,-.96537,1.20867,.14459,.27629,.62515,-.05876,0],[.14846,-.99383,1.23868,.15427,.29508,.62303,-.06005,0],[.19693,-1.02169,1.2621,.16057,.30273,.62629,-.0465,0],[.13834,-1.00634,1.25275,.17044,.3248,.61022,-.03017,0],[.04313,-.96948,1.22473,.16987,.35035,.59038,-.01457,0],[-.07015,-.93203,1.19362,.14172,.34527,.57039,.00113,0],[-.17853,-.90059,1.16428,.12417,.32074,.55048,.02007,0],[-.2005,-.8838,1.13973,.11838,.29971,.54689,.04681,0],[-.18933,-.87377,1.11937,.11948,.26841,.55202,.08658,0],[-.17473,-.86826,1.10495,.12506,.25285,.55346,.14374,0],[-.14729,-.86423,1.09342,.13717,.24192,.55543,.21766,0],[-.12692,-.85179,1.07743,.16558,.23706,.55864,.29365,1],[-.09824,-.85281,1.07259,.16218,.23325,.56808,.32422,1],[-.08725,-.85587,1.07115,.16017,.23105,.58062,.32944,1],[-.07047,-.86152,1.07286,.16949,.22955,.59417,.3334,1],[-.0684,-.88762,1.09407,.17262,.22816,.60881,.32067,1],[-.06113,-.9132,1.11937,.1981,.23124,.62291,.30067,1],[-.03843,-.94263,1.15288,.2204,.23735,.62557,.24345,1],[.02674,-.97035,1.18876,.1967,.24038,.63476,.10344,1],[.08555,-.99838,1.22746,.17149,.2514,.64247,-.03038,1]],stock:[.87139,1.07125,.91948]};function pu(i){let e=0,t=Fa.length-1;for(;t-e>1;){let o=e+t>>1;Fa[o][0]<=i?e=o:t=o}let n=Fa[e],s=Fa[t],r=Qs((i-n[0])/(s[0]-n[0]));return n.slice(1).map((o,a)=>Oe(o,s[a+1],r))}function Zm(i,e,t){let n=_o(i,"Pivot \u2022 maple bow"),s=er(n,e,"Crossbow",t),r=er(n,e,"NockedBolt",t),o=[-1,1].map(l=>er(n,e,"StringHalf",t)),a=pu(551),c=pu(748);return function({aim:u=0,punch:h=0,kick:f=0,draw:d=1,loaded:p=!0,bob:y=0,step:g=0,run:m=0,haul:_=0,wait:w=0,facing:M=0,chief:T=!1,greet:b=0,bank:A=0,sweep:x=0}){let E=[-.168-.007*f,-.932+.051*f+.104*h,1.017+y-.066*f+.12*h,.119-.104*h,.33,.59+x],L=Cn(.03,.749,M),O=[-.404+.251*L+.305*b,-.942-.041*b,2.299+y+.12*(1-L)-.028*b,.222+.166*b,.133,.409+.296*L+.242*b],z=E.map((H,j)=>Oe(H,O[j],w));if(T){let H=20*d,j=Math.floor(H),V=du.aim[j%20],G=du.aim[(j+1)%20];if(z=V.map((Z,se)=>Oe(Z,G[se],H-j)),z[2]+=y,z[5]+=x,r.position.z=-z[6],u<1){let Z=Math.sin(g-.52),se=pu(488+10*Z),oe=pu(684+18*Z),ke=Math.sin(vn*u);for(let Ne=0;Ne<6;Ne++){let le=Oe(Oe(a[Ne],c[Ne],_),Oe(se[Ne],oe[Ne],_),m);z[Ne]=Oe(le,z[Ne],u)}z[0]+=.27*A-1.19*ke,z[2]+=.55*ke+.37*y*(1-u),z[5]-=.62*ke}}nn(n,z[0],z[1],z[2]),n.rotation.set(z[3],z[5],-z[4],"YZX");let[P,I,U]=du.stock;n.scale.set(Oe(.99,T?P:Oe(.842,.904,w),u),Oe(.844,T?U:Oe(.872,.823,w),u),Oe(.824,T?I:Oe(.899,.755,w),u));let W=Oe(1,d,u);r.visible=T?u<.6||z[7]>=.5:p;for(let H=0;H<2;H++)vo(o[H],[H?1.398:-1.398,-.857,.163],[0,Oe(-.827,.438,W),.257],1,qm);s.scale.z=T?1:Oe(.98,1,W),r.scale.z=T?1:.966}}function Jm(i,e){let t=new bt,n=[0,0,0],s=[1,1,.72];for(let h=0;h<8;h++){let f=h*vn/4,d=h%2===0?1:.282;n.push(d*Math.cos(f),d*Math.sin(f),0),s.push(.55,1,.27)}let r=[];for(let h=0;h<8;h++)r.push(0,1+h,1+(h+1)%8);t.setAttribute("position",new Vt(n,3)),t.setAttribute("color",new Vt(s,3)),t.setIndex(r);let o=new Bt({vertexColors:!0,transparent:!0,depthWrite:!1,side:kt,forceSinglePass:!0}),a=tr(i,t,o,40,"Hire confirmation");a.renderOrder=15;let c=new et,l=new N(0,0,1),u=new Ot;return function(f,d){let p=0;for(let y of e)if(!(f<y-9||f>y+20))for(let g=0;g<12;g++){let m=(f-y+9-g*3%10)/(11+g*7%10);if(m<0||m>=1)continue;let _=2.375*g,w=1.03+m*.78,M=(.1+.18*(g*39%71)/71)*Math.sin(m*vn);nn(c,5.21+w*Math.cos(_),20.76+w*Math.sin(_),.37+g*37%83/36+m*1.28),c.scale.setScalar(M),c.quaternion.copy(d.quaternion).multiply(u.setFromAxisAngle(l,m*2.05)),c.updateMatrix(),a.setMatrixAt(p++,c.matrix)}a.count=p,a.visible=p>0,a.instanceMatrix.needsUpdate=!0}}function $m(i,e,t){let s=tr(i,e.AirBolt,t,200,"Flight \u2022 steel and blue"),r=new bt,o=new Float32Array([1.09,.093,0,1.09,-.093,0,2.37,-.044,0,2.37,.044,0]);r.setAttribute("position",new nt(o,3)),r.setIndex([0,1,2,0,2,3]);let a=new it({transparent:!0,depthWrite:!1,side:kt,forceSinglePass:!0,vertexShader:`
      varying float alpha;
      void main(){
        alpha=clamp((2.37-position.x)/1.28,0.,1.);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float alpha;
      void main(){
        gl_FragColor=vec4(.88,.96,1.,.81*alpha);
        #include <colorspace_fragment>
      }`}),c=tr(i,r,a,200,"Flight \u2022 slipstream"),l=new et;return function(h){let f=0;for(let d of h)l.position.set(d.x,d.y,d.z),l.rotation.set(.094,d.yaw,0,"YXZ"),l.updateMatrix(),s.setMatrixAt(f,l.matrix),l.rotation.set(0,d.yaw+vn/2,0),l.updateMatrix(),c.setMatrixAt(f++,l.matrix);for(let d of[s,c])d.visible=f>0,d.count=f,d.instanceMatrix.needsUpdate=!0}}var{sin:ln,cos:jn,min:KT,max:U3}=Math,Es=[-1,1];function vf(i,e,t,n,s,{chief:r=!1,cook:o=!1}={}){let a=_o(i,s),c=r?_o(a,"Aim"):a,l=_o(c,"Sway \u2022 sternum",0,0,1.3),u=r?"Hero":"Crew",h=(P,I,...U)=>er(P,e,u+I,n,...U),f=h(l,"Tunic"),d=h(a,"Skirt",0,0,1.3),p=h(r?c:l,"Hood");p.scale.setScalar(r?1.33:1.08);let y=new N,g=new Ot,m=Es.map(P=>h(l,P<0?"SleeveR":"SleeveL")),_=Es.map(()=>h(l,"Cuff")),w=Es.map(P=>h(l,P<0?"GloveR":"GloveL")),M=Es.map(P=>h(l,P<0?"ReachR":"ReachL")),T=Es.map(()=>h(a,"Boot")),b=Es.map(()=>h(a,"Thigh")),A=new N,x=o?null:Zm(c,e,n),E=o?er(l,e,"Cleaver",n):null,L=new Fe;function O(P,I,U,W,H=!1){let V=[Es[P]*.745,.004,.864],G=[I[0],I[1],I[2]-1.3],Z=[U[0],U[1],U[2]-1.3];if(vo(m[P],V,G,.687),vo(_[P],G,Z,.786),r)for(let se of[m[P],_[P]])se.scale.x=se.scale.z=.91;w[P].visible=!H,M[P].visible=H,$n(nn(H?M[P]:w[P],...Z),...W)}function z(P,I){let U=fu(0,-ln(I),-jn(I)),W=fu(0,-jn(I),ln(I)),H=fu(-1,0,0);L.makeBasis(U,W,H),nn(E,P[0],P[1]-.11,P[2]-1.29).quaternion.setFromRotationMatrix(L)}return{root:a,spine:l,hood:p,body:f,paint:n,arm:O,blade:z,pose({f:P,foot:I,yaw:U,aim:W=0,run:H=0,haul:j=0,wave:V=0,step:G=0,wait:Z=0,fire:se=null,motion:oe,sweep:ke=0,lean:Ne=0,look:le=0,dip:X=0,reach:J=0,exclaim:re=0}){var R;let[ge,ce,Be]=I;a.visible=!0,nn(a,ge,ce,Be),$n(a,0,0,U),r&&(c.rotation.y=oe.upper-U);let dt=ln(G)*H,De=(R=oe==null?void 0:oe.drive)!=null?R:H,ze=(oe==null?void 0:oe.turn)||0,He=ln(P*.069+.3),ut=He*.035+.163*H*ln(G)**2*(1-.25*j)-X,st=(se==null?void 0:se.punch)||0,pt=.019-.065*W+(.12*De+.093*(H-De))*(1-W)-.088*j+.055*J+.053*st+.012*He+Ne,at=W*(1-Z),vt=(se==null?void 0:se.kick)||0,B=.071*dt+.015*jn(.061*P)-.092*ze*(1-W),It=.21*ln(G+.23)*H*(1-W)*(1-j*.58)+.034*jn(.049*P)+.115*ze*(1-W),Ze=.076*H*jn(G-.08)+.028*ln(.064*P);if($n(nn(l,Ze,0,1.419+ut-.051*at),pt,-B-.126*Z,It+(.125+.62*ke)*at),$n(nn(d,.47*Ze,0,1.478+ut*.61-.031*at),pt*.32,.035*H*ln(G-.61),-.095*H*ln(G-.43)-.16*ze),r){let v=H*(1-.38*W)*(1-.18*j),D=ln(G-.18)*v,q=ln(G-.18)**2*v,Q=De*(1-W);nn(p,-.051*D+.017*H*jn(G),-.34-.048*Q+.034*j,2.6+.026*He+.097*q+.018*Q-.42*X),$n(p,-.3-.032*Q+.014*He+.012*q,-.028*D-.004*jn(.061*P),.046*D*(1-W)+.011*jn(.049*P)+.16*ke*W),g.copy(l.quaternion).invert()}else nn(p,-.032+.073*Z,-.056,1.178),$n(p,.135-.21*at+jn(P*.074)*.026,-.026*dt,le+.451*at-.094*Z+.016*ln(P*.057)),p.rotateX(-.079+.118*at);for(let v=0;v<2;v++){let D=Es[v],q=_m(G,D,ct.stride),Q=q.lift*H,ue=D*(.385+.044*H+.061*W),pe=D*.096*W*(1-H)-q.z*H,ee=q.pitch*H*.62,ne=.775+.34*Q-.58*(1-jn(ee));if($n(nn(T[v],ue,pe,ne),ee,D*.045*Q,D*.164),A.set(0,-.287,0).applyQuaternion(T[v].quaternion).add(T[v].position),vo(b[v],[D*.302,.008,1.046+.44*ut],[A.x,-A.z,A.y],.599),o)continue;let ae=D*ln(G-.22),Re=yn([D*1.046,.09+.071*He,1.597],[D*1.069,.08+.437*ae,1.587+.145*ae*ae],H),xe=yn([D*(1.039+.035*He),-.095+.09*He,.904+.035*He],[D*1.013,-.414+.68*ae,1.357-.37*ae+.2*ae*ae],H),me=[D*(.974+.064*J),-.362-.12*J,1.591+.066*J+.047*ae*H],Te=[0,0,0];r&&(y.set(D*.76+.052*oe.sway,1.44+.115*oe.lift+.18*J-Be,1.15+.22*J).sub(l.position).applyQuaternion(g),Te[0]=y.x,Te[1]=-y.z,Te[2]=y.y+1.3);let Ie=yn(Re,me,j),he=yn(xe,Te,j),F=yn([Oe(-.139,-1.097+.391*ae,H),.055*D*H,-D*(.07+.15*H)],[-1.51-.5*J,.06*D,-D*.232],j),de=[D*(D<0?1.034:.94),-.257-.085*Z,1.523+.286*Z+.119*st-.076*vt],te=[D*(D<0?.45:.638),-1.05+.069*st,1.264+.625*Z+.188*st-.09*vt];Ie=yn(Ie,de,W),he=yn(he,te,W),r&&D<0&&(he[0]-=.56*ln(vn*W)),F=yn(F,[-1.133+.09*Z,D*.113,-D*.084],W);let fe=(D<0?V:0)+re;if(fe>.001){let _e=.52*P+D*1.378;Ie=yn(Ie,[D*1.066,-.39,2.207+.19*jn(.3*P)],fe),he=yn(he,[D*(1.066+.3*ln(_e)),-.577,2.993+.091*jn(_e)],fe),F=yn(F,[-2.83,D*.43*ln(_e),D*-.29],fe)}O(v,Ie,he,F,j>.4&&J>.18||fe>.38)}x&&x({aim:W,bob:ut,step:G,run:H,haul:j,wait:Z,chief:r,facing:U,greet:V,bank:B,sweep:ke,...se||{}}),t.add(ge+.147,ce-.049,Be,1.234,.985,U-.487),t.add(ge-.14,ce+.012,Be,.867,.694,U)},hide(){a.visible=!1}}}var F3=[[0,154],[.95,113],[2.02,57],[3.17,10],[3.95,-6],[5.11,15],[6.2,50],[7.2,90],[8.31,132],[9.19,154]],O3=[[0,3.056],[1,3.07],[2,2.86],[3,2.351],[4,1.958],[5,2.021],[6,2.451],[7,2.87],[8,2.912],[9.19,3.056]];function jm(i,e,t,n){let s=vf(i,e,t,n,"Fishmonger",{cook:!0}),r=[19.61,9.78,-.18],o=-vn/2,a=0;return function(l,u,h,f){let d=f,p=xf(d,F3)*pf,y=Cn(135,-4,p/pf),g=Cn(2.24,3.78,d)*Cn(6.24,4.39,d)*h,m=Ym(u.hero[0]-r[0],u.hero[1]-r[1]),_=mf(m,-vn/2,h);o=mf(o,_,1-Math.exp(-U3(0,l-a)*.24)),a=l;let w=jn(.115*l);s.pose({f:l,foot:r,yaw:o,dip:.184*g,lean:.096*g+.042*h,look:-.065*h+.092*ln(.08*l)*(1-h)});let M=yn([-1.031,-.281,1.799],[-1.026+y*.166,-.33-y*.431,2.452-y*.287],h),T=yn([-.962,-.892,1.873+.053*w],[-.91+.439*y,-.521-.707*y,xf(d,O3)],h);s.arm(0,M,T,[-1.426,0,-.056]),s.blade(T,Oe(1.86+.04*w,p,h)),s.arm(1,yn([1.031,-.002,1.51],[1.109,-.583,1.872+.058*g],h),yn([1.039,-.176,.844],[1.231,-1.317,1.718+.169*g],h),[Oe(-.139,-1.56,h),0,-.047],h>.55)}}var Qm=[[.7512,1.2203,.0577,-.108,-.3761,.3976,.287,-.3597,-.1691,-.0296,-.1237,-.1684,.4723,-.2888,-.0286,-.0186,-.4745,.145,-.1831,-.0945,-.0456],[.7476,1.2213,.0534,-.1007,-.3826,.3924,.287,-.3597,-.1694,-.029,-.124,-.1683,.4763,-.2819,-.0332,-.0133,-.4726,.1483,-.1831,-.0945,-.046],[.7433,1.2226,.0494,-.0939,-.3886,.3875,.287,-.3596,-.1703,-.0283,-.1242,-.1683,.4796,-.2764,-.0383,-.0085,-.4714,.1504,-.1829,-.0946,-.0462],[.7384,1.2241,.0461,-.0881,-.3942,.3829,.2869,-.3596,-.1716,-.0277,-.1245,-.1683,.482,-.2723,-.0439,-.0043,-.4708,.1515,-.1827,-.0948,-.0463],[.733,1.2257,.0436,-.0835,-.3991,.3788,.2867,-.3595,-.1733,-.0271,-.1247,-.1682,.4835,-.2698,-.0498,-.001,-.4706,.152,-.1825,-.0951,-.0464],[.7271,1.2275,.0422,-.0803,-.4033,.3752,.2865,-.3593,-.1752,-.0265,-.1249,-.1682,.484,-.269,-.056,.0011,-.4706,.152,-.1822,-.0954,-.0464],[.7202,1.2298,.0414,-.0781,-.4074,.3717,.2858,-.3589,-.179,-.0258,-.1252,-.1683,.4832,-.2706,-.0631,.0024,-.4718,.1502,-.1818,-.0963,-.0463],[.712,1.2329,.0408,-.0762,-.4115,.3681,.2844,-.3579,-.1851,-.0251,-.1254,-.1683,.4811,-.2746,-.0711,.0034,-.4747,.1458,-.1811,-.098,-.046],[.7031,1.2359,.0403,-.0747,-.415,.3649,.2825,-.3565,-.1925,-.0243,-.1256,-.1684,.4786,-.2793,-.0794,.0042,-.4782,.1405,-.1804,-.0999,-.0456],[.6944,1.2385,.04,-.0736,-.4175,.3627,.2806,-.3549,-.1998,-.0238,-.1258,-.1684,.4763,-.2833,-.0873,.005,-.4813,.1356,-.1798,-.1015,-.0451],[.6865,1.2398,.0399,-.073,-.4184,.3618,.2791,-.3531,-.2057,-.0236,-.1259,-.1684,.4749,-.2849,-.0941,.006,-.4829,.1329,-.1795,-.1023,-.0448],[.6802,1.2403,.0399,-.0728,-.4182,.3619,.2781,-.3504,-.2101,-.0238,-.1257,-.1684,.4744,-.2847,-.0992,.0076,-.4833,.132,-.1795,-.1024,-.0445],[.675,1.2407,.04,-.0726,-.4177,.3621,.2774,-.3464,-.2138,-.0244,-.1254,-.1683,.4741,-.2842,-.1034,.0097,-.4835,.1314,-.1795,-.1025,-.0442],[.6696,1.241,.0401,-.0724,-.4171,.3623,.2766,-.3422,-.2174,-.0252,-.125,-.1682,.4739,-.2836,-.1074,.0118,-.4837,.131,-.1795,-.1026,-.0439],[.6631,1.2412,.0403,-.0724,-.4166,.3625,.2755,-.339,-.2212,-.0261,-.1246,-.1681,.4735,-.2831,-.1121,.0134,-.4839,.1305,-.1796,-.1027,-.0436],[.6543,1.2413,.0405,-.0723,-.4164,.3626,.274,-.3376,-.2259,-.027,-.1245,-.168,.473,-.2829,-.1185,.0141,-.4842,.1297,-.1796,-.1027,-.0433],[.6393,1.2412,.0437,-.0749,-.4179,.3605,.269,-.3384,-.232,-.028,-.1244,-.1679,.4685,-.2879,-.1286,.0107,-.4848,.1288,-.1799,-.1024,-.043],[.6166,1.2408,.051,-.0809,-.422,.3547,.2591,-.3406,-.2396,-.0294,-.1244,-.1677,.4581,-.3005,-.143,.0025,-.4855,.1277,-.1805,-.1016,-.0427],[.588,1.2403,.0596,-.0881,-.428,.3462,.2461,-.3435,-.2478,-.0307,-.1244,-.1676,.4441,-.3165,-.1602,-.0073,-.4864,.1263,-.1812,-.1006,-.0424],[.5558,1.2399,.0669,-.0942,-.4352,.3359,.2321,-.3469,-.2557,-.0317,-.1244,-.1674,.4288,-.3322,-.1786,-.0154,-.4875,.1246,-.1819,-.0998,-.0422],[.522,1.2398,.0699,-.0967,-.4429,.3247,.2191,-.3502,-.2625,-.0321,-.1244,-.1672,.4145,-.3435,-.1964,-.0189,-.4887,.1223,-.1821,-.0994,-.0421],[.4807,1.2415,.0689,-.0956,-.4554,.3058,.207,-.3544,-.2676,-.0315,-.1247,-.167,.3985,-.3516,-.2155,-.0186,-.4909,.1175,-.1818,-.1,-.0422],[.4295,1.2458,.0662,-.0929,-.474,.2771,.1945,-.3598,-.2717,-.0302,-.1256,-.1667,.3792,-.3594,-.2368,-.0177,-.4942,.1091,-.1811,-.1015,-.0423],[.3752,1.2517,.0623,-.0889,-.4936,.2466,.1816,-.3652,-.2757,-.0285,-.1266,-.1665,.3606,-.3661,-.258,-.0164,-.4977,.0992,-.18,-.1034,-.0425],[.3245,1.2581,.0578,-.0845,-.5091,.2225,.168,-.3694,-.2807,-.0271,-.1275,-.1663,.3465,-.3708,-.277,-.0146,-.5004,.0896,-.1789,-.1054,-.0427],[.2844,1.2639,.0532,-.0801,-.5154,.2126,.1537,-.371,-.2877,-.0264,-.1278,-.1661,.3409,-.3726,-.2913,-.0123,-.5016,.0821,-.1778,-.1072,-.0427],[.2507,1.2696,.0467,-.0754,-.5131,.2174,.1387,-.363,-.3023,-.0262,-.1275,-.166,.3443,-.368,-.3012,-.0018,-.5014,.0761,-.1767,-.1088,-.0427],[.2173,1.2761,.0377,-.0701,-.5074,.2293,.1231,-.3417,-.3262,-.0262,-.1267,-.1659,.3526,-.3556,-.3092,.0199,-.501,.0701,-.1754,-.1107,-.0427],[.1884,1.2824,.0284,-.0642,-.5,.2448,.1065,-.3117,-.3543,-.0261,-.1256,-.1658,.3636,-.3379,-.3161,.045,-.5004,.0649,-.1741,-.1124,-.0426],[.1681,1.2875,.0212,-.058,-.4924,.2604,.0885,-.2772,-.3815,-.0261,-.1243,-.1657,.3747,-.317,-.3232,.0657,-.4996,.0612,-.1731,-.1137,-.0425],[.1604,1.2905,.0183,-.0516,-.4863,.2727,.0689,-.2425,-.4028,-.0259,-.1231,-.1657,.3834,-.2954,-.3313,.0743,-.4987,.0598,-.1727,-.1141,-.0424],[.1616,1.2917,.0186,-.0452,-.4811,.2827,.0445,-.2026,-.4202,-.0248,-.1221,-.1658,.3906,-.2702,-.3415,.0737,-.4963,.066,-.1729,-.1137,-.0419],[.1644,1.2924,.0191,-.0385,-.4756,.293,.0151,-.1531,-.4377,-.0224,-.1212,-.1662,.3978,-.2383,-.353,.0725,-.4918,.0815,-.1735,-.1128,-.0407],[.1681,1.293,.0198,-.0314,-.4708,.3021,-.0152,-.1001,-.4529,-.0196,-.1201,-.1668,.4043,-.2022,-.3648,.0709,-.4858,.1013,-.1741,-.1116,-.0391],[.1716,1.2938,.0204,-.0236,-.4673,.3086,-.0421,-.0497,-.4637,-.0173,-.1186,-.1675,.4092,-.1642,-.3754,.0696,-.4792,.1203,-.1747,-.1106,-.037],[.174,1.295,.0206,-.0149,-.4659,.3111,-.0616,-.0079,-.4679,-.0163,-.1165,-.1685,.4116,-.1266,-.3837,.0691,-.4726,.1336,-.1749,-.1102,-.0346],[.1757,1.2979,.0173,-.0033,-.4685,.3061,-.076,.0251,-.4665,-.0165,-.1096,-.172,.4123,-.0824,-.3907,.0781,-.4645,.1425,-.1706,-.1156,-.0307],[.1773,1.3029,.0094,.0111,-.4753,.2926,-.0895,.0542,-.463,-.017,-.0955,-.179,.4127,-.0301,-.3975,.1004,-.4541,.1509,-.1593,-.1288,-.0247],[.1787,1.3089,-2e-4,.0261,-.4845,.273,-.1007,.081,-.4579,-.0177,-.0766,-.1871,.413,.0202,-.4033,.1288,-.4439,.1581,-.1431,-.1456,-.0172],[.1797,1.315,-.0083,.0394,-.4946,.2496,-.1084,.1073,-.4522,-.0187,-.0554,-.1937,.4134,.058,-.4074,.156,-.436,.163,-.1242,-.1617,-.0092],[.18,1.3202,-.0118,.0487,-.5038,.2247,-.1113,.1347,-.4464,-.0197,-.0343,-.1965,.4141,.0729,-.4089,.175,-.4329,.1649,-.1048,-.1727,-.0011],[.1792,1.3251,-.0121,.0553,-.5137,.1928,-.1099,.1649,-.4398,-.0218,-.0098,-.1951,.4156,.0726,-.4085,.1858,-.4338,.164,-.0807,-.1797,.0086],[.177,1.3303,-.0122,.0613,-.5254,.1498,-.1062,.1968,-.4316,-.0253,.0201,-.1915,.4184,.0721,-.4075,.1944,-.4359,.1615,-.0494,-.1863,.0205],[.174,1.3351,-.0123,.0663,-.5367,.1009,-.1011,.2278,-.4228,-.029,.051,-.1867,.4215,.0711,-.4064,.202,-.4385,.1578,-.0156,-.1919,.0322],[.1707,1.3385,-.0124,.0698,-.5451,.0511,-.0953,.2553,-.4144,-.032,.078,-.1815,.4245,.0698,-.4054,.2097,-.4406,.1532,.016,-.1957,.0411],[.1676,1.3399,-.0127,.071,-.5485,.0054,-.0897,.2766,-.4072,-.0333,.0968,-.1769,.4266,.0683,-.405,.2188,-.4415,.1482,.0406,-.1971,.0447],[.1641,1.3371,-.0137,.071,-.5466,-.0369,-.083,.294,-.4008,-.0321,.1097,-.1723,.428,.0631,-.4057,.2308,-.4398,.14,.0603,-.195,.0439],[.16,1.3303,-.0156,.0709,-.5415,-.0791,-.0745,.3104,-.3947,-.0294,.1214,-.1672,.4293,.0526,-.4071,.245,-.4357,.1276,.0793,-.1897,.042],[.1559,1.3223,-.0179,.0707,-.534,-.1203,-.0661,.3244,-.389,-.0261,.1311,-.1623,.4305,.0395,-.4089,.2594,-.4306,.1134,.0957,-.1833,.0394],[.1524,1.3156,-.0197,.0705,-.5251,-.1597,-.0597,.3345,-.3844,-.0233,.1377,-.1584,.4313,.0265,-.4104,.2717,-.4256,.1,.108,-.1775,.0367],[.1502,1.3127,-.0204,.0703,-.5155,-.1966,-.0572,.3392,-.3811,-.0222,.1404,-.1562,.4316,.0164,-.411,.28,-.4223,.0899,.1145,-.1743,.0343],[.1488,1.3128,-.02,.0675,-.5022,-.2327,-.0586,.3406,-.3788,-.0229,.1408,-.1553,.4315,.0093,-.4106,.2853,-.4202,.0821,.1173,-.173,.0319],[.1476,1.313,-.0188,.0606,-.4834,-.2688,-.0624,.3418,-.3767,-.0249,.141,-.1544,.4313,.0034,-.4096,.2902,-.4183,.0744,.1197,-.1719,.0293],[.1467,1.3132,-.017,.051,-.4625,-.3025,-.0676,.3427,-.3749,-.0276,.1412,-.1538,.4311,-.0021,-.4085,.2941,-.4167,.0679,.1214,-.171,.0268],[.146,1.3134,-.0147,.04,-.4427,-.3315,-.0733,.3432,-.3738,-.0305,.1414,-.1534,.4307,-.008,-.4075,.2968,-.4156,.0633,.1226,-.1705,.025],[.1458,1.3135,-.0121,.0289,-.4273,-.3532,-.0786,.3434,-.3734,-.033,.1414,-.1533,.4303,-.015,-.4071,.2977,-.4152,.0616,.1229,-.1703,.0242],[.1462,1.3134,-.0076,.016,-.4163,-.3696,-.0832,.3422,-.3741,-.0352,.1408,-.1537,.4283,-.0253,-.4075,.2941,-.4175,.0646,.1214,-.1714,.0257],[.1473,1.3133,-4e-4,2e-4,-.407,-.3842,-.0878,.3392,-.376,-.0371,.1394,-.1546,.4239,-.0386,-.4086,.2846,-.4232,.0729,.1171,-.1741,.0296],[.149,1.3131,.0082,-.0168,-.3986,-.3966,-.0927,.3351,-.3783,-.0393,.1375,-.1556,.4178,-.0519,-.4101,.271,-.4301,.0847,.1111,-.1773,.0351],[.1514,1.3129,.0168,-.0332,-.3901,-.4062,-.0986,.3307,-.3802,-.0417,.1355,-.1566,.4109,-.062,-.4119,.255,-.4361,.0987,.104,-.18,.0416],[.1544,1.3126,.024,-.0472,-.3805,-.4127,-.1059,.3268,-.3809,-.0449,.1338,-.1569,.4038,-.0661,-.4136,.2386,-.4393,.1134,.0968,-.1812,.0483],[.17,1.3101,.0295,-.0584,-.3675,-.4174,-.1176,.3228,-.3795,-.05,.1322,-.1563,.3967,-.0655,-.4153,.2197,-.4402,.1316,.0886,-.1812,.0562],[.2044,1.3046,.0342,-.0681,-.3517,-.4216,-.1344,.3183,-.3757,-.0573,.1304,-.1546,.3886,-.0641,-.4172,.1963,-.441,.1555,.0785,-.1812,.0663],[.2488,1.298,.0388,-.0773,-.3365,-.4249,-.1535,.3141,-.3704,-.0657,.1287,-.1523,.3794,-.0623,-.4193,.1697,-.4416,.1823,.0671,-.1812,.0776],[.2944,1.2924,.044,-.0871,-.325,-.4271,-.1722,.3109,-.3643,-.0738,.1274,-.1497,.3684,-.0607,-.422,.1413,-.4419,.2091,.0549,-.1812,.089],[.3326,1.2895,.0504,-.0984,-.3204,-.4279,-.1878,.3094,-.3583,-.0805,.127,-.1471,.3555,-.0598,-.4252,.1126,-.4421,.2332,.0424,-.1812,.0996],[.3673,1.2888,.0604,-.1142,-.3204,-.4263,-.2004,.3092,-.3522,-.0858,.127,-.1445,.3384,-.0596,-.4303,.0819,-.439,.2559,.0277,-.1793,.1094],[.4046,1.2883,.074,-.1341,-.3205,-.4216,-.2122,.309,-.3455,-.0907,.127,-.1417,.3157,-.0594,-.4379,.0482,-.4309,.2791,.0102,-.1743,.1192],[.4386,1.2879,.0886,-.154,-.3207,-.4141,-.223,.3089,-.3379,-.0952,.1271,-.1386,.2888,-.0593,-.4469,.0135,-.4193,.301,-.0072,-.1672,.1288],[.4634,1.2876,.1018,-.1696,-.3209,-.4042,-.2331,.3088,-.3292,-.0993,.1272,-.135,.2586,-.0592,-.4565,-.0201,-.4059,.3195,-.0217,-.1589,.1379],[.473,1.2875,.111,-.177,-.3211,-.3922,-.2424,.3087,-.3193,-.103,.1274,-.1308,.2262,-.0589,-.4657,-.0505,-.3921,.3328,-.0303,-.1507,.1463],[.4701,1.2879,.1173,-.1787,-.3378,-.3599,-.2504,.3136,-.3041,-.1061,.1296,-.1242,.1814,-.0423,-.4764,-.0813,-.3763,.3408,-.0348,-.1397,.1549],[.4619,1.2888,.1232,-.18,-.3773,-.2971,-.2571,.3253,-.283,-.109,.1346,-.115,.1222,-9e-4,-.489,-.1141,-.3567,.3463,-.0387,-.1249,.1638],[.4492,1.2902,.128,-.181,-.4252,-.2165,-.2636,.3392,-.2614,-.1116,.1405,-.1055,.0626,.0543,-.5012,-.1438,-.335,.3511,-.0418,-.11,.172],[.4328,1.2918,.1314,-.1816,-.4669,-.1305,-.2711,.3508,-.2446,-.1142,.1455,-.0981,.0166,.112,-.5103,-.1654,-.3129,.357,-.0438,-.0984,.1783],[.4134,1.2935,.1326,-.1818,-.4876,-.0517,-.2806,.3557,-.2378,-.1169,.1475,-.0951,-.0018,.1611,-.5139,-.1738,-.2922,.3658,-.0445,-.0938,.1816],[.3753,1.2954,.1248,-.1698,-.4924,.0226,-.2966,.3424,-.2386,-.1206,.1446,-.0964,-.0011,.1983,-.5083,-.1533,-.2743,.3844,-.0351,-.0946,.1829],[.3155,1.2978,.1061,-.1427,-.4958,.0987,-.3168,.3177,-.2402,-.1243,.1391,-.0988,1e-4,.234,-.4926,-.1112,-.2568,.4117,-.0177,-.0965,.1839],[.2543,1.3005,.0832,-.1144,-.497,.1692,-.3327,.3039,-.241,-.1259,.1362,-.1001,8e-4,.2778,-.4685,-.076,-.2351,.4378,-.0083,-.0989,.1842],[.1942,1.3035,.0463,-.0831,-.4859,.2304,-.3438,.3034,-.2276,-.1233,.1393,-.0976,-.0051,.3607,-.3983,-.0595,-.1937,.4642,-.0086,-.1033,.1831],[.1408,1.3074,.0156,-.0621,-.4638,.2883,-.3495,.3032,-.1986,-.1206,.1447,-.0914,-.0111,.4182,-.2637,-.0415,-.1648,.4795,-.0089,-.1064,.1819],[.1011,1.3142,.007,-.059,-.4357,.3488,-.3499,.3207,-.1457,-.1282,.1488,-.0702,.11,.3369,.0817,.0037,-.1977,.4667,.005,-.1042,.1828],[.0755,1.323,.0035,-.0579,-.4001,.404,-.35,.3525,-.0813,-.1359,.1538,-.04,.2311,.2304,.4015,.0491,-.2306,.4539,.0235,-.0989,.1847],[.0649,1.3338,.0228,-.0639,-.3583,.4498,-.3247,.3897,-.031,-.1282,.1651,-.0144,.2188,.1834,.4824,.0733,-.2025,.4664,.0322,-.0829,.1914],[.0587,1.3441,.0492,-.0715,-.3143,.4864,-.2816,.4201,.019,-.1141,.1756,.0108,.1935,.1616,.5266,.0847,-.1555,.486,.0363,-.0614,.1997],[.0552,1.351,.0603,-.0746,-.2727,.5139,-.2444,.4332,.0806,-.0992,.1802,.0376,.1506,.1617,.5535,.0812,-.115,.5001,.0341,-.0441,.2051],[.0526,1.3574,.0694,-.0761,-.2367,.5332,-.2083,.4389,.1335,-.0839,.1822,.0593,.1103,.1619,.5694,.0747,-.0791,.5107,.0303,-.0297,.2089],[.0493,1.3653,.0804,-.0741,-.2076,.546,-.1744,.438,.1621,-.0703,.1821,.0704,.092,.1698,.5773,.0681,-.0544,.5162,.0273,-.0201,.2107],[.0475,1.3724,.0901,-.0704,-.1889,.5524,-.1473,.4356,.1859,-.0596,.1819,.0798,.0827,.1802,.5819,.06,-.0327,.5201,.024,-.0117,.2119],[.0482,1.3777,.098,-.0658,-.1824,.553,-.1318,.4278,.2099,-.0539,.1789,.0899,.0811,.1851,.585,.0471,-.0046,.5242,.0186,-4e-4,.2131],[.0502,1.3804,.1025,-.0627,-.1783,.5532,-.1181,.4117,.2398,-.0486,.1721,.1028,.0797,.1875,.5864,.0385,.0121,.5264,.015,.0064,.2137],[.0721,1.3695,.1031,-.0675,-.1746,.5528,-.1019,.3707,.3022,-.0418,.1535,.1303,.0753,.1856,.586,.0438,.008,.5246,.0175,.0041,.2132],[.1187,1.3499,.1036,-.0782,-.1726,.5516,-.0807,.3081,.374,-.0324,.1251,.1612,.072,.1812,.5849,.0557,-.0026,.5202,.0232,-.0015,.212],[.2142,1.3305,.1127,-.1021,-.1818,.5436,-.0421,.2394,.431,-.0153,.0948,.1842,.0744,.1711,.5801,.0891,-.0359,.5107,.0379,-.0164,.2084],[.3302,1.3096,.1213,-.1302,-.204,.5264,.0096,.1495,.4746,.0069,.0562,.2002,.0785,.1522,.571,.1158,-.1042,.4903,.0495,-.046,.2003],[.4145,1.289,.1119,-.1474,-.259,.4893,.0697,.0076,.4979,.031,-.0019,.2068,.0823,.1106,.5564,.112,-.2728,.4157,.046,-.1178,.1683],[.4887,1.2786,.0911,-.1421,-.371,.408,.1081,-.138,.4748,.046,-.062,.1951,.2189,-.161,.4892,.0617,-.3975,.3158,.0235,-.1674,.1261],[.6983,1.1253,.0748,-.2618,-.3868,.259,.2243,-.3057,.2908,.0461,-.1808,-.0688,.3821,-.3001,.2508,-.0317,-.4555,.1611,-.1215,-.1628,.0022],[.7434,1.1955,.066,-.1773,-.4682,.2136,.3181,-.3749,.0588,-.0143,-.1255,-.1727,.4314,-.3596,.0354,-.0292,-.482,.1066,-.1806,-.0986,-.0459],[.7588,1.2084,.0578,-.1442,-.4553,.2686,.3366,-.3573,.0019,-.0279,-.1185,-.174,.4545,-.33,-.0075,-.0031,-.479,.1331,-.1828,-.0958,-.0433]];var e1={receive:[[.1116,1.3673,.176,-.0993,.1716,.2463,-.1758,-.2704,-.4721,.0958,-.4973,.0238,.0451,-.2051,.0336,-.0136,-.4091,-.3964,-.1192,-.486,-.0453,-.0262,-.2073,.0355],[.1112,1.3675,.176,-.0997,.1719,.2453,-.1755,-.2703,-.4722,.0958,-.4973,.0238,.0451,-.2051,.0336,-.0134,-.409,-.3965,-.119,-.486,-.0453,-.0261,-.2073,.0355],[.1104,1.3681,.176,-.1005,.1725,.2433,-.1747,-.2702,-.4725,.096,-.4973,.0238,.0452,-.2051,.0336,-.013,-.4088,-.3967,-.1187,-.4861,-.0454,-.026,-.2073,.0355],[.1094,1.3689,.176,-.1019,.1733,.2404,-.1734,-.27,-.473,.0962,-.4973,.024,.0452,-.2051,.0336,-.0123,-.4082,-.3972,-.118,-.4863,-.0453,-.0259,-.2073,.0355],[.1088,1.3698,.176,-.1043,.1741,.2369,-.1719,-.2692,-.4739,.0967,-.4971,.0245,.0453,-.205,.0337,-.0115,-.4072,-.3981,-.117,-.4865,-.0447,-.0257,-.2073,.0356],[.1089,1.3703,.176,-.1082,.1748,.2333,-.1704,-.2675,-.4752,.0973,-.4969,.0256,.0455,-.2049,.0339,-.0106,-.4053,-.3997,-.1158,-.4868,-.0434,-.0254,-.2072,.0359],[.1093,1.3709,.1761,-.1136,.1755,.2302,-.1689,-.2648,-.477,.0981,-.4966,.0275,.0456,-.2049,.0341,-.0097,-.4025,-.4021,-.1145,-.4872,-.0409,-.0253,-.2072,.0362],[.108,1.3729,.1763,-.1203,.1763,.2275,-.1673,-.2615,-.4791,.0988,-.4964,.0295,.0456,-.2049,.0342,-.0086,-.3991,-.4051,-.1132,-.4877,-.0379,-.0252,-.2071,.0364],[.1027,1.3776,.1766,-.1271,.1775,.2245,-.165,-.2586,-.4813,.0992,-.4964,.031,.0454,-.205,.034,-.007,-.396,-.4081,-.1118,-.4885,-.0353,-.0254,-.2072,.0362],[.0925,1.3853,.1767,-.1322,.1794,.2204,-.1614,-.2573,-.4832,.0989,-.4968,.031,.0451,-.2052,.0336,-.0048,-.3939,-.4103,-.1104,-.4893,-.0345,-.0257,-.2074,.0355],[.0783,1.3953,.1766,-.1345,.1819,.215,-.1565,-.2581,-.4844,.0979,-.4975,.0292,.0446,-.2055,.033,-.0018,-.3936,-.4111,-.1089,-.4902,-.0361,-.0262,-.2077,.0344],[.0622,1.4064,.1762,-.1349,.1847,.2088,-.1518,-.2604,-.4848,.0969,-.4983,.0257,.0444,-.2058,.0324,.0015,-.395,-.4104,-.1075,-.4908,-.0401,-.0267,-.208,.0333],[.0473,1.4162,.1758,-.1361,.187,.2027,-.1476,-.2629,-.4847,.0962,-.4988,.022,.0445,-.2059,.0321,.0049,-.3969,-.4087,-.1063,-.491,-.0449,-.0271,-.2081,.0327],[.0368,1.4228,.1755,-.1401,.1887,.197,-.1443,-.2639,-.485,.0964,-.4988,.0196,.0449,-.2057,.0323,.0081,-.3981,-.4072,-.1053,-.4908,-.049,-.0273,-.2081,.0328],[.0311,1.4252,.1753,-.1475,.1895,.1928,-.1417,-.2632,-.4861,.0985,-.4982,.0186,.0459,-.2054,.0327,.0113,-.3977,-.4076,-.1039,-.4906,-.0527,-.0271,-.208,.033],[.0286,1.4238,.1747,-.1574,.1895,.1906,-.1396,-.2625,-.4878,.1039,-.4968,.0181,.0476,-.2048,.0329,.0143,-.3964,-.4099,-.1011,-.4907,-.0578,-.0265,-.2082,.0327],[.0283,1.4193,.1732,-.1663,.1879,.1915,-.1383,-.2637,-.489,.1121,-.4947,.0168,.0497,-.2043,.0329,.0166,-.3961,-.4124,-.0971,-.4911,-.0653,-.0259,-.2085,.0317],[.0319,1.4129,.1706,-.1719,.1847,.1947,-.1381,-.2682,-.488,.1228,-.4917,.0172,.0518,-.2036,.0334,.0182,-.3994,-.4118,-.0918,-.4919,-.0721,-.0252,-.2089,.0311],[.0459,1.4104,.1669,-.1719,.1824,.1971,-.1403,-.281,-.48,.1368,-.4865,.0336,.0544,-.2021,.0372,.021,-.4113,-.4006,-.0847,-.4945,-.0626,-.0238,-.2087,.0342],[.0754,1.4083,.1627,-.1633,.1829,.1978,-.148,-.3061,-.46,.1516,-.4756,.08,.0566,-.1998,.0451,.0263,-.4339,-.3734,-.0788,-.4975,-.0213,-.0229,-.2072,.0422],[.1158,1.3948,.159,-.1448,.187,.1964,-.1614,-.3416,-.4269,.1617,-.4544,.1504,.0573,-.1975,.0533,.0311,-.4628,-.3332,-.0777,-.494,.0484,-.0238,-.205,.0505],[.1591,1.3628,.156,-.1199,.194,.1947,-.1766,-.3815,-.3844,.1644,-.4232,.2236,.0566,-.1964,.0575,.0327,-.4907,-.2887,-.0813,-.4792,.1266,-.0259,-.2034,.0545],[.1983,1.3063,.1527,-.0943,.2025,.1949,-.1877,-.411,-.3502,.1635,-.3948,.2726,.0555,-.1975,.0536,.0308,-.5082,-.2595,-.0881,-.4604,.1836,-.0278,-.2038,.0508],[.2287,1.2167,.1479,-.0756,.2104,.1993,-.1882,-.4088,-.3596,.1674,-.3968,.2625,.0538,-.2017,.036,.0294,-.5012,-.2788,-.0949,-.4598,.1802,-.0272,-.2071,.0355],[.2503,1.1456,.1434,-.0607,.2181,.2054,-.1866,-.3912,-.3823,.17,-.4131,.231,.0511,-.2042,.0248,.0274,-.4838,-.311,-.1022,-.4669,.1555,-.0259,-.2089,.0261],[.262,1.1136,.1406,-.0485,.2255,.211,-.1878,-.3751,-.3972,.168,-.4263,.2081,.0491,-.2052,.0201,.0247,-.4694,-.3326,-.1094,-.4707,.1403,-.0251,-.2096,.0209],[.2624,1.1169,.1389,-.0403,.2312,.2158,-.1914,-.3695,-.399,.1648,-.4304,.2047,.0494,-.2047,.0242,.0233,-.464,-.3392,-.114,-.4695,.1428,-.0238,-.2094,.0242],[.2502,1.1492,.1379,-.0386,.2339,.2198,-.193,-.3787,-.3871,.1642,-.4245,.2201,.0521,-.2026,.0352,.0261,-.4692,-.3305,-.1128,-.4641,.1623,-.0214,-.2084,.0345],[.2289,1.2028,.1384,-.0444,.233,.222,-.1909,-.4026,-.3603,.1672,-.4069,.2513,.0563,-.1999,.0439,.0334,-.4842,-.3057,-.1058,-.4525,.1973,-.0187,-.2074,.042],[.2039,1.2683,.1405,-.0563,.2287,.2218,-.1856,-.4381,-.3164,.1735,-.377,.293,.0611,-.197,.0507,.0446,-.5063,-.2643,-.0936,-.433,.2437,-.0165,-.2066,.0473],[.1796,1.3282,.1434,-.0735,.2212,.2199,-.1815,-.4736,-.2633,.1851,-.3422,.3285,.0664,-.1948,.053,.0587,-.5273,-.217,-.078,-.4104,.2863,-.0148,-.2064,.0487],[.1607,1.375,.1471,-.0924,.2119,.2168,-.1797,-.5025,-.2064,.2003,-.3072,.3543,.0709,-.1933,.0528,.0729,-.5436,-.169,-.062,-.3872,.3213,-.0143,-.2066,.0483],[.149,1.3981,.1509,-.1104,.2021,.2136,-.1793,-.5205,-.1613,.22,-.279,.3653,.0738,-.1932,.049,.0863,-.5523,-.1347,-.0471,-.3702,.3428,-.0146,-.2073,.0446],[.1454,1.3977,.1536,-.1249,.1926,.2112,-.1799,-.5289,-.1353,.2437,-.2595,.3631,.075,-.1941,.0433,.0988,-.5542,-.1203,-.034,-.3618,.3517,-.0153,-.2083,.0392],[.1475,1.3856,.155,-.1357,.1842,.2095,-.1815,-.5317,-.1239,.2689,-.2454,.3536,.0748,-.1951,.0386,.1105,-.5518,-.1212,-.0228,-.3587,.3542,-.0164,-.2089,.0349],[.1527,1.3727,.1557,-.144,.1773,.208,-.1841,-.5319,-.1191,.2929,-.2323,.3424,.0738,-.1958,.0363,.1213,-.5473,-.1297,-.0138,-.3561,.3563,-.018,-.209,.0327],[.1594,1.3631,.1561,-.1512,.1717,.2063,-.1871,-.5312,-.1166,.3146,-.218,.3321,.0726,-.1963,.0355,.1314,-.5415,-.1417,-.0066,-.3514,.3604,-.0196,-.2088,.0319],[.1665,1.3587,.1562,-.1581,.1673,.2045,-.1902,-.5307,-.1125,.3328,-.2015,.3247,.0714,-.1965,.0359,.1408,-.5356,-.1529,-.0015,-.343,.3682,-.0213,-.2085,.0324],[.1734,1.3638,.1562,-.1647,.1642,.2023,-.1933,-.532,-.098,.3448,-.1811,.3248,.0704,-.1963,.0385,.1492,-.5326,-.1538,9e-4,-.3269,.3832,-.0232,-.2078,.0352],[.1789,1.3715,.156,-.1721,.1621,.2002,-.1958,-.5343,-.0781,.3526,-.1606,.3277,.0693,-.1964,.0402,.1559,-.5322,-.148,8e-4,-.3073,.3998,-.0248,-.2073,.0372],[.1834,1.3837,.1557,-.1791,.161,.198,-.1976,-.537,-.048,.3547,-.1401,.3355,.0683,-.1962,.0426,.1606,-.5354,-.1296,-.0016,-.2833,.4184,-.0262,-.2066,.0402],[.1871,1.3972,.1553,-.1852,.1605,.1961,-.1983,-.5389,-.009,.3524,-.1213,.3459,.0676,-.1961,.0447,.1633,-.541,-.0989,-.0054,-.2573,.4361,-.0271,-.2061,.043],[.1891,1.4149,.1547,-.1903,.1603,.1947,-.1971,-.5382,.0407,.3457,-.1057,.3588,.0673,-.1957,.0472,.164,-.5474,-.0532,-.0092,-.2313,.452,-.0272,-.2056,.0461],[.1875,1.4341,.1538,-.1949,.1596,.1948,-.1936,-.535,.0883,.3386,-.0969,.3691,.0678,-.1954,.0488,.1639,-.5512,-.0063,-.0105,-.2123,.4625,-.026,-.2055,.0481]],march:[[.0462,.0432,1.4341,-.7737,.3597,1.267,.2127,.6095,.2298,1.1772,.409],[.0384,.0483,1.4308,-.7636,.3357,1.2639,.2059,.6197,.2304,1.1766,.4347],[.0362,.0538,1.4278,-.745,.31,1.2559,.2002,.6129,.2494,1.175,.4573],[.0382,.0596,1.4261,-.7206,.2894,1.2449,.1934,.5924,.2791,1.1717,.476],[.0441,.0653,1.4259,-.6913,.2742,1.2313,.1836,.5597,.3163,1.1665,.4903],[.0537,.0703,1.4273,-.6572,.263,1.2158,.1697,.5159,.3591,1.1593,.4997],[.0664,.0742,1.43,-.6175,.2549,1.1995,.1517,.4618,.4059,1.1502,.504],[.0811,.0764,1.4334,-.5719,.2489,1.1834,.1299,.3983,.4548,1.1394,.503],[.0964,.0769,1.4374,-.5206,.2441,1.1687,.1051,.3263,.5042,1.127,.4967],[.111,.0758,1.4415,-.4644,.2396,1.1561,.0785,.2467,.5524,1.1134,.485],[.1238,.0735,1.4456,-.4038,.2351,1.1461,.0514,.1608,.5976,1.0988,.4682],[.1334,.0708,1.4496,-.3395,.23,1.1386,.0262,.0701,.6386,1.084,.4467],[.1381,.0685,1.4532,-.2726,.2249,1.1323,.0084,-.0223,.6744,1.0705,.4222],[.1365,.0671,1.4559,-.2033,.2208,1.126,.0018,-.1138,.7037,1.0619,.3979],[.1292,.066,1.4573,-.129,.2193,1.121,.0034,-.207,.7222,1.0623,.3764],[.1187,.063,1.4581,-.0476,.2211,1.1191,.0139,-.3074,.7248,1.0732,.3565],[.1094,.0566,1.4595,.0378,.2246,1.1211,.0381,-.4107,.7124,1.0927,.3348],[.1056,.049,1.4619,.1211,.2273,1.1269,.0766,-.5018,.6918,1.1176,.3099],[.1091,.0426,1.4647,.1984,.2281,1.1352,.1256,-.5692,.669,1.1446,.2826],[.1197,.0387,1.4683,.2699,.2276,1.1439,.1791,-.6127,.6456,1.1711,.2539],[.1356,.0368,1.4735,.3379,.2278,1.1507,.2311,-.6376,.6201,1.196,.2244],[.1546,.0359,1.4803,.4015,.2284,1.1556,.2783,-.6496,.5903,1.219,.1945],[.174,.0358,1.4874,.4565,.2278,1.1596,.3203,-.6521,.5558,1.2391,.1645],[.1925,.0366,1.4938,.4997,.2245,1.1637,.3572,-.6456,.5175,1.2549,.1345],[.2094,.0387,1.4993,.5301,.2192,1.1676,.3893,-.63,.4775,1.2653,.1045],[.2238,.0423,1.5036,.5474,.2158,1.1708,.4171,-.6061,.4397,1.2701,.0754],[.2353,.0468,1.5068,.5503,.2204,1.1726,.4415,-.5766,.4093,1.2697,.0487],[.2444,.0516,1.5092,.5403,.2346,1.1726,.4624,-.5433,.3883,1.2653,.0251],[.2516,.0563,1.5111,.5232,.2527,1.1708,.4777,-.5094,.3772,1.2581,.0083],[.2579,.0603,1.513,.5046,.2684,1.1671,.4864,-.477,.3758,1.2488,.0016],[.2631,.0623,1.5155,.4818,.2839,1.1614,.491,-.4422,.3796,1.2386,5e-4],[.2665,.0615,1.5184,.4516,.3018,1.1537,.4932,-.4025,.3848,1.2288,5e-4],[.267,.0582,1.5218,.4139,.322,1.1439,.4929,-.3585,.3901,1.2206,4e-4],[.2637,.0533,1.5254,.3701,.3433,1.1324,.4898,-.312,.3945,1.2148,4e-4],[.2555,.048,1.5291,.322,.3644,1.1198,.4839,-.2641,.398,1.2119,4e-4],[.2415,.0432,1.5332,.2702,.3846,1.1062,.4751,-.2148,.4002,1.212,4e-4],[.2204,.0396,1.5373,.2148,.4035,1.0923,.4636,-.1641,.4011,1.215,3e-4],[.192,.038,1.5398,.151,.423,1.0792,.4489,-.1121,.3986,1.2189,2e-4],[.1587,.0385,1.5382,.0633,.4502,1.0696,.4293,-.0569,.3866,1.2205,1e-4],[.1251,.0413,1.5318,-.0536,.488,1.0671,.4055,.002,.3625,1.2185,7e-4],[.0961,.0463,1.5212,-.1762,.5243,1.0742,.3822,.0604,.3353,1.2131,.0052],[.0754,.0521,1.5089,-.2885,.5488,1.0897,.36,.1169,.3122,1.2056,.0211],[.0657,.0572,1.4981,-.3909,.5596,1.1097,.3348,.1738,.2939,1.198,.054],[.0669,.0602,1.4891,-.4843,.5567,1.1331,.3065,.2329,.2799,1.1921,.1017],[.0756,.06,1.4805,-.5673,.5404,1.1605,.2794,.2959,.2703,1.1878,.1569],[.0852,.0562,1.4714,-.6377,.5133,1.1904,.2579,.3631,.2656,1.184,.2119],[.089,.0498,1.4619,-.694,.4795,1.2184,.2436,.4305,.2641,1.1805,.2622],[.0844,.0434,1.4524,-.7354,.443,1.2404,.2348,.4918,.2629,1.1782,.3069],[.0736,.0394,1.444,-.7612,.4071,1.2551,.2282,.5423,.2585,1.1773,.3462],[.0596,.0396,1.4379,-.7731,.3792,1.2637,.221,.582,.2457,1.1772,.38]]};var{sin:Oa,cos:yf,min:Ba,max:vi}=Math,{receive:k3,march:H3}=e1;var Wt=(i,e,t,n)=>i.set(e,n,-t);function V3(i,e,t){if(!(i!=null&&i.length))return!1;let n=0,s=i.length/4-1;for(;s-n>1;){let o=n+s>>1;i[4*o]<=e?n=o:s=o}n*=4,s*=4;let r=Qs((e-i[n])/(i[s]-i[n]||1));return t.set(Oe(i[n+1],i[s+1],r),Oe(i[n+2],i[s+2],r),Oe(i[n+3],i[s+3],r)).multiplyScalar(.005),!0}function G3(i,e){if(!(i!=null&&i.length))return 0;let t=0,n=(i.length-3)/2;for(;n-t>1;){let s=t+n>>1;i[2*s+1]<=e?t=s:n=s}return t=t*2+1,n=n*2+1,.01*Oe(i[t+1],i[n+1],Qs((e-i[t])/(i[n]-i[t]||1)))}function W3(i,e,t){if(!(i!=null&&i.length)||e<i[0]||e>i[i.length-12])return 0;let n=0,s=i.length/12-1;for(;s-n>1;){let o=n+s>>1;i[12*o]<=e?n=o:s=o}if(n*=12,s*=12,!i[n+1]&&!i[s+1])return 0;let r=Qs((e-i[n])/(i[s]-i[n]||1));for(let o=1;o<12;o++)t[o]=.01*Oe(i[n+o],i[s+o],r);return t[1]}function ai(i,e,t,n){let s=i.length(),r=e.length(),o=vi(0,-i.dot(e)/vi(.001,s*r));i.lerp(e,t);let a=o*t*(1-t)*s;i.x+=a*.86*n,i.z+=a*1.73,i.setLength(Oe(s,r,t))}function t1(i,e,t,n){let r=(G,Z=1)=>tr(i,e[n+G],t,432*Z,n+" \u2022 "+G),o=r("Coat"),a=r("Head"),c=r("Arm",2),l=r("Mitt",2),u=r("Leg",2),h=r("Shin",2),f=r("Foot",2),d=[r("PalmL"),r("PalmR")],p=[o,a,c,l,u,h,f,...d],y=new Ce,g=new Float32Array(12);for(let G of d)G.setColorAt(0,y);if(n==="Amber")for(let G of[o,c,l,u]){y.setRGB(...G===o?[1.372,1.398,1.465]:[1.264,1.252,1.277]);for(let Z=0;Z<G.instanceMatrix.count;Z++)G.setColorAt(Z,y)}let m=new et,_=new et,w=new et,M=new et,T=new et,b=new et,A=new Fe,x=new N,E=new N,L=new N,O=new N,z=new N,P=new N,I=new N,U=new N,W=new N,H=new N;function j(G,Z){Z.updateMatrix(),A.multiplyMatrices(m.matrix,Z.matrix),G.setMatrixAt(G.count++,A)}function V(G,Z,se,oe){P.subVectors(se,Z);let ke=P.length();_.position.copy(Z),_.quaternion.setFromUnitVectors(gf,P.multiplyScalar(1/vi(ke,1e-4))),_.scale.set(1,ke/oe,1),j(G,_)}return{begin(){for(let G of p)G.count=0},person(G,Z,se,oe,ke,Ne,le,X){var xe,me,Te,Ie;let J=Z-ke,re=oe.catchAt===void 0?0:Cn(-9,oe.atRail?0:-2,se-oe.catchAt)*Cn(24,10,se-oe.catchAt),ge=re?k3[Ba(43,vi(0,Math.round(se-oe.catchAt)+22))]:null;Ne*=1-re;let ce=Cn(2.12,.68,J),Be=Cn(1.53,-.24,J),dt=(xe=oe.joints)==null?void 0:xe[1],De=G3(dt,se),ze=Qm[(Math.round(se)-((dt==null?void 0:dt[0])||0)+100)%100],He=(me=oe.joints)==null?void 0:me[5],Xe=He&&se>=He[0]&&se<=He[1],ut=Xe?(Math.round(se)-He[0]+He[2]+50)%50:0,st=Xe?H3[ut]:null,pt=Xe?He[3]*(1-De)*(1-re)*Cn(He[0],He[0]+8,se)*Cn(He[1],He[1]-10,se):0,at=Xe&&He[4]?Cn(17,4,Math.abs(se-He[4])):0,vt=Oa(se*.059+oe.phase),B=Oa(se*.277+oe.phase),It=Oe(oe.yaw+.1*vt+.18*B*Ne,ze[2],De),Ze=Oe(.115+.716*Be+.14*ce+.088*Ne+.075*B,ze[0],De),R=Oe(1.338-.159*Be-.046*Ne,ze[1],De);st&&(It=Oe(It,st[0],pt),Ze=Oe(Ze,st[1],pt),R=Oe(R,st[2],pt)),ge&&(Ze=Oe(Ze,ge[0],re),R=Oe(R,ge[1],re),It=Oe(It,ge[2],re));let v=(1-De)*(1-re)*(1-pt);$n(T,Ze,.063*B*v,-.048*vt*v),T.scale.set(1,1.047,1),Wt(T.position,0,0,-1.338*T.scale.y).applyQuaternion(T.quaternion),T.position.y+=R,T.updateMatrix(),V3((Te=oe.joints)==null?void 0:Te[0],se,x)||x.set(-.261+.106*ce+.026*vt,.185+.013*B,.305+.034*vt),ge&&(x.x=Oe(x.x,ge[3],re),x.y=Oe(x.y,ge[4],re),x.z=Oe(x.z,ge[5],re)),$n(b,x.x,x.y,x.z-It),b.scale.set(1.03,1.013,1.03),Wt(b.position,0,-.008,2.626).applyMatrix4(T.matrix),b.updateMatrix(),$n(m,0,0,It),m.scale.set(oe.size,1,oe.size),Wt(E,0,.09,4.004-2.626).applyMatrix4(b.matrix),E.multiply(m.scale).applyQuaternion(m.quaternion);let D=E.y-.18,q=oe.gold?4.081:4.097-.012*ce,Q=(D-q)/(le[2]-q),ue=oe.gold?.009:.016-.007*ce,pe=G+ue+(le[0]-G)*Q-E.x,ee=Z+.882*ue+(le[1]-Z)*Q+E.z;ee=vi(ee,ke+.607);let ne=vi(0,ke+1.061-ee);nn(m,pe,ee,-.18+oe.hop),m.updateMatrix(),j(o,T),j(a,b),X.add(pe+.103,ee-.057,-.18,.94,.8);let ae=ce,Re=ee-ke;for(let he=-1;he<=1;he+=2){let F=oe.phase+he*1.683+se*oe.frequency,de=.5+.5*Oa(F),te=Cn(.38,.9,de)*(he===oe.side?1:.83),fe=Ne*.393*B*he;Wt(L,he*.532,0,2.398).applyMatrix4(T.matrix);let _e=.32-.041*te,ie=-.21+.114*te+.31*fe,Ue=-.442+.934*te;Wt(O,he*Oe(_e,.184,ae),Oe(ie,-.389,ae),Oe(Ue,-.016+.21*de+.54*te,ae)),O.normalize().multiplyScalar(.516+.083*te*(1-ae)).add(L),U.subVectors(O,L),Wt(z,he*(.134+.214*Oa(F*2.04)),Ba(.075,.51*fe-.36+.327*de),-.648+1.396*te),z.normalize().multiplyScalar(.697+.057*te).add(O);let we=vi(.73,Ba(1.79,Re+.043+.149*Oa(F*1.415)));if(z.x=Oe(z.x,he*(.568+.141*de),ae),z.y=Oe(z.y,1.92+.21*de+.99*te,ae),z.z=Oe(z.z,we,ae),P.subVectors(z,O),P.setLength(Ba(.825,vi(.585,P.length()))),W.copy(P).multiplyScalar(.71),H.copy(P).setLength(.209),st){let ht=he*yf(ut*vn/25);if(Wt(x,he*.188,-.098+.362*ht,-.494).setLength(.562),ai(U,x,pt,he),Wt(x,he*.032,-.193+.235*ht,-.424).setLength(.506),ai(W,x,pt,he),Wt(x,-he*.043,-.107+.063*ht,-.179).setLength(.213),ai(H,x,pt,he),at){let ar=at*pt;ai(U,Wt(x,he*.43,-.161,.275),ar,he),ai(W,Wt(x,he*.29,-.188,.381),ar,he),ai(H,Wt(x,he*.061,-.104,.168),ar,he)}}let xt=he<0?0:1,Qe=W3((Ie=oe.joints)==null?void 0:Ie[xt+2],se,g)*(1-De),sn=1-.085*te;if(Qe>.001&&(ai(U,Wt(x,g[2],g[3],g[4]),Qe,he),ai(W,Wt(x,g[5],g[6],g[7]),Qe,he),ai(H,Wt(x,g[8],g[9],g[10]),Qe,he),sn=Oe(sn,g[11],Qe)),De>.001){let ht=he<0?3:12;U.lerp(Wt(x,ze[ht],ze[ht+1],ze[ht+2]),De),W.lerp(Wt(x,ze[ht+3],ze[ht+4],ze[ht+5]),De),H.lerp(Wt(x,ze[ht+6],ze[ht+7],ze[ht+8]),De)}if(ge){let ht=he<0?6:15;ai(U,Wt(x,ge[ht],ge[ht+1],ge[ht+2]),re,he),ai(W,Wt(x,ge[ht+3],ge[ht+4],ge[ht+5]),re,he),ai(H,Wt(x,ge[ht+6],ge[ht+7],ge[ht+8]),re,he),sn=Oe(sn,.92,re)}U.lengthSq()<.132&&U.setLength(.364),W.lengthSq()<.104&&W.setLength(.323),H.lengthSq()<.026&&H.setLength(.161),O.copy(L).add(U),I.copy(O).add(W),z.copy(I).add(H),V(c,L,O,.576),V(l,O,I,.505);let Pn=d[xt];Pn.setColorAt(Pn.count,y.setScalar(sn)),V(Pn,I,z,.213);let So=B*he,bo=Ne*(1-ae),Ha=bo*.483*So,li=.095+.19*ne+bo*(.221+.363*vi(0,So)),Oi=Ha-.48*li+.656*ne,rr=R/1.36,or=.074*(Oi+li)+.57*bo*vi(0,So);if(st){let ht=he>0?3:7;Oi=Oe(Oi,st[ht]+.52*ne,pt),li=Oe(li,st[ht+1]+.13*ne,pt),rr=Oe(rr,st[ht+2],pt),or=Oe(or,st[ht+3],pt)}let Bi=.614*yf(Oi)+.443*yf(Oi+li);$n(nn(_,he*.257,.307*ne,R),Oi,-he*.05,he*.073),_.scale.set(1,Ba(rr,(R-.285)/vi(.54,Bi)),1),j(u,_),w.position.set(0,-.614*_.scale.y,0).applyQuaternion(_.quaternion).add(_.position),w.quaternion.copy(_.quaternion),w.rotateX(li),w.scale.copy(_.scale),j(h,w),M.position.set(0,-.443*w.scale.y,0).applyQuaternion(w.quaternion).add(w.position),M.quaternion.copy(w.quaternion),M.rotateX(or-Oi-li),j(f,M)}},end(){for(let G of p)G.visible=G.count>0,G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0)}}}var mu=`
    void riverDepth(inout vec4 eye, float y) {
        float submerged=min(y, .30*y-.86);
        eye.xyz*=(cameraPosition.y-submerged)/(cameraPosition.y-y);
    }
`;var{sin:nr,cos:gu,PI:yo,exp:rw,abs:ow,sqrt:aw,min:n1,max:lw,round:cw,floor:uw,ceil:hw}=Math,fw=yo*2;var X3=i=>i<0?0:i>1?1:i*i*(3-2*i),i1=(i,e,t)=>X3((t-i)/(e-i)),Mo=(i,e=0,t=0,n=0)=>[i[0]+e,i[1]+t,i[2]+n];function s1(i){let e=(i+1)*1831565813|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Mf=1;var Sf=3;var l1=5;var c1=7,u1=8;var ir=12;var h1=15,f1=16;var d1=18;var q3=`
  ${mu}
  attribute vec4 modifiers;
  attribute vec3 tint;
  varying vec2 coord;
  varying vec4 colour;
  void main(){
    vec2 cell=vec2(mod(modifiers.x,5.),4.-floor(modifiers.x*.2));
    coord=(cell+(uv*.981+.0095))*.20;
    colour=vec4(tint,modifiers.y);
    vec4 worldPos=modelMatrix*instanceMatrix*vec4(position,1.);
    vec4 positionV=viewMatrix*worldPos;
    if(modifiers.w>.5)riverDepth(positionV,worldPos.y);
    else positionV.xyz*=1.-modifiers.z;
    gl_Position=projectionMatrix*positionV;
  }`,Y3=`
  uniform sampler2D tex;
  varying vec2 coord;
  varying vec4 colour;
  void main(){
    vec4 c=texture2D(tex,coord)*colour;
    if(c.a<.004)discard;
    gl_FragColor=c;
  }`,za=class{constructor(e,t,n,s,r){let o=new zt(1,1);this.m=new pn(new Float32Array(n*4),4,!1).setUsage(Zt),this.c=new pn(new Float32Array(n*3),3,!1).setUsage(Zt),o.setAttribute("modifiers",this.m),o.setAttribute("tint",this.c);let a=new it({vertexShader:q3,fragmentShader:Y3,transparent:!0,depthWrite:!1,toneMapped:!1,depthTest:r,side:Bn,uniforms:{tex:{value:t}}});this.mesh=new Dn(o,a,n),this.mesh.name="Catch \u2022 particles "+s,this.mesh.frustumCulled=!1,this.mesh.renderOrder=s,this.mesh.instanceMatrix.setUsage(Zt),this.max=n,this.count=0,e.add(this.mesh)}put(e,t,n,s,r){if(n<.003)return;if(this.count>=this.max)throw new Error("Particle pool exhausted "+this.max);let o=this.count++;this.mesh.setMatrixAt(o,e);let a=t===ir||t===Mf||t===Sf;this.m.setXYZW(o,t,n,r,a?1:0),this.c.setXYZ(o,(s>>16&255)/255,(s>>8&255)/255,(s&255)/255)}flush(){if(this.mesh.visible=!!this.count,this.mesh.count=this.count,!!this.count)for(let e of[this.mesh.instanceMatrix,this.m,this.c])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}},xu=new Ot,r1=new Ot,_u=new N,vu=new N,o1=new Fe,a1=new N(0,0,1),K3=new Ot().setFromAxisAngle(new N(1,0,0),-yo/2);function p1(i,e,t){let n=new za(i,t,700,4,!0),s=new za(i,t,1480,17,!0),r=new za(i,t,32,41,!1);return{ground(o,a,c,l,u=1,h=0,f=16777215,d=0){vu.set(o[0],o[2],-o[1]),_u.set(c,l,1),xu.copy(K3).multiply(r1.setFromAxisAngle(a1,h)),n.put(o1.compose(vu,xu,_u),a,u,f,d)},air(o,a,c,l,u=1,h=0,f=16777215,d=.009,p=!1){vu.set(o[0],o[2],-o[1]),_u.set(c,l,1),xu.copy(e.quaternion).multiply(r1.setFromAxisAngle(a1,h)),(p?r:s).put(o1.compose(vu,xu,_u),a,u,f,d)},clear(){n.count=s.count=r.count=0},flush(){n.flush(),s.flush(),r.flush()}}}function m1(i,e,t){let{pos:n,ratio:s,phase:r,depth:o,id:a}=e,c=1-i1(3,28,o);if(c<.01)return;let l=7.372*s,u=[n[0]+1.16*s,n[1]-.68*s,-.316];t.ground(u,Mf,l*.528,l*1.114,.51*c,.05+.05*nr(r),16270);let h=Mo(n,.13*s,l*.468,0);h[2]=-.303;for(let p=0;p<2;p++){let y=(i*(.026+.003*p)+.501*p+.123*a)%1,g=.42*s*nr(r-y*5),m=Mo(h,g,l*(y-.38)*.45,0);t.ground(m,Sf,.4*l*(1+y*.26),l*.72,(1.12-.35*y)*c*n1(1,y*4,(1-y)*4),.023*nr(i*.24),15988991)}let f=Mo(n,.37*s*gu(r)+.5*s,2.036*s,.002);t.air(f,ir,l*.501,l*.228,(.94+.18*nr(r*2))*c,.555,14808575,0),t.air(Mo(f,-.91*s,.08*s,-.05),ir,l*.49,l*.153,(.77+.17*gu(r*1.7))*c,.62,15334143,0);let d=s1(5193+a);for(let p=0;p<13;p++){let y=(i*(.025+d()*.054)+d())%1,g=.35+d()*.78,m=p%3?1:-1,_=(.33+d()*.61)*m+.29*gu(r-2*y),w=Mo(n,_*s,1.76*g*s+2.89*y*s,.22*s*nr(y*yo)),M=(.082+.16*d())*s*(1-.41*y);t.air(w,ir,M*2.28,M*1.51,1.72*c*nr(yo*y),.74+.6*d(),15924223,0)}}var Z3=[[2766,2778,2911,2921,2792.55,8.33633,10.67314,7.8933],[3191,3200,3377,3386,3215.42,17.44438,15.72228,8.37317]],J3=`
uniform float scale;
varying vec2 p;
void main(){
  p=(uv-0.5)*210.0;
  vec4 clip=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.));
  clip.xy+=scale*p*clip.w/vec2(540.,960.);
  gl_Position=clip;
}`,$3=`
varying vec2 p;
uniform float pulse;
uniform float opacity;
float edge(vec2 pt,vec2 a,vec2 b){
  vec2 delta=b-a;
  return length(pt-(a+delta*clamp(dot(pt-a,delta)/dot(delta,delta),0.,1.)));
}
float triangle(vec2 u){
  u.x=abs(u.x);
  vec2 a=vec2(0.,45.8), b=vec2(51.8,-45.8), c=vec2(-51.8,-45.8);
  float signBit=max(-45.8-u.y, dot(normalize(vec2(91.6,51.8)),u-a));
  return sign(signBit)*min(edge(u,a,b),edge(u,b,c))-19.1;
}
float rect(vec2 u,vec2 wh) {vec2 d=abs(u)-wh;return min(max(d.x,d.y),0.)+length(max(d,0.));}
void main(){
 float d=triangle(p);
 float alpha=1.0-smoothstep(-0.9,0.9,d);
 float glow=.63*exp(-.082*max(d,0.)-.003*pow(max(d,0.),2.));
 vec3 crimson=mix(vec3(1.,.27,.157),vec3(.922,.105,.056),pulse);
 vec3 ink=mix(vec3(1.,.015,.01),vec3(1.,.99,.98),alpha);
 ink=mix(ink,crimson,1.-smoothstep(-6.0,-4.5,d));
 float stem=rect(p-vec2(0.,3.35),vec2(9.1+.09*(p.y-3.35),22.3));
 float dot=rect(p+vec2(0.,33.1),vec2(7.1,5.9));
 ink=mix(ink,vec3(1.),1.0-smoothstep(-.6,.6,min(stem,dot)));
 gl_FragColor=vec4(ink,opacity*(alpha+(1.-alpha)*glow));
}`;function g1({scene:i}){let e={opacity:{value:1},scale:{value:1},pulse:{value:1}},t=new it({vertexShader:J3,fragmentShader:$3,uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),n=new tt(new zt(1,1),t);return n.name="Capacity \u2022 attention",n.renderOrder=9999,n.frustumCulled=!1,i.add(n),{update(s){let r=Z3.find(([y,g,m,_])=>y<=s&&s<=_);if(n.visible=!!r,!r)return;let[o,a,c,l,u,h,f,d]=r;n.position.set(h,d,-f);let p=(1+Math.cos((s-u)*(2*Math.PI/25)))*.5;e.opacity.value=Math.min((s-o)/(a-o),(l-s)/(l-c),1),e.pulse.value=p,e.scale.value=.981+.083*p}}}function x1(i,e){let t=new Bt({vertexColors:!0,side:kt}),n=new Bt({vertexColors:!0,transparent:!0,depthWrite:!1}),s=Object.entries($s).map(([r,o])=>{let a=new bn;a.name=o.model,i.add(a);let c=(p,y,g=t)=>{let m=new Dn(e[o.model+"_Drive_"+p],g,y);return m.frustumCulled=!1,a.add(m),m},l=c("Frame",2),u=c("Shade",2,n),h=c("Cleat_0",8),f=new Fe,d=(p,y)=>f.makeTranslation(o.x+o.dx*p,y,o.z+o.dz*p);for(let p=0;p<2;p++){let y=o.length*(.25+.5*p);l.setMatrixAt(p,d(y,.15)),u.setMatrixAt(p,d(y,0))}return(p,y)=>{var m;let g=p-((m=y[r])!=null?m:1/0);if(a.visible=g>=0,!!a.visible){a.position.y=-.38*(1-ot(g/.24));for(let _=0;_<8;_++){let w=(g*o.speed+_*o.length/8)%o.length;h.setMatrixAt(_,d(w,.156))}h.instanceMatrix.needsUpdate=!0}}});return(r,o)=>{for(let a of s)a(r,o)}}var _1=`
    if(vMotion.z>.5){
        float mark=vMotion.x;
        float wall=step(.799,paint.y);
        float sideX=.746*1.603*local.x-.665*2.014*local.z;
        float outside= vMotion.z<1.5 ? 1.-smoothstep(-1.,-.44,sideX) :
                       vMotion.z>2.5 ? smoothstep(.57,1.06,sideX) : 0.;
        float base=1.-step(-.5,vItem.y);
        float crown=step(.5,vItem.y);
        if(wall>.5){
            float adjust=smoothstep(.135,.71,sideX)*.013;
            float rim=smoothstep(.369+adjust,.447+adjust,abs(local.y));
            float cleft=step(.54,paint.x);
            if(local.x<0. && local.x>-.14)cleft=max(cleft,(1.-smoothstep(.439,.472,local.z-.045*max(0.,-local.y-.10)))*step(.20,local.z));
            float border=1.-smoothstep(0.,.04,abs(local.z-.465));
            float shade=smoothstep(-.09,.98,sideX);
            float bevel=smoothstep(.35,.92,sideX);
            float outer=1.-smoothstep(-.84,-.35,sideX);
            vec3 skin=mix(vec3(.649,.785,.893),vec3(.524,.725,.855),shade);
            skin-=smoothstep(.42,1.02,sideX)*vec3(.104,.143,.120);
            skin-=outer*vec3(.014,.024,.043);
            skin+=vec3(.016,.018,.020)*sin(5.84*local.y+1.16);
            skin+=vec3(.074,.058,.047)*smoothstep(.145,.39,local.y);
            vec3 deep=mix(vec3(.58,.167,.187),vec3(.37,.073,.108),smoothstep(-.707,-.515,sideX));
            deep+=.76*smoothstep(.06,.41,local.y)*vec3(.20,.13,.068);
            deep+=(1.-smoothstep(-.42,-.203,local.y))*vec3(.31,.25,.16);
            vec3 steel=mix(skin,deep,cleft);
            steel+=border*vec3(.039,.018,.019);
            vec3 rimDye=mix(vec3(.017,.058,.146),vec3(.097,.029,.069),cleft);
            float below=base*(1.-smoothstep(-.51,.18,local.y));
            float gap=cleft*(1.-smoothstep(-.746,-.59,sideX));
            col=mix(steel,rimDye,rim*(1.-.81*below)*(1.-.19*gap));
            col=mix(col,vec3(.624,.51,.52),below*.66);
            float pulse=max(outside*.547,base*(.15+.38*(1.-smoothstep(-.45,.56,local.y))));
            col=mix(col,vec3(1.,.012,.099),mark*pulse*(1.-rim*.56));
            col.r+=mark*outside*(.129-.054*cleft);
        }else{
            float flesh=smoothstep(.26,.6,col.r-col.b);
            col+=mix(vec3(-.016,-.042,-.037),vec3(-.106,.003,.063),flesh);
            col=mix(col,vec3(1.,.07,.15),.174*mark*outside*crown);
            if(crown<.5)col=vec3(.017,.058,.146);
        }
    }
`,v1=`
    if(vMotion.z>.5){
        col=vec3(.018,.026,.078);
        float sideX=.746*1.603*local.x-.665*2.014*local.z;
        float outside=vMotion.z<1.5 ? 1.-smoothstep(-1.,-.44,sideX) :
                      vMotion.z>2.5 ? smoothstep(.57,1.06,sideX) : 0.;
        col+=vMotion.x*outside*vec3(.192,.009,.034);
    }
`,y1=`
    if(motion.z>.5){
        offset.xy*=vec2(2.29,1.0);
    }
`,M1=`
    if(motion.z>.5){
        // Carve the fork and the slight dip on each shoulder of the outer wall.
        float d=.0;
        if(p.x<.0 && p.z>.12){
            d=-.84+.36*smoothstep(-.167,-.135,p.x);
            d+=.83*smoothstep(-.135,-.112,p.x);
            d+=1.66*(1.-smoothstep(.428,.467,p.z));
            d+=1.58*(1.-smoothstep(.395,.431,p.z));
            d*=smoothstep(.23,.36,p.z);
            if(p.x<-.18)d=-.83*smoothstep(.33,.46,p.z);
        } else if(p.x>.0) {
            float lobe=smoothstep(.07,.22,p.x)*(1.-smoothstep(.255,.328,p.x));
            d=-.625*lobe+.13*smoothstep(.25,.38,p.x)+.21*smoothstep(.275,.314,p.x)*(1.-smoothstep(.321,.354,p.x));
            d-=.75*smoothstep(-.295,-.132,-p.z)*smoothstep(.19,.39,p.x);
            d-=.40*smoothstep(.006,.168,-p.z)*smoothstep(.23,.386,p.x);
        }
        p.y-=d*.064;
    }
`;var bf={frame:32,p:[-6.2688137,2.5557637,-.0207601,.088584,-.0627415,-.1328274,7.8826115,.755128,.8384268],disp:[[.0054815,.0069407,.0083788,.0097921,.0111769,.0125295,.0138461,.0151231,.0163568,.0175435,.0186794,.0197609,.0207842,.0217456,.0226415,.0234681,.0242217,.0248986,.0254951,.0260075,.0264321,.0267652,.027003,.027142,.0271783,.0271082,.0269281,.0266343,.026223,.0256905,.0250331,.0242493,.0233415,.0223127,.0211659,.0199041,.0185303,.0170474,.0154585,.0137666,.0119746,.0100855,.0081024,.0060282,.0038658,.0016184,-7111e-7,-.0031198,-.0056046,-.0081625,-.0107906,-.0134858,-.0162452,-.0190658,-.0219446,-.0248785,-.0278647,-.0308999,-.0339731,-.0370615,-.0401417,-.04319,-.0461831,-.0490972,-.0519089,-.0545946,-.0571308,-.0594939,-.0616604,-.0636067,-.0653094,-.0667448,-.0678894,-.0687197,-.0692121,-.0693432,-.0690892,-.0684267,-.0673322,-.0657821,-.0637529,-.061221,-.0581629,-.054555,-.0503738,-.0455957,-.0401973,-.0341549,-.027445,-.0200441,-.0119287,-.0030751,.0065402,.0169406,.0281498,.0401913,.0530886],[-.0307447,-.0297714,-.0287968,-.02782,-.0268404,-.0258572,-.0248698,-.0238773,-.022879,-.0218743,-.0208624,-.0198425,-.018814,-.017776,-.0167279,-.015669,-.0145985,-.0135157,-.0124198,-.0113102,-.010186,-.0090467,-.0078913,-.0067193,-.0055299,-.0043223,-.0030958,-.0018498,-5834e-7,7041e-7,.0020133,.0033418,.0046807,.0060202,.0073506,.0086624,.0099458,.0111912,.0123888,.0135289,.014602,.0155983,.0165082,.0173219,.0180298,.0186222,.0190894,.0194218,.0196096,.0196432,.0195129,.0192091,.0187219,.0180419,.0171592,.0160642,.0147472,.0131988,.0114185,.009419,.0072142,.0048178,.0022436,-4947e-7,-.0033833,-.0064085,-.0095563,-.0128132,-.0161653,-.0195989,-.0231002,-.0266553,-.0302507,-.0338724,-.0375068,-.04114,-.0447583,-.048348,-.0518951,-.0553861,-.0588071,-.0621444,-.0653841,-.0685126,-.071516,-.0743806,-.0770927,-.0796384,-.0820039,-.0841756,-.0861397,-.0878823,-.0893897,-.0906482,-.091644,-.0923633,-.0927923],[.0021614,.0019068,.0016698,.0014498,.0012462,.0010584,8859e-7,728e-6,5842e-7,4539e-7,3365e-7,2315e-7,1381e-7,559e-7,-157e-7,-773e-7,-1295e-7,-1729e-7,-2081e-7,-2356e-7,-2561e-7,-2701e-7,-2782e-7,-2809e-7,-279e-6,-2729e-7,-2633e-7,-2506e-7,-2356e-7,-2188e-7,-2008e-7,-182e-6,-1626e-7,-1427e-7,-1225e-7,-1021e-7,-816e-7,-613e-7,-411e-7,-213e-7,-21e-7,166e-7,345e-7,515e-7,674e-7,821e-7,955e-7,1075e-7,1178e-7,1265e-7,1332e-7,1379e-7,1405e-7,1408e-7,1387e-7,134e-6,1266e-7,1164e-7,1035e-7,888e-7,729e-7,565e-7,405e-7,256e-7,126e-7,21e-7,-51e-7,-82e-7,-64e-7,9e-7,145e-7,352e-7,637e-7,1008e-7,1472e-7,2037e-7,271e-6,3498e-7,4409e-7,5451e-7,6631e-7,7957e-7,9436e-7,.0011075,.0012882,.0014864,.001703,.0019386,.0021939,.0024698,.0027671,.0030863,.0034283,.0037939,.0041837,.0045986,.0050392],[.0020362,.0017671,.0015275,.001316,.0011308,9704e-7,8333e-7,7177e-7,6222e-7,5451e-7,4849e-7,4399e-7,4086e-7,3893e-7,3805e-7,3806e-7,3879e-7,401e-6,4182e-7,4378e-7,4584e-7,4784e-7,496e-6,5098e-7,5181e-7,5194e-7,5121e-7,4945e-7,4651e-7,4223e-7,3645e-7,291e-6,2032e-7,1024e-7,-98e-7,-1321e-7,-2629e-7,-4008e-7,-5443e-7,-6919e-7,-8423e-7,-9938e-7,-.0011451,-.0012947,-.0014412,-.001583,-.0017186,-.0018468,-.0019659,-.0020745,-.0021711,-.0022543,-.0023227,-.0023746,-.0024088,-.0024237,-.0024178,-.0023898,-.0023393,-.0022679,-.0021772,-.0020689,-.0019446,-.001806,-.0016545,-.0014921,-.0013201,-.0011404,-9545e-7,-764e-6,-5707e-7,-3761e-7,-1819e-7,103e-7,1989e-7,3821e-7,5584e-7,7261e-7,8836e-7,.0010292,.0011614,.0012784,.0013787,.0014605,.0015223,.0015624,.0015792,.001571,.0015363,.0014732,.0013803,.0012559,.0010984,906e-6,6772e-7,4103e-7,1038e-7]],slope:[[.140977,.1391298,.1369267,.1343679,.1314532,.1281828,.1245565,.1205744,.1162365,.1115427,.1064932,.1010878,.0953267,.0892097,.0827369,.0759083,.0687239,.0611836,.0532876,.0450357,.036428,.0274645,.0181452,.0084701,-.0015608,-.0119476,-.0226902,-.0337885,-.0452427,-.0570527,-.0692,-.0812459,-.0930047,-.1044763,-.1156609,-.1265583,-.1371686,-.1474919,-.157528,-.167277,-.1767389,-.1859137,-.1948014,-.2034019,-.2117154,-.2197418,-.227481,-.2349332,-.2420982,-.2489761,-.2555669,-.2618706,-.2678873,-.2736167,-.2790591,-.2842144,-.2890826,-.2935358,-.2961329,-.2964698,-.2945466,-.2903631,-.2839195,-.2752157,-.2642517,-.2510275,-.2355431,-.2177985,-.1977938,-.1755288,-.1510037,-.1242184,-.0951729,-.0638672,-.0303014,.0055247,.0436109,.0839574,.126564,.1714308,.2185578,.2679449,.3195923,.3734998,.4296675,.4880955,.5487836,.6117318,.6769403,.744409,.8141378,.8861269,.9603761,1.0368855,1.1156551,1.1966848,1.2799748],[.0933918,.0934892,.0936566,.0938939,.0942013,.0945786,.095026,.0955433,.0961306,.0967879,.0975152,.0983124,.0991797,.1001169,.1011241,.1022013,.1033485,.1045657,.1058529,.10721,.1086371,.1101342,.1117013,.1133384,.1150455,.1168226,.1186696,.1205866,.1225736,.1246306,.1267288,.1281863,.1287146,.1283135,.1269832,.1247235,.1215346,.1174164,.1123689,.1063922,.0994861,.0916508,.0828862,.0731922,.0625691,.0510166,.0385348,.0251238,.0107834,-.0044862,-.0206851,-.0378133,-.0558707,-.0748575,-.0947735,-.1156188,-.1373934,-.1599515,-.1816489,-.2020246,-.2210787,-.2388112,-.255222,-.2703112,-.2840787,-.2965247,-.3076489,-.3174516,-.3259326,-.333092,-.3389297,-.3434458,-.3466402,-.348513,-.3490642,-.3482938,-.3462017,-.3427879,-.3380525,-.3319955,-.3246169,-.3159166,-.3058947,-.2945511,-.2818859,-.2678991,-.2525906,-.2359605,-.2180087,-.1987353,-.1781403,-.1562236,-.1329853,-.1084254,-.0825438,-.0553406,-.0268157],[-.0253036,-.0235877,-.0219279,-.0203242,-.0187765,-.017285,-.0158496,-.0144703,-.0131471,-.0118799,-.0106689,-.009514,-.0084152,-.0073724,-.0063858,-.0054553,-.0045809,-.0037625,-.0030003,-.0022942,-.0016442,-.0010502,-5124e-7,-307e-7,395e-6,7645e-7,.0010779,.0013353,.0015365,.0016816,.0017719,.0018366,.001888,.0019262,.0019512,.001963,.0019616,.0019469,.001919,.0018779,.0018236,.001756,.0016752,.0015812,.001474,.0013536,.0012199,.001073,9129e-7,7396e-7,5531e-7,3533e-7,1403e-7,-859e-7,-3254e-7,-578e-6,-8439e-7,-.0011175,-.0013367,-.001484,-.0015595,-.0015632,-.001495,-.0013551,-.0011432,-8596e-7,-5041e-7,-768e-7,4224e-7,9933e-7,.0016362,.0023508,.0031373,.0039956,.0049257,.0059277,.0070015,.0081472,.0093646,.0106539,.0120151,.013448,.0149528,.0165295,.0181779,.0198982,.0216904,.0235543,.0254901,.0274978,.0295772,.0317285,.0339516,.0362466,.0386134,.041052,.0435625],[-.0273075,-.0243914,-.0216282,-.0190178,-.0165604,-.0142557,-.012104,-.0101051,-.008259,-.0065659,-.0050256,-.0036382,-.0024036,-.0013219,-3931e-7,3829e-7,.001006,.0014763,.0017936,.0019582,.0019698,.0018286,.0015345,.0010875,4877e-7,-265e-6,-.0011705,-.0022289,-.0034402,-.0048043,-.0063129,-.0077656,-.0090778,-.0102493,-.0112803,-.0121707,-.0129205,-.0135297,-.0139984,-.0143265,-.0145139,-.0145608,-.0144672,-.0142329,-.013858,-.0133426,-.0126866,-.01189,-.0109528,-.0098751,-.0086568,-.0072978,-.0057983,-.0041582,-.0023776,-4563e-7,.0016055,.0037886,.0058754,.0078049,.0095771,.011192,.0126496,.0139499,.0150928,.0160785,.0169069,.0175779,.0180917,.0184481,.0186472,.0186891,.0185736,.0183008,.0178707,.0172833,.0165386,.0156366,.0145772,.0133606,.0119867,.0104554,.0087669,.006921,.0049179,.0027574,4396e-7,-.0020355,-.0046679,-.0074576,-.0104046,-.0135089,-.0167705,-.0201894,-.0237656,-.0274992,-.03139]]};var eE=bf.p,Fi=null;function S1(){if(Fi)return Fi;let{disp:i,slope:e}=bf,t=i[0].length,n=96,s=new Uint16Array(t*n*4),r=new Float64Array(t),o=new Float64Array(t),a=new Float64Array(t),c=zo.toHalfFloat;for(let l=0;l<n;l++){let u=2*Math.PI*l/n,h=[Math.cos(u),Math.sin(u),Math.cos(u*2),Math.sin(u*2)],f=(p,y)=>h.reduce((g,m,_)=>g+m*p[_][y],0),d=0;for(let p=0;p<t;p++){r[p]=f(i,p);let y=f(e,p);a[p]=ma.clamp(y,-.93,.93);let g=Math.sqrt(1-Math.min(.98,y*y))-1;o[p]=p?o[p-1]+(g+d)*.5/(t-1):0,d=g}for(let p=0;p<t;p++){let y=(l*t+p)*4;s[y]=c(r[p]),s[y+1]=c(o[p]-o[(t-1)/2]),s[y+2]=c(a[p]),s[y+3]=c(Math.sqrt(1-a[p]*a[p]))}}return Fi=new ps(s,t,n,wn,Yn),Fi.wrapS=Nn,Fi.wrapT=ni,Fi.magFilter=Fi.minFilter=Mt,Fi.generateMipmaps=!1,Fi.needsUpdate=!0,Fi}var Q3=`
${mu}
uniform sampler2D kinematics;
attribute vec4 item;
attribute vec4 motion;
attribute vec4 body;
varying vec2 paint;
varying vec4 vItem;
varying vec4 vMotion;
varying vec3 viewN;
varying vec3 worldN;
varying vec3 co;
varying vec3 local;
varying float faceSide;
void main() {
    vec3 p = position, n = normal;
    local=p;
    vItem = item;
    vMotion = motion;
    paint=uv;
#ifdef TUNA
    float t=.5-p.z;
    p*=body.xyz;
    n/=body.xyz;
    if(abs(body.w)>.001) {
        float h=clamp((t-.24)/.76,0.,1.);
        float sw=clamp(2.12*h*body.w,-.9,.9);
        mat2 turn=mat2(sqrt(1.-sw*sw),sw,-sw,sqrt(1.-sw*sw));
        vec2 offset=turn*vec2(p.x,0.);
        p.x=offset.x+body.w*h*h;
        p.z+=offset.y+.735*h*h*h*body.w*body.w;
        n.xz=turn*n.xz;
    }
    if(item.x>.001) {
        // The centreline was fitted to eight anatomical landmarks. Preserve arc length.
        vec4 wave=texture2D(kinematics,vec2((t*96.+.5)/97.,item.y*.1591549431+.0052083333));
        float dx=p.x;
        p.x=mix(dx,dx*wave.w+wave.x,item.x);
        p.z+=item.x*(wave.z*dx-wave.y);
        n.xz=mix(n.xz,mat2(wave.w,wave.z,-wave.z,wave.w)*n.xz,item.x);
    }
#endif
#ifdef STEAK
    ${M1}
#endif
    co=p;
    mat3 M=mat3(instanceMatrix);
    faceSide=(mat3(viewMatrix)*mat3(modelMatrix)*M[0]).z;
    vec3 len2=vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2]));
    worldN=normalize(mat3(modelMatrix)*M*(n/max(vec3(.000001),len2)));
    viewN=normalize(mat3(viewMatrix)*worldN);
    vec4 worldPos=modelMatrix*instanceMatrix*vec4(p,1.);
    vec4 viewPos=viewMatrix*worldPos;
#ifdef TUNA
    if(item.x>.0)riverDepth(viewPos,worldPos.y);
#endif
    vec4 clip=projectionMatrix*viewPos;
#ifdef INK
    vec2 offset=viewN.xy;
    float inkWidth=item.w;
#ifdef STEAK
    if(motion.w>.5){
        // Internal rims are not visible where a neighboring cut bears against the skin.
        float seam=smoothstep(.22,.465,-sign(item.y)*local.y);
        float hollow=(1.-smoothstep(.11,.178,abs(local.x)))*smoothstep(.02,.102,local.z);
        inkWidth*=max(.08,1.-abs(item.y)*seam-.37*hollow);
    }
#endif
#ifdef TUNA
    if(paint.y>.734 && paint.y<.799) inkWidth*=.66;
    if(paint.y>.862 && paint.y<.88) inkWidth*=.84;
#endif
#ifdef STEAK
    ${y1}
#endif
    clip.xy+=offset*inkWidth*clip.w*2./vec2(1080.,1920.);
    clip.z+=clip.w*.00000012;
#endif
    gl_Position=clip;
}`,eM=`
uniform sampler2D pigment;
uniform float opacity;
varying vec2 paint;
varying vec4 vItem;
varying vec4 vMotion;
varying vec3 viewN;
varying vec3 worldN;
varying vec3 co;
varying vec3 local;
varying float faceSide;
void main() {
    vec3 n=normalize(worldN);
    float light=dot(n,normalize(vec3(-.42,.82,.39)));
    float facing=abs(normalize(viewN).z);
    float fres=pow(1.-min(1.,facing),2.);
    float flash=vItem.z;
    float gold=vMotion.x;
    float t=.5-local.z;
#ifdef TUNA
    if(vMotion.z>0. && t<vMotion.z) discard;
    bool eye=paint.y>.892;
    if(eye && (gold>.18 || faceSide*local.x<0. || vMotion.w<-.74)) discard;
#endif
#ifdef INK
#ifdef TUNA
    if(eye) discard;
    vec3 col=vec3(.071,.061,.125);
    col=mix(col,vec3(.032,.06,.147),vItem.x);
    col=mix(col,vec3(1.,.984,.48),gold);
#elif defined(STEAK)
    vec3 col=vec3(.048,.032,.113);
    ${v1}
#else
    vec3 col=vec3(.003,.22,.022);
#endif
    col=mix(col,vec3(1.),flash*.35);
#else
    vec3 tex=texture2D(pigment,paint).rgb;
    vec3 col=linearToOutputTexel(vec4(tex,1.)).rgb;
#ifdef TUNA
    float bright=clamp(.979+.098*light+.026*n.y,.79,1.05);
    col*=bright;
    col=mix(col,vec3(.36,.29,.38),fres*.19);
    if(eye) col=linearToOutputTexel(vec4(tex,1.)).rgb;
    if(vItem.x>.0) {
        float sub=1.-smoothstep(-.061,-.040,co.y+.003*sin(159.*t+vItem.y));
        col=mix(col,vec3(.90,.88,.92),vItem.x*(1.-smoothstep(.023,.036,co.y))*(1.-smoothstep(.018,.095,t)));
        if(paint.y>.653 && paint.y<.72) col=mix(col,vec3(.89,.88,.92),1.-smoothstep(.008,.022,abs(co.y-.001)));
        if(paint.y>.862 && paint.y<.88) col=mix(col,vec3(.71,.71,.77),.61);
        vec3 soaked=mix(vec3(.019,.13,.19),col*vec3(.53,.66,.76),.31);
        if(paint.y>.862 && paint.y<.88) soaked=mix(soaked,vec3(.206,.206,.29),.84);
        col=mix(col,soaked,vItem.x*sub*vMotion.w);
        float breaking=(1.-smoothstep(.001,.0075,abs(co.y+.047+.003*sin(202.*t+2.*vItem.y))));
        float fizz=.46+.30*cos(t*174.+co.x*232.-vItem.y*4.);
        col=mix(col,vec3(.875,.936,1.),vItem.x*vMotion.w*breaking*fizz*smoothstep(.37,.56,t));
    }
    if(vMotion.w<0.){
        float frost=-vMotion.w;
        float rim=smoothstep(.03,.107,local.y);
        float shade=.664+.205*n.y+.054*light+.086*(1.-fres);
        vec3 belly=mix(vec3(.947,.938,.925),vec3(.56,.706,.928),rim)*shade;
        if(paint.y>.52 && paint.y<.82) belly=mix(belly,vec3(.15,.26,.38),.30+.14*fres);
        if(paint.y>.725 && paint.y<.788) belly*=.81;
        if(!eye) col=mix(col,belly,frost);
        if(vMotion.z>.006 && t-vMotion.z<.007) col*=vec3(.36,.32,.34);
    }
    if(gold>.0) {
        float crossDist=length(vec2(t-.109,co.y-.015));
        vec2 d=vec2(t-.109,co.y-.015);
        float cx=1.-smoothstep(.005,.011,abs(abs(d.x)-abs(d.y)));
        col=mix(col,vec3(.993,.963,.907),.24*gold);
        col=mix(col,vec3(.18,.156,.206),gold*cx*(1.-smoothstep(.024,.033,crossDist)));
        col+=gold*vec3(.17,.14,.027)*fres;
    }
#elif defined(STEAK)
    col*=clamp(.956+.089*light+.036*n.y,.78,1.03);
    col=mix(col,vec3(.26,.16,.31),.06*fres);
    if(paint.y>.798){
        float lip=smoothstep(.382,.452,abs(local.y));
        col=mix(col,vec3(.047,.029,.089),lip);
    }
    ${_1}
    if(vMotion.w>.5){
        // Sections warm toward apricot as they clear the awning.
        float sun=clamp(vMotion.w-(vMotion.w>2.5?3.:1.),0.,1.);
        float inner=step(.80,paint.y)*step(.55,paint.x);
        float flesh=step(paint.y,.798)*smoothstep(.27,.54,col.r-col.b);
        vec3 cooler=mix(vec3(-.031,-.014,-.033),vec3(.01,.019,-.006),sun);
        vec3 warmer=mix(vec3(-.104,-.012,.044),vec3(-.04,.089,.065),sun);
        col+=mix(cooler,warmer,flesh)*smoothstep(.18,.57,col.b+col.r);
        col+=vec3(.031,.036,-.011)*inner;
        if(paint.y>.798 && abs(local.y)>.372 && inner<.5){
            float seam=smoothstep(.31,.445,-sign(vItem.y)*local.y)*abs(vItem.y);
            col=mix(col,vec3(.64,.79,.89),.135+.862*seam);
        }
        if(vMotion.w>2.5 && paint.y>.798){
            float cut=inner;
            if(local.x>.0 && local.x<.14)cut=max(cut,(1.-smoothstep(.445,.477,local.z-.041*max(0.,-local.y-.1)))*step(.20,local.z));
            float u=.665*1.856*local.x+.746*2.231*local.z;
            vec3 skin=mix(vec3(.668,.78,.899),vec3(.731,.855,.974),smoothstep(-.94,-.41,u));
            skin-=vec3(.155,.165,.14)*smoothstep(.49,1.02,u);
            skin-=vec3(.084,.079,.054)*smoothstep(.2,.52,-local.y);
            skin-=vec3(.18,.12,.055)*smoothstep(.291,.36,local.z)*step(local.x,-.16);
            skin+=vec3(.051,.047,.029)*smoothstep(.153,.383,local.y);
            vec3 salmon=mix(vec3(.382,.092,.135),vec3(.581,.151,.174),smoothstep(.502,.764,u));
            salmon+=vec3(.235,.12,.055)*smoothstep(.059,.405,local.y);
            salmon+=vec3(.304,.251,.144)*(1.-smoothstep(-.431,-.21,local.y));
            float rim=smoothstep(.374,.455,abs(local.y));
            float seam=smoothstep(.31,.463,-local.y);
            col=mix(mix(skin,salmon,cut),mix(vec3(.034,.071,.158),vec3(.115,.041,.086),cut),rim*(1.-.51*seam));
        }
        if(paint.y<.798 && local.z>.106 && abs(local.x)<.166) {
            float lip=(1.-smoothstep(.135,.165,abs(local.x)))*smoothstep(.10,.145,local.z);
            col=mix(col,vec3(1.,.787,.60),lip*.31);
        }
    }
#else
    col*=clamp(.957+.091*light,.812,1.051);
    col.g+=.03*max(n.y,0.);
    col+=vec3(.022,-.002,.022);
    if(paint.y>.790){
        float lip=smoothstep(.386,.448,abs(local.y));
        col=mix(col,vec3(.00,.305,.013),lip*.81);
    }
#endif
    col=mix(col,vec3(1.),flash*(.84+.16*fres));
    col*=vMotion.y;
#endif
    gl_FragColor=vec4(col,opacity);
}`,b1=new N,tM=new Ot,Tf=new N,T1=new Fe,nM=new gi;function w1(i=0,e=0,t=0){return tM.setFromEuler(nM.set(t,i,-e,"YZX"))}var yu=class{constructor(e,t,n,s,r=1){this.kind=n,this.capacity=s,this.count=0;let o=t.geometry.clone();this.item=new pn(new Float32Array(s*4),4).setUsage(Zt),this.motion=new pn(new Float32Array(s*4),4).setUsage(Zt),this.body=new pn(new Float32Array(s*4),4).setUsage(Zt),o.setAttribute("item",this.item),o.setAttribute("motion",this.motion),o.setAttribute("body",this.body);let a=(c=!1)=>{let l={[n]:1};return c&&(l.INK=1),new it({defines:l,vertexShader:Q3,fragmentShader:eM,uniforms:{opacity:{value:r},pigment:{value:t.material.map},kinematics:{value:n==="TUNA"?S1():null}},side:c?rn:Bn,transparent:r<1,depthWrite:r===1,depthTest:!0,toneMapped:!1})};this.fill=new Dn(o,a(!1),s),this.ink=new Dn(o,a(!0),s),this.ink.instanceMatrix=this.fill.instanceMatrix,this.fill.instanceMatrix.setUsage(Zt),this.fill.name=n+" \u2022 pigment",this.ink.name=n+" \u2022 ink",this.fill.frustumCulled=!1,this.ink.frustumCulled=!1,this.ink.renderOrder=1,e.add(this.fill,this.ink),this.clear()}add(e,t,n=0,s={}){var a,c,l,u,h,f,d,p;let r=this.count;if(r>=this.capacity)throw new Error(this.kind+" capacity exceeded "+this.capacity);let o=n;typeof n=="number"?o=w1(n):Array.isArray(n)&&(o=w1(...n)),typeof t=="number"?Tf.setScalar(t):Tf.set(t[0],t[2],t[1]),b1.set(e[0],e[2],-e[1]),T1.compose(b1,o,Tf),this.fill.setMatrixAt(r,T1),this.item.setXYZW(r,s.swim||0,s.phase||0,s.hit||0,(a=s.ink)!=null?a:this.kind==="TUNA"?2.45:this.kind==="STEAK"?3.05:1.75),this.motion.setXYZW(r,s.gold||0,(c=s.brightness)!=null?c:1,(l=s.cut)!=null?l:0,(u=s.extra)!=null?u:0),this.body.setXYZW(r,(h=s.width)!=null?h:1,(f=s.height)!=null?f:1,(d=s.length)!=null?d:1,(p=s.bend)!=null?p:0),this.count++}clear(){this.count=0}flush(){if(this.fill.count=this.ink.count=this.count,this.fill.visible=this.ink.visible=!!this.count,!!this.count)for(let e of[this.fill.instanceMatrix,this.item,this.motion,this.body])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}};async function E1(i){let[e,t]=await Promise.all([jc("assets/rig.json"),Ys("assets/rig.bin")]),n=0,s={},r={},o=[];for(let[a,[c,l]]of Object.entries(e)){let u=a.startsWith("Catch"),h=new bt,f=(p,y,g,m)=>new nt(Float32Array.from(new p(t,n+c*y,c*g),m),g);h.setAttribute("position",f(Int16Array,0,3,p=>p/8e3));let d=/^(Feeder|Dispatch)_/.test(a);if(d){let p=new Uint8Array(t,n+c*6,c*4);h.setAttribute("color",new nt(Float32Array.from(p,(y,g)=>g%4===3?y/255:(y/255)**2),4))}else h.setAttribute("normal",f(Int8Array,6,3,p=>p/127)),u?h.setAttribute("uv",f(Int16Array,10,2,p=>p/16e3)):h.setAttribute("color",f(Uint8Array,9,3,p=>(p/255)**2));n+=c*(d?10:u?14:12),h.setIndex(new nt(new Uint16Array(t,n,l),1)),n+=l*2,u?o.push(so("assets/"+a+".jpg",{flipY:!1}).then(p=>{let y=a.slice(5).toUpperCase(),g={geometry:h,material:{map:p}};r[y]=new yu(i,g,y,y==="TUNA"?128:220)})):s[a]=h}return await Promise.all(o),{library:s,batches:r}}var{sin:Qn,cos:ka,PI:In}=Math,sr=([i,e,t])=>[i,-t,e],Ef,wf,iM=()=>({});function sM(i,e){Ef.draw(e)}function rM(i){ff(i,C.unlocked),wf(i),Ef.frame(i),Hm(uf,C.hero.p)}async function oM(i){let e={};return await Promise.all([...new Set(ws.map(t=>t.icon))].map(async t=>e[t]=await qs("assets/env/"+t+".png"))),ws.map((t,n)=>{let s=es(256,256),r=s.getContext("2d"),o=new Yo(s);o.colorSpace=ft;let a=new tt(new zt(4.62,4.62),new Bt({map:o,transparent:!0,depthWrite:!1})),c=t.kind==="gate"?.54:t.kind==="feeder"?.41:t.icon==="Training"?-.66:0;a.position.set(t.p[0]-c,-.115,t.p[1]),a.rotation.set(-In/2,.727,0,"YXZ"),i.add(a);let l=-1;return()=>{a.visible=n===C.step||n===4&&C.step<4;let u=C.step===n?C.due:t.price;if(!a.visible||u===l)return;l=u,r.clearRect(0,0,256,256),si(r,26,24,204,208,28),r.fillStyle="#553832",r.fill(),u<t.price&&(r.save(),r.clip(),r.fillStyle="#48c52b",r.fillRect(24,24+208*u/t.price,208,208),r.restore());let h=e[t.icon],f=t.icon==="Training",d=t.icon==="Unlock";r.save(),r.translate(128,128);for(let g=0;g<4;g++){let m=f?53:42;r.drawImage(h,m,m,52,42,-107,-107,66,54),r.rotate(In/2)}r.restore(),r.save(),r.translate(128,91),r.rotate(In/2),f?r.drawImage(h,69,90,78,76,-49,-49,98,98):d?r.drawImage(h,61,89,92,78,-50,-43,100,86):r.drawImage(h,56,80,92,96,-47,-49,94,98),r.restore();let p=String(u*ct.unit),y=p.length*31;no(r,128-(y+10)/2,177,23),Pi(r,p,156,180,{size:54,stroke:"#2d1b18",lw:8}),o.needsUpdate=!0}})}function aM(i,e,t){let n=["Blue","Amber"].map(l=>t1(i,e,t,l)),s=_f(i,2*ct.customers,"Shadows",.24,2760766),r=[];for(let l=0;l<2;l++)for(let u=0;u<ct.customers;u++){let h=Math.floor(u/16),f=u%16,d=Zn(u+4),p=8.63+f*1.17+.46*(h%2)+.09*Qn(h*6.9+f*17)+l*22.41,y=l?26.43:26.55-2.56*Math.max(0,ka((p-17.57)*In/20.05));r.push({gold:l,x:p,y:y+.814+h*.99+.084*ka(u),rail:y,row:h,col:f,size:.923+.055*d,phase:u*2.4281,yaw:.053+.19*(d-.5),frequency:.115+.065*Zn(u*4+2),side:d>.5?-1:1})}let o=Ut.position,a=[o.x,-o.z,o.y],c=new N;return(l,u)=>{s.begin(),n.forEach(h=>h.begin());for(let h of r){if(h.gold&&!C.unlocked.gate||(c.set(h.x,2,-h.y).project(Ut),Math.abs(c.x)>1.25||Math.abs(c.y)>1.24))continue;let d=!h.gold&&h.row<3&&h.col>=5&&h.col<=9?l-C.handoffs[5*h.row+h.col-5]:1/0,p=d<.56;h.catchAt=p?(l-d)*60+9:void 0,h.atRail=h.row===0;let y=Math.max(0,1-Math.abs(l-C.lastSale-.027*h.row)*1.75),g=Math.max(0,Qn(l*10.3+h.phase-.47*h.row))**3;h.hop=g*(.12+.11*Math.min(1,y))+(p?.21*Qn(In*d/.56)**2:0);let m=h.x+.102*Qn(l*6.7+h.phase),_=.11*Qn(l*8+h.phase)-.16*y;n[h.gold].person(m,h.y+_,l*60,h,h.rail,.55+.39*g,a,s),h.row===1&&h.col%5===2&&!p&&l-C.lastSale>.21&&u.air([m,h.y,5.26+h.hop+.13*ka(l*3+h.phase)],h.gold?f1:u1,3.1,3.1)}s.end(),n.forEach(h=>h.end())}}function A1(i){let e=Math.min(1,i/ct.volley);return{kick:Qn(In*e)**2,punch:.48*Qn(2*In*e),draw:ot(e),loaded:e>.82}}async function lM(){await hf();let{scene:i,camera:e}=Ua,[{library:t,batches:n},s,r]=await Promise.all([E1(i),so("assets/env/effects.png",{srgb:!1}),oM(i)]),o=p1(i,e,s),a=x1(i,t),c=Km(),l=_f(i,24,"Cast shadows"),u=(P,I=!1)=>vf(i,t,l,c,P,{chief:I}),h=u("Leader",!0),f=Array.from({length:6},(P,I)=>u("Archer "+I)),d=u("Recruit"),p=jm(i,t,l,c),y=$m(i,t,c),g=Jm(i,C.recruit),m=aM(i,t,c),_=g1({scene:i}),{TUNA:w,STEAK:M,NOTE:T}=n,b=Object.values(n);Ef=km(C,ws,ct.unit,uo,1.92);function A(P){var ke;let I=C.hero,[U,W]=I.p,H=[U,-W,uo(U,W)],j=I.motion,V=.082*Qn(P*4.6);l.begin(),h.pose({f:P*38,foot:H,yaw:I.heading,step:I.phase,run:j.pace,aim:ot(j.aim),haul:j.hold,motion:j,reach:j.reach,dip:.17*j.dip,fire:A1(P-I.shotAt),sweep:V});let G=.81*ot((U-8)/2)*(1-ot((P-((ke=C.unlocked.squad)!=null?ke:1/0))/.28));d.pose({f:P*60,foot:[4.81,20.76,-.18],yaw:.16,aim:1,wait:1,wave:G}),f.forEach((Ne,le)=>{let X=C.crew[le];if(!X||P<X.begin){Ne.hide();return}let J=(P-X.begin)/X.duration,re=Math.atan2(-4.16*1.52,20.76-X.z)*(1-ot((J-.53)/.26)),ge=ot((P-X.begin-X.duration+.23)/.23),ce=ot((P-X.begin)/.105)*(1-ot((J-.88)/.15));Ne.pose({f:P*45+17*le,foot:[X.p[0],-X.p[1],uo(...X.p)],yaw:re*(1-ge)-2.21*ge,step:X.travel*ct.stride+le,run:ce,aim:1,wait:1-ge,fire:A1(P-X.shotAt),sweep:V})});let Z=P-C.cutAt,se=P<C.boardAt?ot(1-(C.boardAt-P)/.215):0,oe=1-ot((Z-.46)/.15);p(P*60,{hero:H},Math.max(se,oe),9.19*(Math.min(3,Z/.17)%1)),oe>.01&&w.add([17.68,10.17,1.97],4.75,[.02,-1.5,0],{length:1-.64*ot(Z/.57),width:.83}),l.end(),y(C.bolts),g(P*60,e)}let x=new ms,E=new Fe,L=new Kt;function O(P){x.setFromProjectionMatrix(E.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let I of C.shoal){if(I.caught)continue;let U=I.big?1:2/3,W=P*11.78+I.id;if(L.center.set(I.x,0,I.z),L.radius=8.6*U,!x.intersectsSphere(L))continue;let H=1-ot((I.z-tu)/5.2)*ot((co-I.z)/1.85),j=[I.x,-I.z,-.02-4.25*H],V=P-I.hit,G=.24*(1-ot(V/.105));w.add(j,7.372*U,[.055,-.045-.12*G,-.106+.08*G],{swim:1,phase:W,width:.814,height:.897,ink:2.21,extra:1,hit:G}),H>.15?o.ground([j[0],j[1],-.305],ir,3,2,H):m1(P*60,{pos:j,ratio:U,phase:W,depth:0,id:I.id},o)}}function z(P){let I=C.hero,U=[1.936,2.342,.469],W=[1.059,1.648,.406],H=[0,0],j=[0,0,0];for(let V of C.cargo)P-V.at>=V.rise||(V.key==="feeder"?H[V.column]=1.23*(1-V.on):j[V.column]+=.47*(1-V.on));for(let V=0;V<C.raw;V++){let G=po(V);G[1]+=H[V%2],w.add(sr(G),4.47,[.074,-.434,-.113],{height:.944})}for(let V=0;V<C.food;V++){let G=fo(V);G[1]+=j[V%3],M.add(sr(G),U)}for(let V=0;V<C.fish;V++){let G=Ra(V);w.add(sr(G),4.47,[I.heading-In/2,-.67,-.05])}for(let V=0;V<C.tray;V++){let G=Ca(V);M.add(sr(G),U,I.heading+In/2)}for(let V of C.cargo){let G=V.on,Z=sr(V.p);if(V.key==="feeder"){let se=.074+(In/2-.074)*G;w.add(Z,4.47-.52*G,[se,-.434-1.137*G,-.113*(1-G)],{width:1-.053*G})}else M.add(Z,[1.936,2.342-.38*G,.469])}for(let V of Ft.bills.items)T.add(sr(V.p),W,I.heading+In/2);for(let V of C.flights){let G=V.age/V.duration,Z=Qn(In*G),se=sr(V.p);V.kind==="bill"?T.add(se,W,[I.heading+In/2+.64*Z,.36*Z,0]):V.kind==="fish"||V.kind==="pickup"?(w.add(se,4.47,[.074,-.434-.93*G,-.113+.51*Z],{gold:Z*.9}),V.kind==="fish"&&o.air(se,c1,6.7,4.9,.64*Z)):M.add(se,U,[Z*.58,-.51*Z,.46*Z])}C.raw>=17&&!C.unlocked.feeder?_.update(2793+Math.floor(P*60)%75):C.food>=32&&C.unlocked.feeder&&!C.unlocked.dispatch?_.update(3216+Math.floor(P*60)%80):_.update(0)}wf=P=>{for(let I of b)I.clear();if(o.clear(),a(P,C.unlocked),A(P),m(P,o),O(P),z(P),r.forEach(I=>I()),C.unlocked.stove){let I=ot((P-C.unlocked.stove)/1.03);for(let U=0;U<12;U++){I<1&&o.air([39.2+4.1*I*Qn(U*4),10.42+4.1*I*ka(U*4),3.4+3*Qn(In*I)],U%2?l1:d1,1.8,1.8,1-I);let W=(P+Zn(U))%1;o.air([39.2+1.53*Qn(U*4),10.42+1.79*ka(U*4),3.48+W*2.08],h1,1+W,1+W,.48*Qn(W*In))}}for(let I of b)I.flush();o.flush()},wf(0)}um({T:ct,GM:j0,world:Ua,stage:Af});})();
