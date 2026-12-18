// V72b layout.js / hero_path.js 的世界坐标。货堆坐标与主角站位分别保留。
export const L = {
  start: [0.11,-3.27], pool: [0.11,-4.45], fish: [-2.1,-1.51], out: [-2.28,4.28],
  drop: [-3.73,-1.51], pickup: [-3.91,4.28], sale: [-6.4,1.37],
  counter: [-8,1.37], truck: [-2.46,13.52], depot: [-0.98,5.17],
  chefs: [[-1.47,.76],[-1.47,1.62]], raid: [3.24,-3.45],
  enemy: [[3.28,-4.65],[4.79,-4.34]],
  pad: {
    net:   { p: [.11,-4.45], size:1.2, price:100, wheels:[3,4] },
    chef:  { p: [-4.38,1.14], size:1.75, price:200 },
    net2:  { p: [.11,-4.45], size:1.2, price:100, wheels:[1,2,5,6] },
    fence: { p: [3.61,1.18], size:1.35, price:250 },
    belt1: { p: [-3.35,-3.7], size:1.3, price:150 },
    belt2: { p: [-5.5,3.05], size:1.3, price:150 },
    tower: { p: [3.91,.99], size:1.3, price:120 },
    up300: { p: [-1.5,8.43], size:1.6, price:300, wheels:[0,7,8,9] },
  },
};
export const ORDER=Object.keys(L.pad);
export const T={
  walk:5.35, carry:5.15, fishCap:16, boxCap:30, billVal:5, billDisplay:40,
  fishDt:.082, handDt:.05, cutDt:.84, hop:.145, payDt:.022, price:10, trikeCap:5,
  orderDt:.105, beltDt:.14, truckCap:20, pondCap:120, outCap:96, rawCap:32,
  start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,
  mid:60,midDur:5,endAfter:2.4,cap:115,endJump:5,
};
// 和堆叠共用底层槽位。只给躯干留间距，允许肩膀擦过货物。
function pile([x,z],cols,[left,right,front,back]) {
  const r=.22;
  return {cols,blocks:cols.map(([dx,dz])=>[x+dx-left-r,x+dx+right+r,z+dz-front-r,z+dz+back+r])};
}
const boxSize=[.402,.365,.365,.365];
export const rawPile=pile(L.fish,[[-.18,-.2],[-.01,.36]],[.646,.738,.498,.436]);
export const boxPile=pile(L.out,[[-.41,-.41],[.41,-.41],[-.41,.41],[.41,.41]],boxSize);
export const depotPile=pile(L.depot,Array.from({length:20},(_,i)=>[(i%5-2)*.81,(Math.floor(i/5)-1.5)*.81]),boxSize);

export function obstacles(unlocked,rawCount=0,boxCount=0) {
  const r = [[-3.66,-.53,-.76,2.73]]; // 切鱼桌、厨师
  const boxes=unlocked.up300?depotPile:boxPile;
  r.push(...rawPile.blocks.slice(0,rawCount),...boxes.blocks.slice(0,boxCount));
  if(unlocked.belt1)r.push([-3.05,-1.15,-5,-2.22]);
  if(unlocked.belt2)r.push([-7.4,-3.31,3.31,5.1]);
  if(unlocked.fence)r.push([-8,-2.65,7.25,10],[-.34,6,7.25,10]);
  if(unlocked.tower)r.push([2.91,4.89,.05,1.97]);
  return r;
}
export const wheelX=i=>-4.75+1.08*i;
// 只承接当前模拟步的余数。跨区后重新起算，不把停留时间积成瞬间搬货。
export const advance=(prev,t,gap)=>(prev>t-.04168?prev:t)+gap;
export const CUT_FRAMES=[21,50,97,123];  // cutfish.json 的 A、B、C、D 离刀帧
export const floorY=(x,z)=>z<-3.57 && Math.abs(x-.11)<1.11?.08:.018;
