// node games/desert-well-25/tools/check.mjs
import assert from 'node:assert/strict';
import { checkPace } from '../../snow-camp/tools/pace.mjs';
import { createGame } from '../../snow-camp/src/game.js';
import { L,T,autoOrder,dist } from '../../snow-camp/src/config.js';
import { caravan,toss } from '../src/rules.js';
import { workshop } from '../../snow-camp/src/items.js';
import { blade,bottle } from './kits.mjs';

const make=()=>createGame({rules:caravan,flow:false});
const sum=a=>a.reduce((s,n)=>s+n,0);

function account(g){
  const h=g.hero;
  const transit=g.flights.filter(v=>v.kind!=='cash'&&!v.lost);
  const piles=sum(g.battles.map(b=>b.loot.length));
  assert.equal(g.yielded,g.meatLost+g.fuel+g.sold+h.raw+h.cooked+sum(Object.values(g.stock))+transit.length+piles);
  assert.equal(g.incoming.grill,g.fuel+transit.filter(q=>q.dest==='grill').length);
  assert.ok(g.station.level>=0&&g.station.level<=1);
  if(!g.fuel)assert.ok(!g.station.bottling&&!g.station.level);
  const full=g.sold+h.cooked+g.stock.counter+g.stock.grill+transit.filter(q=>q.kind==='cooked').length;
  assert.ok(full<=g.filled&&full+g.meatLost>=g.filled);
  assert.equal(g.income,g.spent+(h.cash.n+h.cash.pending)*T.bill);
  assert.equal(g.income,Math.floor(g.sold*g.revenue/T.order/T.bill)*T.bill);
  assert.ok(h.raw+g.incoming.raw<=48&&h.cooked+g.incoming.cooked<=48);
  assert.ok(g.stock.grill+g.incoming.grill<=80&&g.stock.counter+g.incoming.counter<=64);
  assert.ok(dist(h.p,L.hearth)>=T.hearthClearance);
  if(g.sold===0)assert.equal(g.sprout,0);
  assert.ok(g.sprout>=0&&g.sprout<=1);
  for(const [i,b] of g.battles.entries())if(!g.hp[i]){
    assert.notEqual(b.deadAt,null);
    assert.equal(b.action,null);
  }
}

// 商队不收肉。投料时预占成品位，点火后逐瓶灌装。中途远离也会把这一炉做完。
{
  const m=make(),g=m.G,h=g.hero;
  h.raw=g.yielded=4;
  let frame=0;
  const done=[];
  function wait(p,n){
    h.p=p.slice();
    for(let k=0;k<n;k++){
      const last=g.filled;
      m.update(++frame/60,1/60,false);
      account(g);
      if(g.filled!==last){
        assert.equal(g.filled,last+1);
        assert.equal(g.fuel,4-g.filled);
        const bottle=g.flights.find(v=>v.kind==='cooked'&&v.dest==='grill'&&v.t===g.time);
        assert.equal(bottle.roll,Math.PI/2);
        const [x,y,z]=g.station.outlet;
        assert.ok(Math.abs(bottle.p[0]-6.5*Math.cos(bottle.ry)-x)<1e-4);
        assert.ok(Math.abs(bottle.p[2]+6.5*Math.sin(bottle.ry)-z)<1e-4&&bottle.p[1]===y);
        done.push(g.time);
      }
    }
  }
  wait(L.sell,120);
  assert.deepEqual([h.raw,g.filled,g.sold,g.income],[4,0,0,0]);
  wait(L.heat,18);
  assert.deepEqual([h.raw,g.incoming.grill,g.fuel,g.filled],[0,4,0,0]);
  wait(L.sell,14);
  assert.deepEqual([g.fuel,g.filled,g.stock.grill],[4,0,0]);
  wait(L.sell,5);
  assert.ok(g.station.bottling&&g.station.level>0&&g.station.level<1);
  wait(L.sell,130);
  assert.deepEqual([g.fuel,g.filled,g.stock.grill,g.sold],[0,4,4,0]);
  assert.ok(done.slice(1).every((v,i)=>v-done[i]>.22&&v-done[i]<.27));
  wait(L.grill,72);
  assert.equal(h.cooked,4);
  wait(L.sell,120);
  assert.deepEqual([g.filled,g.sold,g.served,g.income,h.cash.n],[4,4,1,80,16]);
  assert.ok(g.sprout>.2);
  console.log('肉不能直接卖，离开后 4 块肉驱动水泵依次灌满 4 瓶，1 单得 80，燃料耗尽后停泵');
}
// 让帮手的肉独立走完来料带、炉膛、灌装位、供水带、柜台和收款。
{
  const m=make(),g=m.G;
  g.supply=g.dispatch=true;
  g.unlocked.supply=g.unlocked.dispatch=0;
  g.yielded=g.stock.store=8;
  for(let f=1;f<=600;f++){
    m.update(f/60,1/60,false);
    account(g);
    if(f===60)assert.equal(g.filled,0);
  }
  assert.deepEqual([g.fuel,g.filled,g.sold,g.served,g.income],[0,8,8,2,160]);
  console.log('两条传送带自动补料、搬运，8 块肉生产 8 瓶，签收 2 单');
}

// 剩两个成品位时只收两块肉，补货期间也不能挤占正在灌装的瓶位。
{
  const m=make(),g=m.G,h=g.hero;
  g.stock.grill=g.filled=78;
  h.raw=8;
  g.yielded=86;
  let frame=0;
  function visit(p,n){
    h.p=p.slice();
    for(let j=0;j<n;j++){
      m.update(++frame/60,1/60,false);
      account(g);
    }
  }
  visit(L.heat,120);
  assert.deepEqual([h.raw,g.fuel,g.stock.grill,g.filled],[6,0,80,80]);
  visit(L.grill,168);
  assert.deepEqual([h.cooked,g.stock.grill],[48,32]);
  visit(L.heat,130);
  assert.deepEqual([h.raw,h.cooked,g.fuel,g.stock.grill,g.filled,g.sold],[0,48,0,38,86,0]);
  console.log('货垫满 80 瓶后保留剩余肉，腾出空间后重新点火、继续灌装');
}

// 按肉排外缘留量检查井架、遮阳篷、出水嘴和右侧炉口。
{
  const {station}=make().G,C=Math.cos(25*Math.PI/180),S=Math.sin(25*Math.PI/180);
  function path(a){
    const b=station.inlet;
    for(let j=0;j<=64;j++){
      const [x,y,z]=toss(a,b,j/64);
      const u=(x-L.hearth[0])*C-(z-L.hearth[1])*S;
      const v=(x-L.hearth[0])*S+(z-L.hearth[1])*C;
      assert.ok([x,y,z].every(Number.isFinite));
      const why=()=>JSON.stringify({a,j,u,v,y});
      if(Math.hypot(u+31,v+14)<114&&y<90)assert.fail('井台 '+why());
      if(Math.abs(Math.abs(u+31)-63)<34&&Math.abs(v+53)<34&&y<246)assert.fail('立柱 '+why());
      const roof=Math.hypot(Math.max(0,Math.abs(u+31)-81),Math.max(0,Math.abs(v+55)-31));
      if(roof<28&&y>154&&y<249)assert.fail('顶篷 '+why());
      if(Math.hypot(u+54,Math.max(0,v-104,9-v))<42&&y<190)assert.fail('水管 '+why());
      const d=Math.hypot(u-82,v-24);
      if(d>10&&d<80&&y<116)assert.fail('炉沿 '+why());
      if(j===64)assert.ok(d<.01&&Math.abs(117-y)<.01);
    }
  }
  for(let j=0;j<72;j++){
    const theta=j*Math.PI/36;
    for(const r of [173,180,250])for(const count of [1,5,12,17,23,37,48]){
      path(workshop(r*Math.cos(theta),r*Math.sin(theta),42+(count-1)*T.stepHeight.raw));
    }
  }
  path(station.beltEnd);
  path(workshop(0,-180,142));
  assert.ok(bottle().p.every(p=>p.y>=0&&p.y<=13.08));
  const edges=blade().p;
  for(const z of [67,-67])assert.ok(edges.some(p=>p.x===76&&p.z===z));
  console.log('井台 1512 组投放轨迹、带尾灌装、堆叠高度与月牙刃端点通过');
}
function run(fps,take=-1){
  const m=make(),g=m.G,dt=1/fps;
  const at=.4+(take*17)%54,a=take*2.399963;
  const pace=checkPace(m);
  for(let f=1;f/fps<Math.min(g.endAt,T.cap);f++){
    const t=f/fps,manual=take>=0&&t>=at&&t<at+1.6;
    m.input.vx=manual?Math.cos(a):0;
    m.input.vz=manual?Math.sin(a):0;
    const before=g.sprout;
    m.update(t,dt,t>=T.start&&(take<0||t<at||t>at+1.6+T.idle));
    if(take<0)pace(dt);
    assert.ok(g.sprout>=before);
    if(take<0||f%10===0)account(g);
  }
  assert.ok(g.endAt<T.cap&&g.step===9&&g.spent===1800,JSON.stringify({fps,take,p:g.hero.p,last:g.log.slice(-7)}));
  if(take<0){
    assert.deepEqual(Object.keys(g.unlocked),autoOrder);
    assert.deepEqual(g.hp,[0,0,0,0]);
    assert.equal(g.meatLost,0);
    assert.ok(g.unlocked.dispatch>=T.mid&&g.endAt<T.cap&&g.sprout>.99);
    assert.ok(g.battles.every(b=>b.dodges>0&&!b.hits&&!b.helperHits&&b.deadAt+T.lootDelay<g.endAt));
    assert.ok(g.helpers.length===2&&g.battles.slice(0,2).every(b=>b.assisted>0&&b.helperDodges>0));
    assert.ok(g.filled>g.sold&&g.sold>=90);
    console.log(fps,'fps',g.unlocked.dispatch.toFixed(2),'灌装',g.filled,'签收',g.sold,'完整订单',g.served);
  }
  return g.endAt;
}
for(const fps of [24,25,30,40,60,90,120,144,240])run(fps);
const ends=Array.from({length:36},(_,i)=>run(30,i));
console.log('36 次中途接管，最晚结束',Math.max(...ends).toFixed(2));
