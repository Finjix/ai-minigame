// node games/snow-camp/tools/variantcheck.mjs
import assert from 'node:assert/strict';
import { checkPace } from './pace.mjs';
import {createGame} from '../src/game.js';
import {L,T,autoOrder} from '../src/config.js';
import {allowed,walkRoute,clear} from '../src/navigation.js';
import {rescue,camps,iceHits,iceInterval} from '../../snow-camp-23/src/rules.js';

const make=rules=>createGame({rules,flow:false});
const sum=items=>items.reduce((s,n)=>s+n,0);
function balance(g){
  const h=g.hero;
  const moving=g.flights.filter(v=>v.kind!=='cash'&&!v.lost).length;
  const loot=sum(g.battles.map(b=>b.loot.length));
  assert.equal(g.yielded,g.meatLost+g.sold+h.raw+h.cooked+sum(Object.values(g.stock))+moving+loot);
  const base=Math.floor(g.sold*T.revenue/T.order/T.bill)*T.bill;
  assert.equal(g.income,base);
  assert.equal(g.income,g.spent+(h.cash.n+h.cash.pending)*T.bill);
  assert.ok(h.raw+g.incoming.raw<=T.capacity&&h.cooked+g.incoming.cooked<=T.capacity);
  assert.ok(g.stock.counter+g.incoming.counter<=64);
  for(const [i,b] of g.battles.entries())if(b.deadAt!=null){
    assert.equal(g.hp[i],0);
    assert.equal(b.action,null);
  }
}

// 从入口看，冰块必须位于首领后方。未开门时不可到达，开门后要能绕过去。
for(const [i,[goal,...cells]] of camps.entries()){
  const {G:g}=make(rescue),zone=L.zones[i],gate=L.gates[zone.gate||'east'];
  const [x,z]=zone.at;
  for(const [u,v] of cells)assert.ok((u-x)*(x-gate.x)+(v-z)*(z-gate.z)>0);
  if(zone.gate){
    assert.equal(allowed(...goal,g),false);
    g[zone.gate]=true;
  }
  const start=[gate.x,gate.z],path=walkRoute(...start,...goal,g);
  assert.ok(path.length>1);
  assert.deepEqual(path.at(-1),goal);
  let p=start;
  for(const q of path){assert.ok(clear(...p,...q,g));p=q;}
  for(const q of g.rescue.cells)if(q.i===i)q.life=0;
  for(const q of cells)assert.ok(allowed(...q,g),'落脚点 '+q);
}
console.log('四区人质位于首领后方，路径和获救落脚点通过');

// 手动选择救一人、同时救两人、绕过冰块。破冰中途离开后仍可继续。
for(const [p,expected] of [[[990,-855],1],[camps[0][0],2],[[798,-384],0]]){
  const m=make(rescue),g=m.G,h=g.hero,s=g.rescue;
  h.p=p;
  assert.equal(iceHits,4);
  const first=1,step=Math.ceil(60*iceInterval),last=first+(iceHits-1)*step;
  for(let i=first;i<=last;i++){
    m.update(i/60,1/60,false);
    balance(g);
    if(i<last)assert.equal(s.team.length,0);
    const hits=1+Math.floor((i-first)/step);
    for(const q of s.cells)assert.equal(q.life,iceHits-(q.id<expected?hits:0));
  }
  assert.equal(s.team.length,expected);
  assert.equal(s.cells.filter(q=>q.freed!=null).length,expected);
  if(expected){
    h.p=[...L.zones[0].p];
    for(let i=last+1;i<=last+64;i++){
      m.update(i/60,1/60,false);
      balance(g);
    }
    assert.ok(s.landed>0);
    assert.equal(s.landed,s.damage[0]);
  }
}
// 升级后的六斧也只能每次扣一点耐久。离开后不自动敲，也不回满。
{
  const m=make(rescue),g=m.G,h=g.hero,s=g.rescue;
  g.axe=3;
  h.p=[...camps[0][0]];
  for(let f=1;f<=140;f++){
    if(f===30)h.p=[...L.spawn];
    if(f===110)h.p=[...camps[0][0]];
    m.update(f/60,1/60,false);
    if(f===109)assert.deepEqual(s.cells.slice(0,2).map(q=>q.life),[2,2]);
    if(f===110)assert.equal(s.cells[0].life,1);
    if(f<134)assert.equal(s.team.length,0);
  }
  assert.equal(s.team.length,2);
}
console.log('23 四斧破冰、中断续敲、手动救一人、同时救两人、绕开冰封、锁门隔离和命中计伤通过');

// 主角站在冰柱旁，不靠近白熊。两名猎人各自索敌、投矛和连续追击。
{
  const m=make(rescue),g=m.G,s=g.rescue;
  g.hero.p=[...camps[0][0]];
  for(let f=1;f<=210;f++){
    m.update(f/60,1/60,false);
    assert.equal(g.enemy,-1);
    assert.equal(g.hero.cut,undefined);
    balance(g);
  }
  assert.equal(s.team.length,2);
  assert.equal(s.damage[0],4);
  assert.equal(g.hp[0],L.zones[0].life-4);
  assert.equal(g.strikes[0],0);
  assert.ok(s.team.every(r=>r.target===0));
  // 一名队员到北门内侧，关闭的门不能透射，另一名仍独立瞄准白熊。
  const [a,b]=s.team;
  a.p=[-44,-785];
  m.update(211/60,1/60,false);
  assert.equal(a.target,null);assert.equal(b.target,0);
  g.north=true;
  m.update(212/60,1/60,false);
  assert.equal(a.target,1);assert.equal(b.target,0);
}
console.log('独立索敌、主角未接战时连续投矛和锁门隔离通过');

function run(fps,take=-1){
  const m=make(rescue),g=m.G,dt=1/fps;
  const start=.35+(take*17)%54,dir=take*2.399963;
  const pace=checkPace(m);
  for(let f=1;f/fps<Math.min(g.endAt,T.cap);f++){
    const t=f/fps,manual=take>=0&&t>=start&&t<start+1.6;
    m.input.vx=manual?Math.cos(dir):0;m.input.vz=manual?Math.sin(dir):0;
    m.update(t,dt,t>=T.start&&(take<0||t<start||t>start+1.6+T.idle));
    if(take<0)pace(dt);
    for(const r of g.rescue.team){
      assert.ok(r.p.every(Number.isFinite));
      if(!g.blocked(...r.p))assert.ok(allowed(...r.p,g));
    }
    if(take<0||f%6===0)balance(g);
  }
  assert.ok(g.endAt<T.cap&&g.step===9&&g.spent===1800,
    JSON.stringify({fps,take,p:g.hero.p,last:g.log.slice(-8)}));
  if(take<0){
    assert.deepEqual(g.hp,[0,0,0,0]);assert.equal(g.meatLost,0);
    assert.deepEqual(Object.keys(g.unlocked),autoOrder);
    assert.ok(g.unlocked.dispatch>=T.mid&&g.endAt<T.cap);
    assert.ok(g.battles.every(b=>b.dodges>0&&!b.hits&&!b.helperHits&&b.deadAt+T.lootDelay<g.endAt));
    assert.ok(g.helpers.length===2&&g.battles.slice(0,2).every(b=>b.assisted>0&&b.helperDodges>0));
    assert.equal(g.rescue.team.length,8);
    for(const [i,battle] of g.battles.entries()){
      const pair=g.rescue.cells.filter(c=>c.i===i);
      assert.equal(pair[0].freed,pair[1].freed);
      assert.ok(pair[0].freed<battle.deadAt);
    }
    assert.ok(g.rescue.damage.every(n=>n>0));
    assert.equal(sum(g.rescue.damage),g.rescue.landed);
    console.log(rescue.name,fps,g.unlocked.dispatch.toFixed(2),g.served,g.rescue.damage,g.rescue.team.length);
  }
  return g.endAt;
}
for(const fps of [24,25,30,40,60,90,120,144,240])run(fps);
const ends=Array.from({length:36},(_,k)=>run(30,k));
console.log(rescue.name,'36 次接管，最晚结束',Math.max(...ends).toFixed(2));
