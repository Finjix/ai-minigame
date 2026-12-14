// 场景里的玩法提示和特效（地块、地贴、目标光圈、地上的箭头路、交接区圆圈、闪光 / 白雾 / 水花、飘雪）
import * as THREE from 'three';
import { scene, camera } from './world.js';
import { createCanvas } from '../../../shared/playable/platform.js';
import { rr } from '../../../shared/playable/ui.js';
import { backOut, clamp01, smooth, lerp } from '../../../shared/playable/util.js';

const canvasTex = (w, h, draw) => { const c = createCanvas(w, h), g = c.getContext('2d'); draw(g); const t = new THREE.Texture(c); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.anisotropy = 4; return t; };
const flat = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.rotateX(-Math.PI / 2); return g; };

// ------------------------------------------------------------------ 地块：源工程 ui.js 的地贴（深色半透明圆角底 + 白框 + 柴 / 金块 / 人像图标 + 价格，tools/tex.py 拼好），
// 平放在地上、绕竖轴转 0.5（源工程的朝向：字斜着朝镜头）；付了多少从下往上铺一层白（源工程的「液面」），站在上面时整块微微放大跳动
export class Tile {
  constructor(id, c, price, img, size = 1.25, rotY = 0.5) {
    this.id = id; this.c = c; this.price = price; this.left = price; this.visible = false; this.popT = -1; this.done = false; this.on = false; this.key = ''; this.flashT = -9;
    this.img = img;
    this.cv = createCanvas(288, 288); this.g = this.cv.getContext('2d');
    this.tex = new THREE.Texture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.mesh = new THREE.Mesh(flat(size, size), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false }));
    this.mesh.position.set(c[0], 0.04, c[1]); this.mesh.rotation.y = rotY; this.mesh.renderOrder = 3; this.mesh.visible = false;
    scene.add(this.mesh); this.redraw();
  }
  redraw() {
    const fill = clamp01(1 - this.left / this.price), k = `${Math.round(fill * 100)}_${this.left}`;
    if (k === this.key) return; this.key = k;
    const g = this.g; g.clearRect(0, 0, 288, 288);
    g.drawImage(this.img, 0, 0, 288, 288);
    if (fill > 0) { g.save(); rr(g, 14, 14, 260, 260, 34); g.clip(); g.globalAlpha = 0.42; g.fillStyle = '#ffffff'; g.fillRect(0, 274 - 260 * fill, 288, 260 * fill + 2); g.restore(); }
    this.tex.needsUpdate = true;
  }
  show(t) { if (!this.visible) { this.visible = true; this.popT = t; } }
  update(t) {
    this.mesh.visible = this.visible && !this.done;
    if (!this.mesh.visible) return;
    this.redraw();
    const s = this.popT >= 0 ? Math.max(0.001, backOut((t - this.popT) / 0.32)) : 1, f = t - this.flashT;
    this.mesh.scale.setScalar(s * (this.on ? 1.04 + 0.03 * Math.sin(t * 9) : 1) * (f >= 0 && f < 0.2 ? 1 + 0.06 * Math.sin(Math.PI * f / 0.2) : 1));
  }
}

// 地贴（源工程 decals：交生串的地方、草把子底下、柜台后的绿框）：一张平面贴图，站上去轻轻变亮
export class Decal {
  constructor(img, pos, size, ro = 2) {
    // 图片先画到画布上再当贴图（和地块、界面图集同一条路，真机试玩环境验过）
    this.cv = createCanvas(img.width, img.height); this.cv.getContext('2d').drawImage(img, 0, 0);
    const t = new THREE.Texture(this.cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true;
    this.mesh = new THREE.Mesh(flat(size[0], size[1]), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false }));
    this.mesh.position.set(pos[0], 0.033, pos[2]); this.mesh.renderOrder = ro; scene.add(this.mesh); this.on = 0;
  }
  set(img) { if (this.img === img) return; this.img = img; const g = this.cv.getContext('2d'); g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(img, 0, 0, this.cv.width, this.cv.height); this.mesh.material.map.needsUpdate = true; }
  update(dt, active) { this.on += ((active ? 1 : 0) - this.on) * Math.min(1, dt * 10); this.mesh.material.color.setScalar(1 + 0.25 * this.on); }
}

// ------------------------------------------------------------------ 交接区圆圈（虚线圈 + 图标，人站进去变绿，满了闪红）
const RING_T = canvasTex(256, 256, (t) => { t.lineCap = 'round'; for (const [s, o] of [[26, 'rgba(16,24,32,0.42)'], [12, '#ffffff']]) { t.lineWidth = s; t.strokeStyle = o; for (let c = 0; c < 20; c++) { const h = c / 20 * Math.PI * 2; t.beginPath(); t.arc(128, 128, 112, h, h + Math.PI * 2 / 20 * 0.55); t.stroke(); } } });
const WHITE = new THREE.Color('#ffffff'), GREEN = new THREE.Color('#1fff19'), RED = new THREE.Color('#ff2a1a');
export class Zone {
  constructor(c, R, y = 0.035, iconTex = null, aim = null) {
    this.c = c; this.R = R; this.v = 0; this.on = 0; this.spin = 0; this.full = -9; this.t0 = -1;
    this.ring = new THREE.Mesh(flat(2, 2), new THREE.MeshBasicMaterial({ map: RING_T, transparent: true, depthWrite: false, color: WHITE.clone(), toneMapped: false }));
    this.ring.position.set(c[0], y, c[1]); this.ring.renderOrder = 4; scene.add(this.ring);
    if (iconTex) { this.icon = new THREE.Mesh(flat(1, 1), new THREE.MeshBasicMaterial({ map: iconTex, transparent: true, depthWrite: false, toneMapped: false })); this.icon.position.set(c[0], y + 0.005, c[1]); this.icon.renderOrder = 5; if (aim) this.icon.rotation.y = Math.atan2(-(aim[0] - c[0]), -(aim[1] - c[1])); scene.add(this.icon); }
  }
  update(t, dt, show, active, hint) {
    const f = show ? 1 : 0; if (f && this.t0 < 0) this.t0 = t;
    this.v += (f - this.v) * Math.min(1, dt * 8); this.on += ((active ? 1 : 0) - this.on) * Math.min(1, dt * 12);
    const vis = this.v > 0.01; this.ring.visible = vis; if (this.icon) this.icon.visible = vis; if (!vis) return;
    const p = backOut((t - this.t0) / 0.35), g = hint ? 0.5 + 0.5 * Math.sin(t * 5.5) : 0;
    this.spin += dt * this.on * 0.7;
    let rv = 0; const m = (t - this.full) / 0.36; if (m >= 0 && m < 2) { const y = m % 1; rv = y < 0.65 ? Math.sin(Math.PI * y / 0.65) : 0; }
    this.ring.rotation.y = this.spin; this.ring.scale.setScalar(this.R * (0.6 + 0.4 * p) * (1 + 0.06 * g + 0.1 * rv));
    this.ring.material.color.copy(WHITE).lerp(GREEN, this.on).lerp(RED, rv);
    this.ring.material.opacity = this.v * clamp01(p) * (0.62 + 0.38 * Math.max(g, this.on, rv));
    if (this.icon) { this.icon.scale.setScalar(this.R * 0.95 * (0.6 + 0.4 * p)); this.icon.material.opacity = this.v * clamp01(p) * 0.92; }
  }
}
export function iconTex(draw) { return canvasTex(128, 128, draw); }

// 成片的虚线框（柜台后面主角站的位置）：白色圆角框，站进去变绿、框里铺一层淡绿
export class StandBox {
  constructor(r) {
    this.r = r;
    const w = r[1] - r[0], d = r[3] - r[2];
    const tex = canvasTex(512, Math.round(512 * d / w), (g) => { const W = 512, H = Math.round(512 * d / w); g.lineWidth = 16; g.strokeStyle = '#fff'; rr(g, 12, 12, W - 24, H - 24, 34); g.stroke(); });
    const fillT = canvasTex(256, 128, (g) => { rr(g, 8, 8, 240, 112, 20); g.fillStyle = '#fff'; g.fill(); });
    this.frame = new THREE.Mesh(flat(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: WHITE.clone(), opacity: 0.9, toneMapped: false }));
    this.fill = new THREE.Mesh(flat(w, d), new THREE.MeshBasicMaterial({ map: fillT, transparent: true, depthWrite: false, color: GREEN.clone(), opacity: 0, toneMapped: false }));
    for (const m of [this.fill, this.frame]) { m.position.set((r[0] + r[1]) / 2, 0.035, (r[2] + r[3]) / 2); m.renderOrder = 3; scene.add(m); }
    this.on = 0;
  }
  update(dt, active) {
    this.on += ((active ? 1 : 0) - this.on) * Math.min(1, dt * 10);
    this.frame.material.color.copy(WHITE).lerp(GREEN, this.on); this.fill.material.opacity = 0.22 * this.on;
  }
}

// ------------------------------------------------------------------ 目标光圈
const targetMat = new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uA: { value: 0 }, uC: { value: new THREE.Color('#fff0b8') } },
  vertexShader: 'varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uT, uA; uniform vec3 uC; varying vec2 vU;
void main(){
  float r = length(vU), aa = max(fwidth(r) * 1.2, 1e-3);
  float ring = smoothstep(0.78 - aa, 0.84, r) * (1.0 - smoothstep(0.92, 0.98 + aa, r));
  float ph = fract(uT * 0.7), rr = mix(0.25, 0.86, ph);
  float wave = (1.0 - smoothstep(0.0, 0.07 + aa, abs(r - rr))) * (1.0 - ph) * 0.8;
  float fill = (1.0 - smoothstep(0.5, 0.9, r)) * 0.12;
  float a = max(max(ring * (0.75 + 0.25 * sin(uT * 4.0)), wave), fill) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uC, a);
#include <colorspace_fragment>
}`, transparent: true, depthWrite: false,
});
export const targetRing = new THREE.Mesh(flat(2, 2), targetMat); targetRing.renderOrder = 4; targetRing.visible = false;
let ringKey = '', ringT0 = 0, ringV = 0;
export function updateTarget(t, dt, tgt, heroP) {
  const R = tgt ? (tgt.kind === 'tile' ? 1.1 : 0.85) : 0;
  const key = tgt ? tgt.kind + tgt.p[0].toFixed(1) + tgt.p[1].toFixed(1) : '';   // 同一类目标位置小幅变化不重新弹出
  if (key && key !== ringKey) { ringKey = key; ringT0 = t; }
  const near = tgt && Math.hypot(tgt.p[0] - heroP[0], tgt.p[1] - heroP[1]) < Math.max(0.8, R * 0.9);
  ringV += ((tgt && !near ? 1 : 0) - ringV) * Math.min(1, dt * 10);
  if (ringV < 0.01) { targetRing.visible = false; return; }
  const a = backOut((t - ringT0) / 0.3);
  if (tgt) { targetRing.position.set(tgt.p[0], (tgt.y ?? 0) + 0.04, tgt.p[1]); targetRing.userData.R = R; }
  targetRing.scale.setScalar((targetRing.userData.R || 1) * (0.6 + 0.4 * a)); targetMat.uniforms.uT.value = t; targetMat.uniforms.uA.value = ringV * clamp01(a); targetRing.visible = true;
}

// ------------------------------------------------------------------ 地上的箭头路（黄底棕边的人字纹顺着走的方向流）
const NSEG = 90, HALF = 0.18 * 0.6 / 0.46 * 0.6;
const pathPos = new Float32Array(NSEG * 2 * 3), pathU = new Float32Array(NSEG * 2 * 2);
const pathGeo = new THREE.BufferGeometry();
pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPos, 3).setUsage(THREE.DynamicDrawUsage));
pathGeo.setAttribute('aU', new THREE.BufferAttribute(pathU, 2).setUsage(THREE.DynamicDrawUsage));
{ const ix = []; for (let i = 0; i < NSEG - 1; i++) { const r = i * 2; ix.push(r, r + 1, r + 2, r + 1, r + 3, r + 2); } pathGeo.setIndex(ix); }
const pathMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uS0: { value: 0 }, uS1: { value: 1 }, uA: { value: 0 }, uC: { value: new THREE.Color('#ffd23f') }, uO: { value: new THREE.Color('#5a3200') } },
  vertexShader: 'attribute vec2 aU; varying vec2 vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uTime, uS0, uS1, uA; uniform vec3 uC, uO; varying vec2 vU;
void main(){
  const float k = 0.75, P = 1.0, hw = 0.1, ow = 0.05, arm = 0.38;
  float m = mod(vU.x + abs(vU.y) * k - uTime * 1.4, P);
  float sd = max(abs(m - 0.5 * P) * inversesqrt(1.0 + k * k) - hw, abs(vU.y) - arm);
  float aa = max(length(fwidth(vU)) * 0.75, 1e-4);
  float fill = 1.0 - smoothstep(-aa, aa, sd), edge = 1.0 - smoothstep(ow - aa, ow + aa, sd);
  float a = edge * smoothstep(uS0, uS0 + 0.5, vU.x) * (1.0 - smoothstep(uS1 - 0.45, uS1, vU.x)) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(uO, uC, fill), a);
#include <colorspace_fragment>
}`, transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
export const pathMesh = new THREE.Mesh(pathGeo, pathMat); pathMesh.frustumCulled = false; pathMesh.renderOrder = 4; pathMesh.visible = false;
const chaikin = (r) => { for (let s = 0; s < 2 && r.length > 2; s++) { const o = [r[0]]; for (let c = 0; c < r.length - 1; c++) { const [h, e] = r[c], [n, i] = r[c + 1]; if (c > 0) o.push([h * 0.75 + n * 0.25, e * 0.75 + i * 0.25]); if (c < r.length - 2) o.push([h * 0.25 + n * 0.75, e * 0.25 + i * 0.75]); } o.push(r[r.length - 1]); r = o; } return r; };
let pathV = 0;
export function updatePath(t, dt, pts, yOf, show) {
  pathV += ((show && pts && pts.length > 1 ? 1 : 0) - pathV) * Math.min(1, dt * 8);
  if (pathV < 0.01 || !pts || pts.length < 2) { pathMesh.visible = false; return; }
  const P = chaikin(pts); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = L[L.length - 1]; if (tot < 1.2) { pathMesh.visible = false; return; }
  const W2 = 0.42, sc = 1 / (2 * W2);
  let j = 0;
  for (let i = 0; i < NSEG; i++) {
    const s = Math.min(tot, (i / (NSEG - 1)) * tot);
    while (j < L.length - 2 && L[j + 1] < s) j++;
    const a = P[j], b = P[j + 1], k = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]);
    const x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k), dx = b[0] - a[0], dz = b[1] - a[1], dl = Math.hypot(dx, dz) || 1, nx = -dz / dl, nz = dx / dl, y = yOf(x, z) + 0.03;
    pathPos.set([x + nx * W2, y, z + nz * W2, x - nx * W2, y, z - nz * W2], i * 6);
    pathU.set([s * sc, 0.5, s * sc, -0.5], i * 4);
  }
  pathGeo.attributes.position.needsUpdate = true; pathGeo.attributes.aU.needsUpdate = true;
  Object.assign(pathMat.uniforms, {}); pathMat.uniforms.uTime.value = t; pathMat.uniforms.uS0.value = 0.9 * sc; pathMat.uniforms.uS1.value = (tot - 0.6) * sc; pathMat.uniforms.uA.value = pathV * 0.95;
  pathMesh.visible = true;
}

// ------------------------------------------------------------------ 解锁闪光、白烟、水花（广告牌：永远朝镜头）
// 这几张特效图只有透明度（颜色是白的）：直接按像素算成 DataTexture，不经过画布。真机试玩环境会把画布 / 图片的 RGB 预乘透明度，
// 白色带透明的图上屏就成了透明度的平方，白烟、水花几乎看不见（2026-12-02 用户：手机上敲冰的粒子特效没了）
function alphaTex(w, h, f) {
  const d = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4, a = Math.max(0, Math.min(1, f(x + 0.5, y + 0.5))); d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(a * 255); }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
}
const ramp = (u, stops) => { for (let i = 1; i < stops.length; i++) if (u <= stops[i][0]) { const [u0, a0] = stops[i - 1], [u1, a1] = stops[i]; return a0 + (a1 - a0) * (u - u0) / (u1 - u0); } return stops[stops.length - 1][1]; };
const ringA = (r, R, w) => Math.max(0, 1 - Math.abs(r - R) / (w / 2)) ** 0.6;
const glowT = alphaTex(128, 128, (x, y) => ramp(Math.hypot(x - 64, y - 64) / 62, [[0, 1], [0.35, 0.6], [1, 0]]));
const PUFF = [...Array(7)].map((_, i) => [64 + Math.cos(i * 0.9) * 22, 64 + Math.sin(i * 1.7) * 18, 26 + (i % 3) * 6]);
const puffT = alphaTex(128, 128, (x, y) => { let a = 0; for (const [cx, cy, r] of PUFF) { const b = 0.85 * Math.max(0, 1 - Math.hypot(x - cx, y - cy) / r); a = a + b * (1 - a); } return a; });   // 7 团叠起来（source-over）
const splashT = alphaTex(128, 128, (x, y) => { const r = Math.hypot(x - 64, y - 64); return 0.95 * Math.max(ringA(r, 52, 9), ringA(r, 38, 4)); });
const pillarT = alphaTex(64, 256, (x, y) => ramp(1 - y / 256, [[0, 0], [0.6, 0.7], [1, 0.95]]) * ramp(x / 64, [[0, 0], [0.5, 1], [1, 0]]));
const fxList = [];
const bbGeo = new THREE.PlaneGeometry(1, 1), flatGeo = flat(1, 1);   // 共用，特效结束只释放材质
function addFx(kind, p, t, o = {}) {
  const tex = kind === 'glow' ? glowT : kind === 'puff' ? puffT : kind === 'pillar' ? pillarT : splashT;
  const m = new THREE.Mesh(kind === 'splash' ? flatGeo : bbGeo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, depthTest: kind !== 'glow', blending: kind === 'puff' ? THREE.NormalBlending : THREE.AdditiveBlending }));
  m.renderOrder = 8; m.position.set(p[0], p[1], p[2]); scene.add(m);
  fxList.push({ m, kind, t0: t, dur: o.dur || (kind === 'puff' ? 0.55 : kind === 'pillar' ? 0.9 : 0.6), size: o.size || 1, p: [...p] });
}
export const flash = (p, t) => { addFx('glow', [p[0], 0.6, p[1]], t, { size: 4.2, dur: 0.55 }); addFx('pillar', [p[0], 2.0, p[1]], t, { size: 1.6, dur: 0.9 }); addFx('splash', [p[0], 0.06, p[1]], t, { size: 3.2, dur: 0.6 }); };
export const puff = (p, t, size = 0.7) => addFx('puff', p, t, { size });
export const splash = (p, t, size = 1.6, y = 0.05) => addFx('splash', [p[0], y, p[1]], t, { size, dur: 0.7 });
export function updateFx(t) {
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i], k = (t - f.t0) / f.dur;
    if (k >= 1) { scene.remove(f.m); f.m.material.dispose(); fxList.splice(i, 1); continue; }
    if (f.kind !== 'splash') f.m.quaternion.copy(camera.quaternion);
    if (f.kind === 'glow') { f.m.scale.setScalar(f.size * (0.4 + 0.8 * smooth(k))); f.m.material.opacity = 1 - k; }
    else if (f.kind === 'pillar') { f.m.scale.set(f.size * (1 - 0.6 * k), f.size * 3.2, 1); f.m.material.opacity = Math.sin(Math.PI * Math.min(1, k * 1.3)); }
    else if (f.kind === 'puff') { f.m.scale.setScalar(f.size * (0.5 + 0.9 * k)); f.m.position.y = f.p[1] + k * 0.5; f.m.material.opacity = 0.8 * (1 - k); }
    else { f.m.scale.setScalar(f.size * (0.3 + 0.9 * smooth(k))); f.m.material.opacity = 0.9 * (1 - k); }
  }
}
export function addStatic() { scene.add(targetRing, pathMesh); }

// ------------------------------------------------------------------ 飘雪（成片：雪在世界空间，镜头移动雪不跟着走）：着色器里按世界坐标取模铺满镜头周围的一个盒子
export function makeSnow(n = 720) {   // 雪：用户要「稍微下大一点点」，520 → 720 片、每片大一点
  const seed = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) seed[i] = Math.random();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
  const m = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(16, 9, 30) }, uPx: { value: 1 } },
    vertexShader: `attribute vec3 aSeed; uniform float uT; uniform vec3 uC; uniform vec3 uBox; uniform float uPx; varying float vA;
void main(){
  vec3 p = aSeed * uBox; float sp = 0.7 + aSeed.x * 0.7;
  p.y -= uT * sp; p.x += sin(uT * 0.8 + aSeed.z * 30.0) * 0.35 + uT * 0.22; p.z += cos(uT * 0.6 + aSeed.y * 20.0) * 0.25 + uT * 0.08;
  vec3 w; w.xz = uC.xz + mod(p.xz - uC.xz + uBox.xz * 0.5, uBox.xz) - uBox.xz * 0.5; w.y = mod(p.y, uBox.y) - 0.3;
  vA = 0.5 + 0.5 * aSeed.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  gl_PointSize = (2.6 + aSeed.z * 4.4) * uPx;
}`,
    fragmentShader: `varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.0), a); }`,
    transparent: true, depthWrite: false,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 9; scene.add(p);
  return { p, update(t, c, px) { m.uniforms.uT.value = t; m.uniforms.uC.value.set(c[0], 0, c[1]); m.uniforms.uPx.value = px; } };
}
