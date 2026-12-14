// 人群（成片里栏杆通道里、灶后墙外、营地外黑压压一大片避难的人）：六种居民（兜帽男、棉帽女 + 只给人群用的针织帽男、皮衣男、兜帽女、棉服男 2，
// 比例照源工程 sched.js KINDS：针织帽 3、兜帽女 2、皮衣 2、其余各 1）的骨骼动画启动时烘成姿势帧，每帧一个静态几何（UV 烘焙贴图），
// 每个「种类 × 动作 × 帧」一个实例化网格（带描边壳）；每帧按每个人自己的动作和相位把人分进对应的帧，人人都在动（站着晃、等急了、欢呼）。
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { scene, outline } from './world.js';
import { bakedGeo } from './items.js';
import { hash } from '../../../shared/playable/util.js';

export const CROWD_X = ['knit_m', 'bare_m', 'hood_f', 'res_m2'];   // 只有人群用的四种（模型 crowd_<名>.glb、贴图 <名>.jpg）
const KW = [1, 1, 3, 2, 2, 1];   // 每种的比例：hood_m、res_f、knit_m、bare_m、hood_f、res_m2
const SPEC = { idle: 4, wait: 4, cheer: 4 };   // 每个动作烘几个姿势（6 种 × 3 动作 × 4 帧 = 72 组实例，每组带描边各一次 draw call）
const DUR = { idle: 3, wait: 3.2, cheer: 2.6 };   // 打包时裁过（tools/assets.mjs CTRIM）
let FR = null;   // FR[kind][act] = [{ mesh, line, k }]
export const crowd = { n: 0, pos: [], heads: [], yaw: [], act: [], t0: [], ph: [], kind: [], sc: [] };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _y = new THREE.Vector3(0, 1, 0);

function mergeParts(parts) {
  let N = 0, I = 0; for (const p of parts) { N += p.attributes.position.count; I += p.index ? p.index.count : p.attributes.position.count; }
  const pos = new Float32Array(N * 3), nrm = new Float32Array(N * 3), uv = new Float32Array(N * 2), idx = new Uint32Array(I);
  let o = 0, j = 0;
  for (const p of parts) {
    const c = p.attributes.position.count; pos.set(p.attributes.position.array, o * 3); nrm.set(p.attributes.normal.array, o * 3);
    if (p.attributes.uv) uv.set(p.attributes.uv.array, o * 2);
    if (p.index) { for (let k = 0; k < p.index.count; k++) idx[j++] = p.index.getX(k) + o; } else for (let k = 0; k < c; k++) idx[j++] = o + k;
    o += c;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere(); return g;
}
// 蒙皮网格按这一帧的骨骼摆好（CPU 蒙皮），烘成相对 rel 的静态几何
const _sv = new THREE.Vector3(), _rel = new THREE.Matrix4();
function skinnedGeo(o, rel) {
  o.updateWorldMatrix(true, false); o.skeleton.update();
  rel.updateWorldMatrix(true, false); _rel.copy(rel.matrixWorld).invert().multiply(o.matrixWorld);
  const src = o.geometry, n = src.attributes.position.count, pos = new Float32Array(n * 3), uv = src.attributes.uv ? new Float32Array(n * 2) : null;
  for (let i = 0; i < n; i++) { o.getVertexPosition(i, _sv); _sv.applyMatrix4(_rel); pos[i * 3] = _sv.x; pos[i * 3 + 1] = _sv.y; pos[i * 3 + 2] = _sv.z; if (uv) { uv[i * 2] = src.attributes.uv.getX(i); uv[i * 2 + 1] = src.attributes.uv.getY(i); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (src.index) g.setIndex(src.index.clone()); g.computeVertexNormals(); return g;
}
function bakeFrames(gltf) {
  const inner = SkeletonUtils.clone(gltf.scene), mixer = new THREE.AnimationMixer(inner);
  const clips = Object.fromEntries(gltf.animations.map((c) => [c.name, c]));
  const out = {};
  for (const [name, n] of Object.entries(SPEC)) {
    const clip = clips[name] || clips.wait || clips.idle;
    const a = mixer.clipAction(clip); a.play(); out[name] = [];
    for (let f = 0; f < n; f++) {
      mixer.setTime(clip.duration * f / n); inner.updateMatrixWorld(true);
      const parts = []; inner.traverse((o) => { if (o.isMesh) parts.push(o.isSkinnedMesh ? skinnedGeo(o, inner) : bakedGeo(o, inner)); });
      out[name].push(mergeParts(parts));
    }
    a.stop();
  }
  return out;
}
// 站位：错开的网格，每块区域一个间距；skip(x, z) 为真的格子空着（排队的人、走道）
export function buildCrowd(models, texs, zones, skip) {
  const pts = [];
  for (const C of zones) {
    const sp = C.sp || 0.62;
    for (let z = C.z1; z > C.z0; z -= sp * 0.86) for (let x = C.x0; x < C.x1; x += sp) {
      const j = pts.length, row = Math.round((C.z1 - z) / (sp * 0.86));
      const px = x + (row % 2) * sp / 2 + (hash(j * 1.7) - 0.5) * 0.22, pz = z + (hash(j * 3.1) - 0.5) * 0.2;
      if (px > C.x1 || (skip && skip(px, pz))) continue;
      pts.push([px, pz]);
    }
  }
  crowd.n = pts.length;
  FR = models.map((gltf, ki) => {
    const mat = new THREE.MeshLambertMaterial({ map: texs[ki], color: 0xdcdee4 });   // 成片里人群是灰黑的棉袄、夹着几件米色 / 橄榄绿：去掉三成饱和度、偏冷一点
    mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l), 0.3); }').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.06;'); };
    mat.customProgramCacheKey = () => 'crowd';
    const fr = bakeFrames(gltf), o = {};
    for (const [name, gs] of Object.entries(fr)) o[name] = gs.map((g) => {
      // 人群不投影：人挤得密，影子几乎都落在人身上
      const im = new THREE.InstancedMesh(g, mat, crowd.n); im.castShadow = false; im.frustumCulled = false; im.count = 0; scene.add(im);
      const line = outline(im, 0.018, 0x0b0908);
      return { mesh: im, line, k: 0 };
    });
    return o;
  });
  pts.forEach((p, i) => {
    crowd.pos.push(p);
    // 朝营地（柜台、灶）那边看：从站的位置朝营地中心 (−0.5, −3.5) 的方向，带一点散
    crowd.yaw.push(Math.atan2(-0.5 - p[0], -3.5 - p[1]) + (hash(i * 5.7) - 0.5) * 0.7);
    crowd.heads.push([p[0], 1.6, p[1]]); crowd.act.push(hash(i * 4.4) < 0.35 ? 'wait' : 'idle'); crowd.t0.push(-hash(i * 2.3) * 6); crowd.ph.push(hash(i * 7.9));
    { const KS = KW.slice(0, models.length), tot = KS.reduce((x, y) => x + y, 0); let r = hash(i * 6.1) * tot, k = 0; while (k < KS.length - 1 && r >= KS[k]) r -= KS[k++]; crowd.kind.push(k); } crowd.sc.push(0.95 + hash(i * 9.1) * 0.1);
  });
  return crowd;
}
// 让第 i 个人做一个动作（cheer / wait），做完回到 idle
export function crowdAct(i, act, t) { if (crowd.act[i] === act) return; crowd.act[i] = act; crowd.t0[i] = t; }
// 镜头外的人不画：脚和头顶投到屏幕上都在外面就跳过；动作照样按时间走
const _v = new THREE.Vector3();
function onScreen(cam, x, z) {
  for (const y of [0, 2.0]) { _v.set(x, y, z).project(cam); if (_v.x > -1.2 && _v.x < 1.2 && _v.y > -1.15 && _v.y < 1.2) return true; }
  return false;
}
export function updateCrowd(t, cam = null) {
  for (const o of FR) for (const k in o) for (const f of o[k]) f.k = 0;
  for (let i = 0; i < crowd.n; i++) {
    let a = crowd.act[i], e = t - crowd.t0[i];
    if (a === 'cheer' && e >= DUR.cheer * 2) { crowd.act[i] = a = 'idle'; crowd.t0[i] = t - crowd.ph[i] * 6; e = t - crowd.t0[i]; }
    const p = crowd.pos[i];
    if (cam && !onScreen(cam, p[0], p[1])) continue;
    const fr = FR[crowd.kind[i]][a], n = fr.length, f = fr[Math.floor(((e / DUR[a]) % 1 + 1) % 1 * n) % n];
    const s = crowd.sc[i];
    _q.setFromAxisAngle(_y, crowd.yaw[i]); _p.set(p[0], 0, p[1]); _s.set(s, s, s);
    _m.compose(_p, _q, _s); f.mesh.setMatrixAt(f.k++, _m);
  }
  for (const o of FR) for (const k in o) for (const f of o[k]) { f.mesh.count = f.k; f.line.count = f.k; f.mesh.visible = f.line.visible = f.k > 0; if (f.k) f.mesh.instanceMatrix.needsUpdate = true; }
}
