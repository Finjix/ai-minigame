// 玩法（照成片的因果链改成能玩的）：
//   砸冰：主角下到河里，身边的锤环转起来，顺流漂下来的冰块挨几锤就碎，冻在里面的糖葫芦串飞到背上摞起来
//         背满了锤子照样转、照样砸，冰挨锤裂开但不碎（留最后 1 下），卸了货回来一锤就碎（参考片 GOF3D9735）
//   熬糖：背着串站到熬糖锅边的地贴上，串一根根飞进锅里蘸糖，再插到草把子上
//   卖货：站到草把子旁边把成品串拿到背上，走到柜台后的绿框，串越过柜台飞到排队的人手里，拿齐了欢呼、钱砖落在柜台右边
//   收钱：走过去钱砖飞到背上摞成绿柱，右上角现金跟着涨
//   帮手：买了帮手地块，两个帮手走下河、各带一圈锤子守一段河砸冰，砸出来的串飞到锅边的生串堆摞起来，再一根根自动进锅（堆满了帮手也只砸不碎）
//   升级：踩价格地块付钱 —— 100 锤子 3 → 6 把 → 200 召唤帮手 → 500 锤子 6 → 8 把（帮手 3 → 5 把） → 1000 建坝（13 根木桩从水里冒出来挡住冰，冰都堆在坝前），买完结束。建坝要先买了帮手才出现
import * as THREE from 'three';
import { L, T, ORDER, WATER_Y, CHAR_YAW } from './config.js';
import { scene, camera } from './world.js';
import { Item, Stack, items, updateItems, SIZE } from './items.js';
import { makeChar } from './chars.js';
import { makeIce, killIce, orderIce, drawHammers, beginHammers, endHammers, hammerDir, burstIce, updateShards, makeDamPost } from './ice.js';
import { buildCrowd, updateCrowd, crowdAct, crowd } from './crowd.js';
import { Tile, Decal, Zone, flash, puff, splash, updateFx, updateTarget, updatePath, iconTex } from './fx.js';
import { play } from '../../../shared/playable/audio.js';
import { report, query } from '../../../shared/playable/platform.js';
import { dist, clamp01, lerp, hash, inRect, wrapA, backOut, smooth } from '../../../shared/playable/util.js';

export const G = { t: 0, ended: false, endAt: Infinity, unlocked: {}, served: 0, firstCatch: false, lv: 0, dam: false };
const fwdOf = (h) => [Math.sin(h), Math.cos(h)];
const inRiver = (p) => p[0] < -4.92;
export const yOf = (x, z) => (x < -4.92 ? WATER_Y : 0.0);
const HERO_WADE = -0.32;   // 河里主角往下沉一截（水到大腿），锤子在水面上转
const RIVER_IN = [-6.2, -1.6];   // 下河点（营地左边、地块北边），引导圈固定在这，不跟着冰跳

let P = null, hero;
const tiles = {};
let zones = {}, decals = {}, pickStack = null;
const front = [];
const ice = [];
let spawnN = 0;
const straw = [];   // 草把子上的插孔：{ p:[x,y,z], ry, rz, it }
const potQ = [];    // 正在锅里蘸糖的串
let cashPile = null;
const dam = { posts: [], t0: -1 };
const helpers = [];   // 帮手（买了帮手地块以后下河砸冰）
const preHelpers = [];   // 建场时就建好的帮手模型：出场时才新建的话，第一帧现编译棕色工装的着色器，手机上卡一下
let pile = null;      // 帮手砸出来的生串堆（锅边），一根根自动进锅
export const emo = [];   // 头顶表情（UI 层画）：{ kind, p:[x,y,z], t0, dur }

// ------------------------------------------------------------------ 建场
export function build(protos, tex) {
  P = protos;
  hero = { c: makeChar(P.hero, { kind: 'hero', tex: P.heroTex, yaw: CHAR_YAW }), p: [...L.start], vel: [0, 0], heading: Math.PI * 0.75, inWater: false, sway: [0, 0], nx: {}, full: -9, actT: -9, wait: false, ang: 0, show: 0, flash: new Array(8).fill(0), wadeT: -9 };
  hero.c.play('idle'); scene.add(hero.c.obj);
  // 背上：生串 / 成品串一根根横着摞（贴着后背，腰往上），钱砖摞在它后面；只有一样时就在背正中
  const back = (d) => () => { const f = fwdOf(hero.heading), y = hero.c.obj.position.y + 0.62; return [hero.p[0] - f[0] * d, y, hero.p[1] - f[1] * d, hero.heading]; };
  hero.raw = new Stack(back(0.36), SIZE.raw.thick * 0.85, { sway: hero.sway });
  hero.candy = new Stack(back(0.33), SIZE.candy.thick * 0.9, { sway: hero.sway });
  hero.cash = new Stack(() => { const f = fwdOf(hero.heading), d = 0.36 + (hero.raw.n || hero.candy.n ? 0.42 : 0), y = hero.c.obj.position.y + 0.6; return [hero.p[0] - f[0] * d, y, hero.p[1] - f[1] * d, hero.heading + Math.PI / 2]; }, SIZE.cash.h * 1.02, { sway: hero.sway });
  // 草把子插孔：成品串按黄金角绕一圈往上排（源工程 full94 tgSlot），签子插进草捆、斜着朝上
  const GA = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < T.strawCap; k++) {
    const a = k * GA + 0.6, y = 0.5 + (k % 20) / 19 * 1.12, r = 0.17, dx = Math.cos(a), dz = Math.sin(a);
    straw.push({ p: [L.straw[0] + dx * r, y, L.straw[1] + dz * r], ry: Math.atan2(-dz, dx), rz: 0.45, it: null });
  }
  // 钱砖：柜台右边的空地，3 × 3 一层层往上码
  const cx = (L.cash[0] + L.cash[1]) / 2, cz = (L.cash[2] + L.cash[3]) / 2, cols = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cols.push([(i - 1) * 0.42, (j - 1) * 0.66]);
  cashPile = new Stack(() => [cx, 0.08, cz, Math.PI / 2], SIZE.cash.h, { cols });
  // 帮手的生串堆：三根一层横着往上码（串顺着 heading 的横向放，三列沿 heading 方向排开）
  pile = new Stack(() => [L.pile[0], 0.12, L.pile[1], 0.55], SIZE.raw.thick * 0.85, { cols: [[0, -0.22], [0, 0], [0, 0.22]] });
  // 地块
  for (const id of ORDER) { const d = L.pads[id]; tiles[id] = new Tile(id, d.c, d.price, tex.decal[d.decal], tex.decal[id === 'dam' ? 'dam1000g' : 'upglow'], 1.5, id === 'dam'); }
  tiles.ham1.show(0);
  // 地贴（源工程 decals：交生串的、草把子底下的、柜台后的绿框），位置大小照源工程
  const D = tex.decals;
  decals.drop = new Decal(tex.decal.fish, D.fish.pos, D.fish.size);
  decals.straw = new Decal(tex.decal.steak, D.steak.pos, D.steak.size);
  decals.deliver = new Decal(tex.decal.deliverOff, D.deliver.pos, D.deliver.size);
  zones.drop = new Zone(L.drop, 0.8, 0.036, null);
  zones.pick = new Zone(L.pick, 0.75, 0.036, iconTex((g) => { g.globalAlpha = 0.9; g.drawImage(tex.bubIcon, 14, 14, 100, 100); }));
  // 柜台外排队的三个人 + 后面一大片人群
  for (let i = 0; i < L.front.length; i++) front.push(newCustomer(i, 0, true));
  buildCrowd(P.crowd, L, [-1.6, 1.6, -6.0, -4.4]);
  // 帮手先建好，放在镜头外、先显示着：main.js 建场后 renderer.compile 会把它的着色器一起编好，第一帧 update 再藏起来
  for (let i = 0; i < T.helpers; i++) { const c = makeChar(P.hero, { kind: 'helper', tex: P.heroTex, yaw: CHAR_YAW }); c.obj.position.set(0, -40, 0); c.play('idle'); scene.add(c.obj); preHelpers.push(c); }
  // 河里一开始就漂着一河冰（成片开头就是这样），往后从上游一直漂下来
  for (let k = 0; k < T.iceN; k++) spawnIce(-11 + k * (14.5 / T.iceN) + hash(k * 3.3) * 0.6, 0);
}

// ------------------------------------------------------------------ 冰块
// 第 n 块冰的大小和横向位置（建场和补冰都按 n 定，同一局每次一样）
function iceSpec(n) { const giant = n > 3 && n % T.giantEvery === 0, s = giant ? 2.3 : 1.05 + hash(n * 1.7) * 0.35, hs = s / 2; return { giant, s, x: lerp(L.river.x0 + hs + 0.2, L.river.x1 - hs - 0.1, hash(n * 4.1 + 0.3)) }; }
function spawnIce(z, t, x0 = null) {
  const n = spawnN++, { giant, s, x: xs } = iceSpec(n), x = x0 === null ? xs : x0;
  const o = { g: makeIce(s), p: [x, z], s, hp: giant ? T.giantHp : T.iceHp, max: giant ? T.giantHp : T.iceHp, giant, ry: hash(n * 2.9) * 6.28, items: [], hitT: -9, fall: -1, stop: false, born: t, bob: hash(n) * 6 };
  const k = giant ? 6 : 2;
  for (let j = 0; j < k; j++) {
    const it = new Item('rawIce', [x, 0.3, z], { scale: giant ? 1.25 : 0.95 });   // 冰里的串单独一池：透过冰是扭的（items.js wobble）
    const oy = giant ? (j - 2) * 0.2 : (j - (k - 1) / 2) * 0.22, a = (giant ? 0.5 : 0.35) + j * 0.5;
    it.stick(() => [o.p[0], o.y + oy, o.p[1], o.ry + a, 0, 0.25]); o.items.push(it);
  }
  o.y = s * 0.22; ice.push(o); place(o, t); return o;   // 建好马上摆到河里：不然新冰在原点（营地中间、熬糖锅那里）先画一帧
}
function updateIce(t, dt) {
  // 冰之间不叠：同一条「水道」上前面的冰挡住后面的
  ice.sort((a, b) => b.p[1] - a.p[1]);
  for (let i = 0; i < ice.length; i++) {
    const o = ice[i];
    if (o.fall >= 0) {   // 冲下瀑布
      const e = t - o.fall; o.p[1] += dt * 2.2; o.y = o.s * 0.22 - 12 * e * e * 0.5; o.ry += dt * 0.8; o.g.rotation.x = e * 1.2;
      if (o.y < -5.2) { splash([o.p[0], o.p[1]], t, o.s * 2.2, -4.9); removeIce(o); i--; }
      else place(o, t);
      continue;
    }
    // 坝建好以后河水涌一下（帮手停手）：上游的冰 0.5 秒里提到 10 倍速冲下来、堆在坝前，镜头这 2.4 秒里看得到满满一排
    const surge = G.dam ? 1 + 9 * smooth((t - dam.t0) / 0.5) : 1;
    let vz = T.iceSpeed * (o.giant ? 0.8 : 1) * surge;
    // 往前最多走到哪：坝前、同一条道上前面那块冰的后沿。先把叠进去的拉回来，再走、走到顶就停
    // （原来是「叠了就拉回、速度清零」：拉回到刚好贴着，下一帧不算叠又走一整步，坝建好后河水涌的那几秒里排队的冰每帧前后抽 13–19 厘米）
    let maxZ = G.dam ? L.river.damZ - 0.28 - o.s / 2 : Infinity;
    for (let j = 0; j < i; j++) {   // 前面（z 更大）的冰
      const q = ice[j]; if (q.fall >= 0) continue;
      const need = (o.s + q.s) / 2 * 0.92;
      if (Math.abs(q.p[0] - o.p[0]) < need && q.p[1] - o.p[1] < need + vz * dt + 0.01) maxZ = Math.min(maxZ, q.p[1] - need);
    }
    if (o.p[1] > maxZ) o.p[1] = maxZ;
    // 主角、帮手挡着：冰绕开 / 停在锤环外面
    for (const e of rigs()) {
      if (!e.inWater) continue; const dx = o.p[0] - e.p[0], dz = o.p[1] - e.p[1], d = Math.hypot(dx, dz), m = 0.45 + o.s * 0.42; if (d >= m || d < 1e-3) continue;
      if (e === hero) { o.p[0] += dx / d * (m - d); o.p[1] += dz / d * (m - d); }
      else o.p[0] += (dx >= 0 ? 1 : -1) * Math.min(m - Math.abs(dx), dt * 2.5);   // 帮手只把冰往两边让、不挡着：不然冰全堵在帮手后面，坝建好了坝前一块冰也没有
    }
    o.p[1] = Math.min(o.p[1] + vz * dt, Math.max(o.p[1], maxZ)); o.p[0] = Math.min(L.river.x1 - o.s / 2, Math.max(L.river.x0 + o.s / 2, o.p[0]));
    if (!G.dam && o.p[1] > L.river.lipZ - 0.15) { o.fall = t; play('wet', { vol: 0.3, gap: 0.2 }); }
    o.y = o.s * 0.22 + Math.sin(t * 1.7 + o.bob) * 0.03;
    place(o, t);
  }
  // 补冰：从上游来（坝建好以后冰都堆在坝前，就不用再补那么多）
  // 上游入口那条道空出来就补一块（不是「河里少了几块就补」：那样帮手把漂到面前的冰全砸了，后面的冰在镜头外排长队，河口一块也没有）
  const live = ice.filter((o) => o.fall < 0).length;
  if (live < T.iceMax && t >= (G.nextIce || 0)) {
    const q = iceSpec(spawnN), z = L.river.spawnZ, lo = L.river.x0 + q.s / 2 + 0.2, hi = L.river.x1 - q.s / 2 - 0.1;
    const free = (x) => !ice.some((o) => o.fall < 0 && Math.abs(o.p[1] - z) < (o.s + q.s) / 2 + 0.1 && Math.abs(o.p[0] - x) < (o.s + q.s) / 2);
    let x = free(q.x) ? q.x : null;   // 原定的位置被占了就换一条空着的道
    for (let k = 0; x === null && k < 6; k++) { const c = lerp(lo, hi, hash(spawnN * 3.7 + k * 1.31)); if (free(c)) x = c; }
    if (x !== null) { spawnIce(z, t, x); G.nextIce = t + T.iceDt; }
  }
}
function place(o, t) {
  const g = o.g, k = (t - o.hitT) / 0.25, u = g.userData.u;
  const wob = k >= 0 && k < 1 ? Math.sin(k * Math.PI * 3) * (1 - k) * 0.06 : 0;
  g.position.set(o.p[0], o.y, o.p[1]); g.rotation.y = o.ry; g.scale.setScalar(o.s * (1 - wob * 0.5)); orderIce(g);
  u.uHit.value = k >= 0 && k < 1 ? (1 - k) * 0.85 : 0; u.uCrack.value = 1 - o.hp / o.max;
}
function removeIce(o) { const i = ice.indexOf(o); if (i >= 0) ice.splice(i, 1); killIce(o.g); for (const it of o.items) if (it.alive && !it.fly) it.kill(); }
// e：砸碎它的是主角（串飞到背上）还是帮手（串飞到锅边的生串堆）
function breakIce(o, t, e = hero) {
  const v = e === hero ? 1 : 0.55;
  burstIce([o.p[0], o.y, o.p[1]], o.s, t); puff([o.p[0], o.y + 0.2, o.p[1]], t, o.s * 1.1); splash(o.p, t, o.s * 1.6);
  play('crack', { vol: (o.giant ? 0.9 : 0.6) * v, gap: 0.05 }); play('ding', { vol: 0.5 * v, gap: 0.08, rate: 1 + Math.min(4, e === hero ? hero.raw.n : 2) * 0.06 });
  for (const it of o.items) it.type = 'raw';   // 出了冰就不扭了
  if (e === hero) { const cap = heroCap(); for (const it of o.items) { if (hero.raw.n < cap.raw) hero.raw.add(it, 0.42, 1.6); else it.kill(); } }
  else for (const it of o.items) { if (pile.n < T.pileCap) pile.add(it, 0.8, 2.6); else it.kill(); }
  o.items = []; removeIce(o);
  if (e === hero && !G.firstCatch) { G.firstCatch = true; report(2002); }
  play('whoosh', { vol: 0.3 * v, gap: 0.12 });
}
// 锤环扫冰：每把锤经过一次算一锤（锤数 × 转速）。canBreak 为假（背满了 / 生串堆满了）时照样砸、冰照样闪白裂开，但留最后 1 下不碎
function swing(e, t, n, R, canBreak, vol = 1, rate = 1) {
  for (const o of [...ice]) {
    if (o.fall >= 0) continue;
    const dx = o.p[0] - e.p[0], dz = o.p[1] - e.p[1], d = Math.hypot(dx, dz);
    if (d > R + o.s * 0.42 || t < (o.nextHit || 0)) continue;
    o.nextHit = t + 1 / (n * T.spin * rate);
    let bi = 0, bd = -2; for (let i = 0; i < n; i++) { const hd = hammerDir(e.ang, i, n), c = (hd[0] * dx + hd[1] * dz) / (d || 1); if (c > bd) { bd = c; bi = i; } }
    e.flash[bi] = 1; o.hitT = t;
    if (canBreak) { o.hp--; e.actT = t; } else o.hp = Math.max(1, o.hp - 1);   // 背满了砸不碎，也不算在干活（main.js 照常 2.5 秒接手）
    play('hit', { vol: 0.45 * vol, gap: 0.04, rate: 0.95 + hash(t) * 0.1 });
    if (o.hp <= 0) breakIce(o, t, e);
  }
}
const rigs = () => (helpers.length ? [hero, ...helpers] : [hero]);

// ------------------------------------------------------------------ 顾客（柜台外排队的三个）
function newCustomer(i, t, instant = false) {
  const c = makeChar(P.cust, { kind: 'cust', yaw: CHAR_YAW });
  const s = L.front[i];
  const cu = { c, i, need: T.need[0] + Math.floor(hash(i * 7.3 + t * 3.1) * (T.need[1] - T.need[0] + 1)), got: 0, inFly: 0, state: instant ? 'wait' : 'enter', t0: t, lastGot: -9,
    p: instant ? [s[0], s[1]] : [s[0] + (hash(t) - 0.5) * 0.6, s[1] - 1.6], hand: [] };
  c.obj.position.set(cu.p[0], 0, cu.p[1]); c.face(0.45); c.obj.scale.setScalar(1.06); c.play(instant ? 'idle' : 'walk'); scene.add(c.obj);
  cu.nextAct = t + 0.6 + hash(i * 2.9 + t) * 1.5;
  return cu;
}
function updateCustomers(t, dt) {
  for (let i = 0; i < front.length; i++) {
    const cu = front[i], s = L.front[i];
    if (cu.state === 'enter') {
      const k = clamp01((t - cu.t0) / 0.8); cu.p[0] = lerp(cu.p[0], s[0], Math.min(1, dt * 6)); cu.p[1] = lerp(s[1] - 1.6, s[1], smooth(k));
      if (k >= 1) { cu.state = 'wait'; cu.c.play('idle'); }
    } else if (cu.state === 'wait') {
      if (cu.got >= cu.need && cu.inFly === 0) { cu.state = 'done'; cu.t0 = t; play(hash(t) < 0.5 ? 'served' : 'served2', { vol: 0.6, gap: 0.3 }); G.served++; report(2003); cheerCrowd(t); cu.c.play('cheer', 0.15, 1.2); emo.push({ kind: 'smile1', p: [cu.p[0], 2.2, cu.p[1]], t0: t, dur: 1.2 }); }
      else if (t >= cu.nextAct) { cu.c.play(cu.c.anim === 'complain' ? 'idle' : 'complain', 0.25); cu.nextAct = t + 1.4 + hash(t + i) * 1.6; }   // 等货：抗议 / 站着轮着来
    } else if (cu.state === 'done') {   // 拿齐了：欢呼一下就转身走回人群，后面的人马上补上来
      if (t - cu.t0 > 0.7) { cu.state = 'leave'; cu.t0 = t; cu.c.play('walk'); leavers.push(cu); front[i] = newCustomer(i, t); continue; }
    }
    cu.c.face(0.45, Math.min(1, dt * 6));   // 朝柜台、稍微转向镜头
    cu.c.obj.position.set(cu.p[0], 0, cu.p[1]); cu.c.update(dt);
  }
}
const leavers = [];
function updateLeavers(t, dt) {
  for (let i = leavers.length - 1; i >= 0; i--) {
    const cu = leavers[i], k = t - cu.t0;
    cu.c.face(Math.PI, Math.min(1, dt * 8)); cu.p[1] -= dt * 1.8; cu.p[0] += (cu.i - 1) * dt * 0.6;
    cu.c.obj.position.set(cu.p[0], 0, cu.p[1]); cu.c.update(dt);
    if (k > 1.4) { scene.remove(cu.c.obj); cu.c.dispose(); for (const it of cu.hand) it.kill(); leavers.splice(i, 1); }
  }
}
const waitingSlot = () => { let best = null; for (const cu of front) if (cu.state === 'wait' && cu.got + cu.inFly < cu.need) { if (!best || cu.got + cu.inFly < best.got + best.inFly) best = cu; } return best; };
// 顾客手里举着拿到的串（一根根并排，签子朝下）
const handSlot = (cu, k) => () => { const f = fwdOf(cu.c.heading); return [cu.p[0] + f[0] * 0.32 + (k - 1) * 0.12, 1.55 + (k % 2) * 0.05, cu.p[1] + f[1] * 0.32, Math.PI / 2, 0, 1.25]; };
// 每卖出一根，钱砖从买的人那里飞到柜台右边的钱堆上（成片：交付一盘、柜台边落一叠钱）。p 是地面坐标 [x, z]
function payCash(p, t) {
  const n = Math.round(T.candyPrice / T.billVal);
  for (let k = 0; k < n; k++) { const b = new Item('cash', [p[0], 1.3, p[1]], { pop: true }); cashPile.add(b, 0.45 + k * 0.06, 1.3); }
  play('coin', { vol: 0.3, gap: 0.07 });
}
// 后面的人群也跟着欢呼一下（成片：第二、三轮垫一片人群欢呼）
function cheerCrowd(t) { for (let k = 0; k < 4; k++) { const j = Math.floor(hash(t * 3.7 + k * 1.3) * crowd.n); crowdAct(j, 'cheer', t + k * 0.08); } if (t - (G.crowdV || -9) > 2.5) { G.crowdV = t; play('crowd', { vol: 0.35 }); } }
// 排队的三个人都拿着了：多出来的串飞给柜台口后面几排的人（人群里一阵「糖葫芦雨」），一样付钱
function nearCrowd(t) {
  let best = -1, bs = -1e9;
  for (let k = 0; k < 6; k++) { const j = Math.floor(hash(t * 11.3 + k * 4.1) * crowd.n), p = crowd.pos[j]; const sc = -Math.abs(p[0]) * 0.6 - Math.abs(p[1] + 5.6) + hash(j + t) * 0.5; if (sc > bs && !rain.some((r) => r.j === j)) { bs = sc; best = j; } }
  return best;
}
const rain = [];
function updateRain(t) {
  for (let i = rain.length - 1; i >= 0; i--) { const r = rain[i]; if (t - r.t0 > 2.4) { r.it.kill(); rain.splice(i, 1); } else if (t - r.t0 > 2.0) r.it.scale = Math.max(0.01, 1 - (t - r.t0 - 2.0) / 0.4); }
}

// ------------------------------------------------------------------ 走路和碰撞
const WR = Object.values(L.walk);
const inWalk = (p) => { for (const r of WR) if (inRect(p, r)) return true; return false; };
function walkable(p, m = 0, soft = null) { if (!inWalk(p)) return false; for (const b of L.blocks) if (inRect(p, b, soft && soft.includes(b) ? 0 : m)) return false; return true; }
function moveChar(e, vx, vz, dt) {
  const nx = e.p[0] + vx * dt, nz = e.p[1] + vz * dt;
  if (walkable([nx, nz])) { e.p[0] = nx; e.p[1] = nz; }
  else if (walkable([nx, e.p[1]])) e.p[0] = nx;
  else if (walkable([e.p[0], nz])) e.p[1] = nz;
}
// 绕路：挡路矩形外扩 0.45 米的四个角当路点，在「互相看得见」的角之间找最短路（水下巨木 game.js 的做法）
const CM = 0.45;
const segClear = (a, b, soft = null) => { const n = Math.max(8, Math.ceil(dist(a, b) / 0.15)); for (let k = 1; k < n; k++) { const u = k / n; if (!walkable([lerp(a[0], b[0], u), lerp(a[1], b[1], u)], 0.25, soft)) return false; } return true; };
let CG = null;
function cornerGraph() {
  if (CG) return CG;
  const cs = []; for (const b of L.blocks) for (const c of [[b[0] - CM, b[2] - CM], [b[1] + CM, b[2] - CM], [b[0] - CM, b[3] + CM], [b[1] + CM, b[3] + CM]]) if (walkable(c)) cs.push(c);
  cs.push([-4.95, -3.4], [-4.95, 2.9]);   // 营地和河交界的两头
  const adj = cs.map(() => []);
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (segClear(cs[i], cs[j])) { const l = dist(cs[i], cs[j]); adj[i].push([j, l]); adj[j].push([i, l]); }
  return (CG = { cs, adj });
}
export function route(from, to) {
  const soft = L.blocks.filter((b) => inRect(from, b, 0.26));
  if (segClear(from, to, soft)) return [to];
  const { cs, adj } = cornerGraph(), n = cs.length, d = new Array(n).fill(Infinity), prev = new Array(n).fill(-1), done = new Array(n).fill(false);
  for (let i = 0; i < n; i++) if (segClear(from, cs[i], soft)) d[i] = dist(from, cs[i]);
  let best = Infinity, bi = -1;
  for (;;) {
    let u = -1; for (let i = 0; i < n; i++) if (!done[i] && d[i] < best && (u < 0 || d[i] < d[u])) u = i;
    if (u < 0) break; done[u] = true;
    const l = d[u] + dist(cs[u], to); if (l < best && segClear(cs[u], to)) { best = l; bi = u; }
    for (const [v, w] of adj[u]) if (d[u] + w < d[v]) { d[v] = d[u] + w; prev[v] = u; }
  }
  if (bi < 0) return [to];
  const path = [to]; for (let u = bi; u >= 0; u = prev[u]) path.unshift(cs[u]);
  return path;
}
function steer(e, tgt, speed, dt, r = 0.12) {
  if (!e.path || e.pathT < G.t || dist(e.pathTo || [1e9, 0], tgt) > 0.05) { e.path = route(e.p, tgt); e.pathT = G.t + 0.4; e.pathTo = [...tgt]; }
  let w = e.path[0]; if (e.path.length > 1 && dist(e.p, w) < 0.3) { e.path.shift(); w = e.path[0]; }
  const d = dist(e.p, w), last = e.path.length === 1;
  if (last && d < r) return false;
  const k = last ? Math.min(1, d / Math.max(0.05, speed * dt)) : 1;
  moveChar(e, (w[0] - e.p[0]) / d * speed * k, (w[1] - e.p[1]) / d * speed * k, dt); return true;
}

// ------------------------------------------------------------------ 主角每帧
export const input = { vx: 0, vz: 0, active: false };
function heroCap() { return { raw: T.rawCap[G.lv], candy: T.candyCap[G.lv] }; }
const inDeliver = (p) => inRect(p, L.deliver, 0.05);
const inCash = (p) => inRect(p, L.cash, 0.35);
function nearestIce(p, maxD = 99) { let b = null, bd = maxD; for (const o of ice) { if (o.fall >= 0 || o.p[1] < -10.2) continue; const d = Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) - o.s * 0.3 + (o.giant ? -0.6 : 0); if (d < bd) { bd = d; b = o; } } return b; }
function updateHero(t, dt, auto) {
  const h = hero, sp = h.inWater ? T.wade : (h.raw.n || h.candy.n ? T.walkCarry : T.walk);
  let moving = false;
  const p0 = [...h.p];
  if (G.ended) { /* 站着 */ }
  else if (input.active) {
    const l = Math.hypot(input.vx, input.vz);
    if (l > 0.05) { const vx = input.vx / l * sp * Math.min(1, l), vz = input.vz / l * sp * Math.min(1, l); moveChar(h, vx, vz, dt); h.heading += wrapA(Math.atan2(vx, vz) - h.heading) * Math.min(1, dt * 14); }
  } else if (auto && G.target) {
    const tg = G.target;
    if (tg.kind === 'ice' && h.inWater) {   // 在河里：朝最近的冰走过去，进了锤环就站着让锤子砸
      const o = nearestIce(h.p); if (o) { const R = T.ringR[G.lv], d = dist(h.p, o.p); if (d > R + o.s * 0.2) steer(h, [o.p[0], Math.min(o.p[1], L.walk.river[3])], sp, dt, 0.2); else h.heading += wrapA(Math.atan2(o.p[0] - h.p[0], o.p[1] - h.p[1]) - h.heading) * Math.min(1, dt * 4); }
    } else steer(h, tg.p, sp, dt, tg.r || 0.15);
  }
  h.vel = [(h.p[0] - p0[0]) / dt, (h.p[1] - p0[1]) / dt]; moving = Math.hypot(...h.vel) > 0.3;
  if (moving && !input.active) h.heading += wrapA(Math.atan2(h.vel[0], h.vel[1]) - h.heading) * Math.min(1, dt * 12);
  // 下河 / 上岸
  const was = h.inWater; h.inWater = inRiver(h.p);
  if (h.inWater && !was) { splash(h.p, t, 1.8); play('wet', { vol: 0.7 }); h.wadeT = t; report(2004); }
  if (!h.inWater && was) { splash(h.p, t, 1.2); play('wet', { vol: 0.4 }); }
  const tx = -h.vel[0] * 0.06, tz = -h.vel[1] * 0.06;
  h.sway[0] += (tx - h.sway[0]) * Math.min(1, dt * 6); h.sway[1] += (tz - h.sway[1]) * Math.min(1, dt * 6);
  h.c.play(moving ? 'run' : 'idle', 0.15, moving ? 1.1 : 1);
  const y = h.inWater ? HERO_WADE : 0;
  h.c.obj.position.set(h.p[0], lerp(h.c.obj.position.y, y, Math.min(1, dt * 10)), h.p[1]); h.c.obj.rotation.y = h.heading; h.c.update(dt);
  // 锤环：下了河就弹出来转（源工程：3 把锤 → 6 → 8），碰到冰就砸
  const cap = heroCap(), n = T.hammers[G.lv], R = T.ringR[G.lv];
  h.show += ((h.inWater && !G.ended ? 1 : 0) - h.show) * Math.min(1, dt * 7);
  h.ang += dt * Math.PI * 2 * T.spin * (0.3 + 0.7 * h.show);
  for (let i = 0; i < 8; i++) h.flash[i] = Math.max(0, h.flash[i] - dt / 0.15);
  drawHammers([h.p[0], 0.35, h.p[1]], n, R, h.ang, h.show, h.flash, t);
  if (h.inWater && h.show > 0.6 && !G.ended) {
    const full = h.raw.n >= cap.raw || h.candy.n > 0;   // 背满了（或背着成品）：锤子照转照砸，冰只裂不碎
    if (t > (h.nx.spinS || 0)) { play('swing', { vol: 0.22 }); h.nx.spinS = t + 0.38; }
    swing(h, t, n, R, !full);
    if (h.raw.n >= cap.raw) markFull(t);
  }
  // 交生串：一根根飞进锅里
  if (h.raw.n && dist(h.p, L.drop) < 0.85 && t >= (h.nx.drop || 0) && potQ.length < 30 && strawFree() > potQ.length) {
    const it = h.raw.pop(); h.nx.drop = t + T.dropDt; h.actT = t;
    potQ.push({ it, t0: t + 0.32 }); it.goto(() => [L.pot[0] + (hash(it.p[0]) - 0.5) * 0.25, L.pot[1] + 0.25, L.pot[2], 0.6, 0, -1.2], 0.32, 1.2, () => play('drop', { vol: 0.3, gap: 0.05 }));
  } else if (h.raw.n && dist(h.p, L.drop) < 0.85 && t >= (h.nx.drop || 0)) {
    // 草把子被帮手插满了、锅里不收：背上的生串卸到旁边的生串堆上（不然背着生串拿不了成品，主角卡死在地贴上），堆里的以后照样自动进锅
    pile.add(h.raw.pop(), 0.3, 1.0, () => play('drop', { vol: 0.25, gap: 0.05 })); h.nx.drop = t + T.dropDt; h.actT = t;
  }
  // 拿成品（背着生串的时候拿不了）
  if (!h.raw.n && dist(h.p, L.pick) < 0.85 && h.candy.n < cap.candy && t >= (h.nx.pick || 0)) {
    const s = topStraw();
    if (s) { const it = s.it; s.it = null; h.candy.add(it, 0.28, 0.9); h.nx.pick = t + T.pickDt; h.actT = t; play('pop', { vol: 0.4, gap: 0.05 }); if (h.candy.n >= cap.candy) markFull(t); }
  }
  // 柜台后的绿框：送货
  const atDeliver = inDeliver(h.p);
  decals.deliver.set(atDeliver ? P.decalOn : P.decalOff);
  if (atDeliver) serveFrom(h, t);
  // 收钱
  if (inCash(h.p) && cashPile.n && t >= (h.nx.cash || 0)) { const b = cashPile.items[cashPile.n - 1]; if (!b.fly) { cashPile.pop(); h.cash.add(b, 0.26, 1.1); h.nx.cash = t + T.cashDt; h.actT = t; play('coinPick', { vol: 0.4, gap: 0.05 }); } }
  // 付钱
  for (const id of ORDER) {
    const tl = tiles[id]; tl.on = false;
    if (!tl.visible || tl.done) continue;
    const on = dist(h.p, tl.c) < 0.8; tl.on = on && h.cash.n > 0;
    if (on && !G.ended && h.cash.n && t >= (h.nx.pay || 0) && tl.left > 0) {
      const it = h.cash.pop(); tl.left -= T.billVal; h.nx.pay = t + T.payDt; h.actT = t;
      it.goto(() => [tl.c[0], 0.08, tl.c[1], 0], 0.32, 1.0, (x) => { x.kill(); });
      play('pay', { vol: 0.5, gap: 0.035 });
      if (tl.left <= 0) unlock(id, t);
    }
  }
  // 站在功能区里、东西还在来（冰在砸、锅里在蘸、顾客在走过来、钱在落）：等货也算在干活，main.js 不把这段当成停手
  h.wait = !G.ended && ((h.inWater && h.raw.n < cap.raw && !h.candy.n)
    || (!h.raw.n && dist(h.p, L.pick) < 0.85 && h.candy.n < cap.candy && (potQ.length > 0 || pile.n > 0))
    || (atDeliver && h.candy.n > 0)
    || (inCash(h.p) && cashPile.items.some((b) => b.fly)));
}
function markFull(t) { if (t - hero.full > 1.6) { hero.full = t; play('warn', { vol: 0.4 }); } }
const strawFree = () => { let n = 0; for (const s of straw) if (!s.it) n++; return n; };
const strawN = () => T.strawCap - strawFree();
function topStraw() { for (let k = straw.length - 1; k >= 0; k--) if (straw[k].it && !straw[k].it.fly) return straw[k]; return null; }
// 帮手的生串堆：锅里有空就一根根飞进锅（和主角交串一样排队蘸糖）
function updatePile(t) {
  if (!pile.n || t < (G.nxPile || 0) || potQ.length >= 30 || strawFree() <= potQ.length) return;
  const it = pile.pop(); G.nxPile = t + T.pileDt;   // 最上面那根还在飞过来也直接改道进锅
  potQ.push({ it, t0: t + 0.34 }); it.goto(() => [L.pot[0] + (hash(it.p[0]) - 0.5) * 0.25, L.pot[1] + 0.25, L.pot[2], 0.6, 0, -1.2], 0.34, 0.9, () => play('drop', { vol: 0.2, gap: 0.06 }));
}
// ------------------------------------------------------------------ 帮手：从帮手地块走下河，各守一段河，找离自己那段近的冰、走过去站着让锤环砸
function spawnHelper(i, t) {
  const c = preHelpers[i] || makeChar(P.hero, { kind: 'helper', tex: P.heroTex, yaw: CHAR_YAW });   // 和主角同一个模型，蓝棉袄换成棕色（chars.js 的 brownCoat）；建场时建好的
  c.obj.visible = true;
  // 主角站在地块上付钱、付完往河里走：帮手在地块靠营地那边（+x）左右分开冒出来，不挡主角下河的路
  const tl = tiles.help, p = [tl.c[0] + 0.95, tl.c[1] + (T.helpers > 1 ? (i ? 0.8 : -0.8) : 0.75)];
  const e = { c, i, p, vel: [0, 0], heading: -Math.PI / 2, inWater: false, show: 0, ang: i * 1.3, flash: new Array(8).fill(0), nx: {}, actT: -9, home: L.helpHome[i % L.helpHome.length], ice: null, born: t };
  c.obj.position.set(p[0], 0, p[1]); c.obj.rotation.y = e.heading; c.play('idle'); scene.add(c.obj);
  puff([p[0], 0.6, p[1]], t, 0.9); emo.push({ kind: 'smile1', p: [p[0], 2.1, p[1]], t0: t + 0.1, dur: 1.1 });
  helpers.push(e);
}
function helperIce(e) {
  let best = null, bs = Infinity;
  for (const o of ice) {
    if (o.fall >= 0 || o.p[1] < -10.2 || o.p[1] > L.walk.river[3] + 0.6) continue;
    if (helpers.some((q) => q !== e && q.ice === o)) continue;   // 别的帮手在砸的不抢
    if (dist(o.p, e.home) > T.helpReach) continue;   // 只守自己那一段：漂过别处的冰放过去，河口和坝前才有冰
    if (hero.inWater && dist(o.p, hero.p) < T.ringR[G.lv] + 1.8) continue;   // 主角锤环附近的留给主角
    const sc = dist(o.p, e.home) * 0.7 + dist(o.p, e.p) * 0.5 + (o.giant ? -0.8 : 0);
    if (sc < bs) { bs = sc; best = o; }
  }
  return best;
}
function updateHelpers(t, dt) {
  for (const e of helpers) {
    const p0 = [...e.p], sp = e.inWater ? T.helpWade : T.walk * 0.9;
    if (!G.ended && !G.dam && t - e.born > 0.55) {   // 先站一下（冒笑脸）再下河；坝建好了就停手，让冰都漂到坝前堆起来
      let tgt = e.inWater ? null : [L.walk.river[1] - 0.6, e.home[1]];
      if (e.inWater) {
        const o = helperIce(e); e.ice = o;
        if (o) { if (dist(e.p, o.p) > T.helpR + o.s * 0.2) tgt = [o.p[0], Math.min(o.p[1], L.walk.river[3])]; else e.heading += wrapA(Math.atan2(o.p[0] - e.p[0], o.p[1] - e.p[1]) - e.heading) * Math.min(1, dt * 4); }
        else if (dist(e.p, e.home) > 0.4) tgt = e.home;
      }
      if (tgt) steer(e, tgt, sp, dt, 0.2);
      // 河里别和主角、别的帮手挤在一起（锤环会叠成一团）：离得比两圈锤环半径加起来还近就往外让
      if (e.inWater) for (const q of rigs()) {
        if (q === e || !q.inWater) continue;
        const m = q === hero ? 2.9 : 2.5, dx = e.p[0] - q.p[0], dz = e.p[1] - q.p[1], d = Math.hypot(dx, dz);
        if (d < m) { const ux = d > 1e-3 ? dx / d : 0, uz = d > 1e-3 ? dz / d : 1, k = Math.min(1, dt * 5) * (m - d) / dt; moveChar(e, ux * k, uz * k, dt); }
      }
    }
    e.vel = [(e.p[0] - p0[0]) / dt, (e.p[1] - p0[1]) / dt]; const moving = Math.hypot(...e.vel) > 0.3;
    if (moving) e.heading += wrapA(Math.atan2(e.vel[0], e.vel[1]) - e.heading) * Math.min(1, dt * 10);
    const was = e.inWater; e.inWater = inRiver(e.p);
    if (e.inWater && !was) { splash(e.p, t, 1.5); play('wet', { vol: 0.35, gap: 0.2 }); }
    e.c.play(moving ? 'run' : 'idle', 0.15, moving ? 1.0 : 1);   // 主角的模型只有 idle / run / walk
    e.c.obj.rotation.y = e.heading;
    e.c.obj.position.set(e.p[0], lerp(e.c.obj.position.y, e.inWater ? HERO_WADE : 0, Math.min(1, dt * 10)), e.p[1]); e.c.update(dt);
    e.show += ((e.inWater && !G.ended && !G.dam ? 1 : 0) - e.show) * Math.min(1, dt * 7);
    e.ang += dt * Math.PI * 2 * T.spin * (0.3 + 0.7 * e.show);
    for (let i = 0; i < 8; i++) e.flash[i] = Math.max(0, e.flash[i] - dt / 0.15);
    drawHammers([e.p[0], 0.35, e.p[1]], T.helpHam[G.lv], T.helpR, e.ang, e.show, e.flash, t);
    if (e.inWater && e.show > 0.6 && !G.ended && !G.dam) swing(e, t, T.helpHam[G.lv], T.helpR, pile.n < T.pileCap, 0.5, T.helpRate);
  }
}
// 锅：串在糖浆里蘸一下，变成成品，插到草把子上
function updatePot(t) {
  for (let i = potQ.length - 1; i >= 0; i--) {
    const q = potQ[i]; if (t < q.t0 + T.dipDt * 2.5) continue;
    potQ.splice(i, 1);
    const s = straw.find((x) => !x.it); q.it.kill(); if (!s) continue;
    const c = new Item('candy', [L.pot[0], L.pot[1] + 0.2, L.pot[2]], { pop: true }); s.it = c;
    c.goto(() => [s.p[0], s.p[1], s.p[2], s.ry, 0, s.rz], 0.35, 0.9, () => play('tick', { vol: 0.3, gap: 0.06 }));
    puff([L.pot[0], L.pot[1] + 0.3, L.pot[2]], t, 0.5);
    play('brewA', { vol: 0.25, gap: 0.3 });
  }
}
// 把背上的成品送给排队的人：串越过柜台飞到人手里
function serveFrom(e, t) {
  if (!e.candy.n || t < (e.nx.serve || 0)) return;
  const cu = waitingSlot();
  if (!cu) {   // 排队的都拿着了：飞给后面的人群
    const j = nearCrowd(t); if (j < 0) return;
    const it = e.candy.pop(); e.nx.serve = t + T.serveDt; e.actT = t; const hd = crowd.heads[j];
    it.goto(() => [hd[0], hd[1] + 0.25, hd[2], Math.PI / 2, 0, 1.25], 0.5, 1.8, () => { payCash([hd[0], hd[2]], t); crowdAct(j, 'cheer', G.t); play('box', { vol: 0.25, gap: 0.09 }); });
    rain.push({ j, it, t0: t + 0.5 }); emo.push({ kind: hash(t * 7) < 0.6 ? 'smile1' : 'heart1', p: [hd[0], hd[1] + 0.8, hd[2]], t0: t + 0.5, dur: 1.2 });
    play('whoosh', { vol: 0.3, gap: 0.1 }); return;
  }
  const it = e.candy.pop(); cu.inFly++; e.nx.serve = t + T.serveDt; e.actT = t;
  const k = cu.hand.length; cu.hand.push(it);
  it.goto(handSlot(cu, k), 0.42, 1.5, () => { cu.inFly--; cu.got++; cu.lastGot = t; payCash(cu.p, t); play('box', { vol: 0.3, gap: 0.09 }); });
  play('whoosh', { vol: 0.3, gap: 0.1 });
}

// ------------------------------------------------------------------ 解锁
function unlock(id, t) {
  const tl = tiles[id]; tl.done = true; G.unlocked[id] = t; console.log('[flow] unlock ' + id + ' t=' + t.toFixed(1) + ' served=' + G.served); flash(tl.c, t); play('bell', { vol: 0.8 }); play('full', { vol: 0.5 });
  report({ ham1: 1008, help: 1009, ham2: 1009, dam: 1010 }[id]); report({ ham1: 2006, help: 2009, ham2: 2007, dam: 2008 }[id]);   // 解锁打点只有 1008–1010 三个：第二次锤子升级和帮手共用 1009（只报得出第一次）
  const nxt = ORDER[ORDER.indexOf(id) + 1]; if (nxt) tiles[nxt].showAt = t + 0.7;
  if (id === 'ham1') G.lv = 1;
  if (id === 'help') { G.help = true; for (let i = 0; i < T.helpers; i++) spawnHelper(i, t); }
  if (id === 'ham2') G.lv = 2;
  if (id === 'dam') {
    G.dam = true; dam.t0 = t;
    const x0 = -11.3, x1 = -4.85, N = 13;
    for (let i = 0; i < N; i++) { const m = makeDamPost(); m.position.set(lerp(x0, x1, (i + 0.5) / N), -3, L.river.damZ); m.userData.t0 = t + 0.25 + i * 0.12; m.visible = false; dam.posts.push(m); }
    G.endAt = t + T.endAfter;
  }
}
function updateDam(t) {
  for (const m of dam.posts) {
    const e = t - m.userData.t0; if (e < 0) continue;
    if (!m.visible) { m.visible = true; splash([m.position.x, m.position.z], t, 1.2); play('wood', { vol: 0.5, gap: 0.05 }); }
    m.position.y = lerp(-2.4, -1.05, backOut(e / 0.35));
  }
}

// ------------------------------------------------------------------ 自动玩 / 引导的目标（手上有什么先交什么，钱够就去买地块）
function nextTile() { for (const id of ORDER) { const tl = tiles[id]; if (tl.visible && !tl.done) return tl; } return null; }
const DELIVER_C = [(L.deliver[0] + L.deliver[1]) / 2, (L.deliver[2] + L.deliver[3]) / 2 + 0.1];
const CASH_C = [(L.cash[0] + L.cash[1]) / 2 - 0.2, L.cash[3] + 0.1];   // 收钱站的点：停下的半径 0.15 以内都要落在 inCash 里（原来 +0.25、半径 0.3，斜着走过来会停在区外 2 厘米、永远收不到钱）
export function chooseTarget() {
  const h = hero, cap = heroCap(), tl = nextTile(), money = h.cash.n * T.billVal;
  if (G.ended) return null;
  if (tl && money >= tl.left) return { kind: 'tile', p: tl.c, r: 0.15 };
  if (h.raw.n) {
    const enough = tl && money + (cashPile.n + (h.raw.n + pile.n + strawN()) * T.candyPrice / T.billVal) * T.billVal >= tl.left + T.candyPrice * 2;   // 背的串卖了就够买下一个地块：不用砸满再回（帮手的生串堆、草把子上的也算）
    if (h.inWater && h.raw.n < cap.raw && !enough) return { kind: 'ice', p: [h.p[0], h.p[1]], y: WATER_Y, r: 9 };
    return { kind: 'drop', p: L.drop, r: 0.2 };
  }
  if (h.candy.n) {
    const atD = inDeliver(h.p), atPick = dist(h.p, L.pick) < 0.85;
    if (atD) return { kind: 'deliver', p: DELIVER_C, r: 0.3 };   // 到了柜台就送完再走
    if (h.candy.n >= cap.candy || (!strawN() && !(atPick && potQ.length))) return { kind: 'deliver', p: DELIVER_C, r: 0.3 };
    return { kind: 'pick', p: L.pick, r: 0.2 };
  }
  if (cashPile.n && tl && money + cashPile.n * T.billVal >= tl.left) return { kind: 'cash', p: CASH_C, r: 0.15 };
  if (strawN() || potQ.length || pile.n) return { kind: 'pick', p: L.pick, r: 0.2 };
  if (cashPile.n) return { kind: 'cash', p: CASH_C, r: 0.15 };
  return { kind: 'ice', p: RIVER_IN, y: WATER_Y, r: 0.6 };   // 固定的下河点，引导圈不跟着冰跳；下了河再去追冰
}

// ------------------------------------------------------------------ 每帧
export function update(t, dt, auto) {
  G.t = t;
  for (const id of ORDER) { const tl = tiles[id]; if (tl.showAt !== undefined && t >= tl.showAt && !tl.visible) { tl.show(t); play('pop', { vol: 0.6 }); } tl.update(t); }
  G.target = chooseTarget();
  if (query.log && G.target && G.target.kind !== G.lastK) { G.lastK = G.target.kind; console.log('[tgt] t=' + t.toFixed(1) + ' ' + G.target.kind + ' raw=' + hero.raw.n + ' candy=' + hero.candy.n + ' cash=' + hero.cash.n + ' straw=' + strawN() + ' pot=' + potQ.length + ' pile=' + cashPile.n + ' ice=' + ice.length); }   // ?log=1：每次换目标打一行（调数值看时间花在哪）
  beginHammers();
  updateHero(t, dt, auto);
  updateHelpers(t, dt);
  endHammers();
  updatePile(t);
  updatePot(t);
  updateIce(t, dt);
  updateShards(t, dt);
  updateCustomers(t, dt); updateLeavers(t, dt); updateRain(t);
  if (!G.help) for (const c of preHelpers) c.obj.visible = false;   // 编译过了，出场前不画
  updateCrowd(t, null, camera);
  updateDam(t);
  updateItems(t);
  updateFx(t);
  decals.drop.update(dt, dist(hero.p, L.drop) < 0.85 && hero.raw.n > 0);
  zones.drop.update(t, dt, hero.raw.n > 0, dist(hero.p, L.drop) < 0.85 && hero.raw.n > 0, G.target && G.target.kind === 'drop');
  zones.pick.update(t, dt, strawN() > 0 || hero.candy.n > 0 || potQ.length > 0, dist(hero.p, L.pick) < 0.85 && strawN() > 0 && !hero.raw.n, G.target && G.target.kind === 'pick');
  const tg = G.target;
  updateTarget(t, dt, tg && tg.kind !== 'ice' ? { ...tg, y: yOf(tg.p[0], tg.p[1]) } : tg && !hero.inWater ? { ...tg, kind: 'ice', y: WATER_Y } : null, hero.p);
  const pts = tg ? [hero.p, ...route(hero.p, tg.p)] : null;
  updatePath(t, dt, pts, yOf, !!tg && !(tg.kind === 'ice' && hero.inWater) && !G.ended);
  for (let i = emo.length - 1; i >= 0; i--) if (t > emo[i].t0 + emo[i].dur) emo.splice(i, 1);
}
export const state = () => ({ hero, helpers, pile, front, crowd, tiles, cashPile, ice, straw, potQ, items });
// 玩家站在功能区干活（刚拿 / 放 / 付过东西，或者在等货）：main.js 拿它推迟「停手 2.5 秒自动玩」。等货最多算 T.busyWait 秒，站着不动等不来就照常接手
export function busy(t) { const h = hero; return !G.ended && (t - h.actT < T.busyGap || (h.wait && t - h.actT < T.busyWait)); }
// 买下坝以后镜头转去河口，看 13 根木桩一根根冒出来、冰堆在坝前（成片 59–62 秒那一段）
export function heroFocus() { if (G.dam && G.t - dam.t0 > 0.3) return [-7.4, 0.2, 1.6]; return [hero.p[0], hero.inWater ? 0.2 : 0.6, hero.p[1]]; }
