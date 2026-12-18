import * as THREE from 'three';
import { createCanvas, loadImage } from '../../../shared/playable/platform.js';
import * as LD from '../../../shared/playable/loader.js';
import * as UI from '../../../shared/playable/ui.js';
import { lerp, hash, backOut, smooth, dist } from '../../../shared/playable/util.js';
import { initCamera, initEnv, initLights, scene, toUI } from './world.js';
import { addStatic } from './fx.js';
import { L, T } from './config.js';
import { build as buildLogic, G, customerPos } from './game.js';
import { buildProps } from './props.js';

let updateProps, pads;
const loadIcon=key=>loadImage('assets/ui/'+key+'.png');
export async function atlas() {
  const keys=['order','lock','warn','panic','angry','bank'];
  const icons=await Promise.all(keys.map(loadIcon));
  return {extra(def,{rr}){
    // R89 幕边警示使用两层内阴影。将同一条渐变沿屏幕四边铺开。
    def('heat',[0,0,96,8],c=>{
      const g=c.createLinearGradient(0,0,96,0);
      g.addColorStop(0,'rgba(185,6,20,.95)');g.addColorStop(1,'rgba(185,6,20,0)');
      c.fillStyle=g;c.fillRect(0,0,96,8);
    });
    def('moneyBar',[-228,-45,4,45],c=>{
      rr(c,-180,-31,180,62,10);
      c.fillStyle='rgb(72,78,92)';c.fill();
      c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.16)';c.stroke();
      c.drawImage(icons[5],-220,-37,105,80);
    });
    const sizes=[[85,60],[75,86],[176,158],[78,90],[85,85]];
    sizes.forEach((_,i)=>{
      const key=keys[i];
      const [w,h]=sizes[i];
      def(key,[-w/2,-h/2,w/2,h/2],c=>c.drawImage(icons[i],-w/2,-h/2,w,h));
    });
  }};
}
function pad(image,i) {
  const cv=createCanvas(256,256), ctx=cv.getContext('2d'), map=new THREE.Texture(cv);
  map.colorSpace=THREE.SRGBColorSpace;
  const mat=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const store=i===5,info=store?L.store:L.pads[i];
  const size=store?1.48:1.55;
  const [x,z,w,h]=info?[...info.p,size,size]:i===3?[2.6,13.2,2.9,1.45]:[2.51,10.91,1.944,1.85];
  const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
  o.position.set(x,.044,z);o.rotation.x=-Math.PI/2;o.renderOrder=2;scene.add(o);
  let last;
  return t=>{
    const current=store?G.storeReady:i===G.level;
    const age=store?t-G.storeAt:info?t-G.unlocked[info.id]:-1;
    const since=t-G.unlocked.helper-.28;
    o.visible=!(age>.27) && (!store||since>=0);
    if(!o.visible)return;
    const progress=info?(age>=0?1:store?G.storePaid/info.price:current?G.paid/info.price:0):
      i===3?+(G.hero.p[1]>12.48&&G.hero.p[0]>1.1&&G.hero.p[0]<4.2):+(dist(G.hero.p,L.tray)<.9);
    o.scale.setScalar(age>=0?1-smooth(age/.27):store?backOut(since/.3):1);
    mat.opacity=!info||current||age>=0?1:.77;
    if(last===progress)return;
    last=progress;
    ctx.clearRect(0,0,256,256);
    ctx.drawImage(image,0,0,256,256);
    if(progress>0) {
      ctx.globalCompositeOperation='source-atop';
      ctx.fillStyle='rgba(32,255,43,.60)';
      ctx.fillRect(0,256*(1-progress),256,256*progress);
      ctx.globalCompositeOperation='source-over';
    }
    if(info) UI.text(ctx,String(Math.round(info.price*(1-progress))),165,182,{size:52,lw:6,stroke:'#281f1c'});
    map.needsUpdate=true;
  };
}
export async function build() {
  const meta=await LD.json('assets/env/meta.json');
  initCamera(meta);
  const models={},tex={};
  const names=['hero','chef','cust','tuna','packer','cash','sushi','tray','post','wheel','blade','belt'];
  await Promise.all([
    ...names.map(async k=>models[k]=await LD.glb('assets/models/'+k+'.glb')),
    ...Object.keys(meta.files).map(async k=>tex[k]=await LD.tex('assets/tex/'+k+'.jpg',{repeat:true,flipY:meta.files[k]})),
    LD.tex('assets/env/color.jpg',{srgb:false}).then(t=>tex.col=t),
    LD.tex('assets/env/depth.png',{srgb:false}).then(t=>tex.dep=t),
    Promise.all([0,1,2,3,4,5].map(i=>loadIcon('pad'+i))).then(list=>pads=list.map(pad)),
  ]);
  initEnv(tex);initLights();buildLogic(meta);addStatic();
  updateProps=buildProps(models,tex);
}
export function beforeRender(t) {
  for(const update of pads)update(t);
  updateProps(t);
}
function demands(t) {
  for(const c of G.queue){
    const p=customerPos(c,t), [x,y]=toUI(p[0],2.39+c.got*.2,p[1]);
    if(c.got>=2){UI.spr('check',x,y,{s:backOut((t-c.last)/.17)});continue;}
    const s=1.28*backOut((t-c.enter)/.4);
    UI.spr('bub',x,y,{s});
    if(c.got)UI.spr('bubFill',x,y,{s,crop:.5});
    UI.spr('order',x,y,{s:s*.64});
  }
  for(let i=0;i<6;i++){
    const age=t+i*.66, period=Math.floor(age/3.15), phase=age%3.15;
    if(phase>1.45)continue;
    const c=G.crowd[Math.floor(hash(period+i*29.7)*G.crowd.length)];
    const [x,y]=toUI(c.p[0],2.25,c.p[1]);
    const s=backOut(phase/.24)*(1-smooth((phase-1.12)/.33));
    UI.spr('angry',x,y,{s:s*.94});
  }
}
let prior=0, moneyAt=-2;
export function draw(t,{W,H,hudY,flow}) {
  const h=G.hero;
  if(!flow.ended){
    if(!h.floor) {
      for(let j=G.chefs;j<L.chefs.length;j++){
        const [x,y]=toUI(6.14,1.34+4,L.chefs[j]);
        UI.spr('lock',x,y,{s:.85});
        UI.num(T.station-(j===G.chefs?G.stationPaid:0),x,y+51,{align:'center',sc:.8});
      }
    } else {
      if(t-G.rushAt<.6)demands(t);
      if(t-h.full<.9){
        const [x,y]=toUI(h.p[0],3.72,h.p[1]);
        UI.spr('full',x,y,{s:backOut((t-h.full)/.24)*.85});
      }
      if(G.level>=2 && G.pile>96) {
        const edge=smooth((t-G.unlocked.conveyor-4)/2)*(.38+.09*Math.sin(3*Math.PI*t));
        UI.spr('heat',0,0,{w:82,h:H,a:edge});
        UI.spr('heat',W,0,{w:82,h:H,sx:-1,a:edge});
        UI.spr('heat',W,0,{w:90,h:W,rot:Math.PI/2,a:edge});
        UI.spr('heat',0,H,{w:145,h:W,rot:-Math.PI/2,a:edge*1.3});
        const [x,y]=toUI(4.72,2.62,5.33);
        const fade=smooth((t-G.rushAt-1.1)/.7);
        UI.spr('warn',Math.max(150,x),Math.max(390,y),{s:1.15+.065*Math.sin(t*8),a:1-fade});
      }
      if(G.rushAt<=t)for(const a of [h,G.worker]){
        const [x,y]=toUI(a.p[0],2.41,a.p[1]);
        UI.spr('panic',x,y,{s:backOut((t-G.rushAt)/.22),a:1-smooth((t-G.rushAt-1.35)/.47)});
      }
    }
  }
  const money=h.cash.n*T.billVal;
  if(prior!==money){prior=money;moneyAt=t;}
  UI.spr('moneyBar',W-48,hudY);
  UI.num(money,W-96,hudY+2,{align:'center',sc:.91+.15*Math.sin(Math.min(1,(t-moneyAt)/.18)*Math.PI)});
}
