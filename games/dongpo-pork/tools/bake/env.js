// 底图烘焙（在源工程页面里跑，?real=1 写实投影）：远处近正交相机（D = 3000，俯仰 45°、偏航 45°，和成片相机同朝向），
// setViewOffset 分块，每块走源工程自己的写实合成（real.js：写实单帧图按深度投回 + 灶区实时渲染 + 描边 + 调色）。
// 会动的东西（人、肉、礼盒、金块、柴、飞行物、特效）、地贴 UI、所有透明贴片（火苗、光晕、雪花）都藏掉，只留静止环境；
// 源工程标成 mover、但在试玩里不动的大件（排队栏杆、托盘、打包机、灶前出肉带、砍树机、食堂）留着。
// 参数（window 上）：__N 帧号（60 帧/秒的网页帧）、__TAG 输出子目录、__PPM 每米像素、__REACH 主角范围 [x0,x1,z0,z1]、__MR/__MU 余量（米）
// 产物：build/dongpo-pork/bake/<TAG>/{color,depth}.png + meta.json（depth：RG 16 位视深）
const C = await import('./core.js'), THREE = C.THREE, real = await import('./real.js'), { renderPost } = await import('./post.js');
const S = C.scene, cam = C.camera, R = C.renderer, gl = R.getContext();
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const PPM = +(window.__PPM || 128), D = 3000, N = +(window.__N ?? 204), TAG = window.__TAG || 'a';
const up = (o, k) => { for (let p = o; p; p = p.parent) if (p.userData[k]) return true; return false; };
const m0 = (o) => (Array.isArray(o.material) ? o.material[0] : o.material);
// ---- 摆到第 N 帧，算会动 / 静止
window.__placeAt(N); S.updateMatrixWorld(true);
// 大件：scene 直接子节点里标了 mover、网格多（≥ 20）、不是 UI 的组
const BIG = new Set(), bigInfo = [];
for (const o of S.children) {
  if (!o.userData.mover || o.userData.ui) continue;
  let n = 0, sk = 0; o.traverse((x) => { if (x.isMesh) n++; if (x.isSkinnedMesh) sk++; });
  if (n < 20 || sk) continue;
  BIG.add(o); const b = new THREE.Box3().setFromObject(o); bigInfo.push([o.name, n, ...b.min.toArray(), ...b.max.toArray()].map((v) => (typeof v === 'number' ? +v.toFixed(2) : v)));
}
const inBig = (o) => { for (let p = o; p; p = p.parent) if (BIG.has(p)) return true; return false; };
const DROP = window.__DROP || [];   // 大件里还要藏的（名字正则）
// 不在大件里、但试玩里不动的：托盘里的酱面（透明、标了 mover）。包围盒整个落在框里的就留着
// 传送带（解锁后才出现、落地后源工程也走实时渲染）：后期那张图里要有
const WD = await import('./world.js'), KEEPG = new Set((WD.conv || []).map((c) => c.g));
const inKeep = (o) => { for (let p = o; p; p = p.parent) if (KEEPG.has(p)) return true; return false; };
const KEEP = window.__KEEPBOX || [[-5.45, 0.3, -8.95, -0.95, 0.46, -4.45]], bb = new THREE.Box3();
const all = [], hide = [];
S.traverse((o) => { if (o.isMesh || o.isSprite || o.isPoints || o.isLine) all.push(o); });
function decide() {
  hide.length = 0;
  for (const o of all) {
    if (!o.visible) continue;
    const m = m0(o), tr = !o.userData.maskMat && (!m || m.transparent || o.isSprite || o.isPoints || o.isLine);
    let h = up(o, 'ui') || tr || (up(o, 'mover') && !inBig(o)) || o.isSkinnedMesh;
    if (h && !o.isSkinnedMesh && !up(o, 'ui') && !o.isSprite && !o.isPoints && KEEP.length) { bb.setFromObject(o); if (KEEP.some((k) => bb.min.x >= k[0] && bb.min.y >= k[1] && bb.min.z >= k[2] && bb.max.x <= k[3] && bb.max.y <= k[4] && bb.max.z <= k[5])) h = false; }
    if (h && !tr && o.visible && inKeep(o)) h = false;
    if (!h && DROP.length) for (let p = o; p; p = p.parent) if (p.name && DROP.some((r) => new RegExp(r).test(p.name))) { h = true; break; }
    if (h) { o.visible = false; hide.push(o); }
  }
}
// ---- 烘焙相机
const L0 = new THREE.Vector3(0, 0, 0), probe = new THREE.PerspectiveCamera();
probe.position.copy(L0).addScaledVector(C.BACK, D); probe.lookAt(L0); probe.updateMatrixWorld();
const RX = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 0), UY = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 1), FZ = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 2).negate();
const REACH = window.__REACH || [-6.4, 5.0, -9.2, 2.2];
let r0 = 1e9, r1 = -1e9, u0 = 1e9, u1 = -1e9;
for (const x of [REACH[0], REACH[1]]) for (const z of [REACH[2], REACH[3]]) { const p = new THREE.Vector3(x, 0, z); r0 = Math.min(r0, p.dot(RX)); r1 = Math.max(r1, p.dot(RX)); u0 = Math.min(u0, p.dot(UY)); u1 = Math.max(u1, p.dot(UY)); }
const MR = window.__MR ?? 4.6, MU = window.__MU ?? 8.4;
r0 -= MR; r1 += MR; u0 -= MU; u1 += MU;
const fullW = Math.round((r1 - r0) * PPM / 16) * 16, fullH = Math.round((u1 - u0) * PPM / 16) * 16;
const Wm = fullW / PPM, Hm = fullH / PPM;
const Lk = RX.clone().multiplyScalar((r0 + r1) / 2).addScaledVector(UY, (u0 + u1) / 2);
Lk.addScaledVector(FZ, -Lk.y / FZ.y);   // 注视点沿视线挪到地面 y = 0
const near = D - 60, far = D + 60;
const TW = C.W, TH = C.H, M = 120, IW = TW - 2 * M, IH = TH - 2 * M;
const nx = Math.ceil(fullW / IW), ny = Math.ceil(fullH / IH);
function setCam() {
  cam.fov = 2 * Math.atan(Hm / 2 / D) * 180 / Math.PI; cam.aspect = Wm / Hm; cam.near = near; cam.far = far;
  cam.position.copy(Lk).addScaledVector(FZ, -D); cam.up.set(0, 1, 0); cam.lookAt(Lk); cam.updateMatrixWorld();
}
function tileCam(i, j) {
  setCam();
  const ox = i * IW, oy = j * IH;
  cam.setViewOffset(fullW, fullH, ox - M, oy - M, TW, TH); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const cx = (ox + IW / 2) / fullW - 0.5, cy = 0.5 - (oy + IH / 2) / fullH;
  const p = Lk.clone().addScaledVector(RX, cx * Wm).addScaledVector(UY, cy * Hm); p.addScaledVector(FZ, -p.y / FZ.y);
  C.placeMoon(p);   // 阴影框跟着这一块的中心走
  return { target: p, width: IW / PPM * TW / IW };
}
const mk = () => { const cv = document.createElement('canvas'); cv.width = fullW; cv.height = fullH; return cv; };
const buf = new Uint8Array(TW * TH * 4);
function grab(cv, ox, oy) {
  gl.readPixels(0, 0, TW, TH, gl.RGBA, gl.UNSIGNED_BYTE, buf);
  const g = cv.getContext('2d'), w = Math.min(IW, fullW - ox), h = Math.min(IH, fullH - oy), id = g.createImageData(w, h);
  for (let y = 0; y < h; y++) { const sy = TH - 1 - (M + y); id.data.set(buf.subarray((sy * TW + M) * 4, (sy * TW + M + w) * 4), y * w * 4); }
  for (let i = 3; i < id.data.length; i += 4) id.data[i] = 255;
  g.putImageData(id, ox, oy);
}
// ---- 颜色：每块重摆第 N 帧（placeAt 会改相机、灯），再换成烘焙相机走写实合成
const colCv = mk();
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
  window.__placeAt(N); decide();
  const c = tileCam(i, j);
  real.render(N, c, renderPost);
  grab(colCv, i * IW, j * IH);
  for (const o of hide) o.visible = true;
}
// ---- 深度：RG 16 位视深（near..far 线性）
window.__placeAt(N); decide();
const VS = `varying float vZ;
#include <common>
#include <skinning_pars_vertex>
void main(){
#include <begin_vertex>
#include <project_vertex>
vZ = -mvPosition.z; }`;
const FS = `uniform vec2 uNF; varying float vZ;
void main(){ float d = clamp((vZ - uNF.x) / (uNF.y - uNF.x), 0.0, 1.0); float v = floor(d * 65535.0 + 0.5); float hi = floor(v / 256.0); gl_FragColor = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, 0.0, 1.0); }`;
const dmat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uNF: { value: new THREE.Vector2(near, far) } }, side: THREE.DoubleSide });
const bg = S.background, fog = S.fog, ov = S.overrideMaterial, tm = R.toneMapping;
S.background = null; S.fog = null; S.overrideMaterial = dmat; R.toneMapping = THREE.NoToneMapping; R.setClearColor(0xffffff, 1);
const depCv = mk();
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { tileCam(i, j); R.setRenderTarget(null); R.clear(); R.render(S, cam); grab(depCv, i * IW, j * IH); }
S.background = bg; S.fog = fog; S.overrideMaterial = ov; R.toneMapping = tm;
for (const o of hide) o.visible = true;
cam.clearViewOffset();
const sun = C.moon.position.clone().sub(C.moon.target.position).normalize();
const png = (cv) => new Promise((ok) => cv.toBlob(ok, 'image/png'));
const meta = { fullW, fullH, ppm: PPM, D, near, far, fov: 2 * Math.atan(Hm / 2 / D) * 180 / Math.PI, aspect: Wm / Hm, Wm, Hm, L: Lk.toArray(), F: FZ.toArray(), R: RX.toArray(), U: UY.toArray(), reach: REACH, frame: N, sun: sun.toArray(), sunI: C.moon.intensity, sunC: C.moon.color.toArray(), hemiI: C.hemi.intensity, hemiS: C.hemi.color.toArray(), hemiG: C.hemi.groundColor.toArray() };
const res = { meta, tiles: [nx, ny], big: bigInfo };
res.c = await save(TAG + '/color.png', await png(colCv));
res.d = await save(TAG + '/depth.png', await png(depCv));
await save(TAG + '/meta.json', JSON.stringify(meta, null, 1));
return res;
