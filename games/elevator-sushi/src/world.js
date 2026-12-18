// 沿用糖葫芦版的远距分块烘焙相机、实例描边与阴影图。R89 的两层地面和滑道共用一张视深图。
import * as THREE from 'three';
import { getMainCanvas, sysInfo, isWx, query } from '../../../shared/playable/platform.js';
export let inputAxes;

export let renderer, scene, camera, meta, W = 1080, H = 1920, canvas;
export const U = {   // 全局共享 uniform
  uRes: { value: new THREE.Vector2(1, 1) },
  uTime: { value: 0 },
  uVig: { value: 0.0 },   // 底图已经过源工程后处理（调色、描边），不另加暗角
  // 整体调色（卡通版默认不调）：sRGB 里做——增益、中间调伽马（< 1 提亮）、饱和度、对比。?gr=增益,伽马,饱和,对比 调
  uGr: { value: new THREE.Vector4(...((query.gr || '1,1,1,1').split(',').map(Number))) },
};
const SA = 188 * Math.PI / 180, SE = 50 * Math.PI / 180;
export const SUN = new THREE.Vector3(Math.cos(SE) * Math.cos(SA), Math.sin(SE), Math.cos(SE) * Math.sin(SA)).normalize();

export function initRenderer() {
  canvas = getMainCanvas();
  const si = sysInfo();
  const dpr = Math.min(si.dpr, 2);
  canvas.width = Math.round(si.w * dpr); canvas.height = Math.round(si.h * dpr);
  const attrs = { alpha: false, depth: true, stencil: false, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
  const gl = canvas.getContext('webgl2', attrs);
  if (!gl) throw new Error('WebGL2 不可用');
  renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x2a3440, 1);
  renderer.autoClear = false;
  W = 1080; H = Math.round(1080 * canvas.height / canvas.width);
  U.uRes.value.set(canvas.width, canvas.height);
  scene = new THREE.Scene();
  return { renderer, W, H };
}

// ------------------------------------------------------------------ 相机
let FULL = null;
export const view = { cx: 0, cy: 0, w: 0, h: 0, zoom: 1 };
export function initCamera(m) {
  meta = inputAxes = m;
  const Lk = new THREE.Vector3(...m.L), F = new THREE.Vector3(...m.F);
  camera = new THREE.PerspectiveCamera(m.fov, m.aspect, m.near, m.far);
  camera.position.copy(Lk).addScaledVector(F, -m.D);
  camera.up.set(0, 1, 0); camera.lookAt(Lk); camera.updateMatrixWorld();
  FULL = camera.clone(); FULL.updateProjectionMatrix(); FULL.updateMatrixWorld();
  BAKE_VP.multiplyMatrices(FULL.projectionMatrix, FULL.matrixWorldInverse);
}
export const BAKE_VP = new THREE.Matrix4();
const _v = new THREE.Vector3();
// 世界点 → 大图像素（左上原点）
export function bigPx(x, y, z, out = [0, 0]) {
  _v.set(x, y, z).project(FULL);
  out[0] = (_v.x * 0.5 + 0.5) * meta.fullW; out[1] = (0.5 - _v.y * 0.5) * meta.fullH; return out;
}
// 镜头：看哪个世界点、横向看多少米（推拉）
export const VIEW_M = 9.6;
export function setView(px, py, meters) {
  const w = meters * meta.ppm, h = w * canvas.height / canvas.width;
  let x = px - w / 2, y = py - h / 2;
  x = Math.max(0, Math.min(meta.fullW - w, x)); y = Math.max(0, Math.min(meta.fullH - h, y));
  view.cx = x + w / 2; view.cy = y + h / 2; view.w = w; view.h = h;
  camera.setViewOffset(meta.fullW, meta.fullH, x, y, w, h);
  camera.updateProjectionMatrix();
  envMat.uniforms.uWin.value.set(x / meta.fullW, y / meta.fullH, w / meta.fullW, h / meta.fullH);
}
// 世界点 → UI 逻辑坐标（W×H）
export function toUI(x, y, z, out = [0, 0]) {
  _v.set(x, y, z).project(camera);
  out[0] = (_v.x * 0.5 + 0.5) * W; out[1] = (0.5 - _v.y * 0.5) * H; return out;
}

export const GRADE_GLSL = `vec3 grade_(vec3 c, vec4 g){ c = pow(max(c * g.x, 0.0), vec3(g.y)); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, g.z); return clamp((c - 0.5) * g.w + 0.5, 0.0, 1.0); }`;
// ------------------------------------------------------------------ 环境
const ENV_VS = `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const ENV_FS = `precision highp float;
uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tSh;
uniform vec4 uWin; uniform vec2 uRes; uniform vec2 uNF; uniform float uTime;
uniform vec3 uCamPos; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform float uWm; uniform float uHm; uniform float uD;
uniform mat4 uShVP; uniform float uShOn; uniform vec3 uShCol; uniform float uVig; uniform vec4 uGr; uniform vec2 uBig;
${GRADE_GLSL}
float hn(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 s = gl_FragCoord.xy / uRes;
  vec2 bt = vec2(uWin.x + s.x * uWin.z, uWin.y + (1.0 - s.y) * uWin.w);
  vec2 tuv = vec2(bt.x, 1.0 - bt.y);
  vec3 dp = texture2D(tDep, tuv).rgb;
  float d16 = (floor(dp.r * 255.0 + 0.5) * 256.0 + floor(dp.g * 255.0 + 0.5)) / 65535.0;
  float vz = mix(uNF.x, uNF.y, min(1.0, d16 + 17.0/65535.0));
  bool water = dp.b > 0.5;
  vec2 r = water ? (vec2(sin(tuv.y*380.0 + uTime*2.6),cos(tuv.x*520.0+uTime*1.7)) / uBig) : vec2(0.0);
  vec3 col = texture2D(tCol, tuv+r).rgb;
  // 世界坐标（烘焙相机的射线），查会动的东西的影子
  vec2 q = vec2((bt.x - 0.5) * uWm, (0.5 - bt.y) * uHm);
  vec3 P = uCamPos + (uR * q.x + uU * q.y) * (vz / uD) + uF * vz;
  if (uShOn > 0.5) {
    vec4 sc = uShVP * vec4(P, 1.0); vec3 sp3 = sc.xyz / sc.w * 0.5 + 0.5;
    if (sp3.x > 0.0 && sp3.x < 1.0 && sp3.y > 0.0 && sp3.y < 1.0) {
      float sh = 0.0, b = 0.004; vec2 o = vec2(1.0 / 1024.0);
      sh += step(texture2D(tSh, sp3.xy).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(o.x, o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(-o.x, o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy + vec2(o.x, -o.y) * 1.5).r, sp3.z - b);
      sh += step(texture2D(tSh, sp3.xy - vec2(o.x, o.y) * 1.5).r, sp3.z - b);
      sh /= 5.0;
      col *= mix(vec3(1.0), uShCol, sh * (water ? 0.6 : 1.0));
    }
  }
  col = grade_(col, uGr);
  vec2 d = s - 0.5; col *= 1.0 - uVig * smoothstep(0.35, 0.85, length(d * vec2(1.0, 1.25)));
  gl_FragColor = vec4(col, 1.0);
  float vzd = water ? vz + 0.8 : vz;
  float zn = (uNF.y + uNF.x) / (uNF.y - uNF.x) - 2.0 * uNF.y * uNF.x / ((uNF.y - uNF.x) * vzd);
  gl_FragDepth = d16 > 0.9998 ? 1.0 : zn * 0.5 + 0.5;
}`;
export let envMat, envMesh;
export const shadow = { rt: null, cam: null, on: true };
const SH_R = 13;
export function initEnv(tex) {
  const { col, dep } = tex;
  col.colorSpace = THREE.NoColorSpace; col.generateMipmaps = true; col.minFilter = THREE.LinearMipmapLinearFilter; col.magFilter = THREE.LinearFilter; col.anisotropy = 4; col.needsUpdate = true;
  dep.colorSpace = THREE.NoColorSpace; dep.generateMipmaps = false; dep.minFilter = dep.magFilter = THREE.NearestFilter; dep.needsUpdate = true;
  shadow.rt = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: true });
  shadow.rt.depthTexture = new THREE.DepthTexture(1024, 1024); shadow.rt.depthTexture.type = THREE.UnsignedIntType;
  shadow.cam = new THREE.OrthographicCamera(-SH_R, SH_R, SH_R, -SH_R, 1, 80);
  const m = meta, Lk = new THREE.Vector3(...m.L), F = new THREE.Vector3(...m.F);
  envMat = new THREE.ShaderMaterial({
    vertexShader: ENV_VS, fragmentShader: ENV_FS,
    uniforms: {
      tCol: { value: col }, tDep: { value: dep }, tSh: { value: shadow.rt.depthTexture },

      uWin: { value: new THREE.Vector4(0, 0, 1, 1) }, uRes: U.uRes, uNF: { value: new THREE.Vector2(m.near, m.far) }, uTime: U.uTime,
      uCamPos: { value: Lk.clone().addScaledVector(F, -m.D) }, uR: { value: new THREE.Vector3(...m.R) }, uU: { value: new THREE.Vector3(...m.U) }, uF: { value: F },
      uWm: { value: m.Wm }, uHm: { value: m.Hm }, uD: { value: m.D }, uBig: { value: new THREE.Vector2(m.fullW, m.fullH) },
      uShVP: { value: new THREE.Matrix4() }, uShOn: { value: 1 }, uShCol: { value: new THREE.Vector3(0.62, 0.66, 0.8) }, uVig: U.uVig, uGr: U.uGr,
    },
    depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth,
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  envMesh = new THREE.Mesh(g, envMat); envMesh.frustumCulled = false;
  envScene.add(envMesh);
}
const envScene = new THREE.Scene();

// 取自 V39 look64 和 light34 最终场景。
export function initLights() {
  scene.add(new THREE.HemisphereLight(0xedf1ff, 0xb4b4c6, 0.90));
  const fill = new THREE.DirectionalLight(0xfffbf9, 0.50);
  fill.position.set(-0.872,0,0.489);
  const sun = new THREE.DirectionalLight(0xfffbf9, 2.558);
  sun.position.copy(SUN).multiplyScalar(50);
  scene.add(fill, fill.target, sun, sun.target);
}

// ------------------------------------------------------------------ 卡通材质（源工程 rimMat + ambBoost：Lambert 出射里加一圈冷白边缘光、按反照率补一层自发光，背光面不发黑）
export function toon(mat, { rim = 0.13, amb = 0.13, rimCol = 0xdfeaff } = {}) {
  const prev = mat.onBeforeCompile, rc = new THREE.Color(rimCol);
  mat.onBeforeCompile = (sh, r) => {
    if (prev && prev !== THREE.Material.prototype.onBeforeCompile) prev(sh, r);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${amb.toFixed(3)};`)
      .replace('#include <opaque_fragment>', `{ float rf = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0); outgoingLight += vec3(${rc.r.toFixed(3)}, ${rc.g.toFixed(3)}, ${rc.b.toFixed(3)}) * (rf * ${rim.toFixed(3)}); }\n#include <opaque_fragment>`);
  };
  const key = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
  mat.customProgramCacheKey = () => key + '|toon' + rim + '_' + amb + '_' + rimCol;
  return mat;
}

// ------------------------------------------------------------------ 描边：背面外扩（源工程 core.js 的 mesh() 一样的做法）。
// 外扩方向用按位置合并后的平滑法线（onrm），UV 接缝处不裂口；蒙皮网格的描边壳绑同一副骨架
const lineMats = new Map();
function lineMat(color, w) {
  const k = color + '|' + w.toFixed(5);
  if (!lineMats.has(k)) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), side: THREE.BackSide });
    m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('void main() {', 'attribute vec3 onrm;\nvoid main() {').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += onrm * ' + w.toFixed(5) + ';'); };
    m.customProgramCacheKey = () => 'line' + k;
    lineMats.set(k, m);
  }
  return lineMats.get(k);
}
export function smoothNormals(geo) {
  if (geo.attributes.onrm) return geo;
  const p = geo.attributes.position, n = geo.attributes.normal, N = p.count, map = new Map(), acc = new Float32Array(N * 3), key = new Array(N);
  for (let i = 0; i < N; i++) {
    const k = Math.round(p.getX(i) * 4000) + ',' + Math.round(p.getY(i) * 4000) + ',' + Math.round(p.getZ(i) * 4000); key[i] = k;
    let a = map.get(k); if (!a) map.set(k, (a = [0, 0, 0]));
    a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i);
  }
  for (let i = 0; i < N; i++) { const a = map.get(key[i]), l = Math.hypot(a[0], a[1], a[2]) || 1; acc[i * 3] = a[0] / l; acc[i * 3 + 1] = a[1] / l; acc[i * 3 + 2] = a[2] / l; }
  geo.setAttribute('onrm', new THREE.BufferAttribute(acc, 3));
  return geo;
}
// w：世界里的描边宽度（米）；scale：网格的世界缩放（物体空间里的外扩会被它放大，先除掉）
export function outline(mesh, w = 0.012, color = 0x141018, scale = 1) {
  smoothNormals(mesh.geometry);
  let h;
  if (mesh.isSkinnedMesh) { h = new THREE.SkinnedMesh(mesh.geometry, lineMat(color, w / scale)); h.bind(mesh.skeleton, mesh.bindMatrix); }
  else if (mesh.isInstancedMesh) { h = new THREE.InstancedMesh(mesh.geometry, lineMat(color, w / scale), mesh.instanceMatrix.count); h.instanceMatrix = mesh.instanceMatrix; }
  else h = new THREE.Mesh(mesh.geometry, lineMat(color, w / scale));
  h.castShadow = false; h.receiveShadow = false; h.frustumCulled = false; h.userData.line = true;
  if (mesh.isMesh && !mesh.isSkinnedMesh && !mesh.isInstancedMesh) mesh.add(h); else { mesh.parent.add(h); h.position.copy(mesh.position); h.quaternion.copy(mesh.quaternion); h.scale.copy(mesh.scale); }
  mesh.userData.lineMesh = h;
  return h;
}

// ------------------------------------------------------------------ 每帧渲染
const _c = new THREE.Vector3();
const depthMat = new THREE.MeshDepthMaterial();
export const shadowOnly = new Set();
export function render(focus) {
  // 阴影：只画会动的东西（castShadow），太阳方向正交，跟着镜头焦点走（按纹素对齐，影子边不爬）
  if (shadow.on && shadow.rt) {
    const texel = SH_R * 2 / 1024;
    _c.set(Math.round(focus[0] / texel) * texel, 0, Math.round(focus[1] / texel) * texel);
    shadow.cam.position.copy(_c).addScaledVector(SUN, 40); shadow.cam.lookAt(_c); shadow.cam.updateMatrixWorld(); shadow.cam.updateProjectionMatrix();
    const hidden = [];
    scene.traverseVisible((o) => { if (((o.isMesh || o.isSkinnedMesh || o.isInstancedMesh) && !o.castShadow) || o.isPoints) hidden.push(o); });
    for (const o of hidden) o.visible = false;
    for (const o of shadowOnly) o.visible = true;
    scene.overrideMaterial = depthMat;
    renderer.setRenderTarget(shadow.rt); renderer.clear(); renderer.render(scene, shadow.cam);
    scene.overrideMaterial = null;
    for (const o of hidden) o.visible = true;
    for (const o of shadowOnly) o.visible = false;
    renderer.setRenderTarget(null);
    envMat.uniforms.uShVP.value.multiplyMatrices(shadow.cam.projectionMatrix, shadow.cam.matrixWorldInverse);
  }
  renderer.setRenderTarget(null);
  renderer.clear();
  renderer.render(envScene, camera);   // 环境：颜色 + 逐像素深度
  renderer.render(scene, camera);      // 人、冰、货、地块、特效
}
