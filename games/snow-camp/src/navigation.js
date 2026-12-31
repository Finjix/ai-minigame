// 改自 V33 · world/navigation.js。可走区与原版一致，按货堆占格补充绕行点。
import { L,T } from './config.js';
// Walkable areas in the same XZ basis as the renderer. Gates join adjacent areas.
const camp=[[-422.6,-777.4],[367.4,-489.9],[670.3,159.7],[-413.5,658.4],[-712.1,18]];
const north=[camp[0],[-120,-1570],[695,-1460],camp[1]];
const east=[camp[1],[640,-1250],[1410,-1140],[1480,-217],camp[2]];
const gateRadius=86,wallGap=31;
const contains=(poly,x,z)=>poly.every(([ax,az],i)=>{
  const [bx,bz]=poly[(i+1)%poly.length];
  return (bx-ax)*(z-az)-(bz-az)*(x-ax) >= -.02;
});
const dist=(x,z,a,b)=>Math.hypot(x-a,z-b);
function toEdge([ax,az],[bx,bz],x,z) {
  const u=bx-ax,v=bz-az;
  const t=Math.min(1,Math.max(0,((x-ax)*u+(z-az)*v)/(u*u+v*v)));
  return dist(x,z,ax+t*u,az+t*v);
}
export function allowed(x,z,unlocked) {
  // 衍生玩法可在原地形边界外增加通路，仍受货堆和场景障碍约束。
  if(unlocked.extraGround?.(x,z))return !unlocked.blocked(x,z);
  const northOpen=typeof unlocked==='boolean'?unlocked:unlocked.north;
  const interior=contains(camp,x,z),wild=contains(east,x,z),tundra=northOpen && contains(north,x,z);
  // The shore and ice shelf are reached through separate doors. Keep the
  // player on the bank at the waterline and away from the central crystals.
  const shoreX=x+575.8,shoreZ=z+375.7,iceX=x+574.8,iceZ=z-312.7;
  const coast=.939693*shoreX+.34202*shoreZ,ice=.906308*iceX-.422618*iceZ;
  const shore=unlocked.inlet && coast>=-104 && coast<24 && Math.abs(.34202*shoreX-.939693*shoreZ)<173;
  const western=unlocked.glacier && ice>=-442 && ice<24 && Math.abs(-.422618*iceX-.906308*iceZ)<211
    && (unlocked.hp?.[3]===0 || dist(x,z,-943,523)>153) && (z>184 || x> -760);
  if(!interior && !wild && !tundra && !shore && !western)return false;
  const toNorth=dist(x,z,-19,-632),toEast=dist(x,z,511,-192);
  for(let i=0;i<5;i++){
    if(i===0 && northOpen && toNorth<gateRadius || i===1 && toEast<gateRadius)continue;
    if(i===3 && unlocked.glacier && Math.hypot(iceX,iceZ)<gateRadius)continue;
    if(i===4 && unlocked.inlet && Math.hypot(shoreX,shoreZ)<gateRadius)continue;
    if(toEdge(camp[i],camp[(i+1)%5],x,z)<wallGap)return false;
  }
  if(!interior && toEdge(camp[1],east[1],x,z)<38)return false;
  if(unlocked.blocked?.(x,z))return false;
  if(dist(x,z,...L.hearth)<T.hearthClearance)return false;
  if(unlocked.hp?.[0]!==0 && dist(x,z,1010,-499)<125)return false;
  if(unlocked.hp?.[1]!==0 && dist(x,z,167,-1245)<124)return false;
  // The treeline and the service desk form the edge of each walkable strip.
  // 树线止于东门口。否则斜线会在门内截断一小段回营路线，小步移动时过不去。
  if(wild && (x>1217 || z< -873 || toEast>=gateRadius-wallGap && x+.58*z<360))return false;
  if(tundra && (z< -1380 || x< -240 || x+.37*z>95))return false;
  if(interior){
    const u=.9063078*(x+110.81)-.4226183*(z+116.59);
    const v=.4226183*(x+110.81)+.9063078*(z+116.59);
    if(u> -233&&u<210&&v>442)return false;
  }
  return true;
}
export function clear(x,z,a,b,north){
  const steps=Math.ceil(dist(x,z,a,b)/12);
  for(let i=1;i<=steps;i++){
    if(!allowed(x+(a-x)*i/steps,z+(b-z)*i/steps,north))return false;
  }
  return true;
}
// 落货占用脚下时不能再从障碍内部做视线测试。从当前一侧搜到最近空地。
export function freePoint(x,z,unlocked) {
  if(allowed(x,z,unlocked))return [x,z];
  for(let r=2;r<=160;r+=2)for(let a=0;a<32;a++) {
    const u=x+Math.cos(a*Math.PI/16)*r,v=z+Math.sin(a*Math.PI/16)*r;
    if(allowed(u,v,unlocked))return [u,v];
  }
  return null;
}
// 避免每步都遍历整张可见图。直路先走，绕路用到终点的直线距离作下界。
export function walkRoute(x,z,tx,tz,unlocked) {
  const goal=freePoint(tx,tz,unlocked);
  if(!goal)return [];
  [tx,tz]=goal;
  if(clear(x,z,tx,tz,unlocked))return [goal];
  const nav=[[x,z],[tx,tz],[511,-192],[621,-243],[421,-150],[789,-380],[852,-528],
    [911,-653],[1030,-682],[1160,-605],[1175,-373],[1003,-316],[833,-224],
    [358,38],[329,-344],[213,-289],[-321,99],[-335,-333],[-19,-635],
    [22,-737],[-53,-523],[80,-1040],[284,-1035],[347,-1235],[8,-1191],[-44,-997]];
  if(unlocked.inlet)nav.push([-477,-342],[-576,-376],[-646,-402],[-606,-489],[-685,-308]);
  if(unlocked.glacier)nav.push([-470,256],[-575,313],[-659,350],[-756,404],[-718,551],[-797,260]);
  const r=T.hearthClearance+18;
  for(let i=0;i<16;i++)nav.push([L.hearth[0]+r*Math.cos(i*Math.PI/8),L.hearth[1]+r*Math.sin(i*Math.PI/8)]);
  nav.push(L.heat,L.grill);
  if(unlocked.detour)nav.push(...unlocked.detour);
  const estimate=nav.map(p=>dist(...p,tx,tz));
  const costs=nav.map(()=>Infinity), prev=[],seen=new Set();
  costs[0]=0;
  for(let n=0;n<nav.length;n++){
    let k=-1;
    for(let i=0;i<nav.length;i++)if(!seen.has(i)&&(k<0 || costs[i]+estimate[i]<costs[k]+estimate[k]))k=i;
    if(!Number.isFinite(costs[k]))break;
    if(k===1){
      const path=[];for(let at=1;at;at=prev[at])path.unshift(nav[at]);
      return path;
    }
    seen.add(k);
    for(let i=1;i<nav.length;i++){
      if(seen.has(i))continue;
      const t=costs[k]+dist(...nav[k],...nav[i]);
      if(t<costs[i] && clear(...nav[k],...nav[i],unlocked)){costs[i]=t;prev[i]=k;}
    }
  }
  return [];
}
