// 河里的东西：顺流漂下来的冰块（UE 冰块网格 bing + 简化的半透明冰材质，里面冻着糖葫芦串）、主角身边转的锤环、碎冰、坝桩。
// 冰材质照源工程 uei94.js 的思路收成一张图四个通道：R 雾面（Op）、G 边缘遮罩（mask）、B 裂纹（ck50）、A 白边（baibian）；
// 挨锤一下整块闪白、裂纹按挨的次数一层层出来（源工程 HIT 那套），碎的时候冰渣往外炸、冒白雾。
import * as THREE from 'three';
import { scene, camera, outline, toon, smoothNormals, WATER_Y, BAKE_VP, GRADE_GLSL, U, meta, shadowOnly, envMat, SUN } from './world.js';
import { bakedGeo } from './items.js';
import { clamp01, smooth, hash, lerp } from '../../../shared/playable/util.js';

let ICE_GEO = null, ICE_TEX = null, ICE_A = null, REFR_MAT = null, SH_GEO = null, SH_MAT = null;
const ICE_VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vNo; varying float vY, vWy;
void main(){ vUv = uv; vY = position.y; vNo = normal; vWy = (modelMatrix * vec4(position, 1.0)).y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }`;
// 正面、背面共用：参考片的冰是透亮的，「冰感」全靠几样白的东西——细白棱线、下半截一缕缕的白絮、贴水那圈白沫、挨锤的裂纹；面中间几乎不盖（透出折射层）
const ICE_FS = `uniform sampler2D tIce, tIceA; uniform float uHit, uCrack, uA, uBk, uWy, uTime; varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vNo; varying float vY, vWy;
void main(){
  vec4 t = vec4(texture2D(tIce, vUv).rgb, texture2D(tIceA, vUv).r);   // 白边单独一张灰度图：真机会把透明通道预乘进 RGB，数据不能放在 A 里（tools/icetex.py）
  float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
  vec3 an = abs(normalize(vNo));
  float line = smoothstep(0.05, 0.13, 1.0 - max(an.x, max(an.y, an.z)));   // 倒角上法线不朝坐标轴：细白棱线
  float low = smoothstep(0.15, -0.45, vY);
  float wisp = smoothstep(0.4, 0.8, t.r * (0.45 + 0.7 * low) + low * 0.38) * (0.35 + 0.65 * low);   // 一缕缕白絮，越往下越多
  float n2 = texture2D(tIce, vUv * 2.3 + vec2(uTime * 0.04, uTime * 0.025)).r;
  float foam = smoothstep(0.16, 0.0, vWy - uWy) * smoothstep(0.35, 0.75, n2);   // 贴水那圈白沫，随时间慢慢挪
  float ck = t.b * uCrack;
  float w = clamp(line * 0.95 + wisp * 0.8 + foam * 0.85 + t.a * 0.35 + ck, 0.0, 1.0);
  vec3 c = mix(vec3(0.78, 0.92, 1.0), vec3(1.0), w);
  c = mix(c, vec3(1.0), uHit);
  float a = clamp(0.03 + 0.18 * fr + w * 0.92 + uHit * 0.55, 0.0, 0.95) * uA * uBk;
  gl_FragColor = vec4(c, a);
#include <colorspace_fragment>
}`;
// 折射层（2026-12-02 照参考片 GOF3D9735 的透明冰加）：冰的正面先画一层「透过冰看到的河」——不另渲一遍场景、不抓屏，
// 直接按折射后的视线落到河面的那个点去查底图（底图就是烘焙相机拍的，世界点用 BAKE_VP 一投就是底图 UV），每像素只多一次取图。
// 不透明、不写深度、在不透明物体里最先画：冻在里面的串、走到冰后面的人照常画在它上面，再盖正面的雾面 / 白边 / 裂纹（ICE_FS）。
// 冰和冰叠在一起时按离镜头远近排（renderOrder，game.js 每帧摆冰时设），远的先画。底图颜色是显示空间的，这层不做色彩空间转换。
const REFR_VS = `varying vec3 vW; varying vec3 vNw;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vNw = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`;
const REFR_FS = `uniform sampler2D tCol, tSh; uniform mat4 uBVP, uShVP; uniform vec4 uGr; uniform vec3 uShCol, uSun; uniform vec2 uFlR; uniform float uK, uWy, uTime;
varying vec3 vW; varying vec3 vNw;
${GRADE_GLSL}
void main(){
  vec3 N = normalize(vNw), V = normalize(vW - cameraPosition);
  if (dot(N, V) > 0.0) N = -N;
  vec3 r = refract(V, N, 1.0 / 1.31);
  float yw = min(uWy, vW.y - 0.35);   // 冲下瀑布的冰：往它自己下面找
  vec3 h0 = vW + V * ((yw - vW.y) / min(V.y, -0.05)), h1 = vW + r * ((yw - vW.y) / min(r.y, -0.05));
  vec3 hp = h0 + (h1 - h0) * uK;      // 冰不厚，真实折射偏得太少，放大几倍才有参考片里那种「一个面一个错位」的样子
  // 动起来：透过冰看到的水面一直在晃（两组正弦叠起来，按落点位置和时间走）
  float t = uTime;
  hp.xz += 0.045 * vec2(sin(hp.z * 3.7 + t * 2.1) + sin(hp.x * 5.3 - t * 1.6), cos(hp.x * 4.1 + t * 1.8) + cos(hp.z * 6.2 - t * 2.4));
  vec4 c = uBVP * vec4(hp, 1.0); vec2 uv = c.xy / c.w * 0.5 + 0.5;
  // 水面细节顺着河流走（和底图的河面同一个流速、两相交替，world.js ENV_FS 的简化版）
  float ph = fract(t), ph2 = fract(t + 0.5), wb = abs(ph * 2.0 - 1.0);
  vec2 u1 = uv - uFlR * ph, u2 = uv - uFlR * ph2;
  vec3 col = textureLod(tCol, uv, 3.0).rgb + mix(texture2D(tCol, u1).rgb - textureLod(tCol, u1, 3.0).rgb, texture2D(tCol, u2).rgb - textureLod(tCol, u2, 3.0).rgb, wb) * 1.2;
  // 落点在影子里就暗下去：冰自己的影子正好落在它下面，透过冰看到的那片水是深蓝的（参考片）；底图不带会动的影子，所以这里要自己查阴影图
  vec4 sc = uShVP * vec4(hp.x, uWy, hp.z, 1.0); vec3 s3 = sc.xyz / sc.w * 0.5 + 0.5;
  float sh = 0.0;
  if (s3.x > 0.0 && s3.x < 1.0 && s3.y > 0.0 && s3.y < 1.0) { vec2 o = vec2(1.5 / 1024.0); sh = (step(texture2D(tSh, s3.xy + o).r, s3.z - 0.004) + step(texture2D(tSh, s3.xy - o).r, s3.z - 0.004)) * 0.5; }
  col *= mix(vec3(1.0), uShCol, sh * 0.75);
  float path = clamp(length(h1 - vW) * 0.8, 0.0, 1.0);   // 光在冰里走得越远越蓝
  col = mix(col, col * vec3(0.78, 0.92, 1.0) + vec3(0.05, 0.10, 0.15), 0.4 + 0.3 * path);
  float fr = 0.05 + 0.95 * pow(1.0 - abs(dot(N, V)), 3.0);
  vec3 R = reflect(V, N), sky = mix(vec3(0.62, 0.8, 0.97), vec3(1.0), smoothstep(-0.1, 0.9, R.y));
  col = mix(col, sky, fr * 0.5) + vec3(0.02, 0.04, 0.05);   // 每个面按朝向反一点天光，面和面才分得开
  col += vec3(1.0) * pow(max(dot(R, uSun), 0.0), 60.0) * 0.9;   // 太阳的高光：一个面一块亮斑，冰块跟着转时一闪一闪
  gl_FragColor = vec4(grade_(col, uGr), 1.0);
}`;
export function initIce(models, tex) {
  let g = null; models.ice.scene.traverse((o) => { if (!g && o.isMesh) g = bakedGeo(o); });
  g.computeBoundingBox(); const bb = g.boundingBox, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
  g.translate(-c.x, -c.y, -c.z); g.scale(1 / sz.y, 1 / sz.y, 1 / sz.y); g.computeBoundingSphere();   // 单位冰块（±0.5），和源工程 UEI_GEO 一样
  ICE_GEO = g; ICE_TEX = tex.ice; ICE_TEX.flipY = false; ICE_TEX.wrapS = ICE_TEX.wrapT = THREE.RepeatWrapping; ICE_TEX.colorSpace = THREE.NoColorSpace; ICE_TEX.needsUpdate = true;
  ICE_A = tex.iceA; ICE_A.flipY = false; ICE_A.wrapS = ICE_A.wrapT = THREE.RepeatWrapping; ICE_A.colorSpace = THREE.NoColorSpace; ICE_A.needsUpdate = true;
  REFR_MAT = new THREE.ShaderMaterial({ vertexShader: REFR_VS, fragmentShader: REFR_FS, depthWrite: false,
    uniforms: { tCol: { value: tex.col }, uBVP: { value: BAKE_VP }, uGr: U.uGr, uK: { value: 2.2 }, uWy: { value: WATER_Y }, uTime: U.uTime, uSun: { value: SUN },
      tSh: envMat.uniforms.tSh, uShVP: envMat.uniforms.uShVP, uShCol: envMat.uniforms.uShCol, uFlR: envMat.uniforms.uFlR } });
  SH_GEO = new THREE.BoxGeometry(0.94, 0.94, 0.94); SH_MAT = new THREE.MeshBasicMaterial();
  initHammer(models.hammer);
  initShards();
}
// 一块冰：两层（先背面再正面，半透明不写深度），里面的串是 items 里的普通物品，贴着冰心走
export function makeIce(size) {
  const u = { tIce: { value: ICE_TEX }, tIceA: { value: ICE_A }, uHit: { value: 0 }, uCrack: { value: 0 }, uA: { value: 1 }, uBk: { value: 1 }, uWy: { value: WATER_Y }, uTime: U.uTime };
  const back = new THREE.Mesh(ICE_GEO, new THREE.ShaderMaterial({ vertexShader: ICE_VS, fragmentShader: ICE_FS, uniforms: { ...u, uBk: { value: 0.55 } }, transparent: true, depthWrite: false, side: THREE.BackSide }));
  const front = new THREE.Mesh(ICE_GEO, new THREE.ShaderMaterial({ vertexShader: ICE_VS, fragmentShader: ICE_FS, uniforms: u, transparent: true, depthWrite: false, side: THREE.FrontSide }));
  back.renderOrder = 5; front.renderOrder = 6;   // 背面 uBk 淡一点：透过冰看得到后面的棱
  const refr = new THREE.Mesh(ICE_GEO, REFR_MAT);
  const sh = new THREE.Mesh(SH_GEO, SH_MAT); sh.castShadow = true; sh.visible = false; shadowOnly.add(sh);   // 冰在河面上投一块影子（参考片里冰下面一块深蓝）
  const g = new THREE.Group(); g.add(refr, back, front, sh); g.userData.refr = refr; g.userData.sh = sh; g.scale.setScalar(size); g.userData.u = u; scene.add(g);
  return g;
}
export function killIce(g) { scene.remove(g); shadowOnly.delete(g.userData.sh); for (const m of g.children) if (m.material !== REFR_MAT && m.material !== SH_MAT) m.material.dispose(); }
// 折射层按离镜头远近排（不写深度，远的先画、近的盖上去）；镜头朝向固定，按世界位置在视线方向上的投影排就行
export function orderIce(g) { const F = meta.F; g.userData.refr.renderOrder = -100 - (g.position.x * F[0] + g.position.y * F[1] + g.position.z * F[2]); }

// ------------------------------------------------------------------ 锤环：源工程 it94.js 的 hammer()（木柄、两道缠布、石头锤头、螺栓），部件合成一个顶点色网格，n 把实例化绕主角转
let HAM = null;
function initHammer(gltf) {
  const parts = [];
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = bakedGeo(o, gltf.scene), n = g.attributes.position.count, col = new Float32Array(n * 3), mc = o.material.color;
    const vc = g.attributes.color;
    for (let i = 0; i < n; i++) { const r = vc ? vc.getX(i) : 1, gg = vc ? vc.getY(i) : 1, b = vc ? vc.getZ(i) : 1; col[i * 3] = r * mc.r; col[i * 3 + 1] = gg * mc.g; col[i * 3 + 2] = b * mc.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.deleteAttribute('uv');
    parts.push(g.index ? g.toNonIndexed() : g);
  });
  // 合并：只留 position / normal / color
  let N = 0; for (const p of parts) N += p.attributes.position.count;
  const pos = new Float32Array(N * 3), nrm = new Float32Array(N * 3), col = new Float32Array(N * 3); let o = 0;
  for (const p of parts) { pos.set(p.attributes.position.array, o * 3); nrm.set(p.attributes.normal.array, o * 3); col.set(p.attributes.color.array, o * 3); o += p.attributes.position.count; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  smoothNormals(g);
  const m = toon(new THREE.MeshLambertMaterial({ vertexColors: true }), { rim: 0.3, amb: 0.2 });
  HAM = new THREE.InstancedMesh(g, m, HAM_MAX); HAM.castShadow = true; HAM.frustumCulled = false; HAM.count = 0;
  HAM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(HAM_MAX * 3).fill(1), 3);
  scene.add(HAM); outline(HAM, 0.014, 0x15171c);
  // 转起来的白色弧光（源工程 swooshes：锤头扫过的一圈淡白）+ 水面上一圈深色的影
  ring.mat = new THREE.ShaderMaterial({ uniforms: { uA: { value: 0 }, uT: { value: 0 }, uN: { value: 3 } }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uA, uT, uN; varying vec2 vP;
void main(){ float r = length(vP), a = atan(vP.y, vP.x);
  float band = smoothstep(0.62, 0.8, r) * (1.0 - smoothstep(0.92, 1.0, r));
  float sw = fract((a / 6.2831853) * uN - uT * uN); sw = pow(sw, 3.0);
  float shade = (1.0 - smoothstep(0.0, 1.0, r)) * 0.25;
  vec3 c = mix(vec3(0.05, 0.17, 0.42), vec3(1.0), sw * band);
  float al = max(shade, band * sw * 0.55) * uA;
  if (al < 0.003) discard; gl_FragColor = vec4(c, al);
#include <colorspace_fragment>
}` });
  RING_G = new THREE.CircleGeometry(1, 48); RING_G.rotateX(-Math.PI / 2);
  for (let i = 0; i < 3; i++) ringAt(i);   // 主角 + 两个帮手：建场时就建好，别在玩的时候新建
}
// 锤环可以有好几副（主角 + 帮手）：每帧 beginHammers()，每副 drawHammers(…)，最后 endHammers()。弧光每副一个网格、材质各一份
const HAM_MAX = 24; let RING_G = null, hamN = 0, ringN = 0;
const ring = { mat: null }, rings = [];
function ringAt(i) {
  if (!rings[i]) { const m = new THREE.Mesh(RING_G, ring.mat.clone()); m.renderOrder = 4; m.visible = false; scene.add(m); rings[i] = m; }
  return rings[i];
}
export function beginHammers() { hamN = 0; ringN = 0; }
export function endHammers() {
  HAM.count = hamN; HAM.instanceMatrix.needsUpdate = true; HAM.instanceColor.needsUpdate = true;
  if (HAM.userData.lineMesh) HAM.userData.lineMesh.count = hamN;
  for (let i = ringN; i < rings.length; i++) rings[i].visible = false;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();
// p：中心（世界），n 把，R 半径，ang 整体转角，show 0..1（弹出 / 收起），flash[i] 每把的闪白
export function drawHammers(p, n, R, ang, show, flash, t) {
  if (show < 0.01 || hamN + n > HAM_MAX) return;
  const k = R / 1.17 * (0.3 + 0.7 * show);
  for (let i = 0; i < n; i++) {
    const a = ang + i / n * Math.PI * 2;
    _e.set(0, a, 0); _q.setFromEuler(_e); _p.set(p[0], p[1], p[2]); _s.set(k, k * (0.6 + 0.4 * show), k);
    _m.compose(_p, _q, _s); HAM.setMatrixAt(hamN + i, _m);
    const f = flash ? flash[i] || 0 : 0; _c.setScalar(1 + 2.2 * f); HAM.setColorAt(hamN + i, _c);
  }
  hamN += n;
  const rm = ringAt(ringN++), u = rm.material.uniforms;
  rm.visible = true; rm.position.set(p[0], WATER_Y + 0.05, p[2]); rm.scale.setScalar(R * 1.25 * show);
  u.uA.value = show; u.uT.value = -ang / (Math.PI * 2); u.uN.value = n;
}
// 锤子 i 当前的水平角（Three 的 rotation.y = a 时，局部 +x 指向 (cos a, -sin a)）
export const hammerDir = (ang, i, n) => { const a = ang + i / n * Math.PI * 2; return [Math.cos(a), -Math.sin(a)]; };

// ------------------------------------------------------------------ 碎冰：一圈冰渣往外炸（实例化小方块，抛物线下落、缩小）+ 白雾
let SH = null; const shards = [];
function initShards() {
  const g = new THREE.BoxGeometry(1, 1, 1);
  const m = new THREE.MeshLambertMaterial({ color: 0xdff0ff, emissive: 0x6a8cb0, transparent: true, opacity: 0.85, depthWrite: false });
  SH = new THREE.InstancedMesh(g, m, 160); SH.frustumCulled = false; SH.count = 0; SH.renderOrder = 7; scene.add(SH);
}
export function burstIce(p, size, t) {
  const n = Math.round(10 + size * 10);
  for (let i = 0; i < n; i++) {
    const a = hash(t * 7.1 + i * 3.3) * Math.PI * 2, sp = 1.6 + hash(i * 1.7 + t) * 2.4 * size, up = 2.2 + hash(i * 5.1 + t) * 2.5;
    shards.push({ p: [p[0] + Math.cos(a) * size * 0.3, p[1], p[2] + Math.sin(a) * size * 0.3], v: [Math.cos(a) * sp, up, Math.sin(a) * sp], t0: t, s: (0.08 + hash(i * 9.3 + t) * 0.14) * Math.sqrt(size), r: hash(i) * 6 });
  }
  if (shards.length > 160) shards.splice(0, shards.length - 160);
}
export function updateShards(t, dt) {
  let n = 0;
  for (let i = shards.length - 1; i >= 0; i--) {
    const s = shards[i], k = (t - s.t0) / 0.75;
    if (k >= 1) { shards.splice(i, 1); continue; }
    s.v[1] -= 12 * dt; s.p[0] += s.v[0] * dt; s.p[1] = Math.max(WATER_Y, s.p[1] + s.v[1] * dt); s.p[2] += s.v[2] * dt;
    _e.set(s.r + k * 6, s.r * 2 + k * 4, 0); _q.setFromEuler(_e); const sc = s.s * (1 - k * 0.7); _s.set(sc, sc, sc); _p.set(s.p[0], s.p[1], s.p[2]);
    _m.compose(_p, _q, _s); SH.setMatrixAt(n++, _m);
  }
  SH.count = n; SH.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ 坝：700 买下后 13 根木桩从水里一根根冒出来（源工程 w94.js damPosts：沿口上游约 0.7 米，露出水面约 1.2 米）
export function makeDamPost() {
  const r = 0.2, h = 2.2, g = new THREE.CylinderGeometry(r, r * 1.02, h, 16, 1);
  g.translate(0, h / 2, 0);
  const n = g.attributes.position.count, col = new Float32Array(n * 3), side = new THREE.Color(0xd08a50), top = new THREE.Color(0xe1d6c2);
  for (let i = 0; i < n; i++) { const c = g.attributes.normal.getY(i) > 0.5 ? top : side; col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, toon(new THREE.MeshLambertMaterial({ vertexColors: true }), { rim: 0.2, amb: 0.15 })); m.castShadow = true; scene.add(m);
  outline(m, 0.02, 0x2a160a);
  return m;
}
export { camera };
