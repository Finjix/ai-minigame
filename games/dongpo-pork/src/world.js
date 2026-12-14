// 渲染世界：
// · 环境 = 一张从源工程（砂锅东坡肉 写实版：AI 写实单帧图按深度投回 + 灶区实时渲染 + 描边 + 调色，real.js）烘出来的大图（远处近正交的固定朝向相机拍的，和成片同一个俯角 45°、偏航 45°），
//   一个全屏三角形把它画出来，每个像素按烘焙时存的视深写 gl_FragDepth —— 人、肉、礼盒和灶台、托盘、打包机、柜台之间的前后遮挡逐像素正确。
// · 解锁补丁：后期那一帧（灶全点着、砍树机升级、传送带架好）裁出来的几块拼成一张图集，买下对应地块时那一块在着色器里淡入替换（颜色和深度一起换）。
// · 游戏相机就是烘焙相机本身，只用 setViewOffset 取主角周围那一块（平移、推拉都只改这个窗口），所以和底图严丝合缝。
// · 会动的东西用源工程同一套灯光（暖色月光 + 半球光，ACES 色调映射），背面外扩描边（outline()）；影子用月光方向的正交阴影图投到底图上。
import * as THREE from 'three';
import { getMainCanvas, sysInfo, query } from '../../../shared/playable/platform.js';

export let renderer, scene, camera, meta, W = 1080, H = 1920, canvas;
export const U = {   // 全局共享 uniform
  uRes: { value: new THREE.Vector2(1, 1) },
  uTime: { value: 0 },
  // 整体调色（底图已经过源工程调色，默认不调）：sRGB 里做——增益、中间调伽马、饱和度、对比。?gr=增益,伽马,饱和,对比 调
  uGr: { value: new THREE.Vector4(...((query.gr || '1,1,1,1').split(',').map(Number))) },
};
export const SUN = new THREE.Vector3(0.2094, 0.6702, 0.7121);   // 源工程月光方向（烘焙时记在 meta.sun，initCamera 里覆盖）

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
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = +(query.exp || 1.0);   // 源工程同样 ACES（只作用在内置材质的会动的东西上，底图是自己的着色器不走它）
  renderer.setClearColor(0xd8dde4, 1);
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
  meta = m;
  if (m.sun) SUN.set(...m.sun).normalize();
  const Lk = new THREE.Vector3(...m.L), F = new THREE.Vector3(...m.F);
  camera = new THREE.PerspectiveCamera(m.fov, m.aspect, m.near, m.far);
  camera.position.copy(Lk).addScaledVector(F, -m.D);
  camera.up.set(0, 1, 0); camera.lookAt(Lk); camera.updateMatrixWorld();
  FULL = camera.clone(); FULL.updateProjectionMatrix(); FULL.updateMatrixWorld();
}
const _v = new THREE.Vector3();
// 世界点 → 大图像素（左上原点）
export function bigPx(x, y, z, out = [0, 0]) {
  _v.set(x, y, z).project(FULL);
  out[0] = (_v.x * 0.5 + 0.5) * meta.fullW; out[1] = (0.5 - _v.y * 0.5) * meta.fullH; return out;
}
// 镜头：看哪个世界点、横向看多少米（推拉）
export const VIEW_M = 7.6;   // 画面横向看多少米（成片 6–9.8 米）
// 镜头窗口不出烘焙覆盖范围（写实单帧图只盖营地和一圈，外面是源工程的白模雪地）：大图像素 [x0, y0, x1, y1]
export const CLAMP = [0, 0, 1, 1];
export function setView(px, py, meters) {
  const w = meters * meta.ppm, h = w * canvas.height / canvas.width;
  const X0 = CLAMP[0] * meta.fullW, X1 = CLAMP[2] * meta.fullW, Y0 = CLAMP[1] * meta.fullH, Y1 = CLAMP[3] * meta.fullH;
  let x = px - w / 2, y = py - h / 2;
  x = Math.max(X0, Math.min(X1 - w, x)); y = Math.max(Y0, Math.min(Y1 - h, y));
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

const GRADE_GLSL = `vec3 grade_(vec3 c, vec4 g){ c = pow(max(c * g.x, 0.0), vec3(g.y)); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, g.z); return clamp((c - 0.5) * g.w + 0.5, 0.0, 1.0); }`;
const hh_ = (x) => { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// ------------------------------------------------------------------ 可平铺值噪声（源工程 cold.js noiseTex 同款：4、8、16、32 格 4 个倍频；运行时生成、不进包）
// R = B = 值噪声，G = 每格白噪声。雪地细节（底图着色器）和贴地吹雪、雪幕（snow.js）共用
let NZ = null;
export function noiseTex() {
  if (NZ) return NZ;
  const N = 256, px = new Uint8Array(N * N * 4), oct = [[4, 0.5], [8, 0.27], [16, 0.15], [32, 0.08]], f = (x) => x * x * (3 - 2 * x);
  const lat = oct.map(([G]) => { const a = new Float32Array(G * G); for (let i = 0; i < G * G; i++) a[i] = hh_(i * 17.13 + G * 0.37 + 0.5); return a; });
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0;
    oct.forEach(([G, A], o) => {
      const gx = x / N * G, gy = y / N * G, ix = Math.floor(gx), iy = Math.floor(gy), fx = f(gx - ix), fy = f(gy - iy), a = lat[o];
      const L = (i, j) => a[(j % G) * G + (i % G)];
      v += A * ((L(ix, iy) * (1 - fx) + L(ix + 1, iy) * fx) * (1 - fy) + (L(ix, iy + 1) * (1 - fx) + L(ix + 1, iy + 1) * fx) * fy);
    });
    const k = (y * N + x) * 4, b = Math.round(Math.min(1, v) * 255);
    px[k] = b; px[k + 1] = Math.round(hh_(x * 3.17 + y * 911.3) * 255); px[k + 2] = b; px[k + 3] = 255;   // G：每格白噪声（闪点用）
  }
  NZ = new THREE.DataTexture(px, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  NZ.wrapS = NZ.wrapT = THREE.RepeatWrapping; NZ.generateMipmaps = true; NZ.minFilter = THREE.LinearMipmapLinearFilter; NZ.magFilter = THREE.LinearFilter;
  NZ.needsUpdate = true;
  return NZ;
}

// ------------------------------------------------------------------ 环境
export const NP = 4;   // 补丁块数：g1 灶、g2 灶、砍树机、传送带
const ENV_VS = `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const ENV_FS = `precision highp float;
uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tSh; uniform sampler2D tPC; uniform sampler2D tPD;
uniform vec4 uWin; uniform vec2 uRes; uniform vec2 uNF;
uniform vec3 uCamPos; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform float uWm; uniform float uHm; uniform float uD;
uniform mat4 uShVP; uniform float uShOn; uniform vec3 uShCol; uniform vec4 uGr;
uniform vec2 uTx; uniform float uSharp; uniform float uTime; uniform float uGrain; uniform sampler2D tNz; uniform vec3 uSun; uniform float uSnowD;
uniform vec4 uPR[${NP}]; uniform vec4 uPA[${NP}]; uniform float uPOn[${NP}];
${GRADE_GLSL}
float dec16(vec3 dp){ return (floor(dp.r * 255.0 + 0.5) * 256.0 + floor(dp.g * 255.0 + 0.5)) / 65535.0; }
void main(){
  vec2 s = gl_FragCoord.xy / uRes;
  vec2 bt = vec2(uWin.x + s.x * uWin.z, uWin.y + (1.0 - s.y) * uWin.w);
  vec2 tuv = vec2(bt.x, 1.0 - bt.y);
  vec3 dp = texture2D(tDep, tuv).rgb;
  float d16 = dec16(dp);
  vec3 col = texture2D(tCol, tuv).rgb;
  // 锐化（4 邻点反锐化掩模）：底图放大到手机分辨率时石板缝、脚印、雪壳的边会糊，成片是原生分辨率渲的
  { vec3 nb = texture2D(tCol, tuv + vec2(uTx.x, 0.0)).rgb + texture2D(tCol, tuv - vec2(uTx.x, 0.0)).rgb + texture2D(tCol, tuv + vec2(0.0, uTx.y)).rgb + texture2D(tCol, tuv - vec2(0.0, uTx.y)).rgb;
    col = clamp(col + uSharp * (col - nb * 0.25), 0.0, 1.0); }
  // 解锁补丁：落在哪一块里、那块开着，就按遮罩（补丁深度图的 B）换成后期的颜色和深度
  for (int i = 0; i < ${NP}; i++) {
    vec4 r = uPR[i];
    if (uPOn[i] <= 0.0 || bt.x < r.x || bt.y < r.y || bt.x > r.x + r.z || bt.y > r.y + r.w) continue;
    vec2 a = (bt - r.xy) / r.zw, au = uPA[i].xy + a * uPA[i].zw, pu = vec2(au.x, 1.0 - au.y);
    vec3 pd = texture2D(tPD, pu).rgb; float k = pd.b * uPOn[i];
    col = mix(col, texture2D(tPC, pu).rgb, k);
    if (k > 0.5) d16 = dec16(pd);
  }
  // 深度图按 32 级一档往下取整存的（tools/tex.py，约 6 厘米）：取档中间算世界坐标；写深度再往后推 4 厘米，贴地的地块、虚线圈不会被地面切成一道道
  d16 += 16.0 / 65535.0;
  float vz = mix(uNF.x, uNF.y, d16), vzW = vz + 0.04;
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
      col *= mix(vec3(1.0), uShCol, sh);
    }
  }
  // 积雪质感（成片的雪面是合成里按世界坐标现算的，有起伏、明暗、背光偏蓝；底图缩到 112 像素/米以后只剩一片平白）：
  // 亮、不饱和、离地不高的像素算雪；按世界坐标叠两档起伏（3 米大斑、0.9 米细纹，细纹差分出法线按月光打明暗），暗一点的雪往蓝偏，
  // 受光的雪面上零星闪点（世界坐标 1.4 厘米一格，每个按自己的节拍慢慢亮灭）。?snowd=0 关
  if (uSnowD > 0.0 && d16 < 0.9998) {
    float lm = dot(col, vec3(0.2126, 0.7152, 0.0722)), sa = max(col.r, max(col.g, col.b)) - min(col.r, min(col.g, col.b));
    float sk = smoothstep(0.4, 0.6, lm) * (1.0 - smoothstep(0.07, 0.15, sa)) * (1.0 - smoothstep(1.2, 2.2, P.y)) * uSnowD;
    if (sk > 0.0) {
      // 世界坐标不用深度图反算的 P（深度按档存，平地上每 6 厘米跳一档，噪声跟着跳成横纹）：贴地的按视线和 y = 0 平面的交点算
      float ry = (uR.y * q.x + uU.y * q.y) / uD + uF.y, y0 = P.y < 0.3 ? 0.0 : P.y;
      float vg = (y0 - uCamPos.y) / ry;
      vec2 w = (uCamPos + (uR * q.x + uU * q.y) * (vg / uD) + uF * vg).xz;
      float n1 = texture2D(tNz, w / 3.1).r, c0 = texture2D(tNz, w / 0.9 + 0.37).r;
      float cx = texture2D(tNz, (w + vec2(0.035, 0.0)) / 0.9 + 0.37).r, cz = texture2D(tNz, (w + vec2(0.0, 0.035)) / 0.9 + 0.37).r;
      vec3 nn = normalize(vec3(-(cx - c0) * 5.0, 1.0, -(cz - c0) * 5.0));
      float shd = 0.45 + 0.55 * max(dot(nn, uSun), 0.0) / uSun.y;   // 平地 = 1
      vec3 sc = col * (1.0 + 0.07 * (n1 - 0.5) + 0.05 * (c0 - 0.5)) * mix(0.93, 1.04, smoothstep(0.8, 1.05, shd));
      sc = mix(sc * vec3(0.93, 0.97, 1.06), sc, smoothstep(0.5, 0.82, lm * shd));   // 背光、暗处偏蓝
      float gh = textureLod(tNz, floor(w * 72.0) / 256.0 + 0.5 / 256.0, 0.0).g;   // 取整的坐标不能走 mip（格子边上导数很大）
      float gl = smoothstep(0.985, 1.0, gh) * smoothstep(0.62, 0.8, lm) * pow(0.5 + 0.5 * sin(uTime * (1.3 + 2.0 * fract(gh * 97.0)) + gh * 300.0), 3.0);
      sc += gl * 0.35 * vec3(1.0, 0.99, 0.96);
      col = mix(col, sc, sk);
    }
  }
  // 根部积雪：离地不高、自己不是雪的像素（桶脚、栅栏腿、机器底边、木台边），画面上正下方 3–9 个底图像素里有雪，
  // 就让雪按噪声不齐地爬上来 3–8 厘米（成片里物件和雪地交界是一圈堆起来的雪，缩小的底图上这圈只剩一条硬边）
  if (uSnowD > 0.0 && d16 < 0.9998 && P.y < 0.25) {
    float lm0 = dot(col, vec3(0.2126, 0.7152, 0.0722)), sa0 = max(col.r, max(col.g, col.b)) - min(col.r, min(col.g, col.b));
    float self = smoothstep(0.4, 0.6, lm0) * (1.0 - smoothstep(0.07, 0.15, sa0));
    if (self < 0.6) {
      float Ln = 3.5 + 6.0 * texture2D(tNz, P.xz * 1.7 + 0.13).r;   // 爬多高（底图像素）
      float kk = 0.0; vec3 sc0 = vec3(0.0);
      for (int j = 1; j <= 3; j++) {
        vec3 cb = texture2D(tCol, tuv - vec2(0.0, uTx.y * 3.0 * float(j))).rgb;
        float lb = dot(cb, vec3(0.2126, 0.7152, 0.0722)), sb = max(cb.r, max(cb.g, cb.b)) - min(cb.r, min(cb.g, cb.b));
        float m = smoothstep(0.45, 0.62, lb) * (1.0 - smoothstep(0.07, 0.15, sb)) * smoothstep(-1.5, 1.5, Ln - 3.0 * float(j));
        if (m > kk) { kk = m; sc0 = cb; }
      }
      col = mix(col, sc0 * 0.96, kk * (1.0 - self) * 0.9 * smoothstep(0.02, 0.05, P.y));   // 地面本身（化开的湿地、铲开的地贴区）不动，只爬物件
    }
  }
  col = grade_(col, uGr);
  // 胶片颗粒（成片有一层细颗粒，平的雪地才有质感）：每帧换一次
  { vec2 g = gl_FragCoord.xy + fract(uTime * 7.31) * vec2(113.0, 71.0); float n = fract(sin(dot(g, vec2(12.9898, 78.233))) * 43758.5453); col += (n - 0.5) * uGrain; }
  gl_FragColor = vec4(col, 1.0);
  float zn = (uNF.y + uNF.x) / (uNF.y - uNF.x) - 2.0 * uNF.y * uNF.x / ((uNF.y - uNF.x) * vzW);
  gl_FragDepth = d16 > 0.9998 ? 1.0 : zn * 0.5 + 0.5;
}`;
export let envMat, envMesh;
export const shadow = { rt: null, cam: null, on: true };
const SH_R = 13;   // 阴影图管焦点周围 ±13 米
export const PATCH = {};   // 名字 → 第几块
export function initEnv(tex) {
  const { col, dep, pc, pd } = tex;
  for (const t of [col, pc]) { t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; }
  for (const t of [dep, pd]) { t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; }
  shadow.rt = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: true });
  shadow.rt.depthTexture = new THREE.DepthTexture(1024, 1024); shadow.rt.depthTexture.type = THREE.UnsignedIntType;
  shadow.cam = new THREE.OrthographicCamera(-SH_R, SH_R, SH_R, -SH_R, 1, 80);
  const m = meta, Lk = new THREE.Vector3(...m.L), F = new THREE.Vector3(...m.F);
  const PR = [], PA = [], PO = [];
  const pz = m.patch || { size: [1, 1], rects: {} };
  Object.entries(pz.rects).slice(0, NP).forEach(([k, r], i) => {
    PATCH[k] = i;
    PR.push(new THREE.Vector4(r.big[0] / m.fullW, r.big[1] / m.fullH, r.big[2] / m.fullW, r.big[3] / m.fullH));
    PA.push(new THREE.Vector4(r.atlas[0] / pz.size[0], r.atlas[1] / pz.size[1], r.atlas[2] / pz.size[0], r.atlas[3] / pz.size[1]));
  });
  while (PR.length < NP) { PR.push(new THREE.Vector4(-1, -1, 0, 0)); PA.push(new THREE.Vector4()); }
  for (let i = 0; i < NP; i++) PO.push(0);
  envMat = new THREE.ShaderMaterial({
    vertexShader: ENV_VS, fragmentShader: ENV_FS,
    uniforms: {
      tCol: { value: col }, tDep: { value: dep }, tSh: { value: shadow.rt.depthTexture }, tPC: { value: pc }, tPD: { value: pd },
      uPR: { value: PR }, uPA: { value: PA }, uPOn: { value: PO },
      uWin: { value: new THREE.Vector4(0, 0, 1, 1) }, uRes: U.uRes, uNF: { value: new THREE.Vector2(m.near, m.far) },
      uCamPos: { value: Lk.clone().addScaledVector(F, -m.D) }, uR: { value: new THREE.Vector3(...m.R) }, uU: { value: new THREE.Vector3(...m.U) }, uF: { value: F },
      uWm: { value: m.Wm }, uHm: { value: m.Hm }, uD: { value: m.D },
      uShVP: { value: new THREE.Matrix4() }, uShOn: { value: 1 }, uShCol: { value: new THREE.Vector3(0.6, 0.63, 0.72) }, uGr: U.uGr,
      uTx: { value: new THREE.Vector2(1 / m.fullW, 1 / m.fullH) }, uSharp: { value: +(query.sharp ?? 0.55) }, uTime: U.uTime, uGrain: { value: +(query.grain ?? 0.035) },
      tNz: { value: noiseTex() }, uSun: { value: SUN }, uSnowD: { value: +(query.snowd ?? 1) },   // ?sharp= ?grain= 调
    },
    depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth,
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  envMesh = new THREE.Mesh(g, envMat); envMesh.frustumCulled = false;
  envScene.add(envMesh);
}
// 补丁淡入：k 0..1
export function setPatch(name, k) { const i = PATCH[name]; if (i !== undefined) envMat.uniforms.uPOn.value[i] = k; }
const envScene = new THREE.Scene();

// ------------------------------------------------------------------ 灯光（源工程 core.js：暖色月光 2.9 + 半球光 1.2，颜色从 meta 取）
export function initLights() {
  const c = (a) => new THREE.Color().setRGB(a[0], a[1], a[2], THREE.LinearSRGBColorSpace);
  const hemi = new THREE.HemisphereLight(c(meta.hemiS || [0.45, 0.43, 0.39]), c(meta.hemiG || [0.14, 0.12, 0.11]), (meta.hemiI || 1.2) * 1.6);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(c(meta.sunC || [1, 0.85, 0.72]), (meta.sunI || 2.9) * 1.0);
  sun.position.copy(SUN).multiplyScalar(50); scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe6f0, 0.9); fill.position.set(...meta.F).multiplyScalar(-50); scene.add(fill, fill.target);   // 正面补光（主角背对月光时脸不黑）
}

// ------------------------------------------------------------------ 描边：背面外扩（源工程 real.js 给实时层描的黑边）。
// 外扩方向用按位置合并后的平滑法线（onrm），UV 接缝处不裂口；蒙皮网格的描边壳绑同一副骨架
const lineMats = new Map();
function lineMat(color, w) {
  const k = color + '|' + w.toFixed(5);
  if (!lineMats.has(k)) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), side: THREE.BackSide, toneMapped: false });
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
export function outline(mesh, w = 0.012, color = 0x0c0a09, scale = 1) {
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
export function render(focus) {
  // 阴影：只画会动的东西（castShadow），月光方向正交，跟着镜头焦点走（按纹素对齐，影子边不爬）
  if (shadow.on && shadow.rt) {
    const texel = SH_R * 2 / 1024;
    _c.set(Math.round(focus[0] / texel) * texel, 0, Math.round(focus[1] / texel) * texel);
    shadow.cam.position.copy(_c).addScaledVector(SUN, 40); shadow.cam.lookAt(_c); shadow.cam.updateMatrixWorld(); shadow.cam.updateProjectionMatrix();
    const hidden = [];
    scene.traverseVisible((o) => { if (((o.isMesh || o.isSkinnedMesh || o.isInstancedMesh) && !o.castShadow) || o.isPoints || o.isSprite) hidden.push(o); });
    for (const o of hidden) o.visible = false;
    scene.overrideMaterial = depthMat;
    renderer.setRenderTarget(shadow.rt); renderer.clear(); renderer.render(scene, shadow.cam);
    scene.overrideMaterial = null;
    for (const o of hidden) o.visible = true;
    renderer.setRenderTarget(null);
    envMat.uniforms.uShVP.value.multiplyMatrices(shadow.cam.projectionMatrix, shadow.cam.matrixWorldInverse);
  }
  renderer.setRenderTarget(null);
  renderer.clear();
  renderer.render(envScene, camera);   // 环境：颜色 + 逐像素深度
  renderer.render(scene, camera);      // 人、肉、礼盒、金块、柴、地块、特效
}
