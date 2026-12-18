import { L, T } from './config.js';
import { moveChar, route, steer } from './navigation.js';
import { dist, clamp01, lerp, turnTo, hash, arc } from '../../../shared/playable/util.js';
import { moveManual } from '../../../shared/playable/joystick.js';
import { createWallet } from '../../../shared/playable/wallet.js';
import { report, query } from '../../../shared/playable/platform.js';
import { play } from '../../../shared/playable/audio.js';
import { flash, puff, updateFx, updatePath, updateTarget } from './fx.js';

export const input={vx:0,vz:0,active:true};
export const G={
  t:0, unlocked:{}, endAt:Infinity, ended:false, served:0, log:[], target:null, slideAt:Infinity,
  chefs:1, stationPaid:0, level:0, paid:0, spent:0, packed:0, sold:0,
  storePaid:0, storeAt:Infinity, storeReady:false,
  pile:30, made:30, feed:0, tray:0, transit:0, nextBox:0, nextItem:0, nextCook:0,
  flights:[], tube:[], queue:[], leaving:[], payAt:0, lastPop:-10, rushAt:Infinity,
};
export const state=()=>G;
const pos = (p,y=0)=>[p[0],y,p[1]];
function actor(p,floor,heading){
  return {p:[...p],y:floor?0:4,floor,heading,tilt:0,moving:false,loose:0,boxes:0,loading:0,
    hand:null,cd:0,actT:-10,waiting:-1,full:-10,angle:heading};
}
export function build(meta){
  G.meta=meta;
  const h=G.hero=actor(L.start,false,-2.47);
  const items=h.bills=[];
  const stack={
    get n(){return items.length;}, items,
    slot:i=>()=>billPos(i),
    put:item=>items.push(item),
    pop:()=>items.pop(),
  };
  h.cash=createWallet(stack,T.billDisplay,(p)=>object('cash',p),()=>{act();play('coin');});
  for(let i=0;i<T.initial/T.billVal;i++) stack.put(object('cash',billPos(i)));
  for(let i=0;i<4;i++)G.queue.push({slot:i,enter:-2,got:0,pending:0,last:-2});
  G.target=choose();
}
export function local(a,lateral,y,front){
  const c=Math.cos(a.heading),s=Math.sin(a.heading);
  return [a.p[0]+c*lateral+s*front,a.y+y,a.p[1]-s*lateral+c*front];
}
export function billPos(i) {
  const h=G.hero;
  // 两排肉各深 0.50 米，钞票半深 0.113 米。两者始终共用背部中线。
  const depth=h.loose>3 ? 1.63 : h.loose ? 1.13 : h.boxes||h.loading ? .605 : .525;
  return local(h,0,.84+i*.116,-depth);
}
export function loosePos(a,i){
  const row=Math.floor(i/3), width=Math.min(3,Math.max(i+1,a.loose)-3*row);
  return local(a,(i%3-(width-1)/2)*.268,.9+Math.floor(i/6)*.272,-.70-(row%2)*.502);
}
export function trayPos(i) {
  return [2.19+(i%2)*.66,.106+Math.floor(i/4)*.224,10.66+(Math.floor(i/2)%2)*.66];
}
export function boxPos(a,i){
  const p=a.hand || local(a,0,1,.67);
  return [p[0],p[1]+i*.224,p[2]];
}
export function pilePos(i) {
  if(i>=T.pileCap){
    const j=i-T.pileCap,layer=j<38?0:1;
    const r=Math.sqrt(j-38*layer+.5)*.275;
    return [7.20+.82*r*Math.cos(j*2.4),.05+layer*.236+hash(i)*.08,5.27+.77*r*Math.sin(j*2.4)];
  }
  const layer=i<53?0:i<93?1:i<121?2:i<139?3:4;
  const slot=i-[0,53,93,121,139][layer];
  const r=Math.sqrt(slot+.28)*.279,theta=i*2.4+layer*1.47;
  return [4.57+r*Math.cos(theta)+.1*hash(i),.04+layer*.236+hash(i)*.089,4.97+r*Math.sin(theta)*.82];
}
function object(kind,p){
  return {kind,p:[...p],ry:0,kill(){this.dead=true;},
    goto(end,duration,height,done) {
      Object.assign(this,{start:[...this.p],begin:G.t,end,duration,height,done});
      G.flights.push(this);
      return this;
    }};
}
function send(kind,from,to,dur,arcY,done) {
  return object(kind,from).goto(typeof to==='function'?to:()=>to,dur,arcY,done);
}
function tickFlights(t) {
  for(let i=G.flights.length-1;i>=0;i--){
    const f=G.flights[i], k=clamp01((t-f.begin)/f.duration);
    arc(f.p,f.start,f.end(),f.height,k);
    if(k>=1) {
      G.flights.splice(i,1);
      f.done?.(f);
    }
  }
}
function act(){G.hero.actT=G.t;}
export function busy(t){
  const h=G.hero;
  return t-h.actT<T.busyGap || (h.waiting>=0 && t-h.waiting<T.busyWait);
}
function unlock(id,p,floor){
  G.unlocked[id]=G.t;
  console.log('[flow] unlock '+id+' t='+G.t.toFixed(2));
  report(2001+Object.keys(G.unlocked).length);
  if(floor) report(1007+G.level);
  flash(p,G.t,floor?0:4);play('ding');
}
function pay(loc) {
  const h=G.hero;
  if(!h.cash.n || G.t<G.payAt || G.endAt!==Infinity)return;
  const cash=h.cash.pop();
  cash.goto(loc,.24,.56,()=>{});
  G.spent+=T.billVal;
  G.payAt=G.t+.095;
  act();play('pay');
}
function stations() {
  const h=G.hero;
  if(G.chefs===5){
    if(dist(h.p,L.slide)<.55){G.slideAt=G.t;play('whoosh');act();}
    return;
  }
  const z=L.chefs[G.chefs];
  if(dist(h.p,[4.38,z])>.85 || !h.cash.n || G.t<G.payAt)return;
  pay(()=>[6.06,5.15,z]);
  G.stationPaid+=T.billVal;
  if(G.stationPaid>=T.station){
    G.stationPaid=0;
    G.chefs++;
    unlock('chef'+G.chefs,[6.85,z],false);
  }
}
function upgrade(pad) {
  const h=G.hero;
  if(!pad || (!input.active && G.target.kind!=='tile') || dist(h.p,pad.p)>1.12 || !h.cash.n || G.t<G.payAt)return;
  pay(()=>pos(pad.p,.12));
  G.paid+=T.billVal;
  if(G.paid<pad.price)return;
  G.paid=0;
  G.level++;
  unlock(pad.id,pad.p,true);
  if(pad.id==='helper')G.worker=actor([10.55,7.54],true,-Math.PI/2);
  else if(pad.id==='conveyor')h.belt=G.worker.belt=true;
  else {
    G.rushAt=G.t;
    G.endAt=G.t+T.endAfter;
    play('warn');
  }
}
// 雇工后出现四向箭头。玩家先离开，再亲自回到地块，才会为仓位付款。
function expand(){
  if(!G.worker||G.storeAt!==Infinity)return;
  const {p,price}=L.store,h=G.hero,d=dist(h.p,p);
  if(d>1.7)G.storeReady=true;
  if(!G.storeReady||!input.active||d>.94||!h.cash.n||G.t<G.payAt)return;
  pay(()=>pos(p,.12));
  G.storePaid+=T.billVal;
  if(G.storePaid===price){
    G.storeAt=G.t;
    flash(p,G.t,0);play('ding');
    flash(L.store.collect,G.t,0);
  }
}
function descend(t){
  const h=G.hero, p=G.meta.path;
  const s=clamp01((t-G.slideAt)/1.19)*(p.length-1), i=Math.min(p.length-2,Math.floor(s));
  const sample=k=>lerp(p[i][k],p[i+1][k],s-i);
  h.heading=0; h.tilt=sample(2); h.p[0]=L.slide[0]; h.p[1]=sample(0); h.y=sample(1);
  h.slide=s/30;
  if(s>=p.length-1){h.p[1]=6.78;h.y=0;h.tilt=0;h.floor=true;h.slide=null;G.slideAt=Infinity;play('thud');}
}

// 开场一名厨师先工作。每个寿司都沿案板、输送带和透明管到达堆位。
function produce(t){
  const limit=T.pileCap+(G.storeAt<=t ? L.store.capacity : 0);
  if(t>=G.nextCook&&G.pile+G.tube.length<limit){
    G.tube.push({t,j:G.made%G.chefs});
    G.made++;
    G.nextCook=t+1.55/G.chefs/3;
    if(!G.hero.floor&&G.made%5===0)play('chopW');
  }
  while(G.tube.length && t-G.tube[0].t>=4.28){
    const item=G.tube.shift();
    const i=G.pile++;
    if(G.hero.floor && i%13===0)play('drop');
    G.lastPop=t;
  }
  if(G.level>=2 && G.pile && G.feed+G.transit<48 && t>=G.nextItem && G.tray<16){
    G.nextItem=t+T.conveyorGap;
    G.transit++;
    send('belt',pilePos(--G.pile),[2.18,.62,8.48],1.55,.2,()=>{G.transit--;G.feed++;});
  }
  if(G.feed>=T.perBox && G.tray<T.trayCap && t>=G.nextBox){
    G.feed-=T.perBox;
    G.packed++;
    G.press=t;G.nextBox=t+T.boxGap;
    if(G.packed%2===0)play('box');
    send('box',[2.35,.62,9.82],()=>trayPos(G.tray),.31,.22,()=>{G.tray++;});
  }
}
export function customerPos(c,t=G.t) {
  const x=1.05+c.slot*1.02;
  if(c.leave!==undefined){
    const dir=c.slot<2?-1:1, e=clamp01((t-c.leave)/1.35);
    return [x+dir*3.15*e,15.6+e*(2.35+hash(c.leave))];
  }
  return [x,15.65+Math.max(0,1-(t-c.enter)/.74)*1.68];
}
function serve(a){
  const c=G.queue.find(c=>c.got+c.pending<2 && G.t-c.enter>.25);
  if(!c)return;
  const index=c.got+c.pending;
  c.pending++;a.cd=G.t+T.unloadGap;
  if(a===G.hero)act();
  const from=boxPos(a,--a.boxes);
  G.sold++;
  send('box',from,()=>pos(customerPos(c),1.72+index*.225),.33,1.44,()=>{
    const q=customerPos(c);
    c.pending--;c.got++;c.last=G.t;
    G.served++;
    G.hero.cash.receive(pos(q,1.25),1);
    puff(pos(q,1.8),G.t,.65);
    play(c.got===2?'served':'pop');
  });
}
function customers(t){
  for(let i=0;i<G.queue.length;i++){
    const c=G.queue[i];
    if(c.got===2 && t-c.last>.45) {
      G.leaving.push({...c,leave:t});
      G.queue[i]={slot:c.slot,enter:t,got:0,pending:0,last:-2};
    }
  }
  while(G.leaving.length && t-G.leaving[0].leave>1.5)G.leaving.shift();
}
function pickup(a){
  a.cd=G.t+T.pickGap;
  const slot=a.boxes+a.loading;
  a.loading++;
  send('box',trayPos(--G.tray),()=>boxPos(a,slot),.19,.45,()=>{
    a.loading--;a.boxes++;
    if(a===G.hero)act();
  });
  play('box');
}
function transfer(h) {
  const t=G.t, p=h.p, waiting=h.cash.pending>0 || h.loading;
  let wait=waiting;
  const inPile=dist(p,L.collect)<1.17 || (G.storeAt<=t && dist(p,L.store.collect)<1.17);
  if(!h.belt && inPile && !h.boxes && h.loose<T.perBox*T.carry && !h.loading) {
    if(t>=h.cd && G.pile) {
      const i=h.loose++;
      h.cd=t+T.gatherGap;
      send('loose',pilePos(--G.pile),()=>loosePos(h,i),.20,.75);
      act();
      if(i%4===0)play('pop');
      if(h.loose===T.perBox*T.carry){h.full=t;play('full');}
    }
    wait=true;
  } else if(h.belt && dist(p,L.deposit)<.90 && h.loose){
    if(t>=h.cd){
      const from=loosePos(h,h.loose-1);
      h.loose--;
      h.cd=t+T.feedGap;G.transit++;
      send('belt',from,[2.18,.62,8.48],1.55,.45,()=>{G.transit--;G.feed++;});
      act();
    }
    wait=true;
  } else if(!h.belt && dist(p,L.feed)<.82 && h.loose){
    if(t>=h.cd){
      const from=loosePos(h,h.loose-1);
      h.loose--;
      h.cd=t+T.feedGap;G.transit++;
      send('sushi',from,[2.24,.60,8.55],.22,.59,()=>{G.transit--;G.feed++;});
      if(h.loose%6===0)play('chopT');
      act();
    }
    wait=true;
  } else if(dist(p,L.tray)<.9 && !h.loose && h.boxes+h.loading<T.carry){
    if(G.tray && t>=h.cd){pickup(h);act();}
    wait=wait || G.feed+G.transit>=T.perBox || G.tray>0 || G.t-G.press<.35;
  } else if(p[0]>1.08 && p[0]<4.22 && p[1]>=12.49 && h.boxes && !h.loading) {
    if(t>=h.cd)serve(h);
    wait=true;
  }
  h.waiting=wait?(h.waiting<0?t:h.waiting):-1;
  expand();
  upgrade(L.pads[G.level]);
}
function choose(){
  const h=G.hero;
  const target=(kind,p)=>({kind,p,y:h.floor?0:4});
  if(!h.floor) return G.chefs===5?target('slide',L.slide):target('chef'+(G.chefs+1),[4.36,L.chefs[G.chefs]]);
  const pad=L.pads[G.level];
  if(!pad)return null;
  const remaining=(pad.price-G.paid)/T.billVal;
  const funds=h.cash.n+h.cash.pending+(G.sold-G.served);
  if(funds>=remaining || (G.paid && h.cash.n && G.target?.kind==='tile'))return target('tile',pad.stand);
  if(h.loose){
    if(h.belt)return target('deposit',L.deposit);
    if(h.loose+G.feed+G.transit<6 && !G.tray || (h.loose<T.carry*T.perBox && dist(h.p,L.collect)<1.17))return target('collect',L.collect);
    return target('feed',L.feed);
  }
  const n=h.boxes+h.loading;
  const more=G.tray>0 || G.feed+G.transit>=6 || G.t-G.press<.34;
  if(n && (n>=Math.min(T.carry,remaining-funds) || !more || dist(h.p,L.tray)>1.18))return target('serve',L.desk);
  if(more||G.level>=2)return target('pick',L.tray);
  return target('collect',L.collect);
}
function drive(a,target,speed,dt,auto){
  const before=[...a.p];
  a.path=target?route(a,target.p):[];
  if(auto){ if(a.path.length)steer(a,a.path,speed,dt); }
  else moveManual(a,input,speed,dt,moveChar);
  a.moving=dist(before,a.p)>0;
}
function worker(dt){
  const w=G.worker;
  if(!w)return;
  if(!w.boxes && !w.loading)w.delivering=false;
  if(w.boxes && !w.loading && (w.boxes>=4 || (!G.tray && G.feed<6)))w.delivering=true;
  const destination=w.delivering?L.till:L.hand;
  drive(w,{p:destination},T.workerSpeed,dt,true);
  if(dist(w.p,destination)>.26)return;
  if(!w.moving)w.heading=turnTo(w.heading,w.delivering?0:-Math.PI/2,.22);
  if(w.cd>G.t)return;
  if(w.delivering)serve(w);
  else if(G.tray && w.boxes+w.loading<4) pickup(w);
}
export function heroFocus(){
  const h=G.hero, t=G.t;
  if(!h.floor){
    const k=clamp01((t-.90)/(T.start-.90));
    if(t<T.start&&!input.vx&&!input.vz && !h.moving && dist(h.p,L.start)<.1)
      return [lerp(1.95,h.p[0]-.25,k),lerp(5.35,5,k),lerp(-4.60,h.p[1]-.94,k),lerp(11.2,10.5,k)];
    if(G.chefs<5)return [h.p[0]-.25,h.y+1,h.p[1]-.94,10.5];
    return [h.p[0]+.56,h.y+1.0,h.p[1]-.36,9.65];
  }
  if(t>=G.rushAt){
    // 先留出全景看人物和围栏，再跟着冲向柜台的寿司推近。
    const k=clamp01((t-G.rushAt-.74)/1.19);
    return [3.85-.49*k,1.03+.53*k,10.5+.87*k,11.15-4.85*k];
  }
  return [h.p[0]+.4,1.21,h.p[1]+.42,9.5];
}
export function update(t,dt,auto){
  if(G.ended)return;
  G.t=t;
  const h=G.hero, rush=t>=G.rushAt;
  tickFlights(t);
  if(!rush) {
    produce(t);
    customers(t);
    const target=choose();
    if(query.log==='1' && target?.kind!==G.target?.kind){
      console.log('[tgt]',t.toFixed(1),target?.kind,h.p.map(x=>x.toFixed(2)).join(','),h.loose,h.boxes,G.tray,G.pile,h.cash.n);
    }
    G.target=target;
    if(t>=G.slideAt)descend(t);
    else {
      drive(h,target,T.speed,dt,auto);
      if(h.floor)transfer(h); else stations();
      if(!h.moving && auto && (target.kind==='serve'||target.kind.startsWith('chef')||target.kind==='feed'))
        h.heading=turnTo(h.heading,target.kind==='serve'?0:target.kind==='feed'?Math.PI:Math.PI/2,.14);
    }
    worker(dt);
    for(let i=0;i<h.bills.length;i++)h.bills[i].p=billPos(i);
  }
  const guide=rush||G.slideAt!==Infinity?null:G.target;
  updateTarget(t,dt,guide,h.p);
  updatePath(t,dt,guide?[h.p,...h.path]:null,()=>h.floor?.042:4.03,!!guide);
  updateFx(t);
}
