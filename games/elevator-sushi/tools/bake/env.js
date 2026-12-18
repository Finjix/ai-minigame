// 固定源工程朝向，用原始后处理烘焙上层、滑梯和下层所在的同一世界。
const THREE = T, scene = C.scene, cam = C.camera, R = C.renderer, gl = R.getContext();
const PPM = 112, D = 3000;
const staticMeshes = new Set(), transform = new Map(), excluded = new Set();
H.hero.traverse(o => excluded.add(o));
U.MDBG51().wheel.children[0].traverse(o => excluded.add(o));
// 乘客、厨师、客人、打包机均用模型实时绘制。入场后才能看到的最后四张案板取已展开状态。
for (let t = 11; t <= 18; t++) {
  frame(t);
  const drawn = new Set();
  scene.traverseVisible(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || excluded.has(o)) return;
    const m = o.material;
    if (m?.transparent && m?.map && o.renderOrder === 2) return;
    const b = o.geometry.attributes.position.count;
    if (b === 3470 && o.parent === U.UPPER) return;
    if (t === 11) { staticMeshes.add(o); transform.set(o, o.matrixWorld.clone()); }
    else if (staticMeshes.has(o) && !o.matrixWorld.equals(transform.get(o))) staticMeshes.delete(o);
    drawn.add(o);
  });
  for (const o of staticMeshes) if (!drawn.has(o)) staticMeshes.delete(o);
}
frame(13);
const orig = new Map();
scene.traverse(o => {
  if (o.isMesh || o.isPoints || o.isSprite || o.isLine) {
    orig.set(o, { material:o.material, visible:o.visible, render:o.onBeforeRender });
    if (!staticMeshes.has(o)) o.visible = false;
  }
});
const oldCam = cam.clone(), bg = scene.background;
try {
// ---- 烘焙相机的基
const L0 = new THREE.Vector3(0, 0, 0), probe = new THREE.PerspectiveCamera();
probe.position.copy(L0).addScaledVector(C.BACK, D); probe.lookAt(L0); probe.updateMatrixWorld();
const RX = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 0), UY = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 1), FZ = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 2).negate();

const r0 = -11, r1 = 21, u0 = -17, u1 = 18;
const fullW = Math.round((r1 - r0) * PPM / 8) * 8, fullH = Math.round((u1 - u0) * PPM / 8) * 8;
const Wm = fullW / PPM, Hm = fullH / PPM;
const Lk = RX.clone().multiplyScalar((r0 + r1) / 2).addScaledVector(UY, (u0 + u1) / 2);   // 像平面中心（过原点的那张平面上）
// 把注视点沿视线挪到 y = 0 上
const tt = -Lk.y / FZ.y; Lk.addScaledVector(FZ, tt);
const near = D - 38, far = D + 38;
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
const VS = `uniform float uW; varying float vZ;
#include <common>
void main(){ vec3 transformed = position + normal * uW;
#include <project_vertex>
vZ = -mvPosition.z; }`;
const FS_D = `uniform vec2 uNF; uniform float uWater; varying float vZ;
void main(){ float d = clamp((vZ - uNF.x) / (uNF.y - uNF.x), 0.0, 1.0); float v = floor(d * 65535.0 + 0.5); float hi = floor(v / 256.0); gl_FragColor = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, uWater, 1.0); }`;

const materials = new Map();
for (const o of staticMeshes) {
  const m = o.material;
  const water = m?.color?.getHexString() === '16a4cc';
  if (m?.transparent && !water) { o.visible = false; continue; }
  const hull = m.uniforms?.uW && m.side === T.BackSide;
  const width = hull ? m.uniforms.uW.value : 0;
  const key = [width,water,m.side].join();
  if (!materials.has(key)) materials.set(key, new T.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS_D, side:m.side ?? T.DoubleSide,
    uniforms: {uW:{value:width},uNF:{value:new T.Vector2(near,far)},uWater:{value: water ? 1 : 0}}
  }));
  o.onBeforeRender = () => {};
  o.material = materials.get(key);
}
const depCv = mk();
scene.background = null; R.setClearColor(0xffffff, 1);
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
  const [ox, oy] = tileCam(i, j); R.setRenderTarget(null); R.clear(); R.render(scene, cam); grab(depCv, ox, oy);
}
const png = cv => new Promise(ok => cv.toBlob(ok, 'image/png'));
const meta = { fullW, fullH, ppm: PPM, D, near, far, fov: cam.fov, aspect: cam.aspect, Wm, Hm, L: Lk.toArray(), F: FZ.toArray(), R: RX.toArray(), U: UY.toArray() };
await save('env/color.png', await png(colCv));
await save('env/depth.png', await png(depCv));
await save('env/meta.json', JSON.stringify(meta));
return {meta, static:staticMeshes.size};
} finally {
  cam.copy(oldCam); scene.background = bg;
  for (const [o, rec] of orig) {o.visible = rec.visible; o.material = rec.material; o.onBeforeRender = rec.render;}
  frame(0);
}
