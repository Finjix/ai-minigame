// 玩法（照成片的因果链改成能玩的）：
//   生火：背着柴站到生火地贴上，柴一捆捆飞进地贴（36），4 口砂锅点着；后来再投 84，8 口全开
//   出肉：点着的灶每隔一会儿出一块东坡肉，顺着灶前的出肉带滑到中间、溜进大托盘里堆起来
//   打包：主角站到托盘东边，肉一块块飞到背上摞起来；走到打包机东侧的白框，肉飞进料斗，打包机一盒盒扎好绳、落到出货台上码成塔
//   卖货：站到出货台边把礼盒拿到背上，走到柜台后面，礼盒越过柜台飞到排队的人手里，拿到的人冒笑脸、把金块扔到收金垫上
//   收金：走到收金垫边，金块飞到背上摞起来；投进砍树机地贴（44）：砍树机升级，柴从出柴口一捆捆吐到柴堆上
//   传送带：投 58 捆柴，托盘里的肉自己沿传送带进打包机，主角只管搬礼盒
//   雇人：投 126 金块，帮手出来帮着把礼盒搬到柜台。买完结束
//   有食堂版：拿到礼盒的人去西边避难所食堂，门口排队、进去坐下吃；无食堂版：拿到就往东南走开
import * as THREE from 'three';
import { L, T, ORDER, SHOW0, NOHALL, CHAR_YAW } from './config.js';
import { scene, camera, setPatch } from './world.js';
import { Item, Stack, items, updateItems, SIZE } from './items.js';
import { makeChar } from './chars.js';
import { buildCrowd, updateCrowd, crowdAct, crowd } from './crowd.js';
import { Tile, Zone, StandBox, flash, puff, updateFx, updateTarget, updatePath } from './fx.js';
import { play } from '../../../shared/playable/audio.js';
import { report, query } from '../../../shared/playable/platform.js';
import { dist, clamp01, lerp, hash, inRect, wrapA, smooth } from '../../../shared/playable/util.js';

export const G = { t: 0, ended: false, endAt: Infinity, unlocked: {}, served: 0, mill: false, conv: false, help: false, firstServe: false };
const fwdOf = (h) => [Math.sin(h), Math.cos(h)];
export const yOf = () => 0;

let P = null, hero;
const tiles = {};
const front = [], leavers = [], diners = [];
const stoves = [];
let tray = null, out = null, goldPile = null, woodPile = null;
const packQ = [];            // 进了料斗、等着打包的肉（到了料斗才算）
let packIn = 0;              // 在飞向料斗路上的
const fires = [];
let zones = {}, frames = {};
const helpers = [], preHelpers = [];
export const emo = [];       // 头顶表情（UI 层画）：{ kind, p:[x,y,z], t0, dur }
const seatOcc = L.hall.seats.map(() => null);

// ------------------------------------------------------------------ 槽位堆：一组固定的位置（托盘里的堆位、出货台的塔、收金垫、柴堆），东西按顺序放、从最后放的拿
class Pile {
  constructor(slots) { this.slots = slots; this.items = new Array(slots.length).fill(null); this.n = 0; this.inbound = 0; }
  free() { return this.slots.length - this.n - this.inbound; }
  add(it, dur, h, onArrive) {   // 放到第一个空位（飞过去）
    const k = this.items.indexOf(null); if (k < 0) { it.kill(); return null; }
    this.items[k] = it; this.n++; const s = this.slots[k];
    it.goto(() => s, dur, h, onArrive); return it;
  }
  top() { for (let k = this.items.length - 1; k >= 0; k--) { const it = this.items[k]; if (it && !it.fly) return k; } return -1; }
  take() { const k = this.top(); if (k < 0) return null; const it = this.items[k]; this.items[k] = null; this.n--; return it; }
}

// ------------------------------------------------------------------ 建场
export function build(protos, tex) {
  P = protos;
  hero = { c: makeChar(P.hero, { kind: 'hero', tex: P.heroTex, yaw: CHAR_YAW }), p: [...L.start], vel: [0, 0], heading: Math.PI * 1.05, sway: [0, 0], nx: {}, full: -9, actT: -9, wait: false };
  hero.c.play('idle'); scene.add(hero.c.obj);
  // 背上：柴 / 肉 / 礼盒一样一摞（同时只背一样），金块另一摞在它后面
  const back = (d, y) => () => { const f = fwdOf(hero.heading); return [hero.p[0] - f[0] * d, y, hero.p[1] - f[1] * d, hero.heading]; };
  hero.wood = new Stack(back(0.42, 0.62), SIZE.wood.h * 0.86, { sway: hero.sway });
  hero.raw = new Stack(back(0.44, 0.78), SIZE.raw.h * 0.98, { sway: hero.sway });
  hero.fin = new Stack(back(0.45, 0.8), SIZE.fin.h * 0.98, { sway: hero.sway });
  hero.gold = new Stack(() => { const f = fwdOf(hero.heading), d = 0.4 + (hero.wood.n || hero.raw.n || hero.fin.n ? 0.58 : 0); return [hero.p[0] - f[0] * d, 0.6, hero.p[1] - f[1] * d, hero.heading]; }, SIZE.gold.h * 1.02, { sway: hero.sway });
  for (let i = 0; i < T.wood0; i++) hero.wood.put(new Item('wood', [hero.p[0], 1, hero.p[1]]));
  // 灶
  L.stoves.forEach((s, i) => stoves.push({ i, x: s[0], z: s[1], lit: false, next: 0, litT: -9 }));
  // 托盘里的堆位：六边形格一层层往上收，越堆越像一座小山（源工程 TRAY_SLOTS），让开传送带的下端
  const ts = [], sp = 0.54;
  for (let Ly = 0; Ly < 5; Ly++) {
    const R = 1.7 - 0.36 * Ly, off = Ly & 1 ? sp / 2 : 0;
    for (let iz = -6; iz <= 6; iz++) for (let ix = -6; ix <= 6; ix++) {
      const x = ix * sp + (iz & 1 ? sp / 2 : 0) + off, z = iz * sp * 0.866 + off * 0.58;
      if (Math.hypot(x, z) > R) continue;
      const wx = L.tray.x + x, wz = L.tray.z + z;
      ts.push({ s: [wx, L.tray.y + 0.22 + Ly * 0.36, wz, hash(ts.length * 3.7) * 6.28], k: Math.hypot(x, z) * 0.6 + Ly * 1.2 });
    }
  }
  ts.sort((a, b) => a.k - b.k); tray = new Pile(ts.slice(0, T.trayCap).map((x) => x.s));
  // 出货台：2 × 2 一层，往上码成塔（成片后半段出货台上的礼盒塔）
  const os = []; for (let k = 0; k < T.outCap; k++) { const c = k % 4, l = Math.floor(k / 4); os.push([L.out[0] + (c & 1 ? 0.28 : -0.28), 0.98 + l * SIZE.fin.h, L.out[1] + (c & 2 ? 0.28 : -0.28), 0.1]); }
  out = new Pile(os);
  // 收金垫：每层 2 × 3 根，一层横一层竖，十字交叉码成金砖垛
  const gs = []; for (let k = 0; k < 240; k++) { const c = k % 6, l = Math.floor(k / 6), rot = l & 1, a = (c % 3 - 1) * 0.25, b = (Math.floor(c / 3) - 0.5) * 0.5; gs.push([L.pay[0] + (rot ? b : a), 0.05 + l * SIZE.gold.h, L.pay[1] + (rot ? a : b), rot ? Math.PI / 2 : 0]); }
  goldPile = new Pile(gs);
  // 出柴堆：2 × 3 根一层横着码，往上摞（成片里是矮矮一大堆）
  const ws = []; for (let k = 0; k < T.millCap; k++) { const c = k % 6, l = Math.floor(k / 6); ws.push([L.millPile[0] + (c % 2 - 0.5) * 0.5, 0.02 + l * SIZE.wood.h * 0.9, L.millPile[1] + (Math.floor(c / 2) - 1) * 0.42, Math.PI / 2 + (hash(k) - 0.5) * 0.2]); }
  woodPile = new Pile(ws);
  // 地块
  for (const id of ORDER) { const d = L.pads[id]; tiles[id] = new Tile(id, d.c, d.price, tex.tile[d.tex]); }
  for (const id of SHOW0) tiles[id].show(0);
  // 站位提示：倒肉的白框、柜台后的白框，取肉 / 取礼盒 / 收金 / 取柴的虚线圈
  const fr = (c, w, d) => [c[0] - w / 2, c[0] + w / 2, c[1] - d / 2, c[1] + d / 2];
  frames.dump = new StandBox(fr(L.dump, 1.1, 1.1));
  frames.serve = new StandBox(fr(L.serve, 1.3, 0.75));
  zones.tray = new Zone(L.trayPick, 0.75); zones.pick = new Zone(L.pick, 0.72); zones.pay = new Zone(L.paySpot, 0.72); zones.mill = new Zone(L.millPick, 0.72);
  // 柜台前第一排 7 个人 + 后面一大片人群
  for (let i = 0; i < L.front.length; i++) front.push(newCustomer(i, 0, true));
  const qSkip = (x, z) => (z < 2.0 && x > -2.4 && x < 2.6) || (!NOHALL && z < 2.5 && x < -2.6 && x > -7.2);
  buildCrowd(P.crowd, P.crowdTex, L.crowd, qSkip);
  // 有食堂版：开场食堂门口已经排着 3 个端着礼盒的人、屋里坐了 6 个（成片开场就是热闹的）
  if (!NOHALL) for (let k = 0; k < 6; k++) seatDiner(k * 2 + (k & 1), 0, true);
  // 帮手先建好放在镜头外：main.js 建场后 renderer.compile 会把它的着色器一起编好
  const hc = makeChar(P.hero, { kind: 'helper', tex: P.heroTex, yaw: CHAR_YAW }); hc.obj.position.set(0, -40, 0); hc.play('idle'); scene.add(hc.obj); preHelpers.push(hc);
  // 灶火：点着的灶炉口一团暖光（加色），一闪一闪
  for (const s of stoves) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: P.glowTex, color: 0xff9a40, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
    m.position.set(s.x, 0.55 + 0.205, s.z + 0.44); m.scale.setScalar(0.62); m.renderOrder = 6; scene.add(m); fires.push(m);   // 火窗中心：炉台 0.55 + 灶口 0.205、前脸 z +0.41（源工程 world.js MOUTH）
  }
  buildBanner(P.bannerTex);
}
// 灶后红底「砂锅东坡肉」横幅（源工程 world.js：两根木杆撑着，不受光）
function buildBanner(tex) {
  if (!tex) return;
  const B = L.banner, w = B.x1 - B.x0 - 0.12, g = new THREE.PlaneGeometry(w, B.h, 24, 2), pa = g.attributes.position;
  for (let i = 0; i < pa.count; i++) { const u = pa.getX(i) / w + 0.5; pa.setZ(i, 0.04 * Math.sin(Math.PI * u) + 0.012 * Math.sin(6.283 * 2.5 * u + 0.7)); }
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.needsUpdate = true;
  const cloth = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false }));
  cloth.position.set((B.x0 + B.x1) / 2, B.y0 + B.h / 2, B.z); scene.add(cloth);
  const PH = B.y0 + B.h + 0.22, wm = new THREE.MeshLambertMaterial({ color: 0x4a3a2c });
  for (const x of [B.x0, B.x1]) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, PH, 8), wm); pl.position.set(x, PH / 2, B.z - 0.02); scene.add(pl); }
}

// ------------------------------------------------------------------ 灶、出肉带、托盘
function updateStoves(t) {
  for (const s of stoves) {
    const f = fires[s.i], on = s.lit ? clamp01((t - s.litT) / 0.5) : 0;
    f.material.opacity = on * (0.55 + 0.25 * Math.sin(t * 13 + s.i * 2.1) + 0.12 * Math.sin(t * 29 + s.i));
    f.scale.setScalar(0.56 + 0.07 * Math.sin(t * 7 + s.i));
    if (!s.lit || t < s.next) continue;
    if (tray.free() <= 0) { s.next = t + 0.3; s.full = true; continue; }
    s.full = false; s.prev = t; s.next = t + T.cook * (0.85 + 0.3 * hash(t * 3.1 + s.i));   // prev / next：进度环（detail.js）读一圈
    const it = new Item('raw', [s.x, 0.95, s.z], { pop: true, ry: hash(t + s.i) * 6.28 }); tray.inbound++;
    if (hash(t * 1.7 + s.i) < 0.35) puff([s.x, 1.35, s.z], t, 0.5);
    // 锅里蹦出来 → 落到出肉带上 → 沿带子滑到中间 → 顺着中间那段滑下来 → 溜进托盘
    const y = L.line.y, cx = L.line.cx, z0 = L.line.z;
    it.goto(() => [s.x, y, z0, it.ry], 0.32, 0.55, () => it.goto(() => [cx, y, z0, it.ry], Math.abs(s.x - cx) / 1.8, 0, () => it.goto(() => [cx, y - 0.08, L.line.endZ, it.ry], 0.45, 0, () => { tray.inbound--; tray.add(it, 0.42, 0.55, () => play('meatPlop', { vol: 0.22, gap: 0.12 })); })));
  }
}
function light(ids, t) {
  for (const i of ids) { const s = stoves[i]; s.lit = true; s.litT = t + 0.15 * (i % 4); s.prev = s.litT; s.next = s.litT + 0.6 + 0.2 * (i % 4); puff([s.x, 0.9, s.z + 0.2], s.litT, 0.8); }
  play('fire', { vol: 0.5 });
}
// 传送带建好以后：托盘里最上面的肉一块块沿传送带送进料斗
function updateConv(t) {
  if (!G.conv || t < (G.nxConv || 0) || packQ.length + packIn >= 14) return;
  const k = tray.top(); if (k < 0) return;
  const it = tray.take(); G.nxConv = t + T.convDt; packIn++;
  const [a, b] = L.conv;
  it.goto(() => [a[0], 0.72, a[1], 0], 0.3, 0.45, () => it.goto(() => [b[0], 1.12, b[1] - 0.05, 0], 1.0, 0, () => it.goto(() => [L.hopper[0], L.hopper[1], L.hopper[2], 0], 0.18, 0.2, () => { packIn--; it.kill(); packQ.push(t); play('dump', { vol: 0.15, gap: 0.2 }); })));
}
// 打包机：料斗里有肉，每隔 packDt 扎好一盒，从出口滑到出货台上码起来
function updatePacker(t) {
  if (!packQ.length || t < (G.nxPack || 0) || out.free() <= 0) return;
  packQ.shift(); G.nxPack = t + T.packDt;
  const it = new Item('fin', [-2.9, 1.05, -2.35], { pop: true, ry: 0.1 });
  out.add(it, 0.34, 0.45, () => play('boxOut', { vol: 0.25, gap: 0.08 }));
  play('rope', { vol: 0.16, gap: 0.6 });
}

// ------------------------------------------------------------------ 顾客（柜台前第一排 7 个）
const custProto = (i) => (hash(i * 7.7 + 0.3) < 0.5 ? 0 : 1);
function newCustomer(i, t, instant = false) {
  const k = custProto(i + Math.floor(t * 10)), c = makeChar(P.cust[k], { kind: 'cust', tex: P.custTex[k], tag: k, yaw: CHAR_YAW });
  const s = L.front[i];
  const cu = { c, k, i, need: T.need[0] + Math.floor(hash(i * 7.3 + t * 3.1) * (T.need[1] - T.need[0] + 1)), got: 0, inFly: 0, state: instant ? 'wait' : 'enter', t0: t, lastGot: -9,
    p: instant ? [s[0], s[1]] : [s[0] + (hash(t + i) - 0.5) * 0.4, s[1] + 0.9], hand: [] };
  c.obj.position.set(cu.p[0], 0, cu.p[1]); c.face(Math.PI); c.play(instant ? 'idle' : 'walk'); scene.add(c.obj);
  cu.nextAct = t + 0.6 + hash(i * 2.9 + t) * 1.5;
  return cu;
}
function updateCustomers(t, dt) {
  for (let i = 0; i < front.length; i++) {
    const cu = front[i], s = L.front[i];
    if (cu.state === 'enter') {
      const k = clamp01((t - cu.t0) / 0.7); cu.p[0] = lerp(cu.p[0], s[0], Math.min(1, dt * 6)); cu.p[1] = lerp(s[1] + 0.9, s[1], smooth(k));
      if (k >= 1) { cu.state = 'wait'; cu.c.play('idle'); }
    } else if (cu.state === 'wait') {
      if (cu.got >= cu.need && cu.inFly === 0) {
        cu.state = 'done'; cu.t0 = t; G.served++; report(2003); if (!G.firstServe) { G.firstServe = true; report(2002); }
        play('sat', { vol: 0.35, gap: 0.5 }); cu.c.play(cu.c.has('cheer') ? 'cheer' : 'idle', 0.15); emo.push({ kind: 'smile', p: [cu.p[0], 2.15, cu.p[1]], t0: t, dur: 1.3 }); cheerCrowd(t);
      } else if (t >= cu.nextAct) { const w = cu.c.anim !== 'wait'; cu.c.play(w ? 'wait' : 'idle', 0.25); if (w) play('slap', { vol: 0.12, gap: 0.8 }); cu.nextAct = t + 1.6 + hash(t + i) * 1.8; }
    } else if (cu.state === 'done') {   // 拿齐了：笑一下就端着礼盒走，后面的人马上补上来
      if (t - cu.t0 > 0.65) { startLeave(cu, t); front[i] = newCustomer(i, t); continue; }
    }
    cu.c.face(Math.PI, Math.min(1, dt * 6));   // 朝柜台（−z）
    cu.c.obj.position.set(cu.p[0], 0, cu.p[1]); cu.c.update(dt);
  }
}
// 端着礼盒走：手里那几盒摞在身前
const handSlot = (cu, k) => () => { const f = fwdOf(cu.c.heading); return [cu.p[0] + f[0] * 0.38, 1.0 + k * SIZE.fin.h * 0.95 + (cu.sit ? cu.y : 0), cu.p[1] + f[1] * 0.38, cu.c.heading]; };
function startLeave(cu, t) {
  cu.state = 'leave'; cu.t0 = t; cu.c.play('walk'); cu.path = [];
  // 成片里买完的人都抱着一摞三五盒走（只是画面，不算钱）：手里不够的补上
  for (let k = cu.hand.length, n = 3 + Math.floor(hash(cu.i * 5.1 + t * 1.7) * 3); k < n; k++) { const it = new Item('fin', handSlot(cu, k)(), { pop: true }); it.stick(handSlot(cu, k)); cu.hand.push(it); }
  if (NOHALL) cu.path = [[cu.p[0] + 0.3, 1.9], ...L.away];
  else {
    // 食堂：沿柜台前走道往西，进正门，到空座坐下（座满了就从侧门出去）
    const si = seatOcc.indexOf(null);
    cu.path = [[cu.p[0], 1.85], [-2.95, 1.75], L.hall.door, L.hall.inside];
    if (si >= 0) { seatOcc[si] = cu; cu.seat = si; const st = L.hall.seats[si]; cu.path.push([st.x, st.z + (st.yaw ? 0.45 : -0.45)], [st.x, st.z]); }
    else cu.path.push([-5.8, 0.6], L.hall.side, [L.hall.side[0], 4.5]);
  }
  leavers.push(cu);
}
function updateLeavers(t, dt) {
  for (let i = leavers.length - 1; i >= 0; i--) {
    const cu = leavers[i];
    if (cu.path.length) {
      const w = cu.path[0], d = dist(cu.p, w), v = 1.7;
      if (d < 0.08) cu.path.shift();
      else { cu.p[0] += (w[0] - cu.p[0]) / d * Math.min(d, v * dt); cu.p[1] += (w[1] - cu.p[1]) / d * Math.min(d, v * dt); cu.c.face(Math.atan2(w[0] - cu.p[0], w[1] - cu.p[1]), Math.min(1, dt * 8)); }
    }
    if (!cu.path.length) {
      if (cu.seat !== undefined) { leavers.splice(i, 1); sitDown(cu, t); continue; }
      remove(cu); leavers.splice(i, 1); continue;
    }
    cu.c.obj.position.set(cu.p[0], 0, cu.p[1]); cu.c.update(dt);
  }
}
function remove(cu) { scene.remove(cu.c.obj); cu.c.dispose(); for (const it of cu.hand) it.kill(); }
// 坐下吃：人往下沉到凳面高度（腿埋进凳子、地板以下的那截被底图挡住），礼盒放到桌上的盘里，吃一阵起身从侧门出去
function sitDown(cu, t) {
  const st = L.hall.seats[cu.seat];
  cu.sit = true; cu.y = 0; cu.t0 = t; cu.eat = 7 + hash(cu.seat + t) * 4; cu.c.play('idle', 0.3);
  cu.hand.forEach((it, k) => it.goto(() => [st.plate[0] + (k - (cu.hand.length - 1) / 2) * 0.2, st.plate[1] + SIZE.fin.h * 0.5 + k * 0.02, st.plate[2], 0], 0.4, 0.3));
  diners.push(cu);
}
function seatDiner(si, t, instant) {
  const k = custProto(si * 3.1), c = makeChar(P.cust[k], { kind: 'cust', tex: P.custTex[k], tag: k, yaw: CHAR_YAW }), st = L.hall.seats[si];
  const cu = { c, k, i: -1, p: [st.x, st.z], hand: [], seat: si }; seatOcc[si] = cu; scene.add(c.obj); c.face(st.yaw);
  const it = new Item('fin', [st.plate[0], st.plate[1] + SIZE.fin.h * 0.5, st.plate[2]]); it.stick(() => [st.plate[0], st.plate[1] + SIZE.fin.h * 0.5, st.plate[2], 0]); cu.hand.push(it);
  sitDown(cu, t); cu.y = -0.4; cu.eat = 6 + hash(si) * 14;
}
function updateDiners(t, dt) {
  for (let i = diners.length - 1; i >= 0; i--) {
    const cu = diners[i], st = L.hall.seats[cu.seat], e = t - cu.t0;
    if (e < cu.eat) { cu.y = lerp(cu.y, -0.4, Math.min(1, dt * 4)); cu.c.face(st.yaw, Math.min(1, dt * 6)); }
    else {   // 吃完：站起来，盘里的收掉，从侧门出去
      if (!cu.up) { cu.up = true; for (const it of cu.hand) it.kill(); cu.hand = []; seatOcc[cu.seat] = null; cu.c.play('walk'); cu.path = [[st.x, st.z + (st.yaw ? 0.45 : -0.45)], [-6.75, 0.6], L.hall.side, [L.hall.side[0], 4.5]]; cu.sit = false; delete cu.seat; leavers.push(cu); diners.splice(i, 1); continue; }
    }
    cu.c.obj.position.set(cu.p[0], cu.y, cu.p[1]); cu.c.update(dt);
  }
}
const waitingSlot = () => { let best = null; for (const cu of front) if (cu.state === 'wait' && cu.got + cu.inFly < cu.need) { if (!best || cu.got + cu.inFly < best.got + best.inFly || (cu.got + cu.inFly === best.got + best.inFly && Math.abs(cu.p[0] - hero.p[0]) < Math.abs(best.p[0] - hero.p[0]))) best = cu; } return best; };
// 拿到一盒：金块从买的人手边扔到收金垫上码起来
function payGold(cu, t) {
  for (let k = 0; k < T.boxGold; k++) {
    if (goldPile.free() <= 0) break;
    const g = new Item('gold', [cu.p[0], 1.2, cu.p[1] - 0.2], { pop: true });
    const s0 = t + k * 0.06; g.p = [cu.p[0], 1.2, cu.p[1] - 0.2];
    goldPile.add(g, 0.55 + k * 0.05, 0.9, () => play('goldDrop', { vol: 0.18, gap: 0.06 })); void s0;
  }
}
function cheerCrowd(t) { for (let k = 0; k < 3; k++) { const j = Math.floor(hash(t * 3.7 + k * 1.3) * crowd.n); crowdAct(j, 'cheer', t + k * 0.08); } }

// ------------------------------------------------------------------ 走路和碰撞
function walkable(p, m = 0) {
  const w = L.walk; if (p[0] < w[0] + m || p[0] > w[1] - m || p[1] < w[2] + m || p[1] > w[3] - m) return false;
  for (const b of L.blocks) if (inRect(p, b, m)) return false;
  for (const c of L.circles) if (Math.hypot(p[0] - c[0], p[1] - c[1]) < c[2] + m) return false;
  return true;
}
function moveChar(e, vx, vz, dt) {
  const nx = e.p[0] + vx * dt, nz = e.p[1] + vz * dt;
  if (walkable([nx, nz])) { e.p[0] = nx; e.p[1] = nz; }
  else if (walkable([nx, e.p[1]])) e.p[0] = nx;
  else if (walkable([e.p[0], nz])) e.p[1] = nz;
}
// 绕路：挡路的矩形四角、圆周上 8 个点外扩一点当路点，在「互相看得见」的点之间找最短路
const CM = 0.4;
const segClear = (a, b) => { const n = Math.max(8, Math.ceil(dist(a, b) / 0.15)); for (let k = 1; k < n; k++) { const u = k / n; if (!walkable([lerp(a[0], b[0], u), lerp(a[1], b[1], u)], 0.22)) return false; } return true; };
let CG = null;
function cornerGraph() {
  if (CG) return CG;
  const cs = [];
  for (const b of L.blocks) for (const c of [[b[0] - CM, b[2] - CM], [b[1] + CM, b[2] - CM], [b[0] - CM, b[3] + CM], [b[1] + CM, b[3] + CM]]) if (walkable(c, 0.25)) cs.push(c);
  for (const c of L.circles) for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, r = c[2] + CM + 0.05, q = [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; if (walkable(q, 0.25)) cs.push(q); }
  const adj = cs.map(() => []);
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (segClear(cs[i], cs[j])) { const l = dist(cs[i], cs[j]); adj[i].push([j, l]); adj[j].push([i, l]); }
  return (CG = { cs, adj });
}
export function route(from, to) {
  if (segClear(from, to)) return [to];
  const { cs, adj } = cornerGraph(), n = cs.length, d = new Array(n).fill(Infinity), prev = new Array(n).fill(-1), done = new Array(n).fill(false);
  for (let i = 0; i < n; i++) if (segClear(from, cs[i])) d[i] = dist(from, cs[i]);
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
const goodsN = (h) => h.wood.n + h.raw.n + h.fin.n;
const capFin = () => (G.conv ? T.capFin2 : T.carry.fin);
const R_ = 0.85;
function updateHero(t, dt, auto) {
  const h = hero, carrying = goodsN(h) + h.gold.n > 0, sp = carrying ? T.walkCarry : T.walk;
  const p0 = [...h.p];
  if (G.ended) { /* 站着 */ }
  else if (input.active) {
    const l = Math.hypot(input.vx, input.vz);
    if (l > 0.05) { const vx = input.vx / l * sp * Math.min(1, l), vz = input.vz / l * sp * Math.min(1, l); moveChar(h, vx, vz, dt); h.heading += wrapA(Math.atan2(vx, vz) - h.heading) * Math.min(1, dt * 14); }
  } else if (auto && G.target) steer(h, G.target.p, sp, dt, G.target.r || 0.15);
  h.vel = [(h.p[0] - p0[0]) / dt, (h.p[1] - p0[1]) / dt]; const moving = Math.hypot(...h.vel) > 0.3;
  if (moving && !input.active) h.heading += wrapA(Math.atan2(h.vel[0], h.vel[1]) - h.heading) * Math.min(1, dt * 12);
  const tx = -h.vel[0] * 0.05, tz = -h.vel[1] * 0.05;
  h.sway[0] += (tx - h.sway[0]) * Math.min(1, dt * 6); h.sway[1] += (tz - h.sway[1]) * Math.min(1, dt * 6);
  h.c.play(moving ? (carrying ? 'runCarry' : 'run') : (carrying ? 'idleCarry' : 'idle'), 0.15, moving ? (carrying ? sp / 3.5 : sp / 3.24) : 1);
  h.c.obj.position.set(h.p[0], 0, h.p[1]); h.c.obj.rotation.y = h.heading; h.c.update(dt);
  if (G.ended) { h.wait = false; return; }
  const at = (q) => dist(h.p, q) < R_;
  // 托盘边：肉一块块飞到背上（背着柴、礼盒的时候拿不了）
  if (at(L.trayPick) && !h.wood.n && !h.fin.n && h.raw.n < T.carry.raw && t >= (h.nx.raw || 0)) {
    const it = tray.take(); if (it) { h.raw.add(it, 0.3, 1.0, () => play('meatPick', { vol: 0.3, gap: 0.05 })); h.nx.raw = t + T.pickDt; h.actT = t; if (h.raw.n >= T.carry.raw) markFull(t); }
  }
  // 打包机白框：肉飞进料斗
  if (inRect(h.p, frames.dump.r, 0.05) && h.raw.n && t >= (h.nx.dump || 0)) {
    const it = h.raw.pop(); h.nx.dump = t + T.dropDt; h.actT = t; packIn++;
    it.goto(() => [L.hopper[0], L.hopper[1], L.hopper[2], 0], 0.34, 1.0, () => { packIn--; it.kill(); packQ.push(t); play('dump', { vol: 0.25, gap: 0.12 }); });
  }
  // 出货台边：礼盒飞到背上
  if (at(L.pick) && !h.wood.n && !h.raw.n && h.fin.n < capFin() && t >= (h.nx.fin || 0)) {
    const it = out.take(); if (it) { h.fin.add(it, 0.3, 0.9, () => play('meatPick', { vol: 0.25, gap: 0.05 })); h.nx.fin = t + T.pickDt; h.actT = t; if (h.fin.n >= capFin()) markFull(t); }
  }
  // 柜台后的白框：卖
  const atServe = inRect(h.p, frames.serve.r, 0.1);
  if (atServe) serveFrom(h, t);
  // 收金
  if (at(L.paySpot) && h.gold.n < T.carry.gold && t >= (h.nx.gold || 0)) { const it = goldPile.take(); if (it) { h.gold.add(it, 0.26, 1.0); h.nx.gold = t + T.goldDt; h.actT = t; play('goldPick', { vol: 0.25, gap: 0.06 }); } }
  // 取柴（背着肉、礼盒拿不了）
  if (at(L.millPick) && !h.raw.n && !h.fin.n && h.wood.n < T.carry.wood && t >= (h.nx.wood || 0)) { const it = woodPile.take(); if (it) { h.wood.add(it, 0.28, 1.0); h.nx.wood = t + T.woodDt; h.actT = t; play('woodPick', { vol: 0.3, gap: 0.05 }); if (h.wood.n >= T.carry.wood) markFull(t); } }
  // 付地块：柴 / 金块一件件飞进地块
  for (const id of ORDER) {
    const tl = tiles[id], pad = L.pads[id]; tl.on = false;
    if (!tl.visible || tl.done) continue;
    const st = pad.pay === 'wood' ? h.wood : h.gold, val = pad.pay === 'wood' ? T.woodVal : T.goldVal;
    const on = dist(h.p, tl.c) < 0.8; tl.on = on && st.n > 0;
    if (on && st.n && t >= (h.nx.pay || 0) && tl.left > 0) {
      const it = st.pop(); tl.left = Math.max(0, tl.left - val); h.nx.pay = t + T.payDt; h.actT = t; tl.flashT = t;
      it.goto(() => [tl.c[0], 0.1, tl.c[1], 0], 0.3, 1.0, (x) => { x.kill(); });
      play(pad.pay === 'wood' ? 'logIn' : 'goldIn', { vol: 0.35, gap: 0.04 });
      if (tl.left <= 0) unlock(id, t);
    }
  }
  // 地上已经没有要柴的地块了：剩下的柴一捆捆扔进灶里烧掉（不然背着柴拿不了肉和礼盒）
  if (h.wood.n && !ORDER.some((id) => L.pads[id].pay === 'wood' && !tiles[id].done) && t >= (h.nx.burn || 0)) {
    const it = h.wood.pop(), s = stoves[Math.floor(hash(t * 5.3) * 8)]; h.nx.burn = t + T.woodDt;
    it.goto(() => [s.x, 0.7, s.z, 0], 0.5, 1.2, (x) => x.kill());
  }
  // 站在功能区里、东西还在来：等货也算在干活，main.js 不把这段当成停手
  const cooking = stoves.some((s) => s.lit);
  h.wait = (at(L.trayPick) && !h.wood.n && !h.fin.n && h.raw.n < T.carry.raw && cooking)
    || (inRect(h.p, frames.dump.r, 0.05) && h.raw.n > 0)
    || (at(L.pick) && !h.wood.n && !h.raw.n && h.fin.n < capFin() && (packQ.length + packIn > 0 || out.inbound > 0 || (G.conv && tray.n > 0)))
    || (atServe && h.fin.n > 0)
    || (at(L.paySpot) && goldPile.items.some((b) => b && b.fly))
    || (at(L.millPick) && G.mill && h.wood.n < T.carry.wood && !h.raw.n && !h.fin.n);
}
function markFull(t) { if (t - hero.full > 1.6) { hero.full = t; } }
// 把背上的礼盒送给排队的人：越过柜台飞到人手里
function serveFrom(e, t) {
  if (!e.fin.n || t < (e.nx.serve || 0)) return;
  const cu = waitingSlot(); if (!cu) return;
  const it = e.fin.pop(); cu.inFly++; e.nx.serve = t + T.serveDt; e.actT = t;
  const k = cu.hand.length; cu.hand.push(it);
  it.goto(handSlot(cu, k), 0.42, 1.1, () => { cu.inFly--; cu.got++; cu.lastGot = t; payGold(cu, t); play('take', { vol: 0.3, gap: 0.06 }); });
  play('put', { vol: 0.25, gap: 0.06 });
}

// ------------------------------------------------------------------ 帮手：从出货台把礼盒搬到柜台（柜台左半边）
const HELP_PICK = [-1.75, -0.7], HELP_SERVE = [-1.0, -0.3];
function spawnHelper(t) {
  const c = preHelpers[0] || makeChar(P.hero, { kind: 'helper', tex: P.heroTex, yaw: CHAR_YAW });
  c.obj.visible = true;
  const p = [L.pads.hire.c[0] - 0.9, L.pads.hire.c[1] + 0.4];
  const back = () => { const f = fwdOf(e.heading); return [e.p[0] - f[0] * 0.45, 0.8, e.p[1] - f[1] * 0.45, e.heading]; };
  const e = { c, p, vel: [0, 0], heading: Math.PI, nx: {}, born: t };
  e.fin = new Stack(back, SIZE.fin.h * 0.98, { sway: [0, 0] });
  c.obj.position.set(p[0], 0, p[1]); c.play('idle'); helpers.push(e);
  puff([p[0], 0.6, p[1]], t, 0.9); emo.push({ kind: 'smile', p: [p[0], 2.1, p[1]], t0: t + 0.1, dur: 1.1 });
}
function updateHelpers(t, dt) {
  for (const e of helpers) {
    const p0 = [...e.p];
    if (!G.ended && t - e.born > 0.4) {
      const tgt = e.fin.n >= T.helpCap || (e.fin.n && !out.n) ? HELP_SERVE : HELP_PICK;
      steer(e, tgt, T.helpSpeed, dt, 0.15);
      if (dist(e.p, HELP_PICK) < 0.7 && e.fin.n < T.helpCap && t >= (e.nx.fin || 0)) { const it = out.take(); if (it) { e.fin.add(it, 0.3, 0.9); e.nx.fin = t + 0.12; } }
      if (dist(e.p, HELP_SERVE) < 0.7) serveFrom(e, t);
    }
    e.vel = [(e.p[0] - p0[0]) / dt, (e.p[1] - p0[1]) / dt]; const moving = Math.hypot(...e.vel) > 0.3;
    if (moving) e.heading += wrapA(Math.atan2(e.vel[0], e.vel[1]) - e.heading) * Math.min(1, dt * 10);
    e.c.play(moving ? (e.fin.n ? 'runCarry' : 'run') : (e.fin.n ? 'idleCarry' : 'idle'), 0.15, moving ? T.helpSpeed / 3.4 : 1);
    e.c.obj.rotation.y = e.heading; e.c.obj.position.set(e.p[0], 0, e.p[1]); e.c.update(dt);
  }
}
// ------------------------------------------------------------------ 砍树机：升级以后柴一捆捆从出柴口吐到柴堆上
function updateMill(t) {
  if (!G.mill || t < (G.nxMill || 0) || woodPile.free() <= 0) return;
  G.nxMill = t + T.millDt;
  const it = new Item('wood', [L.millOut[0], L.millOut[1], L.millOut[2]], { pop: true });
  woodPile.add(it, 0.4, 0.6, () => play('logDrop', { vol: 0.12, gap: 0.1 }));
  play('chute', { vol: 0.2, gap: 0.15 });
}

// ------------------------------------------------------------------ 解锁
const fades = [];   // [补丁名, 开始时刻]
function unlock(id, t) {
  const tl = tiles[id]; tl.done = true; G.unlocked[id] = t; console.log('[flow] unlock ' + id + ' t=' + t.toFixed(1) + ' served=' + G.served); flash(tl.c, t); play('up', { vol: 0.6 }); play('thud', { vol: 0.5 });
  report({ g1: 1008, mill: 1009, g2: 1009, conv: 1009, hire: 1010 }[id]); report({ g1: 2006, mill: 2007, g2: 2007, conv: 2008, hire: 2009 }[id]);   // 解锁打点只有 1008–1010 三个：中间三次共用 1009
  if (id === 'g1') { light(L.pads.g1.stoves, t); fades.push(['g1', t]); tiles.g2.showAt = t + 0.7; }
  if (id === 'g2') { light(L.pads.g2.stoves, t); fades.push(['g2', t]); }
  if (id === 'mill') { G.mill = true; G.nxMill = t + 0.6; fades.push(['mill', t]); puff([3.0, 1.2, -5.0], t, 1.6); }
  if (id === 'conv') { G.conv = true; G.nxConv = t + 0.8; fades.push(['conv', t]); play('flash', { vol: 0.5 }); puff([-2.9, 0.8, -4.4], t, 1.2); }
  if (['g2', 'conv'].every((k) => G.unlocked[k] !== undefined) && !tiles.hire.visible && tiles.hire.showAt === undefined) tiles.hire.showAt = t + 0.7;
  if (id === 'hire') { G.help = true; spawnHelper(t); G.endAt = t + T.endAfter; }
}
function updateFades(t) { for (const [k, t0] of fades) setPatch(k, smooth((t - t0) / 0.6)); }

// ------------------------------------------------------------------ 自动玩 / 引导的目标（手上有什么先交什么，够了就去买地块）
const visibleTiles = (pay) => ORDER.map((id) => tiles[id]).filter((tl) => tl.visible && !tl.done && L.pads[tl.id].pay === pay);
const woodNeed = () => visibleTiles('wood').reduce((s, tl) => s + Math.ceil(tl.left / T.woodVal), 0);
const DUMP_C = [L.dump[0] + 0.05, L.dump[1]], SERVE_C = [L.serve[0], L.serve[1]];
export function chooseTarget() {
  const h = hero;
  if (G.ended) return null;
  const tg = (kind, p, r = 0.18) => ({ kind, p, r });
  const wt = visibleTiles('wood')[0], gt = visibleTiles('gold')[0], money = h.gold.n * T.goldVal;
  if (h.wood.n && wt) {
    // 柴够付这一块（或者柴堆上已经拿完了）就去付；不够就接着在柴堆拿
    if (h.wood.n >= Math.min(T.carry.wood, woodNeed()) || !G.mill || dist(h.p, wt.c) < 0.8 || (dist(h.p, L.millPick) > R_ && h.wood.n * T.woodVal >= wt.left)) return tg('tile', wt.c, 0.15);
    return tg('wood', L.millPick);
  }
  if (gt && (money >= gt.left || h.gold.n >= T.carry.gold || (h.gold.n && dist(h.p, gt.c) < 0.8))) return tg('tile', gt.c, 0.15);   // 背满了也先去付一部分，站上去了就付完
  if (h.raw.n) {
    const more = h.raw.n < T.carry.raw && (tray.n > 0 || tray.inbound > 0) && dist(h.p, L.trayPick) < R_;
    return more ? tg('tray', L.trayPick) : tg('dump', DUMP_C, 0.2);
  }
  if (h.fin.n) {
    const more = h.fin.n < capFin() && dist(h.p, L.pick) < R_ && (out.n > 0 || out.inbound > 0 || packQ.length + packIn > 0);
    return more ? tg('pick', L.pick) : tg('serve', SERVE_C, 0.25);
  }
  // 两手空空
  if (gt && goldPile.n && (money + goldPile.n * T.goldVal >= gt.left || goldPile.n + h.gold.n >= T.carry.gold)) return tg('gold', L.paySpot);
  if (G.mill && wt && (woodPile.n > 0 || woodPile.inbound > 0)) return tg('wood', L.millPick);
  if (out.n > 0 || out.inbound > 0 || packQ.length + packIn > 0 || G.conv) return tg('pick', L.pick);
  if (tray.n > 0 || stoves.some((s) => s.lit)) return tg('tray', L.trayPick);
  if (goldPile.n) return tg('gold', L.paySpot);
  return tg('tray', L.trayPick);
}

// ------------------------------------------------------------------ 每帧
export function update(t, dt, auto) {
  G.t = t;
  for (const id of ORDER) { const tl = tiles[id]; if (tl.showAt !== undefined && t >= tl.showAt && !tl.visible) { tl.show(t); play('put', { vol: 0.4 }); } tl.update(t); }
  G.target = chooseTarget();
  if (query.log && G.target && G.target.kind !== G.lastK) { G.lastK = G.target.kind; console.log('[tgt] t=' + t.toFixed(1) + ' ' + G.target.kind + ' wood=' + hero.wood.n + ' raw=' + hero.raw.n + ' fin=' + hero.fin.n + ' gold=' + hero.gold.n + ' tray=' + tray.n + ' out=' + out.n + ' pay=' + goldPile.n + ' pile=' + woodPile.n); }
  updateHero(t, dt, auto);
  updateHelpers(t, dt);
  updateStoves(t); updateConv(t); updatePacker(t); updateMill(t); updateFades(t);
  updateCustomers(t, dt); updateLeavers(t, dt); updateDiners(t, dt);
  if (!G.help) for (const c of preHelpers) c.obj.visible = false;   // 编译过了，出场前不画
  updateCrowd(t, camera);
  updateItems(t);
  updateFx(t);
  const h = hero, at = (q) => dist(h.p, q) < R_, tk = G.target && G.target.kind;
  frames.dump.update(dt, inRect(h.p, frames.dump.r, 0.05) && h.raw.n > 0);
  frames.serve.update(dt, inRect(h.p, frames.serve.r, 0.1) && h.fin.n > 0);
  zones.tray.update(t, dt, !G.conv, at(L.trayPick) && h.raw.n < T.carry.raw, tk === 'tray');
  zones.pick.update(t, dt, true, at(L.pick) && h.fin.n < capFin(), tk === 'pick');
  zones.pay.update(t, dt, goldPile.n > 0 || G.served > 0, at(L.paySpot) && goldPile.n > 0, tk === 'gold');
  zones.mill.update(t, dt, G.mill, at(L.millPick) && woodPile.n > 0, tk === 'wood');
  const tg = G.target;
  updateTarget(t, dt, tg ? { ...tg, y: 0 } : null, hero.p);
  const pts = tg ? [hero.p, ...route(hero.p, tg.p)] : null;
  updatePath(t, dt, pts, yOf, !!tg && !G.ended);
  for (let i = emo.length - 1; i >= 0; i--) if (t > emo[i].t0 + emo[i].dur) emo.splice(i, 1);
}
// 成片细节（detail.js）要的：灶的进度、主角在不在干活（站在没买完的地块上、刚拿 / 放过东西）
export const detailState = (t) => ({ stoves, heroP: hero.p, heroActive: !G.ended && (ORDER.some((id) => tiles[id].on && tiles[id].visible && !tiles[id].done) || t - hero.actT < 0.45) });
export const state = () => ({ hero, helpers, front, crowd, tiles, tray, out, goldPile, woodPile, stoves, items, packQ });
// 玩家站在功能区干活（刚拿 / 放 / 付过东西，或者在等货）：main.js 拿它推迟「停手 2.5 秒自动玩」。等货最多算 T.busyWait 秒
export function busy(t) { const h = hero; return !G.ended && (t - h.actT < T.busyGap || (h.wait && t - h.actT < T.busyWait)); }
export function heroFocus() { return [hero.p[0], 0.8, hero.p[1]]; }
