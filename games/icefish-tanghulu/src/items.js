// 物品：生糖葫芦串（冰里砸出来的）、蘸好糖的成品串、钞票砖。全部实例化画（带描边壳），每帧按逻辑位置重排矩阵。
// 每个物品挂在一个「槽」上（背上那摞的第几层、草把子上的插孔、顾客手里……），换槽时沿抛物线飞过去，到了以后贴着槽走。
import * as THREE from 'three';
import { scene, toon, outline, smoothNormals, U } from './world.js';
import { createCanvas } from '../../../shared/playable/platform.js';
import { arc, clamp01, lerp, smooth } from '../../../shared/playable/util.js';

// 尺寸（米）：生串长 0.93（冰里那根放大到 1.2 倍），成品串长 0.62，钞票砖 0.6 × 0.14 × 0.32（源工程 BRICK）
export const SIZE = { raw: { thick: 0.2, len: 0.93 }, candy: { thick: 0.17, len: 0.62 }, cash: { h: 0.14 } };

class Pool {
  constructor(parts, max, { cast = true, line = 0.012, wob = false } = {}) {
    this.n = 0; this.max = max;
    this.meshes = parts.map(([g, m]) => { const im = new THREE.InstancedMesh(g, m, max); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.castShadow = cast; im.count = 0; scene.add(im); return im; });
    for (let i = 1; i < this.meshes.length; i++) this.meshes[i].instanceMatrix = this.meshes[0].instanceMatrix;
    this.lines = line ? this.meshes.map((m) => outline(m, line, 0x120c0a)) : [];
    if (wob) { for (const m of this.meshes) m.material = wobble(m.material, true); for (const h of this.lines) h.material = wobble(h.material, false); }
  }
  push(m) { if (this.n < this.max) this.meshes[0].setMatrixAt(this.n++, m); }
  flush() { for (const m of this.meshes) m.count = this.n; for (const m of this.lines) m.count = this.n; this.meshes[0].instanceMatrix.needsUpdate = true; this.n = 0; }
}
let pools = {};
// 冻在冰里的东西透过冰看是扭的、一直在晃（参考片里冰里的鱼）：本体和描边壳在世界空间里按位置和时间一起挪几厘米，本体再偏一点冰的蓝。
// 不抓屏：冰里的串单独一个实例池（'rawIce'），只多两次 draw call；冰碎了串换回普通的 'raw'（game.js breakIce）
const WOB = `mvPosition.xyz += vec3(sin(mvPosition.y * 11.0 + mvPosition.z * 6.0 + uWobT * 3.1) + 0.6 * sin(mvPosition.x * 17.0 - uWobT * 4.3),
  0.4 * sin(mvPosition.x * 9.0 + mvPosition.z * 5.0 + uWobT * 2.7),
  cos(mvPosition.x * 10.0 + mvPosition.y * 7.0 + uWobT * 2.6) + 0.6 * cos(mvPosition.z * 15.0 + uWobT * 3.9)) * 0.028;`;
function wobble(base, tint) {
  const m = base.clone(), prev = base.onBeforeCompile, key = base.customProgramCacheKey ? base.customProgramCacheKey() : '';
  m.onBeforeCompile = (sh, r) => {
    if (prev && prev !== THREE.Material.prototype.onBeforeCompile) prev(sh, r);
    sh.uniforms.uWobT = U.uTime;
    sh.vertexShader = 'uniform float uWobT;\n' + sh.vertexShader.replace('#include <project_vertex>', THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', WOB + ' mvPosition = modelViewMatrix * mvPosition;'));
    if (tint) sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.72, 0.88, 1.0) + vec3(0.03, 0.07, 0.12), 0.4);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => key + '|wob' + (tint ? 1 : 0);
  return m;
}
// GLB 是量化过的（KHR_mesh_quantization：顶点存成归一化整数，节点上挂反量化矩阵）：转回浮点，把节点矩阵烘进几何（相对 rel）
const _inv = new THREE.Matrix4(), _mm = new THREE.Matrix4();
export function bakedGeo(o, rel = null) {
  o.updateWorldMatrix(true, false);
  const g = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(o.geometry.attributes)) {
    if (!['position', 'normal', 'color', 'uv'].includes(k)) continue;
    const n = a.count, s = k === 'color' ? 3 : a.itemSize, d = new Float32Array(n * s);
    for (let i = 0; i < n; i++) for (let c = 0; c < s; c++) d[i * s + c] = a.getComponent(i, c);
    g.setAttribute(k, new THREE.BufferAttribute(d, s));
  }
  if (o.geometry.index) g.setIndex(o.geometry.index.clone());
  _mm.copy(o.matrixWorld); if (rel) { rel.updateWorldMatrix(true, false); _inv.copy(rel.matrixWorld).invert(); _mm.premultiply(_inv); }
  g.applyMatrix4(_mm); g.computeBoundingSphere(); return g;
}
export const geoOf = (gltf) => { const out = []; gltf.scene.traverse((o) => { if (o.isMesh) out.push([bakedGeo(o, gltf.scene), o.material]); }); return out; };
// 钞票砖：源工程 it94.js 的 billTex / edgeTex 照画（顶面一张绿钞票，四周一圈深绿条纹）
function billTex() {
  const cv = createCanvas(256, 136), g = cv.getContext('2d');
  g.fillStyle = '#2fbf22'; g.fillRect(0, 0, 256, 136); g.fillStyle = '#45d834'; g.fillRect(7, 7, 242, 122);
  g.strokeStyle = '#1d8a16'; g.lineWidth = 5; g.strokeRect(2.5, 2.5, 251, 131);
  g.beginPath(); g.ellipse(128, 68, 43, 43, 0, 0, Math.PI * 2); g.fillStyle = '#98ee7c'; g.fill();
  g.fillStyle = '#25a01c'; g.font = 'bold 75px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 128, 71);
  for (const x of [48, 208]) { g.beginPath(); g.arc(x, 68, 9, 0, Math.PI * 2); g.fillStyle = '#98ee7c'; g.fill(); }
  const t = new THREE.Texture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t;
}
function edgeTex() {
  const cv = createCanvas(32, 32), g = cv.getContext('2d'); g.fillStyle = '#2cb420'; g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#1a7a14'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 8 + 6, 32, 2);
  const t = new THREE.Texture(cv); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
export let MATS = {};
export function initItems(models) {
  const raw = geoOf(models.skewer)[0][0], candy = geoOf(models.candy)[0][0];
  // 源工程 tghMat（生串：Phong 高光 90 + 自发光 0.3 压平暗面）、tgpMat28（成品：高光 160、暖色边缘光 0.45，糖衣亮晶晶）
  const rawMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: new THREE.Color(0x8a7a72) });
  rawMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.3;'); };
  rawMat.customProgramCacheKey = () => 'tgh-raw';
  const candyMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 160, specular: new THREE.Color(0xfff2d8) });
  candyMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * 0.3;
  { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.5); totalEmissiveRadiance += vec3(1.0, 0.66, 0.22) * (0.45 * fr); }`); };
  candyMat.customProgramCacheKey = () => 'tgh-candy';
  const bt = billTex(), et = edgeTex(), EDGE = toon(new THREE.MeshLambertMaterial({ map: et }), { rim: 0.2, amb: 0.15 }), BILL = toon(new THREE.MeshLambertMaterial({ map: bt }), { rim: 0.2, amb: 0.15 });
  const bg = new THREE.BoxGeometry(0.6, SIZE.cash.h, 0.32);
  MATS = { rawMat, candyMat };
  for (const g of [raw, candy, bg]) smoothNormals(g);
  pools = {
    raw: new Pool([[raw, rawMat]], 260, { line: 0.012 }),
    rawIce: new Pool([[raw, rawMat]], 120, { line: 0.012, wob: true }),   // 冻在冰里的（26 块冰、巨冰 6 根，最多七十来根）
    candy: new Pool([[candy, candyMat]], 360, { line: 0.011 }),
    cash: new Pool([[bg, [EDGE, EDGE, BILL, EDGE, EDGE, EDGE]]], 420, { line: 0.01 }),
  };
  return { raw, candy, rawMat, candyMat };
}

// ------------------------------------------------------------------ 物品
export const items = [];
let NOW = 0;
export class Item {
  constructor(type, p, opt = {}) {
    this.type = type; this.p = [...p]; this.ry = opt.ry || 0; this.rx = 0; this.rz = opt.rz || 0; this.scale = opt.scale ?? 1; this.pop = opt.pop ? NOW : -1;
    this.slot = null; this.fly = null; this.alive = true; this.spin = Math.random() < 0.5 ? 1 : -1;
    items.push(this);
  }
  // 飞到槽 slotFn()（每帧求值，目标会动）；dur 秒；h 弧高
  goto(slotFn, dur = 0.35, h = 1.2, onArrive = null) {
    this.fly = { from: [...this.p], ry0: this.ry, rz0: this.rz, t0: NOW, dur, h, onArrive };
    this.slot = slotFn;
  }
  stick(slotFn) { this.slot = slotFn; this.fly = null; }
  kill() { this.alive = false; }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
const tmp = [0, 0, 0];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function updateItems(t) {
  NOW = t;
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    if (!it.alive) { items.splice(i, 1); continue; }
    const s = it.slot ? it.slot() : null;
    if (it.fly && s) {
      const k = clamp01((t - it.fly.t0) / it.fly.dur);
      arc(tmp, it.fly.from, s, it.fly.h, smooth(k) * 0.35 + k * 0.65);
      it.p[0] = tmp[0]; it.p[1] = tmp[1]; it.p[2] = tmp[2];
      it.ry = it.fly.ry0 + wrap((s[3] ?? 0) - it.fly.ry0) * k; it.rz = lerp(it.fly.rz0, s[5] ?? 0, k); it.rx = Math.sin(Math.PI * k) * 0.9 * it.spin;
      if (k >= 1) { const f = it.fly.onArrive; it.fly = null; it.rx = 0; if (f) f(it); }
    } else if (s) { it.p[0] = s[0]; it.p[1] = s[1]; it.p[2] = s[2]; it.ry = s[3] ?? it.ry; it.rx = s[4] ?? 0; it.rz = s[5] ?? 0; }
    if (!it.alive) continue;
    const pk = it.pop >= 0 ? Math.min(1, 0.2 + 0.8 * ((t - it.pop) / 0.22)) : 1;
    const sc = it.scale * pk;
    _p.set(it.p[0], it.p[1], it.p[2]);
    _e.set(it.rx, it.ry, it.rz, 'YXZ');
    _q.setFromEuler(_e); _s.set(sc, sc, sc);
    _m.compose(_p, _q, _s);
    pools[it.type].push(_m);
  }
  for (const k in pools) pools[k].flush();
}

// ------------------------------------------------------------------ 栈：一摞东西（主角背上、钱堆……）
// base() → [x, y, z, ry]；第 i 层 = 底 + 层距 × i，再加上整摞的晃动（sway：[dx, dz]，顶上晃得最多）
export class Stack {
  constructor(base, gap, { cols = null, sway = null } = {}) { this.base = base; this.gap = gap; this.items = []; this.cols = cols; this.sway = sway; }
  get n() { return this.items.length; }
  slot(i) {
    return () => {
      const b = this.base();
      let x = b[0], y = b[1], z = b[2], k = i;
      if (this.cols) { const c = i % this.cols.length; k = Math.floor(i / this.cols.length); const cs = Math.cos(b[3] || 0), sn = Math.sin(b[3] || 0), ox = this.cols[c][0], oz = this.cols[c][1]; x += ox * cs + oz * sn; z += -ox * sn + oz * cs; }
      y += k * this.gap;
      if (this.sway) { const n = Math.max(1, this.items.length), f = (k / Math.max(6, n)) ** 1.6 * Math.min(n, 30) * this.gap * 0.55; x += this.sway[0] * f; z += this.sway[1] * f; }
      return [x, y, z, b[3] || 0, 0, b[5] || 0];
    };
  }
  topPos() { return this.slot(this.items.length)(); }
  add(it, dur = 0.3, h = 1.0, onArrive = null) { const i = this.items.length; this.items.push(it); it.goto(this.slot(i), dur, h, onArrive); return it; }
  put(it) { const i = this.items.length; this.items.push(it); it.stick(this.slot(i)); return it; }
  pop() { return this.items.pop(); }
}
