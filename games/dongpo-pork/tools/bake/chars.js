// 在源工程页面里导出人物（probe.mjs 跑这段，?real=0）：
// · 主角：Tripo 蒙皮网格原样（不减面、手指骨骼都在），颜色按源工程材质链（钴蓝工装 D8C、雪壳）在 UV 空间烘成 hero_uv.png；
//   手套是源工程程序做的（gloveGeo），按当前姿势挂到 L_Hand / R_Hand 上一起导出。
//   动作照成片逐帧采样（源工程的跑步周期 + 程序化上身、端货手臂都带上）：跑（空手 / 端货）各取一个完整步态周期，站（空手 / 端货）各取 1 秒多
// · 顾客：源工程的居民模型（每种取场景里第一个人；window.__KINDS 选种类、__NOHERO 跳过主角），颜色同样在 UV 空间烘；动作用源工程的动作片段（Tripo 预设 + 动捕重定向 JSON），只留走、等、欢呼、比划
// 产物：build/dongpo-pork/bake/chars/*.glb、*_uv.png，info.json
const C = await import('./core.js'), THREE = C.THREE, A = await import('./actors.js');
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const exp = (obj, animations) => new Promise((ok, no) => new GLTFExporter().parse(obj, ok, no, { binary: true, animations, onlyVisible: false }));
const FPS = 60, OFF = +(window.__OFF ?? 3.4);   // 网页时间 = 成片时间 + OFF
const out = { seg: {} };
const tri = (o) => { let n = 0; o.traverse((x) => { if (x.isMesh) n += (x.geometry.index ? x.geometry.index.count : x.geometry.attributes.position.count) / 3; }); return n; };

async function uvBake(mesh, name, N = 1024) {
  const R = C.renderer, rt = new THREE.WebGLRenderTarget(N, N);
  const src = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  const bm = src.clone(), prev = src.onBeforeCompile;
  bm.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(src, sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4(pow(clamp(diffuseColor.rgb, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0); return;\n#include <opaque_fragment>');
  };
  bm.customProgramCacheKey = () => 'uvbake-' + name + Math.random();
  bm.side = THREE.DoubleSide; bm.transparent = false;
  const sc = new THREE.Scene(), mm = mesh.isSkinnedMesh ? new THREE.SkinnedMesh(mesh.geometry, bm) : new THREE.Mesh(mesh.geometry, bm);
  if (mesh.isSkinnedMesh) mm.bind(mesh.skeleton, mesh.bindMatrix);
  mm.matrixWorld.copy(mesh.matrixWorld); mm.matrixAutoUpdate = false; mm.frustumCulled = false; sc.add(mm);
  const tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping;
  R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.clear(); R.render(sc, new THREE.OrthographicCamera()); R.toneMapping = tm;
  const px = new Uint8Array(N * N * 4); R.readRenderTargetPixels(rt, 0, 0, N, N, px); R.setRenderTarget(null);
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), id = g.createImageData(N, N);
  for (let y = 0; y < N; y++) id.data.set(px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);
  g.putImageData(id, 0, 0);
  return save('chars/' + name + '_uv.png', await new Promise((ok) => cv.toBlob(ok, 'image/png')));
}
const bonesOf = (root) => { const b = []; root.traverse((o) => { if (o.isBone) b.push(o); }); return b; };
function toClip(name, bones, frames) {
  const n = frames.length, times = new Float32Array(n).map((_, i) => i / FPS), tracks = [];
  bones.forEach((b, j) => {
    const P = new Float32Array(n * 3), Q = new Float32Array(n * 4), S = new Float32Array(n * 3);
    frames.forEach((f, i) => { P.set(f[j][0], i * 3); Q.set(f[j][1], i * 4); S.set(f[j][2], i * 3); });
    for (let i = 1; i < n; i++) { let d = 0; for (let k = 0; k < 4; k++) d += Q[i * 4 + k] * Q[(i - 1) * 4 + k]; if (d < 0) for (let k = 0; k < 4; k++) Q[i * 4 + k] *= -1; }   // 四元数同半球，插值不绕远
    tracks.push(new THREE.VectorKeyframeTrack(b.name + '.position', times, P), new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, Q), new THREE.VectorKeyframeTrack(b.name + '.scale', times, S));
  });
  return new THREE.AnimationClip(name, (n - 1) / FPS, tracks);
}
const grab = (bones) => bones.map((b) => [b.position.toArray(), b.quaternion.toArray(), b.scale.toArray()]);
const LEG = ['L_Thigh', 'L_Calf', 'R_Thigh', 'R_Calf', 'L_Upperarm', 'R_Upperarm', 'Spine01'];
function poseDist(bones, a, b) { let d = 0; bones.forEach((bn, j) => { if (!LEG.includes(bn.name)) return; const q = a[j][1], r = b[j][1]; d += 1 - Math.abs(q[0] * r[0] + q[1] * r[1] + q[2] * r[2] + q[3] * r[3]); }); return d; }

// ------------------------------------------------------------------ 主角
if (!window.__NOHERO) {   // __NOHERO：只导顾客（加人群种类时用，主角不重导）
const H = A.hero;
const heroRoot = H.group;   // fit 组：Tripo 场景（带缩放）在里面
const hb = bonesOf(heroRoot);
// 采样一段：从 t0 前 0.6 秒按帧顺着跑过来（脚锁这类状态靠历史），记 dur 秒；cyc = 找一个完整周期（和第一帧最像的那一帧）
function sample(name, f0, dur, cyc) {
  const n0 = Math.round((f0 + OFF) * FPS);
  for (let n = n0 - 36; n < n0; n++) window.__placeAt(n);
  const fr = [], pos = [];
  for (let i = 0; i <= Math.round(dur * FPS); i++) { window.__placeAt(n0 + i); fr.push(grab(hb)); pos.push([H.g.position.x, H.g.position.z, H.g.rotation.y]); }
  let end = fr.length - 1, best = 0;
  if (cyc) { best = 1e9; for (let i = Math.round(cyc[0] * FPS); i < Math.min(fr.length, Math.round(cyc[1] * FPS)); i++) { const d = poseDist(hb, fr[0], fr[i]); if (d < best) { best = d; end = i; } } }
  const use = fr.slice(0, end + 1); if (cyc) use[use.length - 1] = fr[0];   // 首尾同一帧，循环无缝
  const p0 = pos[0], p1 = pos[end], dist = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  out.seg[name] = { f0, frames: use.length, dur: +((use.length - 1) / FPS).toFixed(3), dist: +dist.toFixed(3), speed: +(dist / Math.max(1e-3, (end) / FPS)).toFixed(3), err: +best.toFixed(4), yaw0: +p0[2].toFixed(3), yaw1: +pos[end][2].toFixed(3) };
  return toClip(name, hb, use);
}
const SEG = window.__SEG || {
  runCarry: [15.2, 1.3, [0.35, 1.2]],   // runStoves2：端着一大摞柴从砍树机跑回灶台
  run: [22.5, 1.0, [0.3, 0.95]],          // toPick2：空手从柜台跑去出货台
  idleCarry: [29.75, 0.8, null],           // loops.1：端着礼盒站在柜台后
  idle: [7.6, 1.2, null],                   // buy1 后：空手站在柜台后等顾客付金
};
const clips = Object.entries(SEG).map(([k, v]) => sample(k, ...v));
// 量完复位到站立姿势再导出
window.__placeAt(Math.round((SEG.idle[0] + OFF) * FPS)); heroRoot.updateMatrixWorld(true);
let body = null; heroRoot.traverse((o) => { if (o.isSkinnedMesh && !body) body = o; });
out.heroTex = await uvBake(body, 'hero');
// 手套挂到手骨上（源工程每帧按手骨世界矩阵摆，这里取当前姿势下的相对矩阵）
const gloves = [];
if (H.gloves) for (const [s, m] of Object.entries(H.gloves)) {
  const bone = H.bones[s + '_Hand']; if (!bone) continue;
  m.updateMatrixWorld(true); bone.updateMatrixWorld(true);
  const rel = bone.matrixWorld.clone().invert().multiply(m.matrixWorld);
  m.children.forEach((me, k) => { const g = new THREE.Mesh(me.geometry, new THREE.MeshStandardMaterial({ name: 'glove' + k, color: me.material.color })); g.matrixAutoUpdate = true; rel.decompose(g.position, g.quaternion, g.scale); g.name = s + '_glove' + k; bone.add(g); gloves.push(g); });
}
const kill = []; heroRoot.traverse((o) => { if (o.isMesh && o !== body && !gloves.includes(o)) kill.push(o); });
for (const o of kill) o.parent.remove(o);
const keepMat = body.material; body.material = new THREE.MeshStandardMaterial({ name: 'hero_body' });
const gpos = heroRoot.position.clone(), grot = heroRoot.rotation.clone(), par = heroRoot.parent;
const holder = new THREE.Group(); holder.add(heroRoot); heroRoot.position.set(0, 0, 0); heroRoot.rotation.set(0, grot.y, 0);
out.heroTri = tri(heroRoot); out.heroGroupRotY = grot.y; out.heroScale = heroRoot.scale.toArray();
out.heroClips = clips.map((c) => [c.name, +c.duration.toFixed(3)]);
// 正前方：脚尖骨骼相对脚掌的方向（模型空间）
{ holder.updateMatrixWorld(true); const f = H.bones.L_Foot.getWorldPosition(new THREE.Vector3()), t = H.bones.L_ToeBase.getWorldPosition(new THREE.Vector3()); out.heroFwd = t.sub(f).toArray().map((v) => +v.toFixed(3)); }
out.hero = await save('chars/hero.glb', await exp(holder, clips));
body.material = keepMat; par.add(heroRoot); heroRoot.position.copy(gpos); heroRoot.rotation.copy(grot);

}
// ------------------------------------------------------------------ 顾客
const KINDS = window.__KINDS || ['res_m', 'hood_m', 'res_f'];
const AS = await import('./assets.js');
const firstOf = {}; for (const p of A.custPerson.values()) if (!firstOf[p.kind]) firstOf[p.kind] = p;
out.kindsInScene = Object.keys(firstOf);
const CL = window.__CCLIPS || ['walk', 'idle', 'wait', 'cheer', 'look', 'curious', 'gA', 'gB'];
out.cust = {};
for (const kind of KINDS) {
  const p = firstOf[kind]; if (!p) { out.cust[kind] = 'none'; continue; }
  window.__placeAt(Math.round((10 + OFF) * FPS));
  let sk = null; p.group.traverse((o) => { if (o.isSkinnedMesh && !sk) sk = o; });
  const info = AS.charInfo(kind);
  const r = { tri: tri(p.group), clips: Object.keys(info.clips) };
  r.tex = await uvBake(sk, kind);
  const c = AS.makeChar(kind, p.group.userData.size ? undefined : undefined);
  const kill2 = []; c.group.traverse((o) => { if (o.isMesh && !o.isSkinnedMesh) kill2.push(o); }); for (const o of kill2) o.parent.remove(o);
  c.group.traverse((o) => { if (o.isSkinnedMesh) o.material = new THREE.MeshStandardMaterial({ name: kind + '_body' }); });
  const cl = CL.filter((k) => info.clips[k]).map((k) => { const x = info.clips[k].clone(); x.name = k; return x; });
  r.out = cl.map((x) => [x.name, +x.duration.toFixed(2)]);
  r.file = await save('chars/' + kind + '.glb', await exp(c.group, cl));
  out.cust[kind] = r;
}
await save(window.__NOHERO ? 'chars/info_cust.json' : 'chars/info.json', JSON.stringify(out, null, 1));
return out;
