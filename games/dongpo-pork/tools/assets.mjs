// 小游戏包里的 GLB：build/dongpo-pork/bake/{chars,props}/*.glb（源工程页面里导出的，tools/bake/chars.js、props.js）-> minigame/assets/models/*.glb
// weld + dedup + 按需 simplify（meshoptimizer）+ 动画重采样、删不动的轨道 + quantize（KHR_mesh_quantization，不用解码器）。
// 贴图不嵌：人物用 tex.py 烘的 jpg；道具（肉、柴）的画布贴图拆出来缩成 jpg，名字记在 models/props.json
// 用法：node tools/assets.mjs [14|15] [只做的文件…]（15 写到 games/dongpo-pork-nohall）
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, dedup, prune, resample, quantize, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GAME0 = path.resolve(HERE, '..'), ROOT = path.resolve(GAME0, '../..');
const args = process.argv.slice(2), V = args[0] === '15' ? '15' : '14', only = args.filter((a) => !/^1[45]$/.test(a));
const GAME = V === '15' ? path.join(ROOT, 'games/dongpo-pork-nohall') : GAME0;
const IN = path.join(ROOT, 'build/dongpo-pork/bake'), OUT = path.join(GAME, 'minigame/assets/models'), TEX = path.join(GAME, 'minigame/assets/tex');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TEX, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await MeshoptSimplifier.ready;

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
      s.setInput(doc.createAccessor().setArray(nt).setType('SCALAR')); s.setOutput(doc.createAccessor().setArray(no).setType(s.getOutput().getType()));
    }
  }
}
// 动作关键帧抽稀到每秒 fps 帧（线性插值看不出来；人群启动时每个动作只取 6 个姿势，顾客离镜头远）。首尾两帧都留
function thinAnim(doc, fps) {
  for (const a of doc.getRoot().listAnimations()) for (const s of a.listSamplers()) {
    const ti = s.getInput().getArray(), to = s.getOutput().getArray(), k = s.getOutput().getElementSize();
    const idx = []; let last = -1;
    for (let i = 0; i < ti.length; i++) { const b = Math.floor(ti[i] * fps + 1e-3); if (i === 0 || i === ti.length - 1 || b !== last) { idx.push(i); last = b; } }
    if (idx.length === ti.length) continue;
    const nt = new Float32Array(idx.map((i) => ti[i])), no = new Float32Array(idx.length * k);
    idx.forEach((i, j) => no.set(to.subarray(i * k, i * k + k), j * k));
    s.setInput(doc.createAccessor().setArray(nt).setType('SCALAR')); s.setOutput(doc.createAccessor().setArray(no).setType(s.getOutput().getType()));
  }
}
const CUST_ANIM = ['walk', 'idle', 'wait', 'cheer'], CTRIM = { idle: [0, 3], wait: [0, 3.2], cheer: [0, 2.6] };
const JOBS = [
  // 主角：原始网格不减面、手指动画都留着（定稿规则）；颜色用 tex.py 烘好的 hero.jpg
  { src: 'chars/hero.glb', dst: 'hero.glb', anim: {} },
  // 顾客：两种（兜帽男、棉帽女），约 2 万面减到约 3000；只留用得到的动作
  { src: 'chars/hood_m.glb', dst: 'cust_m.glb', ratio: 0.15, err: 0.02, anim: { keep: CUST_ANIM }, trim: CTRIM, fps: 12 },
  { src: 'chars/res_f.glb', dst: 'cust_f.glb', ratio: 0.15, err: 0.02, anim: { keep: CUST_ANIM }, trim: CTRIM, fps: 12 },
  // 人群：同样两种再减到约 900 面，只要站着、等、欢呼几个姿势（游戏启动时烘成姿势帧）
  { src: 'chars/hood_m.glb', dst: 'crowd_m.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  { src: 'chars/res_f.glb', dst: 'crowd_f.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  // 人群另外四种（成片人群八成是这几种：针织帽男、皮衣男、兜帽女、棉服男 2；V15 审片「服装重复」）。只有人群用，动作抽到 4 帧/秒（启动时每个动作只烘 6 个姿势）
  { src: 'chars/knit_m.glb', dst: 'crowd_knit_m.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  { src: 'chars/bare_m.glb', dst: 'crowd_bare_m.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  { src: 'chars/hood_f.glb', dst: 'crowd_hood_f.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  { src: 'chars/res_m2.glb', dst: 'crowd_res_m2.glb', ratio: 0.045, err: 0.05, anim: { keep: ['idle', 'wait', 'cheer'] }, trim: CTRIM, fps: 4 },
  { src: 'props/raw.glb', dst: 'raw.glb', ratio: 0.12, err: 0.004, tex: true },
  { src: 'props/fin.glb', dst: 'fin.glb', ratio: 0.12, err: 0.004, tex: true },
  { src: 'props/gold.glb', dst: 'gold.glb', ratio: 0.5, err: 0.002 },
  { src: 'props/wood.glb', dst: 'wood.glb', ratio: 0.6, err: 0.003, tex: true },
];
const manifest = fs.existsSync(path.join(OUT, 'props.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'props.json'), 'utf8')) : {};
for (const j of JOBS) {
  if (only.length && !only.includes(j.dst)) continue;
  const p = path.join(IN, j.src);
  const doc = await io.read(p), root = doc.getRoot();
  for (const t of ['listNodes', 'listMeshes', 'listMaterials', 'listAnimations', 'listSkins', 'listScenes']) for (const x of root[t]()) x.setExtras({});
  // 道具的颜色贴图拆成 jpg（按网格名），其余贴图都不要
  if (j.tex) for (const me of root.listMeshes()) {
    const node = root.listNodes().find((n) => n.getMesh() === me), name = node ? node.getName() : me.getName();
    for (const pr of me.listPrimitives()) {
      const m = pr.getMaterial(), t = m && m.getBaseColorTexture(); if (!t) continue;
      const f = 'prop_' + name + '.jpg';
      fs.mkdirSync(path.join(ROOT, 'build/dongpo-pork/proptex'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'build/dongpo-pork/proptex', name + '.img'), Buffer.from(t.getImage()));   // tex.py 转成 256 的 jpg（sharp 读这几张画布 PNG 报 colourspace 错）
      manifest[name] = f;
    }
  }
  for (const m of root.listMaterials()) { m.setBaseColorTexture(null); m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); }
  for (const t of root.listTextures()) t.dispose();
  for (const me of root.listMeshes()) for (const pr of me.listPrimitives()) for (const s of pr.listSemantics()) if (s === 'TANGENT' || s === 'TEXCOORD_1' || s.startsWith('_')) pr.setAttribute(s, null);   // _ASNN 是源工程描边用的平滑法线：游戏里 smoothNormals() 现算，不进包
  if (j.trim) trimAnim(doc, j.trim);
  if (j.fps) thinAnim(doc, j.fps);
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
fs.writeFileSync(path.join(OUT, 'props.json'), JSON.stringify(manifest, null, 1));
