import { moveManual } from '../../../shared/playable/joystick.js';
import { createWallet } from '../../../shared/playable/wallet.js';
import { clamp, dist, lerp, smooth, turnTo } from '../../../shared/playable/util.js';
import { play } from '../../../shared/playable/audio.js';
import { report, query } from '../../../shared/playable/platform.js';
import { Item, Stack, updateItems } from '../../waterfall-fishing-sushi/src/items.js';
import { flash, splash, updateFx, updateTarget, updatePath } from '../../waterfall-fishing-sushi/src/fx.js';
import { L,T,ORDER,obstacles,rawPile,boxPile,depotPile,wheelX,floorY,advance,CUT_FRAMES } from './config.js';
import { route,walk } from './route.js';
import { combat } from './combat.js';
import { makeOrders } from './orders.js';

export const input={vx:0,vz:0,active:false};
export const G={
  t:0,ended:false,endAt:Infinity,served:0,level:0,paid:0,closing:false,unlocked:{},
  caught:0,stolen:0,generated:0,pool:0,processed:0,earned:0,spent:0,taken:0,
  rawFlying:0,stockFlying:0,log:[],target:null,firstReload:false,wet:[],
};
const h=G.hero={
  p:[...L.start],heading:Math.PI,actT:-100,wait:false,waitT:0,
  speed:0,kind:null,path:[],
};
const cargo=()=>h.bag.n;
const money=()=>h.cash.n*T.billVal;
const due=()=>money()+h.cash.pending*T.billVal+G.offers*T.price;
const target=()=>ORDER[G.level];
const alive=()=>G.raid?.some(r=>r.hp>0);
const at=(p,r)=>dist(h.p,p)<r;
const V=(p,y)=>[p[0],y,p[1]];
let trade,fight,fishClock=0,nextHand=0,nextPay=0,nextBelt=0;
const drops=[];
// 留出背上和履带上所有鱼的落位。成品台满时，玩家仍然能卸完鱼去卖货。
const room=()=>G.raw.n+G.rawFlying+drops.length+(h.kind==='fish'?cargo():0)<T.rawCap;
export const state=()=>G;

// 取本帧的角色后向轴。鱼柱和餐盒的半深分别为 0.47、0.365 米，钞票半深 0.143 米。
function back(cash){
  const [x,z]=h.p, fish=h.kind==='fish';
  const depth=cash ? (cargo() ? (fish?1.5:1.34) : .53) : (fish?.86:.80);
  return [x-Math.sin(h.heading)*depth,floorY(x,z)+(cash?.81:fish?1.04:.86),
    z-Math.cos(h.heading)*depth,h.heading-(!cash&&fish?2.93918:0)];
}

export function build(meta) {
  const bank=h.bank=new Stack(()=>back(true),.087);
  h.bag=new Stack(()=>back(false),.24);
  h.cash=createWallet(bank,T.billDisplay,(p,opt)=>new Item('cash',p,opt),()=>{
    h.actT=G.t;play('coin',{vol:.27,gap:.075});
  });
  for(let i=0;i<100/T.billVal;i++)bank.put(new Item('cash',back(true)));
  G.receive=(point,amount)=>{
    G.earned+=amount;
    // 一批奖金同时散出，收款目标每个模拟步跟随玩家。
    const n=amount/T.billVal;
    for(let i=0;i<n;i+=4){
      const a=i*2.4,r=i?.34:0;
      h.cash.receive([point[0]+Math.sin(a)*r,point[1]+r,point[2]+Math.cos(a)*r],Math.min(n-i,4));
    }
  };
  const raw=G.raw=new Stack(()=>V(L.fish,.25),meta.layer.fish*1.3,rawPile);
  const slot=raw.slot.bind(raw);
  raw.slot=i=>{
    const base=slot(i);
    return ()=>{
      const point=base(),k=smooth((i-5)/20);
      const sway=k*k*Math.sin(G.t*3.6+i*.18);
      point[0]+=.23*sway;point[1]+=(i%2)*.18;point[2]+=.27*sway;
      point[3]=.16*sway;
      return point;
    };
  };
  G.stock=new Stack(()=>G.unlocked.up300?V(L.depot,.058):V(L.out,.053),meta.layer.sushiStack,boxPile);
  // 主角、履带、货车取走餐盒时都恢复原材质。
  const takeBox=G.stock.pop.bind(G.stock);
  G.stock.pop=()=>{
    const it=takeBox();
    it.type='pack';
    return it;
  };
  G.jobs=L.chefs.map(([x,z])=>({p:[x,z],spot:[-2.57,1.07,z,-Math.PI*.5],item:null,end:-1,frame:0,pieces:0}));
  trade=makeOrders(G,meta);
  fight=combat(G);
  updateItems(0);
}

function mark(t) {h.actT=t;}
function unlock(id){
  const t=G.t,pad=L.pad[id];
  G.unlocked[id]=t; G.paid=0; G.level++;G.closing=false;
  mark(t);play('up',{vol:.6});
  console.log('[flow] unlock '+id+' t='+t.toFixed(1)+' served='+G.served);
  if(G.level<=3)report(1007+G.level);
  report(2005+G.level);
  if(pad.wheels){
    for(const i of pad.wheels)flash([wheelX(i),-9.38],t);
    play('ice',{vol:.62});
  }
  if(id==='belt1'||id==='belt2')play('conv',{vol:.47});
  if(id==='fence'||id==='up300'){
    play('wood',{vol:.56});
    for(let i=0;i<4;i++)flash([5.57,i*3-4],t);
  }
  if(id==='up300'){
    G.endAt=t+T.endAfter;
    const s=G.stock;
    s.cols=depotPile.cols;
    s.items.forEach((it,i)=>{it.type='pack';it.goto(s.slot(i),.28,.73);});
    play('truck',{vol:.32});
  }
  flash(pad.p,t);
}
function pay(id,t){
  const pad=L.pad[id],item=h.cash.pop();
  let pos=V(pad.p,.1);
  if(pad.wheels&&id!=='up300'){
    const k=Math.floor(G.paid*pad.wheels.length/pad.price);
    pos=[wheelX(pad.wheels[k]),.6,-8.76];
  }
  nextPay=advance(nextPay,t,T.payDt);
  G.paid+=T.billVal;G.spent+=T.billVal;mark(t);
  const done=G.paid===pad.price;
  G.closing=done;
  item.goto(()=>pos,.265,pad.wheels?.81:.45,it=>{it.kill();if(done)unlock(id);});
  play('pay',{vol:.35,gap:.047});
}

function addToRaw(it,dur=.25){
  it.type='column';
  const slot=G.raw.slot(G.raw.n+G.rawFlying++);
  it.goto(slot,dur,.78,()=>{
    G.rawFlying--;G.raw.put(it);
    landOnPile(it);
    play('drop',{vol:.26,gap:.09});
  });
}
function produce(t,dt){
  if(!G.unlocked.net)return;
  const amount=G.unlocked.up300?10:G.unlocked.net2?6:2;
  // 水车兜起海鱼，经各自的小溜槽落入池子。库存满了只转轮。
  fishClock+=dt*(G.unlocked.belt1?8:amount===2?12:21);
  if(fishClock>=1){
    fishClock-=1;
    if(G.pool+G.wet.length<T.pondCap){
      const k=[3,4,1,2,5,6,0,7,8,9][G.generated++%amount];
      G.wet.push({i:k,t});
    }
  }
  while(G.wet.length&&t-G.wet[0].t>.69){
    const it=G.wet.shift();G.pool++;
    if(G.pool%5===1){
      splash([wheelX(it.i),-7.92],t,.72);
      play('splash',{vol:.17,gap:.36});
    }
  }
  if(G.unlocked.belt1&&G.pool&&t>=nextBelt&&room()){
    const it=new Item('fish',[-2.1,.03,-6.03]);
    G.pool--;G.caught++;nextBelt=t+.21;
    drops.push({it,start:t});
  }
  for(let i=drops.length-1;i>=0;i--){
    const {it,start}=drops[i],u=(t-start)/.84;
    if(u<1) it.stick(()=>[-2.1,.29+.42*smooth(u*2),-6+4*u,Math.PI/2]);
    else {drops.splice(i,1);addToRaw(it,.18);}
  }
  for(const [k,job] of G.jobs.entries()){
    if(k&&!G.unlocked.chef)continue;
    const u=G.unlocked.chef?smooth((t-G.unlocked.chef)/.4):0;
    job.size=k?1.3:1.6-.3*u;
    job.spot[1]=.67+.25*job.size;
    job.spot[2]=k?1.62:lerp(.76,.3,u);
    if(job.item){
      job.frame=132*(1-(job.end-t)/(T.cutDt-T.hop));
      while(job.pieces<CUT_FRAMES.length&&job.frame>=CUT_FRAMES[job.pieces]){
        job.pieces++;
        const slot=G.stock.slot(G.stock.n+G.stockFlying++);
        new Item('pack',job.spot,{pop:true}).goto(slot,.375,.77,it=>{
          G.stockFlying--;G.stock.put(it);landOnPile(it);play('pop',{vol:.19,gap:.12});
        });
        play('chop',{vol:.47,gap:.18});
      }
      if(t>=job.end){job.item=null;job.pieces=0;G.processed++;}
    }
    const reserved=G.jobs.reduce((n,j)=>n+(j.item?4-j.pieces:0),0);
    if(!job.item&&G.raw.n&&G.stock.n+G.stockFlying+reserved+4<=T.outCap){
      job.item=G.raw.pop();
      job.item.type='column';
      job.frame=-1;
      job.item.goto(()=>job.spot,T.hop,.6,it=>it.kill());
      job.end=t+T.cutDt;
    }
  }
}

function pick(it,kind,t){
  h.kind=kind;
  h.bag.gap=kind==='fish'?.424:.21;
  it.scale=1;
  h.bag.add(it,.22,kind==='fish'?1.06:.62);
  nextHand=advance(nextHand,t,kind==='fish'?T.fishDt:T.handDt);
  mark(t);
}
function handle(t,aim,auto){
  const key=target(),pad=L.pad[key];
  const allow=name=>!auto||aim===name;
  const atPool=allow('pool')&&G.unlocked.net&&at(L.pool,.83);
  const atPickup=allow('pickup')&&!G.unlocked.belt2&&at(L.pickup,.86);
  const atPad=pad&&allow(key)&&at(pad.p,pad.size*.48);
  if(atPad&&!alive())while(t>=nextPay&&!G.closing&&h.cash.n)pay(key,t);
  if(t>=nextHand){
    if(h.kind==='fish'&&at(L.drop,.88)&&(allow('drop')||G.unlocked.belt1)&&G.raw.n+G.rawFlying<T.rawCap){
      const item=h.bag.pop();
      item.scale=1;
      addToRaw(item);nextHand=advance(nextHand,t,T.handDt);mark(t);
      if(!cargo()&&G.won===1)G.firstReload=true;
    } else if(h.kind==='pack'&&allow('sale')&&at(L.sale,.92)&&G.offers<40){
      G.deliver(h.bag.pop());nextHand=advance(nextHand,t,T.handDt);mark(t);
    } else if(atPool&&G.pool&&room()&&h.kind!=='pack'&&cargo()<T.fishCap&&(!atPad||G.closing||!h.cash.n)){
      const fish=new Item('column',[-1.2+Math.sin(t*17)*1.5,.02,-5.93-.44*Math.cos(t*8)],{ry:1.57});
      G.pool--;G.caught++;
      pick(fish,'fish',t);play('fish',{vol:.35,gap:.1});
      if(G.caught===1)report(2002);
    } else if(atPickup&&G.stock.n&&h.kind!=='fish'&&cargo()<T.boxCap){
      G.taken++;pick(G.stock.pop(),'pack',t);play('drop',{vol:.32,gap:.095});
    }
    if(!cargo())h.kind=null;
  }
  const wait=atPool&&room()&&h.kind!=='pack'&&cargo()<T.fishCap
    || atPickup&&h.kind!=='fish'&&cargo()<T.boxCap
    || h.cash.pending>0 || atPad&&G.closing
    || at(L.sale,.92)&&G.offers>0;
  if(wait&&!h.wait)h.waitT=t;
  h.wait=!!wait;
}

// 以交货、在途款、当前余额为一套账。地块按实际到账分批扣款。
export function chooseTarget(){
  const id=target(),pad=L.pad[id];
  if(!pad)return null;
  const tile={key:id,kind:'tile',p:pad.p};
  const pool={key:'pool',kind:'job',p:L.pool};
  const drop={key:'drop',kind:'job',p:L.drop};
  const pickup={key:'pickup',kind:'job',p:L.pickup};
  const sale={key:'sale',kind:'job',p:L.sale};
  const deficit=pad.price-G.paid-due();
  if(!G.unlocked.net||G.closing)return tile;
  if(alive()&&!h.kind)return {key:'fight',kind:'job',p:L.raid};
  if(h.kind==='fish'){
    if(alive())return drop;
    if(cargo()<T.fishCap && room() && at(L.pool,1.05) && !G.unlocked.belt1 && G.won<2)return pool;
    if(G.won===2&&!G.unlocked.fence&&deficit<=0)return tile;
    return drop;
  }
  if(!h.kind&&id==='chef'&&G.won===1&&!G.firstReload&&G.stock.n<T.outCap-2&&room())return pool;
  if(!h.kind&&id==='fence'&&G.wave<2&&room())return pool;
  if(!h.kind&&deficit<=0)return tile;
  if(h.kind==='pack'){
    const goal=id==='belt1'?deficit+L.pad.belt2.price:id==='chef'&&!G.wave?deficit-50:deficit;
    if(cargo()>=T.boxCap||cargo()*T.price>=goal||G.unlocked.belt2||at(L.sale,1.15))return sale;
    if(G.stock.n||G.stockFlying||G.jobs.some(j=>j.item)||G.raw.n||G.rawFlying)return pickup;
    return sale;
  }
  if(G.unlocked.belt2)return id==='tower'?tile:{key:'sentry',kind:'job',p:[2.31,1.68]};
  if(G.stock.n||G.stockFlying||G.jobs.some(j=>j.item)||G.raw.n||G.rawFlying||G.unlocked.belt1)return pickup;
  return pool;
}

function steer(t,dt,auto){
  const aim=chooseTarget();
  if(aim?.key!==G.target?.key){
    const line={t:+t.toFixed(2),key:aim?.key,bag:[h.kind,cargo()],stock:G.stock.n,raw:G.raw.n,pool:G.pool,cash:money(),due:due()};
    G.log.push(line);if(query.log)console.log('[tgt]',JSON.stringify(line));
  }
  G.target=aim;
  const p=h.p,x=p[0],z=p[1],speed=cargo()?T.carry:T.walk;
  // 在途货物尚未占地。码头扩建时已有餐盒会同时飞到新槽位。
  const blocks=obstacles(G.unlocked,G.raw.n,G.stock.items[0]?.fly?0:G.stock.n);
  h.path=aim?route(p,aim.p,blocks):[];
  if(!auto)moveManual(h,input,speed,dt,(_,vx,vz)=>walk(p,vx*dt,vz*dt,blocks));
  else if(aim){
    const q=h.path[0],d=dist(q,p),step=Math.min(d,speed*dt);
    if(d>.008){
      const vx=(q[0]-p[0])/d,vz=(q[1]-p[1])/d;
      walk(p,vx*step,vz*step,blocks);
      h.heading=turnTo(h.heading,Math.atan2(vx,vz),1-Math.exp(-16*dt));
    }
  }
  h.speed=Math.hypot(p[0]-x,p[1]-z)/dt;
  if(h.speed>.015)play('step',{vol:.14,gap:.185});
  // 挥剑时面向目标，让背货留在身后。手动划动仍立即按摇杆方向转身。
  else if(t-G.attackAt<.54 && (auto||(!input.vx&&!input.vz))){
    h.heading=turnTo(h.heading,G.slash,1-Math.exp(-17*dt));
  }else if(auto){
    const a=({pool:Math.PI,sale:-Math.PI/2,drop:Math.PI/2,pickup:Math.PI/2,net:Math.PI,net2:Math.PI})[aim?.key];
    if(a!==undefined)h.heading=turnTo(h.heading,a,1-Math.exp(-17*dt));
  }
  if(aim)aim.y=floorY(...aim.p);
  updateTarget(t,dt,aim,p);
  updatePath(t,dt,[p,...h.path],floorY,!!aim&&dist(p,aim.p)>1.3);
  return aim;
}

// 飞行期间可能有货物被取走，落地当帧对齐实际槽位。
function landOnPile(item){
  const [x,y,z,angle]=item.slot();
  item.p=[x,y,z];item.ry=angle;
  fadeOnPile(item);
}

// 按镜头方向判断遮挡，保留鱼和餐盒的尺寸、层距和实际堆高。
function fadeOnPile(item){
  if(item.fly)return;
  const [x,y,z]=item.slot(),dx=h.p[0]-x,dz=h.p[1]-z;
  const behind=.766*dx-.643*dz,lateral=Math.abs(.643*dx+.766*dz);
  const height=y-behind;
  const inFront=behind>0 && lateral<1.1 && height>-.65;
  if(item.type==='pack'||item.type==='fadedPack')item.type=inFront?'fadedPack':'pack';
  else item.type=inFront && height<2.65?'fadedColumn':'column';
}

export function update(t,dt,auto){
  if(G.ended)return;
  G.t=t;
  produce(t,dt);
  trade(t,dt);
  fight(t,dt);
  const aim=steer(t,dt,auto);
  if(!G.unlocked.up300)handle(t,aim?.key,auto);
  G.raw.items.forEach(fadeOnPile);G.stock.items.forEach(fadeOnPile);
  updateItems(t);updateFx(t);
}

export function busy(t){
  return !G.ended&&(t-h.actT<T.busyGap || h.wait&&t-Math.max(h.actT,h.waitT)<T.busyWait);
}
export function heroFocus(){
  if(G.unlocked.up300)return [-1.1,.3,6.7,14.75];
  const look=G.unlocked.fence?.84:.52;
  const a=G.t-G.unlocked.net2;
  const shift=a>=0?1.46*(1-smooth((a-.5)/.78)):0;
  return [h.p[0]+.766*look,.25,h.p[1]-.643*look-shift,G.unlocked.fence?10.32:9.05];
}
