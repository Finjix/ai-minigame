import { L,T,autoOrder,price,tile,dist,meatLeft } from './config.js';

export const due = (g,id) => price(id)-(g.paid[tile(id).id]||0);
export function available(g,id) {
  if(g.unlocked[id]!=null)return false;
  if(id==='axe2')return g.axe===2;
  if(id==='mammothHunter'||id==='supply')return !!g.north;
  if(id==='dispatch')return !!g.supply;
  return true;
}
function goal(id) {
  const q=tile(id);
  if (q) return {id,kind:'tile',p:[q.x,q.z]};
  const zone=L.zones.find(z=>z.id===id);
  return {id,kind:zone?'hunt':id,p:zone?.p||L[id]};
}
export function choose(g,size) {
  const h=g.hero,raw=size('raw'), cooked=size('cooked');
  const revenue=g.revenue??T.revenue;
  const money=(h.cash.n+h.cash.pending)*T.bill;
  const next=autoOrder.find(id=>available(g,id));
  // 被击败的猎物只有有限的残余物料。用不同目标区分挥斧、拾取与留在原地。
  const source=i=>g.hp[i]>0 || g.battles[i].loot.length>0;
  function field(i){
    const z=L.zones[i];
    if(!g.hp[i])return {id:'loot-'+i,kind:'loot',p:i>=2?z.flank:z.p};
    // 最后一斧留在刚闪到的侧面，给冰面和岸边的掉落物留出画面。
    if(i>=2 && g.strikes[i]>=2)return {id:'finish-'+i,kind:'hunt',p:z.flank};
    return goal(z.id);
  }
  const east=size('store')>0 || g.hunter && source(0);
  const north=size('west')>0 || g.mammothHunter && source(1);
  const feeding=g.supply && (east || north);
  if(!next)return g.hp[3]?field(3):{id:'done',kind:'idle',p:h.p};
  if(g.paying && money>0)return goal(g.paying);
  // 先让猎手进入白熊的视野，主角随后从另一侧夹击。受玩家接管影响时仍然可以先卸货。
  if(g.hunter && !g.north && g.axe===2 && g.hp[0] && raw<36 && !cooked &&
     g.time-g.unlocked.hunter<6.2)return {id:'pair',kind:'hunt',p:L.zones[0].flank};
  // 主角在刚开的猎区确实打到猎物。早开西门也不会让人困在无货可卖的营地。
  if(raw+cooked<T.capacity && g.north && g.hp[1] && g.strikes[1]<2)return field(1);
  if(raw+cooked<T.capacity && g.inlet && g.hp[2])return field(2);
  // 满载也要继续打完最后一只，避免耐久剩下不足一份产物时提前离开。
  if(g.glacier && g.hp[3])return field(3);
  // 等爆出的肉落地，再带走一批。手动接管随时能离开，离开后不强迫折返。
  for(const i of [2,3]){
    const space=T.capacity-raw-(i===2&&!g.glacier?meatLeft(3,g.hp[3]):0);
    // 没有空位时看完爆出奖励就回营，留得下货时等落地拾取。
    if(g.battles[i].loot.length && g.time-g.battles[i].deadAt<(space>0?1.05:.5) &&
      dist(h.p,L.zones[i].at)<376)return field(i);
  }
  // 柜台在途的订单也会继续出餐。冰湾回营时一次备好冰原门和末条传送带的货款。
  const serving = g.order + g.serving + size('counter');
  const committed = money + Math.floor(serving*revenue/T.order) - Math.floor(g.order*revenue/T.order/T.bill)*T.bill;
  if(g.supply && !g.dispatch && !g.hp[2] && (next==='glacier'||next==='dispatch')){
    const budget=due(g,'dispatch')+(next==='glacier'?due(g,next):0);
    if(cooked && (g.target?.id==='sell'||cooked>=T.capacity||!size('grill')||
      committed+cooked*revenue/T.order>=budget))return goal('sell');
    if(committed>=due(g,next) && (next==='dispatch'||raw+meatLeft(3,g.hp[3])<=T.capacity))return goal(next);
    if(committed<due(g,next) && size('grill'))return goal('grill');
  }
  // 手动提前接上出餐带时，计入两条线上已有的货。
  if(next==='glacier' && g.dispatch && g.supply && raw+meatLeft(3,g.hp[3])<=T.capacity){
    const orders=Math.floor((size('store')+size('west')+size('grill')+size('counter')+g.serving+g.order)/T.order);
    const prepaid=Math.floor(g.order*revenue/T.order/T.bill)*T.bill;
    if(money>=due(g,next) || money+orders*revenue-prepaid>=due(g,next))return goal(next);
  }
  // 生熟两摞独立承载。满背生肉碰上烤盘已满时，先带走一批熟肉再继续投料。
  if(cooked && (g.target?.id==='sell'||g.dispatch||cooked>=T.capacity||
    (g.supply && cooked>=12)))return goal('sell');
  if(g.target?.id==='grill' && size('grill') && !g.dispatch)return goal('grill');
  // 从猛犸猎场回来，只取够接通两条传送带和招募北侧猎手的原料。
  const buildCost=['supply','dispatch','mammothHunter'].reduce((cost,id)=>
    cost+(g.unlocked[id]==null?due(g,id):0),0);
  const batch=Math.min(T.capacity,Math.ceil((buildCost-money)/revenue)*T.order);
  if(next==='supply' && g.hunter && g.strikes[1]>=2 && raw && !cooked && raw<batch &&
    (g.target?.kind==='hunt'||g.target?.id==='store') && size('store'))return goal('store');
  if(raw && (g.supply||g.strikes[2]||g.strikes[1]||g.target?.id==='heat') &&
    (size('grill')<76 || g.dispatch))return goal('heat');
  const deposit = next==='axe2' && !g.north && due(g,'north')>100 && money>=100 && money<due(g,'axe2');
  if(deposit)return goal('north');
  if(money>=due(g,next))return goal(next);
  if(cooked && !size('grill'))return goal('sell');
  if(g.dispatch && feeding && !raw && !cooked)return goal(next);
  if(committed>=due(g,next) && !raw && !cooked)return goal(next);
  if(size('grill') && !g.dispatch && (!raw || size('grill')>=76)) {
    return goal('grill');
  }
  if(cooked)return goal('sell');
  if(!raw && (feeding || g.supply && size('grill')))return goal(g.dispatch?next:'grill');

  // 选一批能完成当前建设的货。首猎 8，三斧 20，六斧与北门尾款 24。
  let want=due(g,next);
  if(next==='hunter' && !g.north)want+=Math.min(100,due(g,'north'));
  if(next==='axe2' && !g.north)want+=due(g,'north');
  if(next==='supply')want+=price('dispatch')+(g.mammothHunter?0:price('mammothHunter'));
  const orderSize=Math.max(1,Math.ceil((want-money)/revenue));
  const required=Math.max(0,Math.min(T.capacity,orderSize*T.order-serving-size('grill')));
  if(raw && (raw>=required || raw+cooked>=T.capacity))return goal('heat');
  if(!required)return goal(size('grill')&&!g.dispatch?'grill':next);
  if(g.hunter && !g.supply && east && (g.strikes[1]>=2 || !g.north || !source(1)))return goal('store');
  if(g.mammothHunter && !g.supply && north)return goal('west');
  let nearest=-1,distance=Infinity;
  for(const [i,z] of L.zones.entries()){
    if((z.gate && !g[z.gate]) || !source(i))continue;
    const d=dist(h.p,z.p);
    if(d<distance){nearest=i;distance=d;}
  }
  if(nearest>=0)return field(nearest);
  return goal(raw?'heat':next);
}
