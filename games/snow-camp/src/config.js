import { stations, openings } from './sites.js';

// 与第 33 版场景统一使用原始 XZ 单位。+Z 指向屏幕下方。
export const L = {
  spawn: [671,-251], hearth: [-110.81,-116.59], heat: [89,-108],
  grill: [64,76], sell: [8,279], store: [223,-278], west: [-297,-535],
  guest: [159,464], cash: [159,82,432],
  sites: Object.fromEntries(stations.map(q => [q.id,q])),
  gates: Object.fromEntries(openings.map(([key,x,z,angle]) => [key,{x,z,angle:angle*Math.PI/180}])),
  zones: [
    { id:'bear', p:[798,-384], flank:[1155,-287], at:[1010,-499], radius:300, yaw:-68, turnRate:2.75, life:120, loot:120, height:352, wind:.56, area:102, period:1.54 },
    { id:'mammoth', gate:'north', p:[102,-1020], at:[167,-1245], radius:312, yaw:-16, turnRate:2.65, life:72, loot:80, height:424, wind:.63, area:114, period:1.81 },
    { id:'shark', gate:'inlet', p:[-656,-408], flank:[-697,-292], at:[-891,-506], radius:305, yaw:43, turnRate:3.45, life:96, hpPerMeat:4, loot:40, height:235, wind:.54, area:98, period:1.45 },
    { id:'beast', gate:'glacier', p:[-745,391], flank:[-678,520], at:[-943,523], radius:295, yaw:137, turnRate:3.05, life:120, hpPerMeat:5, loot:56, height:344, wind:.57, area:106, period:1.62 },
  ],
};
export const T = {
  start:1.5, idle:2.5, busyGap:.6, busyWait:3, busyMax:8,
  mid:60, midDur:5, endAfter:2.4, cap:115, endJump:5,
  lootDelay:.85, lootGap:.05, haulGap:.066,
  hearthClearance:177, feedRadius:216, takeRadius:146,
  meatLossRate:.2, meatLossCap:8, pushTime:.21, pushDistance:72,
  speed:473, autoRun:880, helperSpeed:365, helperRange:305, sidestepSpeed:465, capacity:48, bill:5, billDisplay:32, order:4, revenue:50,
  axe2:200, attacks:[0,2,4,6], blades:[0,1,3,6], attackGap:.38, harvestGap:.395, helperDamage:2,
  hitStop:.115, killStop:.145, axeReturn:.06, shakeTime:.13, shakePx:2.5,
  feedGap:.059, takeGap:.041, dropGap:.043, saleGap:.306, beltGap:.152, beltSpeed:385,
  stepHeight:{ raw:13.12, cooked:13.12, cash:15.58 },
};
// 合力打白熊后先交北门定金，出售这批肉再升六斧、付北门余款。
export const upgrades = ['axe','hunter','axe2','north','supply','dispatch','mammothHunter','inlet','glacier'];
// 埋点和手动建设仍用原顺序。自动玩在两场西区战斗后回营接出餐带。
export const autoOrder = [...upgrades.filter(id=>id!=='dispatch'),'dispatch'];
export const meatLeft = (i,hp) => Math.floor(hp/(L.zones[i].hpPerMeat||1));
export const price = id => id==='axe2' ? T.axe2 : L.sites[id].cost;
export const tile = id => L.sites[id==='axe2' ? 'axe' : id];
export const clamp = x => Math.max(0,Math.min(1,x));
export const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
export function turn(from,to,amount) {
  const delta = Math.atan2(Math.sin(to-from),Math.cos(to-from));
  return from + Math.max(-amount,Math.min(amount,delta));
}
