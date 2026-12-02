// 柜台外面的人群（成片里黑压压一大片黄棉袄）：顾客的骨骼动画启动时烘成姿势帧，每帧一个静态几何（零件合并、顶点色），
// 每个「动作 × 帧」一个实例化网格（带描边壳）；每帧按每个人自己的动作和相位把人分进对应的帧，人人都在动（站着晃、举手抗议、欢呼）。
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { scene, toon, outline } from './world.js';
import { bakedGeo } from './items.js';
import { hash } from '../../../shared/playable/util.js';

// 每个动作取几帧（idle 6 秒、complain 6.3 秒、cheer 3.2 秒，打包时裁过）
const SPEC = { idle: 8, complain: 10, cheer: 8 };
let FR = null;   // { idle: [{mesh, line, list}], ... }
export const crowd = { n: 0, pos: [], heads: [], yaw: [], act: [], t0: [], ph: [] };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _y = new THREE.Vector3(0, 1, 0);

function bakeFrames(gltf) {
  const inner = SkeletonUtils.clone(gltf.scene), mixer = new THREE.AnimationMixer(inner);
  const clips = Object.fromEntries(gltf.animations.map((c) => [c.name, c]));
  const mat = toon(new THREE.MeshLambertMaterial({ vertexColors: true }), { rim: 0.1, amb: 0.08, rimCol: 0xfff7e6 }); mat.color.setScalar(1.05);
  const out = {};
  for (const [name, n] of Object.entries(SPEC)) {
    const clip = clips[name]; if (!clip) continue;
    const a = mixer.clipAction(clip); a.play(); out[name] = [];
    for (let f = 0; f < n; f++) {
      mixer.setTime(clip.duration * f / n); inner.updateMatrixWorld(true);
      const parts = []; inner.traverse((o) => { if (o.isMesh) parts.push(bakedGeo(o, inner)); });
      let N = 0, I = 0; for (const p of parts) { N += p.attributes.position.count; I += p.index ? p.index.count : p.attributes.position.count; }
      const pos = new Float32Array(N * 3), nrm = new Float32Array(N * 3), col = new Float32Array(N * 3), idx = new Uint32Array(I);
      let o = 0, j = 0;
      for (const p of parts) {
        const c = p.attributes.position.count; pos.set(p.attributes.position.array, o * 3); nrm.set(p.attributes.normal.array, o * 3);
        if (p.attributes.color) col.set(p.attributes.color.array, o * 3); else col.fill(1, o * 3, (o + c) * 3);
        if (p.index) { for (let k = 0; k < p.index.count; k++) idx[j++] = p.index.getX(k) + o; } else for (let k = 0; k < c; k++) idx[j++] = o + k;
        o += c;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      out[name].push(g);
    }
    a.stop();
  }
  return { out, mat };
}
export function buildCrowd(gltf, L, skipRect) {
  const { out, mat } = bakeFrames(gltf);
  // 站位：错开的网格（间距 0.62 米，成片「紧密一点、拥挤一点」），柜台口留给排队的那三个人
  const C = L.crowd, sp = 0.62, pts = [];
  for (let z = C.z1; z > C.z0; z -= sp * 0.86) for (let x = C.x0; x < C.x1; x += sp) {
    const j = pts.length, row = Math.round((C.z1 - z) / (sp * 0.86));
    const px = x + (row % 2) * sp / 2 + (hash(j * 1.7) - 0.5) * 0.22, pz = z + (hash(j * 3.1) - 0.5) * 0.2;
    if (px > C.x1) continue;
    if (skipRect && px > skipRect[0] && px < skipRect[1] && pz > skipRect[2] && pz < skipRect[3]) continue;
    pts.push([px, pz]);
  }
  crowd.n = pts.length;
  FR = {};
  for (const [name, gs] of Object.entries(out)) FR[name] = gs.map((g) => {
    // 人群不投影：人挤得密，影子几乎都落在人身上，关掉和开着截图看不出差别，省一整遍阴影（约三成人群的面）
    const im = new THREE.InstancedMesh(g, mat, crowd.n); im.castShadow = false; im.frustumCulled = false; im.count = 0; scene.add(im);
    const line = outline(im, 0.024, 0x0a0605);
    return { mesh: im, line, k: 0 };
  });
  pts.forEach((p, i) => {
    crowd.pos.push(p); crowd.yaw.push(0.62 + (hash(i * 5.7) - 0.5) * 0.6);   // 朝镜头那边（源工程 seg94 的 yawTo：镜头偏航 41.8°），脸露出来
    crowd.heads.push([p[0], 1.55, p[1]]); crowd.act.push('idle'); crowd.t0.push(-hash(i * 2.3) * 6); crowd.ph.push(hash(i * 7.9));
    crowd.sc = crowd.sc || []; crowd.sc.push(0.94 + hash(i * 9.1) * 0.12);
  });
  return crowd;
}
// 让第 i 个人做一个动作（cheer / complain），做完回到 idle
export function crowdAct(i, act, t) { if (crowd.act[i] === act) return; crowd.act[i] = act; crowd.t0[i] = t; }
const DUR = { idle: 6, complain: 6.3, cheer: 3.2 };
// 镜头外的人不画（人群 200 来人、约 29 万面，本体 + 描边 + 阴影各一遍，占了每帧三角形的八成）：脚和头顶投到屏幕上，
// 都在外面（留一圈余量，影子和描边不会突然没了）就跳过；动作照样按时间走，回到镜头里接着动
const _v = new THREE.Vector3();
function onScreen(cam, x, z) {
  for (const y of [0, 2.1]) { _v.set(x, y, z).project(cam); if (_v.x > -1.25 && _v.x < 1.25 && _v.y > -1.2 && _v.y < 1.25) return true; }
  return false;
}
export function updateCrowd(t, hidden, cam = null) {
  for (const k in FR) for (const f of FR[k]) f.k = 0;
  for (let i = 0; i < crowd.n; i++) {
    if (hidden && hidden.has(i)) continue;
    let a = crowd.act[i], e = t - crowd.t0[i];
    if (a !== 'idle' && e >= DUR[a]) { crowd.act[i] = a = 'idle'; crowd.t0[i] = t - crowd.ph[i] * 6; e = t - crowd.t0[i]; }
    const fr = FR[a], n = fr.length, f = fr[Math.floor(((e / DUR[a]) % 1 + 1) % 1 * n) % n];
    const p = crowd.pos[i], s = crowd.sc[i];
    if (cam && !onScreen(cam, p[0], p[1])) continue;
    _q.setFromAxisAngle(_y, crowd.yaw[i]); _p.set(p[0], 0, p[1]); _s.set(s, s, s);
    _m.compose(_p, _q, _s); f.mesh.setMatrixAt(f.k++, _m);
  }
  for (const k in FR) for (const f of FR[k]) { f.mesh.count = f.k; f.line.count = f.k; f.mesh.visible = f.line.visible = f.k > 0; if (f.k) f.mesh.instanceMatrix.needsUpdate = true; }   // 这一帧没人用的姿势不画（省 draw call）
}
