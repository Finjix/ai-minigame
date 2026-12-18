// 只在渲染帧做蒙皮、实例排列和订单气泡。收入、攻击、切鱼与在途货物都走模拟步。
import * as T3 from 'three';
import * as LD from '../../../shared/playable/loader.js';
import * as UI from '../../../shared/playable/ui.js';
import { loadImage } from '../../../shared/playable/platform.js';
import { dist } from '../../../shared/playable/util.js';
import { initItems, registerFish, registerFaded } from '../../waterfall-fishing-sushi/src/items.js';
import { addStatic } from '../../waterfall-fishing-sushi/src/fx.js';
import * as world from './world.js';
import { build as buildGame, G } from './game.js';
import { L,T,ORDER,floorY } from './config.js';
import { actors } from './actors.js';
import { scenery } from './scenery.js';

const path='assets/';
const tiles={};
let renderActors,renderScene;
async function dictionary(keys,load){
  return Object.fromEntries(await Promise.all(keys.map(async k=>[k,await load(k)])));
}
export async function atlas(){
  const [bubIcon,devil]=await Promise.all(['food','devil'].map(k=>loadImage(path+'tiles/'+k+'.png')));
  return {bubIcon,extra(def,{rr}){
    def('thief',[-42,-42,42,42],c=>c.drawImage(devil,-42,-42,84,84));
    for(const [id,col] of [['hp','#3a3b44'],['life','#44d43a'],['damage','#e3161e']]){
      def(id,[0,-12,150,12],c=>{rr(c,0,-12,150,24,12);c.fillStyle=col;c.fill();});
    }
  }};
}

export async function build(){
  const [meta,env,models,tex,pads]=await Promise.all([
    LD.json(path+'env/meta.json'),
    dictionary(['snow','yard','belt1','belt2','port'],async k=>{
      const [col,dep]=await Promise.all(['jpg','png'].map(ext=>LD.tex(path+'env/'+k+'.'+ext,{srgb:false})));
      return {col,dep};
    }),
    dictionary(['hero','chef','red','cash','fish','pack','rotor','trike','tower','ice','lock','chute','jian','cut'],k=>LD.glb(path+'models/'+k+'.glb')),
    dictionary(['hero_lan','hero_body','chef','red_0','red_3','fish_body','pack_food','cash_bill','rotor_0','rotor_1','rotor_2','jian'],k=>LD.tex(path+'tex/'+k+'.jpg',{repeat:true})),
    dictionary(['net','chef','column','stack','belt1','tower','fence','up300','depot'],k=>LD.tex(path+'tiles/'+k+'.png')),
  ]);
  world.setup(meta,env);
  const {fishGeo,fishMat}=initItems(models,{fish:tex.fish_body,cash:tex.cash_bill,packFood:tex.pack_food});
  // V72b items.js 的鱼柱大小和朝向。抵消 05 物品池自带的侧躺姿势。
  const s=1.1*meta.size;
  const col=fishGeo.clone().scale(.88*s,1.1*s,s)
    .applyQuaternion(new T3.Quaternion(...meta.col)).rotateX(-Math.PI/2);
  registerFish('column',col,fishMat,T.rawCap+T.fishCap+8);
  registerFaded('fadedColumn','column',.28,T.rawCap);
  registerFaded('fadedPack','pack',.36,T.outCap,true);
  addStatic();
  pads.net2=pads.net;pads.belt2=pads.belt1;
  for(const [key,pad] of Object.entries({...L.pad,column:{p:L.fish,size:1.55,w:2.45},stack:{p:L.out,size:1.9},depot:{p:L.depot,size:3.78,w:4.6}})){
    const {p,size,w}=pad,scale=pad.price?512/452:1;
    const fill={value:0};
    const m=new T3.MeshBasicMaterial({map:pads[key],transparent:true,depthWrite:false});
    // 保留 makeTileDK 的白字、锁和四角，付款时只改变底板颜色。
    m.onBeforeCompile=sh=>{
      sh.uniforms.fill=fill;
      sh.fragmentShader='uniform float fill;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        if (vMapUv.y < fill && diffuseColor.a > .5 && diffuseColor.a < .9 && diffuseColor.r < .25) {
          diffuseColor=vec4(.0027,.955,.019,.92);
        }`);
    };
    const tile=new T3.Mesh(new T3.PlaneGeometry(size*scale,(w||size)*scale).rotateX(-Math.PI/2),m);
    tile.rotation.y=-Math.PI/2;
    tile.position.set(p[0],floorY(...p)+.067,p[1]);tile.renderOrder=2;
    world.scene.add(tile);tiles[key]={tile,fill};
  }
  buildGame(meta);
  renderScene=scenery(models,tex,fishGeo);
  renderActors=actors(models,tex,meta);
}

function updatePads(t) {
  const current=ORDER[G.level];
  for(const [id,{tile,fill}] of Object.entries(tiles)) {
    let show=id===current;
    if(id==='net')show=!G.unlocked.net2&&current!=='net2';
    if(id==='column')show=true;
    if(id==='stack')show=!G.unlocked.up300;
    if(id==='depot')show=!!G.unlocked.up300;
    if(id==='chef')show=!G.unlocked.chef;
    if(id==='belt2')show=!!G.unlocked.chef&&!G.unlocked.belt2;
    if(id==='belt1')show=!!G.unlocked.net2&&!G.unlocked.belt1;
    if(id==='tower')show=!!G.unlocked.fence&&!G.unlocked.tower;
    tile.visible=show;
    const filling=G.t-G.hero.actT<.12 && dist(G.hero.p,L.pool)<.9 && G.paid>0;
    fill.value=id!==current?0:id==='net'||id==='net2'?(filling?1:0):G.paid/L.pad[id].price;
    if(id===current)tile.scale.setScalar(1+.02*Math.sin(t*5));
  }
}
let prev=0;
export function beforeRender(t){
  const dt=Math.min(.15,t-prev);prev=t;
  updatePads(t);
  const warning=G.stealing||G.unlocked.belt1?0:Math.max(0,(G.pool-80)/40)*(.68+.32*Math.sin(t*12));
  world.environment(t,G.unlocked,warning);
  renderScene(t);renderActors(t,dt);
}

function life(p,y,ratio,player=false){
  const [x,z]=world.toUI(p[0],y,p[1]);
  UI.spr('hp',x-75,z);
  UI.spr(player?'life':'damage',x-70,z,{sx:.93*ratio,sy:.65});
}
function order(p,n){
  const [x,y]=world.toUI(...p);
  UI.spr('bub',x,y-57,{s:1.21});
  UI.spr('bubIcon',x,y-73,{s:1.17});
  if(n>0)UI.num(n,x,y-27,{align:'center',sc:.71});
  else UI.spr('check',x,y-28,{s:.54});
}
let hudT=0,hudMoney=-1;
export function draw(t,{W,hudY}){
  const h=G.hero;
  if(G.unlocked.up300)order([-2.52,1.84,14.61],T.truckCap-G.truckLoaded);
  else {
    const c=G.cars.find(c=>t<c.leave);
    if(c)order([c.p[0],2.13,c.p[1]],T.trikeCap-c.loaded);
  }
  if(G.raid){
    for(const f of G.raid)if(f.hp>0){
      if(f.hp<f.max)life(f.p,1.53,f.hp/f.max);
      else {
        const [x,y]=world.toUI(f.p[0],1.79,f.p[1]);
        UI.spr('thief',x,y+Math.sin(t*6)*6);
      }
    }
    if(t-G.damageAt<2)life(h.p,2.14,G.hp,true);
  }
  const money=h.cash.n*T.billVal;
  if(money!==hudMoney){hudMoney=money;hudT=t;}
  const u=t-hudT;
  UI.spr('hudBg',W-290,hudY);
  UI.num(money,W-62,hudY+2,{sc:u<.18?1+.18*Math.sin(Math.PI*u/.18):1});
}
