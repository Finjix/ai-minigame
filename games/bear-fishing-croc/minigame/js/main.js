(()=>{var L1=Object.defineProperty;var Jo=(i,e)=>{for(var t in e)L1(i,t,{get:e[t],enumerable:!0})};var Nn=typeof GameGlobal!="undefined"?GameGlobal:null;if(Nn){if(typeof Nn.self=="undefined"&&(Nn.self=Nn),typeof Nn.navigator=="undefined"&&(Nn.navigator={userAgent:"wechatgame",maxTouchPoints:5}),typeof Nn.performance=="undefined"||typeof Nn.performance.now!="function"){let i=null;try{i=typeof wx!="undefined"&&typeof wx.getPerformance=="function"?wx.getPerformance():null}catch(t){}let e=!1;try{e=!!i&&typeof i.now=="function"&&Number.isFinite(i.now())}catch(t){}Nn.performance={now:e?()=>i.now()/1e3:()=>Date.now()}}if(typeof Nn.AbortController=="undefined"){class i{constructor(){this.aborted=!1,this.reason=void 0,this.onabort=null,this._l=[]}addEventListener(t,n){this._l.push(n)}removeEventListener(t,n){this._l=this._l.filter(s=>s!==n)}throwIfAborted(){if(this.aborted)throw this.reason}}Nn.AbortSignal=i,Nn.AbortController=class{constructor(){this.signal=new i}abort(t){let n=this.signal;if(!n.aborted){n.aborted=!0,n.reason=t;for(let s of n._l)try{s({type:"abort"})}catch(r){}n.onabort&&n.onabort({type:"abort"})}}}}typeof Nn.TextDecoder=="undefined"&&(Nn.TextDecoder=class{decode(e){let t=e instanceof Uint8Array?e:new Uint8Array(e.buffer?e.buffer:e,e.byteOffset||0,e.byteLength),n="",s=0;for(;s<t.length;){let r=t[s++];if(r>127)if(r>191&&r<224)r=(r&31)<<6|t[s++]&63;else if(r>223&&r<240)r=(r&15)<<12|(t[s++]&63)<<6|t[s++]&63;else{r=(r&7)<<18|(t[s++]&63)<<12|(t[s++]&63)<<6|t[s++]&63,r-=65536,n+=String.fromCharCode(55296+(r>>10),56320+(r&1023));continue}n+=String.fromCharCode(r)}return n}})}var ct={start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,mid:60,midDur:5,endAfter:5.09,cap:115,endJump:5,speed:3.39,stride:3.85,billDisplay:27,cashArc:2.18,payGap:.049,cast:2.65,beltLength:18.55,beltBuild:1.09,beltSpeed:10.4,beltPitch:1.12,school:268},ri=[.12,16.22],$o=[-2.82,2.27],et={cut:0,spawn:[.12,15.03],focus:19.95,focusX:.17,castRadius:1.24,raids:[[15.75,11.36],[15.75,13.9,10.6],[15.75,14.74,13.1,10.4]],towerWave:9.2,guardDelay:1.19,raidGap:0,raidSide:-1,spawnZ:i=>i-2.22},Ui=[{kind:"guard1",p:[.19,-1.98],price:10},{kind:"guard2",p:[.19,-1.98],price:20},{kind:"guard3",p:[.19,-1.98],price:30},{kind:"towers",p:[3.42,3.29],price:30},{kind:"belt",p:[1.62,3.26],price:30}],Hl=[-4.42,4.39,-4.3,16.52],Sm=[[-5,-3.04,-2.47,4.02],[-1.16,1.45,-5,-2.75],[3.04,5,-5,-2.91],[-5,-.97,4.43,5.8],[1.28,5,4.43,5.8],[-5,-2.86,5.8,17],[2.98,5,5.8,17]];var Vl=i=>Math.min(1,Math.max(0,i)),Rn=(i,e,t)=>Math.min(t,Math.max(e,i)),Gt=(i,e,t)=>i+(e-i)*t,Fe=i=>(i=Vl(i),i*i*(3-2*i)),bs=i=>{i=Vl(i);let e=1.7;return 1+(e+1)*(i-1)**3+e*(i-1)**2};var gn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},un=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),Qs=i=>Math.atan2(Math.sin(i),Math.cos(i)),er=(i,e,t)=>i+Qs(e-i)*t;function tr(i,e,t,n){return Gt(i,e,1-Math.exp(-t*n))}var Gl=.15,Wl=24.77,Qo=8.43,ea=7.08,ql=2.68,{sin:Br,cos:Xl,abs:ws,sqrt:D1,PI:jo}=Math,N1=(i,e)=>ws((i-Gl)/Qo)**ql+ws((e-Wl)/ea)**ql,bm=(i,e,t)=>.84*Br(.46*i+.22*e+t*.42)+.68*Xl(.62*e-.21*i-t*.35);function Yl(i,e=0){let t=[],n=1917,s=()=>gn(++n);for(let a=0;a<i;a++){let c=Gl,l=Wl,h=-1;for(let f=0;f<36&&h<.78**2;f++){let d=Gl+(2*s()-1)*Qo,p=Wl+(2*s()-1)*ea;if(N1(d,p)>.93)continue;let y=1/0;for(let m of t)y=Math.min(y,(d-m.x)**2+(p-m.z)**2);y>h&&(c=d,l=p,h=y)}let u=jo/2+bm(c,l,0)+(s()-.5)*.98+(s()<.35?jo:0);t.push({x:c,z:l,yaw:u,dx:Br(u),dz:Xl(u),phase:s()*2*jo,size:.51+.29*s(),speed:.79+.91*s(),depth:.38+.5*s(),rate:.8+.88*s(),bias:s()*2*jo,fx:0,fz:0})}let r=0;function o(a,c){for(let l of t)l.fx=0,l.fz=0;for(let l=0;l<t.length;l++){let h=t[l];if(!h.caught)for(let u=0;u<l;u++){let f=t[u],d=h.x-f.x,p=h.z-f.z;if(ws(d)>1.62||ws(p)>1.62||f.caught)continue;let y=d*d+p*p;if(y>1.62**2)continue;let m=D1(y),g=(Math.max(0,.84-m)*5.3+.52*(1.62-m))/Math.max(m,.01),_=.16*(1-m/1.62);h.fx+=d*g+f.dx*_,h.fz+=p*g+f.dz*_,f.fx+=-d*g+h.dx*_,f.fz+=-p*g+h.dz*_}}for(let l of t){if(l.caught)continue;let h=r*l.rate+l.bias,u=jo/2+bm(l.x,l.z,r),f=.68*Br(h)+.41*Xl(1.71*h)+.36*Br(2*(u-l.yaw)),d=(l.x-Gl)/Qo,p=(l.z-Wl)/ea,y=d*ws(d)**(ql-2),m=p*ws(p)**(ql-2)*Qo/ea,g=y*d+m*p*ea/Qo,S=Math.max(0,g-.5)*(4.6+4*Math.max(0,y*l.dx+m*l.dz))+15*Math.max(0,g-.89);if(c){let v=l.x-c.x,w=l.z-e-c.z,R=v*v+w*w;if(R<2.3**2){let I=(1-R/5.289999999999999)*3.4;l.fx+=v*I,l.fz+=w*I}}let x=l.fx-y*S,b=l.fz-m*S,M=Rn(f+x*l.dz-b*l.dx,-3.35,3.35);l.yaw+=M*a,l.dx=Br(l.yaw),l.dz=Xl(l.yaw);let E=l.speed*(1+.2*Br(h*1.57))*(1-.12*ws(M));l.x+=a*(E*l.dx+.55*x),l.z+=a*(E*l.dz+.55*b),l.phase+=a*(5.2+3.15*E+.85*ws(M))}}return(a,c)=>{for(;a-r>1e-6;){let l=Math.min(a-r,.03333333333333333);o(l,c),r+=l}return t}}function wm(){return{id:null,x:0,y:0,dx:0,dy:0,vx:0,vz:0,start(i,e,t){this.id=i,this.x=e,this.y=t},move(i,e,{R:t,U:n}){let s=i-this.x,r=e-this.y,o=Math.hypot(s,r),a=o>36?36/o:1;if(this.dx=s*a,this.dy=r*a,o>36&&(this.x=i-this.dx,this.y=e-this.dy),o===0){this.vx=this.vz=0;return}let c=t[0]*n[2]-t[2]*n[0],l=(s*n[2]+r*t[2])/c,h=(-r*t[0]-s*n[0])/c,f=Math.sqrt(Math.min(1,o/36))/Math.hypot(l,h);this.vx=l*f,this.vz=h*f},reset(){this.id=null,this.dx=this.dy=this.vx=this.vz=0}}}function Tm(i,e,t,n,s){!e.vx&&!e.vz||(i.heading=Math.atan2(e.vx,e.vz),s(i,e.vx*t,e.vz*t,n))}var _i=1e-7,Zl=(i,e,t)=>t.some(([n,s,r,o])=>i>n+_i&&i<s-_i&&e>r+_i&&e<o-_i);function Bh([i,e],t,n){if(i=Rn(i,n[0],n[1]),e=Rn(e,n[2],n[3]),!Zl(i,e,t))return[i,e];let s=[i],r=[e];for(let[c,l,h,u]of t)s.push(c,l),r.push(h,u);let o=1/0,a;for(let c of s)for(let l of r){if(c<n[0]||c>n[1]||l<n[2]||l>n[3]||Zl(c,l,t))continue;let h=(c-i)**2+(l-e)**2;h<o&&(o=h,a=[c,l])}return a}function Am([i,e],t,n,s){let r=1,o=-1;for(let[a,c,l,h]of s){if(!t&&(i<=a+_i||i>=c-_i)||!n&&(e<=l+_i||e>=h-_i))continue;let u=t?((t>0?a:c)-i)/t:-1/0,f=n?((n>0?l:h)-e)/n:-1/0,d=Math.max(u,f,0);if(d>=r-_i)continue;let p=t?((t>0?c:a)-i)/t:1/0,y=n?((n>0?h:l)-e)/n:1/0;d>=Math.min(p,y)-_i||(r=d,o=u>f?0:1)}return o<0?null:{t:r,axis:o}}function kh(i,e,t,n,s){Zl(i[0],i[1],n)&&([i[0],i[1]]=Bh(i,n,s)),e=Rn(i[0]+e,s[0],s[1])-i[0],t=Rn(i[1]+t,s[2],s[3])-i[1];for(let r=0;r<2&&(e||t);r++){let o=Am(i,e,t,n),a=o?o.t:1;if(i[0]+=e*a,i[1]+=t*a,!o)break;e=o.axis===0?0:e*(1-a),t=o.axis===1?0:t*(1-a)}}var Rm=(i,e,t)=>!Am(i,e[0]-i[0],e[1]-i[1],t);function Em(i,e,t,n,s){let r=[i,e];for(let[h,u,f,d]of t)for(let p of[h-s,u+s])for(let y of[f-s,d+s])p<n[0]||p>n[1]||y<n[2]||y>n[3]||Zl(p,y,t)||r.push([p,y]);let o=r.map(()=>1/0),a=[],c=[];for(o[0]=0;;){let h=-1;for(let u=0;u<r.length;u++)!c[u]&&o[u]<(h<0?1/0:o[h])&&(h=u);if(h<0)return null;if(h===1)break;c[h]=!0;for(let u=1;u<r.length;u++){if(c[u])continue;let f=o[h]+un(r[h],r[u]);f>=o[u]||!Rm(r[h],r[u],t)||(o[u]=f,a[u]=h)}}let l=[];for(let h=1;h!==0;h=a[h])l.unshift(r[h]);return l}function Cm(i,e,t,n){let s=Bh(i,t,n),r=Bh(e,t,n),o=Rm(s,r,t)?[r]:Em(s,r,t,n,.1)||Em(s,r,t,n,0)||[s];return un(i,s)>_i&&o.unshift(s),o}function Im(i,e,t,n){let s=0,r=0,o=Array.from({length:e},(l,h)=>i.slot(h)),a=()=>o[Math.min(i.n,e-1)]();function c(l){r--,i.n<e?i.put(l):(s++,l.kill()),n()}return{get n(){return i.n+s},get pending(){return r},receive(l,h){for(let u=0;u<h;u++)r++,t(l,{pop:!0}).goto(a,.24+u*.05,.85,c)},pop(){if(!s)return i.pop();s--;let l=i.items[i.n-1];return t(l.p,{ry:l.ry})}}}var Rt=typeof wx!="undefined"&&typeof GameGlobal!="undefined",Vh=Rt?"":typeof location!="undefined"?location.pathname.replace(/[^/]*$/,""):"",ts=!Rt&&typeof window!="undefined"?window.__ASSETS:null,Nm=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},U1={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp"},nr=(()=>{if(Rt)try{let e=typeof wx.getLaunchOptionsSync=="function"&&wx.getLaunchOptionsSync();return e&&e.query||{}}catch(e){return{}}let i={};return new URLSearchParams(location.search).forEach((e,t)=>{i[t]=e}),i})(),kr=(i,...e)=>{try{return Rt&&typeof wx[i]=="function"&&wx[i](...e)||null}catch(t){return null}},es=(...i)=>i.find(e=>typeof e=="number"&&Number.isFinite(e)&&e>0),ta=null;function Kl(){if(ta)return ta;if(Rt){let i=kr("getWindowInfo")||{},e=kr("getSystemInfoSync")||{},t=kr("getDeviceInfo")||{},n=GameGlobal.__mainCanvas,s=es(i.pixelRatio,e.pixelRatio)||2,r=es(i.windowWidth,e.windowWidth,e.screenWidth)||(n&&es(n.width)?n.width/s:375),o=es(i.windowHeight,e.windowHeight,e.screenHeight)||(n&&es(n.height)?n.height/s:812),a=i.safeArea&&es(i.safeArea.top)||e.safeArea&&es(e.safeArea.top),c=kr("getMenuButtonBoundingClientRect");return(!c||!es(c.bottom))&&(c=null),ta={w:r,h:o,dpr:s,platform:t.platform||e.platform||"unknown",model:t.model||e.model||"",menu:c,safeTop:a||es(i.statusBarHeight,e.statusBarHeight)||0},console.log("[flow] sysinfo "+JSON.stringify(ta)),ta}return{w:innerWidth,h:innerHeight,dpr:devicePixelRatio||1,platform:"browser",model:navigator.userAgent,menu:null,safeTop:0}}var Un=null;function Jl(){return Un||(Rt?Un=GameGlobal.__mainCanvas||wx.createCanvas():(Un=document.createElement("canvas"),Object.assign(Un.style,{position:"fixed",left:"0",top:"0",width:"100%",height:"100%",display:"block",touchAction:"none"}),document.body.appendChild(Un)),Un.addEventListener||(Un.addEventListener=()=>{}),Un.removeEventListener||(Un.removeEventListener=()=>{}),Un.style||(Un.style={}),Un)}function vi(i,e){Rt&&!Un&&Jl();let t=Rt?wx.createCanvas():document.createElement("canvas");return t.width=i,t.height=e,t.addEventListener||(t.addEventListener=()=>{}),t}function zr(i){return new Promise((e,t)=>{let n=Rt?wx.createImage():new Image;n.onload=()=>e(n),n.onerror=s=>t(new Error("image "+i+" "+(s&&s.errMsg||""))),n.src=ts&&ts[i]?"data:"+(U1[i.split(".").pop()]||"image/png")+";base64,"+ts[i]:Vh+i})}function na(i){return Rt?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,success:n=>e(n.data),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):ts&&ts[i]?Promise.resolve(Nm(ts[i])):fetch(Vh+i).then(e=>{if(!e.ok)throw new Error("fetch "+i+" "+e.status);return e.arrayBuffer()})}function Gh(i){return Rt?new Promise((e,t)=>wx.getFileSystemManager().readFile({filePath:i,encoding:"utf8",success:n=>e(JSON.parse(n.data)),fail:n=>t(new Error("read "+i+" "+n.errMsg))})):ts&&ts[i]?Promise.resolve(JSON.parse(new TextDecoder().decode(Nm(ts[i])))):fetch(Vh+i).then(e=>e.json())}function Um(i,e,t){let n=o=>({id:o.identifier,x:o.clientX,y:o.clientY});if(Rt){wx.onTouchStart(o=>{for(let a of o.changedTouches)i(n(a))}),wx.onTouchMove(o=>{for(let a of o.changedTouches)e(n(a))}),wx.onTouchEnd(o=>{for(let a of o.changedTouches)t(n(a))}),wx.onTouchCancel(o=>{for(let a of o.changedTouches)t(n(a))});return}let s=Jl(),r=o=>({id:o.pointerId,x:o.clientX,y:o.clientY});s.addEventListener("pointerdown",o=>{try{s.setPointerCapture(o.pointerId)}catch(a){}i(r(o))}),s.addEventListener("pointermove",o=>e(r(o))),s.addEventListener("pointerup",o=>t(r(o))),s.addEventListener("pointercancel",o=>t(r(o)))}var Wh=i=>Rt?requestAnimationFrame(i):nr.raf==="timer"?setTimeout(()=>i(performance.now()),16):window.requestAnimationFrame(i),ia=()=>typeof performance!="undefined"&&performance.now?performance.now():Date.now();function Fm(){try{if(Rt)return wx.createWebAudioContext?wx.createWebAudioContext():null;let i=window.AudioContext||window.webkitAudioContext;return i?new i:null}catch(i){return console.warn("audio ctx",i),null}}function $l(i,e){if(Rt){kr("onShow",i),kr("onHide",e);return}document.addEventListener("visibilitychange",()=>document.hidden?e():i())}var F1=ia(),Pm=new Set;function on(i,e=1,t=!0){if(!(t&&Pm.has(i))){Pm.add(i);try{Rt&&wx.reportGameEvent&&wx.reportGameEvent({eventId:i,costTime:Math.round(ia()-F1),result:e})}catch(n){}}}var zh=[30,60,70,80,90,100,110,120],Hh=0;function Om(i){for(;Hh<zh.length&&i>=zh[Hh];){let e=zh[Hh++];console.log("[flow] time "+e+"s \u2192 "+(3e3+e)+" t="+i.toFixed(1)),on(3e3+e)}}var Xh=()=>typeof window!="undefined"&&window.super_html||null,Bm=()=>{try{Rt&&wx.notifyMiniProgramPlayableStatus&&wx.notifyMiniProgramPlayableStatus({isEnd:!0})}catch(i){}},Lm=!1;function qh(){if(!Lm){Lm=!0,console.log("game end");try{let i=Xh();i&&i.game_end&&i.game_end()}catch(i){}}}function sa(){if(console.log("# playable_controller download: "+(typeof window!="undefined"&&window.super_html_channel||"common")+" #"),on(1012,1,!1),Rt){Bm();return}try{let i=Xh();i&&i.download&&i.download()}catch(i){}}var Dm=!1;function Yh(){if(!Dm){if(Dm=!0,console.log("# playable_controller download: auto #"),Rt){Bm();return}try{let i=Xh();i&&i.download&&i.download()}catch(i){}qh()}}var Ft=null,Jh=null,Hr=null,$h=null,zm={},Gr=null,ra=null,Vr=null,O1=!1,Zh={},Kh=i=>new Promise((e,t)=>{try{let n=Ft.decodeAudioData(i,e,t);n&&n.then&&n.then(e,t)}catch(n){t(n)}}),km=5e3,jl=null,Hm=!1;function Vm(i="assets/audio/"){let e=B1(i).catch(t=>console.warn("audio",t));return Promise.race([e,new Promise(t=>setTimeout(()=>{Hr||console.warn("[flow] audio not ready after "+km+"ms"),t()},km))])}async function B1(i){if(Ft=Fm(),!!Ft){Gr=Ft.createGain(),Gr.gain.value=.9,Gr.connect(Ft.destination);try{Vr=await Gh(i+"audio.json"),zm=Vr.clips;let[e,t,n]=await Promise.all([na(i+"sfx.mp3"),na(i+"bgm.mp3"),na(i+"endcard.mp3")]);await Promise.all([Kh(e).then(s=>{Jh=s}),Kh(t).then(s=>{Hr=s,jl&&jh(jl)}),Kh(n).then(s=>{$h=s})].map(s=>s.catch(r=>console.warn("audio decode",r))))}catch(e){console.warn("audio load",e)}$l(()=>{try{Ft.resume&&Ft.resume()}catch(e){}},()=>{try{Ft.suspend&&Ft.suspend()}catch(e){}})}}function Gm(){try{Ft&&Ft.state==="suspended"&&Ft.resume()}catch(i){}}function Ht(i,{vol:e=1,gap:t=.04,rate:n=1}={}){if(!Ft||!Jh||O1)return;let s=zm[i];if(!s)return;let r=Ft.currentTime;if(!(Zh[i]!==void 0&&r-Zh[i]<t)){Zh[i]=r;try{let o=Ft.createBufferSource();o.buffer=Jh,o.playbackRate.value=n;let a=Ft.createGain();a.gain.value=e,o.connect(a),a.connect(Gr),o.start(0,s[0],s[1])}catch(o){}}}function jh(i=.42){if(!Hm){if(Ft&&!Hr){jl=i;return}if(!(!Ft||!Hr||ra))try{let e=Ft.createBufferSource();e.buffer=Hr,e.loop=!0,Vr&&Vr.loop&&(e.loopStart=Vr.loop[0],e.loopEnd=Math.min(Hr.duration,Vr.loop[1]));let t=Ft.createGain();t.gain.value=i,e.connect(t),t.connect(Gr),e.start(0),ra={s:e,g:t}}catch(e){}}}function Wm(){if(Hm=!0,jl=null,!!Ft){try{ra&&(ra.g.gain.setTargetAtTime(0,Ft.currentTime,.15),ra.s.stop(Ft.currentTime+.8))}catch(i){}try{if($h){let i=Ft.createBufferSource();i.buffer=$h;let e=Ft.createGain();e.gain.value=.8,i.connect(e),e.connect(Gr),i.start(0)}}catch(i){}}}var Ql=(i,e)=>[i[0],e,i[1]];function Qh(i,e,t,n=0){let s=Math.sin(i.heading),r=Math.cos(i.heading);return[i.p[0]+s*e+r*n,t,i.p[1]+r*e-s*n]}function Ts(i,e,t,n=18){let s=Qs(e-i)*(1-Math.exp(-n*t));return i+Rn(s,-12*t,12*t)}function Xm(i,e,t){let n=Qs(i+(e<0?Math.PI:0)),s=2.04,r=n/s;if(Math.abs(r)>=1)return{z:(Math.sign(n)*Math.PI-n)/t,lift:0,pitch:0};let o=Math.PI/(2*s),a=(1-r*r)**2;return{z:n*(o*(3-r*r)-1)/t,lift:a*(1-.65*r),pitch:a*(.54-1.26*r)}}function qm(i,e,t,n){let s={p:t.slice(),heading:0,run:0,phase:0,actT:-100,waitT:-100,wait:!1,path:[]},r=s.motion={pace:0,drive:0,turn:0,hold:0,weight:0,reach:0,dip:0,lift:0,sway:0},o={active:!0,vx:0,vz:0},a={hero:s,t:0,served:0,endAt:1/0,ended:!1,step:0,due:e[0].price,unlocked:{},flights:[],target:null,spent:0,income:0,paidAt:-1},c=()=>{s.actT=a.t},l=x=>x-s.actT<i.busyGap||s.wait&&x-s.waitT<i.busyWait;function h(x){x&&!s.wait&&(s.waitT=a.t),s.wait=!!x}let u=0;function f(x,b,M=!1){return{kind:x,p:[...b],kill(){this.dead=!0},goto(E,v,w,R){if(M){let I=u++;this.angle=I*2.4,this.spin=gn(I)*5-2.5,v+=.19+.08*gn(I+1),w=i.cashArc*(.72+.48*gn(I+2)),M=!1}else this.spin=0;return Object.assign(this,{to:E,start:this.p.slice(),duration:v,height:w,done:R,age:0}),a.flights.push(this),this}}}function d(x,b,M,E,v,w){return f(x,b).goto(typeof M=="function"?M:()=>M,E,v,w)}let p={items:[],get n(){return this.items.length},slot:x=>()=>n(s,x),put(x){this.items.push(x)},pop(){return this.items.pop()}};s.cash=Im(p,i.billDisplay,(x,b)=>f("bill",x,b.pop),()=>{c(),Ht("coin",{vol:.67,gap:.07})});function y(x,b,M,E,v,w,R){let I=a.queue.reserve(a.t+M),L=d(x,b,I.to,M,E,U=>{I.pay(a.t,U.p),a.lastSale=a.t,a.income+=w,s.cash.receive(U.p,w),R()});L.hold=v}function m(x,b){var M;a.t=x,a.queue.update(x);for(let E=a.flights.length-1;E>=0;E--){let v=a.flights[E],w=Math.min(1,(v.age+=b)/v.duration),R=v.to(),I=v.spin?w*w:w;for(let L=0;L<3;L++)v.p[L]=Gt(v.start[L],R[L],I);if(v.spin){let L=4*w*(1-w)*i.cashArc*.42;v.p[0]+=L*Math.cos(v.angle),v.p[2]+=L*Math.sin(v.angle)}v.p[1]+=4*w*(1-w)*v.height,v.age>=v.duration+(v.hold||0)&&(a.flights.splice(E,1),(M=v.done)==null||M.call(v,v))}}function g(x,b,M){var w;let E=s,v=Qs(E.heading-((w=r.heading)!=null?w:E.heading));r.heading=E.heading,r.turn=tr(r.turn,Rn(v/(x*9),-1,1),13,x),r.pace=tr(r.pace,E.run,21,x),r.drive=tr(r.drive,r.pace,12,x),r.hold=tr(r.hold,+!!b,b?23:14,x),r.weight=tr(r.weight,r.hold,11,x),r.reach=tr(r.reach,M,M>r.reach?19:12,x),r.dip=Math.max(0,r.drive-r.pace)+.85*Math.max(0,r.hold-r.weight),r.lift=r.pace*(.15+.85*Math.sin(E.phase-.16)**2)-r.dip,r.sway=r.pace*Math.sin(E.phase-.4)-r.turn,p.items.forEach((R,I)=>R.p=n(E,I))}function _(x,b,M){var v;let E=e[a.step];if(!E||!x){a.payTime=0;return}if(a.payTime=(a.payTime||0)-b,!s.cash.n){a.payTime=0;return}for(;a.payTime<=0&&s.cash.n&&a.due>0;)a.payTime+=i.payGap,s.cash.pop().goto(()=>Ql(E.p,.12),.2,.55,w=>w.kill()),a.spent++,a.due--,a.paidAt=a.t,c(),Ht("pay",{gap:.055,vol:.66});a.due||(a.unlocked[E.kind]=a.t,console.log("[flow] unlock "+E.kind+" t="+a.t.toFixed(2)),on(Math.min(1010,1008+a.step)),on(2010+a.step),Ht("unlock"),a.step++,a.due=((v=e[a.step])==null?void 0:v.price)||0,a.step===e.length&&(a.endAt=a.t+i.endAfter),M(E))}function S(x,b,M,E,v){var L;a.target=M;let w=s,R=w.p.slice();if(w.path=M?Cm(w.p,M.p,E,v):[],!b)Tm(w,o,i.speed,x,(U,D,O,Y)=>kh(U.p,D*Y,O*Y,E,v));else if(w.path.length){let U=w.path[0],D=un(w.p,U);if(D>(w.path.length>1?.001:(L=M.stop)!=null?L:.07)){let O=U[0]-w.p[0],Y=U[1]-w.p[1],X=Math.min(1,i.speed*x/D);w.heading=Ts(w.heading,Math.atan2(O,Y),x,21),kh(w.p,O*X,Y*X,E,v)}}let I=un(R,w.p);w.run=Math.min(1,I/(i.speed*x)),w.phase+=I*i.stride}return{G:a,hero:s,input:o,bills:p,act:c,busy:l,wait:h,fly:d,serve:y,pay:_,move:S,tick:m,animate:g}}var{sin:ns,cos:Es,atan2:nf,abs:k1,PI:Ym}=Math,oa=[.12,9.38],Zm=10.53,z1=1.34,Km=11.56,H1=1.15,Jm=3.13,ef=.32,tf=i=>({x:ri[0]+2.7*ns(i)+1.13*(1-Es(i)),z:ri[1]+6.73-4.12*Es(i),yaw:nf(2.7*Es(i)+1.13*ns(i),4.12*ns(i))});function $m(i,e){let{G:t,hero:n,input:s}=i,r={kind:"fish",p:[ri[0],ri[1]-.74],stop:.035},o=Yl(ct.school,et.cut),a=-1.81,c=.94,l=!0,h=!1,u=t.croc={...tf(a),beat:0,mode:"patrol",school:o(0),mealAt:-100,eaten:0,at:-100,snap:-100,hit:-100,bites:0,dodges:0,lost:0,attacks:0,interrupted:0};function f(){return t.auto&&t.t-u.hit<.34?null:t.auto&&l&&!u.attacks||u.mode==="rush"&&n.p[1]>=Zm?r:(u.mode!=="patrol"||n.p[1]<oa[1]-.2||u.z<20.65?h=!1:un(n.p,oa)<.21&&(h=ns(a)>.24),h?r:{kind:"watch",p:oa})}function d(x){if(x<c)return;let b=u.x+ns(u.yaw)*1.56,M=u.z+Es(u.yaw)*1.56,E,v=.98**2;for(let w of u.school){let R=(w.x-b)**2+(w.z-et.cut-M)**2;R<v&&(E=w,v=R)}E&&(E.caught=!0,u.prey=E,u.mealAt=x,u.eaten++,c=x+1.94+.34*Es(a*3),n.p[1]>6&&Ht("splash",{rate:1.41,vol:.31}))}function p(x){u.mode="rush",u.attacks++,u.at=x,h=!1,u.aim=[n.p[0],Km];let b=u.aim[0]-u.x,M=Km-u.z;u.start={x:u.x,z:u.z,yaw:u.yaw},u.angle=nf(b,M),u.turn=.14+.42*k1(Qs(u.angle-u.yaw))/Ym,u.range=Math.hypot(b,M)-H1,u.run=Math.max(0,u.range-1.82),u.snap=x+u.turn+u.run/Jm+ef,u.alerted=u.sprayed=!1}function y(x){if(u.mode="return",u.backAt=x,u.from={x:u.x,z:u.z,yaw:u.yaw},u.exit=u.aim[0]<-.5?-.54:.54,Ht("thud",{rate:1.28,vol:.76}),un(n.p,u.aim)>z1){u.dodges++;return}u.hit=t.hitAt=x,u.bites++,u.push=Math.max(0,n.p[1]-oa[1]),t.knockX=ns(u.yaw),t.knockZ=Es(u.yaw),!t.launched&&x-t.castAt<ct.cast&&(u.fumble={start:t.castAt,at:x},t.castAt=-100,t.splashed=!1,u.interrupted++);let b=()=>[u.x+ns(u.yaw)*.96,.55,u.z+Es(u.yaw)*.96],M=0;for(let E=t.flights.length-1;E>=0&&M<2;E--){let v=t.flights[E];v.kind==="fish"&&(Object.assign(v,{kind:"stolen",start:v.p.slice(),age:0,duration:.29,height:.72+M*.36,to:b,done:null}),t.loading--,M++)}for(;M<2&&t.fish;)i.fly("stolen",e(--t.fish),b,.29,.72+M*.36),M++;u.lost+=M,t.stolen+=M,Ht("hurt",{vol:.95}),Ht("hit",{rate:.86,vol:.68})}function m(x){let b=x-u.at,M=u.snap-x,E=Math.max(0,Math.min(u.run,(b-u.turn)*Jm)),v=E*(.57+.43*E/(u.run||1))+(u.range-u.run)*Fe(1-M/ef);u.yaw=er(u.start.yaw,u.angle,Fe(b/u.turn)),u.x=u.start.x+ns(u.angle)*v,u.z=u.start.z+Es(u.angle)*v,!u.alerted&&M<.98&&(u.alerted=!0,Ht("warn",{rate:.82,vol:.8})),!u.sprayed&&M<ef&&(u.sprayed=!0,Ht("splash",{rate:1.24,vol:.92})),M<=0&&y(x)}function g(x){let b=x-u.backAt,M=tf(u.exit),E=Fe((b-.11)/1.46);u.x=Gt(u.from.x,M.x,E),u.z=Gt(u.from.z,M.z,E),u.yaw=er(u.from.yaw,M.yaw,Fe((b-.38)/.98)),E>=1&&(a=u.exit,u.mode="patrol",c=x+.15)}function _(x,b){var E;(s.vx||s.vz||!t.auto&&x>=ct.start)&&(l=!1),u.beat+=b*(u.mode==="rush"?9.22:5.52),o(x,u),u.prey&&x-u.mealAt>.73&&(Object.assign(u.prey,{caught:!1,x:3.5*ns(u.eaten*2.4),z:30.8,yaw:Ym,dx:0,dz:-1}),u.prey=null),u.mode==="patrol"&&(a+=b*.96,Object.assign(u,tf(a)),n.p[1]>=Zm?p(x):d(x)),u.mode==="rush"?m(x):u.mode==="return"&&g(x);let M=x-u.hit;M<.32+b&&(n.p[1]-=u.push*(Fe(M/.32)-Fe((M-b)/.32))),((E=t.target)==null?void 0:E.kind)==="watch"&&!n.run&&t.started&&(n.heading=Ts(n.heading,nf(u.x-n.p[0],u.z-n.p[1]),b,9))}function S(){let[x,b]=n.p,M=Fe((b-5.55)/(t.fish||t.loading?5.5:3.55)),E=!t.landed&&!u.bites?Fe((b-5.3)/2.14)*(1-Fe((b-7.44)/1.94)):0,v=Math.max(M,E),w=M*Fe((u.z-15.8)/5.6)*(.18+.82*Fe((b-oa[1])/1.64)),R=1.97+.74*x+1.23*w,I=15.08-.42*E+2.63*w;return[Gt(x,R,v),.56,Gt(b,I,v),Gt(9.17,9.44,v)]}return{fishGoal:f,update:_,camera:S,canCast:x=>x-u.hit>=.55&&!s.vx&&!s.vz,clearOfBite:x=>n.p[1]<10.07&&x-u.hit>.55}}var G0=0,Yf=1,W0=2;var Sr=1,X0=2,Io=3,qi=0,dn=1,Vt=2,Yi=0,zs=1,Hs=2,Zf=3,nl=4,lu=5;var br=100,q0=101,Y0=102,Z0=103,K0=104,J0=200,il=201,$0=202,j0=203,Kf=204,Po=205,Q0=206,eg=207,tg=208,ng=209,ig=210,sg=211,rg=212,og=213,ag=214,Dc=0,co=1,Nc=2,uo=3,Uc=4,Fc=5,Oc=6,Bc=7,cu=0,lg=1,cg=2,Ci=0,Jf=1,$f=2,jf=3,Qf=4,ed=5,td=6,nd=7,Lf="attached",ug="detached",id=300,Vs=301,wr=302,uu=303,hu=304,sl=306,Ds=1e3,ai=1001,ho=1002,qt=1003,fu=1004;var Tr=1005;var Dt=1006,Lo=1007;var Jn=1008;var zn=1009,sd=1010,rd=1011,Do=1012,du=1013,$n=1014,jn=1015,Ii=1016,pu=1017,mu=1018,No=1020,od=35902,ad=35899,ld=1021,cd=1022,Qn=1023,Bi=1026,Gs=1027,gu=1028,xu=1029,Ws=1030,_u=1031;var vu=1033,rl=33776,ol=33777,al=33778,ll=33779,yu=35840,Mu=35841,Su=35842,bu=35843,wu=36196,Tu=37492,Eu=37496,Au=37488,Ru=37489,cl=37490,Cu=37491,Iu=37808,Pu=37809,Lu=37810,Du=37811,Nu=37812,Uu=37813,Fu=37814,Ou=37815,Bu=37816,ku=37817,zu=37818,Hu=37819,Vu=37820,Gu=37821,Wu=36492,Xu=36494,qu=36495,Yu=36283,Zu=36284,ul=36285,Ku=36286;var lr=2300,cr=2301,Ic=2302,Df=2303,Nf=2400,Uf=2401,Ff=2402,hg=2500;var ud=0,hl=1,Uo=2,fg=3200;var fl=0,dg=1,ei="",gt="srgb",In="srgb-linear",ba="linear",yt="srgb";var Pc=7680;var pg=519,mg=512,gg=513,xg=514,Ju=515,_g=516,vg=517,$u=518,yg=519,hd=35044,Ln=35048;var fd="300 es",Ti=2e3,fo=2001;function V1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function G1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mg(){let i=po("canvas");return i.style.display="block",i}var jm={},mo=null;function wa(...i){let e="THREE."+i.shift();mo?mo("log",e,...i):console.log(e,...i)}function Sg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Sg(i);let e="THREE."+i.shift();if(mo)mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Sg(i);let e="THREE."+i.shift();if(mo)mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ar(...i){let e=i.join(" ");e in jm||(jm[e]=!0,Ve(...i))}function bg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wg={[Dc]:co,[Nc]:Oc,[Uc]:Bc,[uo]:Fc,[co]:Dc,[Oc]:Nc,[Bc]:Uc,[Fc]:uo},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qm=1234567,va=Math.PI/180,ur=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function dd(i,e){return(i%e+e)%e}function W1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function X1(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function q1(i,e,t,n){return ya(i,e,1-Math.exp(-t*n))}function Y1(i,e=1){return e-Math.abs(dd(i,e*2)-e)}function Z1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function K1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function J1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $1(i,e){return i+Math.random()*(e-i)}function j1(i){return i*(.5-Math.random())}function Q1(i){i!==void 0&&(Qm=i);let e=Qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e_(i){return i*va}function t_(i){return i*ur}function n_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function i_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function s_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var pd={DEG2RAD:va,RAD2DEG:ur,generateUUID:ci,clamp:ot,euclideanModulo:dd,mapLinear:W1,inverseLerp:X1,lerp:ya,damp:q1,pingpong:Y1,smoothstep:Z1,smootherstep:K1,randInt:J1,randFloat:$1,randFloatSpread:j1,seededRandom:Q1,degToRad:e_,radToDeg:t_,isPowerOfTwo:n_,ceilPowerOfTwo:i_,floorPowerOfTwo:s_,setQuaternionFromProperEuler:r_,normalize:St,denormalize:wi},yd=class yd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yd.prototype.isVector2=!0;var le=yd,Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+y*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+y*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Md=class Md{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Md.prototype.isVector3=!0;var P=Md,sf=new P,e0=new Yt,Sd=class Sd{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],S=s[4],x=s[7],b=s[2],M=s[5],E=s[8];return r[0]=o*y+a*_+c*b,r[3]=o*m+a*S+c*M,r[6]=o*g+a*x+c*E,r[1]=l*y+h*_+u*b,r[4]=l*m+h*S+u*M,r[7]=l*g+h*x+u*E,r[2]=f*y+d*_+p*b,r[5]=f*m+d*S+p*M,r[8]=f*g+d*x+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sd.prototype.isMatrix3=!0;var Qe=Sd,rf=new Qe,t0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o_(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var lt=o_();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=po("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a_=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(of(s[o].image)):r.push(of(s[o]))}else r=of(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function of(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var l_=0,af=new P,Nt=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Dt,o=Jn,a=Qn,c=zn,l=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=ci(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=id;Nt.DEFAULT_ANISOTROPY=1;var bd=class bd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(d+1)/2,b=(g+1)/2,M=(h+f)/4,E=(u+y)/4,v=(p+m)/4;return S>x&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=E/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bd.prototype.isVector4=!0;var xt=bd,zc=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Nt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ta=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var au=class au{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c_,e,u_)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),As.crossVectors(n,Yn),As.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),As.crossVectors(n,Yn)),As.normalize(),ec.crossVectors(Yn,As),s[0]=As.x,s[4]=ec.x,s[8]=Yn.x,s[1]=As.y,s[5]=ec.y,s[9]=Yn.y,s[2]=As.z,s[6]=ec.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],S=n[7],x=n[11],b=n[15],M=s[0],E=s[4],v=s[8],w=s[12],R=s[1],I=s[5],L=s[9],U=s[13],D=s[2],O=s[6],Y=s[10],X=s[14],ie=s[3],q=s[7],j=s[11],V=s[15];return r[0]=o*M+a*R+c*D+l*ie,r[4]=o*E+a*I+c*O+l*q,r[8]=o*v+a*L+c*Y+l*j,r[12]=o*w+a*U+c*X+l*V,r[1]=h*M+u*R+f*D+d*ie,r[5]=h*E+u*I+f*O+d*q,r[9]=h*v+u*L+f*Y+d*j,r[13]=h*w+u*U+f*X+d*V,r[2]=p*M+y*R+m*D+g*ie,r[6]=p*E+y*I+m*O+g*q,r[10]=p*v+y*L+m*Y+g*j,r[14]=p*w+y*U+m*X+g*V,r[3]=_*M+S*R+x*D+b*ie,r[7]=_*E+S*I+x*O+b*q,r[11]=_*v+S*L+x*Y+b*j,r[15]=_*w+S*U+x*X+b*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],_=c*d-l*f,S=a*d-l*u,x=a*f-c*u,b=o*d-l*h,M=o*f-c*h,E=o*u-a*h;return t*(y*_-m*S+g*x)-n*(p*_-m*b+g*M)+s*(p*S-y*b+g*E)-r*(p*x-y*M+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],_=t*a-n*o,S=t*c-s*o,x=t*l-r*o,b=n*c-s*a,M=n*l-r*a,E=s*l-r*c,v=h*y-u*p,w=h*m-f*p,R=h*g-d*p,I=u*m-f*y,L=u*g-d*y,U=f*g-d*m,D=_*U-S*L+x*I+b*R-M*w+E*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(a*U-c*L+l*I)*O,e[1]=(s*L-n*U-r*I)*O,e[2]=(y*E-m*M+g*b)*O,e[3]=(f*M-u*E-d*b)*O,e[4]=(c*R-o*U-l*w)*O,e[5]=(t*U-s*R+r*w)*O,e[6]=(m*x-p*E-g*S)*O,e[7]=(h*E-f*x+d*S)*O,e[8]=(o*L-a*R+l*v)*O,e[9]=(n*R-t*L-r*v)*O,e[10]=(p*M-y*x+g*_)*O,e[11]=(u*x-h*M-d*_)*O,e[12]=(a*w-o*I-c*v)*O,e[13]=(t*I-n*w+s*v)*O,e[14]=(y*S-p*b-m*_)*O,e[15]=(h*b-u*S+f*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,y=o*h,m=o*u,g=a*u,_=c*l,S=c*h,x=c*u,b=n.x,M=n.y,E=n.z;return s[0]=(1-(y+g))*b,s[1]=(d+x)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-x)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+S)*E,s[9]=(m-_)*E,s[10]=(1-(f+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),c=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let l=1/o,h=1/a,u=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Ti,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===Ti)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};au.prototype.isMatrix4=!0;var Je=au,Xr=new P,yi=new Je,c_=new P(0,0,0),u_=new P(1,1,1),As=new P,ec=new P,Yn=new P,i0=new Je,s0=new Yt,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return i0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(i0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s0.setFromEuler(this),this.setFromQuaternion(s0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h_=0,r0=new P,qr=new Yt,is=new Je,tc=new P,aa=new P,f_=new P,d_=new Yt,o0=new P(1,0,0),a0=new P(0,1,0),l0=new P(0,0,1),c0={type:"added"},p_={type:"removed"},Yr={type:"childadded",child:null},lf={type:"childremoved",child:null},bt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Fn,n=new Yt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(o0,e)}rotateY(e){return this.rotateOnAxis(a0,e)}rotateZ(e){return this.rotateOnAxis(l0,e)}translateOnAxis(e,t){return r0.copy(e).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o0,e)}translateY(e){return this.translateOnAxis(a0,e)}translateZ(e){return this.translateOnAxis(l0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(aa,tc,this.up):is.lookAt(tc,aa,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(is),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c0),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p_),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c0),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,f_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,d_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},m_={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},nc={h:0,s:0,l:0};function cf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=dd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cf(o,r,e+1/3),this.g=cf(o,r,e),this.b=cf(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Tg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return lt.workingToColorSpace(vn.copy(this),e),Math.round(ot(vn.r*255,0,255))*65536+Math.round(ot(vn.g*255,0,255))*256+Math.round(ot(vn.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=gt){lt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(nc);let n=ya(Rs.h,nc.h,t),s=ya(Rs.s,nc.s,t),r=ya(Rs.l,nc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ie;Ie.NAMES=Tg;var zi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new P,ss=new P,uf=new P,rs=new P,Zr=new P,Kr=new P,u0=new P,hf=new P,ff=new P,df=new P,pf=new xt,mf=new xt,gf=new xt,cs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),ss.subVectors(n,t),uf.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(ss),c=Mi.dot(uf),l=ss.dot(ss),h=ss.dot(uf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,n),gf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pf,r.x),o.addScaledVector(mf,r.y),o.addScaledVector(gf,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),ss.subVectors(e,t),Mi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),Kr.subVectors(r,n),hf.subVectors(e,n);let c=Zr.dot(hf),l=Kr.dot(hf);if(c<=0&&l<=0)return t.copy(n);ff.subVectors(e,s);let h=Zr.dot(ff),u=Kr.dot(ff);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Zr,o);df.subVectors(e,r);let d=Zr.dot(df),p=Kr.dot(df);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Kr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return u0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(u0,a);let g=1/(m+y+f);return o=y*g,a=f*g,t.copy(n).addScaledVector(Zr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),sc.subVectors(this.max,la),Jr.subVectors(e.a,la),$r.subVectors(e.b,la),jr.subVectors(e.c,la),Cs.subVectors($r,Jr),Is.subVectors(jr,$r),ir.subVectors(Jr,jr);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-ir.z,ir.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,ir.z,0,-ir.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-ir.y,ir.x,0];return!xf(t,Jr,$r,jr,sc)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,Jr,$r,jr,sc))?!1:(rc.crossVectors(Cs,Is),t=[rc.x,rc.y,rc.z],xf(t,Jr,$r,jr,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new P,new P,new P,new P,new P,new P,new P,new P],Si=new P,ic=new Pn,Jr=new P,$r=new P,jr=new P,Cs=new P,Is=new P,ir=new P,la=new P,sc=new P,rc=new P,sr=new P;function xf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=e.dot(sr),l=t.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qt=new P,oc=new le,g_=0,ft=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Aa=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},x_=new Pn,ca=new P,_f=new P,tn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(_f)),this.expandByPoint(ca.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},__=0,oi=new Je,vf=new bt,Qr=new P,Zn=new Pn,ua=new Pn,hn=new P,it=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?Ra:Aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return vf.lookAt(e),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ua.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Zn.min,ua.min),Zn.expandByPoint(hn),hn.addVectors(Zn.max,ua.max),Zn.expandByPoint(hn)):(Zn.expandByPoint(ua.min),Zn.expandByPoint(ua.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(e,l),hn.add(Qr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new P,c[v]=new P;let l=new P,h=new P,u=new P,f=new le,d=new le,p=new le,y=new P,m=new P;function g(v,w,R){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,R),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[v].add(y),a[w].add(y),a[R].add(y),c[v].add(m),c[w].add(m),c[R].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,w=_.length;v<w;++v){let R=_[v],I=R.start,L=R.count;for(let U=I,D=I+L;U<D;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new P,x=new P,b=new P,M=new P;function E(v){b.fromBufferAttribute(s,v),M.copy(b);let w=a[v];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(M,w);let I=x.dot(c[v])<0?-1:1;o.setXYZW(v,S.x,S.y,S.z,I)}for(let v=0,w=_.length;v<w;++v){let R=_[v],I=R.start,L=R.count;for(let U=I,D=I+L;U<D;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new ft(f,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Cn=new P,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yf=new P,v_=new P,y_=new Qe,bi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yf.subVectors(n,t).cross(v_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y_.getNormalMatrix(e),s=this.coplanarPoint(yf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},M_=0,fn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=zs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kf,this.blendDst=Po,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Us=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,ha=new P,to=new P,no=new P,io=new le,fa=new le,Eg=new Je,ac=new P,da=new P,lc=new P,h0=new le,Mf=new le,f0=new le,fr=class extends bt{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hr(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Ns(n,3,0,!1)),eo.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=eo,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),Eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;cc(ac.set(-.5,-.5,0),no,o,to,s,r),cc(da.set(.5,-.5,0),no,o,to,s,r),cc(lc.set(.5,.5,0),no,o,to,s,r),h0.set(0,0),Mf.set(1,0),f0.set(1,1);let a=e.ray.intersectTriangle(ac,da,lc,!1,ha);if(a===null&&(cc(da.set(-.5,.5,0),no,o,to,s,r),Mf.set(0,1),a=e.ray.intersectTriangle(ac,lc,da,!1,ha),a===null))return;let c=e.ray.origin.distanceTo(ha);c<e.near||c>e.far||t.push({distance:c,point:ha.clone(),uv:cs.getInterpolation(ha,ac,da,lc,h0,Mf,f0,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function cc(i,e,t,n,s,r){io.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(fa.x=r*io.x-s*io.y,fa.y=s*io.x+r*io.y):fa.copy(io),i.copy(e),i.x+=fa.x,i.y+=fa.y,i.applyMatrix4(Eg)}var as=new P,Sf=new P,uc=new P,hc=new P,dr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sf.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),hc.copy(this.origin).sub(Sf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(uc),a=hc.dot(this.direction),c=-hc.dot(uc),l=hc.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sf).addScaledVector(uc,f),d}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,S=n.z-o.z,x=Math.abs(c),b=Math.abs(l),M=Math.abs(h),E,v,w,R,I,L,U,D,O,Y,X,ie;if(x>=b&&x>=M?(w=c,L=u,O=p,ie=g,c>=0?(E=l,v=h,R=f,I=d,U=y,D=m,Y=_,X=S):(E=h,v=l,R=d,I=f,U=m,D=y,Y=S,X=_)):b>=M?(w=l,L=f,O=y,ie=_,l>=0?(E=h,v=c,R=d,I=u,U=m,D=p,Y=S,X=g):(E=c,v=h,R=u,I=d,U=p,D=m,Y=g,X=S)):(w=h,L=d,O=m,ie=S,h>=0?(E=c,v=l,R=u,I=f,U=p,D=y,Y=g,X=_):(E=l,v=c,R=f,I=u,U=y,D=p,Y=_,X=g)),w===0)return null;let q=E/w,j=v/w,V=1/w,ae=R-q*L,he=I-j*L,De=U-q*O,Me=D-j*O,pe=Y-q*ie,F=X-j*ie,H=pe*Me-F*De,ne=ae*F-he*pe,re=De*he-Me*ae;if(s){if(H<0||ne<0||re<0)return null}else if((H<0||ne<0||re<0)&&(H>0||ne>0||re>0))return null;let Q=H+ne+re;if(Q===0)return null;let me=V*(H*L+ne*O+re*ie);return(Q>0?me<0:me>0)?null:this.at(me/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=new Je,rr=new dr,fc=new tn,p0=new P,dc=new P,pc=new P,mc=new P,bf=new P,gc=new P,m0=new P,xc=new P,Ye=class extends bt{constructor(e=new it,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(bf.fromBufferAttribute(u,e),o?gc.addScaledVector(bf,h):gc.addScaledVector(bf.sub(t),h))}t.add(gc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(fc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(fc,p0)===null||rr.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(d0.copy(r).invert(),rr.copy(e.ray).applyMatrix4(d0),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,b=S;x<b;x+=3){let M=a.getX(x),E=a.getX(x+1),v=a.getX(x+2);s=_c(this,g,e,n,l,h,u,M,E,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=_c(this,o,e,n,l,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,b=S;x<b;x+=3){let M=x,E=x+1,v=x+2;s=_c(this,g,e,n,l,h,u,M,E,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=m,S=m+1,x=m+2;s=_c(this,o,e,n,l,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function S_(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===qi,a),c===null)return null;xc.copy(a),xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xc);return l<t.near||l>t.far?null:{distance:l,point:xc.clone(),object:i}}function _c(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,dc),i.getVertexPosition(c,pc),i.getVertexPosition(l,mc);let h=S_(i,e,t,n,dc,pc,mc,m0);if(h){let u=new P;cs.getBarycoord(m0,dc,pc,mc,u),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};cs.getNormal(dc,pc,mc,f.normal),h.face=f,h.barycoord=u}return h}var pa=new xt,g0=new xt,x0=new xt,b_=new xt,_0=new Je,vc=new P,wf=new tn,v0=new Je,Tf=new dr,Ca=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wf.copy(this.boundingSphere),wf.applyMatrix4(s),e.ray.intersectsSphere(wf)!==!1&&(v0.copy(s).invert(),Tf.copy(e.ray).applyMatrix4(v0),!(this.boundingBox!==null&&Tf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ug?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;g0.fromBufferAttribute(s.attributes.skinIndex,e),x0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(pa.copy(t),t.set(0,0,0,0)):(pa.set(...t,1),t.set(0,0,0)),pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=x0.getComponent(r);if(o!==0){let a=g0.getComponent(r);_0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(b_.copy(pa).applyMatrix4(_0),o)}}return t.isVector4&&(t.w=pa.w),t.applyMatrix4(this.bindMatrixInverse)}},_o=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vo=class extends Nt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=qt,h=qt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new Je,w_=new Je,Ia=class i{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:w_;y0.multiplyMatrices(a,t[r]),y0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vo(t,e,e,Qn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new _o),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ei=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new Je,M0=new Je,yc=[],S0=new Pn,T_=new Je,ma=new Ye,ga=new tn,Ai=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),S0.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(S0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),ga.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),M0.multiplyMatrices(n,so),ma.matrixWorld=M0,ma.raycast(e,yc);for(let o=0,a=yc.length;o<a;o++){let c=yc[o];c.instanceId=r,c.object=this,t.push(c)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vo(new Float32Array(s*this.count),s,this.count,gu,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new tn,E_=new le(.5,.5),Mc=new P,Fs=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],S=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-p,b-_).normalize(),s[1].setComponents(l+o,d+h,g+p,b+_).normalize(),s[2].setComponents(l+a,d+u,g+y,b+S).normalize(),s[3].setComponents(l-a,d-u,g-y,b-S).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,d-f,g-m,b-x).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-x).normalize(),t===Ti)s[5].setComponents(l+c,d+f,g+m,b+x).normalize();else if(t===fo)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=E_.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yo=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new P,Gc=new P,b0=new Je,xa=new dr,Sc=new tn,Ef=new P,w0=new P,pr=class extends bt{constructor(e=new it,t=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vc.fromBufferAttribute(t,s-1),Gc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vc.distanceTo(Gc);e.setAttribute("lineDistance",new Ze(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;b0.copy(s).invert(),xa.copy(e.ray).applyMatrix4(b0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=h.getX(y),_=h.getX(y+1),S=bc(this,e,xa,c,g,_,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=bc(this,e,xa,c,y,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=bc(this,e,xa,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=bc(this,e,xa,c,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Vc.fromBufferAttribute(a,s),Gc.fromBufferAttribute(a,r),t.distanceSqToSegment(Vc,Gc,Ef,w0)>n)return;Ef.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ef);if(!(l<e.near||l>e.far))return{distance:l,point:w0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var T0=new P,E0=new P,Pa=class extends pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)T0.fromBufferAttribute(t,s),E0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+T0.distanceTo(E0);e.setAttribute("lineDistance",new Ze(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},A0=new Je,Of=new dr,wc=new tn,Tc=new P,mr=class extends bt{constructor(e=new it,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;A0.copy(s).invert(),Of.copy(e.ray).applyMatrix4(A0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=l.getX(p);Tc.fromBufferAttribute(u,m),R0(Tc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Tc.fromBufferAttribute(u,p),R0(Tc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function R0(i,e,t,n,s,r,o){let a=Of.distanceSqToPoint(i);if(a<t){let c=new P;Of.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends Nt{constructor(e=[],t=Vs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends Nt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Nt{constructor(e,t,n=$n,s,r,o,a=qt,c=qt,l,h=Bi,u=1){if(h!==Bi&&h!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wc=class extends Hi{constructor(e,t=$n,n=Vs,s,r,o=qt,a=qt,c,l=Bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(y,m,g,_,S,x,b,M,E,v,w){let R=x/E,I=b/v,L=x/2,U=b/2,D=M/2,O=E+1,Y=v+1,X=0,ie=0,q=new P;for(let j=0;j<Y;j++){let V=j*I-U;for(let ae=0;ae<O;ae++){let he=ae*R-L;q[y]=he*_,q[m]=V*S,q[g]=D,l.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(ae/E),u.push(1-j/v),X+=1}}for(let j=0;j<v;j++)for(let V=0;V<E;V++){let ae=f+V+O*j,he=f+V+O*(j+1),De=f+(V+1)+O*(j+1),Me=f+(V+1)+O*j;c.push(ae,he,Me),c.push(he,De,Me),ie+=6}a.addGroup(d,ie,w),d+=ie,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ri=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=n/2,g=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function _(){let x=new P,b=new P,M=0,E=(t-e)/n;for(let v=0;v<=r;v++){let w=[],R=v/r,I=R*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,D=U*c+a,O=Math.sin(D),Y=Math.cos(D);b.x=I*O,b.y=-R*n+m,b.z=I*Y,u.push(b.x,b.y,b.z),x.set(O,E,Y).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-R),w.push(p++)}y.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let R=y[w][v],I=y[w+1][v],L=y[w+1][v+1],U=y[w][v+1];(e>0||w!==0)&&(h.push(R,I,U),M+=3),(t>0||w!==r-1)&&(h.push(I,L,U),M+=3)}l.addGroup(g,M,0),g+=M}function S(x){let b=p,M=new le,E=new P,v=0,w=x===!0?e:t,R=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let L=0;L<=s;L++){let D=L/s*c+a,O=Math.cos(D),Y=Math.sin(D);E.x=w*Y,E.y=m*R,E.z=w*O,u.push(E.x,E.y,E.z),f.push(0,R,0),M.x=O*.5+.5,M.y=Y*.5*R+.5,d.push(M.x,M.y),p++}for(let L=0;L<s;L++){let U=b+L,D=I+L;x===!0?h.push(D,D+1,U):h.push(D+1,D,U),v+=3}l.addGroup(g,v,x===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class i extends Ri{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new P,x=new P,b=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],x),d(t[M+2],b),c(S,x,b,_)}function c(_,S,x,b){let M=b+1,E=[];for(let v=0;v<=M;v++){E[v]=[];let w=_.clone().lerp(x,v/M),R=S.clone().lerp(x,v/M),I=M-v;for(let L=0;L<=I;L++)L===0&&v===M?E[v][L]=w:E[v][L]=w.clone().lerp(R,L/I)}for(let v=0;v<M;v++)for(let w=0;w<2*(M-v)-1;w++){let R=Math.floor(w/2);w%2===0?(f(E[v][R+1]),f(E[v+1][R]),f(E[v][R])):(f(E[v][R+1]),f(E[v+1][R+1]),f(E[v+1][R]))}}function l(_){let S=new P;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(_),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let _=new P;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let x=m(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;o.push(x,1-b)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],x=o[_+2],b=o[_+4],M=Math.max(S,x,b),E=Math.min(S,x,b);M>.9&&E<.1&&(S<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,S){let x=_*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function p(){let _=new P,S=new P,x=new P,b=new P,M=new le,E=new le,v=new le;for(let w=0,R=0;w<r.length;w+=9,R+=6){_.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),M.set(o[R+0],o[R+1]),E.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),b.copy(_).add(S).add(x).divideScalar(3);let I=m(b);y(M,R+0,_,I),y(E,R+2,S,I),y(v,R+4,x,I)}}function y(_,S,x,b){b<0&&_.x===1&&(o[S]=_.x-1),x.x===0&&x.z===0&&(o[S]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new le:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends So{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var C0=new P,I0=new P,Af=new md,Rf=new md,Cf=new md,bo=class extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(I0.subVectors(s[0],s[1]).add(s[0]),l=I0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(C0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=C0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Af.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,m),Rf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,m),Cf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Cf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Af.calc(c),Rf.calc(c),Cf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function P0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function A_(i,e){let t=1-i;return t*t*e}function R_(i,e){return 2*(1-i)*i*e}function C_(i,e){return i*i*e}function Ma(i,e,t,n){return A_(i,e)+R_(i,t)+C_(i,n)}function I_(i,e){let t=1-i;return t*t*t*e}function P_(i,e){let t=1-i;return 3*t*t*i*e}function L_(i,e){return 3*(1-i)*i*i*e}function D_(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return I_(i,e)+P_(i,t)+L_(i,n)+D_(i,s)}var Oa=class extends Kn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends Kn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y),Sa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Kn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Kn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Kn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends Kn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y),Ma(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(P0(a,c.x,l.x,h.x,u.x),P0(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:bo,CubicBezierCurve:Oa,CubicBezierCurve3:qc,EllipseCurve:So,LineCurve:Ba,LineCurve3:Yc,QuadraticBezierCurve:ka,QuadraticBezierCurve3:xr,SplineCurve:za}),Kc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}},Os=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ba(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ka(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oa(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new So(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Os{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Os().fromJSON(s))}return this}};function N_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ag(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=k_(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ha(r,o,t,a,c,l,0),o}function Ag(i,e,t,n,s){let r;if(s===J_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=L0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=L0(o/n|0,i[o],i[o+1],r);return r&&wo(r,r.next)&&(Ga(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wo(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ha(i,e,t,n,s,r,o){if(!i)return;!o&&r&&W_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?F_(i,n,s,r):U_(i)){e.push(c.i,i.i,l.i),Ga(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=O_(_r(i),e),Ha(i,e,t,n,s,r,2)):o===2&&B_(i,e,t,n,s,r):Ha(_r(i),e,t,n,s,r,1);break}}}function U_(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&_a(s,a,r,c,o,l,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),y=Math.max(a,c,l),m=Math.max(h,u,f),g=Bf(d,p,e,t,n),_=Bf(y,m,e,t,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=g&&x&&x.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&_a(a,h,c,u,l,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&_a(a,h,c,u,l,f,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&_a(a,h,c,u,l,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&_a(a,h,c,u,l,f,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wo(n,s)&&Cg(n,t,t.next,s)&&Va(n,s)&&Va(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function B_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let c=Ig(o,a);o=_r(o,o.next),c=_r(c,c.next),Ha(o,e,t,n,s,r,0),Ha(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function k_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ag(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(q_(l))}s.sort(z_);for(let r=0;r<s.length;r++)t=H_(s[r],t);return t}function z_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function H_(i,e){let t=V_(i,e);if(!t)return e;let n=Ig(t,i);return _r(n,n.next),_r(t,t.next)}function V_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wo(i,t))return t;do{if(wo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Va(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&G_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function G_(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function W_(i,e,t,n){let s=i;do s.z===0&&(s.z=Bf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Bf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function q_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _a(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rg(i,e,t,n,s,r,o,a)}function Y_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Z_(i,e)&&(Va(i,e)&&Va(e,i)&&K_(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||wo(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wo(i,e){return i.x===e.x&&i.y===e.y}function Cg(i,e,t,n){let s=Ac(Wt(i,e,t)),r=Ac(Wt(i,e,n)),o=Ac(Wt(t,n,i)),a=Ac(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ec(i,t,e)||r===0&&Ec(i,n,e)||o===0&&Ec(t,i,n)||a===0&&Ec(t,e,n))}function Ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ac(i){return i>0?1:i<0?-1:0}function Z_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Va(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function K_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ig(i,e){let t=kf(i.i,i.x,i.y),n=kf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function L0(i,e,t,n){let s=kf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zf=class{static triangulate(e,t,n=2){return N_(e,t,n)}},li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];D0(e),N0(n,e);let o=e.length;t.forEach(D0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,N0(n,t[c]);let a=zf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function D0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function N0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bs=class i extends it{constructor(e=new hi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$_,S,x=!1,b,M,E,v;if(g){S=g.getSpacedPoints(h),x=!0,f=!1;let G=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,G),M=new P,E=new P,v=new P}f||(m=0,d=0,p=0,y=0);let w=a.extractPoints(l),R=w.shape,I=w.holes;if(!li.isClockWise(R)){R=R.reverse();for(let G=0,ce=I.length;G<ce;G++){let fe=I[G];li.isClockWise(fe)&&(I[G]=fe.reverse())}}function U(G){let fe=10000000000000001e-36,ue=G[0];for(let ge=1;ge<=G.length;ge++){let ke=ge%G.length,Ue=G[ke],Xe=Ue.x-ue.x,je=Ue.y-ue.y,N=Xe*Xe+je*je,mt=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ue.x),Math.abs(ue.y)),st=fe*mt*mt;if(N<=st){G.splice(ke,1),ge--;continue}ue=Ue}}U(R),I.forEach(U);let D=I.length,O=R;for(let G=0;G<D;G++){let ce=I[G];R=R.concat(ce)}function Y(G,ce,fe){return ce||$e("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(ce,fe)}let X=R.length;function ie(G,ce,fe){let ue,ge,ke,Ue=G.x-ce.x,Xe=G.y-ce.y,je=fe.x-G.x,N=fe.y-G.y,mt=Ue*Ue+Xe*Xe,st=Ue*N-Xe*je;if(Math.abs(st)>Number.EPSILON){let C=Math.sqrt(mt),T=Math.sqrt(je*je+N*N),W=ce.x-Xe/C,J=ce.y+Ue/C,ee=fe.x-N/T,_e=fe.y+je/T,ve=((ee-W)*N-(_e-J)*je)/(Ue*N-Xe*je);ue=W+Ue*ve-G.x,ge=J+Xe*ve-G.y;let te=ue*ue+ge*ge;if(te<=2)return new le(ue,ge);ke=Math.sqrt(te/2)}else{let C=!1;Ue>Number.EPSILON?je>Number.EPSILON&&(C=!0):Ue<-Number.EPSILON?je<-Number.EPSILON&&(C=!0):Math.sign(Xe)===Math.sign(N)&&(C=!0),C?(ue=-Xe,ge=Ue,ke=Math.sqrt(mt)):(ue=Ue,ge=Xe,ke=Math.sqrt(mt/2))}return new le(ue/ke,ge/ke)}let q=[];for(let G=0,ce=O.length,fe=ce-1,ue=G+1;G<ce;G++,fe++,ue++)fe===ce&&(fe=0),ue===ce&&(ue=0),q[G]=ie(O[G],O[fe],O[ue]);let j=[],V,ae=q.concat();for(let G=0,ce=D;G<ce;G++){let fe=I[G];V=[];for(let ue=0,ge=fe.length,ke=ge-1,Ue=ue+1;ue<ge;ue++,ke++,Ue++)ke===ge&&(ke=0),Ue===ge&&(Ue=0),V[ue]=ie(fe[ue],fe[ke],fe[Ue]);j.push(V),ae=ae.concat(V)}let he;if(m===0)he=li.triangulateShape(O,I);else{let G=[],ce=[];for(let fe=0;fe<m;fe++){let ue=fe/m,ge=d*Math.cos(ue*Math.PI/2),ke=p*Math.sin(ue*Math.PI/2)+y;for(let Ue=0,Xe=O.length;Ue<Xe;Ue++){let je=Y(O[Ue],q[Ue],ke);ne(je.x,je.y,-ge),ue===0&&G.push(je)}for(let Ue=0,Xe=D;Ue<Xe;Ue++){let je=I[Ue];V=j[Ue];let N=[];for(let mt=0,st=je.length;mt<st;mt++){let C=Y(je[mt],V[mt],ke);ne(C.x,C.y,-ge),ue===0&&N.push(C)}ue===0&&ce.push(N)}}he=li.triangulateShape(G,ce)}let De=he.length,Me=p+y;for(let G=0;G<X;G++){let ce=f?Y(R[G],ae[G],Me):R[G];x?(E.copy(b.normals[0]).multiplyScalar(ce.x),M.copy(b.binormals[0]).multiplyScalar(ce.y),v.copy(S[0]).add(E).add(M),ne(v.x,v.y,v.z)):ne(ce.x,ce.y,0)}for(let G=1;G<=h;G++)for(let ce=0;ce<X;ce++){let fe=f?Y(R[ce],ae[ce],Me):R[ce];x?(E.copy(b.normals[G]).multiplyScalar(fe.x),M.copy(b.binormals[G]).multiplyScalar(fe.y),v.copy(S[G]).add(E).add(M),ne(v.x,v.y,v.z)):ne(fe.x,fe.y,u/h*G)}for(let G=m-1;G>=0;G--){let ce=G/m,fe=d*Math.cos(ce*Math.PI/2),ue=p*Math.sin(ce*Math.PI/2)+y;for(let ge=0,ke=O.length;ge<ke;ge++){let Ue=Y(O[ge],q[ge],ue);ne(Ue.x,Ue.y,u+fe)}for(let ge=0,ke=I.length;ge<ke;ge++){let Ue=I[ge];V=j[ge];for(let Xe=0,je=Ue.length;Xe<je;Xe++){let N=Y(Ue[Xe],V[Xe],ue);x?ne(N.x,N.y+S[h-1].y,S[h-1].x+fe):ne(N.x,N.y,u+fe)}}}pe(),F();function pe(){let G=s.length/3;if(f){let ce=0,fe=X*ce;for(let ue=0;ue<De;ue++){let ge=he[ue];re(ge[2]+fe,ge[1]+fe,ge[0]+fe)}ce=h+m*2,fe=X*ce;for(let ue=0;ue<De;ue++){let ge=he[ue];re(ge[0]+fe,ge[1]+fe,ge[2]+fe)}}else{for(let ce=0;ce<De;ce++){let fe=he[ce];re(fe[2],fe[1],fe[0])}for(let ce=0;ce<De;ce++){let fe=he[ce];re(fe[0]+X*h,fe[1]+X*h,fe[2]+X*h)}}n.addGroup(G,s.length/3-G,0)}function F(){let G=s.length/3,ce=0;H(O,ce),ce+=O.length;for(let fe=0,ue=I.length;fe<ue;fe++){let ge=I[fe];H(ge,ce),ce+=ge.length}n.addGroup(G,s.length/3-G,1)}function H(G,ce){let fe=G.length;for(;--fe>=0;){let ue=fe,ge=fe-1;ge<0&&(ge=G.length-1);for(let ke=0,Ue=h+m*2;ke<Ue;ke++){let Xe=X*ke,je=X*(ke+1),N=ce+ue+Xe,mt=ce+ge+Xe,st=ce+ge+je,C=ce+ue+je;Q(N,mt,st,C)}}}function ne(G,ce,fe){c.push(G),c.push(ce),c.push(fe)}function re(G,ce,fe){me(G),me(ce),me(fe);let ue=s.length/3,ge=_.generateTopUV(n,s,ue-3,ue-2,ue-1);xe(ge[0]),xe(ge[1]),xe(ge[2])}function Q(G,ce,fe,ue){me(G),me(ce),me(ue),me(ce),me(fe),me(ue);let ge=s.length/3,ke=_.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);xe(ke[0]),xe(ke[1]),xe(ke[3]),xe(ke[1]),xe(ke[2]),xe(ke[3])}function me(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function xe(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,e.options)}},$_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new le(o,1-c),new le(l,1-u),new le(f,1-p),new le(y,1-g)]:[new le(a,1-c),new le(h,1-u),new le(d,1-p),new le(m,1-g)]}};function j_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var To=class i extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wa=class i extends it{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,f=new le,d=new P,p=new P,y=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let _=0;_<=t;_++){let S=n+_*h*s,x=Math.sin(S),b=Math.cos(S);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,o.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let E=c[3*M+0]*x,v=c[3*M+1],w=c[3*M+0]*b;l.push(E,v,w)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let x=S+_*e.length,b=x,M=x+e.length,E=x+e.length+1,v=x+1;r.push(b,M,v),r.push(E,v,M)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Xa=class i extends Fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mn=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let S=0;S<l;S++){let x=S*u-r;p.push(x,-_,0),y.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let S=_+l*g,x=_+l*(g+1),b=_+1+l*(g+1),M=_+1+l*g;d.push(S,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qa=class i extends it{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new P,p=new le;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let _=g+m,S=_,x=_+n+1,b=_+n+2,M=_+1;a.push(S,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eo=class i extends it{constructor(e=new hi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;li.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];li.isClockWise(_)===!0&&(p[m]=_.reverse())}let y=li.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],S=_[0]+u,x=_[1]+u,b=_[2]+u;n.push(S,x,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Q_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Q_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var hs=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,x=o+S*a,b=e*Math.cos(x),M=Math.sqrt(e*e-b*b),E=0;g===0&&o===0?E=.5/t:g===n&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){let w=v/t,R=s+w*r;u.x=-M*Math.cos(R),u.y=b,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(w+E,1-S),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let S=h[g][_+1],x=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&d.push(S,x,M),(g!==n-1||c<Math.PI)&&d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ya=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new P,d=new P,p=new P;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(g,_,x),c.push(_,S,x)}this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vr=class i extends it{constructor(e=new xr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new le,h=new P,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function y(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),_(),g()}function m(S){h=e.getPointAt(S/t,h);let x=o.normals[S],b=o.binormals[S];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,v=Math.sin(E),w=-Math.cos(E);c.x=w*x.x+v*b.x,c.y=w*x.y+v*b.y,c.z=w*x.z+v*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){let b=(s+1)*(S-1)+(x-1),M=(s+1)*S+(x-1),E=(s+1)*S+x,v=(s+1)*(S-1)+x;p.push(b,M,v),p.push(M,E,v)}}function _(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)l.x=S/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(U0(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(U0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function U0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Pg={clone:Er,merge:Sn},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mt=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Za=class extends fn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=cu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ao=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function iv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function F0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function sv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:r=e,a=2*t-n;break;case Ff:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uf:o=e,c=2*n-t;break;case Ff:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*y+.5*p,x=d*m-d*y;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[l+b]+S*o[c+b]+x*o[u+b];return r}},Qc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},eu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tu=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],m=o[c+p],g=d*f+p*2,_=u[g],S=u[g+1],x=e*f+p*2,b=h[x],M=h[x+1],E=ov(n,t,_,b,s);r[p]=Lg(E,y,S,M,m)}return r}};function Lg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ov(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Lg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=rv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lc(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break;case Df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return Df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lc(this.settings)&&(O0(this.settings.inTangents,e),O0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){$e("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&G1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function O0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=cr;var fs=class extends Bn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=lr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="color";var ds=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var nu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Yt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ps=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Bn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=lr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ks.prototype.ValueTypeName="vector";var Ja=class{constructor(e="",t=-1,n=[],s=hg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=iv(c);c=F0(c,1,h),l=F0(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function av(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return ks;case"color":return Ka;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=av(i.type);if(i.times===void 0){let n=[],s=[];sv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Lc(i.settings)&&(t.settings={inTangents:Ls(i.settings.inTangents,Float32Array),outTangents:Ls(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(B0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!B0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function B0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var iu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new iu,Wi=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Hf=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=ls[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:S,value:x})=>{if(S)g.close();else{y+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let M=0,E=h.length;M<E;M++){let v=h[M];v.onProgress&&v.onProgress(b)}g.enqueue(x),_()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Hf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Oi.add(`file:${e}`,l);let h=ls[e];delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),l;delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ro=new WeakMap,su=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ro.get(o);u===void 0&&(u=[],ro.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=po("img");function c(){h(),t&&t(this);let u=ro.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ro.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Oi.remove(`image:${e}`);let f=ro.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var $a=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new Nt,o=new su(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},If=new Je,k0=new P,z0=new P,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;k0.setFromMatrixPosition(e.matrixWorld),t.position.copy(k0),z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){If.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(If,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(If)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rc=new P,Cc=new Yt,Fi=new P,ja=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rc,Cc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Rc,Cc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new P,H0=new le,V0=new le,en=class extends ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,H0,V0),t.subVectors(V0,H0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vf=class extends Co{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qa=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gf=class extends Co{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},el=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kn=class extends ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wf=class extends Co{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pf=new WeakMap,tl=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Pf.has(o)===!0?(s&&s(Pf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Pf.set(c,l),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=-90,ao=1,ru=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(oo,ao,e,t);s.layers=this.layers,this.add(s);let r=new en(oo,ao,e,t);r.layers=this.layers,this.add(r);let o=new en(oo,ao,e,t);o.layers=this.layers,this.add(o);let a=new en(oo,ao,e,t);a.layers=this.layers,this.add(a);let c=new en(oo,ao,e,t);c.layers=this.layers,this.add(c);let l=new en(oo,ao,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ou=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xd="\\[\\]\\.:\\/",cv=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",uv="[^"+xd.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",_d),fv=/(WCOD+)?/.source.replace("WCOD",uv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),mv=new RegExp("^"+hv+fv+dv+pv+"$"),gv=["material","materials","bones","map"],Xf=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(e){let t=mv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Xf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ET=new Float32Array(1);var wd=class wd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wd.prototype.isMatrix2=!0;var qf=wd;function vd(i,e,t,n){let s=xv(n);switch(t){case ld:return i*e;case gu:return i*e/s.components*s.byteLength;case xu:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case _u:return i*e*2/s.components*s.byteLength;case cd:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case vu:return i*e*4/s.components*s.byteLength;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mu:case bu:return Math.max(i,16)*Math.max(e,8)/4;case yu:case Su:return Math.max(i,8)*Math.max(e,8)/2;case wu:case Tu:case Au:case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eu:case cl:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wu:case Xu:case qu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yu:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case Ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(i){switch(i){case zn:case sd:return{byteLength:1,components:1};case Do:case rd:case Ii:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case $n:case du:case jn:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function tx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vv(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,_y=`uniform sampler2D dfgLUT;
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
}`,vy=`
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,UM=`uniform vec3 diffuse;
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
}`,FM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,kM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
}`,VM=`#define PHONG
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
}`,GM=`#define PHONG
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,YM=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,KM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,$M=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:yv,alphahash_pars_fragment:Mv,alphamap_fragment:Sv,alphamap_pars_fragment:bv,alphatest_fragment:wv,alphatest_pars_fragment:Tv,aomap_fragment:Ev,aomap_pars_fragment:Av,batching_pars_vertex:Rv,batching_vertex:Cv,begin_vertex:Iv,beginnormal_vertex:Pv,bsdfs:Lv,iridescence_fragment:Dv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Ov,clipping_planes_vertex:Bv,color_fragment:kv,color_pars_fragment:zv,color_pars_vertex:Hv,color_vertex:Vv,common:Gv,cube_uv_reflection_fragment:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:qv,displacementmap_vertex:Yv,emissivemap_fragment:Zv,emissivemap_pars_fragment:Kv,colorspace_fragment:Jv,colorspace_pars_fragment:$v,envmap_fragment:jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:fy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:dy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:xy,lights_physical_pars_fragment:_y,lights_fragment_begin:vy,lights_fragment_maps:yy,lights_fragment_end:My,lightprobes_pars_fragment:Sy,logdepthbuf_fragment:by,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ey,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Iy,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Ny,morphnormal_vertex:Uy,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:ky,normal_pars_fragment:zy,normal_pars_vertex:Hy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Yy,opaque_fragment:Zy,packing:Ky,premultiplied_alpha_fragment:Jy,project_vertex:$y,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:sM,shadowmask_pars_fragment:rM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:hM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:xM,uv_vertex:_M,worldpos_vertex:vM,background_vert:yM,background_frag:MM,backgroundCube_vert:SM,backgroundCube_frag:bM,cube_vert:wM,cube_frag:TM,depth_vert:EM,depth_frag:AM,distance_vert:RM,distance_frag:CM,equirect_vert:IM,equirect_frag:PM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:NM,meshbasic_frag:UM,meshlambert_vert:FM,meshlambert_frag:OM,meshmatcap_vert:BM,meshmatcap_frag:kM,meshnormal_vert:zM,meshnormal_frag:HM,meshphong_vert:VM,meshphong_frag:GM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:ZM,points_frag:KM,shadow_vert:JM,shadow_frag:$M,sprite_vert:jM,sprite_frag:QM},Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ki={basic:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Sn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Sn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Sn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Sn([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ki.physical={uniforms:Sn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var ju={r:0,b:0,g:0},eS=new Je,nx=new Qe;nx.set(-1,0,0,0,1,0,0,0,1);function tS(i,e,t,n,s,r){let o=new Ie(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let x=_.backgroundBlurriness>0;S=e.get(S,x)}return S}function p(_){let S=!1,x=d(_);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,S){let x=d(S);x&&(x.isCubeTexture||x.mapping===sl)?(l===void 0&&(l=new Ye(new ui(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Er(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nx),l.material.toneMapped=lt.getTransfer(x.colorSpace)!==yt,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new Mn(2,2),new wt({name:"BackgroundMaterial",uniforms:Er(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=lt.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,S){_.getRGB(ju,gd(i)),t.buffers.color.setClear(ju.r,ju.g,ju.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:y,dispose:g}}function nS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,L,U,D,O){let Y=!1,X=u(I,D,U,L);r!==X&&(r=X,l(r.object)),Y=d(I,D,U,O),Y&&p(I,D,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(I,L,U,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,U,D){let O=D.wireframe===!0,Y=n[L.id];Y===void 0&&(Y={},n[L.id]=Y);let X=I.isInstancedMesh===!0?I.id:0,ie=Y[X];ie===void 0&&(ie={},Y[X]=ie);let q=ie[U.id];q===void 0&&(q={},ie[U.id]=q);let j=q[O];return j===void 0&&(j=f(c()),q[O]=j),j}function f(I){let L=[],U=[],D=[];for(let O=0;O<t;O++)L[O]=0,U[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,L,U,D){let O=r.attributes,Y=L.attributes,X=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let V=O[q],ae=Y[q];if(ae===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),V===void 0||V.attribute!==ae||ae&&V.data!==ae.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(I,L,U,D){let O={},Y=L.attributes,X=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let V=Y[q];V===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));let ae={};ae.attribute=V,V&&V.data&&(ae.data=V.data),O[q]=ae,X++}r.attributes=O,r.attributesNum=X,r.index=D}function y(){let I=r.newAttributes;for(let L=0,U=I.length;L<U;L++)I[L]=0}function m(I){g(I,0)}function g(I,L){let U=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;U[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),O[I]!==L&&(i.vertexAttribDivisor(I,L),O[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let U=0,D=L.length;U<D;U++)L[U]!==I[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function S(I,L,U,D,O,Y,X){X===!0?i.vertexAttribIPointer(I,L,U,O,Y):i.vertexAttribPointer(I,L,U,D,O,Y)}function x(I,L,U,D){y();let O=D.attributes,Y=U.getAttributes(),X=L.defaultAttributeValues;for(let ie in Y){let q=Y[ie];if(q.location>=0){let j=O[ie];if(j===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let V=j.normalized,ae=j.itemSize,he=e.get(j);if(he===void 0)continue;let De=he.buffer,Me=he.type,pe=he.bytesPerElement,F=Me===i.INT||Me===i.UNSIGNED_INT||j.gpuType===du;if(j.isInterleavedBufferAttribute){let H=j.data,ne=H.stride,re=j.offset;if(H.isInstancedInterleavedBuffer){for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q,H.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Q=0;Q<q.locationSize;Q++)S(q.location+Q,ae/q.locationSize,Me,V,ne*pe,(re+ae/q.locationSize*Q)*pe,F)}else{if(j.isInstancedBufferAttribute){for(let H=0;H<q.locationSize;H++)g(q.location+H,j.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let H=0;H<q.locationSize;H++)m(q.location+H);i.bindBuffer(i.ARRAY_BUFFER,De);for(let H=0;H<q.locationSize;H++)S(q.location+H,ae/q.locationSize,Me,V,ae*pe,ae/q.locationSize*H*pe,F)}}else if(X!==void 0){let V=X[ie];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(q.location,V);break;case 3:i.vertexAttrib3fv(q.location,V);break;case 4:i.vertexAttrib4fv(q.location,V);break;default:i.vertexAttrib1fv(q.location,V)}}}}_()}function b(){w();for(let I in n){let L=n[I];for(let U in L){let D=L[U];for(let O in D){let Y=D[O];for(let X in Y)h(Y[X].object),delete Y[X];delete D[O]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let U in L){let D=L[U];for(let O in D){let Y=D[O];for(let X in Y)h(Y[X].object),delete Y[X];delete D[O]}}delete n[I.id]}function E(I){for(let L in n){let U=n[L];for(let D in U){let O=U[D];if(O[I.id]===void 0)continue;let Y=O[I.id];for(let X in Y)h(Y[X].object),delete Y[X];delete O[I.id]}}}function v(I){for(let L in n){let U=n[L],D=I.isInstancedMesh===!0?I.id:0,O=U[D];if(O!==void 0){for(let Y in O){let X=O[Y];for(let ie in X)h(X[ie].object),delete X[ie];delete O[Y]}delete U[D],Object.keys(U).length===0&&delete n[L]}}}function w(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function iS(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let v=E===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&E!==jn&&!v&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:M}}function rS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,S=_*4,x=g.clippingState||null;c.value=x,x=h(p,f,S,d);for(let b=0;b!==S;++b)x[b]=t[b];g.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,x=d;S!==y;++S,x+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Oo=4,oS=6,aS=20,lS=256,dl=new kn,Ng=new Ie,Td=null,Ed=0,Ad=0,Rd=!1,cS=new P,Ar=new P,eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cS}=r;Td=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Td,Ed,Ad),this._renderer.xr.enabled=Rd,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Td=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Ii,format:Qn,colorSpace:In,depthBuffer:!1},s=Ug(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ug(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=uS(r)),this._blurMaterial=fS(r,e,t),this._ggxMaterial=hS(r,e,t)}return s}_compileMaterial(e){let t=new Ye(new it,e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,n,s,r){let c=new en(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ng),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ye(new ui,new It({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,g=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,g=!0):(m.color.copy(Ng),g=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let b=this._cubeSize;Fo(s,x*b,S>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(y,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Fo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,dl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:p}=this,y=this._sizeLods[n],m=3*y*(n>p-Oo?n-p+Oo:0),g=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,Fo(r,m,g,3*y,2*y),s.setRenderTarget(r),s.render(a,dl),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,Fo(e,m,g,3*y,2*y),s.setRenderTarget(e),s.render(a,dl)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Oo?s-this._lodMax+Oo:0),f=4*(this._cubeSize-h);Fo(t,u,f,3*h,2*h),o.setRenderTarget(t),o.render(c,dl)}};function uS(i){let e=[],t=[],n=i,s=i-Oo+1+oS;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,p=new Float32Array(d*f*u),y=new Float32Array(d*f*u);for(let g=0;g<u;g++){let _=g%3*2/3-1,S=g>2?0:-1,x=[_,S,0,_+2/3,S,0,_+2/3,S+1,0,_,S,0,_+2/3,S+1,0,_,S+1,0];p.set(x,d*f*g);for(let b=0;b<f;b++){let M=h[b*2]*2-1,E=h[b*2+1]*2-1;g===0?Ar.set(1,E,M):g===1?Ar.set(-M,1,-E):g===2?Ar.set(-M,E,1):g===3?Ar.set(-1,E,-M):g===4?Ar.set(-M,-1,E):Ar.set(M,E,-1),Ar.toArray(y,(g*f+b)*d)}}let m=new it;m.setAttribute("position",new ft(p,d)),m.setAttribute("outputDirection",new ft(y,d)),t.push(new Ye(m,null)),n>Oo&&n--}return{lodMeshes:t,sizeLods:e}}function Ug(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hS(i,e,t){return new wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function fS(i,e,t){return new wt({name:"SphericalGaussianBlur",defines:{SAMPLES:aS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Fg(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Og(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ih(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var th=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Dt),new ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function dS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uu||d===hu)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new th(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,p=d===uu||d===hu,y=d===Vs||d===wr;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===uu?f.mapping=Vs:d===hu&&(f.mapping=wr),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function pS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ar("WebGLRenderer: "+n+" extension not supported."),s}}}function mS(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,p=u.attributes.position,y=0;if(p===void 0)return;if(d!==null){let _=d.array;y=d.version;for(let S=0,x=_.length;S<x;S+=3){let b=_[S+0],M=_[S+1],E=_[S+2];f.push(b,M,M,E,E,b)}}else{let _=p.array;y=p.version;for(let S=0,x=_.length/3-1;S<x;S+=3){let b=S+0,M=S+1,E=S+2;f.push(b,M,M,E,E,b)}}let m=new(p.count>=65535?Ra:Aa)(f,1);m.version=y;let g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gS(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _S(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),E=new Ta(M,x,b,u);E.type=jn,E.needsUpdate=!0;let v=S*4;for(let R=0;R<u;R++){let I=m[R],L=g[R],U=_[R],D=x*b*4*R;for(let O=0;O<I.count;O++){let Y=O*v;d===!0&&(s.fromBufferAttribute(I,O),M[D+Y+0]=s.x,M[D+Y+1]=s.y,M[D+Y+2]=s.z,M[D+Y+3]=0),p===!0&&(s.fromBufferAttribute(L,O),M[D+Y+4]=s.x,M[D+Y+5]=s.y,M[D+Y+6]=s.z,M[D+Y+7]=0),y===!0&&(s.fromBufferAttribute(U,O),M[D+Y+8]=s.x,M[D+Y+9]=s.y,M[D+Y+10]=s.z,M[D+Y+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new le(x,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vS(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var yS={[Jf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[jf]:"CINEON_TONE_MAPPING",[Qf]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function MS(i,e,t,n,s,r){let o=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new it;l.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let h=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(l,h),f=new kn(-1,1,1,-1,0,1),d=null,p=null,y=!1,m,g=null,_=[],S=!1;this.setSize=function(x,b){o.setSize(x,b),a!==null&&a.setSize(x,b),c!==null&&c.setSize(x,b);for(let M=0;M<_.length;M++){let E=_[M];E.setSize&&E.setSize(x,b)}},this.setEffects=function(x){_=x,S=_.length>0&&_[0].isRenderPass===!0;let b=o.width,M=o.height;_.length>0&&a===null&&(a=new yn(b,M,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new yn(b,M,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<_.length;E++){let v=_[E];v.setSize&&v.setSize(b,M)}},this.begin=function(x,b){if(y||x.toneMapping===Ci&&_.length===0)return!1;if(g=b,b!==null){let M=b.width,E=b.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return S===!1&&x.setRenderTarget(o),m=x.toneMapping,x.toneMapping=Ci,!0},this.hasRenderPass=function(){return S},this.end=function(x,b){x.toneMapping=m,y=!0;let M=o,E=a;for(let v=0;v<_.length;v++){let w=_[v];w.enabled!==!1&&(w.render(x,E,M,b),w.needsSwap!==!1&&(M=E,E=E===a?c:a))}if(d!==x.outputColorSpace||p!==x.toneMapping){d=x.outputColorSpace,p=x.toneMapping,h.defines={},lt.getTransfer(d)===yt&&(h.defines.SRGB_TRANSFER="");let v=yS[p];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(g),x.render(u,f),g=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var ix=new Nt,Pd=new Hi(1,1),sx=new Ta,rx=new Hc,ox=new Da,Bg=[],kg=[],zg=new Float32Array(16),Hg=new Float32Array(9),Vg=new Float32Array(4);function ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bg[s];if(r===void 0&&(r=new Float32Array(s),Bg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sh(i,e){let t=kg[e];t===void 0&&(t=new Int32Array(e),kg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function SS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function TS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function ES(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Vg.set(n),i.uniformMatrix2fv(this.addr,!1,Vg),ln(t,n)}}function AS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Hg.set(n),i.uniformMatrix3fv(this.addr,!1,Hg),ln(t,n)}}function RS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;zg.set(n),i.uniformMatrix4fv(this.addr,!1,zg),ln(t,n)}}function CS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function IS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function PS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function LS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function DS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function US(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function OS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=t.isReversedDepthBuffer()?$u:Ju,r=Pd):r=ix,t.setTexture2D(e||r,s)}function BS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rx,s)}function kS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ox,s)}function zS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sx,s)}function HS(i){switch(i){case 5126:return SS;case 35664:return bS;case 35665:return wS;case 35666:return TS;case 35674:return ES;case 35675:return AS;case 35676:return RS;case 5124:case 35670:return CS;case 35667:case 35671:return IS;case 35668:case 35672:return PS;case 35669:case 35673:return LS;case 5125:return DS;case 36294:return NS;case 36295:return US;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return OS;case 35679:case 36299:case 36307:return BS;case 35680:case 36300:case 36308:case 36293:return kS;case 36289:case 36303:case 36311:case 36292:return zS}}function VS(i,e){i.uniform1fv(this.addr,e)}function GS(i,e){let t=ko(e,this.size,2);i.uniform2fv(this.addr,t)}function WS(i,e){let t=ko(e,this.size,3);i.uniform3fv(this.addr,t)}function XS(i,e){let t=ko(e,this.size,4);i.uniform4fv(this.addr,t)}function qS(i,e){let t=ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function YS(i,e){let t=ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ZS(i,e){let t=ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function KS(i,e){i.uniform1iv(this.addr,e)}function JS(i,e){i.uniform2iv(this.addr,e)}function $S(i,e){i.uniform3iv(this.addr,e)}function jS(i,e){i.uniform4iv(this.addr,e)}function QS(i,e){i.uniform1uiv(this.addr,e)}function eb(i,e){i.uniform2uiv(this.addr,e)}function tb(i,e){i.uniform3uiv(this.addr,e)}function nb(i,e){i.uniform4uiv(this.addr,e)}function ib(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pd:o=ix;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sb(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rx,r[o])}function rb(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ox,r[o])}function ob(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sx,r[o])}function ab(i){switch(i){case 5126:return VS;case 35664:return GS;case 35665:return WS;case 35666:return XS;case 35674:return qS;case 35675:return YS;case 35676:return ZS;case 5124:case 35670:return KS;case 35667:case 35671:return JS;case 35668:case 35672:return $S;case 35669:case 35673:return jS;case 5125:return QS;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ob}}var Ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=HS(t.type)}},Dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ab(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function Gg(i,e){i.seq.push(e),i.map[e.id]=e}function lb(i,e,t){let n=i.name,s=n.length;for(Cd.lastIndex=0;;){let r=Cd.exec(n),o=Cd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gg(t,l===void 0?new Ld(a,i,e):new Dd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nd(a),Gg(t,u)),t=u}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);lb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cb=37297,ub=0;function hb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xg=new Qe;function fb(i){lt._getMatrix(Xg,lt.workingColorSpace,i);let e=`mat3( ${Xg.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hb(i.getShaderSource(e),a)}else return r}function db(i,e){let t=fb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var pb={[Jf]:"Linear",[$f]:"Reinhard",[jf]:"Cineon",[Qf]:"ACESFilmic",[td]:"AgX",[nd]:"Neutral",[ed]:"Custom"};function mb(i,e){let t=pb[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qu=new P;function gb(){lt.getLuminanceCoefficients(Qu);let i=Qu.x.toFixed(4),e=Qu.y.toFixed(4),t=Qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function _b(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ml(i){return i!==""}function Yg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(i){return i.replace(yb,Sb)}var Mb=new Map;function Sb(i,e){let t=at[e];if(t===void 0){let n=Mb.get(e);if(n!==void 0)t=at[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ud(t)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(i){return i.replace(bb,wb)}function wb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tb={[Sr]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function Eb(i){return Tb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ab={[Vs]:"ENVMAP_TYPE_CUBE",[wr]:"ENVMAP_TYPE_CUBE",[sl]:"ENVMAP_TYPE_CUBE_UV"};function Rb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ab[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Cb={[wr]:"ENVMAP_MODE_REFRACTION"};function Ib(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[cu]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[cg]:"ENVMAP_BLENDING_ADD"};function Lb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[i.combine]||"ENVMAP_BLENDING_NONE"}function Db(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Eb(t),l=Rb(t),h=Ib(t),u=Lb(t),f=Db(t),d=xb(t),p=_b(r),y=s.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ml).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ml).join(`
`),g.length>0&&(g+=`
`)):(m=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),g=[Jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?at.tonemapping_pars_fragment:"",t.toneMapping!==Ci?mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,db("linearToOutputTexel",t.outputColorSpace),gb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ml).join(`
`)),o=Ud(o),o=Yg(o,t),o=Zg(o,t),a=Ud(a),a=Yg(a,t),a=Zg(a,t),o=Kg(o),a=Kg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=_+m+o,x=_+g+a,b=Wg(s,s.VERTEX_SHADER,S),M=Wg(s,s.FRAGMENT_SHADER,x);s.attachShader(y,b),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(y)||"",U=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(M)||"",O=L.trim(),Y=U.trim(),X=D.trim(),ie=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,M);else{let j=qg(s,b,"vertex"),V=qg(s,M,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+j+`
`+V)}else O!==""?Ve("WebGLProgram: Program Info Log:",O):(Y===""||X==="")&&(q=!1);q&&(I.diagnostics={runnable:ie,programLog:O,vertexShader:{log:Y,prefix:m},fragmentShader:{log:X,prefix:g}})}s.deleteShader(b),s.deleteShader(M),v=new Bo(s,y),w=vb(s,y)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,cb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ub++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=M,this}var Ub=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Od(e),t.set(e,n)),n}},Od=class{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}};function Fb(i){return i===Ws||i===cl||i===ul}function Ob(i,e,t,n,s,r){let o=new Ea,a=new Fd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,w,R,I,L,U){let D=I.fog,O=L.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||Y,X),q=ie&&ie.mapping===sl?ie.image.height:null,j=d[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=V!==void 0?V.length:0,he=0;O.morphAttributes.position!==void 0&&(he=1),O.morphAttributes.normal!==void 0&&(he=2),O.morphAttributes.color!==void 0&&(he=3);let De,Me,pe,F;if(j){let Pt=Ki[j];De=Pt.vertexShader,Me=Pt.fragmentShader}else{De=v.vertexShader,Me=v.fragmentShader;let Pt=a.getVertexShaderStage(v),_t=a.getFragmentShaderStage(v);a.update(v,Pt,_t),pe=Pt.id,F=_t.id}let H=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),re=L.isInstancedMesh===!0,Q=L.isBatchedMesh===!0,me=!!v.map,xe=!!v.matcap,G=!!ie,ce=!!v.aoMap,fe=!!v.lightMap,ue=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,ke=!!v.displacementMap,Ue=!!v.emissiveMap,Xe=!!v.metalnessMap,je=!!v.roughnessMap,N=v.anisotropy>0,mt=v.clearcoat>0,st=v.dispersion>0,C=v.retroreflectivity>0,T=v.iridescence>0,W=v.sheen>0,J=v.transmission>0,ee=N&&!!v.anisotropyMap,_e=mt&&!!v.clearcoatMap,ve=mt&&!!v.clearcoatNormalMap,te=mt&&!!v.clearcoatRoughnessMap,oe=T&&!!v.iridescenceMap,Se=T&&!!v.iridescenceThicknessMap,Ge=W&&!!v.sheenColorMap,Ee=W&&!!v.sheenRoughnessMap,be=!!v.specularMap,We=!!v.specularColorMap,Ke=!!v.specularIntensityMap,nt=J&&!!v.transmissionMap,z=J&&!!v.thicknessMap,we=!!v.gradientMap,se=!!v.alphaMap,Te=v.alphaTest>0,Pe=!!v.alphaHash,de=!!v.extensions,qe=Ci;v.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qe=i.toneMapping);let ze={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:Me,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:F,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Q,batchingColor:Q&&L._colorsTexture!==null,instancing:re,instancingColor:re&&L.instanceColor!==null,instancingMorph:re&&L.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:me,matcap:xe,envMap:G,envMapMode:G&&ie.mapping,envMapCubeUVHeight:q,aoMap:ce,lightMap:fe,bumpMap:ue,normalMap:ge,displacementMap:ke,emissiveMap:Ue,normalMapObjectSpace:ge&&v.normalMapType===dg,normalMapTangentSpace:ge&&v.normalMapType===fl,packedNormalMap:ge&&v.normalMapType===fl&&Fb(v.normalMap.format),metalnessMap:Xe,roughnessMap:je,anisotropy:N,anisotropyMap:ee,clearcoat:mt,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:te,dispersion:st,retroreflection:C,iridescence:T,iridescenceMap:oe,iridescenceThicknessMap:Se,sheen:W,sheenColorMap:Ge,sheenRoughnessMap:Ee,specularMap:be,specularColorMap:We,specularIntensityMap:Ke,transmission:J,transmissionMap:nt,thicknessMap:z,gradientMap:we,opaque:v.transparent===!1&&v.blending===zs&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:Te,alphaHash:Pe,combine:v.combine,mapUv:me&&p(v.map.channel),aoMapUv:ce&&p(v.aoMap.channel),lightMapUv:fe&&p(v.lightMap.channel),bumpMapUv:ue&&p(v.bumpMap.channel),normalMapUv:ge&&p(v.normalMap.channel),displacementMapUv:ke&&p(v.displacementMap.channel),emissiveMapUv:Ue&&p(v.emissiveMap.channel),metalnessMapUv:Xe&&p(v.metalnessMap.channel),roughnessMapUv:je&&p(v.roughnessMap.channel),anisotropyMapUv:ee&&p(v.anisotropyMap.channel),clearcoatMapUv:_e&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(v.sheenRoughnessMap.channel),specularMapUv:be&&p(v.specularMap.channel),specularColorMapUv:We&&p(v.specularColorMap.channel),specularIntensityMapUv:Ke&&p(v.specularIntensityMap.channel),transmissionMapUv:nt&&p(v.transmissionMap.channel),thicknessMapUv:z&&p(v.thicknessMap.channel),alphaMapUv:se&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||N),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(me||se),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:me&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(w,v),_(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let w=d[v.type],R;if(w){let I=Ki[w];R=Pg.clone(I.uniforms)}else R=v.uniforms;return R}function x(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Nb(i,w,v,s),l.push(R),h.set(w,R)),R}function b(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function E(){a.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:S,acquireProgram:x,releaseProgram:b,releaseShaderCache:M,programs:l,dispose:E}}function Bb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function c(f,d,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let S=a(f,d,p,y,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(f,d,p,y,m,g){let _=a(f,d,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||kb),n.length>1&&n.sort(d||$g),s.length>1&&s.sort(d||$g)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function zb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jg,i.set(n,[o])):s>=r.length?(o=new jg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Vb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gb=0;function Wb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xb(i){let e=new Hb,t=Vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,_=0,S=0,x=0,b=0,M=0,E=0,v=0,w=0,R=0;l.sort(Wb);for(let L=0,U=l.length;L<U;L++){let D=l[L],O=D.color,Y=D.intensity,X=D.distance,ie=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ws?ie=D.shadow.map.texture:ie=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*Y,u+=O.g*Y,f+=O.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],Y);R++}else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,V=t.get(D);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=ie;let ae=j.getViewportCount();for(let he=0;he<ae;he++)n.sunShadowMatrix[y+he]=j.getMatrix(he),n.sunShadowCascade[y+he]=j._cascadeData[he];y+=ae,p++}n.sun[d]=q,d++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,V=t.get(D);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=q,m++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(Y),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;let j=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,j.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=ie,E++}_++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(O).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=q,S++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let j=D.shadow,V=t.get(D);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=q,g++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[x]=q,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==x||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==E||I.numSpotMaps!==v||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=x,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=E,I.numSpotMaps=v,I.numLightProbes=R,n.version=Gb++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let x=l[_];if(x.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(x.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Qg(i){let e=new Xb(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){t.push(f)}function a(f){n.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function qb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qg(i),e.set(s,[a])):r>=o.length?(a=new Qg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,Kb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Jb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ex=new Je,pl=new P,Id=new P;function $b(i,e,t){let n=new Fs,s=new le,r=new le,o=new xt,a=new Ao,c=new $c,l={},h=t.maxTextureSize,u={[qi]:dn,[dn]:qi,[Vt]:Vt},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Yb,fragmentShader:Zb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new it;p.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(M,E,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===X0&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let w=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=g!==this.type;U&&E.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=M.length;D<O;D++){let Y=M[D],X=Y.shadow;if(X===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Io){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new yn(s.x,s.y,{format:Ws,type:Ii,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Hi(s.x,s.y,jn),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt}else Y.isPointLight?(X.map=new th(s.x),X.map.depthTexture=new Wc(s.x,$n)):(X.map=new yn(s.x,s.y),X.map.depthTexture=new Hi(s.x,s.y,$n)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Bi,this.type===Sr?(X.map.depthTexture.compareFunction=q?$u:Ju,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let j=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,v);for(let V=0;V<j;V++){let ae=X.getCamera(V);if(Y.isPointLight){let he=X.camera,De=X.matrix,Me=Y.distance||he.far;Me!==he.far&&(he.far=Me,he.updateProjectionMatrix()),pl.setFromMatrixPosition(Y.matrixWorld),he.position.copy(pl),Id.copy(he.position),Id.add(Kb[V]),he.up.copy(Jb[V]),he.lookAt(Id),he.updateMatrixWorld(),De.makeTranslation(-pl.x,-pl.y,-pl.z),ex.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ex,he.coordinateSystem,he.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,V),i.clear();else{V===0&&(i.setRenderTarget(X.map),i.clear());let he=X.getViewport(V);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),L.viewport(o)}n=X.getFrustum(V),x(E,v,ae,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Io&&_(X,v),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,R,I)};function _(M,E){let v=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:Ws,type:Ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,v,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,v,d,y,null)}function S(M,E,v,w){let R=null,I=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=R.uuid,U=E.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let O=D[U];O===void 0&&(O=R.clone(),D[U]=O,E.addEventListener("dispose",b)),R=O}if(R.visible=E.visible,R.wireframe=E.wireframe,w===Io?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=v}return R}function x(M,E,v,w,R){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Io)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let U=e.update(M),D=M.material;if(Array.isArray(D)){let O=U.groups;for(let Y=0,X=O.length;Y<X;Y++){let ie=O[Y],q=D[ie.materialIndex];if(q&&q.visible){let j=S(M,q,w,R);M.onBeforeShadow(i,M,E,v,U,j,ie),i.renderBufferDirect(v,null,U,j,M,ie),M.onAfterShadow(i,M,E,v,U,j,ie)}}}else if(D.visible){let O=S(M,D,w,R);M.onBeforeShadow(i,M,E,v,U,O,null),i.renderBufferDirect(v,null,U,O,M,null),M.onAfterShadow(i,M,E,v,U,O,null)}}let L=M.children;for(let U=0,D=L.length;U<D;U++)x(L[U],E,v,w,R)}function b(M){M.target.removeEventListener("dispose",b);for(let v in l){let w=l[v],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function jb(i,e){function t(){let z=!1,we=new xt,se=null,Te=new xt(0,0,0,0);return{setMask:function(Pe){se!==Pe&&!z&&(i.colorMask(Pe,Pe,Pe,Pe),se=Pe)},setLocked:function(Pe){z=Pe},setClear:function(Pe,de,qe,ze,Pt){Pt===!0&&(Pe*=ze,de*=ze,qe*=ze),we.set(Pe,de,qe,ze),Te.equals(we)===!1&&(i.clearColor(Pe,de,qe,ze),Te.copy(we))},reset:function(){z=!1,se=null,Te.set(-1,0,0,0)}}}function n(){let z=!1,we=!1,se=null,Te=null,Pe=null;return{setReversed:function(de){if(we!==de){let qe=e.get("EXT_clip_control");de?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),we=de;let ze=Pe;Pe=null,this.setClear(ze)}},getReversed:function(){return we},setTest:function(de){de?H(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(de){se!==de&&!z&&(i.depthMask(de),se=de)},setFunc:function(de){if(we&&(de=wg[de]),Te!==de){switch(de){case Dc:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=de}},setLocked:function(de){z=de},setClear:function(de){Pe!==de&&(Pe=de,we&&(de=1-de),i.clearDepth(de))},reset:function(){z=!1,se=null,Te=null,Pe=null,we=!1}}}function s(){let z=!1,we=null,se=null,Te=null,Pe=null,de=null,qe=null,ze=null,Pt=null;return{setTest:function(_t){z||(_t?H(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(_t){we!==_t&&!z&&(i.stencilMask(_t),we=_t)},setFunc:function(_t,xi,Di){(se!==_t||Te!==xi||Pe!==Di)&&(i.stencilFunc(_t,xi,Di),se=_t,Te=xi,Pe=Di)},setOp:function(_t,xi,Di){(de!==_t||qe!==xi||ze!==Di)&&(i.stencilOp(_t,xi,Di),de=_t,qe=xi,ze=Di)},setLocked:function(_t){z=_t},setClear:function(_t){Pt!==_t&&(i.clearStencil(_t),Pt=_t)},reset:function(){z=!1,we=null,se=null,Te=null,Pe=null,de=null,qe=null,ze=null,Pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,x=null,b=null,M=null,E=null,v=new Ie(0,0,0),w=0,R=!1,I=null,L=null,U=null,D=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ie>=2);let j=null,V={},ae=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),De=new xt().fromArray(ae),Me=new xt().fromArray(he);function pe(z,we,se,Te){let Pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(z,de),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(we+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return de}let F={};F[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(uo),ue(!1),ge(Yf),H(i.CULL_FACE),ce(Yi);function H(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ne(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function re(z,we){return f[z]!==we?(i.bindFramebuffer(z,we),f[z]=we,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=we),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Q(z,we){let se=p,Te=!1;if(z){se=d.get(we),se===void 0&&(se=[],d.set(we,se));let Pe=z.textures;if(se.length!==Pe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let de=0,qe=Pe.length;de<qe;de++)se[de]=i.COLOR_ATTACHMENT0+de;se.length=Pe.length,Te=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Te=!0);Te&&i.drawBuffers(se)}function me(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let xe={[br]:i.FUNC_ADD,[q0]:i.FUNC_SUBTRACT,[Y0]:i.FUNC_REVERSE_SUBTRACT};xe[Z0]=i.MIN,xe[K0]=i.MAX;let G={[J0]:i.ZERO,[il]:i.ONE,[$0]:i.SRC_COLOR,[Kf]:i.SRC_ALPHA,[ig]:i.SRC_ALPHA_SATURATE,[tg]:i.DST_COLOR,[Q0]:i.DST_ALPHA,[j0]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[ng]:i.ONE_MINUS_DST_COLOR,[eg]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[rg]:i.ONE_MINUS_CONSTANT_COLOR,[og]:i.CONSTANT_ALPHA,[ag]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,we,se,Te,Pe,de,qe,ze,Pt,_t){if(z===Yi){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(H(i.BLEND),m=!0),z!==lu){if(z!==g||_t!==R){if((_!==br||b!==br)&&(i.blendEquation(i.FUNC_ADD),_=br,b=br),_t)switch(z){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",z);break}else switch(z){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zf:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",z);break}S=null,x=null,M=null,E=null,v.set(0,0,0),w=0,g=z,R=_t}return}Pe=Pe||we,de=de||se,qe=qe||Te,(we!==_||Pe!==b)&&(i.blendEquationSeparate(xe[we],xe[Pe]),_=we,b=Pe),(se!==S||Te!==x||de!==M||qe!==E)&&(i.blendFuncSeparate(G[se],G[Te],G[de],G[qe]),S=se,x=Te,M=de,E=qe),(ze.equals(v)===!1||Pt!==w)&&(i.blendColor(ze.r,ze.g,ze.b,Pt),v.copy(ze),w=Pt),g=z,R=!1}function fe(z,we){z.side===Vt?ne(i.CULL_FACE):H(i.CULL_FACE);let se=z.side===dn;we&&(se=!se),ue(se),z.blending===zs&&z.transparent===!1?ce(Yi):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Te=z.stencilWrite;a.setTest(Te),Te&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function ge(z){z!==G0?(H(i.CULL_FACE),z!==L&&(z===Yf?i.cullFace(i.BACK):z===W0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),L=z}function ke(z){z!==U&&(X&&i.lineWidth(z),U=z)}function Ue(z,we,se){z?(H(i.POLYGON_OFFSET_FILL),(D!==we||O!==se)&&(D=we,O=se,o.getReversed()&&(we=-we),i.polygonOffset(we,se))):ne(i.POLYGON_OFFSET_FILL)}function Xe(z){z?H(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function je(z){z===void 0&&(z=i.TEXTURE0+Y-1),j!==z&&(i.activeTexture(z),j=z)}function N(z,we,se){se===void 0&&(j===null?se=i.TEXTURE0+Y-1:se=j);let Te=V[se];Te===void 0&&(Te={type:void 0,texture:void 0},V[se]=Te),(Te.type!==z||Te.texture!==we)&&(j!==se&&(i.activeTexture(se),j=se),i.bindTexture(z,we||F[z]),Te.type=z,Te.texture=we)}function mt(){let z=V[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function T(){try{i.texSubImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function W(){try{i.texSubImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function _e(){try{i.texStorage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function ve(){try{i.texStorage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function te(){try{i.texImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function oe(){try{i.texImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function Se(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function Ge(z,we){u[z]!==we&&(i.pixelStorei(z,we),u[z]=we)}function Ee(z){De.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),De.copy(z))}function be(z){Me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Me.copy(z))}function We(z,we){let se=l.get(we);se===void 0&&(se=new WeakMap,l.set(we,se));let Te=se.get(z);Te===void 0&&(Te=i.getUniformBlockIndex(we,z.name),se.set(z,Te))}function Ke(z,we){let Te=l.get(we).get(z);c.get(we)!==Te&&(i.uniformBlockBinding(we,Te,z.__bindingPointIndex),c.set(we,Te))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,V={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,x=null,b=null,M=null,E=null,v=new Ie(0,0,0),w=0,R=!1,I=null,L=null,U=null,D=null,O=null,De.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ne,bindFramebuffer:re,drawBuffers:Q,useProgram:me,setBlending:ce,setMaterial:fe,setFlipSided:ue,setCullFace:ge,setLineWidth:ke,setPolygonOffset:Ue,setScissorTest:Xe,activeTexture:je,bindTexture:N,unbindTexture:mt,compressedTexImage2D:st,compressedTexImage3D:C,texImage2D:te,texImage3D:oe,pixelStorei:Ge,getParameter:Se,updateUBOMapping:We,uniformBlockBinding:Ke,texStorage2D:_e,texStorage3D:ve,texSubImage2D:T,texSubImage3D:W,compressedTexSubImage2D:J,compressedTexSubImage3D:ee,scissor:Ee,viewport:be,reset:nt}}function Qb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u=new Set,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function y(C,T){return p?new OffscreenCanvas(C,T):po("canvas")}function m(C,T,W){let J=1,ee=st(C);if((ee.width>W||ee.height>W)&&(J=W/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let _e=Math.floor(J*ee.width),ve=Math.floor(J*ee.height);f===void 0&&(f=y(_e,ve));let te=T?y(_e,ve):f;return te.width=_e,te.height=ve,te.getContext("2d").drawImage(C,0,0,_e,ve),Ve("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+_e+"x"+ve+")."),te}else return"data"in C&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function g(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,T,W,J,ee,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;J&&(ve=e.get("EXT_texture_norm16"),ve||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===i.RED&&(W===i.FLOAT&&(te=i.R32F),W===i.HALF_FLOAT&&(te=i.R16F),W===i.UNSIGNED_BYTE&&(te=i.R8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),W===i.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.R8UI),W===i.UNSIGNED_SHORT&&(te=i.R16UI),W===i.UNSIGNED_INT&&(te=i.R32UI),W===i.BYTE&&(te=i.R8I),W===i.SHORT&&(te=i.R16I),W===i.INT&&(te=i.R32I)),T===i.RG&&(W===i.FLOAT&&(te=i.RG32F),W===i.HALF_FLOAT&&(te=i.RG16F),W===i.UNSIGNED_BYTE&&(te=i.RG8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),W===i.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RG8UI),W===i.UNSIGNED_SHORT&&(te=i.RG16UI),W===i.UNSIGNED_INT&&(te=i.RG32UI),W===i.BYTE&&(te=i.RG8I),W===i.SHORT&&(te=i.RG16I),W===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGB8UI),W===i.UNSIGNED_SHORT&&(te=i.RGB16UI),W===i.UNSIGNED_INT&&(te=i.RGB32UI),W===i.BYTE&&(te=i.RGB8I),W===i.SHORT&&(te=i.RGB16I),W===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),W===i.UNSIGNED_INT&&(te=i.RGBA32UI),W===i.BYTE&&(te=i.RGBA8I),W===i.SHORT&&(te=i.RGBA16I),W===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),W===i.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){let oe=_e?ba:lt.getTransfer(ee);W===i.FLOAT&&(te=i.RGBA32F),W===i.HALF_FLOAT&&(te=i.RGBA16F),W===i.UNSIGNED_BYTE&&(te=oe===yt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),W===i.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(C,T){let W;return C?T===null||T===$n||T===No?W=i.DEPTH24_STENCIL8:T===jn?W=i.DEPTH32F_STENCIL8:T===Do&&(W=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===No?W=i.DEPTH_COMPONENT24:T===jn?W=i.DEPTH_COMPONENT32F:T===Do&&(W=i.DEPTH_COMPONENT16),W}function M(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==Dt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){let T=C.target;T.removeEventListener("dispose",E),w(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function v(C){let T=C.target;T.removeEventListener("dispose",v),I(T)}function w(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,J=d.get(W);if(J){let ee=J[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(C),Object.keys(J).length===0&&d.delete(W)}n.remove(C)}function R(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let W=C.source,J=d.get(W);delete J[T.__cacheKey],o.memory.textures--}function I(C){let T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ee=0;ee<T.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=C.textures;for(let J=0,ee=W.length;J<ee;J++){let _e=n.get(W[J]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(C)}let L=0;function U(){L=0}function D(){return L}function O(C){L=C}function Y(){let C=L;return C>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ie(C,T){let W=n.get(C);if(C.isVideoTexture&&N(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let J=C.image;if(J===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function q(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ne(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function j(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ne(W,C,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function V(C,T){let W=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&W.__version!==C.version){re(W,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let ae={[Ds]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},he={[qt]:i.NEAREST,[fu]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},De={[mg]:i.NEVER,[yg]:i.ALWAYS,[gg]:i.LESS,[Ju]:i.LEQUAL,[xg]:i.EQUAL,[$u]:i.GEQUAL,[_g]:i.GREATER,[vg]:i.NOTEQUAL};function Me(C,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dt||T.magFilter===Lo||T.magFilter===Tr||T.magFilter===Jn||T.minFilter===Dt||T.minFilter===Lo||T.minFilter===Tr||T.minFilter===Jn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ae[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ae[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ae[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qt||T.minFilter!==Tr&&T.minFilter!==Jn||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pe(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",E));let J=T.source,ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));let _e=X(T);if(_e!==C.__cacheKey){ee[_e]===void 0&&(ee[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ee[_e].usedTimes++;let ve=ee[C.__cacheKey];ve!==void 0&&(ee[C.__cacheKey].usedTimes--,ve.usedTimes===0&&R(T)),C.__cacheKey=_e,C.__webglTexture=ee[_e].texture}return W}function F(C,T,W){return Math.floor(Math.floor(C/W)/T)}function H(C,T,W,J){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,J,T.data);else{_e.sort((Ge,Ee)=>Ge.start-Ee.start);let ve=0;for(let Ge=1;Ge<_e.length;Ge++){let Ee=_e[ve],be=_e[Ge],We=Ee.start+Ee.count,Ke=F(be.start,T.width,4),nt=F(Ee.start,T.width,4);be.start<=We+1&&Ke===nt&&F(be.start+be.count-1,T.width,4)===Ke?Ee.count=Math.max(Ee.count,be.start+be.count-Ee.start):(++ve,_e[ve]=be)}_e.length=ve+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ge=0,Ee=_e.length;Ge<Ee;Ge++){let be=_e[Ge],We=Math.floor(be.start/4),Ke=Math.ceil(be.count/4),nt=We%T.width,z=Math.floor(We/T.width),we=Ke,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,nt,z,we,se,W,J,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function ne(C,T,W){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let ee=pe(C,T),_e=T.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+W);let ve=n.get(_e);if(_e.version!==ve.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let se=lt.getPrimaries(lt.workingColorSpace),Te=T.colorSpace===ei?null:lt.getPrimaries(T.colorSpace),Pe=T.colorSpace===ei||se===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=m(T.image,!1,s.maxTextureSize);oe=mt(T,oe);let Se=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),Ee=x(T.internalFormat,Se,Ge,T.normalized,T.colorSpace,T.isVideoTexture);Me(J,T);let be,We=T.mipmaps,Ke=T.isVideoTexture!==!0,nt=ve.__version===void 0||ee===!0,z=_e.dataReady,we=M(T,oe);if(T.isDepthTexture)Ee=b(T.format===Gs,T.type),nt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Ee,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ee,oe.width,oe.height,0,Se,Ge,null));else if(T.isDataTexture)if(We.length>0){Ke&&nt&&t.texStorage2D(i.TEXTURE_2D,we,Ee,We[0].width,We[0].height);for(let se=0,Te=We.length;se<Te;se++)be=We[se],Ke?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Se,Ge,be.data):t.texImage2D(i.TEXTURE_2D,se,Ee,be.width,be.height,0,Se,Ge,be.data);T.generateMipmaps=!1}else Ke?(nt&&t.texStorage2D(i.TEXTURE_2D,we,Ee,oe.width,oe.height),z&&H(T,oe,Se,Ge)):t.texImage2D(i.TEXTURE_2D,0,Ee,oe.width,oe.height,0,Se,Ge,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ee,We[0].width,We[0].height,oe.depth);for(let se=0,Te=We.length;se<Te;se++)if(be=We[se],T.format!==Qn)if(Se!==null)if(Ke){if(z)if(T.layerUpdates.size>0){let Pe=vd(be.width,be.height,T.format,T.type);for(let de of T.layerUpdates){let qe=be.data.subarray(de*Pe/be.data.BYTES_PER_ELEMENT,(de+1)*Pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,de,be.width,be.height,1,Se,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,be.width,be.height,oe.depth,Se,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ee,be.width,be.height,oe.depth,0,be.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,be.width,be.height,oe.depth,Se,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ee,be.width,be.height,oe.depth,0,Se,Ge,be.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ke&&nt&&t.texStorage2D(i.TEXTURE_2D,we,Ee,We[0].width,We[0].height);for(let se=0,Te=We.length;se<Te;se++)be=We[se],T.format!==Qn?Se!==null?Ke?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Se,be.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ee,be.width,be.height,0,be.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be.width,be.height,Se,Ge,be.data):t.texImage2D(i.TEXTURE_2D,se,Ee,be.width,be.height,0,Se,Ge,be.data)}else if(T.isDataArrayTexture)if(Ke){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ee,oe.width,oe.height,oe.depth),z)if(T.layerUpdates.size>0){let se=vd(oe.width,oe.height,T.format,T.type);for(let Te of T.layerUpdates){let Pe=oe.data.subarray(Te*se/oe.data.BYTES_PER_ELEMENT,(Te+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,oe.width,oe.height,1,Se,Ge,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Se,Ge,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,oe.width,oe.height,oe.depth,0,Se,Ge,oe.data);else if(T.isData3DTexture)Ke?(nt&&t.texStorage3D(i.TEXTURE_3D,we,Ee,oe.width,oe.height,oe.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Se,Ge,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,oe.width,oe.height,oe.depth,0,Se,Ge,oe.data);else if(T.isFramebufferTexture){if(nt)if(Ke)t.texStorage2D(i.TEXTURE_2D,we,Ee,oe.width,oe.height);else{let se=oe.width,Te=oe.height;for(let Pe=0;Pe<we;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ee,se,Te,0,Se,Ge,null),se>>=1,Te>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),oe.parentNode!==se){se.appendChild(oe),u.add(T),se.onpaint=Te=>{let Pe=Te.changedElements;for(let de of u)Pe.includes(de.image)&&(de.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Pe=i.RGBA,de=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,de,qe,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(Ke&&nt){let se=st(We[0]);t.texStorage2D(i.TEXTURE_2D,we,Ee,se.width,se.height)}for(let se=0,Te=We.length;se<Te;se++)be=We[se],Ke?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se,Ge,be):t.texImage2D(i.TEXTURE_2D,se,Ee,Se,Ge,be);T.generateMipmaps=!1}else if(Ke){if(nt){let se=st(oe);t.texStorage2D(i.TEXTURE_2D,we,Ee,se.width,se.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ge,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Se,Ge,oe);g(T)&&_(J),ve.__version=_e.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function re(C,T,W){if(T.image.length!==6)return;let J=pe(C,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let _e=n.get(ee);if(ee.version!==_e.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let ve=lt.getPrimaries(lt.workingColorSpace),te=T.colorSpace===ei?null:lt.getPrimaries(T.colorSpace),oe=T.colorSpace===ei||ve===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let de=0;de<6;de++)!Se&&!Ge?Ee[de]=m(T.image[de],!0,s.maxCubemapSize):Ee[de]=Ge?T.image[de].image:T.image[de],Ee[de]=mt(T,Ee[de]);let be=Ee[0],We=r.convert(T.format,T.colorSpace),Ke=r.convert(T.type),nt=x(T.internalFormat,We,Ke,T.normalized,T.colorSpace),z=T.isVideoTexture!==!0,we=_e.__version===void 0||J===!0,se=ee.dataReady,Te=M(T,be);Me(i.TEXTURE_CUBE_MAP,T);let Pe;if(Se){z&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,nt,be.width,be.height);for(let de=0;de<6;de++){Pe=Ee[de].mipmaps;for(let qe=0;qe<Pe.length;qe++){let ze=Pe[qe];T.format!==Qn?We!==null?z?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,0,0,ze.width,ze.height,We,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,nt,ze.width,ze.height,0,ze.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,0,0,ze.width,ze.height,We,Ke,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,nt,ze.width,ze.height,0,We,Ke,ze.data)}}}else{if(Pe=T.mipmaps,z&&we){Pe.length>0&&Te++;let de=st(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,nt,de.width,de.height)}for(let de=0;de<6;de++)if(Ge){z?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee[de].width,Ee[de].height,We,Ke,Ee[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Ee[de].width,Ee[de].height,0,We,Ke,Ee[de].data);for(let qe=0;qe<Pe.length;qe++){let Pt=Pe[qe].image[de].image;z?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,0,0,Pt.width,Pt.height,We,Ke,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,nt,Pt.width,Pt.height,0,We,Ke,Pt.data)}}else{z?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,We,Ke,Ee[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,We,Ke,Ee[de]);for(let qe=0;qe<Pe.length;qe++){let ze=Pe[qe];z?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,0,0,We,Ke,ze.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,nt,We,Ke,ze.image[de])}}}g(T)&&_(i.TEXTURE_CUBE_MAP),_e.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,W,J,ee,_e){let ve=r.convert(W.format,W.colorSpace),te=r.convert(W.type),oe=x(W.internalFormat,ve,te,W.normalized,W.colorSpace),Se=n.get(T),Ge=n.get(W);if(Ge.__renderTarget=T,!Se.__hasExternalTextures){let Ee=Math.max(1,T.width>>_e),be=Math.max(1,T.height>>_e);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,_e,oe,Ee,be,T.depth,0,ve,te,null):t.texImage2D(ee,_e,oe,Ee,be,0,ve,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),je(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,Ge.__webglTexture,0,Xe(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,Ge.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let J=T.depthTexture,ee=J&&J.isDepthTexture?J.type:null,_e=b(T.stencilBuffer,ee),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;je(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(T),_e,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(T),_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let J=T.textures;for(let ee=0;ee<J.length;ee++){let _e=J[ee],ve=r.convert(_e.format,_e.colorSpace),te=r.convert(_e.type),oe=x(_e.internalFormat,ve,te,_e.normalized,_e.colorSpace);je(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(T),oe,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(T),oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,T,W){let J=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);if(ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T.depthTexture);let Se=r.convert(T.depthTexture.format),Ge=r.convert(T.depthTexture.type),Ee;T.depthTexture.format===Bi?Ee=i.DEPTH_COMPONENT24:T.depthTexture.format===Gs&&(Ee=i.DEPTH24_STENCIL8);for(let be=0;be<6;be++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,T.width,T.height,0,Se,Ge,null)}}else ie(T.depthTexture,0);let _e=ee.__webglTexture,ve=Xe(T),te=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,oe=T.depthTexture.format===Gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)je(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,_e,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,_e,0);else if(T.depthTexture.format===Gs)je(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,_e,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let J=0;J<6;J++)xe(T.__webglFramebuffer[J],C,J);else{let J=C.texture.mipmaps;J&&J.length>0?xe(T.__webglFramebuffer[0],C,0):xe(T.__webglFramebuffer,C,0)}else if(W){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),me(T.__webglDepthbuffer[J],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,_e)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),me(T.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,T,W){let J=n.get(C);T!==void 0&&Q(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&G(C)}function fe(C){let T=C.texture,W=n.get(C),J=n.get(T);C.addEventListener("dispose",v);let ee=C.textures,_e=C.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let oe=0;oe<T.mipmaps.length;oe++)W.__webglFramebuffer[te][oe]=i.createFramebuffer()}else W.__webglFramebuffer[te]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[te]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let te=0,oe=ee.length;te<oe;te++){let Se=n.get(ee[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&je(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<ee.length;te++){let oe=ee[te];W.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let Se=r.convert(oe.format,oe.colorSpace),Ge=r.convert(oe.type),Ee=x(oe.internalFormat,Se,Ge,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),be=Xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,Ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,W.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Q(W.__webglFramebuffer[te][oe],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe);else Q(W.__webglFramebuffer[te],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(T)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let te=0,oe=ee.length;te<oe;te++){let Se=ee[te],Ge=n.get(Se),Ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Ge.__webglTexture),Me(Ee,Se),Q(W.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+te,Ee,0),g(Se)&&_(Ee)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),Me(te,T),T.mipmaps&&T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Q(W.__webglFramebuffer[oe],C,T,i.COLOR_ATTACHMENT0,te,oe);else Q(W.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,te,0);g(T)&&_(te),t.unbindTexture()}C.depthBuffer&&G(C)}function ue(C){let T=C.textures;for(let W=0,J=T.length;W<J;W++){let ee=T[W];if(g(ee)){let _e=S(C),ve=n.get(ee).__webglTexture;t.bindTexture(_e,ve),_(_e),t.unbindTexture()}}}let ge=[],ke=[];function Ue(C){if(C.samples>0){if(je(C)===!1){let T=C.textures,W=C.width,J=C.height,ee=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),te=T.length>1;if(te)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let oe=C.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let Ge=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,ee,i.NEAREST),c===!0&&(ge.length=0,ke.length=0,ge.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ge.push(_e),ke.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let Ge=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Xe(C){return Math.min(s.maxSamples,C.samples)}function je(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function N(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function mt(C,T){let W=C.colorSpace,J=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==In&&W!==ei&&(lt.getTransfer(W)===yt?(J!==Qn||ee!==zn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",W)),T}function st(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.getTextureUnits=D,this.setTextureUnits=O,this.setTexture2D=ie,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=ce,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function e2(i,e){function t(n,s=ei){let r,o=lt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===pu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===du)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===cd)return i.RGB;if(n===Qn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===vu)return i.RGBA_INTEGER;if(n===rl||n===ol||n===al||n===ll)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===Mu||n===Su||n===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Tu||n===Eu||n===Au||n===Ru||n===cl||n===Cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wu||n===Tu)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Au)return r.COMPRESSED_R11_EAC;if(n===Ru)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return r.COMPRESSED_RG11_EAC;if(n===Cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Vu||n===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Iu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ou)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ku)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wu||n===Xu||n===qu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wu)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===Zu||n===ul||n===Ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===No?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:t2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding!="undefined",m=new Bd,g={},_=t.getContextAttributes(),S=null,x=null,b=[],M=[],E=new le,v=null,w=null,R=new en;R.viewport=new xt;let I=new en;I.viewport=new xt;let L=[R,I],U=new ou,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getTargetRaySpace()},this.getControllerGrip=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getGripSpace()},this.getHand=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getHandSpace()};function Y(F){let H=M.indexOf(F.inputSource);if(H===-1)return;let ne=b[H];ne!==void 0&&(ne.update(F.inputSource,F.frame,l||o),ne.dispatchEvent({type:F.type,data:F.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let F=0;F<b.length;F++){let H=M[F];H!==null&&(M[F]=null,b[F].disconnect(H))}D=null,O=null,m.reset();for(let F in g)delete g[F];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),w!==null){let F=w.camera;F.fov=w.fov,F.zoom=w.zoom,F.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,re=null,Q=null;_.depth&&(Q=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?Gs:Bi,re=_.stencil?No:$n);let me={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new yn(f.textureWidth,f.textureHeight,{format:Qn,type:zn,depthTexture:new Hi(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new yn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(F){for(let H=0;H<F.removed.length;H++){let ne=F.removed[H],re=M.indexOf(ne);re>=0&&(M[re]=null,b[re].disconnect(ne))}for(let H=0;H<F.added.length;H++){let ne=F.added[H],re=M.indexOf(ne);if(re===-1){for(let me=0;me<b.length;me++)if(me>=M.length){M.push(ne),re=me;break}else if(M[me]===null){M[me]=ne,re=me;break}if(re===-1)break}let Q=b[re];Q&&Q.connect(ne)}}let q=new P,j=new P;function V(F,H,ne){q.setFromMatrixPosition(H.matrixWorld),j.setFromMatrixPosition(ne.matrixWorld);let re=q.distanceTo(j),Q=H.projectionMatrix.elements,me=ne.projectionMatrix.elements,xe=Q[14]/(Q[10]-1),G=Q[14]/(Q[10]+1),ce=(Q[9]+1)/Q[5],fe=(Q[9]-1)/Q[5],ue=(Q[8]-1)/Q[0],ge=(me[8]+1)/me[0],ke=xe*ue,Ue=xe*ge,Xe=re/(-ue+ge),je=Xe*-ue;if(H.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(je),F.translateZ(Xe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Q[10]===-1)F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let N=xe+Xe,mt=G+Xe,st=ke-je,C=Ue+(re-je),T=ce*G/mt*N,W=fe*G/mt*N;F.projectionMatrix.makePerspective(st,C,T,W,N,mt),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ae(F,H){H===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(H.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let H=F.near,ne=F.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),U.near=I.near=R.near=H,U.far=I.far=R.far=ne,(D!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,O=U.far),U.layers.mask=F.layers.mask|6,R.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let re=F.parent,Q=U.cameras;ae(U,re);for(let me=0;me<Q.length;me++)ae(Q[me],re);Q.length===2?V(U,R,I):U.projectionMatrix.copy(R.projectionMatrix),w===null&&F.isPerspectiveCamera&&(w={camera:F,fov:F.fov,zoom:F.zoom}),he(F,U,re)};function he(F,H,ne){ne===null?F.matrix.copy(H.matrixWorld):(F.matrix.copy(ne.matrixWorld),F.matrix.invert(),F.matrix.multiply(H.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ur*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(F){return g[F]};let De=null;function Me(F,H){if(h=H.getViewerPose(l||o),p=H,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let re=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,re=!0);for(let G=0;G<ne.length;G++){let ce=ne[G],fe=null;if(d!==null)fe=d.getViewport(ce);else{let ge=u.getViewSubImage(f,ce);fe=ge.viewport,G===0&&(e.setRenderTargetTextures(x,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(x))}let ue=L[G];ue===void 0&&(ue=new en,ue.layers.enable(G),ue.viewport=new xt,L[G]=ue),ue.matrix.fromArray(ce.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ce.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(fe.x,fe.y,fe.width,fe.height),G===0&&(U.matrix.copy(ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),re===!0&&U.cameras.push(ue)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let G=u.getDepthInformation(ne[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(Q&&Q.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<ne.length;G++){let ce=ne[G].camera;if(ce){let fe=g[ce];fe||(fe=new Na,g[ce]=fe);let ue=u.getCameraImage(ce);fe.sourceTexture=ue}}}}for(let ne=0;ne<b.length;ne++){let re=M[ne],Q=b[ne];re!==null&&Q!==void 0&&Q.update(re,H,l||o)}De&&De(F,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let pe=new tx;pe.setAnimationLoop(Me),this.setAnimationLoop=function(F){De=F},this.dispose=function(){}}},i2=new Je,ax=new Qe;ax.set(-1,0,0,0,1,0,0,0,1);function s2(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,gd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,x=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(i2.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ax),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){let M=b.program;n.uniformBlockBinding(x,M)}function l(x,b){let M=s[x.id];M===void 0&&(m(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",_));let E=b.program;n.updateUBOMapping(x,E);let v=e.render.frame;r[x.id]!==v&&(f(x),r[x.id]=v)}function h(x){let b=u();x.__bindingPointIndex=b;let M=i.createBuffer(),E=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let b=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,w=M.length;v<w;v++){let R=M[v];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)d(R[I],v,I,E);else d(R,v,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,M,E){if(y(x,b,M,E)===!0){let v=x.__offset,w=x.value;if(Array.isArray(w)){let R=0;for(let I=0;I<w.length;I++){let L=w[I],U=g(L);p(L,x.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function p(x,b,M){typeof x=="number"||typeof x=="boolean"?b[0]=x:x.isMatrix3?(b[0]=x.elements[0],b[1]=x.elements[1],b[2]=x.elements[2],b[3]=0,b[4]=x.elements[3],b[5]=x.elements[4],b[6]=x.elements[5],b[7]=0,b[8]=x.elements[6],b[9]=x.elements[7],b[10]=x.elements[8],b[11]=0):ArrayBuffer.isView(x)?b.set(new x.constructor(x.buffer,x.byteOffset,b.length)):x.toArray(b,M)}function y(x,b,M,E){let v=x.value,w=b+"_"+M;if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{let R=E[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(x){let b=x.uniforms,M=0,E=16;for(let w=0,R=b.length;w<R;w++){let I=Array.isArray(b[w])?b[w]:[b[w]];for(let L=0,U=I.length;L<U;L++){let D=I[L],O=Array.isArray(D.value)?D.value:[D.value];for(let Y=0,X=O.length;Y<X;Y++){let ie=O[Y],q=g(ie),j=M%E,V=j%q.boundary,ae=j+V;M+=V,ae!==0&&E-ae<q.storage&&(M+=E-ae),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=q.storage}}}let v=M%E;return v>0&&(M+=E-v),x.__size=M,x.__cache={},this}function g(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",x),b}function _(x){let b=x.target;b.removeEventListener("dispose",_);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function S(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:S}}var o2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function a2(){return Zi===null&&(Zi=new vo(o2,16,16,Ws,Ii),Zi.name="DFG_LUT",Zi.minFilter=Dt,Zi.magFilter=Dt,Zi.wrapS=ai,Zi.wrapT=ai,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var nh=class{constructor(e={}){let{canvas:t=Mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([vu,_u,xu]),g=new Set([zn,$n,Do,No,pu,mu]),_=new Uint32Array(4),S=new Int32Array(4),x=new P,b=null,M=null,E=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,U=null,D=null,O=null;this._outputColorSpace=gt;let Y=0,X=0,ie=null,q=-1,j=null,V=new xt,ae=new xt,he=null,De=new Ie(0),Me=0,pe=t.width,F=t.height,H=1,ne=null,re=null,Q=new xt(0,0,pe,F),me=new xt(0,0,pe,F),xe=!1,G=new Fs,ce=!1,fe=!1,ue=new Je,ge=new P,ke=new xt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function je(){return ie===null?H:1}let N=n;function mt(A,B){return t.getContext(A,B)}let st,C,T,W,J,ee,_e,ve,te,oe,Se,Ge,Ee,be,We,Ke,nt,z,we,se,Te,Pe,de;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Pt,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",xi,!1),N===null){let B="webgl2";if(N=mt(B,A),N===null)throw mt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(A){throw t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),$e("WebGLRenderer: "+A.message),A}function qe(){st=new pS(N),st.init(),Te=new e2(N,st),C=new sS(N,st,e,Te),T=new jb(N,st),C.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),U=N.createFramebuffer(),D=N.createFramebuffer(),O=N.createFramebuffer(),W=new xS(N),J=new Bb,ee=new Qb(N,st,T,J,C,Te,W),_e=new dS(R),ve=new vv(N),Pe=new nS(N,ve),te=new mS(N,ve,W,Pe),oe=new vS(N,te,ve,Pe,W),z=new _S(N,C,ee),We=new rS(J),Se=new Ob(R,_e,st,C,Pe,We),Ge=new s2(R,J),Ee=new zb,be=new qb(st),nt=new tS(R,_e,T,oe,p,c),Ke=new $b(R,oe,C),de=new r2(N,W,C,T),we=new iS(N,st,W),se=new gS(N,st,W),W.programs=Se.programs,R.capabilities=C,R.extensions=st,R.properties=J,R.renderLists=Ee,R.shadowMap=Ke,R.state=T,R.info=W}y!==zn&&(w=new MS(y,t.width,t.height,a,s,r));let ze=new kd(R,N);this.xr=ze,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(pe,F,!1))},this.getSize=function(A){return A.set(pe,F)},this.setSize=function(A,B,$=!0){if(ze.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,F=B,t.width=Math.floor(A*H),t.height=Math.floor(B*H),$===!0&&(t.style.width=A+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(pe*H,F*H).floor()},this.setDrawingBufferSize=function(A,B,$){pe=A,F=B,H=$,t.width=Math.floor(A*$),t.height=Math.floor(B*$),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===zn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,B,$,Z){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,B,$,Z),T.viewport(V.copy(Q).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,B,$,Z){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,B,$,Z),T.scissor(ae.copy(me).multiplyScalar(H).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(A){T.setScissorTest(xe=A)},this.setOpaqueSort=function(A){ne=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let Z=0;if(A){let K=!1;if(ie!==null){let Ce=ie.texture.format;K=m.has(Ce)}if(K){let Ce=ie.texture.type,Ne=g.has(Ce),Re=nt.getClearColor(),Oe=nt.getClearAlpha(),He=Re.r,rt=Re.g,ht=Re.b;Ne?(_[0]=He,_[1]=rt,_[2]=ht,_[3]=Oe,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=He,S[1]=rt,S[2]=ht,S[3]=Oe,N.clearBufferiv(N.COLOR,0,S))}else Z|=N.COLOR_BUFFER_BIT}B&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),nt.dispose(),Ee.dispose(),be.dispose(),J.dispose(),_e.dispose(),oe.dispose(),Pe.dispose(),de.dispose(),Se.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",dm),ze.removeEventListener("sessionend",pm),js.stop()};function Pt(A){A.preventDefault(),wa("WebGLRenderer: Context Lost."),I=!0}function _t(){wa("WebGLRenderer: Context Restored."),I=!1;let A=W.autoReset,B=Ke.enabled,$=Ke.autoUpdate,Z=Ke.needsUpdate,K=Ke.type;qe(),W.autoReset=A,Ke.enabled=B,Ke.autoUpdate=$,Ke.needsUpdate=Z,Ke.type=K}function xi(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Di(A){let B=A.target;B.removeEventListener("dispose",Di),T1(B)}function T1(A){E1(A),J.remove(A)}function E1(A){let B=J.get(A).programs;B!==void 0&&(B.forEach(function($){Se.releaseProgram($)}),A.isShaderMaterial&&Se.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,Z,K,Ce){B===null&&(B=Ue);let Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,Re=C1(A,B,$,Z,K);T.setMaterial(Z,Ne);let Oe=$.index,He=1;if(Z.wireframe===!0){if(Oe=te.getWireframeAttribute($),Oe===void 0)return;He=2}let rt=$.drawRange,ht=$.attributes.position,Be=rt.start*He,vt=(rt.start+rt.count)*He;Ce!==null&&(Be=Math.max(Be,Ce.start*He),vt=Math.min(vt,(Ce.start+Ce.count)*He)),Oe!==null?(Be=Math.max(Be,0),vt=Math.min(vt,Oe.count)):ht!=null&&(Be=Math.max(Be,0),vt=Math.min(vt,ht.count));let jt=vt-Be;if(jt<0||jt===1/0)return;Pe.setup(K,Z,Re,$,Oe);let Ut,At=we;if(Oe!==null&&(Ut=ve.get(Oe),At=se,At.setIndex(Ut)),K.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*je()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(K.isLine){let xn=Z.linewidth;xn===void 0&&(xn=1),T.setLineWidth(xn*je()),K.isLineSegments?At.setMode(N.LINES):K.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else K.isPoints?At.setMode(N.POINTS):K.isSprite&&At.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(st.get("WEBGL_multi_draw"))At.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let xn=K._multiDrawStarts,Le=K._multiDrawCounts,An=K._multiDrawCount,dt=Oe?ve.get(Oe).bytesPerElement:1,si=J.get(Z).currentProgram.getUniforms();for(let Ni=0;Ni<An;Ni++)si.setValue(N,"_gl_DrawID",Ni),At.render(xn[Ni]/dt,Le[Ni])}else if(K.isInstancedMesh)At.renderInstances(Be,jt,K.count);else if($.isInstancedBufferGeometry){let xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Le=Math.min($.instanceCount,xn);At.renderInstances(Be,jt,Le)}else At.render(Be,jt)};function fm(A,B,$,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),ce===!0&&We.setState(A,$,!1),A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,zl(A,B,Z),A.side=qi,A.needsUpdate=!0,zl(A,B,Z),A.side=Vt):zl(A,B,Z)}this.compile=function(A,B,$=null){$===null&&($=A),L!==null&&L.renderStart(A,B,$),M=be.get($),M.init(B),v.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),A!==$&&A.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),fe=this.localClippingEnabled,ce=We.init(this.clippingPlanes,fe),ce===!0&&We.setGlobalState(this.clippingPlanes,B),L!==null&&Ke.render(M.state.shadowsArray,$,B);let Z=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Re=Ce[Ne];fm(Re,$,B,K),Z.add(Re)}else fm(Ce,$,B,K),Z.add(Ce)}),M=v.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,B,$=null){let Z=this.compile(A,B,$);return new Promise(K=>{function Ce(){if(Z.forEach(function(Ne){let Oe=J.get(Ne).currentProgram;(Oe===void 0||Oe.isReady())&&Z.delete(Ne)}),Z.size===0){K(A);return}setTimeout(Ce,10)}st.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Fh=null;function A1(A){Fh&&Fh(A)}function dm(){js.stop()}function pm(){js.start()}let js=new tx;js.setAnimationLoop(A1),typeof self!="undefined"&&js.setContext(self),this.setAnimationLoop=function(A){Fh=A,ze.setAnimationLoop(A),A===null?js.stop():js.start()},ze.addEventListener("sessionstart",dm),ze.addEventListener("sessionend",pm),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,B);let $=ze.enabled===!0&&ze.isPresenting===!0,Z=w!==null&&(ie===null||$)&&w.begin(R,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(B),B=ze.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,ie),M=be.get(A,v.length),M.init(B),M.state.textureUnits=ee.getTextureUnits(),v.push(M),ue.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(ue,Ti,B.reversedDepth),fe=this.localClippingEnabled,ce=We.init(this.clippingPlanes,fe),b=Ee.get(A,E.length),b.init(),E.push(b),ze.enabled===!0&&ze.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&Oh(Ne,B,-1/0,R.sortObjects)}Oh(A,B,0,R.sortObjects),b.finish(),L!==null&&L.updateLights(M.state.lightsArray),R.sortObjects===!0&&b.sort(ne,re),Xe=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Xe&&nt.addToRenderList(b,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&We.beginShadows();let K=M.state.shadowsArray;if(Ke.render(K,A,B),ce===!0&&We.endShadows(),(Z&&w.hasRenderPass())===!1){let Ne=b.opaque,Re=b.transmissive;if(M.setupLights(),B.isArrayCamera){let Oe=B.cameras;if(Re.length>0)for(let He=0,rt=Oe.length;He<rt;He++){let ht=Oe[He];gm(Ne,Re,A,ht)}Xe&&nt.render(A);for(let He=0,rt=Oe.length;He<rt;He++){let ht=Oe[He];mm(b,A,ht,ht.viewport)}}else Re.length>0&&gm(Ne,Re,A,B),Xe&&nt.render(A),mm(b,A,B)}ie!==null&&X===0&&(ee.updateMultisampleRenderTarget(ie),ee.updateRenderTargetMipmap(ie)),Z&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),Pe.resetDefaultState(),q=-1,j=null,v.pop(),v.length>0?(M=v[v.length-1],ee.setTextureUnits(M.state.textureUnits),ce===!0&&We.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,L!==null&&L.renderEnd()};function Oh(A,B,$,Z){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(G)){Z&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);let Ne=oe.update(A),Re=A.material;Re.visible&&b.push(A,Ne,Re,$,ke.z,null,B)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(G))){let Ne=oe.update(A),Re=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ke.copy(Ne.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(Re)){let Oe=Ne.groups;for(let He=0,rt=Oe.length;He<rt;He++){let ht=Oe[He],Be=Re[ht.materialIndex];Be&&Be.visible&&b.push(A,Ne,Be,$,ke.z,ht,B)}}else Re.visible&&b.push(A,Ne,Re,$,ke.z,null,B)}}let Ce=A.children;for(let Ne=0,Re=Ce.length;Ne<Re;Ne++)Oh(Ce[Ne],B,$,Z)}function mm(A,B,$,Z){let{opaque:K,transmissive:Ce,transparent:Ne}=A;M.setupLightsView($),ce===!0&&We.setGlobalState(R.clippingPlanes,$),Z&&T.viewport(V.copy(Z)),K.length>0&&kl(K,B,$),Ce.length>0&&kl(Ce,B,$),Ne.length>0&&kl(Ne,B,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function gm(A,B,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Be=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new yn(1,1,{generateMipmaps:!0,type:Be?Ii:zn,minFilter:Jn,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Ce=M.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||V;Ce.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Oe=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(De),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&nt.render($);let rt=R.toneMapping;R.toneMapping=Ci;let ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ce===!0&&We.setGlobalState(R.clippingPlanes,Z),kl(A,$,Z),ee.updateMultisampleRenderTarget(Ce),ee.updateRenderTargetMipmap(Ce),st.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let vt=0,jt=B.length;vt<jt;vt++){let Ut=B[vt],{object:At,geometry:xn,material:Le,group:An}=Ut;if(Le.side===Vt&&At.layers.test(Z.layers)){let dt=Le.side;Le.side=dn,Le.needsUpdate=!0,xm(At,$,Z,xn,Le,An),Le.side=dt,Le.needsUpdate=!0,Be=!0}}Be===!0&&(ee.updateMultisampleRenderTarget(Ce),ee.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Re,Oe,He),R.setClearColor(De,Me),ht!==void 0&&(Z.viewport=ht),R.toneMapping=rt}function kl(A,B,$){let Z=B.isScene===!0?B.overrideMaterial:null;for(let K=0,Ce=A.length;K<Ce;K++){let Ne=A[K],{object:Re,geometry:Oe,group:He}=Ne,rt=Ne.material;rt.allowOverride===!0&&Z!==null&&(rt=Z),Re.layers.test($.layers)&&xm(Re,B,$,Oe,rt,He)}}function xm(A,B,$,Z,K,Ce){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(R,B,$,Z,K,Ce),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,B,$,Z,A,Ce),K.transparent===!0&&K.side===Vt&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,R.renderBufferDirect($,B,Z,K,A,Ce),K.side=qi,K.needsUpdate=!0,R.renderBufferDirect($,B,Z,K,A,Ce),K.side=Vt):R.renderBufferDirect($,B,Z,K,A,Ce),A.onAfterRender(R,B,$,Z,K,Ce)}function zl(A,B,$){B.isScene!==!0&&(B=Ue);let Z=J.get(A),K=M.state.lights,Ce=M.state.shadowsArray,Ne=K.state.version,Re=Se.getParameters(A,K.state,Ce,B,$,M.state.lightProbeGridArray),Oe=Se.getProgramCacheKey(Re),He=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=_e.get(A.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Di),He=new Map,Z.programs=He);let ht=He.get(Oe);if(ht!==void 0){if(Z.currentProgram===ht&&Z.lightsStateVersion===Ne)return vm(A,Re),ht}else Re.uniforms=Se.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,$,Re),A.onBeforeCompile(Re,R),ht=Se.acquireProgram(Re,Oe),He.set(Oe,ht),Z.uniforms=Re.uniforms;let Be=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=We.uniform),vm(A,Re),Z.needsLights=P1(A),Z.lightsStateVersion=Ne,Z.needsLights&&(Be.ambientLightColor.value=K.state.ambient,Be.lightProbe.value=K.state.probe,Be.sunLights.value=K.state.sun,Be.sunLightShadows.value=K.state.sunShadow,Be.directionalLights.value=K.state.directional,Be.directionalLightShadows.value=K.state.directionalShadow,Be.spotLights.value=K.state.spot,Be.spotLightShadows.value=K.state.spotShadow,Be.rectAreaLights.value=K.state.rectArea,Be.ltc_1.value=K.state.rectAreaLTC1,Be.ltc_2.value=K.state.rectAreaLTC2,Be.pointLights.value=K.state.point,Be.pointLightShadows.value=K.state.pointShadow,Be.hemisphereLights.value=K.state.hemi,Be.sunShadowMatrix.value=K.state.sunShadowMatrix,Be.sunShadowCascade.value=K.state.sunShadowCascade,Be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Be.spotLightMatrix.value=K.state.spotLightMatrix,Be.spotLightMap.value=K.state.spotLightMap,Be.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=M.state.lightProbeGridArray.length>0,Z.currentProgram=ht,Z.uniformsList=null,ht}function _m(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Bo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function vm(A,B){let $=J.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function R1(A,B){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;x.setFromMatrixPosition(B.matrixWorld);for(let $=0,Z=A.length;$<Z;$++){let K=A[$];if(K.texture!==null&&K.boundingBox.containsPoint(x))return K}return null}function C1(A,B,$,Z,K){B.isScene!==!0&&(B=Ue),ee.resetTextureUnits();let Ce=B.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Re=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:lt.workingColorSpace,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=_e.get(Z.envMap||Ne,Oe),rt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!$.morphAttributes.position,vt=!!$.morphAttributes.normal,jt=!!$.morphAttributes.color,Ut=Ci;Z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ut=R.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=At!==void 0?At.length:0,Le=J.get(Z),An=M.state.lights;if(ce===!0&&(fe===!0||A!==j)){let Lt=A===j&&Z.id===q;We.setState(Z,A,Lt)}let dt=!1;Z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==An.state.version||Le.outputColorSpace!==Re||K.isBatchedMesh&&Le.batching===!1||!K.isBatchedMesh&&Le.batching===!0||K.isBatchedMesh&&Le.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Le.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Le.instancing===!1||!K.isInstancedMesh&&Le.instancing===!0||K.isSkinnedMesh&&Le.skinning===!1||!K.isSkinnedMesh&&Le.skinning===!0||K.isInstancedMesh&&Le.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Le.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Le.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Le.instancingMorph===!1&&K.morphTexture!==null||Le.envMap!==He||Z.fog===!0&&Le.fog!==Ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==We.numPlanes||Le.numIntersection!==We.numIntersection)||Le.vertexAlphas!==rt||Le.vertexTangents!==ht||Le.morphTargets!==Be||Le.morphNormals!==vt||Le.morphColors!==jt||Le.toneMapping!==Ut||Le.morphTargetsCount!==xn||!!Le.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Le.__version=Z.version);let si=Le.currentProgram;dt===!0&&(si=zl(Z,B,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,si,Le));let Ni=!1,ys=!1,Fr=!1,Tt=si.getUniforms(),Kt=Le.uniforms;if(T.useProgram(si.program)&&(Ni=!0,ys=!0,Fr=!0),Z.id!==q&&(q=Z.id,ys=!0),Le.needsLights){let Lt=R1(M.state.lightProbeGridArray,K);Le.lightProbeGrid!==Lt&&(Le.lightProbeGrid=Lt,ys=!0)}if(Ni||j!==A){T.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(N,"projectionMatrix",A.projectionMatrix),Tt.setValue(N,"viewMatrix",A.matrixWorldInverse);let Ss=Tt.map.cameraPosition;Ss!==void 0&&Ss.setValue(N,ge.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&Tt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Tt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,ys=!0,Fr=!0)}if(Le.needsLights&&(An.state.sunShadowMap.length>0&&Tt.setValue(N,"sunShadowMap",An.state.sunShadowMap,ee),An.state.directionalShadowMap.length>0&&Tt.setValue(N,"directionalShadowMap",An.state.directionalShadowMap,ee),An.state.spotShadowMap.length>0&&Tt.setValue(N,"spotShadowMap",An.state.spotShadowMap,ee),An.state.pointShadowMap.length>0&&Tt.setValue(N,"pointShadowMap",An.state.pointShadowMap,ee)),K.isSkinnedMesh){Tt.setOptional(N,K,"bindMatrix"),Tt.setOptional(N,K,"bindMatrixInverse");let Lt=K.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Tt.setValue(N,"boneTexture",Lt.boneTexture,ee))}K.isBatchedMesh&&(Tt.setOptional(N,K,"batchingTexture"),Tt.setValue(N,"batchingTexture",K._matricesTexture,ee),Tt.setOptional(N,K,"batchingIdTexture"),Tt.setValue(N,"batchingIdTexture",K._indirectTexture,ee),Tt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Tt.setValue(N,"batchingColorTexture",K._colorsTexture,ee));let Ms=$.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&z.update(K,$,si),(ys||Le.receiveShadow!==K.receiveShadow)&&(Le.receiveShadow=K.receiveShadow,Tt.setValue(N,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=a2()),ys){if(Tt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&I1(Kt,Fr),Ce&&Z.fog===!0&&Ge.refreshFogUniforms(Kt,Ce),Ge.refreshMaterialUniforms(Kt,Z,H,F,M.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.lightProbeGrid){let Lt=Le.lightProbeGrid;Kt.probesSH.value=Lt.texture,Kt.probesMin.value.copy(Lt.boundingBox.min),Kt.probesMax.value.copy(Lt.boundingBox.max),Kt.probesResolution.value.copy(Lt.resolution)}Bo.upload(N,_m(Le),Kt,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Bo.upload(N,_m(Le),Kt,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Tt.setValue(N,"center",K.center),Tt.setValue(N,"modelViewMatrix",K.modelViewMatrix),Tt.setValue(N,"normalMatrix",K.normalMatrix),Tt.setValue(N,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Ss=0,Or=Lt.length;Ss<Or;Ss++){let Mm=Lt[Ss];de.update(Mm,si),de.bind(Mm,si)}}return si}function I1(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function P1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,B,$){let Z=J.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(A.texture).__webglTexture=B,J.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let $=J.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){ie=A,Y=B,X=$;let Z=null,K=!1,Ce=!1;if(A){let Re=J.get(A);if(Re.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(N.FRAMEBUFFER,Re.__webglFramebuffer),V.copy(A.viewport),ae.copy(A.scissor),he=A.scissorTest,T.viewport(V),T.scissor(ae),T.setScissorTest(he),q=-1;return}else if(Re.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Re.__hasExternalTextures)ee.rebindTextures(A,J.get(A.texture).__webglTexture,J.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&J.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ce=!0);let He=J.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[B])?Z=He[B][$]:Z=He[B],K=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?Z=J.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[$]:Z=He,V.copy(A.viewport),ae.copy(A.scissor),he=A.scissorTest}else V.copy(Q).multiplyScalar(H).floor(),ae.copy(me).multiplyScalar(H).floor(),he=xe;if($!==0&&(Z=U),T.bindFramebuffer(N.FRAMEBUFFER,Z)&&T.drawBuffers(A,Z),T.viewport(V),T.scissor(ae),T.setScissorTest(he),K){let Re=J.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,$)}else if(Ce){let Re=B;for(let Oe=0;Oe<A.textures.length;Oe++){let He=J.get(A.textures[Oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Oe,He.__webglTexture,$,Re)}}else if(A!==null&&$!==0){let Re=J.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,$)}q=-1};function ym(A){let B=J.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=C.textureFormatReadable(A.format),B.__typeReadable=C.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,Z,K,Ce,Ne,Re=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){T.bindFramebuffer(N.FRAMEBUFFER,Oe);try{let He=A.textures[Re],rt=He.format,ht=He.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let Be=ym(He);if(Be.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Z&&$>=0&&$<=A.height-K&&N.readPixels(B,$,Z,K,Te.convert(rt),Te.convert(ht),Ce)}finally{let He=ie!==null?J.get(ie).__webglFramebuffer:null;T.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,Z,K,Ce,Ne,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(B>=0&&B<=A.width-Z&&$>=0&&$<=A.height-K){T.bindFramebuffer(N.FRAMEBUFFER,Oe);let He=A.textures[Re],rt=He.format,ht=He.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let Be=ym(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),N.readPixels(B,$,Z,K,Te.convert(rt),Te.convert(ht),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let jt=ie!==null?J.get(ie).__webglFramebuffer:null;T.bindFramebuffer(N.FRAMEBUFFER,jt);let Ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await bg(N,Ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(vt),N.deleteSync(Ut),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){let Z=Math.pow(2,-$),K=Math.floor(A.image.width*Z),Ce=Math.floor(A.image.height*Z),Ne=B!==null?B.x:0,Re=B!==null?B.y:0;ee.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Ne,Re,K,Ce),T.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,Z=null,K=0,Ce=0){let Ne,Re,Oe,He,rt,ht,Be,vt,jt,Ut=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if($!==null)Ne=$.max.x-$.min.x,Re=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,rt=$.min.y,ht=$.isBox3?$.min.z:0;else{let Kt=Math.pow(2,-K);Ne=Math.floor(Ut.width*Kt),Re=Math.floor(Ut.height*Kt),A.isDataArrayTexture?Oe=Ut.depth:A.isData3DTexture?Oe=Math.floor(Ut.depth*Kt):Oe=1,He=0,rt=0,ht=0}Z!==null?(Be=Z.x,vt=Z.y,jt=Z.z):(Be=0,vt=0,jt=0);let At=Te.convert(B.format),xn=Te.convert(B.type),Le;B.isData3DTexture?(ee.setTexture3D(B,0),Le=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Le=N.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Le=N.TEXTURE_2D),T.activeTexture(N.TEXTURE0),T.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),T.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),T.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let An=T.getParameter(N.UNPACK_ROW_LENGTH),dt=T.getParameter(N.UNPACK_IMAGE_HEIGHT),si=T.getParameter(N.UNPACK_SKIP_PIXELS),Ni=T.getParameter(N.UNPACK_SKIP_ROWS),ys=T.getParameter(N.UNPACK_SKIP_IMAGES);T.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),T.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),T.pixelStorei(N.UNPACK_SKIP_PIXELS,He),T.pixelStorei(N.UNPACK_SKIP_ROWS,rt),T.pixelStorei(N.UNPACK_SKIP_IMAGES,ht);let Fr=A.isDataArrayTexture||A.isData3DTexture,Tt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Kt=J.get(A),Ms=J.get(B),Lt=J.get(Kt.__renderTarget),Ss=J.get(Ms.__renderTarget);T.bindFramebuffer(N.READ_FRAMEBUFFER,Lt.__webglFramebuffer),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Or=0;Or<Oe;Or++)Fr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,J.get(A).__webglTexture,K,ht+Or),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,J.get(B).__webglTexture,Ce,jt+Or)),N.blitFramebuffer(He,rt,Ne,Re,Be,vt,Ne,Re,N.DEPTH_BUFFER_BIT,N.NEAREST);T.bindFramebuffer(N.READ_FRAMEBUFFER,null),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||J.has(A)){let Kt=J.get(A),Ms=J.get(B);T.bindFramebuffer(N.READ_FRAMEBUFFER,D),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let Lt=0;Lt<Oe;Lt++)Fr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,K,ht+Lt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,K),Tt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ms.__webglTexture,Ce,jt+Lt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ms.__webglTexture,Ce),K!==0?N.blitFramebuffer(He,rt,Ne,Re,Be,vt,Ne,Re,N.COLOR_BUFFER_BIT,N.NEAREST):Tt?N.copyTexSubImage3D(Le,Ce,Be,vt,jt+Lt,He,rt,Ne,Re):N.copyTexSubImage2D(Le,Ce,Be,vt,He,rt,Ne,Re);T.bindFramebuffer(N.READ_FRAMEBUFFER,null),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Tt?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Le,Ce,Be,vt,jt,Ne,Re,Oe,At,xn,Ut.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,Ce,Be,vt,jt,Ne,Re,Oe,At,Ut.data):N.texSubImage3D(Le,Ce,Be,vt,jt,Ne,Re,Oe,At,xn,Ut):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,Be,vt,Ne,Re,At,xn,Ut.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,Be,vt,Ut.width,Ut.height,At,Ut.data):N.texSubImage2D(N.TEXTURE_2D,Ce,Be,vt,Ne,Re,At,xn,Ut);T.pixelStorei(N.UNPACK_ROW_LENGTH,An),T.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),T.pixelStorei(N.UNPACK_SKIP_PIXELS,si),T.pixelStorei(N.UNPACK_SKIP_ROWS,Ni),T.pixelStorei(N.UNPACK_SKIP_IMAGES,ys),Ce===0&&B.generateMipmaps&&N.generateMipmap(Le),T.unbindTexture()},this.initRenderTarget=function(A){J.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),T.unbindTexture()},this.resetState=function(){Y=0,X=0,ie=null,T.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var tt=(i=0,e=0,t=0)=>new P(i,e,t),rA=tt(1),l2=tt(0,1),lx=tt(0,0,1),{PI:wn,sin:pt,cos:Vn,max:Hn,min:xl,sqrt:c2,abs:mx}=Math,vl=2*wn,nn=[-1,1],_l=i=>Hn(0,xl(1,i)),bn=(i,e,t)=>(t=_l((t-i)/(e-i)),t*t*(3-2*t)),zd=new Map,Hd=new Map;function Cr(i){return i.isColor?i:(Hd.has(i)||Hd.set(i,new Ie(i)),Hd.get(i))}var Xs=new Mt({vertexColors:!0,roughness:.84}),$d=new Mt({vertexColors:!0,roughness:.33,metalness:.08}),u2=new Mt({vertexColors:!0,roughness:.57,emissive:404481});var Vo=16382975;var rh=11292699,Wd=16758315,Xd=2366497,h2=12370127,Vd=new Map,Gd=new Map;function f2(i){return Vd.has(i)||Vd.set(i,new hs(1,i,Hn(4,Math.ceil(i*.61)))),Vd.get(i)}function d2(i){return Gd.has(i)||Gd.set(i,new Ri(1,1,1,i)),Gd.get(i)}var ye=(i=0,e=0,t=0)=>new Yt().setFromEuler(new Fn(i,e,t)),gx=(i,e)=>new Yt().setFromUnitVectors(l2,e.clone().sub(i).normalize()),qd=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}stamp(e,t,n=tt(),s=tt(1,1,1),r=ye()){var p,y;let o=new Je().compose(n,r,s),a=new Qe().getNormalMatrix(o),c=e.attributes,l=this.p.length/3,h=tt(),u=tt(),f=typeof t=="function",d=f?null:Cr(t);for(let m=0;m<c.position.count;m++){h.fromBufferAttribute(c.position,m);let g=f?Cr(t(h,m)):d;this.c.push(g.r,g.g,g.b),h.applyMatrix4(o),u.fromBufferAttribute(c.normal,m).applyNormalMatrix(a),this.p.push(h.x,h.y,h.z),this.n.push(u.x,u.y,u.z)}for(let m=0;m<((y=(p=e.index)==null?void 0:p.count)!=null?y:c.position.count);m++)this.i.push(l+(e.index?e.index.array[m]:m));return this}ball(e,t,n,s,r,o=r,a=r,c=ye(),l=10){return this.stamp(f2(l),e,tt(t,n,s),tt(r,o,a),c)}bar(e,t,n,s,r=s,o=8){return t=tt(...t),n=tt(...n),this.stamp(d2(o),e,t.clone().lerp(n,.5),tt(s,t.distanceTo(n),r),gx(t,n))}box(e,t,n,s,r,o,a,c=ye()){return this.stamp(p2,e,tt(t,n,s),tt(r,o,a),c)}stroke(e,t,n,s=5,r=6,o=!1){let a=new bo(t.map(c=>tt(...c)),o);return this.stamp(new vr(a,s,n,r,o),e)}lathe(e,t=14,n=ye(),s=tt(),r=1){let o=[],a=[],c=h=>Math.sign(h)*mx(h)**r;e.forEach(([h,u,f=u,d=0,p,y=0],m)=>{for(let g=0;g<t;g++){let _=vl*g/t;o.push(y+u*c(pt(_)),h,d+f*c(Vn(_)));let S=m*t+g,x=m*t+(g+1)%t;m&&a.push(S-t,x-t,S,x-t,x,S)}});let l=new it;return l.setAttribute("position",new Ze(o,3)),l.setIndex(a),l.computeVertexNormals(),this.stamp(l,(h,u)=>{var d;let f=(d=e[Math.floor(u/t)][4])!=null?d:e[0][4];return typeof f=="function"?f(h,u%t):f},s,tt(1,1,1),n)}done(){let e=new it;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new Ze(n,3));return e.setIndex(this.i),e.computeBoundingSphere(),e}},p2=new ui(1,1,1);function Ot(i,e,t,n=Xs,s=0,r=0,o=0){let a;if(t){if(!zd.has(e)){let c=new qd;t(c);let l=c.done();l.name=e,zd.set(e,l)}a=new Ye(zd.get(e),n),a.castShadow=a.receiveShadow=!0}else a=new Xt;return a.name=e,a.position.set(s,r,o),i&&i.add(a),a}function ti(i,e,t=0,n=0,s=0){return Ot(i,e,null,null,t,n,s)}function jd(i,e,t,n,s,r,o,a=13,c=Vo){i.lathe([[-.94*o,s-.12*o,r-.12*o,0,c],[-.71*o,s+.75*o,r+.75*o],[0,s+.91*o,r+.91*o],[.71*o,s+.75*o,r+.75*o],[.94*o,s-.12*o,r-.12*o]],a,ye(),tt(e,t,n)),i.ball(c,e,t,n,s+o*.63,o*.99,r+o*.63);for(let l=0;l<a;l++){let h=vl*l/a;i.ball(c,e+s*pt(h),t+pt(h*3)*o*.06,n+r*Vn(h),o,o*1.05,o,ye(),7)}}function m2(i,e){let t=e?2365705:2169111,n=e?11367474:3679518;if(i.lathe([[-.102,.001,.001,.04,t],[-.102,.105,.172,.047],[-.063,.112,.181,.045],[-.055,.111,.176,.047,n],[.014,.107,.17,.046],[.054,.103,.133,.015],[.099,.104,.104,-.018],[.122,.108,.102,-.018],[.122,.001,.001,-.016]],10,ye(),tt(),.78),e){i.bar(16236085,[0,.052,-.014],[0,.09,-.014],.114,.122,12).bar(15774772,[-.086,.055,.064],[.086,.036,.086],.018,.019,6).box(Wd,.079,.066,.085,.044,.039,.021,ye(0,.5,0)).ball(12157752,0,-.011,.145,.11,.063,.09,ye(),10).bar(7622684,[-.098,-.034,.118],[.098,-.034,.118],.012,.026);for(let s=0;s<5;s++)i.box(2365449,0,-.103,s*.059-.073,.162,.008,.023)}}function g2(i){i.lathe([[-.295,.002,.002,0,1127531],[-.261,.472,.374,-.016,412046],[-.222,.458,.364,-.013,746920],[-.091,.393,.332,-.004,819641],[.019,.359,.291,0,1136801],[.061,.31,.24,0,1071530]],20),jd(i,0,-.258,-.014,.443,.339,.068,23),i.box(15115831,.012,-.126,-.342,.246,.158,.033,ye(-.33,.014,.073)),i.box(12088358,.012,-.126,-.361,.208,.126,.024,ye(-.33,.014,.073));for(let e of nn)i.box(11495197,.012,-.126+.037*e,-.377+.014*e,.147,.011,.009,ye(-.33,.014,.073));i.ball(13272609,.019,-.172,.338,.095,.063,.027)}function x2(i){i.lathe([[.671,.011,.011,0,1127531],[.716,.35,.28,0,1136801],[.967,.404,.31,0,950723],[1.154,.47,.32,0,497878],[1.258,.446,.29,0,634599],[1.33,.351,.226,0,1224923],[1.34,.001,.001,0,1816556]],18),i.lathe([[.704,.371,.307,0,7681048],[.72,.381,.314,0,rh],[.812,.381,.314],[.826,.37,.306,0,7944211]],18);for(let e of nn){let t=[[e*.154,.775,.28],[e*.229,1.08,.306],[e*.29,1.298,.18],[e*.29,1.35,.014],[e*.267,1.3,-.172],[e*.21,1.15,-.288],[e*.136,.939,-.301],[e*.105,.796,-.295]];i.stroke(rh,t,.058,18,8),i.stroke(15172132,t.map(([n,s,r])=>[n+e*.002,s+.024,r*1.036]),.041,15,7),i.box(7680018,.278*e,.684,.241,.146,.219,.127,ye(.1,e*.63,0)).box(rh,.293*e,.718,.257,.152,.107,.13,ye(.1,e*.63,0)).ball(Wd,.333*e,.706,.31,.02)}i.box(7286287,0,.709,.321,.369,.231,.14).box(rh,0,.731,.358,.359,.15,.097).box(13399847,0,.784,.368,.339,.05,.088).box(Wd,0,.684,.414,.108,.082,.022).box(9323542,0,.686,.427,.065,.043,.011);for(let e of nn)i.box(16100657,.126*e,.714,.408,.025,.146,.013);for(let e of nn){let t=e*.37;i.ball(952757,t,1.254,0,.108,.116,.218,ye(),12),i.stroke(1602712,[[t,1.222,.201],[t,1.302,.133],[t,1.32,0],[t,1.313,-.127],[t,1.218,-.196]],.059,10,7);for(let n=0;n<4;n++){let s=(n-1.5)*.108,r=1.382-2.72*s*s;i.stroke(16692525,[[t-.064*e,r+.004,s-.022],[t+.009*e,r+.003,s-.01],[t+.083*e,r-.036,s+.032]],.0185,5)}i.stroke(12347420,[[t+.076*e,1.293,.188],[t+.076*e,1.344,.003],[t+.076*e,1.285,-.192]],.009,8)}i.stroke(Vo,[[-.23,1.35,.135],[-.183,1.262,.293],[0,1.108,.36],[.109,1.03,.338]],.076,9),i.stroke(Vo,[[.215,1.36,.145],[.175,1.254,.299],[.029,1.137,.322]],.065,9),i.ball(Vo,0,1.216,.27,.16,.115,.067);for(let e=0;e<6;e++)i.ball(Vo,.048*e-.134,1.201-.036*e,.335+.016*pt(e/2),.075,.07,.065,ye(),8)}function _2(i,e){let t=e?16767664:16764603;i.ball(t,0,-.024,.037,.199,.218,.193,ye(),14),i.ball(t,0,-.089,.109,.159,.146,.149);for(let n of nn)i.ball(e?14914664:15963253,.104*n,-.058,.192,.058,.03,.032),i.ball(16773071,.075*n,-.019,.21,.051,.027,.014,ye(0,.16*n,0)),i.ball(2496794,.065*n,-.022,.225,.019,.025,.011),i.ball(Xd,.081*n,.022,.221,.059,.016,.016,ye(0,.276*n,.23*n)),i.ball(3022104,.058*n,-.103,.244,.078,e?.024:.048,.027,ye(0,.25*n,-n*(e?.46:.39))),e&&i.stroke(2628890,[[0,-.082,.263],[n*.092,-.113,.241],[n*.114,-.177,.211]],.019,6),e||(i.ball(Xd,.194*n,-.013,.069,.021,.092,.061),i.ball(t,.199*n,-.04,.009,.042,.059,.045));if(i.ball(e?16761472:16762021,0,-.058,.237,e?.05:.066,e?.052:.061,e?.051:.067),i.ball(7549992,0,-.159,.237,.054,.009,.01),e){i.lathe([[-.188,.001,.001,0,1333141],[-.124,.214,.129,-.067,419759],[-.015,.238,.19,-.065,493777],[.126,.216,.191,-.069,767970],[.214,.157,.156,-.095,1755367],[.27,.103,.096,-.138,2281439],[.287,.067,.063,-.151,2938597],[.296,.001,.001,-.157,3331557]],18);for(let n=0;n<16;n++){let s=vl*n/16,r=1+.101*Vn(7*s);i.ball(Vo,.217*pt(s),.195*Vn(s),.14+.032*Vn(s),.084*r,.101*r,.096*r,ye(),10)}jd(i,0,-.101,-.039,.239,.219,.082,15)}else{i.ball(3745054,0,.008,-.035,.226,.22,.211),i.lathe([[-.016,.241,.248,0,5977643],[.013,.251,.261,0,10846313],[.047,.262,.263,0,11898481],[.061,.258,.253,0,9594446],[.07,.241,.241,0,7688256],[.087,.231,.235,0,7360576],[.161,.211,.212,0,7819582],[.227,.143,.149,-.018,8873040],[.246,.001,.001,-.031,10053977]],18),i.ball(6899509,0,.04,-.242,.078,.07,.078),i.stroke(10780775,[[-.122,.216,-.12],[-.052,.178,-.181],[.031,.125,-.217],[.032,.071,-.251]],.012,7);for(let n of nn)i.ball(8544847,.068*n,-.019,-.316,.052,.052,.142,ye(-.65,n*-.514,0)),i.stroke(10517600,[[0,.042,-.271],[n*.055,-.017,-.361],[n*.101,-.085,-.396]],.017,7);i.ball(4335138,0,-.221,.165,.081,.038,.063)}}function v2(i){i.lathe([[.293,.002,.002,0,2627605],[.299,.325,.259],[.363,.361,.279,0,5125161],[.62,.31,.25,0,4468004],[.708,.291,.216,0,4927783],[.86,.299,.25,0,4796712],[1.086,.328,.247,0,5650482],[1.226,.239,.208,0,5519921],[1.234,.001,.001]],14),i.ball(14929584,0,1.202,0,.22,.118,.201),i.bar(8144178,[0,.668,0],[0,.736,0],.305,.234,16).box(9987650,0,.707,.245,.085,.056,.022);for(let e of nn)i.stroke(4270366,[[e*.159,.908,.224],[e*.214,1.199,.11],[e*.2,1.217,-.111],[e*.168,.962,-.197]],.043,9).ball(12548919,e*.172,1.031,.217,.02)}function y2(i,e){let t=e?8413500:10906173;i.ball(t,0,0,0,.115,.099,.129);for(let n=0;n<4;n++)i.ball(e?9464641:t,(n-1.5)*.047,-.028,.097-.009*mx(n-2),.025,.047,.083,ye(.23,0,0),8);i.ball(t,.082,.032,.069,.043,.046,.079,ye(0,-.4,0))}function Qd(){let i=Ot(null,"Orange spear",e=>{e.bar(15169807,[0,0,-.916],[0,0,.76],.061,.061,10).bar(16751369,[0,0,-.816],[0,0,.776],.064,.064,10).bar(8338717,[0,0,.715],[0,0,.802],.067,.067),e.lathe([[.734,.001,.001,0,9010821],[.819,.157,.085,0,h2],[1.205,.002,.002,0,16184062]],4,ye(wn/2,0,0))},$d);return i.userData.pose=()=>{},i}function zo(i,e,t){return Ot(i,e,t)}function M2(i,e,t){let n=e?"ParkA":"Ranger",s=zo(i,n+" thigh",h=>h.ball(e?6898219:4008486,0,-.132,0,.124,.178,.129)),r=zo(i,n+" calf",h=>{h.ball(e?9853992:4533280,0,-.119,0,.114,.167,.12),e&&h.bar(11431465,[0,-.129,0],[0,-.065,0],.126,.126,10).bar(16036660,[0,-.11,0],[0,-.08,0],.13,.13,10)}),o=zo(i,n+" boot",h=>m2(h,e)),a=zo(i,n+" upper arm",h=>{h.ball(e?964328:15588049,0,-.142,0,e?.186:.13,.298,e?.188:.127,ye(),14)}),c=zo(i,n+" forearm",h=>{h.lathe([[-.326,.04,.04,0,e?616619:12691853],[-.269,e?.154:.113,e?.162:.117],[-.063,e?.171:.123,e?.177:.123,0,e?961505:15983824],[.039,e?.159:.113,e?.154:.109,0,e?635878:16114630],[.119,.023,.025]],12),e?(jd(h,0,-.234,0,.143,.145,.077,11),h.ball(765926,0,.013,0,.167,.133,.162,ye(),12)):h.bar(16309958,[0,-.249,0],[0,-.143,0],.134,.127,12)}),l=zo(i,n+" glove",h=>y2(h,e));return t===1&&(l.rotation.y=wn),{thigh:s,shin:r,shoe:o,arm:a,wrist:c,palm:l,s:t}}var cx=tt(0,-1,0);function ux(i,e,t,n,s,r,o){let a=n.clone().sub(t),c=Hn(.001,a.length());a.multiplyScalar(1/c),s.addScaledVector(a,-s.dot(a)).normalize();let l=(r*r-o*o+c*c)/(2*c),h=c2(Hn(0,r*r-l*l));i.position.copy(t),e.position.copy(t).addScaledVector(a,l).addScaledVector(s,h);let u=e.position.clone().sub(t);i.scale.y=u.length()/r,i.quaternion.setFromUnitVectors(cx,u.normalize()),u.subVectors(n,e.position),e.scale.y=u.length()/o,e.quaternion.setFromUnitVectors(cx,u.normalize())}var Ho=[[26,0,.06,0,.14,-.53,.82,.49,.51,.85,.31],[28,.58,.09,-.04,.168,.08,1.04,.62,.49,1.05,.38],[31,1.67,.122,-.08,.176,.49,1.041,.395,.698,1.184,.123],[36,2.587,.018,-.042,.04,.374,1.352,-.316,-.703,1.578,-.66],[42,2.683,.055,-.055,.11,.42,1.481,-.414,-.722,1.564,-.703],[46,2.76,.025,-.053,.08,.63,.979,.054,-.37,1.562,-.809],[50,.83,.11,-.041,.045,.153,.97,.61,.74,1.47,-.4],[54,.162,-.072,0,-.256,-1.093,1.325,.224,.536,1.448,.627],[59,.023,-.084,.039,-.292,-1.191,1.511,.105,.396,1.348,.71],[69,.007,.025,.005,-.139,-1.127,1.311,.095,.271,1.077,.814],[76,-.07,.202,-.038,.12,-.86,.899,.401,.21,.907,.772],[81,-.078,.243,-.117,.228,-.351,.648,.787,.149,.809,.793],[86,.077,.291,-.149,.199,-.103,.645,.799,.153,.687,.836],[97,.184,.461,-.196,.123,-.071,.62,.964,.081,.642,.968],[111,.232,.49,-.214,.129,-.05,.654,.931,.093,.683,.978],[115,-.049,-.296,-.038,-.312,-.07,.839,.706,.074,.831,.698],[120,-.182,-.62,.012,-.397,-.075,1.581,.411,.088,1.56,.409],[125,-.191,-.64,.01,-.411,-.074,1.793,.381,.085,1.772,.38],[131,-.188,-.571,.012,-.352,-.065,1.653,.462,.074,1.64,.451],[137,-.093,-.28,-.024,-.125,-.086,1.209,.61,.089,1.204,.63],[141,-.057,.119,-.104,.115,-.296,.947,.605,.28,.814,.626],[146,-.016,.16,-.14,.138,-.404,.973,.526,.414,.806,.54],[151,0,.072,0,.211,-.516,.678,.339,.506,.659,.224],[157,0,.01,0,.122,-.597,.563,.089,.598,.561,.073],[164,0,-.062,0,.04,-.471,.832,.553,.47,.824,.568]];function S2(i){let e=0;for(;e<Ho.length-2&&Ho[e+1][0]<i;)e++;let t=Ho[e],n=Ho[e+1],s=Ho[e-1]||t,r=Ho[e+2]||n,o=n[0]-t[0],a=_l((i-t[0])/o);function c(l,h,u,f){return(h[f]-l[f])*(u[f]-h[f])<=0?0:o*(u[f]-l[f])/(u[0]-l[0])}return t.map((l,h)=>l+(n[h]-l)*a*a*(3-2*a)+a*(1-a)*((1-a)*c(s,t,n,h)-a*c(t,n,r,h)))}function xx(i){let e=ti(null,i?"Fisher":"Watchman"),t=ti(e,"Centre of gravity"),n=Ot(t,i?"Hooded parka":"Overalls",i?x2:v2),s=i?Ot(t,"Swinging hem",g2,Xs,0,.787,0):null,r=Ot(n,i?"Fur hood":"Bandana",c=>_2(c,i),Xs,0,i?1.503:1.425,.038);i?n.scale.set(.975,1.056,.981):n.scale.set(1.036,1.014,1.045);let o=nn.map(c=>M2(t,i,c)),a=e.userData;return a.grip=ti(o[1].palm,"Rope anchor",0,.03,.025),i||(a.weapon=Qd(),o[0].palm.add(a.weapon)),a.pose=(c=0,l="idle",h=0)=>{var ie,q,j,V,ae,he,De,Me,pe;let u=a.motion,f=(ie=u==null?void 0:u.load)!=null?ie:+(l==="carry"),d=(q=u==null?void 0:u.speed)!=null?q:+(l==="run"||l==="carry"),p=(j=u==null?void 0:u.cast)!=null?j:l==="fish"?26+c%2.31*60:-1,y=bn(26,31,p)*(1-bn(138,157,p)),m=y?S2(p):null,g=(F,H)=>m?F+(m[H]-F)*y:F,_=(V=u==null?void 0:u.flinch)!=null?V:+(l==="hit"),S=l==="dead",x=(ae=u==null?void 0:u.drive)!=null?ae:d,b=(u==null?void 0:u.turn)||0,M=(u==null?void 0:u.dip)||0,E=(u==null?void 0:u.reach)||0,v=(he=u==null?void 0:u.phase)!=null?he:(c*60-836)*wn*.075+wn/2+h,w=pt(v),R=pt(3.83*c+h),I=(De=u==null?void 0:u.throw)!=null?De:+(l==="attack"),L=(Me=u==null?void 0:u.thrust)!=null?Me:I,U=d*(1-y),D=g(U*(.01+.082*w*w)*(1-.23*f)-.104*M-.027*E,3)+.016*R,O=(u==null?void 0:u.twist)||0,Y=f*(1-d)*.029;t.position.y=S?.336:D,t.rotation.z=S?1.52:U*.033*w-.078*b+((u==null?void 0:u.roll)||0);let X=m?m[1]*y/2.76:0;t.position.x=S?.65:-.035*X+.035*U*Vn(v)+.011*pt(c*2.13+h),n.rotation.x=g(x*(i?.191:.168)-.1*f-.398*_+.17*L+(i?.015:.031)+Y+.078*E+.12*(d-x)+.022*R,2),n.rotation.y=g(d*(i?.306:.232)*(1-.67*f)*pt(v+.31)-.29*L+.17*b+.053*pt(c*2.4+h)+O,1),n.rotation.z=U*.047*pt(v-.44)-.039*b-.062*E+.012*R,n.position.z=-.665*n.rotation.x,n.updateMatrix(),i&&(s.position.set(0,.739+.037*d,.006).applyMatrix4(n.matrix),s.rotation.set(.026+.185*x-.18*y,n.rotation.y-.41*U*w-.67*O-.23*b-.73*X,.156*U*pt(v-.56)+.059*b,"YXZ"),s.scale.set(.983+.069*d,.998+.011*R,1+.108*d)),r.rotation.set(g((i?.154:-.084)-.063*x-.034*f-.43*_+.012*R+.036*E,4),(-.68+.47*y)*n.rotation.y+.042*pt(c*1.96+h)+.069*b,.021*R-.083*_-.025*U*w+.037*b);for(let F of o){let H=F.s,ne=H*w,re=Xm(v,H,i?ct.stride:4.08),Q=y*.081*pt(wn*Hn(0,X))*(H===1?1:.32),me=U*re.lift,xe=(1-y)*(i?.019:.065)*H+y*(.231*H-.034),G=F.shoe.position.set((i?.158:.146)*H-t.position.x,.108-D+.255*me+Q,U*(re.z-.031)+(1-U)*xe);G.applyAxisAngle(lx,-t.rotation.z),i&&F.shoe.scale.set(1.041,1.035,1.01),F.shoe.rotation.set(U*re.pitch,H*.139+.51*X,H*me*.105-t.rotation.z);let ce=tt((i?.157:.132)*H,.643,0).applyMatrix4(n.matrix);ux(F.thigh,F.shin,ce,G,tt(H*.123,0,1),.338,.317);let fe=tt((i?.391:.313)*H,i?1.181:1.101,.009).applyMatrix4(n.matrix),ue=tt(H*((i?.61:.483)+.017*R),(i?.507:.596)+.023*R,.076+.045*pt(c*2.4+h+H)),ge=pt(v-.23)*H;if(ue.lerp(i?tt(H*(.505+.042*ge),.823-.178*ge+.077*ge*ge,.239-.424*ge):tt(H*.464,.892-.164*ge,.225-.41*ge),d),ue.lerp(tt(.449*H+.219*O,.911+.07*_+.014*ge*d-D+.057*((u==null?void 0:u.lift)||0)+.056*E,.536-.051*_-.262*H*O+.12*E),f),m&&ue.lerp(tt().fromArray(m,H===1?8:5),y),F.palm.rotation.set(i?m&&p<150?.07:(1-d)*1.093+.286*d-.672*f:.03,H===1?wn:0,.072*H,"YXZ"),!i&&H===-1){let Ue=c*60,Xe=(pe=a.ready)!=null?pe:h===1?0:Math.max(bn(896,911,Ue)*(1-bn(1365,1416,Ue)),bn(1952,1972,Ue)*(1-bn(2385,2424,Ue)),h===0||Math.abs(h-2.13)<.01?bn(2934,2950,Ue):0),je=Xe+(1-Xe)*I;ue.set(-.461+.085*L,1.043-.052*d*ne+je*.294+.11*I-.19*L+.023*R,.363-.052*d*ne-.258*je+.564*L-.08*I);let N=(1-Xe)*(-wn/2+.135*d+.053*d*ne)+Xe*(-.128+.112*d*ne)+.047*R;a.weapon.rotation.set(N,Xe*.078,0)}_&&ue.lerp(u?tt(.401*H,1.032,.537):tt(.721*H,1.206,.059),_),F.palm.position.copy(ue);let ke=tt(H*(i?.532:.247),-.465,-1.202);if(d>.01&&ke.lerp(tt(H*.81,-.299,-.566),d),f>.01&&ke.lerp(tt(H*.613,-1.162,-.531),f),ux(F.arm,F.wrist,fe,ue,ke,i?.368:.305,i?.395:.324),i){let Ue=ue.clone().sub(F.wrist.position).normalize();F.palm.quaternion.setFromUnitVectors(lx,Ue),F.palm.rotateZ(-H*(.711+.859*f)),F.palm.scale.setScalar(1-.179*f)}}},a.pose(),e}function _x(){return xx(!0)}function ep(){return xx(!1)}var vx=new Ie(1.29,1.26,.001),Yd=new Mt({vertexColors:!0,roughness:.82});Yd.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    float yellowPanel = smoothstep(.37,.75,min(diffuseColor.r,diffuseColor.g)-diffuseColor.b);
    totalEmissiveRadiance += diffuseColor.rgb*(.115+.30*yellowPanel);
  `)};function b2(i){let n=vx,s=16775936,r=5066326;for(let a of nn){let c=a*.128;i.ball((l,h)=>l.z>.46&&Math.sin(h*2.28)>.03?9077633:4207933,c,.085,.056,.115,.092,.193,ye(0,a*.099,0),8).lathe([[.062,.1,.101,0,4207933,c],[.283,.114,.107,0,3748920,c],[.292,.117,.108,0,16776186,c],[.353,.117,.109,0,16776186,c],[.361,.119,.118,0,2170154,c],[.633,.129,.138,0,1578529,c]],8)}i.lathe([[.508,.002,.002,0,11169792],[.515,.282,.242,0,15386371],[.637,.292,.254,0,s],[.837,.274,.217,0,n],[1.059,.307,.249,0,n],[1.158,.242,.213,0,16773157],[1.204,.006,.005]],10),i.stroke(8736025,[[-.128,.824,.214],[-.064,.882,.236],[.074,.882,.236],[.145,.824,.222]],.029,5,5).ball(5582370,0,.888,.247,.062,.026,.023,ye(),6).ball(n,.309,.909,.028,.124,.29,.128,ye(-.245,0,.083),8).ball(4207933,.335,.601,.118,.093,.143,.104,ye(),8).bar(6709088,[.334,.642,.102],[.328,.714,.069],.118,.111,8).lathe([[.997,.172,.166,.036,12104102],[1.034,.304,.297,.073,15458016],[1.122,.344,.319,.064,16776186],[1.199,.337,.302,.056,16776186],[1.255,.282,.248,.036,16776440],[1.291,.105,.095,.044,16776186]],12).ball(16762545,0,1.36,.115,.178,.168,.206,ye(),10).ball(16763572,0,1.352,.31,.033,.038,.046,ye(),6).ball(r,0,1.489,.028,.182,.14,.193,ye(),10);for(let a of nn)i.ball(2628643,a*.071,1.377,.31,.018,.022,.014,ye(),6).ball(Xd,a*.073,1.403,.31,.051,.015,.014,ye(0,.35*a,.138*a),6).ball(r,a*.139,1.46,.114,.068,.108,.115,ye(.33,0,a*.28),7);let o=[[-.132,1.48,.091,-.225,1.651,-.026,.112],[.011,1.49,.121,.087,1.716,-.015,.156],[.117,1.478,.095,.207,1.676,.012,.103],[-.067,1.491,.092,-.118,1.694,-.071,.133],[.048,1.473,-.034,.097,1.668,-.201,.13],[.001,1.518,.172,-.043,1.362,.297,.105],[.096,1.468,.092,.144,1.377,.25,.095]];for(let[a,c,l,h,u,f,d]of o){let p=tt(.85*a,1.498+.85*(c-1.49),.85*l),y=tt(.85*h,1.498+.85*(u-1.49),.85*f),m=p.distanceTo(y),g=.85*d;i.lathe([[0,g,g,0,r],[m*.56,g*.71,g*.7,0,5461339],[m,.002,.002,0,6185060]],6,gx(p,y),p)}}function yx(){let i=ti(null,"Guest"),e=Ot(i,"Yellow down jacket",b2,Yd),t=Ot(e,"Waving sleeve",n=>{n.ball(vx,0,-.181,0,.121,.278,.124,ye(),7).bar(6707021,[0,-.415,0],[0,-.346,0],.114,.12,7).ball(4273719,0,-.503,.034,.106,.119,.106,ye(),7).ball(5850170,.083,-.493,.074,.036,.059,.052,ye(),5);for(let s of[-.054,0,.054])n.ball(7034963,s,-.561,.086,.03,.039,.05,ye(),5)},Yd,-.27,1.088,.011);return i.userData.pose=(n=0,s=0,r=0)=>{let o=n*4.07+r,a=n*1.61+r*3.143,c=bn(.353,.851,pt(a));e.rotation.y=.102*pt(o*.622)+.013-.094*s,e.rotation.x=.059+.039*pt(o)+.095*s,e.scale.y=1+.013*pt(o)+.039*c,t.rotation.set((-.19-c*(2.49+.438*pt(n*14.23+r)))*(1-s)-1.95*s,.08+.14*s,-.127-c*.127+.12*pt(o))},i.userData.pose(),i}var Zd=class extends Mt{constructor(){super({vertexColors:!0,roughness:.94})}onBeforeCompile(e){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)}},hx=new Zd,Kd=class extends Mt{constructor(){super({side:dn})}onBeforeCompile(e){e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0076;"),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=vec3(.089,.082,.106)+emissive*.22;
#include <opaque_fragment>`)}},w2=new Kd;function T2(i){i.lathe([[-1.084,.003,.003,-.684,14737891],[-1.039,.181,.199,-.683,15658734],[-.967,.313,.322,-.697,15987699],[-.863,.394,.391,-.716,16185336],[-.704,.44,.438,-.723,16382714],[-.526,.431,.422,-.71,16316664],[-.328,.39,.391,-.702,16185337],[-.105,.376,.376,-.687,16119800],[.081,.393,.402,-.687,16250872],[.24,.424,.441,-.704,16316922],[.392,.426,.453,-.722,16514043],[.526,.4,.426,-.736,16448508],[.65,.361,.394,-.734,16448251],[.773,.329,.358,-.72,16382458],[.855,.302,.307,-.711,16185079],[.94,.274,.255,-.708,16053750],[1.012,.217,.202,-.709,15856371],[1.084,.104,.106,-.703,15592941],[1.122,.003,.003,-.7,15395562]],24,ye(wn/2)),i.ball(15658735,0,.703,-1.002,.062,.062,.109,ye(.32),10)}function E2(i){i.lathe([[-.311,.002,.002,.005,15658734],[-.239,.213,.195,.004,16119285],[-.151,.294,.262,.003,16316665],[-.047,.32,.284,.013,16645629],[.045,.309,.275,.014,16645629],[.159,.268,.235,.017,16579836],[.243,.218,.18,.027,16448251],[.302,.174,.144,.039,16250871],[.369,.162,.118,.051,16316664],[.434,.15,.1,.053,16382457],[.493,.13,.082,.052,16250871],[.525,.088,.06,.051,15198184],[.541,.003,.003,.054,14145495]],24,ye(wn/2));for(let e of nn){i.ball(15658735,e*.254,.17,-.037,.071,.106,.04,ye(-.31,e*.73,-e*.43),15).ball(11700108,e*.271,.191,-.019,.048,.072,.022,ye(-.26,e*.69,-e*.42),13).ball(8409686,e*.277,.183,-.012,.035,.046,.018,ye(-.32,e*.69,-e*.4),12).ball(16053492,e*.249,.118,.022,.059,.082,.067,ye(),11).ball(8944508,e*.162,.055,.254,.046,.031,.036,ye(0,e*.61,e*.23),12).ball(1052174,e*.156,.051,.269,.035,.029,.033,ye(0,e*.62,e*.28),13).ball(16316663,e*.149,.062,.297,.006).ball(16382457,e*.169,.106,.195,.103,.037,.061,ye(0,e*.54,e*.31),12).ball(16119285,e*.071,-.101,.41,.089,.068,.109,ye(),12).ball(6510424,e*.131,-.098,.446,.007).ball(6707288,e*.107,-.118,.485,.006).ball(6313045,e*.126,-.127,.462,.007).lathe([[-.234,.001,.001,0,16775399],[-.196,.019,.02],[-.142,.026,.031]],9,ye(),tt(e*.103,0,.418));for(let t of[.026,.064])i.lathe([[-.19,.01,.009,0,16775401],[-.163,.019,.017],[-.139,.019,.016]],8,ye(),tt(e*t,0,.448))}i.ball(1446934,0,-.043,.522,.089,.051,.043,ye(.34,0,0),17).ball(3747634,0,-.016,.537,.047,.012,.016).ball(3737878,0,-.163,.313,.148,.026,.16).ball(4720157,0,-.194,.244,.141,.103,.111)}function Mx(){let i=ti(null,"Polar bear"),e=ti(i,"Balance",0,.65,0),t=ti(e,"Shoulder girdle",0,-.65,0),n=Ot(t,"White coat",T2,hx),s=Ot(n,"Polar bear head",E2,Xs,0,.767,.847),r=Ot(s,"Lower jaw",h=>{h.ball(16185078,0,-.047,.135,.145,.073,.193,ye(),14).ball(5770790,0,-.004,.135,.122,.048,.163,ye(),13).ball(13056084,0,.019,.154,.086,.027,.111);for(let u of nn)h.lathe([[.018,.02,.017,0,16118758],[.078,.001,.001]],7,ye(),tt(u*.091,0,.217))},Xs,0,-.174,.151);i.userData.mouth=ti(s,"Bite",0,-.216,.357);let o=[];for(let h of nn)for(let u of nn){let f=u===1,d=Ot(t,f?"Foreleg":"Haunch",m=>{let g=f?-.067:.058,_=f?1:1.095;m.lathe([[-.463,.012,.012,g,15527150],[-.435,.112,.119,g,15790321],[-.371,.17,.175,g,15987700],[-.305,.189,.207,g*.88,16053493],[-.185,.212,.238*_,g*.64,16119286],[-.065,.222,.265*_,g*.29,16316664],[.065,.215,.258*_,0,16316664],[.161,.177,.209*_,.007,16316664],[.238,.109,.133*_,.014,16316664],[.275,.017,.021,.012,16316664]],18)},Xs,.264*h,.72,f?.468:-.639),p=Ot(d,f?"Forearm":"Hock",m=>{m.lathe([[-.357,.001,.001,.018,14803682],[-.322,.117,.123,.015,15856114],[-.224,.144,.147,.003,15987700],[-.11,.156,.162,f?-.011:-.024,16053493],[-.029,.17,.173,-.009,16185079],[.048,.168,.172,0,16185079],[.117,.123,.125,0,16185079],[.151,.002,.002,0,16185079]],16)},Xs,0,-.344,f?-.061:.055),y=Ot(p,"Bear paw",m=>{m.ball(16053492,0,.009,.042,.15,.12,.18,ye(.19,0,0),16).ball(7958125,0,-.107,.059,.079,.011,.077);for(let g=-2;g<=2;g++){let _=g*.048,S=.154-g*g*.012;m.ball(15921907,_,-.035,S,.05,.064,.076,ye(),9).ball(3550513,_*1.06,-.066,S+.053,.014,.017,.035,ye(.19,0,0),8).ball(6903392,_,-.096,S-.002,.018,.011,.019,ye(),7)}},Xs,0,-.283,.002);o.push({limb:d,shank:p,paw:y,s:h,k:u})}let a=[];i.traverse(h=>{h.isMesh&&(h.material=hx,a.push(h))});for(let h of a){let u=new Ye(h.geometry,w2);u.name="Bear silhouette",u.castShadow=u.receiveShadow=!1,h.add(u)}let c=tt(),l=(h,u,f,d)=>{c.set(u,f,d);for(let p=h;p!==i;p=p.parent)c.multiply(p.scale).applyQuaternion(p.quaternion).add(p.position);return c.y};return i.userData.pose=(h=0,u="idle",f=0,d=0,p=-1,y="h",m=0)=>{let g=u==="attack",_=u==="carry",S=_l(d),x=f%2===0,b=p>=0?p:u==="dead"?.6:0,M=p>=0||u==="dead"||u==="hit",E=M?bn(-.037,.053,b):0,v=y==="v"&&(f===6||f===8),w=!v&&(f===6||f===8||f===11),R=f===4||w,I=f===1||f===3||f===7||f===10||f===12?-1:1,L=M?bn(0,.094,b)*(1-bn(.095,.333,b)):0,U=M?bn(.112,.392,b):0,D=M?bn(.239,.461,b):0,O=M?pt(_l((b-.206)/.317)*wn):0,Y=v?bn(.052,.389,b):0,X=g?.17*pt(wn*S)*(1-E):0,ie=_?.27*pt(wn*S):0,q=(u==="idle"?0:1-S)*(1-E),j=m*vl/2.19+f*.81,V=Vn(j),ae=pt(j),he=.93,De=q*he*V,Me=-(x?1.237:1.214)*S,pe=g?Hn(bn(.12,.68,S),.49*X):0;e.rotation.order="YXZ",e.rotation.x=Me-.121*X+.036*q*ae+.215*L+.118*U-.063*D,e.rotation.y=.033*q*ae+(w?-.094:.109)*L*I,e.rotation.z=.033*q*ae+I*(R?w?-.37*L+.153*U+.31*D:.29*E+.36*U-.12*D:1.49*U+.176*O+.156*L),v&&(e.rotation.z=.34*E+1.23*Y+.17*O,e.rotation.y-=.19*L+(f===6?.905:1.036)*Y,e.rotation.x+=.08*Y),e.position.x=-.291*Y,e.position.z=-.191*Y,e.position.y=.651+.64*pt(-Me)+.022*S+.755*X-.076*ie+q*(.037+.073*he*Hn(0,V))+.175*L-(R?.173:.143)*U+.048*O,n.scale.set(1.05+.064*S+.057*E,1.002+.013*S,1+.063*De+.043*X-.038*E),n.position.y=.008*pt(h*4.28+f)-.042*U,n.rotation.set(.036*q*ae-.006*S+.034*L,-.041*I*U,.018*De),s.position.set(0,.712+.029*S-.016*_-.088*U,.856+.071*S+.029*X);let F=x?-.217*S:.137*S;s.rotation.set(.126+.062*q*pt(j-.41)+(x?.116:.611)*S-.187*X+.025*_+.155*U-.161*O,F+.045*Vn(h*2.34+f)-I*.144*U+.062*L,.032*ae-.055*U+.123*S*(x?0:1)),r.rotation.x=.014+pe*(x?1.06:.163)+(_?.22:0)+.104*U+.117*L;let H=10;for(let{limb:ne,shank:re,paw:Q,s:me,k:xe}of o){let G=xe===1,ce=me===1,fe=G&&x?S:0,ue=j+(ce?-.17:.34)+(G?.714:-.12),ge=Vn(ue)*he,ke=pt(ue),Ue=Hn(0,ge),Xe=G?.581:1.465,je=G?x?.701:1.22:x?1.157:.775,N=G?.307-.799*ge:-.105+.89*ge,mt=G?-.57-.394*Hn(0,-ge):.591+.158*Hn(0,ge),st=G?.23:-.236,C=st+(N-st)*q,T=G?-.474:.496;T+=(mt-T)*q,C+=(Xe-C)*X,T+=((G?-.78:.201)-T)*X,C+=(je-C)*S,T+=((G?-.651:.234)-T)*S,C+=((w?G?-.936:ce?.78:-.468:f===4?G?1.17:.483:f===5?G?.068:-.031:f===7||f===10?G?.4:.43:G?-.728:.563)-C)*E+(.31*L+.178*O)*me,T+=((G?-.49:.659)-T)*E,v&&(C+=(G?.28:me===1?.09:.86)*L,C+=(G?.587:-.838)*Y,T+=(G?.246:-.186)*Y);let ee=w?G?.21:.612-.449*D:f===4?G?.88:.786:f===1||f===3||f===5?(G?.344:.676)*(1-.987*U):.22,_e=(G?.085:.078)+S*(G?x?1.067:.791:.102)+(G?.678:.131)*X+ee*E+.113*L+q*(G?.133:.204);ne.rotation.set(C,0,me*(_e+(v&&!G?.208*L:0))),ne.scale.set(G?1.06:1.083,1+.087*X+.072*Ue*q,1.048),ne.position.set(me*((G?.292:.276)+.055*S+.055*X+.034*q),.748-.087*ie+.025*S-.087*q*ge*ge-.039*E,(G?.443:-.631)+(G?.047:-.078)*De+(G?.043:-.099)*X),re.rotation.set(T,.073*me*L,-me*(.758*fe+.077*X+.16*E));let ve=G?0:1.175*X+1.296*Ue*q;Q.scale.set(1.044,1.06,1.146),Q.rotation.set(-(C+T+Me)*.872+.193*q*Hn(0,-ke)+ve+(G?.421:.023)*S+.322*E+(G?.387:0)*X,0,-.068*me*q*ke-.162*me*E),H=xl(H,l(Q,0,-.116,.032),l(Q,0,-.089,.196)),M&&(H=xl(H,l(Q,.142,0,.042),l(Q,-.142,0,.042),l(Q,0,.116,.023),l(Q,0,.012,-.127)))}if(M)e.position.y+=Hn(0,xl(.265,-.03-H));else{let ne=he*q*Hn(0,Vn(j-.15))**2*.106;e.position.y+=Hn(-.141,xl(.141,ne-H))*(1-X)*(1-.42*ie)}},i.userData.grab=(h,u)=>{e.position.y+=.138*u,i.updateMatrixWorld(!0);let f=new P(1,0,0).applyQuaternion(i.quaternion);for(let{limb:d,shank:p,paw:y,s:m,k:g}of o){if(g!==1)continue;let _=h.clone().addScaledVector(f,m*.226),S=d.getWorldPosition(tt()),x=_.distanceTo(S),b=[d,p].map(E=>E.quaternion.clone());for(let E=0;E<5;E++)for(let v of[p,d]){let w=v.getWorldPosition(tt()),R=v.parent.getWorldQuaternion(new Yt).invert(),I=y.getWorldPosition(tt()).sub(w).applyQuaternion(R).normalize(),L=_.clone().sub(w).applyQuaternion(R).normalize(),U=new Yt().setFromUnitVectors(I,L);v.quaternion.premultiply(U),v.updateMatrixWorld(!0)}let M=u*(.95-.27*bn(.84,1.4,x));d.quaternion.slerp(b[0],1-M),p.quaternion.slerp(b[1],1-M),y.rotation.x*=1-M*.62}i.updateMatrixWorld(!0)},i.userData.pose(),i}var gl=[[0,16775925],[.265,16579317],[.47,15856879],[.52,13036763],[.58,4450237],[.655,825529],[.731,1908677],[.83,1050265],[1,721746]],Jd={value:0};function Sx(i){let e=$d.clone();return e.roughness=i?.345:.282,e.metalness=.02,i&&(e.defines={...e.defines,SUBMERGED_TUNA:1}),e.onBeforeCompile=t=>{t.uniforms.fishClock=Jd,t.vertexShader=`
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
        #include <opaque_fragment>`)},e}var fx=Sx(!1),A2=Sx(!0);function R2(i){for(let e=1;e<gl.length;e++){let[t,n]=gl[e-1],[s,r]=gl[e];if(i<=s)return Cr(n).clone().lerp(Cr(r),_l((i-t)/(s-t)))}return Cr(gl[gl.length-1][1])}function Rr(i,e,t,n,s,r=0){let o=e.map(([f,d])=>new le(f,d)),a=li.triangulateShape(o,[]),c=o.length,l=[],h=[];for(let f of nn)for(let d of o)l.push(r+f*s,d.x,d.y);for(let[f,d,p]of a)h.push(f,p,d,c+f,c+d,c+p);for(let f=0;f<c;f++){let d=(f+1)%c;h.push(f,d,c+d,f,c+d,c+f)}let u=new it;u.setAttribute("position",new Ze(l,3)),u.setIndex(h),u.computeVertexNormals(),i.stamp(u,(f,d)=>d%c===0?t:n)}function dx(i){let e=[[-.526,.022,.037,.009],[-.475,.028,.047,.013],[-.408,.04,.064,.017],[-.281,.063,.103,.015],[-.112,.102,.152,.017],[-.028,.117,.177,.018],[.065,.133,.201,.016],[.167,.144,.216,.009],[.263,.149,.221,.004],[.353,.146,.218,.001],[.429,.139,.205,0],[.502,.124,.181,0],[.595,.105,.145,.004],[.661,.079,.108,.011],[.723,.059,.072,.013],[.771,.038,.039,.015],[.809,.017,.014,.011],[.819,.002,.002,.01]];i.lathe(e.map(([t,n,s,r])=>[t,n,s,-r,(o,a)=>{let c=.5-.5*Vn(vl*a/24),l=R2(c);return t>.453&&l.lerp(Cr(c>.58?8614786:13944e3),.78*(t-.45)/.367),t<-.275&&l.lerp(Cr(3308433),.74*(-t-.28)/.25),l}]),24,ye(wn/2));for(let t of nn)i.ball(11445667,t*.099,.035,.605,.013,.058,.056,ye(0,t*.31,0),10).ball(5325141,t*.112,.035,.604,.016,.039,.038,ye(0,t*.25,0),10).ball(1248546,t*.121,.036,.608,.012,.028,.027,ye(),8).ball(15399423,t*.133,.047,.614,.005,.007,.007,ye(),6),i.stroke(10262161,[[t*.099,.139,.422],[t*.14,.028,.427],[t*.117,-.087,.395],[t*.051,-.176,.413]],.0037,7,4),Rr(i,[[.017,.319],[.031,.263],[.027,.193],[-.006,.053],[-.042,-.068],[-.047,.106],[-.034,.263]],4809106,9411256,.009,.149*t),i.stroke(2241133,[[t*.159,.024,.269],[t*.159,.019,.154],[t*.156,-.031,-.055]],.006,6,4),i.bar(15055958,[t*.158,-.035,.074],[t*.158,-.041,-.058],.006,.006,4),i.stroke(13238271,[[t*.053,-.006,-.331],[t*.097,-.013,-.109],[t*.152,-.01,.233]],.004,6,4);i.ball(14340547,0,-.063,.714,.051,.024,.094,ye(.106,0,0),10).ball(2429993,0,-.033,.739,.054,.018,.069,ye(.36,0,0),8),Rr(i,[[.195,.42],[.283,.324],[.357,.205],[.343,.176],[.308,.164],[.251,.108],[.19,.078]],13618912,8884913,.016),Rr(i,[[.165,.054],[.275,-.111],[.279,-.154],[.241,-.108],[.146,-.104]],9409405,2504295,.009),Rr(i,[[-.145,.018],[-.271,-.1],[-.25,-.024],[-.218,.063],[-.166,.141]],14600544,5464458,.009),Rr(i,[[-.181,.408],[-.337,.322],[-.27,.293],[-.175,.246]],14342870,11118232,.008);for(let t of nn)for(let n=0;n<7;n++){let s=-.145-.045*n,r=.146-.0146*n+t*.013;Rr(i,[[t*r,s],[t*(r+.026),s-.039],[t*(r-.018),s-.033]],14067013,2503518,.005)}}function px(i){i.lathe([[-.118,.024,.032,-.006,799580],[-.048,.031,.036,-.007,1341330],[.025,.037,.042,-.007,4100494]],8,ye(wn/2));for(let e of nn)Rr(i,[[e*.027,.014],[e*.101,-.016],[e*.158,-.048],[e*.215,-.106],[e*.261,-.179],[e*.283,-.248],[e*.261,-.239],[e*.203,-.189],[e*.145,-.148],[e*.072,-.117],[0,-.108],[-e*.013,-.039]],2066840,1057866,.015),i.stroke(2576489,[[0,0,-.047],[0,e*.119,-.064],[0,e*.219,-.138],[0,e*.277,-.229]],.007,7,5)}var bx=new Mt({color:463161,roughness:.9,emissive:329761,side:dn});bx.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=normal*.0122;`)};function oh(i=0){let e=i>0;if(e){let r=ti(null,"Swimming bluefin"),o=Ot(r,"Flexing torso and caudal fork",a=>{dx(a);let c=a.p.length;px(a);for(let l=c+2;l<a.p.length;l+=3)a.p[l]-=.51},A2);return o.geometry.setAttribute("swimStroke",new Ei(new Float32Array(i*3),3).setUsage(Ln)),r.userData.pose=(a=0,c="run",l=0)=>{Jd.value=a,o.rotation.z=.079*Vn(.478*l),o.rotation.y=.029*pt(l+1.47)},r}let t=ti(null,"Bluefin"),n=Ot(t,"Tuna",dx,fx),s=Ot(n,"Caudal fin",px,fx,0,0,-.51);if(!e)for(let r of[n,s]){let o=new Ye(r.geometry,bx);o.name=r.name+" \u2022 contour",r.add(o)}return t.userData.pose=(r=0,o="idle",a=0)=>{Jd.value=r;let c=(12.4+1.65*Vn(a*7.123))*r+a*3.7,l=o==="run"||o==="fish";n.rotation.y=l?.068*pt(c):0,n.rotation.z=l?.134*Vn(c*.48):0,s.rotation.y=l?.55*pt(c-1.27):0},t}function C2(i){let e=new hi;e.moveTo(.131,.31),e.bezierCurveTo(.284,.27,.332,.072,.321,-.043),e.bezierCurveTo(.299,-.387,-.297,-.387,-.32,-.016),e.bezierCurveTo(-.337,.158,-.242,.306,-.148,.304),e.bezierCurveTo(-.064,.312,-.063,.272,-.114,.16),e.bezierCurveTo(-.205,-.046,.19,-.06,.095,.157),e.bezierCurveTo(.05,.253,.049,.3,.131,.31);let t=(n,s,r,o,a=.005)=>{let c=new Bs(e,{depth:r,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:5});i.stamp(c,n,tt(0,s,0),tt(o,o,1),ye(-wn/2))};t(2692908,-.078,.132,1.045,.009),t(2602474,-.055,.086,1.079,.007),t(16774623,.057,.006,.984,.003),t(16736276,.065,.005,.849,.002);for(let n of nn)i.stroke(16767923,[[n*.138,.074,-.22],[n*.205,.074,-.108],[n*.209,.074,.045],[n*.169,.074,.156]],.006,9,4).stroke(16769734,[[n*.043,.074,-.032],[n*.156,.074,-.029],[n*.272,.074,-.047]],.006,6,4).stroke(16489316,[[n*.094,.074,-.199],[n*.111,.074,-.091],[n*.079,.074,-.061]],.007,6,4);i.ball(16773867,0,.074,.067,.039,.008,.041,ye(),10).bar(16771798,[0,.073,.067],[0,.073,.256],.007,.007,5)}function Tx(){let i=Ot(null,"Salmon slice",C2,$d);return i.userData.pose=()=>{},i}function I2(i){i.lathe([[-.059,.001,.001,0,26642],[-.059,.215,.124,0,33301],[-.048,.23,.134,0,41472],[.042,.23,.134,0,4520192],[.059,.218,.122,0,3600389],[.06,.201,.106,0,8388352],[.06,.191,.101,0,12975881],[.061,.001,.001,0,13041408]],16,ye(),tt(),.21),i.ball(16580571,0,.061,0,.093,.005,.093);for(let e of nn)i.ball(16580489,.145*e,.062,0,.021,.006,.021,ye(),8);i.stroke(45840,[[.044,.068,-.045],[.014,.068,-.055],[-.039,.068,-.044],[-.038,.068,-.014],[.033,.068,.012],[.04,.068,.042],[.002,.068,.056],[-.046,.068,.044]],.012,14,5).bar(300544,[0,.068,-.08],[0,.068,.081],.007,.007,6)}function Ex(){let i=Ot(null,"Banknotes",I2,u2);return i.userData.pose=()=>{},i}var{PI:qs,sin:Tn,cos:yl,max:Ax,min:P2}=Math,Ml=qs*2,Dn=(i=0,e=0,t=0)=>new P(i,e,t),tp=i=>P2(1,Ax(0,i)),cn=(i,e,t)=>(t=tp((t-i)/(e-i)),t*t*(3-2*t)),Sl=(i,e,t)=>i+(e-i)*t,Ir=i=>{let e=Tn(76.27*i+7.343)*27418.6273;return e-Math.floor(e)};function L2(i){let e=new it,t=5,n=[],s=[],r=[],o=new Ie(16768648),a=new Ie(12810289),c=new Ie,l=0;function h(w,R,I,L){let U=[],D=I>0;for(let O=0;O<=w;O++){let Y=D?O*Ml/w:L;U.push({x:yl(Y),z:Tn(Y),d:D?I:O/w,p:Dn()});let X=l+O*t;for(let ie=0;ie<t;ie++){let q=X+ie,j=X+(ie+1)%t;O<w&&s.push(q,j,q+t,j,j+t,q+t),c.copy(a).lerp(o,.413+.359*yl(2.522*O+Ml*ie/t)),r.push(c.r,c.g,c.b)}}n.push({n:w,rad:R,closed:D,points:U}),l+=t*(w+1)}for(let w=1;w<=5;w++)h(20+12*w,w===5?.026:.019,w*.2,0);for(let w=0;w<8;w++)h(24,.021,0,w*qs/4);h(36,.011,0,0);let u=[new ft(new Float32Array(l*3),3),new ft(new Float32Array(l*3),3)];for(let w of u)w.setUsage(Ln);e.setAttribute("position",u[0]),e.setAttribute("normal",u[1]),e.setAttribute("color",new Ze(r,3)),e.setIndex(s);let f=new Mt({vertexColors:!0,roughness:.73,emissive:6896905,side:Vt}),d=new Ye(e,f);d.name="Braided casting net",d.frustumCulled=!1,d.receiveShadow=!0,i.add(d);let p=new Ye(new Ri(.174,.169,.115,18),new Mt({color:16167752,roughness:.65}));p.name="Cork",p.castShadow=!0,i.add(p);let y=Dn(),m=Dn(),g=Dn(),_=Dn(),S=Dn(0,1,0),x=Dn(1,0,0),b=[],M=[];for(let w=0;w<t;w++)b.push(yl(Ml*w/t)),M.push(Tn(Ml*w/t));let E=new Yt,v=new Fn(0,0,0,"YXZ");return(w,R,I,L,U,D,O,Y,X)=>{E.setFromEuler(v.set(U,L,0,"YXZ")),p.position.copy(I),p.quaternion.copy(E),p.scale.setScalar(X),p.visible=X>.13,d.castShadow=I.y>.2;let ie=0;for(let q=0;q<n.length;q++){let{n:j,rad:V,closed:ae,points:he}=n[q],De=q===n.length-1;for(let{x:Me,z:pe,d:F,p:H}of he)if(De){H.copy(R).lerp(I,F);let ne=Tn(qs*F)*(1-cn(.427,.85,w));H.y+=ne*(.204*Tn(7*w+3*F)+.095),H.x+=ne*.15*Tn(8*F-4*w)}else{let ne=Sl(F,Tn(F*2.67),Y)*D,re=Sl(O*Tn(F*1.54),-.758*(1-yl(F*2.49)),Y),Q=.044*Tn(6.5*Me+5*pe+w*19)*Tn(4.2*F)*cn(.446,.695,w)*(1-cn(1.21,1.407,w));H.set(Me*ne,re+Q,pe*ne).applyQuaternion(E).add(I)}for(let Me=0;Me<=j;Me++){let pe=he[Me].p,F=Me?Me-1:ae?j-1:0,H=Me<j?Me+1:ae?1:j;g.subVectors(he[H].p,he[F].p).normalize(),De?y.crossVectors(g,Math.abs(g.y)>.98?x:S).normalize():ae?y.set(he[Me].x,0,he[Me].z).applyQuaternion(E):y.set(-he[Me].z,0,he[Me].x).applyQuaternion(E),m.crossVectors(g,y).normalize(),y.crossVectors(m,g).normalize();for(let ne=0;ne<t;ne++,ie++){_.copy(y).multiplyScalar(b[ne]).addScaledVector(m,M[ne]);let re=V*X;u[0].setXYZ(ie,pe.x+_.x*re,pe.y+_.y*re,pe.z+_.z*re),u[1].setXYZ(ie,_.x,_.y,_.z)}}}for(let q of u)q.needsUpdate=!0}}var np=`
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
`;function D2(i,e){let t=new wt({uniforms:{clock:e},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:np+`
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
      }`}),n=new Ye(new Vi(2.94,80),t);n.rotation.x=-qs/2,n.renderOrder=3,n.name="Surface vortex",i.add(n)}function N2(i,e){let t=new wt({uniforms:{clock:e},transparent:!0,depthWrite:!1,side:Vt,vertexShader:np+`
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
      }`,fragmentShader:np+`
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
      }`}),n=new Ye(new Mn(1,1,256,5),t);n.name="Breaking water",n.frustumCulled=!1,n.renderOrder=4,i.add(n)}function ip(i){let e=new Za({color:14875135,emissive:7976156,shininess:60,transparent:!0,depthWrite:!1,opacity:.68}),t=174,n=new Ai(new hs(1,6,4),e,t);n.name="Ballistic droplets",n.frustumCulled=!1,n.renderOrder=5,n.instanceMatrix.setUsage(Ln),i.add(n);let s=new bt,r=Dn(0,1,0),o=Dn(),a=[];for(let c=0;c<t;c++){let l=Ml*Ir(c+4);a.push({x:yl(l),z:Tn(l),start:Ir(c+21)*.271,flight:.49+Ir(c+811)*.478,height:.54+Ir(c+87)*1.726,dist:.41+Ir(c+63)*1.291,r:.021+.093*Math.pow(Ir(c+317),2.36),side:(Ir(c+453)-.5)*.563})}return c=>{n.count=0;for(let l of a)for(let h=0;h<2;h++){let u=(c-(h?1.363:.469)-l.start*.574)/(l.flight*(h?.901:.851));if(u<0||u>1)continue;let f=h?1:.744,d=(.726+l.dist*u)*f,p=l.side*u,y=l.r*f*Math.pow(4*u*(1-u),.515),m=1+Math.pow(1-2*u,2)*2.237;s.position.set(d*l.x+p*l.z,f*l.height*4*u*(1-u),d*l.z-p*l.x),o.set(f*l.dist*l.x+l.side*l.z,f*l.height*4*(1-2*u),f*l.dist*l.z-l.side*l.x),s.quaternion.setFromUnitVectors(r,o.normalize()),s.scale.set(y/Math.sqrt(m),y*m,y/Math.sqrt(m)),s.updateMatrix(),n.setMatrixAt(n.count++,s.matrix)}n.instanceMatrix.needsUpdate=!0}}var U2=[.68];function Rx(i){let e=new Xt,t=new Xt,n=new Xt;e.name="Fishing",t.name="Net and line",n.name="Splash",e.add(t,n),i.add(e),e.visible=!1;let s={value:0},r=L2(t),o=ip(n);D2(n,s),N2(n,s);let a=Dn(),c=Dn(),l=Dn(),h=Dn(),u=Dn(),f=Dn();return function(p,y,m,g=0){let _=U2.find(Y=>p>=Y-.25&&p<Y+2.681);if(e.visible=_!==void 0,!e.visible)return;let S=p-_;if(s.value=S,n.visible=S>.44,t.visible=S<1.72,n.visible&&(n.position.copy(m),n.position.y=Ax(.039,m.y),o(S)),!t.visible)return;y.updateWorldMatrix(!0,!1),y.getWorldPosition(c),y.userData.grip?y.userData.grip.getWorldPosition(a):a.set(.164,1.166,.478).applyMatrix4(y.matrixWorld);let x=tp((S-.202)/.268),b=cn(.407,.534,S),M=cn(.526,1.217,S),E=cn(.522,1.307,S)*(1-cn(1.538,1.787,S)),v=tp((S-1.255)/.423),w=cn(1.48,1.72,S),R=cn(-.25,-.14,S)*(1-cn(1.59,1.72,S));h.set(Sl(.238,1.079,cn(-.075,.086,S)),1.191,Sl(-.733,.174,cn(-.02,.121,S))).applyMatrix4(y.matrixWorld),u.set(-.258,1.425,1.165).applyMatrix4(y.matrixWorld),l.copy(h).lerp(u,cn(.105,.214,S)).lerp(m,x),l.x-=.244*Tn(qs*x),l.y+=Tn(qs*x)*1.132+.019*b+.176*M,v>0&&(f.set(0,2.99,.912).applyMatrix4(y.matrixWorld),l.lerp(f,cn(0,1,v)),l.y+=1.48*Tn(qs*v));let I=Math.atan2(m.x-c.x,m.z-c.z)+1.89*(1-cn(.024,.199,S))+.327*Tn(S*4.14)-.892*(1-cn(.294,.51,S)),L=Sl(-.96,-.094,cn(.281,.493,S))*(1-b)+v*.934,U=(.543+1.43*cn(.206,.47,S)-.77*M+.67*w)*(.243+.757*R),D=.165+.07*Tn(qs*x)-.412*cn(.492,.696,S)-.15*M+.598*w,O=1-g;if(g&&l.lerp(a,g),r(S,a,l,I,L,U*O,D*O,E*O,R*O),!g&&S>.47&&S<1.5)return l}}var{PI:Tl,sin:di,cos:bl}=Math,uh=Tl/2,Cx=[-1,1],Pr=5286209,ah=8898890,Ys=3505722,F2=1726517,lh=16768131,Ix=1581352,O2=16775645,sp=(i,e,t)=>new P(i,e,t),ch=ye(uh),wl=new Mt({vertexColors:!0,roughness:.8,flatShading:!0});function B2(i){let e=ti(i,"Crocodile"),t=Ot(e,"Croc \u2022 snout",c=>{c.lathe([[-.37,.09,.06,-.11,Ys],[-.12,.47,.23,-.16,Pr],[.32,.49,.245,-.17,ah],[.62,.36,.13,-.095,Pr],[1.31,.365,.142,-.11,ah],[1.43,.292,.119,-.09,ah],[1.44,.001,.001,-.09,Pr]],8,ch,void 0,.52);let l=new Ua(1,1,4);for(let h of Cx){let u=ye(-.45,h*.64,h*.22);c.box(F2,h*.342,.338,.235,.304,.19,.253,u),c.box(16761405,h*.391,.349,.292,.245,.132,.156,u),c.box(Ix,h*.415,.374,.321,.092,.142,.148,u),c.box(Ix,h*.19,.244,1.252,.096,.042,.143,ye(0,h*.26));for(let f=0;f<3;f++)c.stamp(l,O2,sp(h*(f?.33:.404),-.064,.464+f*.4),sp(.084,f===1?.16:.218,.105),ye(Tl,Tl/4))}},wl),n=Ot(e,"Croc \u2022 jaw",c=>{c.lathe([[-.16,.35,.102,.12,Ys],[.28,.47,.115,.148,lh],[.63,.356,.086,.135,lh],[1.32,.337,.085,.12,lh],[1.39,.004,.004,.103,lh]],8,ch,void 0,.52),c.box(9973299,0,-.043,.75,.56,.049,1.09),c.box(15757410,0,-.011,.69,.36,.049,.78)},wl),s=Ot(e,"Croc \u2022 back",c=>{c.lathe([[-1.69,.28,.246,0,Ys],[-1.14,.512,.35,0,Pr],[-.62,.555,.37,0,Pr],[-.18,.456,.312,0,ah],[.13,.31,.23,0,Ys]],8,ch,void 0,.77);for(let l=0;l<3;l++)c.box(Ys,0,.34-.032*l*l,-.438-.412*l,.56-.082*l,.21,.244,ye(-.32))},wl),r=[];for(let c of Cx)for(let l of[!0,!1]){let h=Ot(s,"Croc \u2022 paddle "+c,u=>{u.box(Pr,c*.158,-.014,-.046,.443,.175,.208,ye(0,.33*c)),u.box(Ys,c*.32,-.052,-.208,.19,.126,.338,ye(0,-.27*c))},wl,c*.398,-.039,l?-.41:-1.28);r.push([h,c*(l?1:-1)])}let o=[],a=s;for(let c=0;c<4;c++){let l=.345-.08*c;a=Ot(a,"Croc \u2022 tail "+c,h=>{h.lathe([[-.447,l-.08,l-.08,0,Ys],[.086,l,l*.88,0,Pr]],6,ch),c<2&&h.box(Ys,0,l*.64,-.168,1.12*l,.15,.206,ye(-.31))},wl,0,0,c?-.39:-1.53),o.push(a)}return{root:e,upper:t,lower:n,back:s,legs:r,tail:o}}function Px(i,e){let{root:t,upper:n,lower:s,back:r,legs:o,tail:a}=B2(i),c=ti(i,"Crocodile \u2022 spray"),l=ip(c),h=Array.from({length:3},()=>{let f=new Ye(new qa(.94,1,24),new It({color:13828095,transparent:!0,depthWrite:!1}));return f.renderOrder=2,i.add(f),f}),u=sp();return(f,d)=>{let p=f-e.mealAt,y=f-e.snap,m=Fe((f-e.at)/.28)*(1-Fe((y-.06)/.57)),g=Fe((y+.48)/.35)*(1-Fe((y-.075)/.53)),_=di(Tl*Fe((y+.31)/.54)),S=Fe(p/.2)*(1-Fe((p-.43)/.28)),x=g*(1-Fe((y+.084)/.103))+.63*S*(1-Fe((p-.192)/.128)),b=e.beat,M=1-.68*g;t.position.set(e.x,.088+.024*di(f*3.4)+.23*g+.34*_+.196*S,e.z),t.rotation.set(-.18*_-.093*S,e.yaw+.044*di(b)*M,.029*bl(b),"YXZ"),n.rotation.x=-.022-.8*x,s.rotation.x=.018+.226*x,r.rotation.set(-.18*g,.138*di(b-1)*M,0);for(let[v,w]of o)v.rotation.y=.43*w*di(b*.63)-.16*w*m,v.rotation.x=-.25+.35*w*bl(b*.63);if(a.forEach((v,w)=>v.rotation.y=(.24+.046*w)*di(b-.81*w-1.86)*M),e.prey){let v=e.prey,w=Fe(p/.235),R=Fe((p-.43)/.266);t.localToWorld(u.set(0,.058+.26*x,1.11-.91*R)),u.set(Gt(v.x,u.x,w),Gt(-v.depth,u.y,w)+.33*di(Tl*w),Gt(v.z-et.cut,u.z,w)),d.put(u,er(v.yaw,e.yaw+uh,w)+.21*di(31*p),v.size*(1+.29*w)*(1-R),uh*w+.28*di(34*p))}h.forEach((v,w)=>{let R=(f*1.26+w/3)%1,I=.51+R*(1+.68*m);v.position.set(e.x-di(e.yaw)*I,.042,e.z-bl(e.yaw)*I),v.rotation.set(-uh,e.yaw,0,"YXZ"),v.scale.set(.44+R*.64,.96+R*(.77+.92*m),1),v.material.opacity=(.46+.35*m)*(1-R)*(1-g)});let E=y>=-.312&&y<.57;c.visible=E||p<.75,c.visible&&(c.scale.setScalar(E?.92:.43),E?c.position.set(e.aim[0]-2.44*di(e.angle),.05,e.aim[1]-2.44*bl(e.angle)):c.position.set(e.x+.89*di(e.yaw),.016,e.z+.89*bl(e.yaw)),l(.47+(E?y+.312:p)))}}var hh=4*1.105;ri[1]-=hh;Hl[3]-=hh;ct.beltLength-=hh;Object.assign(et,{cut:hh,spawn:[ri[0],ri[1]-4.36],castRadius:.81,raids:[[10.94,8.56],[10.94,9.56,7.45],[10.94,10.08,8.82,7.45]],towerWave:8.23,guardDelay:.95,raidSide:1,raidGap:.31,spawnZ:i=>Math.max(6.72,i-1.74),lookouts:[[-1.66,9.02],[2.39,9.02],[.03,7.15]],createCroc:$m,drawCroc:Px});var Al={};Jo(Al,{FONT:()=>Wo,atlas:()=>H2,begin:()=>cp,bill:()=>_h,buildAtlas:()=>ap,flush:()=>up,num:()=>El,quads:()=>op,rect:()=>W2,rr:()=>Gn,setCover:()=>lp,spr:()=>Et,sprite:()=>z2,text:()=>Ks});var Fx=null,Wo='"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';function Gn(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Ks(i,e,t,n,{size:s=40,fill:r="#fff",stroke:o="#222",lw:a=7,align:c="center",alpha:l=1,weight:h=900}={}){i.save(),i.globalAlpha=l,i.font=`${h} ${s}px ${Wo}`,i.textAlign=c,i.textBaseline="middle",i.lineJoin="round",a>0&&(i.lineWidth=a,i.strokeStyle=o,i.strokeText(e,t,n)),i.fillStyle=r,i.fillText(e,t,n),i.restore()}function _h(i,e,t,n){i.save(),i.translate(e,t),i.lineJoin="round";let s=n*2,r=n*1.15;for(let[o,a,c]of[[n*.12,n*.12,"#2e9a3a"],[0,0,"#56d25c"]])Gn(i,-s/2+o,-r/2+a,s,r,n*.16),i.fillStyle=c,i.fill(),i.lineWidth=n*.1,i.strokeStyle="#1b5e22",i.stroke();Gn(i,-s/2+n*.22,-r/2+n*.2,s-n*.44,r-n*.4,n*.1),i.lineWidth=n*.07,i.strokeStyle="rgba(25,100,35,0.8)",i.stroke(),i.beginPath(),i.ellipse(0,0,n*.3,n*.3,0,0,7),i.fillStyle="#2f9e3c",i.fill(),i.fillStyle="#f3f6ea",i.fillRect(-n*.12,-r/2-n*.02,n*.24,r+n*.04),i.restore()}function k2(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n);for(let[s,r]of[[0,8],[3,0],[-2,-8]])_h(i,s,r,22);i.restore()}function Lx(i,e,t,n,s){Gn(i,-e/2,-t/2+6,e,t,t/2),i.fillStyle="#1f7a17",i.fill(),Gn(i,-e/2,-t/2,e,t,t/2);let r=i.createLinearGradient(0,-t/2,0,t/2);r.addColorStop(0,"#8ef05a"),r.addColorStop(1,"#2fb52a"),i.fillStyle=r,i.fill(),i.lineWidth=4,i.strokeStyle="#ffffff",i.stroke(),Ks(i,n,0,2,{size:s,fill:"#ffffff",stroke:"#1d6e15",lw:7})}function Dx(i,e=1){i.save(),i.rotate(-.35),i.scale(e,e),i.fillStyle="#ffffff",i.strokeStyle="#1d2a44",i.lineWidth=6,i.lineJoin="round",i.beginPath(),i.moveTo(-10,0),i.lineTo(-10,-70),i.quadraticCurveTo(0,-84,10,-70),i.lineTo(10,-20),i.lineTo(30,-24),i.quadraticCurveTo(44,-22,44,-8),i.lineTo(44,40),i.quadraticCurveTo(40,74,6,78),i.lineTo(-18,78),i.quadraticCurveTo(-40,66,-44,40),i.lineTo(-48,8),i.quadraticCurveTo(-46,-6,-30,-2),i.lineTo(-10,6),i.closePath(),i.fill(),i.stroke(),i.restore()}function Nx(i,e,t,n){n&&(i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,e*1.34,Math.PI*.64,Math.PI*2.36),i.lineTo(0,e*1.62),i.closePath(),i.fill(),i.lineWidth=2.5,i.strokeStyle="rgba(60,60,70,0.45)",i.stroke());let s=i.createLinearGradient(0,-e,0,e);if(t==="angry"?(s.addColorStop(0,"#ffc93e"),s.addColorStop(.5,"#ff9324"),s.addColorStop(1,"#ef4a1b")):(s.addColorStop(0,"#fff176"),s.addColorStop(.55,"#ffd23f"),s.addColorStop(1,"#f5a623")),i.fillStyle=s,i.beginPath(),i.arc(0,0,e,0,7),i.fill(),i.lineWidth=e*.07,i.strokeStyle=t==="angry"?"rgba(150,40,10,0.55)":"rgba(160,90,10,0.55)",i.stroke(),i.fillStyle="rgba(255,255,255,0.38)",i.beginPath(),i.ellipse(-e*.3,-e*.62,e*.32,e*.14,-.25,0,7),i.fill(),i.strokeStyle="#4a1a08",i.fillStyle="#4a1a08",i.lineCap="round",i.lineWidth=e*.15,t==="angry"){i.beginPath(),i.moveTo(-e*.66,-e*.36),i.lineTo(-e*.14,-e*.12),i.moveTo(e*.66,-e*.36),i.lineTo(e*.14,-e*.12),i.stroke();for(let r of[-1,1])i.beginPath(),i.ellipse(r*e*.3,e*.08,e*.1,e*.15,0,0,7),i.fill();i.lineWidth=e*.12,i.beginPath(),i.arc(0,e*.72,e*.34,-Math.PI*.8,-Math.PI*.2),i.stroke()}else if(t==="smile"){for(let r of[-1,1])i.beginPath(),i.arc(r*e*.32,-e*.12,e*.16,Math.PI*1.1,Math.PI*1.9),i.stroke();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.5,e*.15),i.quadraticCurveTo(0,e*.95,e*.5,e*.15),i.closePath(),i.fill()}else{i.fillStyle="#ff3b5c";for(let r of[-1,1])i.save(),i.translate(r*e*.34,-e*.1),i.scale(e*.017,e*.017),i.beginPath(),i.moveTo(0,6),i.bezierCurveTo(-14,-4,-8,-16,0,-8),i.bezierCurveTo(8,-16,14,-4,0,6),i.fill(),i.restore();i.fillStyle="#7a2a10",i.beginPath(),i.moveTo(-e*.42,e*.22),i.quadraticCurveTo(0,e*.85,e*.42,e*.22),i.closePath(),i.fill()}}function Ux(i){i.fillStyle="#ffffff",i.beginPath(),i.arc(0,0,30,0,7),i.fill(),i.fillStyle="#3ccf3c",i.beginPath(),i.arc(0,0,25,0,7),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=7,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(-11,1),i.lineTo(-3,9),i.lineTo(12,-8),i.stroke()}var Ji={},xs=null,fh=2048,dh=2048,z2=i=>Ji[i],H2=()=>xs,op=()=>Xo;function V2(i){try{let e=i.width,t=i.height,n=vi(e,t),s=n.getContext("2d");s.drawImage(i,0,0);let r=s.getImageData(0,0,e,t).data,o=e,a=t,c=-1,l=-1;for(let h=0;h<t;h++)for(let u=0;u<e;u++)r[(h*e+u)*4+3]>20&&(u<o&&(o=u),u>c&&(c=u),h<a&&(a=h),h>l&&(l=h));if(c>=o)return[o,a,c-o+1,l-a+1]}catch(e){console.warn("alphaBox",e)}return[0,0,i.width,i.height]}function ap({W:i,H:e,logo:t,bubIcon:n,packIcon:s,coverImg:r,renderer:o,extra:a}){Fx=o,n=n||s;let c=[],l=(_,S,x)=>c.push({key:_,b:S,draw:x}),h={w:300,h:300*t.height/t.width};l("white",[0,0,8,8],_=>{_.fillStyle="#fff",_.fillRect(-2,-2,12,12)}),l("black",[0,0,8,8],_=>{_.fillStyle="#000",_.fillRect(-2,-2,12,12)}),l("logo",[-24,-24,h.w+36,h.h+36],_=>{_.save(),_.shadowColor="rgba(0,0,0,0.6)",_.shadowOffsetX=_.shadowOffsetY=3,_.shadowBlur=5,_.drawImage(t,0,0,h.w,h.h),_.restore()});{let[_,S,x,b]=V2(t),M=560,E=M*b/x;l("logoBig",[-M/2-30,-E/2-30,M/2+30,E/2+40],v=>{v.save(),v.shadowColor="rgba(0,0,0,0.5)",v.shadowOffsetY=4,v.shadowBlur=12,v.drawImage(t,_,S,x,b,-M/2,-E/2,M,E),v.restore()})}{let S=600*t.height/t.width;l("logoLoad",[-600/2-30,-S/2-30,600/2+30,S/2+40],x=>{x.save(),x.shadowColor="rgba(0,0,0,0.5)",x.shadowOffsetY=4,x.shadowBlur=14,x.drawImage(t,-600/2,-S/2,600,S),x.restore()})}l("btnTop",[-158,-65,158,71],_=>Lx(_,268,82,"\u7ACB\u5373\u4F53\u9A8C",40)),l("btnEnd",[-324,-99,324,105],_=>Lx(_,600,150,"\u7ACB\u5373\u4F53\u9A8C",66)),l("hudBg",[-90,-90,274,90],_=>{Gn(_,0,-30,250,60,20),_.fillStyle="rgba(40,44,58,0.55)",_.fill(),k2(_,4,0,1.45)}),l("check",[-44,-44,44,44],Ux),l("bub",[-48,-48,48,60],_=>{_.fillStyle="#ffffff",_.beginPath(),_.arc(0,0,33,Math.PI*.62,Math.PI*2.38),_.lineTo(0,46),_.closePath(),_.fill(),_.lineWidth=2.5,_.strokeStyle="rgba(60,60,70,0.5)",_.stroke()}),l("bubFill",[-30,-30,30,30],_=>{_.fillStyle="#4fd34f",_.beginPath(),_.arc(0,0,29,0,7),_.fill()}),l("bubIcon",[-30,-30,30,30],_=>{n&&_.drawImage(n,-30,-30,60,60)});for(let[_,S,x]of[["ang0","angry",0],["ang1","angry",1],["smile1","smile",1],["heart1","heart",1]])l(_,[-58,-54,58,64],b=>Nx(b,32,S,x));let u=1.35,f=e-510;l("tutLine",[-170*u-30,-30,170*u+30,30],_=>{_.strokeStyle="rgba(255,255,255,0.75)",_.lineWidth=10*u,_.lineCap="round",_.setLineDash([2,22*u]),_.beginPath(),_.moveTo(-170*u,0),_.lineTo(170*u,0),_.stroke(),_.setLineDash([])}),l("tutText",[-330,-90,330,90],_=>Ks(_,"\u8F7B\u5212\u79FB\u52A8",0,0,{size:Math.round(64*u),fill:"#ffffff",stroke:"#1d2a44",lw:Math.round(10*u)})),l("hand",[-150,-170,150,170],_=>Dx(_,u)),l("joyBase",[-120,-120,120,120],_=>{_.fillStyle="rgba(255,255,255,0.22)",_.strokeStyle="rgba(255,255,255,0.7)",_.lineWidth=6,_.beginPath(),_.arc(0,0,104,0,7),_.fill(),_.stroke()}),l("joyKnob",[-60,-60,60,60],_=>{_.fillStyle="rgba(255,255,255,0.8)",_.beginPath(),_.arc(0,0,48,0,7),_.fill()}),l("full",[-110,-46,110,46],_=>{Gn(_,-96,-34,192,68,34),_.fillStyle="rgba(214,40,30,0.92)",_.fill(),_.lineWidth=4,_.strokeStyle="#fff",_.stroke(),Ks(_,"\u6EE1\u4E86",0,2,{size:40,fill:"#fff",stroke:"#7a120a",lw:6})});for(let _=1;_<=5;_++)l("midTip"+_,[-280,-40,280,40],S=>Ks(S,_+" \u79D2\u540E\u7EE7\u7EED\u6E38\u620F",0,0,{size:44,fill:"#fff",stroke:"rgba(0,0,0,0.6)",lw:7,weight:700}));l("loading",[-140,-40,140,40],_=>Ks(_,"\u52A0\u8F7D\u4E2D",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("pct",[-30,-40,40,40],_=>Ks(_,"%",0,0,{size:40,fill:"#fff",stroke:"rgba(0,0,0,0.55)",lw:6,weight:700})),l("barBg",[-4,-4,724,20],_=>{Gn(_,0,0,720,16,8),_.fillStyle="rgba(255,255,255,0.18)",_.fill(),_.lineWidth=2,_.strokeStyle="rgba(255,255,255,0.35)",_.stroke()}),l("barFill",[0,0,16,16],_=>{let S=_.createLinearGradient(0,0,16,0);S.addColorStop(0,"#7fd8ff"),S.addColorStop(1,"#ffffff"),_.fillStyle=S,_.fillRect(-2,-2,20,20)}),l("snow",[-8,-8,8,8],_=>{let S=_.createRadialGradient(0,0,0,0,0,7);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=S,_.beginPath(),_.arc(0,0,7,0,7),_.fill()});for(let[_,S,x,b,M]of[["a",46,7,"#2c2f3a","#ffffff"],["r",46,7,"#2c2f3a","#ff4a3a"],["p",40,6,"rgba(0,0,0,0.55)","#ffffff"]])for(let E of"0123456789")l(_+E,[-x-6,-S-x,S*.8+x,S+x],v=>{v.font=`900 ${S}px ${Wo}`,v.textAlign="left",v.textBaseline="middle",v.lineJoin="round",v.lineWidth=x,v.strokeStyle=b,v.strokeText(E,0,0),v.fillStyle=M,v.fillText(E,0,0)});a&&a(l,{rr:Gn,text:Ks,bill:_h,face:Nx,check:Ux,hand:Dx,FONT:Wo,W:i,H:e});let d=vi(fh,dh),p=d.getContext("2d"),y=2,m=2,g=0;for(let _ of c){let S=Math.ceil(_.b[2]-_.b[0])+2,x=Math.ceil(_.b[3]-_.b[1])+2;if(y+S>fh&&(y=2,m+=g+2,g=0),m+x>dh){console.warn("ui atlas full",_.key);break}p.save(),p.beginPath(),p.rect(y,m,S,x),p.clip(),p.translate(y+1-_.b[0],m+1-_.b[1]),_.draw(p),p.restore(),Ji[_.key]={u0:(y+1)/fh,v0:(m+1)/dh,u1:(y+1+_.b[2]-_.b[0])/fh,v1:(m+1+_.b[3]-_.b[1])/dh,b:_.b},y+=S+2,g=Math.max(g,x)}p.font=`900 46px ${Wo}`;for(let _ of"0123456789")Ji["a"+_].adv=Ji["r"+_].adv=p.measureText(_).width;p.font=`900 40px ${Wo}`;for(let _ of"0123456789")Ji["p"+_].adv=p.measureText(_).width;return xs=new Nt(d),xs.colorSpace=gt,xs.premultiplyAlpha=!0,xs.flipY=!1,xs.generateMipmaps=!1,xs.minFilter=Dt,xs.needsUpdate=!0,G2(i,e,r),{LOGO:h}}var Go=1600,Zs,rp,ph,Ox,mh,gh,xh,Xo=0,Lr;function G2(i,e,t){Zs=new it,mh=new ft(new Float32Array(Go*4*2),2).setUsage(Ln),gh=new ft(new Float32Array(Go*4*2),2).setUsage(Ln),xh=new ft(new Float32Array(Go*4),1).setUsage(Ln),Zs.setAttribute("position",mh),Zs.setAttribute("uv",gh),Zs.setAttribute("aA",xh);let n=new Uint16Array(Go*6);for(let r=0;r<Go;r++)n.set([r*4,r*4+1,r*4+2,r*4,r*4+2,r*4+3],r*6);Zs.setIndex(new ft(n,1)),Zs.boundingSphere=new tn(new P,1e9);let s=new wt({uniforms:{t:{value:xs},uWH:{value:new le(i,e)}},vertexShader:"attribute float aA; varying vec2 vU; varying float vA; uniform vec2 uWH; void main(){ vU = uv; vA = aA; gl_Position = vec4(position.x / uWH.x * 2.0 - 1.0, 1.0 - position.y / uWH.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying float vA; void main(){ gl_FragColor = texture2D(t, vU) * vA; }",transparent:!0,side:Vt,depthTest:!1,depthWrite:!1,blending:lu,blendSrc:il,blendDst:Po,blendSrcAlpha:il,blendDstAlpha:Po});if(rp=new Ye(Zs,s),rp.frustumCulled=!1,ph=new zi,ph.add(rp),Ox=new kn(-1,1,1,-1,-1,1),t){let r=new Nt(t);r.colorSpace=gt,r.needsUpdate=!0;let o=t.width/t.height,a=i/e,c=o>a?a/o:1,l=o>a?1:o/a,h=new Mn(2,2),u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,.5+(u.getX(f)-.5)*c,.5+(u.getY(f)-.5)*l);Lr=new Ye(h,new wt({uniforms:{t:{value:r},uA:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA; varying vec2 vU; void main(){ gl_FragColor = vec4(texture2D(t, vU).rgb, uA); }",transparent:!0,depthTest:!1,depthWrite:!1})),Lr.frustumCulled=!1,Lr.renderOrder=-1,ph.add(Lr)}}function lp(i){Lr&&(Lr.visible=i>.003,Lr.material.uniforms.uA.value=i)}function Et(i,e,t,n={}){var x,b,M,E,v;let s=Ji[i];if(!s||Xo>=Go)return;let r=(x=n.a)!=null?x:1;if(r<=.003)return;let o=(M=(b=n.sx)!=null?b:n.s)!=null?M:1,a=(v=(E=n.sy)!=null?E:n.s)!=null?v:1,[c,l,h,u]=s.b,f=s.v0;if(n.w!==void 0){let w=n.w/(h-c),R=n.h/(u-l);c*=w,h*=w,l*=R,u*=R}if(n.crop!==void 0){let w=Math.max(0,Math.min(1,n.crop)),R=u-(u-l)*w;f=s.v1-(s.v1-s.v0)*w,l=R}let d=Math.cos(n.rot||0),p=Math.sin(n.rot||0),y=mh.array,m=gh.array,g=xh.array,_=Xo*4,S=[[c,l,s.u0,f],[h,l,s.u1,f],[h,u,s.u1,s.v1],[c,u,s.u0,s.v1]];for(let w=0;w<4;w++){let[R,I,L,U]=S[w],D=R*o,O=I*a;y[(_+w)*2]=e+D*d-O*p,y[(_+w)*2+1]=t+D*p+O*d,m[(_+w)*2]=L,m[(_+w)*2+1]=U,g[_+w]=r}Xo++}function W2(i,e,t,n,s){Et("white",i,e,{w:t,h:n,a:s})}function El(i,e,t,{set:n="a",align:s="right",sc:r=1,a:o=1}={}){i=String(i);let a=0;for(let l of i)a+=(Ji[n+l]?Ji[n+l].adv:20)*r;let c=s==="right"?e-a:s==="center"?e-a/2:e;for(let l of i)Et(n+l,c,t,{s:r,a:o}),c+=(Ji[n+l]?Ji[n+l].adv:20)*r;return a}function cp(){Xo=0}function up(){mh.needsUpdate=gh.needsUpdate=xh.needsUpdate=!0,Zs.setDrawRange(0,Xo*6),Fx.render(ph,Ox)}function hp(i,e){if(e===ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Uo||e===hl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Uo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Bx(i){let e=new Map,t=new Map,n=i.clone();return kx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function kx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)kx(i.children[n],e.children[n],t)}var vh=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _p(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new yh(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new yh(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ro(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Wx){try{o[ut.KHR_BINARY_GLTF]=new Lp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new kp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new gp;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new Dp(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new Np;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new Up;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function X2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mp=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],In);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new el(h),l.distance=u;break;case"spot":l=new Qa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gp=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],In),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},yp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Sp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Rp=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cp=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ip=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Pp=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==pi.TRIANGLES&&l.mode!==pi.TRIANGLE_STRIP&&l.mode!==pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let y=new Je,m=new P,g=new Yt,_=new P(1,1,1),S=new Ai(p.geometry,p.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),S.setMatrixAt(b,y.compose(m,g,_));let x=null;for(let b in c)if(b==="_COLOR_0"){let M=c[b];S.instanceColor=new Ei(M.array,M.itemSize,M.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(x===null){let E=S.geometry;x=new it,x.name=E.name;for(let v in E.attributes)x.setAttribute(v,E.attributes[v]);for(let v in E.morphAttributes)x.morphAttributes[v]=E.morphAttributes[v];E.index!==null&&x.setIndex(E.index),x.morphTargetsRelative=E.morphTargetsRelative;for(let v of E.groups)x.addGroup(v.start,v.count,v.materialIndex);E.boundingBox!==null&&(x.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(x.boundingSphere=E.boundingSphere.clone()),x.drawRange.start=E.drawRange.start,x.drawRange.count=E.drawRange.count,x.userData=Object.assign({},E.userData),S.geometry=x}let M=c[b];x.setAttribute(b,new Ei(M.array,M.itemSize,M.normalized))}bt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Wx="glTF",Rl=12,zx={JSON:1313821514,BIN:5130562},Lp=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rl,r=new DataView(e,Rl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===zx.JSON){let l=new Uint8Array(e,Rl+o,a);this.content=n.decode(l)}else if(c===zx.BIN){let l=Rl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Op[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Op[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=qo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],m=c[p];m!==void 0&&(y.normalized=m)}u(d)},a,l,In,f)})})}},Np=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Up=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Mh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,y=p-l,m=-2*d+3*f,g=d-f,_=1-m,S=g-f+u;for(let x=0;x!==a;x++){let b=o[y+x+a],M=o[y+x+c]*h,E=o[p+x+a],v=o[p+x]*h;r[x]=_*b+S*M+m*E+g*v}return r}},q2=new Yt,Fp=class extends Mh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return q2.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hx={9728:qt,9729:Dt,9984:fu,9985:Lo,9986:Tr,9987:Jn},Vx={33071:ai,33648:ho,10497:Ds},fp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y2={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},dp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qi})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function J2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $2(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pp(t.attributes):e=i.indices+":"+pp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pp(i.targets[n]);return e}function pp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Q2=new Je,kp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new $a(this.options.manager):this.textureLoader=new tl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Dr(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=fp[s.type],a=qo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ft(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=fp[s.type],l=qo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(_);S||(y=new l(a,g*d,s.count*d/h),S=new hr(y,d/h),t.cache.add(_,S)),m=new Ns(S,c,f%d/h,p)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),m=new ft(y,c,p);if(s.sparse!==void 0){let g=fp.SCALAR,_=qo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,b=new _(o[1],S,s.sparse.count*g),M=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,v=b.length;E<v;E++){let w=b[E];if(m.setX(w,M[E*c]),c>=2&&m.setY(w,M[E*c+1]),c>=3&&m.setZ(w,M[E*c+2]),c>=4&&m.setW(w,M[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Hx[f.magFilter]||Dt,h.minFilter=Hx[f.minFilter]||Jn,h.wrapS=Vx[f.wrapS]||Ds,h.wrapT=Vx[f.wrapT]||Ds,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==Dt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let m=new Nt(y);m.needsUpdate=!0,f(m)}),t.load(gs.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),$i(u,o),u.userData.mimeType=o.mimeType||j2(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mo,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new yo,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Mt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],In),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Vt);let h=r.alphaMode||dp.OPAQUE;if(h===dp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===dp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==It&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==It&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==It){let u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],In)}return r.emissiveTexture!==void 0&&o!==It&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),$i(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Gx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=$2(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Gx(new it,l,t),l.mode===pi.TRIANGLE_STRIP?f=f.then(d=>hp(d,hl)):l.mode===pi.TRIANGLE_FAN&&(f=f.then(d=>hp(d,Uo))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Z2(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],m=o[d],g,_=l[d];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&x?new Ca(y,_):new Ye(y,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===pi.LINES)g=new Pa(y,_);else if(m.mode===pi.LINE_STRIP)g=new pr(y,_);else if(m.mode===pi.LINE_LOOP)g=new La(y,_);else if(m.mode===pi.POINTS)g=new mr(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&J2(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),$i(g,r),m.extensions&&Dr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let f=new Xt;r.extensions&&Dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(pd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ia(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],y=u[3],m=u[4],g=[];for(let S=0,x=f.length;S<x;S++){let b=f[S],M=d[S],E=p[S],v=y[S],w=m[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let R=n._createAnimationTracks(b,M,E,v,w);if(R)for(let I=0;I<R.length;I++)g.push(R[I])}let _=new Ja(r,void 0,g);return $i(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Q2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new _o:l.length>1?h=new Xt:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Xt;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(Bx(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof fn||f instanceof Nt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Js[r.path]===Js.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Js[r.path]){case Js.weights:h=ds;break;case Js.rotation:h=ps;break;case Js.translation:case Js.scale:h=ks;break;default:switch(n.itemSize){case 1:h=ds;break;case 2:case 3:default:h=ks;break}break}let u=s.interpolation!==void 0?Y2[s.interpolation]:cr,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let y=new h(c[d]+"."+Js[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ps?Fp:Mh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ew(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=Bp(qo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=Bp(qo[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Op[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),$i(i,e),ew(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?K2(i,e.targets,t):i})}var tw=null,Xx=i=>{tw=i};var EA=new vh;function qx({W:i,H:e,at:t=60,dur:n=5}){let s={x:i/2,y:e*.55,w:600,h:150},r={at:t,dur:n,on:!1,done:!1,t0:0,closeT:-9},o=(a,c)=>{r.on=!1,r.done=!0,r.closeT=c,console.log("[flow] mid close "+a),a==="timeout"&&on(3201)};return r.check=(a,c,l)=>r.done||r.on||l||a<t?!1:(r.on=!0,r.t0=c,console.log("[flow] mid open t="+a.toFixed(1)),on(3200),!0),r.update=a=>{r.on&&a-r.t0>=n&&o("timeout",a)},r.touch=(a,c,l)=>r.on?(l-r.t0>.4&&Math.abs(a-s.x)<=s.w/2+10&&Math.abs(c-s.y)<=s.h/2+10&&(sa(),o("click",l)),!0):!1,r.draw=a=>{if(!r.on){let y=1-Fe((a-r.closeT)/.2);y>.01&&Et("black",0,0,{w:i,h:e,a:.55*y});return}let c=a-r.t0,l=Fe(c/.25),h=bs((c-.1)/.45),u=bs((c-.3)/.45);Et("black",0,0,{w:i,h:e,a:.55*l}),h>.01&&Et("logoBig",i/2,e*.4,{s:h}),u>.01&&Et("btnEnd",s.x,s.y,{s:u*(1+.05*Math.sin(c*6))});let f=Math.max(0,n-c),d=Math.min(Math.ceil(n),Math.max(1,Math.ceil(f))),p=Fe((c-.3)/.3);Et("midTip"+d,i/2,e*.65,{a:p})},r}function Yx({T:i,GM:e,world:t,stage:n}){let s=Rt?GameGlobal:window,r=Kl(),o=wm(),a=+(nr.speed||1),c=+(nr.zoom||1),l={touching:!1,lastTouch:0,relT:0,firstTouch:1/0,auto:!1,autoT:0,ended:!1,endT:1/0,jumped:!1,joy:null},h={x:44,y:0,w:268,h:82},u=ia(),f=()=>(ia()-u)/1e3,d,p,y,m,g,_=!1,S=!1,x=0,b=0,M=0,E=-1,v=0,w=.05,R=0,I=1,L=[0,0,0],U=0,D=s.__dbg={UI:Al,GM:e,world:t,flow:l,T:i,mid:()=>g,paused:!1,look:null,st:()=>({coverA:I,readyT:E,ready:_,progress:w,shown:R,gameT:M,frames:x,fps:v})},O=[];Rt&&wx.onError&&wx.onError(pe=>O.push(String(pe.message||pe).slice(0,300)));let Y=iw(t,D,O,r.platform);async function X(){var Q;on(1001),{W:d,H:p}=t.initRenderer();let pe=p/r.h;m=Math.max(34,r.safeTop*pe+10),y={W:d,H:p,hudY:Math.max(92,(((Q=r.menu)==null?void 0:Q.bottom)||0)*pe+48),flow:l};let[F,H,ne]=await Promise.all([zr("assets/ui/logo.png"),zr("assets/ui/cover.jpg"),n.atlas()]),{LOGO:re}=ap({W:d,H:p,logo:F,coverImg:H,renderer:t.renderer,...ne});h.y=m+re.h+10,g=qx({W:d,H:p,at:i.mid,dur:i.midDur}),Xx(me=>{w=Math.max(w,.08+me*.82)}),Wh(De),await Promise.all([n.build(),Vm()]),!S&&(ae(0,!0),t.renderer.compile(t.scene,t.camera),Um(ie,q,me=>{me.id===o.id&&j()}),$l(()=>{b=f()},j),w=1,_=!0,jh())}function ie(pe){Gm();let F=pe.x*d/r.w,H=pe.y*p/r.h;if(!g.touch(F,H,f())){if(l.ended){M-l.endT>.5&&sa();return}if(F>=h.x-10&&F<=h.x+h.w+10&&H>=h.y-10&&H<=h.y+h.h+10){sa();return}o.id===null&&(o.start(pe.id,F,H),l.touching=!0,l.auto=!1,l.firstTouch===1/0&&(l.firstTouch=M,on(1004),on(2001)))}}function q(pe){pe.id===o.id&&o.move(pe.x*d/r.w,pe.y*p/r.h,t.inputAxes)}function j(){l.touching&&(l.lastTouch=l.relT=M),o.reset(),l.touching=!1,l.joy=null,e.input.vx=e.input.vz=0}function V(pe){if(l.jumped)return;if(Om(pe),l.ended){pe-l.endT>=i.endJump&&(l.jumped=!0,console.log("[flow] jump t="+pe.toFixed(1)),Yh());return}if(pe>=Math.min(e.G.endAt,i.cap)){l.ended=e.G.ended=!0,l.endT=pe,e.input.active=!1,j(),console.log("[flow] end t="+pe.toFixed(1)+" served="+e.G.served+" fps~"+(x/Math.max(1,pe)).toFixed(0)),on(1011),on(1013),Wm(),qh();return}let F=l.firstTouch!==1/0;l.touching?(l.auto=!1,l.lastTouch=l.relT=pe):l.auto||(F&&pe-l.relT<i.busyMax&&e.busy(pe)&&(l.lastTouch=pe),pe-l.lastTouch>=(F?i.idle:i.start)&&(F&&(l.autoT=pe),l.auto=!0,console.log("[flow] auto t="+pe.toFixed(2)))),l.joy=l.touching?o:null,e.input.active=!l.auto,e.input.vx=l.touching?o.vx:0,e.input.vz=l.touching?o.vz:0}function ae(pe,F=!1){var xe;let H=D.look||e.heroFocus(),ne=F?1:1-Math.exp(-pe*(l.auto?4.5:16));for(let G=0;G<3;G++)L[G]=Gt(L[G],H[G],ne);let re=((xe=H[3])!=null?xe:t.VIEW_M)*c;U=F?re:Gt(U,re,1-Math.exp(-pe*2.2));let[Q,me]=t.bigPx(...L);t.setView(Q,me,U)}function he(pe){if(cp(),_&&I<1){if(n.draw(Math.min(M,l.endT),y),!g.on&&!l.ended){if(l.joy)Et("joyBase",o.x,o.y),Et("joyKnob",o.x+o.dx,o.y+o.dy);else if(l.auto||l.firstTouch===1/0){let F=Fe((M-l.autoT)/.3),H=d/2,ne=p-510;Et("tutLine",H,ne,{a:F}),Et("hand",H+Math.sin(M/1.6*Math.PI*2)*202.5,ne+24,{a:F}),Et("tutText",H,ne+202.5,{a:F})}}if(Et("logo",28,m),Et("btnTop",h.x+h.w/2,h.y+h.h/2,{s:l.ended?1:1+.05*Math.sin(M*6)}),l.ended){let F=M-l.endT,H=bs((F-.1)/.45),ne=bs((F-.3)/.45);Et("black",0,0,{w:d,h:p,a:.55*Fe(F/.25)}),H>.01&&Et("logoBig",d/2,p*.4,{s:H}),ne>.01&&Et("btnEnd",d/2,p*.55,{s:ne*(1+.05*Math.sin(F*6))})}g.draw(pe)}lp(I),I>.003&&(R=w===1?1:Gt(R,Math.min(.97,w+.12),R<w?.18:.015),nw(d,p,pe,I,R)),Rt||(s.__nq=op()),up()}function De(){var F,H;if(S)return;Wh(De);let pe=f();if(!_)t.renderer.setRenderTarget(null),t.renderer.clear(),pe>25&&Me("timeout");else{if(E<0){b=E=pe,on(1003);let{canvas:Q,renderer:me}=t;console.log("[flow] first frame load="+pe.toFixed(2)+"s canvas="+Q.width+"x"+Q.height+" webgl2="+me.capabilities.isWebGL2),(F=s.__ready)==null||F.call(s)}I=1-Fe((pe-E-.15)/.5);let ne=Math.max(0,pe-b);b=pe,ne>0&&(v=Gt(v,1/ne,.05));let re=D.paused||g.on?0:Math.min(.5,ne)*a;for(;re>1e-4;){let Q=re<.041666666666666664?re:.03333333333333333;if(re-=Q,M=Math.min(M+Q,l.ended?i.cap+i.endJump:i.cap),V(M),g.check(M,pe,l.ended||e.G.endAt<1/0)){j();break}l.ended||(t.U.uTime.value=M,e.update(M,Q,l.auto),ae(Q))}D.paused&&D.look&&ae(0,!0),g.update(pe),(H=n.beforeRender)==null||H.call(n,Math.min(M,l.endT),L,U),t.render([L[0],L[2]]),x++}if(he(pe),_&&Y(pe,d,p),!Rt&&s.__cap){let ne=s.__cap;s.__cap=null,ne(t.canvas.toDataURL("image/jpeg",.88))}}function Me(pe){S=!0,console.error("playable fail:",pe),Rt&&Yh()}X().catch(Me)}function nw(i,e,t,n,s){for(let c=0;c<28;c++){let l=gn(c*3.1)*i,h=.08+gn(c*5.7)*.08,u=(t*h+gn(c*1.7))%1.05*e;Et("snow",l+Math.sin(t*2.4+c)*9,u,{s:.25+gn(c*9.3)*.5,a:n*(.35+gn(c)*.5)})}Et("logoLoad",i/2,e*.31,{a:n,s:1+.04*Math.sin(t*2.4)});let r=i*.17,o=e*.52,a=Math.floor(s*100);Et("barBg",r,o,{w:i*.66,h:16,a:n}),Et("barFill",r,o,{w:Math.max(2,i*.66*s),h:16,a:n}),Et("loading",i/2-60,o+52,{a:n}),El(a,i/2+46,o+52,{set:"p",align:"left",a:n}),Et("pct",i/2+62+String(a).length*22,o+52,{a:n})}function iw(i,e,t,n){let s,r,o,a,c=-1;return(l,h,u)=>{var f;if(!(nr.debug!=="1"&&!(n==="devtools"&&t.length))){if(!s){s=vi(512,256),a=new Nt(s),a.colorSpace=gt;let d=new Ye(new Mn(2,2),new It({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));d.frustumCulled=!1,d.scale.set(.46,.115*(h/u)/.5625,1),d.position.set(-.52,-.46,0),r=new zi,r.add(d),o=new kn(-1,1,1,-1,-1,1)}if(l-c>.5){c=l;let{GM:d,flow:p}=e,{gameT:y,fps:m}=e.st(),{G:g}=d,_=s.getContext("2d");_.clearRect(0,0,512,256),_.fillStyle="rgba(0,0,0,0.55)",_.fillRect(0,0,512,256),_.font="20px monospace",_.fillStyle="#9f9",_.fillText("t="+y.toFixed(1)+" fps="+m.toFixed(0)+" auto="+ +p.auto+" end="+ +p.ended,8,26),_.fillText("unl="+Object.keys(g.unlocked||{}).join("+"),8,50),_.fillText("served="+g.served+" target="+((f=g.target)==null?void 0:f.kind),8,74),_.fillStyle="#f88",t.slice(-5).forEach((S,x)=>_.fillText(S.slice(0,44),8,105+x*30)),a.needsUpdate=!0}i.renderer.render(r,o)}}}var Vp={};Jo(Vp,{G:()=>k,busy:()=>sw,customerX:()=>Sh,customerZ:()=>bh,engine:()=>sn,h:()=>Bt,heroFocus:()=>dw,input:()=>Hp,load:()=>$s,onNet:()=>_s,rawPos:()=>wh,recoil:()=>Pl,state:()=>rw,steakPos:()=>Il,update:()=>fw});function Zx(i,e,t,n){let s=[];for(let c=i;c<i+e;c++){let l=t(c),h=Array.from({length:l},(u,f)=>({col:c,id:f,row:f,step:0,scale:1,catchAt:1/0,paid:1/0}));s[c]={slots:h.slice(),people:h,head:0,reserved:0,sales:[]}}let r=0;function o(c){let l=s[i+r];r=(r+1)%e;let h=l.people[l.reserved++];return h.catchAt=c,{to:()=>n(h.col,h.row),pay(u,f){h.paid=u,l.sales.push({id:h.id,t:u,p:f})}}}function a(c){for(let l of s){if(!(l!=null&&l.sales.length))continue;let h=l.people.length;for(;c-l.people[0].paid>=.067;){let u=l.people.shift();u.paid=u.catchAt=1/0,u.id+=h,l.people.push(u),l.reserved--,l.head++}for(let u of l.people){let f=u.id-l.head,d=0;for(let p of l.sales){if(p.id>=l.head)continue;let y=.29+.016*(u.id-p.id-1),m=Fe((c-p.t-y)/.46);f+=1-m,d=Math.max(d,4*m*(1-m))}u.row=f,u.step=d,u.scale=Fe(h-f)}for(;l.sales.length&&c-l.sales[0].t>1.25;)l.sales.shift()}}return{columns:s,reserve:o,update:a}}var sn=qm(ct,Ui,et.spawn,(i,e)=>Qh(i,-.55,.71+e*.146+.051*i.motion.lift,.02*i.motion.sway)),{G:k,hero:Bt,input:Hp,busy:sw}=sn,rw=()=>k,Sh=i=>-6.49-i*.788,bh=i=>-3.84+i*.762;k.queue=Zx(2,8,()=>11,(i,e)=>[Sh(e)+.35,1.69,bh(i)]);Object.assign(k,{gate:0,gateUntil:-1,guards:0,hiredAt:-100,trip:0,castAt:-100,fish:0,landed:0,stolen:0,cut:0,raw:0,food:0,loading:0,selling:0,cutTime:0,cutAt:-10,sendTime:0,passAt:-10,lastSale:-100,raid:[],guardsList:[],hitAt:-100,defended:0});var $x,jx,mi=(jx=($x=et).createCroc)==null?void 0:jx.call($x,sn,$s),Kx=()=>Bt.cash.n+Bt.cash.pending,Cl=(i,e)=>un(i,Bt.p)<e,_s=()=>k.t-k.castAt<ct.cast;function Pl(i){let e=i-k.hitAt;if(e<0||e>.53)return{lean:0,x:0,y:0,z:0};let t=Fe(e/.064)*(1-Fe((e-.07)/.46)),n=.256*t-.055*Math.sin(Math.PI*e/.53);return{lean:t,x:k.knockX*n,y:.194*Math.sin(Math.min(1,e/.246)*Math.PI),z:k.knockZ*n}}function $s(i){let e=Pl(k.t),t=Bt.motion,n=Qh(Bt,.824+.12*t.reach,1.03+i*.224+.057*t.lift+.056*t.reach,.024*t.sway-.006*i*t.turn);return[n[0]+e.x*(1-.14*i),n[1]+e.y+.136*e.lean,n[2]+e.z*(1-.14*i)]}var Il=i=>[-4.94+i%2*.754,.943+Math.floor(i/6)*.174,.19-Math.floor(i%6/2)*.821],wh=i=>[-4.47,1.05+i*.22,2.59];function ow(){let i=Ui[k.step];return i?k.fish||k.loading||k.raw||k.food||k.selling||k.slice?{kind:"sell",p:$o}:Kx()>=k.due||k.paying&&Kx()>0?{kind:"tile",p:i.p}:mi?mi.fishGoal():{kind:"fish",p:ri}:null}function aw(i){var e;!k.started||k.castAt+ct.cast>i||k.unlocked.belt||!Cl(ri,k.auto?et.castRadius:1.24)||mi&&!mi.canCast(i)||k.fish||k.loading||k.raw||k.food||k.selling||k.slice||!k.auto&&Bt.run>.01||k.auto&&((e=k.target)==null?void 0:e.kind)!=="fish"||(k.castAt=i,k.trip++,k.launched=!1,k.raiders=0,k.nextRaid=i,k.castPoint=mi?[Bt.p[0]+1.23,.05,20.74-et.cut]:[Rn(Bt.p[0]+.47,-1.8,1.8),.05,20.32-et.cut],k.paying=!1,sn.act(),Ht("whoosh"),on(2021))}function lw(i){let e=i-k.castAt;if(!k.launched&&e>.62&&!k.splashed&&(k.splashed=!0,Ht("splash")),e<1.67||k.launched)return;k.launched=!0,k.splashed=!1;let t=k.guards?11:10;k.loading+=t,k.landed+=t;for(let n=0;n<t;n++){let[s,,r]=k.castPoint;sn.fly("fish",[s+.66*Math.cos(n*2.4),.3,r+.66*Math.sin(n*2.4)],()=>$s(n),.58+n*.035,3.16,()=>{k.loading--,k.fish++,sn.act(),Ht("pickup",{gap:.1})})}}function zp(i,e,t,n){let s=un(i.p,e);if(s<1e-4)return 0;let r=e[0]-i.p[0],o=e[1]-i.p[1],a=Math.min(1,t*n/s);i.p[0]+=r*a,i.p[1]+=o*a,i.yaw=Ts(i.yaw,Math.atan2(r,o),n,16);let c=s*a;return i.travel+=c,c}function Jx(i,e,t,n=!1){k.raid.push({p:[i*3.62,e],born:t,side:i,travel:0,rear:0,yaw:-i*1.57,tower:n,id:(k.trip*2+k.raiders)%12}),k.raiders++,Ht("warn",{vol:.53})}function cw(i,e){var s,r;let t=Bt.p[1];if(k.fish&&!k.loading&&t>5.6&&(!mi||mi.clearOfBite(i))){let o=et.raids[Math.min(k.guards,2)];t<o[k.raiders]&&i>=k.nextRaid&&(Jx(k.raiders%2?-et.raidSide:et.raidSide,et.spawnZ(t),i),k.nextRaid=i+et.raidGap)}let n=i-((s=k.unlocked.towers)!=null?s:1/0);n>0&&k.towerWave<5&&n>1.11+.54*k.towerWave&&(Jx(k.towerWave%2?1:-1,et.towerWave+k.towerWave%3,i,!0),k.towerWave++);for(let[o,a]of k.guardsList.entries()){let c=k.unlocked.towers&&o<2,l=Rn(t+(o===2?-2.15:.88),o===2?-3.16:-2,16.32-et.cut),h=Fe((2.13-Math.abs(l-5.11))/1.16),u=Rn(Bt.p[0],-1.05,1.05)*(1-h)+.12*h,d=c?[o?2.84:-2.68,6.37]:[u+(o===0?-1:o===1?1:0)*(1.48-.63*h),l];if(!c&&et.lookouts){let y=Fe((t-7.55)/1.38);for(let m=0;m<2;m++)d[m]=Gt(d[m],et.lookouts[o][m],y)}let p=zp(a,d,c?6.4:4.57,e);a.run+=(Math.min(1,p/(e*ct.speed))-a.run)*(1-Math.exp(-e*21)),a.height=c?Math.max(0,1-un(a.p,d)/1.4)*1.16:0,c&&a.run<.02&&(a.yaw=Ts(a.yaw,0,e,9))}k.raid=k.raid.filter(o=>{var a;return i-((a=o.hit)!=null?a:1/0)<1.75&&i-o.born<7&&Math.abs(o.p[0])<6.3});for(let o of k.raid){if(o.hit)continue;if(o.escape){let d=Fe((i-o.escape)/.23);o.rear=o.caught?1-d:0,zp(o,[o.side*7,o.p[1]+1.4],4.36*d,e);continue}let a=o.tower?[0,o.p[1]]:Bt.p,c=k.guardsList.find(d=>d.next<=i&&un(d.p,o.p)<(o.tower?7:5.7));if(c&&!o.shot){c.next=i+et.guardDelay,c.fire=i,c.throwYaw=Math.atan2(o.p[0]-c.p[0],o.p[1]-c.p[1]),o.shot=!0;let d=Ql(c.p,1.27+c.height),p=sn.fly("spear",d,()=>Ql(o.p,1.1),.195,.24,()=>{o.hit=k.t,k.defended++,Ht("hit",{vol:.75})});p.yaw=c.throwYaw,Ht("arrow",{vol:.85})}let l=un(o.p,a);if(zp(o,a,Math.min(5.51,Math.max(0,l-1.12)/e),e),o.shot||o.tower)continue;if(!k.fish){o.escape=i;continue}let h=un(o.p,a);if(h>1.53){o.grab=null,o.rear=0;continue}if((r=o.grab)!=null||(o.grab=i),o.rear=Fe((i-o.grab)/.17),o.rear<1)continue;let u=Math.min(3,k.fish);k.stolen+=u,k.hitAt=i,o.escape=i,o.caught=u,k.knockX=(Bt.p[0]-o.p[0])/h,k.knockZ=(Bt.p[1]-o.p[1])/h;let f=()=>[o.p[0]+Math.sin(o.yaw)*1.26,1.28+o.rear,o.p[1]+Math.cos(o.yaw)*1.26];for(let d=0;d<u;d++)sn.fly("stolen",$s(--k.fish),f,.29,.99+d*.32);Ht("hit",{vol:.64}),Ht("hurt",{vol:.92,rate:o.side<0?1:.91}),on(2022)}}function uw(i,e){let t=Cl($o,1.48),n=k.guards>=2?4:3;if(t&&k.fish&&!k.loading&&i>k.castAt+ct.cast&&(k.sendTime-=e,k.sendTime<=0)){let s=$s(--k.fish);k.loading++,k.passAt=i,sn.fly("fish",s,()=>wh(k.raw),.155,.8,()=>{k.raw++,k.loading--,Ht("drop"),sn.act()}),k.sendTime=.02,sn.act()}if(k.raw&&k.food<54&&(k.cutTime-=e,k.cutTime<=0)){k.cutTime+=.22,k.raw--,k.cut++,k.cutAt=i,Ht("cut",{vol:.64});for(let s=0;s<n;s++)k.slice++,sn.fly("steak",[-4.42,1.2,1.04],()=>Il(k.food+s),.205+s*.026,.57,()=>{k.slice--,k.food++})}if(k.food&&(k.unlocked.belt||!k.raw&&!k.fish&&!k.loading&&!k.slice))for(k.saleTime-=e;k.food&&k.saleTime<=0;){k.saleTime+=.042;let s=.063+.031*(7-k.served%8),r=k.guards?2:1;k.selling++,sn.serve("steak",Il(--k.food),.28,.83,s,r,()=>{k.selling--,Ht("sell",{gap:.09}),on(2023)}),k.served++}if(k.unlocked.belt){let s=i-k.unlocked.belt;k.beltTravel=s*ct.beltSpeed,k.beltTravel>=ct.beltLength+k.beltCount*ct.beltPitch&&(k.raw++,k.beltCount++,Ht("conv",{gap:.6}))}}Object.assign(k,{slice:0,saleTime:0,beltCount:0,towerWave:0});function hw(i,e){let t=([s,r])=>Math.abs(r-5.425)<2.65&&Math.abs(s-.14)<2.35;(t(Bt.p)||k.guardsList.some(s=>t(s.p)))&&(k.gateUntil=i+1.15);let n=k.unlocked.belt||i<k.gateUntil;k.gate=Rn(k.gate+(n?e/.47:-e/.78),0,1)}function fw(i,e,t){sn.tick(i,e),k.auto=t,(t||Hp.vx||Hp.vz)&&(k.started=!0);let n=ow();sn.move(e,t,_s()?null:n,Sm,Hl),_s()||aw(i),_s()&&(Bt.run||(Bt.heading=Ts(Bt.heading,.1,e)),lw(i)),Cl($o,1.48)&&!Bt.run&&(Bt.heading=Ts(Bt.heading,-1.66,e,14)),mi==null||mi.update(i,e),cw(i,e),hw(i,e),uw(i,e);let s=Ui[k.step],r=s&&Cl(s.p,1.03);r&&Bt.cash.n&&(!t||(n==null?void 0:n.kind)==="tile")&&(k.paying=!0),sn.pay(r&&(!t||(n==null?void 0:n.kind)==="tile"),e,a=>{a.kind.startsWith("guard")&&(k.guards++,k.hiredAt=i,k.guardsList.push({p:[.16,-4.13],travel:0,run:0,yaw:0,fire:-10,next:i+.55,height:0})),k.paying=!1}),sn.wait(_s()||Cl($o,1.48)&&(k.raw||k.food||k.selling||k.loading||Bt.cash.pending)||r&&Bt.cash.pending);let o=_s()&&i-k.castAt>2.02;sn.animate(e,o||k.fish||i-k.passAt<.09,i-k.passAt<.105?1:0)}function dw(){let[i,e]=Bt.p;if(k.unlocked.belt)return[-.38,.35,7.51-.5*et.cut,13.96-.5*et.cut];if(k.unlocked.towers&&k.t-k.unlocked.towers<1.44)return[1,0,5.64,10.6];if(mi)return mi.camera();let t=k.fish||k.loading?Fe((k.t-k.castAt-1.83)/.74):0,n=Fe((e-10.55+et.cut)/4.45)*(1-.48*t);return[i+(et.focusX-i)*.72*n,.56,e+(et.focus-e)*n,e>6?9.44:9.17]}var Ph={};Jo(Ph,{U:()=>Wn,VIEW_M:()=>Pw,bigPx:()=>Zp,camera:()=>zt,canvas:()=>mn,initRenderer:()=>qp,inputAxes:()=>Qp,render:()=>Dw,renderer:()=>Zt,scene:()=>$t,setView:()=>Lw,setup:()=>em,toUI:()=>Kp});var Nl={};Jo(Nl,{BAKE_VP:()=>e1,GRADE_GLSL:()=>Jp,H:()=>Ah,SUN:()=>Xp,U:()=>Wn,VIEW_M:()=>pw,W:()=>Eh,WATER_Y:()=>Gp,bigPx:()=>Zp,camera:()=>zt,canvas:()=>mn,envMat:()=>Dl,envMesh:()=>Th,initCamera:()=>Yp,initEnv:()=>_w,initLights:()=>vw,initRenderer:()=>qp,inputAxes:()=>Qx,meta:()=>pn,realLook:()=>yw,render:()=>Sw,renderer:()=>Zt,scene:()=>$t,setView:()=>mw,shadow:()=>En,toUI:()=>Kp,view:()=>Ll});var kt=i=>i<=-2.54?i:i<=5.904?-2.54+(i- -2.54)*1.25:i+2.1109999999999998,Gp=-.22,qA={plaza:[-4.565,4.174,-2.54,kt(5.904)],walk:{yard:[-4.1,3.75,-2.15,6.8],gate:[-.3,1.32,-2.75,-2],pier:[-.38,1.42,-4.78,-2.55],pond:[-4,3.6,-13,-3.3]},pondRect:[-3.5,3.2,-11,-3.9],table:{x:-3.7,z:kt(2.2),len:3.5,wid:1.2,top:.62},tableBlock:[-4.4,-3.05,kt(2.2)-1.75,kt(2.2)+1.75],intake:[-3.98,kt(1.25)],cutSpot:[-3.38,kt(2.28)],outStack:[[-3.98,kt(2.6)],[-3.98,kt(3.42)]],chef:[-2.78,kt(2.28)],dropSpot:[-2.5,kt(1.25)],pickSpot:[-2.5,kt(3.6)-.35],counter:{x0:-1.233,x1:1.901,z:kt(5.486),top:.78},stand:[-.2,1.55,kt(4.121),kt(4.892)],front:[[-.55,kt(6.36)],[.45,kt(6.36)],[1.45,kt(6.36)]],crowd:{x0:-4.1,x1:3.7,z0:kt(6.85),z1:kt(15)},pads:{hire:{c:[-1.687,kt(-1.548)],price:200,icon:"worker"},belt:{c:[-3.32,kt(-.264)],price:200,icon:"conv"},staff:{c:[2.901,kt(1.762)],price:400,icon:"staff"}},frame:[-3.3,kt(-1.75)],belt:[[-3.72,kt(-1.08)],[-3.72,kt(2.2)-1.75+.05]],start:[.6,1.2],gateX:.52};var ji={};var Zt,$t,zt,pn,Eh=1080,Ah=1920,mn,Wn={uRes:{value:new le(1,1)},uTime:{value:0},uVig:{value:0},uGr:{value:new xt(...(nr.gr||"1,1,1,1").split(",").map(Number))},uMS:{value:1},uMK:{value:1},uMT:{value:new P(1,1,1)}},Xp=new P(Math.cos(Math.PI/3)*Math.cos(2.2602),Math.sin(Math.PI/3),Math.cos(Math.PI/3)*Math.sin(2.2602)).normalize();function qp(){mn=Jl();let i=Kl(),e=Math.min(i.dpr,2);mn.width=Math.round(i.w*e),mn.height=Math.round(i.h*e);let t={alpha:!1,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"},n=mn.getContext("webgl2",t);if(!n)throw new Error("WebGL2 \u4E0D\u53EF\u7528");return Zt=new nh({canvas:mn,context:n,antialias:!0}),Zt.setPixelRatio(1),Zt.setSize(mn.width,mn.height,!1),Zt.outputColorSpace=gt,Zt.setClearColor(2765888,1),Zt.autoClear=!1,Eh=1080,Ah=Math.round(1080*mn.height/mn.width),Wn.uRes.value.set(mn.width,mn.height),$t=new zi,{renderer:Zt,W:Eh,H:Ah}}var Nr=null,Ll={cx:0,cy:0,w:0,h:0,zoom:1},Qx;function Yp(i){var n;pn=i,Qx=ji.mirror?{R:i.R.map(s=>-s),U:i.U}:i;let e=new P(...i.L),t=new P(...i.F);zt=new en(i.fov,i.aspect,i.near,i.far),zt.position.copy(e).addScaledVector(t,-i.D),zt.up.set(0,1,0),zt.lookAt(e),zt.updateMatrixWorld(),Nr=zt.clone(),Nr.updateProjectionMatrix(),Nr.updateMatrixWorld(),e1.multiplyMatrices(Nr.projectionMatrix,Nr.matrixWorldInverse),(n=ji.mirror)==null||n.project(Nr)}var e1=new Je,Yo=new P;function Zp(i,e,t,n=[0,0]){return Yo.set(i,e,t).project(Nr),n[0]=(Yo.x*.5+.5)*pn.fullW,n[1]=(.5-Yo.y*.5)*pn.fullH,n}var pw=9.6;function mw(i,e,t){var c;let n=t*pn.ppm,s=n*mn.height/mn.width,r=i-n/2,o=e-s/2;r=Math.max(0,Math.min(pn.fullW-n,r)),o=Math.max(0,Math.min(pn.fullH-70-s,o)),Ll.cx=r+n/2,Ll.cy=o+s/2,Ll.w=n,Ll.h=s;let a=ji.mirror?pn.fullW-r-n:r;zt.setViewOffset(pn.fullW,pn.fullH,a,o,n,s),zt.updateProjectionMatrix(),(c=ji.mirror)==null||c.project(zt),Dl.uniforms.uWin.value.set(ji.mirror?1-r/pn.fullW:r/pn.fullW,o/pn.fullH,(ji.mirror?-n:n)/pn.fullW,s/pn.fullH)}function Kp(i,e,t,n=[0,0]){return Yo.set(i,e,t).project(zt),n[0]=(Yo.x*.5+.5)*Eh,n[1]=(.5-Yo.y*.5)*Ah,n}var Jp="vec3 grade_(vec3 c, vec4 g){ c = pow(max(c * g.x, 0.0), vec3(g.y)); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, g.z); return clamp((c - 0.5) * g.w + 0.5, 0.0, 1.0); }",gw="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",xw=`precision highp float;
uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tFlow; uniform sampler2D tSh;
uniform vec4 uWin; uniform vec2 uRes; uniform vec2 uNF; uniform float uTime;
uniform vec3 uCamPos; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform float uWm; uniform float uHm; uniform float uD;
uniform mat4 uShVP; uniform float uShOn; uniform vec3 uShCol; uniform float uVig; uniform vec2 uBig; uniform vec4 uGr;
${Jp}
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
}`,Dl,Th,En={rt:null,cam:null,on:!0};function _w(i){let{col:e,dep:t,flow:n}=i;e.colorSpace=ei,e.generateMipmaps=!0,e.minFilter=Jn,e.magFilter=Dt,e.anisotropy=4,e.needsUpdate=!0,t.colorSpace=ei,t.generateMipmaps=!1,t.minFilter=t.magFilter=qt,t.needsUpdate=!0,n.colorSpace=ei,n.generateMipmaps=!1,n.minFilter=n.magFilter=Dt,n.needsUpdate=!0,En.rt=new yn(1024,1024,{depthBuffer:!0}),En.rt.depthTexture=new Hi(1024,1024),En.rt.depthTexture.type=$n,En.cam=new kn(-13,13,13,-13,1,80);let s=pn,r=new P(...s.L),o=new P(...s.F);Dl=new wt({vertexShader:gw,fragmentShader:xw,uniforms:{tCol:{value:e},tDep:{value:t},tFlow:{value:n},tSh:{value:En.rt.depthTexture},uWin:{value:new xt(0,0,1,1)},uRes:Wn.uRes,uNF:{value:new le(s.near,s.far)},uTime:Wn.uTime,uCamPos:{value:r.clone().addScaledVector(o,-s.D)},uR:{value:new P(...s.R)},uU:{value:new P(...s.U)},uF:{value:o},uWm:{value:s.Wm},uHm:{value:s.Hm},uD:{value:s.D},uBig:{value:new le(s.fullW,s.fullH)},uShVP:{value:new Je},uShOn:{value:1},uShCol:{value:new P(.6,.64,.74)},uVig:Wn.uVig,uGr:Wn.uGr},depthTest:!0,depthWrite:!0,depthFunc:co});let a=new it;a.setAttribute("position",new ft(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Th=new Ye(a,Dl),Th.frustumCulled=!1,t1.add(Th)}var t1=new zi;function vw(){$t.add(new Mr(13951743,13483954,1.7));let i=new Xi(16773340,3);i.position.copy(Xp).multiplyScalar(50),$t.add(i,i.target)}function yw(i,{k:e=1}={}){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t!==fn.prototype.onBeforeCompile&&t(s,r),Object.assign(s.uniforms,{uRes:Wn.uRes,uVig:Wn.uVig,uMS:Wn.uMS,uMK:Wn.uMK,uMT:Wn.uMT,uGr:Wn.uGr}),s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec2 uRes; uniform float uVig; uniform float uMS; uniform float uMK; uniform vec3 uMT; uniform vec4 uGr;
`+Jp+`
void main() {`).replace("#include <opaque_fragment>",`{ float l_ = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)); outgoingLight = mix(vec3(l_), outgoingLight, uMS) * uMK * uMT * ${e.toFixed(3)};
  outgoingLight = pow(grade_(pow(max(outgoingLight, 0.0), vec3(1.0 / 2.2)), uGr), vec3(2.2));
  vec2 d_ = gl_FragCoord.xy / uRes - 0.5; outgoingLight *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d_ * vec2(1.0, 1.25))); }
#include <opaque_fragment>`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>n+"|real"+e,i}var Wp=new P,Mw=new Ao;function Sw(i){if(En.on&&En.rt){let e=.025390625;Wp.set(Math.round(i[0]/e)*e,0,Math.round(i[1]/e)*e),En.cam.position.copy(Wp).addScaledVector(Xp,40),En.cam.lookAt(Wp),En.cam.updateMatrixWorld(),En.cam.updateProjectionMatrix();let t=[];$t.traverseVisible(n=>{((n.isMesh||n.isSkinnedMesh||n.isInstancedMesh)&&!n.castShadow||n.isPoints)&&t.push(n)});for(let n of t)n.visible=!1;$t.overrideMaterial=Mw,Zt.setRenderTarget(En.rt),Zt.clear(),Zt.render($t,En.cam),$t.overrideMaterial=null;for(let n of t)n.visible=!0;Zt.setRenderTarget(null),Dl.uniforms.uShVP.value.multiplyMatrices(En.cam.projectionMatrix,En.cam.matrixWorldInverse)}Zt.setRenderTarget(null),Zt.clear(),Zt.render(t1,zt),ji.mirror?ji.mirror.render(Zt,$t,zt):Zt.render($t,zt)}var Fl=(i,e,t)=>{let n=vi(i,e),s=n.getContext("2d");t(s);let r=new Nt(n);return r.colorSpace=gt,r.needsUpdate=!0,r.anisotropy=4,r},s1=(i,e)=>{let t=new Mn(i,e);return t.rotateX(-Math.PI/2),t};var iR=Fl(256,256,i=>{i.lineCap="round";for(let[e,t]of[[26,"rgba(16,24,32,0.42)"],[12,"#ffffff"]]){i.lineWidth=e,i.strokeStyle=t;for(let n=0;n<20;n++){let s=n/20*Math.PI*2;i.beginPath(),i.arc(128,128,112,s,s+Math.PI*2/20*.55),i.stroke()}}}),sR=new Ie("#ffffff"),rR=new Ie("#1fff19"),oR=new Ie("#ff2a1a");var jp=new wt({uniforms:{uT:{value:0},uA:{value:0},uC:{value:new Ie("#fff0b8")}},vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC; varying vec2 vU;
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
}`,transparent:!0,depthWrite:!1}),gi=new Ye(s1(2,2),jp);gi.renderOrder=4;gi.visible=!1;var n1="",i1=0,Rh=0;function r1(i,e,t,n){var c;let s=t?t.kind==="tile"?1.15:t.kind==="fish"?1.3:.9:0,r=t?t.kind+(t.kind==="fish"?"":t.p[0].toFixed(1)+t.p[1].toFixed(1)):"";r&&r!==n1&&(n1=r,i1=i);let o=t&&Math.hypot(t.p[0]-n[0],t.p[1]-n[1])<Math.max(.8,s*.9);if(Rh+=((t&&!o?1:0)-Rh)*Math.min(1,e*10),Rh<.01){gi.visible=!1;return}let a=bs((i-i1)/.3);t&&(gi.position.set(t.p[0],((c=t.y)!=null?c:0)+.04,t.p[1]),gi.userData.R=s),gi.scale.setScalar((gi.userData.R||1)*(.6+.4*a)),jp.uniforms.uT.value=i,jp.uniforms.uA.value=Rh*Vl(a),gi.visible=!0}var Ul=90,aR=.18*.6/.46*.6,o1=new Float32Array(Ul*2*3),a1=new Float32Array(Ul*2*2),Ko=new it;Ko.setAttribute("position",new ft(o1,3).setUsage(Ln));Ko.setAttribute("aU",new ft(a1,2).setUsage(Ln));{let i=[];for(let e=0;e<Ul-1;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}Ko.setIndex(i)}var Zo=new wt({uniforms:{uTime:{value:0},uS0:{value:0},uS1:{value:1},uA:{value:0},uC:{value:new Ie("#ffd23f")},uO:{value:new Ie("#5a3200")}},vertexShader:"attribute vec2 aU; varying vec2 vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uS0, uS1, uA; uniform vec3 uC, uO; varying vec2 vU;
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
}`,transparent:!0,depthWrite:!1,side:Vt}),vs=new Ye(Ko,Zo);vs.frustumCulled=!1;vs.renderOrder=4;vs.visible=!1;var bw=i=>{for(let e=0;e<2&&i.length>2;e++){let t=[i[0]];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1];n>0&&t.push([s*.75+o*.25,r*.75+a*.25]),n<i.length-2&&t.push([s*.25+o*.75,r*.25+a*.75])}t.push(i[i.length-1]),i=t}return i},Ch=0;function l1(i,e,t,n,s){if(Ch+=((s&&t&&t.length>1?1:0)-Ch)*Math.min(1,e*8),Ch<.01||!t||t.length<2){vs.visible=!1;return}let r=bw(t),o=[0];for(let u=1;u<r.length;u++)o.push(o[u-1]+Math.hypot(r[u][0]-r[u-1][0],r[u][1]-r[u-1][1]));let a=o[o.length-1];if(a<1.2){vs.visible=!1;return}let c=.42,l=1/(2*c),h=0;for(let u=0;u<Ul;u++){let f=Math.min(a,u/(Ul-1)*a);for(;h<o.length-2&&o[h+1]<f;)h++;let d=r[h],p=r[h+1],y=(f-o[h])/Math.max(1e-6,o[h+1]-o[h]),m=Gt(d[0],p[0],y),g=Gt(d[1],p[1],y),_=p[0]-d[0],S=p[1]-d[1],x=Math.hypot(_,S)||1,b=-S/x,M=_/x,E=n(m,g)+.03;o1.set([m+b*c,E,g+M*c,m-b*c,E,g-M*c],u*6),a1.set([f*l,.5,f*l,-.5],u*4)}Ko.attributes.position.needsUpdate=!0,Ko.attributes.aU.needsUpdate=!0,Object.assign(Zo.uniforms,{}),Zo.uniforms.uTime.value=i,Zo.uniforms.uS0.value=.9*l,Zo.uniforms.uS1.value=(a-.6)*l,Zo.uniforms.uA.value=Ch*.95,vs.visible=!0}var c1=new Vi(1,40,-.95,1.9);c1.rotateX(-Math.PI/2);c1.rotateY(-Math.PI/2);var lR=new wt({uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA, uT; varying vec2 vP;
void main(){ float r = length(vP); float edge = smoothstep(0.86, 0.97, r) * (1.0 - smoothstep(0.97, 1.0, r));
  float rip = 0.5 + 0.5 * sin(r * 24.0 - uT * 7.0);
  float a = (0.26 + 0.18 * rip * smoothstep(0.15, 0.9, r) + 0.45 * edge) * uA;
  gl_FragColor = vec4(vec3(0.62, 0.17, 0.18) + edge * 0.25, a);
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,side:Vt});var ww=Fl(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,240,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Tw=Fl(128,128,i=>{for(let e=0;e<7;e++){let t=64+Math.cos(e*.9)*22,n=64+Math.sin(e*1.7)*18,s=26+e%3*6,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,0.85)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.arc(t,n,s,0,7),i.fill()}}),Ew=Fl(128,128,i=>{i.strokeStyle="rgba(255,255,255,0.95)",i.lineWidth=9,i.beginPath(),i.arc(64,64,52,0,7),i.stroke(),i.lineWidth=4,i.beginPath(),i.arc(64,64,38,0,7),i.stroke()}),Aw=Fl(64,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.6,"rgba(255,250,220,0.7)"),e.addColorStop(1,"rgba(255,255,255,0.95)"),i.fillStyle=e;let t=i.createLinearGradient(0,0,64,0);i.fillRect(0,0,64,256),i.globalCompositeOperation="destination-in",t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.5,"rgba(0,0,0,1)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,64,256)}),Ih=[],Rw=new Mn(1,1),Cw=s1(1,1);function $p(i,e,t,n={}){let s=i==="glow"?ww:i==="puff"?Tw:i==="pillar"?Aw:Ew,r=new Ye(i==="splash"?Cw:Rw,new It({map:s,transparent:!0,depthWrite:!1,depthTest:i!=="glow",blending:i==="puff"?zs:Hs}));r.renderOrder=8,r.position.set(e[0],e[1],e[2]),$t.add(r),Ih.push({m:r,kind:i,t0:t,dur:n.dur||(i==="puff"?.55:i==="pillar"?.9:.6),size:n.size||1,p:[...e]})}var u1=(i,e)=>{$p("glow",[i[0],.6,i[1]],e,{size:4.2,dur:.55}),$p("pillar",[i[0],2,i[1]],e,{size:1.6,dur:.9}),$p("splash",[i[0],.06,i[1]],e,{size:3.2,dur:.6})};function h1(i){for(let e=Ih.length-1;e>=0;e--){let t=Ih[e],n=(i-t.t0)/t.dur;if(n>=1){$t.remove(t.m),t.m.material.dispose(),Ih.splice(e,1);continue}t.kind!=="splash"&&t.m.quaternion.copy(zt.quaternion),t.kind==="glow"?(t.m.scale.setScalar(t.size*(.4+.8*Fe(n))),t.m.material.opacity=1-n):t.kind==="pillar"?(t.m.scale.set(t.size*(1-.6*n),t.size*3.2,1),t.m.material.opacity=Math.sin(Math.PI*Math.min(1,n*1.3))):t.kind==="puff"?(t.m.scale.setScalar(t.size*(.5+.9*n)),t.m.position.y=t.p[1]+n*.5,t.m.material.opacity=.8*(1-n)):(t.m.scale.setScalar(t.size*(.3+.9*Fe(n))),t.m.material.opacity=.9*(1-n))}}function f1(){$t.add(gi,vs)}function d1(i=720){let e=new Float32Array(i*3);for(let r=0;r<i*3;r++)e[r]=Math.random();let t=new it;t.setAttribute("position",new ft(new Float32Array(i*3),3)),t.setAttribute("aSeed",new ft(e,3)),t.boundingSphere=new tn(new P,1e9);let n=new wt({uniforms:{uT:{value:0},uC:{value:new P},uBox:{value:new P(16,9,30)},uPx:{value:1}},vertexShader:`attribute vec3 aSeed; uniform float uT; uniform vec3 uC; uniform vec3 uBox; uniform float uPx; varying float vA;
void main(){
  vec3 p = aSeed * uBox; float sp = 0.7 + aSeed.x * 0.7;
  p.y -= uT * sp; p.x += sin(uT * 0.8 + aSeed.z * 30.0) * 0.35 + uT * 0.22; p.z += cos(uT * 0.6 + aSeed.y * 20.0) * 0.25 + uT * 0.08;
  vec3 w; w.xz = uC.xz + mod(p.xz - uC.xz + uBox.xz * 0.5, uBox.xz) - uBox.xz * 0.5; w.y = mod(p.y, uBox.y) - 0.3;
  vA = 0.5 + 0.5 * aSeed.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  gl_PointSize = (2.6 + aSeed.z * 4.4) * uPx;
}`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.0), a); }",transparent:!0,depthWrite:!1}),s=new mr(t,n);return s.frustumCulled=!1,s.renderOrder=9,$t.add(s),{p:s,update(r,o,a){n.uniforms.uT.value=r,n.uniforms.uC.value.set(o[0],0,o[1]),n.uniforms.uPx.value=a}}}function p1(i,e,t,n,s=1){f1(),vs.scale.setScalar(s);let r=(c,l)=>n(c*s,l*s)/s,o=0,a=0;return{frame(c){let l=i.hero,h=i.target;i.step>a&&(u1(e[i.step-1].p,c),a=i.step),r1(c,c-o,h&&{...h,y:n(...h.p)},l.p),gi.visible&&gi.scale.multiplyScalar(s);let u=[l.p,...l.path].map(([f,d])=>[f/s,d/s]);l1(c,c-o,u,r,h&&un(l.p,h.p)>1.45*s),h1(c),o=c},draw({W:c,hudY:l}){Et("hudBg",c-278,l),El(i.hero.cash.n*t,c-59,l)}}}function m1(i,e,t,n,s){let r=n.map(o=>{let a=new fr(e);return a.position.set(...o),i.add(a),a});return(o,a)=>{r.forEach((c,l)=>{let h=a(l);c.position.y=n[l][1]+.09*Math.sin(o*4+l),c.material=o>=h.catchAt?t:e,c.scale.setScalar(s*(1+.045*Math.sin(o*4+l))*Fe(1-h.row))})}}function g1(i,[e,t]){let{R:n,U:s,F:r}=pn,o=zt.position,a=u=>(e-o.x)*u[0]-o.y*u[1]+(t-o.z)*u[2],c=a(r),l=a(n)/c,h=a(s)/c;for(let u of[0,2])i.R[u]=n[u]-r[u]*l,i.U[u]=s[u]-r[u]*h}function x1(i,e,t){let{meta:n,canvas:s,camera:r}=Nl,o=t*n.ppm,a=o*s.height/s.width,c=Math.max(0,Math.min(n.fullW-o,i-o/2)),l=Math.max(0,Math.min(n.fullH-a,e-a/2));return r.setViewOffset(n.fullW,n.fullH,c,l,o,a),r.updateProjectionMatrix(),[c/n.fullW,l/n.fullH,o/n.fullW,a/n.fullH]}var Qp={R:[1,0,0],U:[0,0,-1]},Pw=9.23,Lw=x1,ni;function em(){let i=40*Math.PI/180,e=50*Math.PI/180,t=new P(-Math.sin(i)*Math.cos(e),-Math.sin(e),-Math.cos(i)*Math.cos(e)),n=new P(Math.cos(i),0,-Math.sin(i)),s=new P().crossVectors(n,t);Yp({R:n.toArray(),U:s.toArray(),F:t.toArray(),L:[0,0,8],D:76,fullW:6400,fullH:6400,ppm:100,fov:Math.atan(32/76)*360/Math.PI,aspect:1,near:20,far:135});let{scene:r,renderer:o}=Nl;r.background=new Ie(14476783);let a=new Xi(12707327,.61);a.position.set(-6,4,-9),ni=new Xi(16773608,2.05),ni.castShadow=!0,ni.shadow.mapSize.set(1024,1024),ni.shadow.bias=-11e-5,ni.shadow.normalBias=.012,ni.shadow.radius=2,Object.assign(ni.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.15,far:64}),ni.shadow.camera.updateProjectionMatrix(),o.shadowMap.enabled=!0,o.shadowMap.type=Sr,r.add(ni,ni.target,a,new Mr(15725055,13750764,1.56))}function Dw([,i]){ni.target.position.set(0,0,Math.round(i*16)/16),ni.position.set(9.3,24,ni.target.position.z+1.35),Zt.clear(),Zt.render($t,zt)}var hm={};Jo(hm,{atlas:()=>Kw,beforeRender:()=>$w,build:()=>jw,draw:()=>Jw});var{PI:Nw,cos:pR,sin:mR}=Math,Xn=class{constructor(e,t,n,s=!0){this.model=t,this.parts=[],this.root=new Xt,e.add(this.root),t.traverse(r=>{if(!r.isMesh)return;let o=new Ai(r.geometry,r.material,n);o.count=0,o.frustumCulled=!1,o.castShadow=s,o.receiveShadow=!0,o.instanceMatrix.setUsage(Ln),this.root.add(o),this.parts.push([r,o])})}begin(){for(let[,e]of this.parts)e.count=0}put(e,t=0,n=1,s=0,r=0,o=null){let a=this.model;a.position.copy(e),a.scale.setScalar(n),a.rotation.set(r,t,s,"YXZ"),o&&a.userData.pose(...o),a.updateMatrixWorld(!0);for(let[c,l]of this.parts)l.setMatrixAt(l.count++,c.matrixWorld)}flush(){for(let[,e]of this.parts)e.instanceMatrix.needsUpdate=!0,e.visible=e.count>0}};function tm(i=!1){let e=vi(192,192);e.width=e.height=192;let t=e.getContext("2d");t.translate(96,86),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#2f2332",t.fillStyle="#fffdfa",t.beginPath(),t.arc(0,0,79,0,Nw*2),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-13,75),t.lineTo(0,100),t.lineTo(13,75),t.stroke(),t.fill(),t.rotate(.69),t.lineWidth=7;for(let[s,r,o]of[[49,"#2e91bc",5],[46,"#ff5726",-4]])t.beginPath(),t.ellipse(0,o,s,s*1.12,0,1.96,7.465),t.bezierCurveTo(1,o+58,14,o+36,15,o+15),t.bezierCurveTo(16,o-7,-16,o-7,-15,o+15),t.bezierCurveTo(-13,o+35,-2,o+56,-s*.38,o+s*1.04),t.closePath(),t.fillStyle=r,t.strokeStyle="#261e2d",t.stroke(),t.fill();t.strokeStyle="#fff1bb",t.lineWidth=4,t.stroke();for(let s of[-1,1])t.beginPath(),t.moveTo(0,-4),t.quadraticCurveTo(s*43,-34,s*29,-41),t.stroke(),t.beginPath(),t.moveTo(0,-4),t.quadraticCurveTo(s*35,-7,s*46,9),t.stroke();i&&(t.resetTransform(),t.lineJoin="round",t.lineCap="round",t.beginPath(),t.moveTo(95,139),t.lineTo(122,165),t.lineTo(181,103),t.lineWidth=30,t.strokeStyle="#211923",t.stroke(),t.lineWidth=18,t.strokeStyle="#36ff10",t.stroke());let n=new gr(e);return n.colorSpace=gt,new Us({map:n,transparent:!0,depthWrite:!1})}var Pi=Math.PI,qn=Pi/2,Bl=(i,e,t)=>new P(i,e,t),Uh=i=>new Ie(i),v1=i=>Math.max(0,Math.min(1,i)),Qi=(i,e,t)=>{let n=v1((i-e)/(t-e));return n*n*(3-2*n)},Dh=(i,e,t,n=.24)=>Qi(i,e,e+n)*(1-Qi(i,t-n,t)),Ol=26.15-et.cut,Uw=9.1,nm=.15,im=2.68,sm=12.3-et.cut,Fw=i=>ct.beltLength*v1((i-50.98)/ct.beltBuild);function lm(i){let e=Math.min(qn,Math.max(0,(i-sm)/3.15));return{x:3.15*(Math.cos(e)-1)-Math.max(0,i-sm-3.15*qn),y:.36-.75*(1-Qi(i,-.4,1.9)),z:17.5-et.cut+.45*(1-Qi(i,0,4))-Math.min(sm,i)-3.15*Math.sin(e),yaw:qn+e}}var Ur=[0],Lh=lm(0);for(let i=1;i<=256;i++){let e=lm(i*ct.beltLength/256);Ur.push(Ur[i-1]+Math.hypot(e.x-Lh.x,e.y-Lh.y,e.z-Lh.z)),Lh=e}function y1(i){let e=i/ct.beltLength*Ur[256],t=0,n=256;for(;n-t>1;){let s=n+t>>1;Ur[s]<=e?t=s:n=s}return lm((t+(e-Ur[t])/(Ur[n]-Ur[t]))*ct.beltLength/256)}function Nh(i,e=16){let t=new Wa(i.map(([s,r])=>new le(s,r)),e),n=[];for(let s=0;s<=e;s++)for(let[r,o,a]of i)n.push(...Uh(a).toArray());return t.setAttribute("color",new Ze(n,3)),t}function ii(i,e,t=0,n=0,s=0){let r=new Xt;i.add(r),r.position.set(t,n,s),r.name=e;let o=new Map,a=new bt,c=new Mt({roughness:.79,metalness:.007}),l=new Mt({roughness:.9,vertexColors:!0}),h=new ui,u=new Ri(1,1,1,18),f=new hs(1,14,9);function d(S,x,b,M,E,v=1,w=1,R=1,I=0,L=0,U=0){o.has(S)||o.set(S,[]),a.position.set(b,M,E),a.scale.set(v,w,R),I.isQuaternion?a.quaternion.copy(I):a.rotation.set(I,L,U,"YXZ"),a.updateMatrix(),o.get(S).push([a.matrix.clone(),Uh(x)])}function p(){for(let[S,x]of o){let b=new Ai(S,S.attributes.color?l:c,x.length);b.castShadow=b.receiveShadow=!0,e.endsWith("firs")&&S.attributes.position.count>80&&(b.material=l.clone(),b.material.emissive.setRGB(.027,.04,.045));for(let M=0;M<x.length;M++)b.setMatrixAt(M,x[M][0]),b.setColorAt(M,x[M][1]);b.computeBoundingSphere(),r.add(b)}return o.clear(),r}let y=(...S)=>d(h,...S),m=(...S)=>d(f,...S);function g(S,x,b,M,E,v){d(u,S,x,b,M,E,v,E)}function _(S,x,b,M,E=null){let v=Bl(...x),w=Bl(...b),R=w.clone().sub(v),I=v.lerp(w,.5),L=R.length(),U=new Yt().setFromUnitVectors(Bl(0,1,0),R.normalize());d(E?h:u,S,...I.toArray(),M,L,E||M,U)}return{g:r,instance:d,box:y,round:m,post:g,beam:_,finish:p}}function Ow(i,e){let t=new hi;t.moveTo(-55,-50),t.lineTo(-55,52),t.lineTo(55,52),t.lineTo(55,-50),t.closePath();let n=new Os,s=new hi;for(let f=0;f<240;f++){let d=f*Pi/120,p=Math.cos(d),y=Math.sin(d),m=Uw/Math.pow(Math.abs(p)**im+Math.abs(y)**im,1/im),g=m*p,_=m*y,S=f===0?"moveTo":"lineTo";n[S](nm+g,_-Ol),s[S](g*1.001,_*1.001)}n.closePath(),s.closePath(),t.holes.push(n);let r=new Eo(t,124);r.rotateX(-qn);let o=new Mt({roughness:.91});o.onBeforeCompile=f=>{f.vertexShader=`varying vec2 coord;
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
            float road=boxDist(p-vec2(.08,${(8-et.cut/2).toFixed(3)}),vec2(1.53,${(7.51-et.cut/2).toFixed(3)}));
            float side=boxDist(p-vec2(12.,.8),vec2(9.,1.54));
            float secondary=boxDist(p-vec2(17.8,.8),vec2(5.));
            float earth=max(1.-smoothstep(-.27,.24,min(secondary,camp)),
                            1.-smoothstep(-.31,.38,side));
            earth=max(earth,(1.-smoothstep(-.31,.38,road))*(1.-smoothstep(${(14.05-et.cut).toFixed(3)},${(16.54-et.cut).toFixed(3)},p.y)));
            vec3 snow = vec3(.686,.728,.758) + grit;
            vec2 l=pow(abs(p-vec2(.15,${Ol.toFixed(3)})),vec2(2.68));
            float h = pow(l.x+l.y,1./2.68)-9.1;
            snow += .133*exp(-h*h*160.) + max(grain-.955,0.)*3.*exp(-abs(h)*.61);
            float rim = exp(-2.*abs(camp));
            float n = sin(dot(p,vec2(.39,.35)))*.38+sin(p.y*.55)*.25;
            vec3 pathColor = vec3(.626,.332,.234)*(1.+grit+n*.052)
                           - vec3(.155,.102,.059)*rim;
            vec3 base = mix(snow,pathColor,earth);
            // Cold fill from the crown mass, extending slightly beyond the trunks.
            float trees=boxDist(vec2(abs(p.x-.56)-17.89,p.y-${(11.47-et.cut/2).toFixed(3)}),vec2(13.,${(5.14-et.cut/2).toFixed(3)}));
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
        `)};let a=new Ye(r,o);a.name="Snow, paths & camp floor",a.receiveShadow=!0,i.add(a);let c=new Ye(new Vi(14,112),new It({color:3729374}));c.rotation.x=-qn,c.position.set(0,-2.2,Ol),i.add(c);let l=new Eo(s),h=new Ye(l,new It({color:new Ie(.079,.519,.879),transparent:!0,depthWrite:!1,blending:nl,premultipliedAlpha:!0}));h.rotation.x=-qn,h.position.set(nm,.011,Ol),h.renderOrder=0,h.name="Water absorption",i.add(h);let u=new Ye(l,new wt({uniforms:{clock:e},transparent:!0,depthWrite:!1,vertexShader:`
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
            }`}));u.rotation.x=-qn,u.position.set(nm,.019,Ol),u.name="Glacier melt",u.renderOrder=1,i.add(u)}function Bw(i){let e=Nh([[.02,.68,6718916],[.59,.792,8625119],[.663,.849,10075386],[.65,1.18,10863871],[.592,1.627,11653887],[.583,1.703,11982591],[.491,1.967,12903679],[.346,2.24,14086143],[.334,2.269,12902655],[.373,2.279,13166847],[.381,2.312,12968191],[.32,2.473,13823743],[.102,2.794,14940671],[.05,2.847,14874623],[0,2.867,15333375]],9);e.scale(1,1.01,1);let t=Nh([[.128,-.02,15112565],[.106,1.12,10051145]],9),n=4409,s=()=>(n=n*16807%2147483647,n/2147483647);for(let o of[-1,1]){let a=ii(i,o===1?"Eastern firs":"Western firs");for(let c=0;c<12;c++)for(let l=0;l<=9+Math.min(5,Math.max(0,c-1));l++){let h=o*((o<0?4.345:5.595)+1.102*c);h+=.006;let u=16.564+1.105*(l-9),f=1+(s()-.5)*.021,d=s()*6;u-et.cut<6.6||(u-=et.cut,a.instance(t,16777215,h,0,u,1,1,1,0,d),a.instance(e,15397366,h,0,u,f,f,f,0,d))}a.finish()}let r=ii(i,"Northern firs");for(let o=0;o<10;o++)for(let a=0;a<9;a++){let c=5.59+o*1.102,l=-4.38-a*1.113;r.instance(t,16777215,c,0,l),r.instance(e,15397366,c,0,l,1,1,1,0,s()*6)}r.finish()}var kw=()=>Nh([[.262,-.06,10307622],[.265,.09,13655095],[.263,.94,16225625],[.266,1.12,14583376],[.263,1.132,15510631],[.245,1.144,16763266],[.22,1.144,16773592],[.001,1.144,16769721]],20);function zw(i){let e=ii(i,"Log rampart");e.g.position.set(.085,0,.047),e.g.scale.z=1.013;let t=kw();for(let l=0;l<=18;l++){let h=5*(l-9)/9;(h<-1.14||h>1.46)&&e.instance(t,16777215,h,0,-5),Math.abs(h)>1.64&&e.instance(t,16777215,h,0,5),!(l===0||l===18)&&((h<-2.52||h>3.49)&&e.instance(t,16777215,-5,0,h),(h<-.78||h>2.34)&&e.instance(t,16777215,5,0,h))}for(let l=-9;l<=9;l++){let h=l*5/9+.8;Math.abs(l)>2&&e.instance(t,16777215,12.8,0,h),l!==9&&(e.instance(t,16777215,17.8-h+.8,0,-4.2),e.instance(t,16777215,17.8-h+.8,0,5.8))}for(let l of[-1,1])for(let u of[5,12.8]){let f=u<6,d=f?10527915:15242047,p=f?5396319:9386781,y=.81+l*.795;e.box(p,u,.57,y,.269,1.14,1.59),e.box(f?7896192:1143507,u,.57,y,.28,1.04,1.4);for(let m of[-1,1])e.box(p,u,.59,y+m*.67,.302,1.2,.256),e.box(d,u,.59,y+m*.67,.314,1.192,.232);for(let m of[.1,1.07])e.box(d,u,m,y,.308,.184,1.16);e.box(p,u,.58,y,.298,.176,1.39,-l*.535),e.box(d,u,.58,y,.302,.155,1.36,-l*.535)}e.finish();let n=ii(i,"Cast lock",5.64,-.011,.87),s=new Ya(.423,.105,10,24,Pi);n.instance(s,11848421,0,1.125,0,1,1,1,0,qn);for(let l of[-1,1])n.post(11387097,0,1.019,l*.422,.105,.399);n.box(2503241,-.125,.5,0,.073,.83,.86),n.finish();let r=new hi;r.moveTo(-.605,.975),r.lineTo(.605,.975),r.lineTo(.598,.505),r.absarc(0,.505,.598,0,-Pi,!0),r.closePath();let o=new Os;o.moveTo(-.109,.22),o.lineTo(.109,.22),o.lineTo(.07,.406),o.absarc(0,.56,.169,-1.14,4.285,!1),o.closePath(),r.holes.push(o);let a=new Ye(new Bs(r,{depth:.25,steps:1,bevelEnabled:!0,bevelSegments:3,bevelSize:.031,bevelThickness:.034}),new Mt({color:11979247,metalness:.09,roughness:.47}));a.rotation.y=qn,a.position.x=-.1,a.castShadow=a.receiveShadow=!0,n.g.add(a);let c=[];for(let l of[-1,1]){let h=ii(i,l<0?"Left slide":"Right slide",.15,.012,5.425);h.box(7812893,0,.552,0,1.525,1.094,.26);for(let u=-2;u<=2;u++)h.box(u%2?820979:1345772,u*.23,.57,.025,.228,.86,.23);for(let u of[-1,1])h.box(6959132,u*.667,.571,0,.235,1.151,.33),h.box(13926710,u*.667,.573,0,.215,1.137,.344),h.box(15508046,u*.667,1.143,0,.209,.02,.33);for(let u of[.09,1.047])h.box(7615512,0,u,0,1.14,.21,.3),h.box(14979131,0,u,0,1.12,.194,.309);h.box(16758092,0,1.159,0,1.114,.021,.298),h.box(6894365,0,.571,.058,1.355,.168,.187,0,0,-l*.576),h.box(11558187,0,.571,.065,1.315,.148,.184,0,0,-l*.576),c.push(h.finish())}return(l,h)=>{let u=Qi(l,0,1);for(let f=0;f<2;f++){let d=c[f];d.position.x=.14+(f===0?-1:1)*(.79+1.48*u),d.position.y=.01-1.36*Qi(h,.38,.67),d.visible=h<.67}}}function _1(i,e,t,n=.114,s=.034){let r=Bl(...e),o=Bl(...t),a=r.clone().lerp(o,.5);a.y-=n*2;let c=new xr(r,a,o),l=new vr(c,98,s,8,!1),h=[];for(let f=0;f<l.attributes.uv.count;f++){let d=l.attributes.uv,p=Math.sin((d.getX(f)*22-d.getY(f)*3)*Pi*2),y=Uh(16764787).multiplyScalar(.87+.18*p);h.push(...y.toArray())}l.setAttribute("color",new Ze(h,3));let u=new Ye(l,new Mt({vertexColors:!0}));u.castShadow=u.receiveShadow=!0,i.add(u)}function Hw(i){let e=ii(i,"Recruitment lodge",.08,0,-5.59);for(let a of[-1,1]){for(let c=0;c<5;c++)e.box(c%2===0?9457966:10376751,a*1.048,.796,(c-2)*.338,.184,1.586,.334);for(let c=0;c<3;c++)e.box(c%2===0?8076836:9519909,a*(.643+.185*c),.764,.838,.181,1.523,.153);e.box(5842196,a*.546,.777,.912,.158,1.547,.168),e.box(10310703,a*.535,.777,.963,.135,1.53,.107),e.box(6172448,a*1.054,.755,.855,.147,1.53,.192),e.box(5842708,a*1.048,.755,-.801,.175,1.53,.174),e.box(8537384,a*.636,2.125,0,1.97,.32,2.17,0,0,-a*.828),e.box(6304550,a*.643,2.094,1.075,2.012,.19,.054,0,0,-a*.83)}e.box(3742999,0,.88,-.62,2.1,1.76,.18),e.box(5581856,0,.035,.124,1.2,.06,1.34),e.box(6500380,0,1.431,.909,1.285,.181,.16);for(let a=0;a<6;a++)e.box(a%2===0?10837044:9455142,0,1.57+a*.183,.764,2.27-.351*a,.179,.254);e.finish();let t=new hi;t.moveTo(-1.28,1.5),t.bezierCurveTo(-1.49,1.49,-1.47,1.86,-1.25,2.064),t.lineTo(-.275,3.103),t.bezierCurveTo(-.112,3.28,.127,3.28,.3,3.092),t.lineTo(1.325,1.976),t.bezierCurveTo(1.472,1.79,1.499,1.42,1.263,1.51),t.lineTo(.03,2.88),t.closePath();let n=new Bs(t,{depth:2.01,steps:7,bevelSegments:5,bevelThickness:.125,bevelSize:.079}),s=n.attributes.position;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a);s.setY(a,s.getY(a)+.04*Math.sin(2.91*c+3.24*l)+.022*Math.sin(6*c-3.9*l))}n.computeVertexNormals();let r=new Ye(n,new Mt({color:14804980,roughness:.86}));r.position.z=-1.004,r.castShadow=r.receiveShadow=!0,e.g.add(r);let o=ii(i,"Rope line",.19,0,-3.025);for(let a of[-1,1])o.post(11755569,a*.915,.41,0,.189,.82),o.post(16369798,a*.915,.824,0,.187,.035),o.post(16772031,a*.915,.845,0,.171,.008),_1(o.g,[a*.915,.58,0],[a*.915,.67,-1.56],.121,.036);return _1(o.g,[-.915,.55,0],[.915,.55,0],.143,.037),o.finish(),a=>{let c=1-Dh(a,12.54,14.19,.14)-Dh(a,28.69,29.86,.12)-Dh(a,30.24,31.4,.12);o.g.visible=c>.01,o.g.scale.y=Math.max(c,.001)}}function Vw(i){let e=ii(i,"Bucket and gear"),t=Nh([[.217,.016,9978904],[.256,.09,12281894],[.312,.52,13993004],[.33,.6,15833907],[.309,.651,16762456],[.25,.644,16760911],[.24,.586,11825186],[.212,.251,11031068]],15);e.instance(t,16777215,-4.26,0,-4.13),e.post(1826530,-4.26,.497,-4.13,.244,.031),e.post(7750190,-4.26,.186,-4.13,.27,.046);for(let n of[.18,.46])e.post(7750190,-4.26,n,-4.13,n>.4?.313:.28,.069);e.beam(7419671,[3.24,.07,-3.27],[3.51,1.48,-4.49],.052),e.beam(12486729,[3.32,.43,-3.61],[3.51,1.49,-4.5],.032),e.round(3745568,3.37,.487,-3.58,.102,.105,.157),e.beam(11967330,[3.51,1.49,-4.5],[3.33,.521,-3.6],.008),e.finish();for(let[n,s,r,o]of[[3.62,0,-4.194,-.21],[4.13,0,-3.41,.17],[3.82,.626,-3.992,.41]]){let a=ii(i,"Supplies",n,s,r);a.g.rotation.y=o,a.box(11368529,0,.317,0,.593,.598,.591);for(let c=-2;c<=2;c++){let l=c%2===0?12160880:11766121;a.box(l,0,.317,.117*c,.598,.61,.109),a.box(l,.117*c,.317,0,.113,.597,.604)}for(let c of[-1,1])for(let l of[-1,1])a.box(14265987,c*.288,.317,l*.288,.079,.648,.079),a.box(15845794,c*.288,.317+l*.285,0,.08,.082,.646),a.box(16107676,0,.317+l*.285,c*.288,.646,.081,.08);a.finish()}}function M1(i=512){let e=vi(i,i),t=new gr(e);t.colorSpace=gt,t.anisotropy=4;let n=e.getContext("2d");return n.lineJoin="round",n.lineCap="round",{ctx:n,map:t}}function am(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100);let s=i.createLinearGradient(0,-27,0,27);s.addColorStop(0,"#c6ff06"),s.addColorStop(.5,"#70f801"),s.addColorStop(1,"#32bb03"),i.beginPath(),Gn(i,-49,-27,98,54,6),i.lineWidth=5,i.strokeStyle="#121900",i.stroke(),i.fillStyle=s,i.fill(),i.fillStyle="#ffffce",i.beginPath(),i.ellipse(0,0,22,20,0,0,2*Pi),i.fill();for(let r of[-1,1])for(let o of[-1,1])i.beginPath(),i.arc(r*36,o*14,3,0,2*Pi),i.fill();i.font="900 36px Arial",i.textAlign="center",i.fillStyle="#48c709",i.fillText("$",0,12),i.restore()}function S1(i,e,t,n,s=158){i.save(),i.textAlign="center",i.font='900 147px Impact, "Arial Black", sans-serif',i.translate(e,t),i.scale(s/i.measureText(n).width,1),i.strokeStyle="#110e0b",i.lineWidth=29,i.strokeText(n,0,9),i.strokeText(n,0,0),i.fillStyle="#ffffff",i.fillText(n,0,0),i.restore()}function Gw(i,e){i.save(),i.translate(256,171);function t(n,s=!0,r=14){i.beginPath();for(let[o,a]of n)i.lineTo(o,a);s&&i.closePath(),i.lineWidth=r,i.strokeStyle="#180e0b",i.fillStyle="#fbf7f3",i.stroke(),s&&i.fill()}if(e==="land")for(let n=0;n<4;n++)t([[-16,-29],[-16,-74],[-48,-74],[0,-119],[48,-74],[16,-74],[16,-29]]),i.rotate(qn);if(e==="tower"&&(t([[-128,5],[0,85],[128,5]],!1,25),i.strokeStyle="#fff",i.lineWidth=10,i.stroke(),t([[-14,98],[-14,-54],[-40,-54],[0,-110],[40,-54],[14,-54],[14,98]]),i.beginPath(),i.moveTo(-134,14),i.bezierCurveTo(-80,-63,80,-63,134,14),i.lineWidth=51,i.strokeStyle="#180e0b",i.stroke(),i.lineWidth=27,i.strokeStyle="#f6f4f0",i.stroke()),e==="belt"){i.rotate(.54),i.beginPath(),Gn(i,-134,-10,268,60,30),i.strokeStyle="#1b1511",i.lineWidth=11,i.stroke(),i.fillStyle="#fff9f0",i.fill();for(let n of[-105,105])i.beginPath(),i.arc(n,20,18,0,2*Pi),i.lineWidth=6,i.stroke();t([[-114,-10],[-65,-95],[143,-95],[101,-10]]);for(let n of[-50,5,60])t([[n,-12],[n+46,-94]],!1,9);t([[112,-7],[147,-87],[150,-33],[123,28]])}i.restore()}function rm(i,e,t,n,s,r,o){let{ctx:a,map:c}=M1(),l=new Ye(new Mn(s,s),new It({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));l.rotation.x=-qn,l.position.set(t,.016,n),l.name="Upgrade: "+e,l.renderOrder=2,i.add(l);let h=-1,u=r;return(f=r,d=r)=>{if(l.visible=f!==0,!(!l.visible||h===f&&d===u)){if(h=f,u=d,a.clearRect(0,0,512,512),a.save(),a.fillStyle=e==="collect"?"#a36b59":"#74493f",a.beginPath(),Gn(a,28,28,456,456,49),a.fill(),f<u&&(a.save(),a.clip(),a.fillStyle="#29fc00",a.fillRect(0,512*f/u,512,512),a.restore()),e==="collect")a.lineWidth=37,a.strokeStyle="#301915",a.stroke(),a.lineWidth=26,a.strokeStyle="#fafaf4",a.stroke(),am(a,256,256,206);else{for(let p=0;p<4;p++)a.beginPath(),a.moveTo(28,157),a.lineTo(28,72),a.quadraticCurveTo(28,28,72,28),a.lineTo(157,28),a.lineWidth=43,a.strokeStyle="#291815",a.stroke(),a.lineWidth=32,a.strokeStyle="#fff9f5",a.stroke(),a.translate(512,0),a.rotate(qn);o?(a.save(),a.translate(256,164),a.rotate(qn),a.drawImage(o,69,90,78,76,-105,-105,210,210),a.restore()):Gw(a,e),am(a,149,360,152),S1(a,334,408,f,Math.max(105,String(f).length*(f===100?73:91)))}a.restore(),c.needsUpdate=!0}}}function Ww(i,e){let t=rm(i,"recruit",...Ui[0].p,1.92,Ui[0].price,e),n=rm(i,"tower",3.42,3.29,1.75,30),s=rm(i,"belt",1.62,3.26,1.75,30),{ctx:r,map:o}=M1(384),a=new fr(new Us({map:o,depthWrite:!1,depthTest:!1,toneMapped:!1}));a.position.set(.19,2.01,-4.18),a.scale.set(1.3,1.36,1),a.center.set(.5,.025),a.renderOrder=3,a.name="Hiring price",i.add(a);let c=-1;function l(h,u){if(c===h||(c=h,a.visible=h>0,!a.visible))return;r.clearRect(0,0,384,384),r.save(),r.beginPath(),r.moveTo(192,371),r.lineTo(148,329),r.arc(192,174,162,1.84,7.585),r.closePath();let f=r.createLinearGradient(0,12,0,368);f.addColorStop(0,"#f4f7f8"),f.addColorStop(1,"#ccd1d3"),r.strokeStyle="#433829",r.lineWidth=3,r.stroke(),r.fillStyle=f,r.fill(),u<1&&(r.save(),r.clip(),r.fillStyle="#23fa08",r.fillRect(0,376*u,384,384),r.restore()),r.translate(207,6),r.rotate(.156),am(r,0,95,163),r.scale(.84,.85),S1(r,0,287,h,h<10?83:157),r.restore(),o.needsUpdate=!0}return({guards:h,due:u,unlocked:f})=>{let d=h<3?u:0,p=Ui[h].price;t(d,p),l(d,d/p),n(f.towers?0:h===3?u:30),s(f.belt?0:f.towers?u:30)}}function Xw(i){let e=ii(i,"Fish counter",-4.43,0,.79);e.box(12677696,0,.736,0,1.98,.158,5.66),e.box(16757361,0,.816,0,1.958,.048,5.636);for(let n of[-1,1])for(let s of[-1,1])e.box(11886123,n*.75,.35,s*2.5,.204,.7,.345);e.box(6971491,-.768,.879,.24,.513,.076,.45),e.box(6642788,-.767,1.289,.24,.322,.818,.356),e.box(9933980,-.769,1.689,.24,.38,.082,.396),e.box(1220570,-.769,1.764,.24,.237,.079,.216),e.box(3155238,-.58,1.28,.24,.045,.626,.134),e.finish();let t=ii(i,"Guillotine",-4.44,0,1.08);return t.box(13221059,.077,.18,0,1.377,.333,.042),t.box(15062996,.077,.034,0,1.38,.048,.049),t.box(6308680,.079,.346,0,1.394,.113,.098),t.box(9204594,.079,.401,0,1.385,.02,.095),t.finish(),n=>{let s=n<0?0:Math.pow(.5-.5*Math.cos(n*2*Pi*6),2);t.g.position.y=1.061-.243*s}}var qw=`
    varying vec2 st;
    void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;function b1(i,e,t,n=!1){let s=new wt({transparent:!0,depthWrite:!1,side:Vt,blending:Hs,uniforms:{clock:t,fade:{value:1},tint:{value:Uh(n?2412287:16755995)}},vertexShader:qw,fragmentShader:`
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
                    float head=${ct.beltLength.toFixed(3)}*clamp((clock-50.98)/${ct.beltBuild.toFixed(3)},0.,1.);
                    fadeAt=1.-smoothstep(.2,5.7,head-st.x);
                #endif
                gl_FragColor=vec4(tint+vec3(.72)*pow(ray,22.),amount*fadeAt*fade);
                #include <colorspace_fragment>
            }`}),r=new Ye(e,s);return r.renderOrder=4,i.add(r),r}function om(i,e,t,n,s,r,o,a,c=!1,l=4){let h=l===4?s*1.41:s,u=new Ri(h,h,r,l,1,!0,Pi/4),f=u.attributes.uv;for(let y=0;y<f.count;y++)f.setX(y,f.getX(y)*s*7);let d=b1(i,u,e,c);d.position.set(t,r/2,n);let p=new Ye(new Vi(h,l,Math.PI/4),new It({color:c?6094847:16768095,transparent:!0,blending:Hs,depthWrite:!1}));return p.position.set(t,.05,n),p.rotation.x=-qn,p.renderOrder=4,i.add(p),y=>{let m=(y-o)/a;if(p.visible=d.visible=m>=0&&m<=1,!d.visible)return;let g=Math.min(1,1.7*Math.sin(Pi*m));d.scale.y=.3+.7*Qi(m,0,.17),d.position.y=r*d.scale.y*.5,d.material.uniforms.fade.value=1.26*g,p.material.opacity=g}}function Yw(i,e){let t=[];for(let n of[-1,1]){let s=ii(i,"Watchtower frame",n*2.76+.08,0,6.37),r=ii(i,"Raised platform",n*2.76+.08,0,6.37);for(let o of[-1,1]){for(let a of[-1,1])s.beam(10903093,[o*.434,0,a*.443],[o*.39,.94,a*.39],.122,.122);s.box(10048815,o*.43,.101,0,.103,.11,.869),s.box(9324845,0,.124,o*.43,.879,.12,.11),s.box(9456171,o*.417,.465,0,.119,.146,1.09,.728),s.box(8536867,0,.464,o*.415,1.11,.142,.124,0,0,.71)}for(let o=-1;o<=1;o++){r.box(o===0?14125637:13797191,0,.955,o*.366,1.103,.13,.358);for(let a of[-1,1])r.post(7820361,a*.415,1.022,o*.364,.017,.014)}s.finish(),r.finish(),t.push(om(i,e,n*2.76,6.21,.6,2.95,48.16,.52)),t.push(om(i,e,n*2.76,6.21,.6,3.45,n<0?48.81:49.19,.424,!0)),t.push(o=>{let a=Qi(o,47.915,48.09);s.g.visible=a>0,s.g.scale.y=Math.max(.005,a),r.g.visible=o>47.93,r.g.position.y=3.65*(1-Qi(o,47.909,48.219))+.085*Dh(o,48.22,48.34,.058)})}return t.push(...[12.56,28.77,30.29].map(n=>om(i,e,.19,-4.17,.879,3.44,n,.48,!0,36))),n=>t.forEach(s=>s(n))}function Zw(i,e){let t=new Xt;t.name="Moving conveyor",i.add(t);let n=256,s=ct.beltLength,r=[];function o(h,u,f,d,p){let y=new it,m=[],g=[],_=[];for(let x=0;x<=n;x++){let b=s*x/n,M=y1(b),E=Math.sin(M.yaw),v=Math.cos(M.yaw);if(m.push(M.x+E*h,M.y+u,M.z+v*h,M.x+E*f,M.y+d,M.z+v*f),g.push(b,0,b,1),x>0){let w=(x-1)*2;_.push(w,w+1,w+2,w+1,w+3,w+2)}}if(y.setAttribute("position",new Ze(m,3)),y.setAttribute("uv",new Ze(g,2)),y.setIndex(_),y.computeVertexNormals(),y.computeBoundingSphere(),r.push(y),!p)return y;let S=new Ye(y,p);S.castShadow=S.receiveShadow=!0,t.add(S)}let a=new Mt({color:16777215,roughness:.72});a.onBeforeCompile=h=>{h.uniforms.clock=e,h.vertexShader=`varying vec2 track;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 track=uv;`),h.fragmentShader=`varying vec2 track;
uniform float clock;
`+h.fragmentShader.replace("#include <map_fragment>",`
            float cycles=(track.x-${ct.beltSpeed.toFixed(3)}*(clock-50.98))/${ct.beltPitch.toFixed(3)};
            float teeth=1.-smoothstep(.129,.145,abs(fract(cycles)-.5));
            float edge=smoothstep(0.,.11,min(track.y,1.-track.y));
            float at=${ct.beltLength.toFixed(3)}*clamp((clock-50.98)/${ct.beltBuild.toFixed(3)},0.,1.);
            float front=(1.-smoothstep(.45,4.4,at-track.x))*(1.-smoothstep(52.22,52.48,clock));
            diffuseColor.rgb=mix(vec3(.056,.052,.065),vec3(.003,.002,.005),teeth)*(.68+.32*edge);
            totalEmissiveRadiance += vec3(1.96,1.32,.09)*front;
        `)};let c=new Mt({color:15899462,roughness:.63,side:Vt}),l=new Mt({color:12741425,roughness:.73,side:Vt});o(-.76,0,.76,0,a);for(let h of[-1,1]){o(h*.758,.048,h*.926,.048,c),o(h*.758,.048,h*.758,-.21,l),o(h*.926,.048,h*.926,-.175,l);let u=b1(t,o(h*.927,.044,h*.927,2.26,null),e);u.material.defines={BELT:1}}return h=>{if(t.visible=h>50.98,!t.visible)return;let u=Math.min(n,Math.ceil(n*Fw(h)/s))*6;for(let f of r)f.setDrawRange(0,u);for(let f of t.children)f.isMesh&&f.material.isShaderMaterial&&(f.visible=h<52.47,f.material.uniforms.fade.value=1.63*(1-Qi(h,52.24,52.68)))}}function w1(i){let e=new Xt;e.name="Frozen outpost";let t={value:0};Ow(e,t),Bw(e),Vw(e);let n=zw(e),s=Hw(e),r=Xw(e),o=Ww(e,i),a={value:0},c=Yw(e,t),l=Zw(e,a);return e.userData.update=(h,u)=>{let f=g=>{var _;return h-((_=u.unlocked[g])!=null?_:1/0)},d=f("belt"),p=f("towers"),y=h-u.hiredAt;t.value=h,n(u.gate,d),s(y<1.4?12.56+y:0),o(u),r(u.raw?h:-1);let m=p>=0?47.92+p:y<.55?12.56+y:0;c(m),a.value=d>=0?50.98+d:0,l(a.value)},e.userData.belt=y1,e}var rn=(...i)=>new P(...i),Li=Math.PI/2,um,cm,Kw=()=>({});function Jw(i,e){um.draw(e)}function $w(i,e){cm(i,e),um.frame(i),g1(Qp,k.hero.p)}async function jw(){var q,j;em();let i=$t,e=V=>(i.add(V),V),t=e(w1(await zr("assets/ui/Training.png"))),n=e(_x()),s=e(ep());s.position.set(.15,0,-4.17);let r=n.getObjectByName("Hooded parka").material.clone();n.traverse(V=>{V.isMesh&&(V.material=r)});let o=Array.from({length:3},()=>e(ep())),a=Array.from({length:6},()=>{let V=e(Mx()),ae=new Map;return V.traverse(he=>{he.isMesh&&(ae.has(he.material)||ae.set(he.material,he.material.clone()),he.material=ae.get(he.material))}),V.userData.fur=[...ae.values()],V}),c=Rx(i),l=d1(176),h=new Xn(i,oh(ct.school),ct.school,!1),u=new Xn(i,oh(),100),f=new Xn(i,Tx(),140),d=new Xn(i,Ex(),128),p=new Xn(i,yx(),160,!1),y=new Xn(i,Qd(),12),m=new Xn(i,new Ye(new To(.049,1).scale(1,.91,1.68),new It({color:9110291})),120,!1),g=new Xn(i,new Ye(new Xa(.055),new It({color:16774800})),100,!1),_=new Xn(i,new Ye(new To(.35,1),new It({color:16185087,transparent:!0,opacity:.47,depthWrite:!1})),144,!1),S=new Xn(i,new Ye(new ui(.13,.037,.091),new It({color:9106944})),144,!1),x=new Xn(i,oh(),10,!1);for(let[,V]of x.parts)V.material=V.material.clone(),V.material.emissive.setHex(16717413),V.material.emissiveIntensity=.39;let b=[h,u,f,d,p,y,m,g,x,_,S];function M({p:[V,ae,he],t:De,id:Me},pe){let F=(pe-De-.042)/.55;if(!(F<0||F>=1))for(let H=0;H<6;H++){let ne=H*2.4+Me+he,re=.22+.47*F,Q=re*Math.cos(ne),me=re*Math.sin(ne);_.put(rn(V-.31+Q,ae-1.24+.18*H+F*.7,he+me),ne,(1-Fe(F))*(.74+.52*gn(ne))),S.put(rn(V-.16+Q*1.52,ae-.65+F*(3+gn(ne)*2.4-5*F),he+me*1.52),ne+F*7,1.14-F,ne-F*6)}}function E(V,ae,he,De){if(!(De<0||De>=1))for(let Me=0;Me<12;Me++){let pe=Me*2.4,F=(1+gn(Me))*De;m.put(rn(V+F*Math.cos(pe),ae+De*(2+gn(Me+1)*3-5*De),he+F*Math.sin(pe)),pe,1-De,De*6)}}let v=h.parts[0][1].geometry.getAttribute("swimStroke"),w=m1(i,tm(),tm(!0),[-2.13,-.48,1.23,3.02].map((V,ae)=>[-7.14-ae%2*.72,2.53,V]),1.01),R=V=>k.queue.columns[2+V*2].people[0];um=p1(k,Ui,1,()=>0);let I=k.croc?()=>k.croc.school:Yl(ct.school,et.cut),L=(j=(q=et).drawCroc)==null?void 0:j.call(q,i,k.croc),U=new Fs,D=new Je,O=new tn(rn(),.99),Y=new Pn(rn(-15.6,-.6,-5.2),rn(-5.15,3.2,5.9));p.root.name="Market queue";function X(V){for(let ae of I(V)){if(ae.caught)continue;let he=O.center.set(ae.x,-ae.depth+.068*Math.sin(.73*V+ae.bias),ae.z-et.cut);U.intersectsSphere(O)&&(v.setXYZ(h.parts[0][1].count,ae.phase,.088,.025),h.put(he,ae.yaw,ae.size,.065*Math.sin(ae.phase*.44),0,[V,"run",ae.phase]))}v.needsUpdate=!0}function ie(V){var H,ne,re;let ae=k.hero,he=V-k.castAt,De=Pl(V),Me=V-k.hitAt;n.position.set(ae.p[0]+De.x,De.y,ae.p[1]+De.z),n.rotation.y=ae.heading;let pe=-(De.x*Math.cos(ae.heading)-De.z*Math.sin(ae.heading))*1.12;n.userData.motion={...ae.motion,load:ae.motion.hold,speed:ae.motion.pace,phase:ae.phase,cast:_s()?26+he*60:-1,flinch:De.lean,roll:pe,twist:pe*.71};let F=1-Fe(Me/.18)+.42*(1-Fe(Math.abs(Me-.25)/.083));if(r.emissive.setRGB(.87*F,.05*F,.016*F),Me<.42)for(let Q=0;Q<8;Q++){let me=Q*.785+Me*4,xe=.53+Me*1.65;g.put(rn(ae.p[0]+xe*Math.cos(me),1.75+.37*Math.sin(me)+Me*1.5,ae.p[1]+xe*Math.sin(me)),me,2.78*(1-Me/.42),me)}if(n.userData.pose(V),s.visible=k.guards<3&&V-k.hiredAt>.64,s.userData.pose(V,"idle",1),o.forEach((Q,me)=>{var fe;let xe=k.guardsList[me];if(Q.visible=!!xe,!xe)return;let G=V-xe.fire,ce=Fe(G/.105)*(1-Fe((G-.15)/.28));Q.position.set(xe.p[0],xe.height,xe.p[1]),Q.rotation.y=er(xe.yaw,(fe=xe.throwYaw)!=null?fe:xe.yaw,ce),Q.userData.ready=Fe((xe.p[1]-4.38)/1.34),Q.userData.motion={speed:xe.run,phase:xe.travel*4.08+2.13*me,throw:ce,thrust:Fe(G/.087)*(1-Fe((G-.093)/.19))},Q.userData.pose(V,"idle",me*2.13),Q.userData.weapon.visible=G>=.32,Q.userData.weapon.scale.setScalar(Fe((G-.32)/.13))}),a.forEach((Q,me)=>{let xe=k.raid[me];if(Q.visible=!!xe,!xe)return;let G=xe.hit?V-xe.hit:-1;Q.position.set(xe.p[0],0,xe.p[1]),Q.rotation.y=xe.yaw,Q.scale.setScalar(1-Fe((G-1.35)/.35));let ce=xe.escape?"carry":xe.rear>0?"attack":"run";Q.userData.pose(V,ce,xe.id,xe.rear,G,"v",xe.travel),!xe.hit&&xe.rear>0&&(ce==="attack"&&k.fish&&(xe.grip=$s(Math.min(4,k.fish-1))),xe.grip&&Q.userData.grab(rn(...xe.grip),xe.rear*.86*(xe.escape?1-Fe((V-xe.escape)/.15):1)));for(let fe of Q.userData.fur){let ue=G>=0?1-Fe(G/.36):0;fe.color.setRGB(1,1-.81*ue,1-.78*ue)}E(xe.p[0],1.17,xe.p[1],G/.47),xe.caught&&V-xe.escape>=.29&&u.put(Q.userData.mouth.getWorldPosition(rn()),xe.yaw+Li,.77,Li)}),U.intersectsBox(Y)){for(let Q=0;Q<11;Q++)for(let me=0;me<12;me++){let xe=(H=k.queue.columns[me])==null?void 0:H.slots[Q];if((xe==null?void 0:xe.scale)===0)continue;let G=Q*2.22+me*4.42,ce=(ne=xe==null?void 0:xe.row)!=null?ne:Q,fe=xe?Fe((V-xe.catchAt+.2)/.2):0,ue=(xe==null?void 0:xe.step)||0,ge=Math.sin(V*15+G)*ue,ke=.16*fe+.056*Math.max(0,Math.sin(V*7.47+G))**3+.09*Math.abs(ge);p.put(rn(Sh(ce)+.068*Math.sin(G+V*3)+.11*fe,ke,bh(me)+.094*Math.cos(G)+.046*ge),1.27+.15*Math.sin(G)+.13*ge,1.03*((re=xe==null?void 0:xe.scale)!=null?re:1),.032*Math.sin(G+V*4)+.08*ge,-.087+.11*fe+.14*ue,[V,fe,G])}for(let Q of k.queue.columns)if(Q)for(let me of Q.sales)M(me,V)}w(V,R)}cm=(V,ae)=>{var ne;b.forEach(re=>re.begin()),t.userData.update(V,k),l.update(V,[ae[0],ae[2]],mn.width/810),D.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse),U.setFromProjectionMatrix(D),ie(V),X(V),L==null||L(V,u);let he=k.hero;E(-4.42,1.15,1.04,(V-k.cutAt)/.19);let De=(ne=k.croc)==null?void 0:ne.fumble,Me=De&&V-De.at<.26,pe=Me?De.start:k.castAt,F=c(_s()||Me?V-pe+.43:-1,n,rn(...k.castPoint||[0,0,0]),Me?Fe((V-De.at)/.26):0);if(F)for(let re=0;re<8;re++)u.put(F.clone().add(rn(.71*Math.cos(re*2.4),-.42,.71*Math.sin(re*2.4))),re*2,.61,Li);for(let re=0;re<k.fish;re++)u.put(rn(...$s(re)),he.heading-Li,.954,Li+.16+.043*Math.sin(re+V*6));for(let re=0;re<k.raw;re++)u.put(rn(...wh(re)),Math.PI,1,-Li);for(let re=0;re<k.food;re++)f.put(rn(...Il(re)),3.03,1.06);let H=Pl(V);for(let re of sn.bills.items)d.put(rn(...re.p).add(rn(H.x,H.y,H.z)),Li+he.heading,1.34);for(let re of k.flights){let Q=rn(...re.p),me=Math.min(1,re.age/re.duration);if(re.kind==="bill"?d.put(Q,he.heading+Li+re.spin*Math.sin(me*Math.PI),1.34,.47*Math.sin(me*Math.PI)):re.kind==="spear"?y.put(Q,re.yaw,1,0,-.3+.66*me):re.kind==="steak"?f.put(Q,Math.PI+me,1.06,0,.34*Math.sin(me*3.14)):(re.kind==="stolen"?x:u).put(Q,he.heading-Li+Math.sin(Math.PI*me),.96,Li+.37*Math.sin(6*me)),re.kind==="bill"||re.kind==="fish"){let xe=me*6+Q.y;g.put(Q.add(rn(.47*Math.cos(xe),.25,.47*Math.sin(xe))),xe,1.37*Math.sin(Math.PI*me),xe)}}if(k.unlocked.belt)for(let re=k.beltTravel-k.beltCount*ct.beltPitch;re>=0;re-=ct.beltPitch){let Q=t.userData.belt(re);u.put(rn(Q.x,Q.y+.17,Q.z),Q.yaw,1.01,Li+.32)}b.forEach(re=>re.flush())},cm(0,[0,0,15-et.cut])}Yx({T:ct,GM:Vp,world:Ph,stage:hm});})();
