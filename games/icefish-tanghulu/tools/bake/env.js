// 底图烘焙（接在 classify.js 后面跑，用它的 window.__STATIC）：远处近正交相机（D = 3000，俯仰、偏航和成片相机一样），
// setViewOffset 分块走源工程自己的后期（描边、GTAO、泛光、调色）出颜色；再按同样的分块出 16 位视深（B 通道：河面 128）和水帘遮罩。
// 产物：build/icefish-tanghulu/bake/env/{color,depth,fall}.png + meta.json
const C = await import('./core.js'), THREE = C.THREE, W94 = await import('./w94.js'), { composer } = await import('./post.js');
const S = C.scene, cam = C.camera, R = C.renderer, gl = R.getContext();
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const PPM = +(window.__PPM || 64), D = 3000;
renderFrame(16 * 60);
// ---- 只留静止环境
const keep = new Set(window.__STATIC), all = [];
S.traverse((o) => { if (o.isMesh || o.isPoints || o.isSprite || o.isLine) all.push(o); });
const bb = new THREE.Box3();
for (const o of keep) { o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); if (bb.max.distanceTo(bb.min) < 2 && bb.min.length() < 1 && o.renderOrder >= 7) keep.delete(o); }   // 原点上三张屏幕卡片
// 剔除区（用户 12-01：瀑布下面的红方木筏去掉）：包围盒整个落在区里的静止网格连同它的描边壳一起去掉；岸边的雪团、浮冰（白 / 浅蓝、贴着下面水面）留着
const CUT = window.__CUT || [[-11.6, 0.6, -5.6, 0.5, 7.4, 12.6]];
const keepCol = new Set(['ffffff', 'bfd9e8']);
const cutSet = new Set();
for (const o of keep) {
  if (o.material && o.material.isShaderMaterial) continue;
  o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  for (const c of CUT) {
    if (bb.min.x < c[0] || bb.max.x > c[1] || bb.min.y < c[2] || bb.max.y > c[3] || bb.min.z < c[4] || bb.max.z > c[5]) continue;
    const col = o.material && o.material.color ? o.material.color.getHexString() : '';
    if (keepCol.has(col) && bb.max.y < -4.0) continue;
    cutSet.add(o);
  }
}
for (const o of [...keep]) if (cutSet.has(o) || (o.parent && cutSet.has(o.parent))) keep.delete(o);
window.__CUTN = cutSet.size;
for (const o of all) o.visible = keep.has(o);
// ---- 烘焙相机的基
const L0 = new THREE.Vector3(0, 0, 0), probe = new THREE.PerspectiveCamera();
probe.position.copy(L0).addScaledVector(C.BACK, D); probe.lookAt(L0); probe.updateMatrixWorld();
const RX = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 0), UY = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 1), FZ = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 2).negate();
// 主角能到的范围（焦点）+ 半个手机画面（横 ±5.6、竖 ±10.6 米，像平面上）
const REACH = window.__REACH || [-11.2, 4.9, -10.5, 4.3];
let r0 = 1e9, r1 = -1e9, u0 = 1e9, u1 = -1e9;
for (const x of [REACH[0], REACH[1]]) for (const z of [REACH[2], REACH[3]]) { const p = new THREE.Vector3(x, 0, z); r0 = Math.min(r0, p.dot(RX)); r1 = Math.max(r1, p.dot(RX)); u0 = Math.min(u0, p.dot(UY)); u1 = Math.max(u1, p.dot(UY)); }
const MR = window.__MR || 5.6, MU = window.__MU || 10.6;
r0 -= MR; r1 += MR; u0 -= MU; u1 += MU;
const fullW = Math.round((r1 - r0) * PPM / 8) * 8, fullH = Math.round((u1 - u0) * PPM / 8) * 8;
const Wm = fullW / PPM, Hm = fullH / PPM;
const Lk = RX.clone().multiplyScalar((r0 + r1) / 2).addScaledVector(UY, (u0 + u1) / 2);   // 像平面中心（过原点的那张平面上）
// 把注视点沿视线挪到 y = 0 上
const tt = -Lk.y / FZ.y; Lk.addScaledVector(FZ, tt);
const near = D - 90, far = D + 90;
cam.fov = 2 * Math.atan(Hm / 2 / D) * 180 / Math.PI; cam.aspect = Wm / Hm; cam.near = near; cam.far = far;
cam.position.copy(Lk).addScaledVector(FZ, -D); cam.up.set(0, 1, 0); cam.lookAt(Lk); cam.updateMatrixWorld();
const TW = C.W, TH = C.H, M = 96, IW = TW - 2 * M, IH = TH - 2 * M;
const nx = Math.ceil(fullW / IW), ny = Math.ceil(fullH / IH);
const mk = () => { const cv = document.createElement('canvas'); cv.width = fullW; cv.height = fullH; return cv; };
const buf = new Uint8Array(TW * TH * 4);
function grab(cv, ox, oy) {
  gl.readPixels(0, 0, TW, TH, gl.RGBA, gl.UNSIGNED_BYTE, buf);
  const g = cv.getContext('2d'), w = Math.min(IW, fullW - ox), h = Math.min(IH, fullH - oy), id = g.createImageData(w, h);
  for (let y = 0; y < h; y++) { const sy = TH - 1 - (M + y); id.data.set(buf.subarray((sy * TW + M) * 4, (sy * TW + M + w) * 4), y * w * 4); }
  for (let i = 3; i < id.data.length; i += 4) id.data[i] = 255;
  g.putImageData(id, ox, oy);
}
function tileCam(i, j) {
  const ox = i * IW, oy = j * IH;
  cam.setViewOffset(fullW, fullH, ox - M, oy - M, TW, TH); cam.updateProjectionMatrix();
  // 阴影框跟着这一块的中心走（地面上）
  const cx = (ox + IW / 2) / fullW - 0.5, cy = 0.5 - (oy + IH / 2) / fullH;
  const p = Lk.clone().addScaledVector(RX, cx * Wm).addScaledVector(UY, cy * Hm), tg = -p.y / FZ.y; p.addScaledVector(FZ, tg);
  C.placeSun(p);
  return [ox, oy];
}
// ---- 颜色
const colCv = mk();
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [ox, oy] = tileCam(i, j); composer.render(); grab(colCv, ox, oy); }
// ---- 深度 + 河面标记、水帘遮罩：换材质
const VS = `uniform float uW; varying float vZ;
#include <common>
void main(){ vec3 transformed = position + normal * uW;
#include <project_vertex>
vZ = -mvPosition.z; }`;
const FS_D = `uniform vec2 uNF; uniform float uWater; varying float vZ;
void main(){ float d = clamp((vZ - uNF.x) / (uNF.y - uNF.x), 0.0, 1.0); float v = floor(d * 65535.0 + 0.5); float hi = floor(v / 256.0); gl_FragColor = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, uWater, 1.0); }`;
const FS_M = `uniform float uWater; varying float vZ; void main(){ gl_FragColor = vec4(uWater, uWater, uWater, 1.0); }`;
const mats = new Map();
const dm = (fs, uw, water, extra = {}) => { const k = fs.length + '|' + uw + '|' + water + JSON.stringify(extra); if (!mats.has(k)) mats.set(k, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: { uW: { value: uw }, uNF: { value: new THREE.Vector2(near, far) }, uWater: { value: water } }, ...extra })); return mats.get(k); };
const orig = new Map();
for (const o of keep) orig.set(o, { m: o.material, v: o.visible, br: o.onBeforeRender });
const isFall = (o) => { o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); return bb.max.x < -3.5 && bb.min.z > 3.8 && bb.min.x > -15; };
function setPass(kind) {
  for (const o of keep) {
    const m = orig.get(o).m, uw = m.uniforms && m.uniforms.uW ? m.uniforms.uW.value : 0, hull = !!(m.uniforms && m.uniforms.uW && m.side === THREE.BackSide);
    o.onBeforeRender = () => {};
    o.visible = true;
    const water = m === W94.waterMaterial;
    if (kind === 'depth') {
      if (m.transparent && !water) { o.visible = false; continue; }
      o.material = dm(FS_D, hull ? uw : 0, water ? 128 / 255 : 0, { side: hull ? THREE.BackSide : m.side });
    } else {
      if (m.transparent && !water) { if (isFall(o)) o.material = dm(FS_M, 0, 1, { side: THREE.DoubleSide, depthWrite: false, transparent: false }); else o.visible = false; continue; }
      o.material = dm(FS_M, hull ? uw : 0, 0, { side: hull ? THREE.BackSide : m.side });
    }
  }
}
const bg = S.background;
const depCv = mk(), fallCv = mk();
for (const [kind, cv] of [['depth', depCv], ['fall', fallCv]]) {
  setPass(kind); S.background = null; R.setClearColor(0xffffff, 1);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { tileCam(i, j); R.setRenderTarget(null); R.clear(); R.render(S, cam); grab(cv, i * IW, j * IH); }
}
for (const o of keep) { const e = orig.get(o); o.material = e.m; o.visible = e.v; o.onBeforeRender = e.br; }
S.background = bg;
const png = (cv) => new Promise((ok) => cv.toBlob(ok, 'image/png'));
const meta = { fullW, fullH, ppm: PPM, D, near, far, fov: cam.fov, aspect: cam.aspect, Wm, Hm, L: Lk.toArray(), F: FZ.toArray(), R: RX.toArray(), U: UY.toArray(), reach: REACH, sunAz: -24, sunEl: 57.5 };
const res = { meta, tiles: [nx, ny], cut: window.__CUTN };
res.c = await save('env/color.png', await png(colCv));
res.d = await save('env/depth.png', await png(depCv));
res.f = await save('env/fall.png', await png(fallCv));
await save('env/meta.json', JSON.stringify(meta, null, 1));
return res;
