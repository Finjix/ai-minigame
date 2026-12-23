import * as Three from 'three';
import {createCanvas,loadImage} from '../../../shared/playable/platform.js';
import {tex} from '../../../shared/playable/loader.js';
import {text,rr,bill} from '../../../shared/playable/ui.js';
import {axesAt,guide} from '../../../shared/playable/market-view.js';
import {smooth,hash} from '../../../shared/playable/util.js';
import {painted,shadowPool} from './original/stage.js';
import {makeRig,chefUpdater} from './original/puppets.js';
import {createArrows,createHireEffect} from './original/equipment.js';
import {batch} from './original/crowd.js';
import {effects,BUBBLE,SOUP,STAR,SPECTRUM,PUFF,WAVE,LIME,GREEN} from './original/effects.js';
import {wake} from './original/wake.js';
import {create as makeWarning} from './original/warnings.js';
import * as world from './world.js';
import {G,engine,stack,catchSlot,hands,dish,customerX,railAt} from './game.js';
import {floor,steps,T,inlet,outlet} from './config.js';
import {conveyors} from './conveyor.js';
import {loadRig} from './rig.js';

const {sin,cos,PI}=Math;
const pos=([x,y,z])=>[x,-z,y];
let view,frame;
export const atlas=()=>({});
export function draw(t,layout){view.draw(layout)}
export function beforeRender(t){world.animate(t,G.unlocked);frame(t);view.frame(t);axesAt(world.inputAxes,G.hero.p)}
async function buildPads(scene){
  const images={};
  await Promise.all([...new Set(steps.map(k=>k.icon))].map(async id=>images[id]=await loadImage('assets/env/'+id+'.png')));
  return steps.map((k,index)=>{
    const canvas=createCanvas(256,256),ctx=canvas.getContext('2d'),map=new Three.CanvasTexture(canvas);
    map.colorSpace=Three.SRGBColorSpace;
    const pad=new Three.Mesh(new Three.PlaneGeometry(4.62,4.62),new Three.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
    const clearance=k.kind==='gate'?.54:k.kind==='feeder'?.41:k.icon==='Training'?-.66:0;
    pad.position.set(k.p[0]-clearance,-.115,k.p[1]);pad.rotation.set(-PI/2,.727,0,'YXZ');
    scene.add(pad);
    let previous=-1;
    return ()=>{
      pad.visible=index===G.step||index===4&&G.step<4;
      const n=G.step===index?G.due:k.price;
      if(!pad.visible||n===previous)return;
      previous=n;
      ctx.clearRect(0,0,256,256);
      rr(ctx,26,24,204,208,28);ctx.fillStyle='#553832';ctx.fill();
      if(n<k.price){
        ctx.save();ctx.clip();ctx.fillStyle='#48c52b';ctx.fillRect(24,24+208*n/k.price,208,208);ctx.restore();
      }
      // The source tile is rotated, with a baked note beside the icon.
      // Reuse the white corners and symbol separately so the price has its own line.
      const image=images[k.icon],hire=k.icon==='Training',lock=k.icon==='Unlock';
      ctx.save();ctx.translate(128,128);
      for(let a=0;a<4;a++){
        const edge=hire?53:42;
        ctx.drawImage(image,edge,edge,52,42,-107,-107,66,54);
        ctx.rotate(PI/2);
      }
      ctx.restore();
      ctx.save();ctx.translate(128,91);ctx.rotate(PI/2);
      if(hire)ctx.drawImage(image,69,90,78,76,-49,-49,98,98);
      else if(lock)ctx.drawImage(image,61,89,92,78,-50,-43,100,86);
      else ctx.drawImage(image,56,80,92,96,-47,-49,94,98);
      ctx.restore();
      const label=String(n*T.unit),w=label.length*31;
      bill(ctx,128-(w+10)/2,177,23);
      text(ctx,label,156,180,{size:54,stroke:'#2d1b18',lw:8});
      map.needsUpdate=true;
    };
  });
}
function checkout({p:[x,y,z],t:paid,id},t,fx){
  const u=(t-paid-.035)/.49;
  if(u<0||u>=1)return;
  for(let j=0;j<5;j++){
    const a=j*2.4+x+id,r=.46+u*.92;
    const dx=cos(a)*r,dz=sin(a)*r;
    const size=(1.55+.73*hash(a))*(1-smooth(u));
    fx.air([x+dx,-z+.46+dz,y-1.17+.38*j+u],PUFF,size,size,.84*(1-u),a);
    fx.air([x+dx*1.42,-z+dz*1.42,y-.91+u*(7+hash(a)*4-10*u)],j%2?GREEN:LIME,.58,.58,1-u,a+u*5);
  }
}
function makeQueue(scene,library,material){
  const groups=['Blue','Amber'].map(key=>batch(scene,library,material,key));
  const shadows=shadowPool(scene,2*T.customers,'Shadows',.24,0x2a203e);
  const cast=[];
  for(let g=0;g<2;g++)for(let n=0;n<T.customers;n++){
    const i=Math.floor(n/16),j=n%16,c=hash(n+4);
    const guest=g?null:G.queue.columns[j]?.slots[i];
    cast.push({gold:g,guest,row:i,col:j,dx:.09*sin(i*6.9+j*17)+g*22.41,dy:.084*cos(n),
      size:.923+.055*c,phase:n*2.4281,yaw:.053+.19*(c-.5),frequency:.115+.065*hash(n*4+2),side:c>.5?-1:1});
  }
  const c=world.camera.position,cam=[c.x,-c.z,c.y],screen=new Three.Vector3();
  return (t,fx)=>{
    shadows.begin();groups.forEach(g=>g.begin());
    for(const p of cast){
      if(p.gold&&!G.unlocked.gate)continue;
      const guest=p.guest,row=guest?.row??p.row;
      if(guest?.scale===0)continue;
      const cx=customerX(p.col,row)+p.dx,rail=p.gold?26.43:railAt(cx),y=rail+.814+row*.99+p.dy;
      screen.set(cx,2,-y).project(world.camera);
      if(Math.abs(screen.x)>1.25||Math.abs(screen.y)>1.24)continue;
      const take=guest&&t>=guest.catchAt-.15;
      p.catchAt=take?guest.catchAt*60:undefined;p.atRail=row<.5;
      const surge=Math.max(0,1-Math.abs(t-G.lastSale-.027*row)*1.75);
      const hop=Math.max(0,sin(t*10.3+p.phase-.47*row))**3;
      p.hop=hop*(.12+.11*surge)+(take?.21*smooth((t-guest.catchAt+.15)/.18):0);
      const x=cx+.102*sin(t*6.7+p.phase),push=.11*sin(t*8+p.phase)-.16*surge;
      groups[p.gold].person(x,y+push,t*60,p,rail,.55+.39*hop,cam,shadows);
      if(row===1&&p.col%5===2&&!take&&t-G.lastSale>.21)fx.air([x,y,5.26+p.hop+.13*cos(t*3+p.phase)],p.gold?SOUP:BUBBLE,3.1,3.1);
    }
    for(const lane of G.queue.columns)if(lane)for(const sale of lane.sales)checkout(sale,t,fx);
    shadows.end();groups.forEach(g=>g.end());
  };
}
function recoil(age){
  const u=Math.min(1,age/T.volley);
  return {kick:sin(PI*u)**2,punch:.48*sin(2*PI*u),draw:smooth(u),loaded:u>.82};
}
export async function build(){
  await world.setup();
  const {scene,camera}=world;
  const [{library,batches},map,pads]=await Promise.all([loadRig(scene),tex('assets/env/effects.png',{srgb:false}),buildPads(scene)]);
  const fx=effects(scene,camera,map);
  const moveBelts=conveyors(scene,library);
  const m=painted(),shadows=shadowPool(scene,24,'Cast shadows');
  const rig=(label,chief=false)=>makeRig(scene,library,shadows,m,label,{chief});
  const hero=rig('Leader',true),staff=Array.from({length:6},(_,i)=>rig('Archer '+i));
  const reserve=rig('Recruit'),chef=chefUpdater(scene,library,shadows,m);
  const arrows=createArrows(scene,library,m),glints=createHireEffect(scene,G.recruit);
  const customers=makeQueue(scene,library,m);
  const warning=makeWarning({scene});
  const {TUNA:fish,STEAK:food,NOTE:money}=batches;
  const list=Object.values(batches);
  view=guide(G,steps,T.unit,floor,1.92);
  function actors(t){
    const h=G.hero,[x,z]=h.p,foot=[x,-z,floor(x,z)];
    const motion=h.motion,sweep=.082*sin(t*4.6);
    shadows.begin();
    hero.pose({f:t*38,foot,yaw:h.heading,step:h.phase,run:motion.pace,
      aim:smooth(motion.aim),haul:motion.hold,motion,reach:motion.reach,
      dip:.17*motion.dip,fire:recoil(t-h.shotAt),sweep});
    const wave=.81*smooth((x-8)/2)*(1-smooth((t-(G.unlocked.squad??Infinity))/.28));
    reserve.pose({f:t*60,foot:[4.81,20.76,-.18],yaw:.16,aim:1,wait:1,wave});
    staff.forEach((o,i)=>{
      const a=G.crew[i];
      if(!a||t<a.begin){o.hide();return}
      const u=(t-a.begin)/a.duration;
      const approach=Math.atan2(-4.16*1.52,20.76-a.z)*(1-smooth((u-.53)/.26));
      const brace=smooth((t-a.begin-a.duration+.23)/.23);
      const run=smooth((t-a.begin)/.105)*(1-smooth((u-.88)/.15));
      o.pose({f:t*45+17*i,foot:[a.p[0],-a.p[1],floor(...a.p)],
        yaw:approach*(1-brace)-2.21*brace,step:a.travel*T.stride+i,run,
        aim:1,wait:1-brace,fire:recoil(t-a.shotAt),sweep});
    });
    const u=t-G.cutAt;
    const prep=t<G.boardAt?smooth(1-(G.boardAt-t)/.215):0;
    const chop=1-smooth((u-.46)/.15);
    // Three complete cuts per fish. Raise the knife while it is still in flight.
    chef(t*60,{hero:foot},Math.max(prep,chop),9.19*(Math.min(3,u/.17)%1));
    if(chop>.01)fish.add([17.68,10.17,1.97],4.75,[.02,-1.5,0],{length:1-.64*smooth(u/.57),width:.83});
    shadows.end();arrows(G.bolts);glints(t*60,camera);
  }
  const waterView=new Three.Frustum(),vp=new Three.Matrix4(),bounds=new Three.Sphere();
  function river(t){
    waterView.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    for(const f of G.shoal){
      if(f.caught)continue;
      const ratio=f.big?1:2/3,phase=t*11.78+f.id;
      // Keep the tail and its trailing wake visible even after the nose exits.
      bounds.center.set(f.x,0,f.z);bounds.radius=8.6*ratio;
      if(!waterView.intersectsSphere(bounds))continue;
      const dive=1-smooth((f.z-inlet)/5.2)*smooth((outlet-f.z)/1.85);
      const p=[f.x,-f.z,-.02-4.25*dive],age=t-f.hit,hit=.24*(1-smooth(age/.105));
      fish.add(p,7.372*ratio,[.055,-.045-.12*hit,-.106+.08*hit],{
        swim:1,phase,width:.814,height:.897,ink:2.21,extra:1,hit
      });
      if(dive>.15)fx.ground([p[0],p[1],-.305],WAVE,3,2,dive);
      else wake(t*60,{pos:p,ratio,phase,depth:0,id:f.id},fx);
    }
  }
  function loads(t){
    const h=G.hero;
    const plateSize=[1.936,2.342,.469],noteSize=[1.059,1.648,.406];
    // Close the bottom gap as each reserved item slides onto the belt.
    const sink=[0,0],settle=[0,0,0];
    for(const o of G.cargo){
      if(t-o.at>=o.rise)continue;
      if(o.key==='feeder')sink[o.column]=1.23*(1-o.on);
      else settle[o.column]+=.47*(1-o.on);
    }
    for(let j=0;j<G.raw;j++){
      const p=stack(j);p[1]+=sink[j%2];
      fish.add(pos(p),4.47,[.074,-.434,-.113],{height:.944});
    }
    for(let j=0;j<G.food;j++){
      const p=dish(j);p[1]+=settle[j%3];
      food.add(pos(p),plateSize);
    }
    for(let j=0;j<G.fish;j++){
      const p=catchSlot(j);
      fish.add(pos(p),4.47,[h.heading-PI/2,-.67,-.05]);
    }
    for(let j=0;j<G.tray;j++){
      const p=hands(j);
      food.add(pos(p),plateSize,h.heading+PI/2);
    }
    for(const o of G.cargo){
      const k=o.on,p=pos(o.p);
      if(o.key==='feeder'){
        // Set the fish on its side, nose first, then turn it onto the board.
        const yaw=.074+(PI/2-.074)*k;
        fish.add(p,4.47-.52*k,[yaw,-.434-1.137*k,-.113*(1-k)],{width:1-.053*k});
      }else food.add(p,[1.936,2.342-.38*k,.469]);
    }
    for(const o of engine.bills.items)money.add(pos(o.p),noteSize,h.heading+PI/2);
    for(const o of G.flights){
      const u=Math.min(1,o.age/o.duration),a=sin(PI*u),p=pos(o.p);
      if(o.kind==='bill')money.add(p,noteSize,[h.heading+PI/2+(.64+o.spin)*a,.36*a,.22*o.spin*a]);
      else if(o.kind==='fish'||o.kind==='pickup'){
        fish.add(p,4.47,[.074,-.434-.93*u,-.113+.51*a],{gold:a*.9});
        if(o.kind==='fish')fx.air(p,SPECTRUM,6.7,4.9,.64*a);
      }else food.add(p,plateSize,[a*.58,-.51*a,.46*a]);
    }
    if(G.raw>=17&&!G.unlocked.feeder)warning.update(2793+Math.floor(t*60)%75);
    else if(G.food>=32&&G.unlocked.feeder&&!G.unlocked.dispatch)warning.update(3216+Math.floor(t*60)%80);
    else warning.update(0);
  }
  frame=t=>{
    for(const b of list)b.clear();
    fx.clear();
    moveBelts(t,G.unlocked);
    actors(t);customers(t,fx);
    river(t);
    loads(t);pads.forEach(p=>p());
    if(G.unlocked.stove){
      const a=smooth((t-G.unlocked.stove)/1.03);
      for(let j=0;j<12;j++){
        if(a<1)fx.air([39.2+4.1*a*sin(j*4),10.42+4.1*a*cos(j*4),3.4+3*sin(PI*a)],j%2?STAR:LIME,1.8,1.8,1-a);
        const u=(t+hash(j))%1;
        fx.air([39.2+1.53*sin(j*4),10.42+1.79*cos(j*4),3.48+u*2.08],PUFF,1+u,1+u,.48*sin(u*PI));
      }
    }
    for(const b of list)b.flush();
    fx.flush();
  };
  frame(0);
}
