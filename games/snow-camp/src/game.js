import { createCombat } from './combat.js';
import { moveManual } from '../../../shared/playable/joystick.js';
import { L,T,clamp,dist,turn,price,tile,upgrades,meatLeft } from './config.js';
import { allowed,walkRoute,freePoint } from './navigation.js';
import { createCargo,blocks,slot,packPoint,spill,dropSurplus } from './items.js';
import { choose,available,due } from './strategy.js';

const noop = ()=>{};
const near = (p,q,r) => dist(p,q)<r;
const detour = [[212,-390],[293,-231],[377,-235],[435,-310],[242,-442],[27,98],[69,7],
  [-129,84],[-195,42],[-237,-577],[-389,-500],[-447,63],[408,142],[578,124],[274,259],
  [956,-714],[1080,-660],[1146,-431],[1120,-297],[345,-1201],[47,-1328],[303,-1331],
  [-632,-505],[-706,-245],[-729,291],[-828,369],[-878,289],[-946,341],[-968,268]];
export function createGame({play=noop,report=noop,vibrate=noop,log=false,flow=true,rules}={}) {
  const input={active:false,vx:0,vz:0};
  const h={p:[...L.spawn],heading:2.23,path:[],phase:0,stride:0,actT:-Infinity,wait:null,
    waitAt:0,raw:0,cooked:0};
  const stock={store:0,west:0,grill:0,counter:0};
  const g={
    time:0,hero:h,detour,blocked:(x,z)=>blocks(stock,x,z),
    target:null,stock,incoming:{...stock,raw:0,cooked:0},flights:[],exits:[],
    endAt:Infinity,ended:false,step:0,opened:{},unlocked:{},paid:{},paying:null,
    burst:null,axe:1,hp:L.zones.map(z=>z.life),strikes:[0,0,0,0],hit:[-10,-10,-10,-10],
    enemy:-1,helpers:[],gates:{},attack:0,flare:-10,upgrade:-10,
    order:0,serving:0,sold:0,served:0,income:0,spent:0,yielded:0,
    lastSale:-10,log:[],cooking:false,servingZone:false,
  };
  const cargo=createCargo(g,play),{size}=cargo;
  const combat=createCombat(g,cargo,play,vibrate,flow);
  const extra=rules?.({g,cargo,hit,play});
  const tool=g.tool;
  const cooldown={}, nowReady=(key,dt)=>{
    if((cooldown[key]??0)>g.time+1e-7)return false;
    cooldown[key]=Math.max(g.time-.032,cooldown[key]??g.time)+dt;
    return true;
  };
  let auto=false,previousAuto=false,routeAt=-1,contact=null,contactAt=0;
  let wait=null;
  function acted(){h.actT=g.time;}
  function busy(t) { return t-h.actT<T.busyGap || !!h.wait && t-h.waitAt<T.busyWait; }
  function state(){return g;}
  // 仅自动玩在招募后一小段时间同时取景主角和帮手。手动接管立即放行。
  function introduction() {
    const q=g.helpers[g.helpers.length-1];
    return auto && q && g.time-q.start<2.76?q:null;
  }
  function heroFocus() {
    const [x,z]=h.p;
    // 保持和原片相同的视角。冰湾留出水面，能看清鲨鱼和双扇门。
    const q=introduction();
    if(q){
      const [u,v]=L.zones[q.i].at,k=clamp((2.76-g.time+q.start)/.72);
      return [x+Math.max(-295,Math.min(295,(u-x)*.54))*k,0,z-16+Math.max(-219,(v-z)*.35)*k,1080];
    }
    const view=extra?.focus?.(auto);
    if(view)return view;
    const west=clamp((-x-360)/285);
    return [x-62*west,0,z-16,1080];
  }
  function canGo(x,z){return allowed(x,z,g);}
  function route() {
    const regular=choose(g,size);
    const target=extra?.route?.(regular)??regular;
    const changed=target.id!==g.target?.id;
    if(changed) {
      const record=[+g.time.toFixed(2),target.id,h.raw,h.cooked,h.cash.n*T.bill,stock.grill,stock.counter];
      if(log)console.log('[tgt]',...record);
      if(g.log.length<320)g.log.push(record);
      g.target=target;
    }
    if(changed || auto!==previousAuto || routeAt<0 ||
      (!auto && g.time-routeAt>.14) || (!h.path.length && dist(h.p,target.p)>10 && g.time-routeAt>.16)){
      h.path=walkRoute(...h.p,...target.p,g);
      routeAt=g.time;
    }
    previousAuto=auto;
  }
  function move(hero,vx,vz,dt) {
    const [x,z]=hero.p,dx=vx*dt,dz=vz*dt;
    if(canGo(x+dx,z+dz)) hero.p=[x+dx,z+dz];
    else if(canGo(x+dx,z))hero.p=[x+dx,z];
    else if(canGo(x,z+dz))hero.p=[x,z+dz];
    if(auto && (hero.p[0]!==x+dx||hero.p[1]!==z+dz))routeAt=-1;
  }
  function walk(dt) {
    const from=h.p;
    // 下一段路本身足以闪开时，继续沿原路前进。
    const dodge=combat.dodge(auto);
    const side=dodge&&!extra?.passing?.(g.danger,h.path[0])?dodge:null;
    const waypoint=side||h.path[0];
    const recruit=introduction();
    if(recruit && !side && g.time-recruit.start<(recruit.i ? .38 : 1.02)){
      const [x,z]=L.zones[recruit.i].at;
      h.heading=turn(h.heading,Math.atan2(x-from[0],z-from[1]),dt*11);
    } else if(auto && waypoint) {
      const [x,z]=waypoint,dx=x-from[0],dz=z-from[1],d=Math.hypot(dx,dz);
      if(d>.001) {
        // 夹击和侧闪保持原速度，留出猎手换位与反击的时间。
        const speed=Math.min(side||g.target.id==='pair'?T.speed:(extra?.autoRun??T.autoRun),d/dt);
        h.heading=turn(h.heading,Math.atan2(dx,dz),dt*13);
        move(h,speed*dx/d,speed*dz/d,dt);
      }
      if(side)h.evading=true;
      else if(dist(h.p,waypoint)<.01)h.path.shift();
    } else if(!auto) moveManual(h,input,T.speed,dt,move);
    const distance=dist(h.p,from);
    // 闪开后回到狩猎点，停步时转身面向猎物，避免背上的货堆遮住脸。
    if(auto && !side && distance<.01 && g.enemy>=0 && g.target.kind==='hunt'){
      const [x,z]=L.zones[g.enemy].at;
      h.heading=turn(h.heading,Math.atan2(x-h.p[0],z-h.p[1]),dt*11);
    }
    if(auto && distance<.01 && g.target.kind==='loot'){
      h.heading=turn(h.heading,g.target.p[0]<0?-1.54:1.54,dt*11);
    }
    h.phase+=distance*.046;
    h.stride+=(clamp(distance/(dt*T.speed)) - h.stride)*clamp(dt*(auto?17:38));
    if(distance>0)play('step',{gap:.205,vol:.24,rate:1.06});
  }
  function doors(dt) {
    for(const [key,{x,z,angle}] of Object.entries(L.gates)) {
      const gate=g.gates[key]??={sign:1,angle:0};
      const d=dist(h.p,[x,z]);
      if(d>124 && Math.abs(gate.angle)<5) gate.sign=(-(h.p[0]-x)*Math.sin(angle)+(h.p[1]-z)*Math.cos(angle))>=0?1:-1;
      const target=key==='east'||g[key]?gate.sign*138*clamp((160-d)/77):0;
      const before=gate.angle;
      gate.angle+=Math.max(-dt*820,Math.min(dt*820,target-gate.angle));
      if(!before && gate.angle)play('wood',{vol:.32,gap:.4});
    }
  }
  function unlock(id) {
    const q=tile(id);
    if(id==='axe'||id==='axe2') {g.axe++;g.upgrade=g.time;}
    else g[id]=true;
    if(id==='hunter'||id==='mammothHunter'){
      combat.recruit(id==='hunter'?0:1,q);
    }
    g.unlocked[id]=g.time;
    g.opened[q.id]=g.time*60;
    g.paid[q.id]=0;
    g.paying=null;
    g.step++;
    const gate=L.gates[id];
    g.burst=[g.time*60,gate?.x??q.x,gate?.z??q.z];
    routeAt=-1;
    if(flow)console.log('[flow] unlock '+id+' t='+g.time.toFixed(2));
    play(id==='supply'||id==='dispatch'?'conv':'unlock',{vol:.7});
    report(2002+upgrades.indexOf(id));
    if(g.step===1)report(1008);
    if(g.step===4)report(1009);
    vibrate();
    if(g.step===upgrades.length){g.endAt=g.time+T.endAfter;report(1010);}
  }
  function payment() {
    const id=upgrades.find(key=>{
      if(!available(g,key) || (auto && g.target.id!==key))return false;
      const q=tile(key);
      return near(h.p,[q.x,q.z],60);
    });
    if(contact!==id) {
      g.paying=null;
      contact=id;
      contactAt=g.time;
    }
    if(!id) return;
    if(h.cash.pending)wait='cash';
    if(!h.cash.n || g.time-contactAt<.09)return;
    g.paying=id;
    const q=tile(id);
    // 逐捆扣款，离开后保留进度。超过显示高度的金额仍可用。
    const n=Math.min(h.cash.n,Math.ceil(due(g,id)/T.bill),
      Math.floor((g.time-contactAt-.09)*price(id)/T.bill/.52));
    if(n<=0)return;
    contactAt+=n*T.bill/price(id)*.52;
    for(let i=0;i<n;i++)cargo.sendBill(q.x,q.z);
    g.paid[q.id]=(g.paid[q.id]||0)+n*T.bill;
    g.spent+=n*T.bill;
    acted();
    play('pay',{vol:.52,gap:.066});
    if(!due(g,id))unlock(id);
  }

  function hit(i,amount,actor=h,volley=false) {
    if(!g.hp[i])return;
    const zone=L.zones[i], [x,z]=zone.at, [a,b]=actor.p;
    const hero=actor===h,battle=g.battles[i];
    // 先结算整次伤害。西区按剩余份数之差出肉，换斧时也保留零头。
    const damage=Math.min(g.hp[i],amount);
    const meat=hero?meatLeft(i,g.hp[i])-meatLeft(i,g.hp[i]-damage):Math.ceil(damage/T.helperDamage);
    g.hp[i]-=damage;
    g.hit[i]=g.time;
    battle.cut={t:g.time,i,angle:Math.atan2(z-b,x-a),kill:!g.hp[i],
      x:a,y:31+actor.jolt,z:b};
    if(!volley)actor.cut=battle.cut;
    if(hero) {
      if(!volley){g.strikes[i]++;acted();}
      play(i===2?'splash':'cut',{gap:.15,vol:.61,rate:1+g.axe*.09});
    }else battle.assisted+=damage;
    // 在途肉也占格。背包和货垫的上限只控制收货，装不下的留在猎场。
    const id=hero?'raw':i?'west':'store';
    const n=Math.min(meat,(hero?T.capacity:i?60:120)-size(id));
    if(meat>n)dropSurplus(g,i,meat-n);
    const angle=Math.atan2(a-x,b-z);
    g.yielded+=n;
    for(let k=0;k<n;k++){
      const theta=angle+Math.sin(k*2.4+g.time)*.34;
      const point=[x+113*Math.sin(theta),i===2?7:67,z+113*Math.cos(theta)];
      cargo.transfer('raw',point,id,hero?.29:.61,70+20*(k%3),k*.032);
    }
    if(!g.hp[i]){
      battle.deadAt=g.time;
      battle.action=null;
      if(g.danger?.i===i)g.danger=null;
      if(g.enemy===i)g.enemy=-1;
      routeAt=-1;
      spill(g,i);
      const volume=clamp((1040-dist(h.p,zone.at))/420);
      if(volume){
        play(i===2?'splash':'thud',{vol:.94*volume,rate:.82});
        play('pop',{vol:.88*volume,rate:1.32});
      }
      if(flow)console.log('[combat] defeat '+zone.id+' t='+g.time.toFixed(2)+' loot='+zone.loot);
    }
  }
  function collect(i) {
    const b=g.battles[i],z=L.zones[i];
    if(!b.loot.length || g.time<b.loot[b.loot.length-1].landAt)return;
    // 两条路线从同一摞取货。飞出一份就占用一个目标格，满载时把余货留在原地。
    const reserve=auto && i===2 && !g.glacier?meatLeft(3,g.hp[3]):0;
    if(near(h.p,z.at,z.radius+72) && size('raw')<T.capacity-reserve && g.time>=b.nextGrab){
      cargo.transfer('raw',b.loot.pop().p,'raw',.27,91);
      b.nextGrab=g.time+T.lootGap;
      acted();
    }
    const q=b.helper;
    if(!q || !near(q.p,z.at,z.radius+32) || g.time<b.nextHaul || g.time-q.hurtAt<.31)return;
    const id=i?'west':'store';
    if(b.loot.length && size(id)<(i?60:120)){
      cargo.transfer('raw',b.loot.pop().p,id,.61,124);
      b.nextHaul=g.time+T.haulGap;
    }
  }
  function hunting(dt) {
    g.enemy=L.zones.findIndex((z,i)=>g.hp[i]>0 && (!z.gate||g[z.gate])&&near(h.p,z.at,z.radius));
    const canHunt=g.enemy>=0 && (!auto||g.target.kind==='hunt');
    if(canHunt)wait='hunt';
    // 矿镐离开射程也继续旋转，下一次扫到目标才结算。飞斧沿用原有冷却。
    const strike=tool?tool.advance(h,canHunt?g.enemy:-1,g.time,dt,g.axe,-1):canHunt && g.time+1e-8>=g.attack;
    if(strike){
      g.attack=g.time+(tool?.gap[g.axe]??T.attackGap);
      hit(g.enemy,tool?.damage??T.attacks[g.axe]);
    }
    for(const a of g.helpers) {
      const i=a.i,ready=combat.moveHelper(a,dt) && g.hp[i]>0 && near(a.p,L.zones[i].at,T.helperRange);
      if(tool?tool.advance(a,ready?i:-1,g.time,dt,g.axe,1):ready && g.time+1e-8>=a.attack){
        a.attack=g.time+(tool?.gap[g.axe]??T.harvestGap);
        hit(i,tool?.helperDamage??(g.axe===3?4:3)*T.helperDamage,a);
      }
    }
    for(let i=0;i<g.battles.length;i++)collect(i);
  }
  function work() {
    // 自动搬运按一单一批，逐件预占容量。手动接管后仍按原节奏逐件取放。
    const batch=auto?T.order:1;
    const at=(id,p,r)=>(!auto || g.target.id===id) && near(h.p,p,r);
    g.cooking=at('heat',L.hearth,T.feedRadius);
    g.servingZone=at('sell',L.sell,85);
    if(g.cooking && size('raw')>0 && size('grill')<80) {
      wait='heat';
      if(h.raw && nowReady('heat',T.feedGap)){
        const count=Math.min(batch,h.raw,80-size('grill'));
        for(let k=0;k<count;k++)cargo.cook(packPoint(h,'raw',--h.raw),null,k*.01);
        acted();
        play('drop',{vol:.36,gap:.092});
      }
    }
    for(const id of ['store','west','grill']){
      const hot=id==='grill';
      if(size(hot?'cooked':'raw')>=T.capacity)continue;
      if(!hot && (g.supply||!(id==='store'?g.hunter:g.mammothHunter)))continue;
      if(!at(id,hot?[-41,40]:id==='store'?[332,-341]:[-332,-648],hot?T.takeRadius:132))continue;
      if(size(id) || !hot || g.supply)wait=id;
      if(stock[id] && nowReady('take',T.takeGap)) {
        const kind=hot?'cooked':'raw';
        const count=Math.min(batch,stock[id],T.capacity-size(kind));
        for(let k=0;k<count;k++)cargo.transfer(kind,slot(id,--stock[id]),kind,.176,49,k*.01);
        acted();
        break;
      }
    }
    if(g.servingZone && size('cooked')) {
      wait='serve';
      if(h.cooked && size('counter')<64 && nowReady('drop',T.dropGap)){
        const count=Math.min(batch,h.cooked,64-size('counter'));
        for(let k=0;k<count;k++)cargo.transfer('cooked',packPoint(h,'cooked',--h.cooked),'counter',.223,81,k*.01);
        acted();
        play('sell',{vol:.31,gap:.075});
      }
    }
    if(g.servingZone && (size('counter')||g.serving||h.cash.pending))wait='cash';
  }
  function production() {
    const ready=key=>g[key] && g.time-g.unlocked[key]>.25;
    if(ready('supply') && stock.west && size('store')<118 && nowReady('west',.22))
      cargo.transfer('raw',slot('west',--stock.west),'store',.68,145);
    if(ready('supply') && stock.store && size('grill')<80 && nowReady('feed',T.beltGap))cargo.belt(true);
    if(ready('dispatch') && stock.grill && size('counter')<64 && nowReady('dispatch',T.beltGap))cargo.belt(false);
    if(stock.counter && g.time-g.lastSale>T.saleGap-.155 && g.order+g.serving<T.order &&
      nowReady('order',.061))cargo.serve(g.order+g.serving);
    while(g.exits.length && g.time-g.exits[0]>3.86)g.exits.shift();
  }
  function update(t,dt,automatic) {
    if(g.ended)return;
    g.time=t;
    auto=automatic;
    wait=null;
    cargo.update(t);
    // 刚落地的第一格只能把位于该格的角色移到同侧最近的空地。
    if(!canGo(...h.p)) {
      h.p=freePoint(...h.p,g)??h.p;
      routeAt=-1;
    }
    if(h.evading && (!auto || !g.danger || t>g.danger.impact+.085)){
      h.evading=false;
      routeAt=-1;
    }
    route();
    walk(dt);
    if(combat.knockback(move))routeAt=-1;
    doors(dt);
    hunting(dt);
    combat.update(t,dt);
    extra?.afterCombat?.(t,dt,auto);
    work();
    if(extra?.working?.())wait='work';
    payment();
    production();
    if(wait!==h.wait){h.wait=wait;h.waitAt=t;}
  }
  return {G:g,input,busy,state,heroFocus,update,items:cargo.draw};
}
