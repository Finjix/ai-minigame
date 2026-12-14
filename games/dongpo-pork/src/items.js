// 物品：锅里出来的东坡肉（带葱段）、扎好棉绳的成品肉（礼盒）、金锭、一捆柴。全部实例化画（带描边壳），每帧按逻辑位置重排矩阵。
// 每个物品挂在一个「槽」上（背上那摞的第几层、托盘里的堆位、出货台、顾客手里……），换槽时沿抛物线飞过去，到了以后贴着槽走。
// 几何和贴图是源工程 items.js 的实例池原样导出的（tools/bake/props.js），材质在这里按源工程的样子重配（肉油亮、金子反光、柴是树皮贴图）
import * as THREE from 'three';
import { scene, outline, smoothNormals } from './world.js';
import { arc, clamp01, lerp, smooth } from '../../../shared/playable/util.js';

// 尺寸（米）：肉 0.5 × 0.42（高）× 0.5，礼盒 0.54 × 0.45，金锭 0.49 × 0.155 × 0.23，一捆柴 0.63 × 0.4 × 0.4（源工程 PORK / GOLD / LOG）
export const SIZE = { raw: { h: 0.42 }, fin: { h: 0.45 }, gold: { h: 0.155 }, wood: { h: 0.4 } };
class Pool {
  constructor(parts, max, { cast = true, line = 0.012 } = {}) {
    this.n = 0; this.max = max;
    this.meshes = parts.map(([g, m]) => { const im = new THREE.InstancedMesh(g, m, max); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.castShadow = cast; im.count = 0; scene.add(im); return im; });
    for (let i = 1; i < this.meshes.length; i++) this.meshes[i].instanceMatrix = this.meshes[0].instanceMatrix;
    this.lines = line ? this.meshes.map((m) => outline(m, line, 0x0b0807)) : [];
  }
  push(m) { if (this.n < this.max) this.meshes[0].setMatrixAt(this.n++, m); }
  flush() { for (const m of this.meshes) m.count = this.n; for (const m of this.lines) m.count = this.n; this.meshes[0].instanceMatrix.needsUpdate = true; this.n = 0; }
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
export const geoOf = (gltf) => { const out = []; gltf.scene.traverse((o) => { if (o.isMesh) out.push([bakedGeo(o, gltf.scene), o.material, o.name]); }); return out; };
let pools = {};
export let MATS = {};
// 肉：照片贴图（顶面肉皮、侧面肥瘦层）+ 暖色自发光（源工程 porkMat：底色 #ffd09a、自发光 #ffa650 × 贴图），Phong 高光当酱汁油亮
function porkMat(map, fin) {
  return new THREE.MeshPhongMaterial({ map, color: fin ? 0xffe4b0 : 0xffd09a, emissive: 0xffa650, emissiveMap: map, emissiveIntensity: fin ? 0.22 : 0.3, shininess: 70, specular: new THREE.Color(0x6a4a34) });
}
export function initItems(models, tex) {
  const T = (k) => { const t = tex[k]; if (t) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; } return t || null; };
  const scallion = new THREE.MeshLambertMaterial({ color: 0x5a7a2e, emissive: 0x1a3a08, emissiveIntensity: 0.5 });
  const rope = new THREE.MeshLambertMaterial({ color: 0xcdb38a });
  const gold = new THREE.MeshPhongMaterial({ color: 0xffbe28, emissive: 0x6a3a00, emissiveIntensity: 0.55, shininess: 90, specular: new THREE.Color(0xfff0c0) });
  const stamp = new THREE.MeshPhongMaterial({ color: 0xb8791a, emissive: 0x2a1600, emissiveIntensity: 0.4, shininess: 40, specular: new THREE.Color(0x806040) });
  const wood = [new THREE.MeshLambertMaterial({ map: T('wood0'), color: new THREE.Color(1.1, 1.0, 0.86) }), new THREE.MeshLambertMaterial({ map: T('wood1'), side: THREE.DoubleSide }), new THREE.MeshLambertMaterial({ map: T('wood2'), side: THREE.DoubleSide }), new THREE.MeshLambertMaterial({ color: 0x9c8560 })];
  const parts = (gltf, mats) => geoOf(gltf).map(([g, , name], i) => { smoothNormals(g); return [g, mats[i] || mats[mats.length - 1], name]; });
  const raw = parts(models.raw, [porkMat(T('raw0'), false), scallion]);
  const fin = parts(models.fin, [porkMat(T('fin0'), true), rope, scallion]);
  const gd = parts(models.gold, [gold, stamp]);
  const wd = parts(models.wood, wood);
  MATS = { gold, wood };
  pools = {
    raw: new Pool(raw, 160, { line: 0.012 }),
    fin: new Pool(fin, 320, { line: 0.012 }),
    gold: new Pool(gd, 260, { line: 0.009 }),
    wood: new Pool(wd, 120, { line: 0.01 }),
  };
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
