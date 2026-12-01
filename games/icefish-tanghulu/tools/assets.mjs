// 小游戏包里的 GLB：build/icefish-tanghulu/bake/{chars,props}/*.glb（源工程页面里导出的，tools/bake/chars.js、props.js）-> minigame/assets/models/*.glb
// weld + dedup + 按需 simplify（meshoptimizer）+ 动画重采样、删不动的轨道 + quantize（KHR_mesh_quantization，不用解码器）。贴图都不嵌，游戏里单独加载 jpg。
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, dedup, prune, resample, quantize, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GAME = path.resolve(HERE, '..'), NAME = path.basename(GAME), ROOT = path.resolve(GAME, '../..');
const IN = path.join(ROOT, 'build', NAME, 'bake'), OUT = path.join(GAME, 'minigame/assets/models');
const SRC = process.env.SRC_ROOT || 'D:/GOF3D9435_瀑布捕鱼_工程包_1130';
fs.mkdirSync(OUT, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await MeshoptSimplifier.ready;

// 删掉一直停在第一帧的轨道（四元数 q 和 -q 整组比，见 docs/lessons.md）；clips 给了就只留这几个片段，trim 是 { 片段: [t0, t1] }（打包时裁，不在游戏里 trim）
function pruneAnim(doc, { eps = 2e-4, keep = null } = {}) {
  let removed = 0, kept = 0;
  for (const a of doc.getRoot().listAnimations()) {
    if (keep && !keep.includes(a.getName())) { for (const c of a.listChannels()) { c.getSampler().dispose(); c.dispose(); } a.dispose(); continue; }
    for (const c of a.listChannels()) {
      const s = c.getSampler(), out = s.getOutput().getArray(), k = s.getOutput().getElementSize(), n = out.length / k;
      let same = true;
      for (let i = 1; i < n && same; i++) {
        let dp = 0, dm = 0; for (let j = 0; j < k; j++) { dp = Math.max(dp, Math.abs(out[i * k + j] - out[j])); dm = Math.max(dm, Math.abs(out[i * k + j] + out[j])); }
        if ((c.getTargetPath() === 'rotation' ? Math.min(dp, dm) : dp) > (c.getTargetPath() === 'translation' ? eps * 10 : eps)) same = false;
      }
      // 一直不动：节点本身设成那个值，轨道删掉
      if (same) { const node = c.getTargetNode(), v = Array.from(out.slice(0, k)); if (c.getTargetPath() === 'rotation') node.setRotation(v); else if (c.getTargetPath() === 'translation') node.setTranslation(v); else if (c.getTargetPath() === 'scale') node.setScale(v); s.dispose(); c.dispose(); removed++; } else kept++;
    }
  }
  return { removed, kept };
}
function trimAnim(doc, trim) {
  for (const a of doc.getRoot().listAnimations()) {
    const r = trim[a.getName()]; if (!r) continue;
    for (const s of a.listSamplers()) {
      const ti = s.getInput().getArray(), to = s.getOutput().getArray(), k = s.getOutput().getElementSize();
      const idx = []; for (let i = 0; i < ti.length; i++) if (ti[i] >= r[0] - 1e-4 && ti[i] <= r[1] + 1e-4) idx.push(i);
      const nt = new Float32Array(idx.map((i) => ti[i] - r[0])), no = new Float32Array(idx.length * k);
      idx.forEach((i, j) => no.set(to.subarray(i * k, i * k + k), j * k));
      const inA = doc.createAccessor().setArray(nt).setType('SCALAR'), outA = doc.createAccessor().setArray(no).setType(s.getOutput().getType());
      s.setInput(inA); s.setOutput(outA);
    }
  }
}
const JOBS = [
  // 主角：原始网格不减面（定稿规则）；源工程的嵌入贴图（Tripo 的颜色 / 法线 / ORM）都去掉，颜色用烘好的 hero.jpg
  { src: 'chars/hero.glb', dst: 'hero.glb', normBits: 10, anim: {} },
  // 顾客：程序零件 2.5 万面减到约 3000；idle 只留前 6 秒、欢呼前 3.2 秒
  { src: 'chars/cust.glb', dst: 'cust.glb', ratio: 0.12, err: 0.02, anim: {}, trim: { idle: [0, 6], cheer: [0, 3.2] } },
  // 人群：同一个顾客再减到约 900 面，只要站着和举手的几个姿势（游戏启动时烘成姿势帧）
  { src: 'chars/cust.glb', dst: 'crowd.glb', ratio: 0.035, err: 0.05, anim: { keep: ['idle', 'cheer', 'complain'] }, trim: { idle: [0, 6], cheer: [0, 3.2] } },
  { src: 'props/skewer.glb', dst: 'skewer.glb', ratio: 0.12, err: 0.02 },
  { src: 'props/candy.glb', dst: 'candy.glb', ratio: 0.03, err: 0.02 },
  { src: 'props/hammer.glb', dst: 'hammer.glb', ratio: 0.15, err: 0.01 },
  { src: 'props/brick.glb', dst: 'brick.glb' },
  { abs: SRC + '/assets/ice_ue/bing.glb', dst: 'ice.glb', ratio: 0.5, err: 0.005 },
];
const only = process.argv.slice(2);
for (const j of JOBS) {
  if (only.length && !only.includes(j.dst)) continue;
  const p = j.abs || path.join(IN, j.src);
  const doc = await io.read(p), root = doc.getRoot();
  for (const t of ['listNodes', 'listMeshes', 'listMaterials', 'listAnimations', 'listSkins', 'listScenes']) for (const x of root[t]()) x.setExtras({});
  // 不要贴图（游戏里自己配），切线、第二套 UV 也不要
  for (const m of root.listMaterials()) { m.setBaseColorTexture(null); m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); }
  for (const t of root.listTextures()) t.dispose();
  for (const me of root.listMeshes()) for (const pr of me.listPrimitives()) for (const s of ['TANGENT', 'TEXCOORD_1']) if (pr.getAttribute(s)) pr.setAttribute(s, null);
  if (j.trim) trimAnim(doc, j.trim);
  const tf = [dedup({ keepUniqueNames: true }), weld()];
  if (j.ratio) tf.push(simplify({ simplifier: MeshoptSimplifier, ratio: j.ratio, error: j.err || 0.01, lockBorder: false }));
  if (root.listAnimations().length) tf.push(resample({ tolerance: 5e-4 }));
  await doc.transform(...tf);
  if (j.anim) { const r = pruneAnim(doc, j.anim); console.log('  anim channels removed', r.removed, 'kept', r.kept); }
  await doc.transform(prune({ keepAttributes: true, keepLeaves: true }), dedup({ keepUniqueNames: true }), quantize({ quantizePosition: 14, quantizeNormal: j.normBits || 8, quantizeTexcoord: 12, quantizeWeight: 8, quantizeColor: 8 }));
  const buf = await io.writeBinary(doc);
  fs.writeFileSync(path.join(OUT, j.dst), buf);
  let tris = 0; for (const m of root.listMeshes()) for (const pr of m.listPrimitives()) tris += (pr.getIndices() ? pr.getIndices().getCount() : pr.getAttribute('POSITION').getCount()) / 3;
  console.log(j.dst, fs.statSync(p).size, '->', buf.length, 'tris', tris, 'meshes', root.listMeshes().length, 'anims', root.listAnimations().map((a) => a.getName() + ':' + a.listChannels().length).join(' '));
}
