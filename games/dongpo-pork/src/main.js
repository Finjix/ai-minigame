// 入口：加载页 → 建场 → 每帧（输入 / 自动玩 → 玩法 → 镜头 → 3D → 界面）
// 砂锅东坡肉（有食堂版 / 无食堂版共用，config.js 的 NOHALL 切换）。
// 试玩流程：开场等 1.5 秒才自动玩，自动玩期间一律显示「轻划移动」引导；手一碰就交给玩家，停手 2.5 秒又自动玩（站在功能区干活、等货不算停手）（没有「我来操作！」按钮）；
// 左上和结束页都有「立即体验」；最后一个地块买完 2.4 秒（或者满 115 秒）强制结束，结束页出来 5 秒强制跳转：压暗 + 大 logo，微信里通知平台试玩结束。
import '../../../shared/playable/adapter.js';
import * as THREE from 'three';
import { initRenderer, initCamera, initEnv, initLights, render, setView, toUI, bigPx, scene, W as W0, view, VIEW_M, U, camera } from './world.js';
import { initSnow, updateSnow } from './snow.js';
import { CROWD_X } from './crowd.js';
import { initDetail, updateDetail } from './detail.js';
import * as world from './world.js';
import * as UI from '../../../shared/playable/ui.js';
import * as LD from '../../../shared/playable/loader.js';
import { proto } from './chars.js';
import { initItems } from './items.js';
import * as GM from './game.js';
import { addStatic } from './fx.js';
import { createCanvas as mkCv } from '../../../shared/playable/platform.js';
import { initAudio, play, startBgm, endMusic, resume } from '../../../shared/playable/audio.js';
import { onTouch, sysInfo, raf, now, report, reportTime, gameEnd, download, autoJump, isWx, query, loadImage, onShowHide, createCanvas } from '../../../shared/playable/platform.js';
import { T, L, NOHALL } from './config.js';
import { createMid } from '../../../shared/playable/midjump.js';
import { clamp01, smooth, backOut, lerp, hash } from '../../../shared/playable/util.js';

let W = 1080, H = 1920, ready = false, failed = false;
const flow = { touching: false, lastTouch: 0, relT: 0, firstTouch: Infinity, auto: false, autoT: 0,   // 开局等 T.start（1.5 秒）才自动玩（lastTouch 从 0 算）
   ended: false, endT: Infinity, joy: null };
let MID = null;   // 中间跳转页，建完界面图集后创建
const joy = { id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
const TD = 10, OP = 80;
let t0 = 0, last = 0, gameT = 0, coverA = 1, readyT = -1, progress = 0.05, shown = 0;
const si = sysInfo();
const toL = (p) => [p.x * W / si.w, p.y * H / si.h];

// ------------------------------------------------------------------ 布局
const ui = { x: 28, y: 34, w: 300, h: 89 }, hi = { x: 44, y: 0, w: 268, h: 82 };
let HUDY = 92;

async function boot() {
  report(1001);
  ({ W, H } = initRenderer());
  hi.y = ui.y + ui.h + 10;
  // 微信：右上角是胶囊菜单，钱数放到胶囊下面；顶部按安全区让开刘海
  const k = H / si.h;
  if (si.safeTop) ui.y = Math.max(ui.y, si.safeTop * k + 10);
  if (si.menu && si.menu.bottom) HUDY = Math.max(HUDY, si.menu.bottom * k + 48);
  // 加载页先起来：logo、封面图、货的图标
  const [logo, cover, bubIcon, emoAng, emoSmile] = await Promise.all(['logo.png', 'cover.jpg', 'bub_icon.png', 'emo_ang.png', 'emo_smile.png'].map((f) => loadImage('assets/ui/' + f)));
  // 头顶表情用源工程的两张（红底白色怒标、黄色笑脸），画进界面图集
  const extra = (def) => { def('emoAng', [-40, -40, 40, 40], (c) => c.drawImage(emoAng, -40, -40, 80, 80)); def('emoSmile', [-46, -46, 46, 46], (c) => c.drawImage(emoSmile, -46, -46, 92, 92)); };
  const { LOGO } = UI.buildAtlas({ W, H, logo, bubIcon, coverImg: cover, renderer: world.renderer, extra }); ui.h = LOGO.h; hi.y = ui.y + ui.h + 10;
  MID = createMid({ W, H, at: T.mid, dur: T.midDur });
  LD.setProgress((f) => { progress = Math.max(progress, 0.08 + f * 0.82); });
  raf(frame);
  // 资源
  const meta = await LD.json('assets/env/meta.json');
  initCamera(meta);
  const tex = { tile: {} };
  const T_ = (k, p, o = { repeat: true }) => LD.tex(p, o).then((x) => { tex[k] = x; });
  const MD = {}; const M_ = (k, p) => LD.glb(p).then((x) => { MD[k] = x; });
  const TILES = ['g1', 'g2', 'mill', 'conv', 'hire'];
  let props = {};
  await Promise.all([
    T_('col', 'assets/env/color.jpg', { srgb: false, repeat: false }), T_('dep', 'assets/env/depth.png', { srgb: false, repeat: false }),
    T_('pc', 'assets/env/patch.jpg', { srgb: false, repeat: false }), T_('pd', 'assets/env/patch.png', { srgb: false, repeat: false }),
    T_('hero', 'assets/tex/hero.jpg'), T_('custM', 'assets/tex/hood_m.jpg'), T_('custF', 'assets/tex/res_f.jpg'), T_('banner', 'assets/tex/banner.jpg', { repeat: false }), ...CROWD_X.map((k) => T_('cr_' + k, 'assets/tex/' + k + '.jpg')),
    LD.json('assets/models/props.json').then((x) => Promise.all(Object.entries(props = x).map(([k, f]) => T_(k, 'assets/tex/' + f)))),
    ...TILES.map((k) => loadImage('assets/tex/tile_' + k + '.png').then((im) => { tex.tile[k] = im; })),
    M_('hero', 'assets/models/hero.glb'), M_('custM', 'assets/models/cust_m.glb'), M_('custF', 'assets/models/cust_f.glb'), M_('crowdM', 'assets/models/crowd_m.glb'), M_('crowdF', 'assets/models/crowd_f.glb'), ...CROWD_X.map((k) => M_('cr_' + k, 'assets/models/crowd_' + k + '.glb')),
    M_('raw', 'assets/models/raw.glb'), M_('fin', 'assets/models/fin.glb'), M_('gold', 'assets/models/gold.glb'), M_('wood', 'assets/models/wood.glb'),
    initAudio(),
  ]);
  void props;
  initEnv({ col: tex.col, dep: tex.dep, pc: tex.pc, pd: tex.pd });
  initLights();
  initSnow();
  initItems(MD, tex);
  const P = { hero: proto(MD.hero), cust: [proto(MD.custM), proto(MD.custF)], custTex: [tex.custM, tex.custF], crowd: [MD.crowdM, MD.crowdF, ...CROWD_X.map((k) => MD['cr_' + k])], crowdTex: [tex.custM, tex.custF, ...CROWD_X.map((k) => tex['cr_' + k])], heroTex: tex.hero, bannerTex: tex.banner, glowTex: glowTex() };
  GM.build(P, tex);
  initDetail(P.glowTex, GM.state().stoves.length);
  addStatic();
  onTouch(touchStart, touchMove, touchEnd);
  onShowHide(() => { last = now(); }, () => { if (joy.id !== null) releaseJoy(); });   // 切后台当作松手（手指的松开事件可能收不到）
  // 先编译着色器（第一帧不卡）
  focus = GM.heroFocus(); updateCamera(0, true);
  try { world.renderer.compile(scene, camera); } catch (e) {}
  ready = true; readyT = -1; progress = 1;
  startBgm();
}

// 灶火光晕的贴图（只有透明度，白色；按像素算成 DataTexture，见 fx.js alphaTex 的说明）
function glowTex() {
  const n = 64, d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.hypot(x + 0.5 - n / 2, y + 0.5 - n / 2) / (n / 2), a = Math.max(0, 1 - r) ** 1.6, k = (y * n + x) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(a * 255); }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; void mkCv; return t;
}

// ------------------------------------------------------------------ 输入
function touchStart(p) {
  resume();
  const [x, y] = toL(p);
  if (!ready) { if (failed) download(); return; }
  if (MID.touch(x, y, (now() - t0) / 1000)) return;   // 中间跳转页弹着：只认大按钮
  if (flow.ended) { if (gameT - flow.endT > 0.5) download(); return; }   // 结束页刚出来 0.5 秒内的点击是误触（手还在划），不算
  if (hitTop(x, y)) { download(); return; }
  if (joy.id === null) { joy.id = p.id; joy.ox = x; joy.oy = y; joy.dx = joy.dy = 0; flow.touching = true; firstTouch(); }
}
function touchMove(p) {
  if (p.id !== joy.id) return; const [x, y] = toL(p);
  let o = x - joy.ox, c = y - joy.oy; const h = Math.hypot(o, c);
  if (h > OP) { joy.ox = x - o / h * OP; joy.oy = y - c / h * OP; o = o / h * OP; c = c / h * OP; }
  joy.dx = o; joy.dy = c;
}
function touchEnd(p) { if (p.id !== joy.id) return; joy.id = null; joy.dx = joy.dy = 0; flow.touching = false; flow.lastTouch = flow.relT = gameT; }
function releaseJoy() { if (flow.touching) flow.lastTouch = flow.relT = gameT; joy.id = null; joy.dx = joy.dy = 0; flow.touching = false; flow.joy = null; }   // 中间页弹出：正在按的摇杆松开、按停手算；本来在自动玩的回来接着自动玩
function firstTouch() { if (flow.firstTouch === Infinity) { flow.firstTouch = gameT; report(1004); report(2001); } }
const hitTop = (x, y) => x >= hi.x - 10 && x <= hi.x + hi.w + 10 && y >= hi.y - 10 && y <= hi.y + hi.h + 10;

// 摇杆 → 世界方向：屏幕右 = 相机右，屏幕上 = 相机朝前在地上的投影
function joyToWorld() {
  const m = world.meta, Rx = m.R[0], Rz = m.R[2], fl = Math.hypot(m.F[0], m.F[2]), Fx = m.F[0] / fl, Fz = m.F[2] / fl;
  const dx = joy.dx / OP, dy = joy.dy / OP;
  return [Rx * dx - Fx * dy, Rz * dx - Fz * dy];
}
function updateFlow(t) {
  reportTime(t);                 // 时长节点打点（30、60、70…120 秒），先于跳转报出去
  if (!flow.jumped && flow.ended && t - flow.endT >= T.endJump) { flow.jumped = true; console.log('[flow] jump t=' + t.toFixed(1)); autoJump(); }   // 结束页出来 5 秒不点「立即体验」也强制跳转（提前通关、满 115 秒强制结束都走这一条）
  if (flow.ended) { GM.input.active = false; return; }
  flow.joy = flow.touching ? { x: joy.ox, y: joy.oy, dx: joy.dx, dy: joy.dy } : null;
  if (flow.touching) {
    flow.auto = false; flow.lastTouch = flow.relT = t;
    const s = Math.hypot(joy.dx, joy.dy);
    if (s > TD) { const [vx, vz] = joyToWorld(); GM.input.vx = vx; GM.input.vz = vz; } else { GM.input.vx = GM.input.vz = 0; }
    GM.input.active = true;
  } else if (!flow.auto && flow.firstTouch !== Infinity && t - flow.relT < T.busyMax && GM.busy(t)) { flow.lastTouch = t; GM.input.active = true; GM.input.vx = GM.input.vz = 0; }   // 松手了但站在功能区干活 / 等货：不算停手，从干完才开始数 2.5 秒
  else if (t - flow.lastTouch >= (flow.firstTouch === Infinity ? T.start : T.idle)) { if (!flow.auto) { console.log("[flow] auto t=" + t.toFixed(2)); if (flow.firstTouch !== Infinity) flow.autoT = t; } flow.auto = true; GM.input.active = false; }   // 开局的引导已经在显示，不重新淡入
  else { flow.auto = false; GM.input.active = true; GM.input.vx = GM.input.vz = 0; }
  if (t >= Math.min(GM.G.endAt, T.cap)) endGame(t);
}
function endGame(t) {
  console.log('[flow] end t=' + t.toFixed(1) + ' served=' + GM.G.served + ' fps~' + (frames / Math.max(1, t)).toFixed(0));
  flow.ended = true; flow.endT = t; GM.G.ended = true; joy.id = null; joy.dx = joy.dy = 0; flow.touching = false; flow.joy = null;
  report(1011); report(1013); endMusic();
  gameEnd();   // 只通知渠道试玩结束，不跳转：跳转在结束页出来 5 秒（autoJump）或玩家点「立即体验」时
}

// ------------------------------------------------------------------ 镜头：跟主角（成片：一直跟拍，下塘推近）
let focus = [0, 0, 0], camM = VIEW_M, camP = null;
function updateCamera(dt, snap = false) {
  const f = DBG.look || GM.heroFocus(), h = GM.state().hero;   // __dbg.look = [x, y, z]：镜头看指定点（调试截图）
  const tgtM = VIEW_M * (+(query.zoom || 1));
  const k = snap ? 1 : 1 - Math.exp(-dt * 4.5);
  focus = [lerp(focus[0], f[0], k), lerp(focus[1], f[1], k), lerp(focus[2], f[2], k)];
  camM = snap ? tgtM : lerp(camM, tgtM, 1 - Math.exp(-dt * 2.2));
  const px = bigPx(focus[0], focus[1], focus[2]);
  setView(px[0], px[1] + 0.02 * view.h, camM);
}

// ------------------------------------------------------------------ 界面
function drawUI(t, rt) {
  UI.begin();
  if (ready && coverA < 1) {
    drawCrowdEmo(t); drawBubbles(t); drawFull(t);
    if (!MID.on) { drawTutorial(t); drawJoy(); } drawTop(t); drawEnd(t); MID.draw(rt);
  }
  UI.setCover(coverA);
  if (coverA > 0.003) drawLoading(rt);
  if (!isWx) window.__nq = UI.quads();
  UI.flush();
}
const _a = [0, 0];
function drawCrowdEmo(t) {
  if (flow.ended) return;
  const S = GM.state(), C = S.crowd;
  // 人群头上一阵阵冒生气的脸（人多货少的压力），送了货的冒笑脸 / 爱心眼
  for (let s = 0; s < 16; s++) {   // 成片人群里同时有十来个生气脸
    const cyc = 2.5, o = s * cyc / 16 + hash(s) * 0.4, c = t + o, n = Math.floor(c / cyc), e = c - n * cyc;
    if (e > 1.9) continue;
    const j = Math.floor(hash(s * 13.1 + n * 7.7) * C.n), hd = C.heads[j];
    toUI(hd[0], hd[1] + 0.55, hd[2], _a); if (_a[0] < 60 || _a[0] > W - 60 || _a[1] < 260 || _a[1] > H - 260) continue;
    const u = backOut(e / 0.22) * (1 - smooth((e - 1.6) / 0.3)), f = e > 0.6 && e < 1.1 ? Math.cos(Math.PI * 2 * (e - 0.6) / 0.5) : 1;
    UI.spr('emoAng', _a[0], _a[1] - 10 * e, { sx: u * Math.max(0.06, Math.abs(f)) * 0.8, sy: u * 0.8 });
  }
  for (const m of GM.emo) {
    const e = t - m.t0; if (e < 0) continue; toUI(m.p[0], m.p[1], m.p[2], _a);
    const u = backOut(e / 0.22) * (1 - smooth((e - m.dur + 0.3) / 0.3));
    UI.spr(m.kind === 'smile' ? 'emoSmile' : m.kind, _a[0], _a[1] - 14 * e, { s: u * 0.85 });
  }
}
function drawBubbles(t) {
  for (const cu of GM.state().front) {
    toUI(cu.p[0], 2.3, cu.p[1], _a);
    const o = t - cu.t0;
    if (cu.state === 'done' || cu.state === 'leave') {
      const a = cu.state === 'leave' ? o + 0.45 : o, l = backOut(a / 0.16), u = 1 - smooth((a - 0.5) / 0.15);
      if (u > 0.01) UI.spr('check', _a[0], _a[1] + 10, { s: l * 0.9, a: u }); continue;
    }
    // 成片柜台前等着的人头上是红色生气脸（没有要货气泡）：一跳一跳，拿到一盒鼓一下
    const e = cu.state === 'enter' ? backOut(o / 0.4) : 1, pop = t - cu.lastGot < 0.15 ? 1.15 : 1, b = Math.abs(Math.sin(t * 3.2 + cu.i * 1.7)), s = 0.78 * e * pop * (1 + 0.06 * b);
    UI.spr('emoAng', _a[0], _a[1] - 6 * b, { s });
  }
}
function drawFull(t) {
  const h = GM.state().hero, e = t - h.full; if (e > 1.4 || flow.ended) return;
  const st = h.wood.n ? h.wood : h.raw.n ? h.raw : h.fin; if (!st.n) return; const top = st.topPos();
  toUI(top[0], top[1] + 0.5, top[2], _a);
  const s = backOut(e / 0.25) * (1 - smooth((e - 1.1) / 0.3));
  UI.spr('full', _a[0], _a[1], { s });
}
function drawTutorial(t) {
  if (flow.ended || flow.touching || !(flow.auto || flow.firstTouch === Infinity)) return;   // 自动玩时、开局等自动玩的 2.5 秒里都显示「轻划移动」和滑动手势
  const r = smooth((t - flow.autoT) / 0.3), s = W / 2, o = H - 510, c = (t % 1.6) / 1.6, pn = 1.35, h = Math.sin(c * Math.PI * 2) * 150 * pn;
  UI.spr('tutLine', s, o, { a: r }); UI.spr('hand', s + h, o + 18 * pn, { a: r }); UI.spr('tutText', s, o + 150 * pn, { a: r });
}
function drawJoy() { const j = flow.joy; if (!j) return; UI.spr('joyBase', j.x, j.y); UI.spr('joyKnob', j.x + j.dx, j.y + j.dy); }
function drawTop(t) { UI.spr('logo', ui.x, ui.y); UI.spr('btnTop', hi.x + hi.w / 2, hi.y + hi.h / 2, { s: flow.ended ? 1 : 1 + 0.05 * Math.sin(t * 6) }); }
function drawEnd(t) {
  if (!flow.ended) return;
  const r = t - flow.endT, s = smooth(r / 0.25), o = backOut((r - 0.1) / 0.45), c = backOut((r - 0.3) / 0.45);
  UI.spr('black', 0, 0, { w: W, h: H, a: 0.55 * s });
  if (o > 0.01) UI.spr('logoBig', W / 2, H * 0.4, { s: o });
  if (c > 0.01) UI.spr('btnEnd', W / 2, H * 0.55, { s: c * (1 + 0.05 * Math.sin(r * 6)) });
}
// 加载页
function drawLoading(rt) {
  UI.setCover(coverA);
  shown += (Math.min(0.97, progress + 0.12) - shown) * (shown < progress ? 0.3 : 0.025) * 0.6; if (progress >= 1) shown = 1;
  for (let i = 0; i < 28; i++) { const x = hash(i * 3.1) * W, sp = 0.08 + hash(i * 5.7) * 0.08, y = ((rt * sp + hash(i * 1.7)) % 1.05) * H, d = 0.25 + hash(i * 9.3) * 0.5; UI.spr('snow', x + Math.sin(rt * 2.4 + i) * 9, y, { s: d, a: coverA * (0.35 + hash(i) * 0.5) }); }
  UI.spr('logoLoad', W / 2, H * 0.31, { a: coverA, s: 1 + 0.04 * Math.sin(rt * 2.4) });
  const bx = W * 0.17, by = H * 0.52;
  UI.spr('barBg', bx, by, { w: W * 0.66, h: 16, a: coverA });
  UI.spr('barFill', bx, by, { w: Math.max(2, W * 0.66 * shown), h: 16, a: coverA });
  const pc = Math.floor(shown * 100);
  const w0 = 150; UI.spr('loading', W / 2 - 60, by + 52, { a: coverA }); UI.num(pc, W / 2 + 46, by + 52, { set: 'p', align: 'left', a: coverA }); UI.spr('pct', W / 2 + 46 + (pc >= 10 ? (pc >= 100 ? 66 : 44) : 22) + 16, by + 52, { a: coverA });
  void w0;
}

// ------------------------------------------------------------------ 开发者工具里屏幕上显示报错和状态（?debug=1 或 --dbg 包；真机不显示）
const DEV0 = query.debug === '1' || FORCE_DBG;   // tools/build.mjs --dbg
const errs = [];
if (isWx && wx.onError) wx.onError((e) => { errs.push(String(e && (e.message || e)).slice(0, 300)); });
let dbgMesh = null, dbgCv = null, dbgT = -1;
function drawDebug(rt) {
  if (!(DEV0 || (errs.length && si.platform === 'devtools')) || !ready) return;   // 报错浮层只在开发者工具里显示，真机上不给玩家看
  if (!dbgMesh) {
    dbgCv = createCanvas(512, 256); const tx = new THREE.Texture(dbgCv); tx.colorSpace = THREE.SRGBColorSpace;
    dbgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false }));
    dbgMesh.frustumCulled = false; dbgMesh.userData.sc = new THREE.Scene(); dbgMesh.userData.sc.add(dbgMesh); dbgMesh.userData.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
    dbgMesh.scale.set(0.46, 0.115 * (W / H) / 0.5625, 1); dbgMesh.position.set(-0.52, -0.46, 0);
  }
  if (rt - dbgT > 0.5) {
    dbgT = rt; const g = dbgCv.getContext('2d'); g.clearRect(0, 0, 512, 256); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, 0, 512, 256);
    g.fillStyle = '#9f9'; g.font = '20px monospace';
    const G = GM.G, h = GM.state().hero;
    const lines = ['t=' + gameT.toFixed(1) + ' fps=' + fpsAvg.toFixed(0) + ' auto=' + (flow.auto ? 1 : 0) + ' end=' + (flow.ended ? 1 : 0), 'unl=' + Object.keys(G.unlocked).join('+') + ' served=' + G.served, 'wood=' + h.wood.n + ' raw=' + h.raw.n + ' fin=' + h.fin.n + ' gold=' + h.gold.n + ' tgt=' + (G.target && G.target.kind)];
    lines.forEach((l, i) => g.fillText(l, 8, 26 + i * 24));
    g.fillStyle = '#f88'; errs.slice(-5).forEach((e, i) => { for (let k = 0; k < 2; k++) g.fillText(e.slice(k * 44, k * 44 + 44), 8, 110 + i * 30 + k * 14); });
    dbgMesh.material.map.needsUpdate = true;
  }
  world.renderer.render(dbgMesh.userData.sc, dbgMesh.userData.cam);
}
let fpsAvg = 0;

// ------------------------------------------------------------------ 主循环
let frames = 0, last0 = 0;
const SPEED = +(query.speed || 1);
function frame() {
  raf(frame);
  const n = now();
  if (!t0) { t0 = n; last = n; }
  const rt = (n - t0) / 1000;
  let dt = Math.min(0.05, (n - last) / 1000); last = n;
  if (ready) {
    if (readyT < 0) { readyT = rt; last0 = n; report(1003); console.log('[flow] first frame load=' + rt.toFixed(2) + 's canvas=' + world.canvas.width + 'x' + world.canvas.height + ' webgl2=' + world.renderer.capabilities.isWebGL2); if (typeof window !== 'undefined' && window.__ready) window.__ready(); }
    coverA = 1 - smooth((rt - readyT - 0.15) / 0.5);
    // 固定步长追帧：卡顿或后台降帧时游戏时间照样按真实时间走（每步最多 1/30 秒）
    let acc = DBG.paused || MID.on ? 0 : Math.min(0.5, (n - last0) / 1000) * SPEED; last0 = n;   // __dbg.paused = true 定格（截图对比用）
    try {
      while (acc > 1e-4) {
        let st = Math.min(acc, 1 / 30); if (acc - st < 1 / 120) st = acc; acc -= st;   // 剩下不到 1/120 秒的零头并进这一步，别为它多跑一整遍更新
        gameT += st; U.uTime.value = gameT;
        updateFlow(gameT);
        if (MID.check(gameT, rt, flow.ended || GM.G.endAt < Infinity)) { releaseJoy(); break; }   // 满 60 秒：暂停，弹中间跳转页（最后一个地块已经买了、马上进结束页的不弹）
        GM.update(gameT, st, flow.auto && !flow.ended);
        updateDetail(gameT, st, GM.detailState(gameT), camM);
        updateCamera(st);
      }
      if (DBG.paused && DBG.look) updateCamera(0, true);
      MID.update(rt);
    } catch (e) { if (errs.length < 50) { errs.push(String(e && (e.stack || e.message) || e).slice(0, 300)); console.error(e); } }
    fpsAvg = fpsAvg * 0.95 + (1 / Math.max(1e-3, dt)) * 0.05;
    updateSnow(focus[0], focus[2], camM); render([focus[0], focus[2]]);
    frames++;
  } else {
    world.renderer && world.renderer.setRenderTarget(null), world.renderer && world.renderer.clear();
    if (!failed && rt > 25) fail('timeout');
  }
  drawUI(gameT, rt);
  drawDebug(rt);
  if (!isWx && window.__cap) { const f = window.__cap; window.__cap = null; f(world.canvas.toDataURL('image/jpeg', 0.82)); }
}
function fail(e) {
  failed = true; console.error('playable fail:', e);
  if (isWx) autoJump();   // 加载失败：微信里交还给平台
}
const DBG = (isWx ? GameGlobal : window).__dbg = { UI, GM, world, flow, T, mid: () => MID, paused: false, look: null, st: () => ({ coverA, readyT, ready, progress, shown, gameT, frames }) };
boot().catch((e) => { console.error(e); fail(e); });
