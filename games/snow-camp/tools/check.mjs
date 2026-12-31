// node games/snow-camp/tools/check.mjs
import assert from 'node:assert/strict';
import { checkPace } from './pace.mjs';
import { createGame } from '../src/game.js';
import { L,T,autoOrder,upgrades,price,dist,meatLeft } from '../src/config.js';
import { allowed } from '../src/navigation.js';
import { slot,packPoint } from '../src/items.js';
import { inStrike } from '../src/combat.js';

const make = () => createGame({flow:false});
function balance(g) {
  const h=g.hero;
  assert.ok(dist(h.p,L.hearth)>=T.hearthClearance,'角色进入炉座');
  const inStock=Object.values(g.stock).reduce((a,b)=>a+b,0);
  const inFlight=g.flights.filter(v=>v.kind!=='cash' && !v.lost).length;
  const loot=g.battles.reduce((sum,b)=>sum+b.loot.length,0);
  assert.equal(g.yielded,g.sold+inStock+h.raw+h.cooked+inFlight+loot+g.meatLost,'猎物、掉落、库存和已售份数不一致');
  for(const [i,b] of g.battles.entries()){
    assert.equal(g.hp[i]===0,b.deadAt!==null);
    if(!g.hp[i])assert.ok(!b.action && g.enemy!==i && g.danger?.i!==i,'死亡后仍有攻击');
  }
  assert.equal(g.sold,g.served*T.order+g.order);
  assert.equal(g.income,g.served*T.revenue+Math.floor(g.order*T.revenue/T.order/T.bill)*T.bill);
  assert.equal(g.income,g.spent+(h.cash.n+h.cash.pending)*T.bill);
  assert.equal(g.spent,Object.keys(g.unlocked).reduce((total,k)=>total+price(k),0)+
    Object.values(g.paid).reduce((a,b)=>a+b,0));
  for(const k of ['raw','cooked'])assert.ok(h[k]>=0 && h[k]+g.incoming[k]<=T.capacity);
  for(const [id,limit] of Object.entries({store:120,west:60,grill:80,counter:64}))
    assert.ok(g.stock[id]>=0 && g.stock[id]+g.incoming[id]<=limit);
  for(const v of g.flights){
    assert.ok(v.p.every(Number.isFinite));
    if(v.dest==='grill'){
      const r=dist([v.p[0],v.p[2]],L.hearth);
      if(v.kind==='cooked')assert.ok(r>115,'出餐穿过炉壁');
      else if(v.p[1]<257)assert.ok(r<=9 || r>=87,'生肉没有越过炉口外沿 '+[r,v.p[1]]);
    }
    const age=g.time-v.t;
    if(!v.via || age<.26 || age>.26+v.via.duration)continue;
    assert.equal(v.p[1],23);
    const d=Math.hypot(v.p[0]-v.via.a[0],v.p[2]-v.via.a[2]);
    assert.ok(Math.abs(d-(age-.26)*T.beltSpeed)<.001);
  }
}
function autoRun(fps,takeover=-1) {
  const m=make(),g=m.G,h=g.hero,dt=1/fps;
  const pace=checkPace(m);
  let deposit=false,swept=0,reversed=0,returning=false;
  const observed=new WeakMap(),cancelled=new Set();
  let westSupplied=false,dispatched=false;
  const when=(takeover*17)%54+.33,angle=takeover*2.399963;
  for(let n=1;n<fps*T.cap && n/fps<g.endAt;n++){
    const t=n/fps;
    const moving=takeover>=0 && t>=when && t<when+1.6;
    m.input.vx=moving?Math.cos(angle):0;
    m.input.vz=moving?Math.sin(angle):0;
    const bear=g.battles[0],yaw=bear.yaw;
    const danger=g.danger;
    m.update(t,dt,t>=T.start && (takeover<0 || t<when || t>when+1.6+T.idle));
    if(takeover<0)pace(dt);
    if(t<T.start && takeover<0)assert.deepEqual(h.p,L.spawn);
    if(takeover<0) {
      if(g.stock.west+g.incoming.west>0)westSupplied=true;
      if(g.dispatch && g.flights.some(f=>f.via && f.dest==='counter'))dispatched=true;
      if(danger && !danger.resolved && g.battles[danger.i].deadAt===t)cancelled.add(danger.i);
      assert.ok(!('reach' in h),'主角放货又伸手了');
      // 第一次帮手闪避后依次转向主角、帮手。累计反向转角，捕捉先追空再折返。
      if(bear.helperDodges===1 && bear.deadAt===null){
        if(bear.action?.target==='hero' && bear.action.resolved)returning=true;
        const delta=(bear.yaw-yaw)*(returning?-1:1);
        swept+=Math.abs(delta);
        reversed+=Math.max(0,-delta);
        assert.ok(Math.abs(delta)<=L.zones[0].turnRate*dt+1e-6,'换目标瞬转');
      }
      for(const [i,b] of g.battles.entries())if(b.deadAt===t){
        assert.equal(b.loot.length,L.zones[i].loot);
        assert.ok(b.loot.every(({p:[x,,z]})=>allowed(x,z,g)),'掉落位置不可达');
      }
      for(const q of g.helpers){
        const b=g.battles[q.i],a=b.action;
        assert.ok(allowed(...q.p,g));
        if(!a || a.target!=='helper')continue;
        if(!observed.has(a)){
          assert.ok(inStrike(a,q.p));
          observed.set(a,{origin:[...q.p],aim:[...a.aim]});
        }
        const {aim,origin}=observed.get(a);
        assert.deepEqual(a.aim,aim);
        assert.ok(dist(q.p,origin)<=(t-a.start)*T.sidestepSpeed+.001,'帮手瞬移');
        if(a.resolved){
          assert.ok(a.flank && !inStrike(a,q.p) && !a.helperHit,'帮手没有闪出红圈');
        }
      }
    }
    if(g.paid.north===100 && !g.north)deposit=true;
    if(takeover<0 || n%6===0)balance(g);
  }
  const tag='fps='+fps+' takeover='+takeover+' '+g.target?.id+' '+h.p;
  assert.ok(g.endAt<T.cap,tag);
  assert.equal(g.step,9,tag);
  assert.equal(g.spent,1800,tag);
  assert.ok(g.log.length<80,tag);
  if(takeover===-1) {
    assert.ok(deposit);
    assert.ok(swept>2.8 && reversed<.02,'夹击换目标时回摆 '+[fps,swept,reversed]);
    assert.ok(g.hp.every(n=>n===0));
    const expected=L.zones.reduce((sum,z,i)=>{
      const helper=g.battles[i].assisted;
      return sum+(i>=2?24:z.life-helper+Math.ceil(helper/T.helperDamage))+z.loot;
    },0);
    assert.equal(g.yielded,expected);
    assert.ok(g.battles.every(b=>g.endAt-b.deadAt>=b.lootDelay),'掉落尚未落地就结束');
    assert.ok(g.battles[0].deadAt-g.unlocked.hunter>=3,'白熊没有留够合击时间');
    for(const [i,b] of g.battles.slice(0,2).entries()){
      assert.ok(b.assisted>=L.zones[i].life*.45,'帮手没有有效参加狩猎');
      assert.ok(b.helperSwings>=2 && !b.helperHits);
      assert.equal(b.helperDodges,b.helperSwings);
    }
    assert.deepEqual(Object.keys(g.unlocked),autoOrder);
    assert.deepEqual(new Set(autoOrder),new Set(upgrades));
    assert.ok(g.strikes.every(v=>v>=2));
    assert.deepEqual(g.strikes.slice(2),[16,20]);
    assert.ok(g.battles[2].dodges>=3 && g.battles[3].dodges>=4);
    assert.ok(g.battles[2].deadAt<g.unlocked.glacier && g.battles[3].deadAt<g.unlocked.dispatch);
    assert.ok(g.unlocked.dispatch>=T.mid && g.endAt<T.cap);
    assert.equal(g.endAt,g.unlocked.dispatch+T.endAfter);
    assert.ok(g.battles.every((b,i)=>b.dodges>=1 && !b.hits && b.dodges+Number(cancelled.has(i))===b.swings));
    assert.equal(g.meatLost,0);
    assert.ok(g.helpers.length===2 && westSupplied && dispatched);
    console.log(fps+' fps',Object.values(g.unlocked).map(v=>v.toFixed(2)).join(' / '),g.served+' 单');
  }
  return g.endAt;
}

// 在白熊身边绕一整圈，连续穿过 ±π，观察追视、转体、交替落脚及减速。
function circleCheck(rate){
  const m=make(),g=m.G,b=g.battles[0],z=L.zones[0],start=b.yaw;
  b.ready=Infinity;
  let lead=0,bank=0;
  for(let n=1;n<=rate*5;n++){
    const t=n/rate,angle=start+Math.min(4,t)*Math.PI/2;
    g.hero.p=[z.at[0]+Math.sin(angle)*180,z.at[1]+Math.cos(angle)*180];
    const prev=b.yaw,speed=b.velocity;
    m.update(t,1/rate,false);
    assert.ok(Math.abs(b.yaw-prev)<=z.turnRate/rate+1e-7);
    assert.ok(Math.abs(b.velocity-speed)<=z.turnRate*5/rate+1e-7);
    assert.ok(Math.abs(angle-b.yaw)<.38,'转身偏离目标');
    lead=Math.max(lead,b.lead);bank=Math.max(bank,b.bank);
  }
  assert.ok(lead>.09 && bank>.2 && b.phase>30);
  assert.ok(Math.abs(b.yaw-start-2*Math.PI)<.004 && Math.abs(b.velocity)<.01);
}

// 正常招募后主角回到猎场，故意在原地等。两人轮换成为目标，同在红圈时分别判定。
function duoCheck(i) {
  const m=make(),g=m.G,h=g.hero,b=g.battles[i],zone=L.zones[i],targets=[];
  // 满背和满货垫仍应合击。此处单独加长战斗，观察四次完整的换目标。
  g.hp[i]=200;
  const q=i?L.sites.mammothHunter:L.sites.hunter;
  if(i)g.north=true;
  h.p=[q.x,q.z];h.raw=T.capacity;
  g.stock[i?'west':'store']=i?60:120;
  h.cash.receive(L.cash,30);
  let prev=null,nearby=false;
  for(let n=1;n<30*15 && targets.length<4;n++){
    const t=n/30, join=b.helper && t-b.helper.start>=1.45;
    if(join)h.p=[...zone.p];
    const loss=g.meatLost;
    m.update(t,1/30,false);
    const a=b.action;
    if(!b.helper || !a || a===prev || !a.resolved)continue;
    const yaw=Math.atan2(a.dir[0],a.dir[1])-b.yaw;
    assert.ok(Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw)))<.04);
    assert.equal(a.hit,a.target==='hero');
    if(a.target==='helper')assert.equal(g.meatLost,loss);
    if(a.hit && a.flank)nearby=true;
    assert.ok(!a.helperHit);
    prev=a;targets.push(a.target);
  }
  assert.deepEqual(targets,['helper','hero','helper','hero']);
  assert.ok(b.assisted>0 && g.strikes[i]>0 && b.loot.length>0);
  assert.equal(g.stock[i?'west':'store'],i?60:120);
  assert.ok(nearby);
}

// 临时封住帮手周围的空地，确认没有瞬移或免伤，受击只暂停自己的采集。
function cornerCheck() {
  const m=make(),g=m.G,b=g.battles[0],blocked=g.blocked;
  let loss,steps=0;
  for(let n=1;n<30*23;n++){
    const t=n/30;
    if(b.action?.target==='helper' && loss===undefined){
      const p=b.helper.p;
      g.blocked=(x,z)=>blocked(x,z)||dist([x,z],p)<225;
      loss=g.meatLost;
    }
    m.update(t,1/30,t>=T.start);
    if(!b.helperHits)continue;
    g.blocked=blocked;
    assert.equal(b.helperHits,1);
    assert.equal(b.hits,0);
    assert.equal(g.meatLost,loss);
    if(b.helper.jolt>0)steps++;
    if(t-b.helper.hurtAt<.31)assert.ok(b.helper.attack<=b.helper.hurtAt+T.harvestGap);
    if(steps && b.helper.attack>b.helper.hurtAt+T.harvestGap)return;
  }
  assert.fail('帮手受击后没有恢复狩猎');
}
// 同时攻击两处猎场，主角与帮手在同一帧都可以砍到只剩一滴血的白熊。
function simultaneousCheck(){
  const m=make(),g=m.G,h=g.hero;
  const east=g.battles[0],north=g.battles[1];
  g.north=true;
  h.cash.receive(L.cash,60);
  h.raw=T.capacity;
  for(let n=1;n<=300;n++){
    const q=g.hunter?L.sites.mammothHunter:L.sites.hunter;
    h.p=[q.x,q.z];
    m.update(n/30,1/30,false);
    if(!east.action || !north.action)continue;
    const before=g.yielded,active=north.action;
    g.hp[0]=1;
    h.p=L.zones[0].p;h.raw=0;
    east.helper.attack=0;
    m.update((n+1)/30,1/30,false);
    assert.equal(g.hp[0],0);
    assert.equal(east.action,null);
    assert.equal(north.action,active);
    assert.equal(east.loot.length,L.zones[0].loot);
    assert.equal(g.yielded,before+1+east.loot.length);
    return;
  }
  assert.fail('跨猎场攻击互相打断');
}

// 站定击杀，满背离开、卸货、返回，检查清场、补捡与总产量。重新开一局才恢复生命。
function defeatCheck(i) {
  const m=make(),g=m.G,h=g.hero,z=L.zones[i],b=g.battles[i];
  if(z.gate)g[z.gate]=true;
  let n=0;
  function tick(p){
    h.p=[...p];
    m.update(++n/30,1/30,false);
    balance(g);
  }
  while(g.hp[i] && n<30*65)tick(z.p);
  assert.equal(g.hp[i],0);
  const at=b.deadAt,hit=g.hit[i],last=g.strikes[i],swings=b.swings;
  const total=z.loot+(i>=2?24:z.life);
  assert.equal(b.loot.length,total-h.raw-g.incoming.raw-g.meatLost);
  assert.equal(g.yielded,total);
  for(let k=0;k<150;k++)tick(z.p);
  // 单斧长时间站在原地会多挨几次攻击，实际剩余战利品可能不足一背包。
  const remaining=total-g.meatLost;
  assert.equal(h.raw,Math.min(T.capacity,remaining));
  assert.equal(b.loot.length,Math.max(0,remaining-T.capacity));
  const left=b.loot.length;
  for(let k=0;k<210;k++)tick(L.heat);
  assert.equal(h.raw,0);
  assert.equal(b.loot.length,left);
  for(let k=0;k<300;k++)tick(z.p);
  assert.equal(h.raw,Math.min(T.capacity,left));
  assert.equal(b.loot.length,Math.max(0,left-T.capacity));
  assert.deepEqual([g.hp[i],b.deadAt,g.hit[i],g.strikes[i],b.swings,g.yielded],
    [0,at,hit,last,swings,total]);
  assert.equal(make().G.hp[i],z.life);
}
// 初始斧头 24 下满背，此后不卸货也能接着砍。
{
  const m=make(),g=m.G,h=g.hero;
  g.battles[0].ready=Infinity;
  h.p=L.zones[0].p.slice();
  for(let n=1;n<=288;n++)m.update(n/30,1/30,false);
  assert.equal(h.raw,T.capacity);
  assert.equal(g.hp[0],72);
  assert.equal(g.strikes[0],24);
  for(let n=289;n<=360;n++)m.update(n/30,1/30,false);
  assert.equal(g.hp[0],60);
  assert.equal(g.strikes[0],30);
  assert.equal(h.raw,T.capacity);
  assert.equal(g.battles[0].loot.length,12);
  balance(g);
}
for(let i=0;i<4;i++)defeatCheck(i);
// 仅剩一格与完全满背。逐次比较每把斧头的伤害、收货和地上余量，含零产肉命中。
for(const [i,z] of L.zones.entries())for(const axe of [1,2,3])for(const room of [0,1]){
  const m=make(),g=m.G,h=g.hero,b=g.battles[i];
  if(z.gate)g[z.gate]=true;
  g.axe=axe;h.raw=g.yielded=T.capacity-room;
  b.ready=Infinity;h.p=[...z.p];
  let last=0,n=0;
  while(g.hp[i] && n<60*28){
    const hp=g.hp[i],cut=h.cut;
    m.update(++n/60,1/60,false);
    if(hp===g.hp[i]){assert.equal(h.cut,cut);continue;}
    assert.ok(!last || g.time-last>=T.attackGap-1e-8);
    last=g.time;
    assert.equal(h.cut.t,last);
    assert.equal(h.cut.kill,!g.hp[i]);
    assert.equal(hp-g.hp[i],Math.min(T.attacks[axe],hp));
    const produced=meatLeft(i,z.life)-meatLeft(i,g.hp[i]);
    assert.equal(h.raw+g.incoming.raw,T.capacity);
    assert.equal(b.loot.length,produced-room+(g.hp[i]?0:z.loot));
    if(g.hp[i])assert.ok(b.loot.every(({p:[x,,z]})=>allowed(x,z,g)));
    balance(g);
  }
  assert.equal(g.strikes[i],Math.ceil(z.life/T.attacks[axe]));
  assert.equal(g.hp[i],0);
  const amount=b.loot.length;
  for(let k=0;k<90;k++)m.update(++n/60,1/60,false);
  assert.equal(b.loot.length,amount);
  assert.equal(h.raw,T.capacity);
  assert.equal(g.incoming.raw,0);
  assert.equal(m.items().reduce((sum,item)=>sum+item.count,0),amount+T.capacity);
  balance(g);
}
console.log('四个猎场、三档武器、满背和只剩一格共 24 组全伤害击杀与落货通过');
// 六斧只剩一格时，第一份在途，另外五份留在猎场。退到射程外卸货，再回来只收地上的肉。
{
  const m=make(),g=m.G,h=g.hero,b=g.battles[0];
  g.axe=3;h.raw=g.yielded=T.capacity-1;
  b.ready=Infinity;h.p=[...L.zones[0].p];
  m.update(1/30,1/30,false);
  assert.deepEqual([h.raw,g.incoming.raw,b.loot.length,g.hp[0]],[47,1,5,114]);
  h.p=[...L.heat];
  for(let n=2;n<=140;n++){
    m.update(n/30,1/30,false);
    balance(g);
  }
  assert.deepEqual([h.raw,g.stock.grill,b.loot.length],[0,48,5]);
  h.p=[L.zones[0].at[0]-325,L.zones[0].at[1]];
  for(let n=141;n<=180;n++){
    m.update(n/30,1/30,false);
    balance(g);
  }
  assert.deepEqual([h.raw,g.incoming.raw,b.loot.length,g.hp[0]],[5,0,0,114]);
}
// 西区升级斧头、背包只剩一格、换区回来时，打掉的血量与肉的零头都要保留。
for(const i of [2,3]){
  const m=make(),g=m.G,h=g.hero,z=L.zones[i];
  g[z.gate]=true;
  g.battles[i].ready=Infinity;
  h.p=[...z.p];
  h.raw=g.yielded=T.capacity-1;
  let frame=0;
  function tick(count){
    for(let k=0;k<count;k++){
      m.update(++frame/30,1/30,false);
      balance(g);
    }
  }
  tick(30);
  assert.equal(h.raw,T.capacity);
  assert.equal(g.hp[i],z.life-6);
  assert.equal(g.battles[i].loot.length,1);
  h.p=[...L.heat];tick(150);
  assert.equal(h.raw,0);
  h.p=[...z.p];g.axe=2;tick(30);
  g.axe=3;tick(210);
  assert.equal(g.hp[i],0);
  assert.equal(g.yielded,T.capacity-1+24+z.loot);
}
simultaneousCheck();
console.log('四区一次击败、满背保留、返回补捡、同帧补刀及跨区独立攻击通过');
cornerCheck();
for(const i of [0,1])duoCheck(i);
console.log('两处招募、同场轮换锁定、独立命中通过');

// 在射程内外各站一次，等敌人转完身再核对预警与命中。跳过树线、水面等不可站立的位置。
function rangeCheck(i,deg,offset) {
  const m=make(),g=m.G,z=L.zones[i],b=g.battles[i],a=deg*Math.PI/180;
  if(z.gate)g[z.gate]=true;
  const p=z.at.map((x,j)=>x+(z.radius+offset)*(j?Math.cos(a):Math.sin(a)));
  if(!allowed(...p,g))return false;
  g.hero.p=p;
  const tag=[z.id,deg,z.radius+offset].join(' ');
  for(let n=1;n<=75 && !b.hits;n++)m.update(n/30,1/30,false);
  assert.equal(g.strikes[i]>0,offset<0,tag);
  assert.equal(b.swings,+(offset<0),tag);
  assert.equal(b.hits,b.swings,tag);
  if(b.hits){
    assert.ok(inStrike(b.action,p),tag);
    assert.ok(g.hero.hurtAt>=b.action.start+z.wind,tag);
  }
  return true;
}
assert.ok(rangeCheck(0,-58,-6),'白熊左下方 294 单位');
for(const [i,z] of L.zones.entries()){
  let inside=0,outside=0;
  for(let deg=-180;deg<180;deg+=5){
    if(rangeCheck(i,deg,-.1))inside++;
    if(rangeCheck(i,deg,.1))outside++;
  }
  assert.ok(inside && outside,z.id);
  console.log(z.id,'射程内反击',inside,'射程外无攻击',outside);
}
// 两名猎手的出手距离相同，分别停在临界点两侧，验证反击也在同一帧开始。
for(const i of [0,1]){
  const m=make(),g=m.G,z=L.zones[i],b=g.battles[i];
  const q=i?L.sites.mammothHunter:L.sites.hunter;
  if(i)g.north=true;
  g.hero.p=[q.x,q.z];
  g.hero.cash.receive(L.cash,30);
  let n=0;
  while(!b.helper && n<90)m.update(++n/30,1/30,false);
  assert.ok(b.helper);
  g.hero.p=[...L.spawn];
  const a=z.yaw*Math.PI/180;
  for(const offset of [.1,-.1]){
    const p=z.at.map((x,j)=>x+(T.helperRange+offset)*(j?Math.cos(a):Math.sin(a)));
    assert.ok(allowed(...p,g));
    b.helper.p=b.helper.stance=p;
    m.update(++n/30,1/30,false);
    assert.equal(b.assisted>0,offset<0);
    assert.equal(b.action?.target==='helper',offset<0);
  }
}

// 关门不可穿越、开门可达，不能隔墙狩猎。空格可走，落货才阻挡。
for(const zone of L.zones.slice(1)) {
  const g=make().G;
  assert.ok(!allowed(...zone.p,g));
  g[zone.gate]=true;
  assert.ok(allowed(...zone.p,g));
}
for(const id of ['store','west','grill']) {
  // 烤盘内排已在炉座的手臂净距内，选可站立的外排检验落货占位。
  const k=id==='grill'?2:0;
  const m=make(),g=m.G,[x,,z]=slot(id,k);
  assert.ok(allowed(x,z,g));
  g.hero.p=[x,z];g.stock[id]=k+1;
  assert.ok(!allowed(x,z,g));
  m.update(.03,.03,false);
  assert.ok(allowed(...g.hero.p,g));
}
// 未经烤制的原料不能在柜台售卖。满背生肉、烤盘满仓时仍能腾出周转空间。
{
  const m=make(),g=m.G,h=g.hero;
  h.raw=T.capacity;h.p=L.sell;
  for(let n=1;n<=30;n++)m.update(n/30,1/30,false);
  assert.equal(g.sold,0);
  assert.equal(h.raw,T.capacity);
  g.stock.grill=80;g.yielded=80+h.raw;
  for(let n=31;n<=T.cap*30 && n/30<g.endAt;n++){
    m.update(n/30,1/30,true);balance(g);
  }
  assert.ok(g.endAt<T.cap);
}
// 手动交半款、走开、回到地砖继续支付。不得提早扣第二次升级的费用。
{
  const m=make(),g=m.G,h=g.hero,q=L.sites.axe;
  h.p=[q.x,q.z];h.cash.receive(L.cash,10);
  for(let n=1;n<=45;n++)m.update(n/30,1/30,false);
  assert.equal(g.paid.axe,50);assert.equal(g.axe,1);
  h.p=L.spawn;h.cash.receive(L.cash,10);
  for(let n=46;n<=90;n++)m.update(n/30,1/30,false);
  assert.equal(g.paid.axe,50);
  h.p=[q.x,q.z];
  for(let n=91;n<=120;n++)m.update(n/30,1/30,false);
  assert.equal(g.axe,2);assert.equal(g.spent,100);assert.equal(g.paid.axe,0);
}
// 站在原位挨打和用真实输入撤离。四个敌人、空钱包、在途收入和显示上限外余额都要测。
function combatCheck(rate,i,count,raw,cooked,escape=false) {
  const sounds=[];
  let vibrations=0;
  const m=createGame({flow:false,play:name=>sounds.push(name),vibrate:()=>vibrations++});
  const g=m.G,h=g.hero,zone=L.zones[i];
  if(zone.gate)g[zone.gate]=true;
  h.p=[...zone.p];
  g.attack=Infinity;
  h.raw=raw;h.cooked=cooked;
  const expected=escape?0:Math.min(8,Math.ceil((raw+cooked)*.2));
  const rawLoss=Math.min(expected,raw),cookedLoss=expected-rawLoss;
  for(let n=0;n<count;n++)h.cash.receive(L.cash,1);
  const dt=1/rate;
  m.update(dt,dt,false);
  const a=g.danger, aim=[...a.aim],impact=a.impact;
  assert.equal(a.i,i);
  assert.ok(inStrike(a,h.p));
  assert.ok(!inStrike(a,[a.aim[0]+a.radius+.01,a.aim[1]]));
  let pending=0,sawJump=false;
  for(let n=2;n/rate<impact+.7;n++){
    const t=n/rate;
    if(!pending && t>=impact-.09){
      h.cash.receive(L.cash,3);pending=3;
    }
    if(escape && t>.18 && t<impact){
      [m.input.vx,m.input.vz]=[[-1,0],[0,1],[-.342,.93969],[0,1]][i];
    }else m.input.vx=m.input.vz=0;
    m.update(t,dt,false);
    assert.ok(allowed(...h.p,g));
    assert.deepEqual(a.aim,aim);
    if(t<impact)assert.ok(!a.resolved && !g.meatLost);
    if(a.hit && h.hurtAt===t){
      const lost=g.flights.filter(f=>f.lost);
      assert.equal(lost.length,expected);
      assert.equal(lost.filter(f=>f.kind==='raw').length,rawLoss);
      assert.equal(lost.filter(f=>f.kind==='cooked').length,cookedLoss);
    }
    if(h.jolt>15)sawJump=true;
    assert.equal((h.cash.n+h.cash.pending)*T.bill,(count+pending)*T.bill);
  }
  assert.equal(h.raw,raw-rawLoss);
  assert.equal(h.cooked,cooked-cookedLoss);
  assert.equal(h.dropped,expected);
  assert.equal(a.hit,!escape);
  assert.equal(g.battles[i].hits,+!escape);
  assert.equal(g.meatLost,expected);
  assert.equal(vibrations,+!escape);
  assert.equal(sounds.filter(s=>s==='hurt').length,+!escape);
  assert.equal(sawJump,!escape);
  assert.ok(!g.flights.some(f=>f.lost));
  if(!escape)assert.ok(dist(h.p,zone.p)>28,'受击未推开');
}
// 命中时背上有 5 份、另有 2 份在途。只扣 1 份，不扣飞来的肉或仓库里的肉。
{
  const m=make(),g=m.G,h=g.hero;
  h.p=[...L.zones[0].p];h.raw=3;g.stock.store=20;
  h.cash.receive(L.cash,20);
  for(let n=1;n<=18;n++)m.update(n/30,1/30,false);
  assert.equal(h.dropped,1);
  assert.deepEqual([h.raw,g.incoming.raw,g.stock.store,(h.cash.n+h.cash.pending)*T.bill],[4,2,20,100]);
}
// 手动顶住炉子、绕到取餐侧，核对货物与钞票到炉壁的净距。
for(let k=0;k<16;k++){
  const m=make(),h=m.G.hero,angle=Math.PI*k/8;
  const x=Math.cos(angle),z=Math.sin(angle);
  h.p=[L.hearth[0]+x*225,L.hearth[1]+z*225];
  m.input.vx=-x;m.input.vz=-z;
  for(let n=1;n<=18;n++){
    m.update(n/30,1/30,false);
    assert.ok(dist(h.p,L.hearth)>=T.hearthClearance);
  }
  h.raw=h.cooked=1;
  h.heading=Math.atan2(x,z);
  for(const kind of ['raw','cooked','cash']){
    const [px,,pz]=packPoint(h,kind,0);
    assert.ok(dist([px,pz],L.hearth)>121);
  }
}
for(const rate of [24,25,30,40,60]){
  for(let i=0;i<4;i++){
    for(const [count,raw,cooked] of [[20,0,0],[0,1,0],[20,20,0],[1,0,17],[34,1,19],[80,48,48]])
      combatCheck(rate,i,count,raw,cooked);
    combatCheck(rate,i,20,20,0,true);
  }
  circleCheck(rate);
  autoRun(rate);
}
console.log('炉边 16 个方向、四猎场 140 组受击掉肉、余额不变及规避通过');
// 高帧率走小步时，营地边界和树线之间不能留下断口，沿门口上半部双向通过。
for(const rate of [90,120,144,240]){
  for(const dir of [-1,1]){
    const m=make(),h=m.G.hero;
    h.p=[495-52*dir,-231];
    m.input.vx=dir;
    for(let n=1;n<=Math.ceil(rate*104/T.speed);n++)m.update(n/rate,1/rate,false);
    assert.ok((h.p[0]-495)*dir>=51.99,'过东门时被树线卡住');
  }
  autoRun(rate);
}
console.log('高帧率手动往返东门与自动夹击回营通过');
const results=Array.from({length:90},(_,i)=>autoRun(30,i));
console.log('90 次中途接管通过，最晚结束',Math.max(...results).toFixed(2));
