// 在源工程糖葫芦版页面里导出人物（probe.mjs 跑这段）：
// · 顾客 cust95（cust94 骨骼 + 程序几何零件挂在骨头上，顶点色）：零件留着、描边壳和 cust94 自己的蒙皮网格去掉，
//   动作 idle / walk / cheer / complain 按源工程 pose()（含 toyPose 的腿短、胳膊外张）每 1/30 秒采样一次烘进骨骼轨道 → cust.glb
// · 主角 hero94：蒙皮网格用源工程改过的几何（兜帽压扁、腰收），颜色按源工程材质链（deepBlue 等）在 UV 空间烘成 hero.png；
//   挂件（白毛、胡子、背带、补片）留在骨头上；idle / walk / run 同样采样（含头缩 0.72、前倾上限）→ hero.glb
const C = await import('./core.js'), THREE = C.THREE;
const CH = await import('./ch94.js'), A = await import('./assets.js');
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const exp = (obj, animations) => new Promise((ok, no) => new GLTFExporter().parse(obj, ok, no, { binary: true, animations, onlyVisible: false }));
const out = {};

function strip(root, keepSkinned) {
  const kill = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    if (m.isShaderMaterial || m.side === THREE.BackSide || m.transparent || (o.isSkinnedMesh && !keepSkinned) || (!o.visible && !o.isSkinnedMesh)) kill.push(o);
  });
  for (const o of kill) o.parent.remove(o);
  return kill.length;
}
function bakeClips(c, specs) {
  const bones = []; c.traverse((o) => { if (o.isBone) bones.push(o); });
  const clips = [];
  for (const [name, src, t0, t1, opt] of specs) {
    const fps = 30, n = Math.max(2, Math.round((t1 - t0) * fps) + 1), times = new Float32Array(n);
    const P = bones.map(() => new Float32Array(n * 3)), Qa = bones.map(() => new Float32Array(n * 4)), S = bones.map(() => new Float32Array(n * 3));
    for (let i = 0; i < n; i++) {
      const t = t0 + (t1 - t0) * i / (n - 1); times[i] = (t - t0);
      CH.pose(c, { clip: src, clipT: t, ...(opt || {}) });
      bones.forEach((b, j) => { b.position.toArray(P[j], i * 3); b.quaternion.toArray(Qa[j], i * 4); b.scale.toArray(S[j], i * 3); });
    }
    const tracks = [];
    bones.forEach((b, j) => {
      tracks.push(new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, Qa[j]));
      tracks.push(new THREE.VectorKeyframeTrack(b.name + '.position', times, P[j]));
      tracks.push(new THREE.VectorKeyframeTrack(b.name + '.scale', times, S[j]));
    });
    clips.push(new THREE.AnimationClip(name, (t1 - t0), tracks));
  }
  return clips;
}

// ------------------------------------------------------------------ 顾客
{
  const c = CH.makeCustomer(3, 'face');
  const sk = c.userData.sk;
  out.custKilled = strip(c, false);
  const d = (k) => A.clipDuration(sk, k);
  const clips = bakeClips(c, [['idle', 'idle', 0, d('idle')], ['walk', 'walk', 0, d('walk')], ['cheer', 'cheer', 0, d('cheer')], ['complain', 'complain', 0, d('complain')]]);
  CH.pose(c, { clip: 'idle', clipT: 0 }); c.updateMatrixWorld(true);
  let tri = 0; c.traverse((o) => { if (o.isMesh) tri += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
  out.custTri = tri; out.custScale = c.scale.toArray();
  const glb = await exp(c, clips); out.cust = await save('chars/cust.glb', glb);
}
// ------------------------------------------------------------------ 主角
{
  const c = CH.makeHero();
  const sk = c.userData.sk;
  let body = null; c.traverse((o) => { if (o.isSkinnedMesh && o.material && !o.material.isShaderMaterial && o.material.side !== THREE.BackSide) body = o; });
  // UV 空间烘颜色：沿用源工程的材质链（map → deepBlue 等），出 diffuseColor（线性）→ sRGB
  const R = C.renderer, N = 1024, rt = new THREE.WebGLRenderTarget(N, N);
  const bm = body.material.clone(), prev = body.material.onBeforeCompile;
  bm.onBeforeCompile = (sh, r) => {
    prev.call(body.material, sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4(pow(clamp(diffuseColor.rgb, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0); return;\n#include <opaque_fragment>');
  };
  bm.customProgramCacheKey = () => 'uvbake-hero-' + Math.random();
  bm.side = THREE.DoubleSide;
  const sc = new THREE.Scene(), mm = new THREE.Mesh(body.geometry, bm); mm.frustumCulled = false; sc.add(mm);
  R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.clear(); R.render(sc, new THREE.OrthographicCamera()); 
  const px = new Uint8Array(N * N * 4); R.readRenderTargetPixels(rt, 0, 0, N, N, px); R.setRenderTarget(null);
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), id = g.createImageData(N, N);
  for (let y = 0; y < N; y++) id.data.set(px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);   // 翻成图片坐标（v 朝下）
  g.putImageData(id, 0, 0);
  const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
  out.heroTex = await save('chars/hero_uv.png', blob);
  out.heroKilled = strip(c, true);
  body.material = new THREE.MeshStandardMaterial({ name: 'hero_body' });
  const d = (k) => A.clipDuration(sk, k), lp = sk.loops.run || [0, d('run')];
  out.heroLoops = sk.loops; out.heroClips = Object.keys(sk.actions);
  const specs = [['idle', 'idle', 0, d('idle')], ['run', 'run', lp[0], lp[1]]];
  if (sk.actions.walk) specs.push(['walk', 'walk', 0, d('walk')]);
  const clips = bakeClips(c, specs);
  CH.pose(c, { clip: 'idle', clipT: 0 }); c.updateMatrixWorld(true);
  out.heroScale = c.scale.toArray(); out.heroRootScale = sk.root.scale.toArray();
  const glb = await exp(c, clips); out.hero = await save('chars/hero.glb', glb);
}
return out;
