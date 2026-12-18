// 无渲染模拟。使用实际的物品槽、抛物线回调和钱包，每次测试独立运行打包后的游戏。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';
import * as THREE from 'three';
import { L, T, ORDER } from '../src/config.js';

const mock = {
  name: 'mock-renderer',
  setup(b) {
    b.onResolve({filter:/\/(fx|audio|platform|world)\.js$/}, args=>({path:args.path,namespace:'sim'}));
    b.onLoad({filter:/.*/,namespace:'sim'},()=>({contents:`
      export const flash=()=>{},splash=()=>{},puff=()=>{},updateFx=()=>{},updatePath=()=>{},
        updateTarget=()=>{},report=()=>{},query={},play=()=>{},realLook=m=>m,scene={add(){}};
    `}));
    b.onLoad({filter:/items\.js$/},args=>{
      const src=fs.readFileSync(args.path,'utf8');
      assert.ok(src.includes('let pools = {};'),'请同步 05 的物品池初始化方式');
      return {contents:src.replace('let pools = {};',`
        let pools=Object.fromEntries(["fish","cash","pack","fadedPack","column","fadedColumn"].map(k=>
          [k,{push(){},flush(){},onSide:["fish","column","fadedColumn"].includes(k)}]));
      `)};
    });
  },
};
const { outputFiles }=await build({
  entryPoints:['games/fishing-orders/src/game.js'], plugins:[mock],
  format:'cjs',platform:'node',packages:'external',write:false,bundle:true,
});
const run=new Function('module','console','require',outputFiles[0].text);
const meta=JSON.parse(fs.readFileSync(new URL('../minigame/assets/env/meta.json',import.meta.url),'utf8'));

function simulate(fps,test) {
  const mod={};
  run(mod,{log(){}},id=>{assert.equal(id,'three');return THREE;});
  const { G,build,update,input,heroFocus }=mod.exports;
  build(meta);
  const h=G.hero, label=JSON.stringify({fps,test});
  function behind([x,,z]){
    const dx=x-h.p[0],dz=z-h.p[1],s=Math.sin(h.heading),c=Math.cos(h.heading);
    assert.ok(Math.abs(dx*c-dz*s)<1e-6,'背货偏离后背中线');
    return -dx*s-dz*c;
  }
  let takeover, foughtLoaded=false;
  for(let i=1;i<T.cap*fps;i++) {
    const t=i/fps;
    if(t>=G.endAt)break;
    if(test?.fight&&!takeover&&h.kind===test.fight&&h.bag.n>=15&&(h.kind==='pack'?!G.wave:G.unlocked.net2)){
      takeover=t;
      // 留下十盒去迎战，或带着第二批鱼直接迎战。
      [h.p[0],h.p[1]]=h.kind==='pack'?L.sale:L.raid;
    } else if(test?.at&&!takeover&&t>=(G.unlocked[test.at]||Infinity)+test.delay) {
      [h.p[0],h.p[1]]=test.put;
      takeover=t;
    }
    const auto=t>=T.start&&(!takeover||t>=takeover+test.hold);
    if(test?.fight==='pack'&&takeover&&!auto&&G.shipped>=5) [h.p[0],h.p[1]]=L.raid;
    input.active=!auto;
    update(t,1/fps,auto);
    if(G.raid?.some(r=>r.hp))assert.equal(heroFocus()[3],G.unlocked.fence?10.32:9.05,'战斗不改变取景宽度');
    for(const [i,it] of G.raw.items.entries()){
      assert.equal(it.scale,1,'原料鱼不应缩小');
      assert.ok(Math.abs(it.p[1]-(.25+(i%2)*.18+Math.floor(i/2)*G.raw.gap))<1e-6,'原料鱼堆高发生变化');
    }
    for(const job of G.jobs)if(job.item)assert.equal(job.item.type,'column','上案板时恢复不透明');
    for(const [i,it] of G.stock.items.entries()){
      assert.equal(it.scale,1,'地面餐盒不应缩小');
      if(it.fly)continue;
      const y=(G.unlocked.up300?.058:.053)+Math.floor(i/G.stock.cols.length)*G.stock.gap;
      assert.ok(Math.abs(it.p[1]-y)<1e-6,'地面餐盒应保持完整堆高');
    }
    if(h.kind==='pack')assert.ok(h.bag.items.every(it=>it.type==='pack'),'背上餐盒应恢复不透明');
    assert.ok(G.counter.items.every(it=>it.type==='pack'),'上货架后应恢复不透明');
    const cashDepth=behind(h.bank.topPos());
    assert.ok(cashDepth>.5,'钞票进入身体');
    if(h.bag.n){
      const cargoDepth=behind(h.bag.topPos()), half=h.kind==='fish'?.47:.365;
      assert.ok(cargoDepth>half+.35 && cashDepth-cargoDepth>half+.143,'背货和钞票重叠');
      assert.equal(h.bag.gap,h.kind==='fish'?.424:.21,'背货层距变化');
      assert.ok(h.bag.items.every(it=>it.scale===1),'背货缩小');
      if(test?.fight===h.kind&&G.attackAt>=takeover)foughtLoaded=true;
    }
    assert.equal(h.bank.gap,.087,'钞票层距变化');
    assert.ok(h.cash.n>=0&&h.cash.pending>=0,'余额或待收款为负');
    assert.equal(G.earned+100-G.spent,(h.cash.n+h.cash.pending)*T.billVal,'余额');
    assert.equal(G.generated,G.caught+G.stolen+G.pool+G.wet.length,'渔获');
    const boxed=4*G.processed+G.jobs[0].pieces+G.jobs[1].pieces;
    assert.equal(boxed,G.stock.n+G.stockFlying+G.shipped+(h.kind==='pack'?h.bag.n:0)+G.truckSent,'出餐');
    assert.equal(G.shipped,G.offers+G.trikePaid,'订单');
    assert.ok(G.stock.n+G.stockFlying<=T.outCap&&G.raw.n+G.rawFlying<=T.rawCap,'货物超出容量');
  }
  assert.deepEqual(Object.keys(G.unlocked),ORDER,label+' 升级顺序');
  assert.equal(G.spent,ORDER.reduce((n,key)=>n+L.pad[key].price,0),label+' 地块付款');
  assert.equal(G.won,2,label+' 两轮偷鱼');
  assert.equal(G.truckLoaded,T.truckCap,label+' 货车签收');
  assert.ok(G.endAt<T.cap,label+' 试玩超时');
  if(test?.fight)assert.ok(foughtLoaded,label+' 未带货迎战');
  if(test)assert.ok(takeover,label+' 接管未执行');
  else {
    assert.ok(G.unlocked.up300<T.mid,label+' 自动玩触发了中间页');
    const stages=ORDER.map(id=>id+'@'+G.unlocked[id].toFixed(1)).join(' ');
    console.log(fps+'Hz',stages,'end@'+G.endAt.toFixed(1),'truck='+G.truckLoaded);
  }
}
for(const fps of [24,25,30,40,60])simulate(fps);
let count=0;
for(const at of ORDER.slice(0,-1)){
  for(const put of [L.sale,L.pool,L.pickup,L.drop,L.raid,L.pad.belt2.p]){
    simulate(30,{at,put,delay:.1,hold:5});
    count++;
  }
}
console.log('完成 5 种帧率和 '+count+' 次中途接管验证');
for(const fight of ['pack','fish'])simulate(30,{fight,hold:5});
console.log('带餐盒和鱼迎战时尺寸与层距保持不变');
