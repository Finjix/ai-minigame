// 风雪（成片一直在刮风雪，源工程 cold.js + wind.js 的做法缩成手机上画得动的两次 draw call）。位置全在着色器里按时间算，CPU 每帧只改焦点。
//   1. 雪片（一个 Points）三层：
//      远雪：软边小圆片 8–16 px（成片里是一个个椭圆的雪片），少数大片更虚；画成运动模糊的胶囊（顶点里投影 t 和 t − 0.012 秒两个位置，点精灵里画一条线段），头实尾虚
//      近雪：大片、虚、淡、风更快（源工程悬在 3–9.5 米高处那层）
//      镜头前：屏幕空间几十片又大又虚的雪团从右往左扫过去（源工程 lens 层）
//      风：源工程 W0（画面里往左、稍往下），阵风一阵阵从上风扫过来（gustD），每片雪还有自己的慢涡旋和左右飘；画面中间压淡到 62%，托盘上空压淡（肉要看得清）
//      盒子按镜头的横向 × 地面纵向摆（俯 45°：高 y 的雪盖住的是往前 y 米的那块地，按「地面投影」绕回），刚好盖住画面
//   2. 贴地吹雪 + 雪幕（一张贴地 0.12 米的平面，深度测试开、不写深度：人、机器把它挡住，雪流从脚边流过去）：
//      运行时生成一张可平铺的 4 倍频值噪声（不进包），沿风向拉长、两层不同速度顺风滚，阵风扫过时浓；
//      雪幕四周浓、中间淡，营地里、干活区、托盘、灶台一圈压淡
// 阴影图那一遍不画（world.js render 里藏掉 Points；平面不投影）。?snow=0 关雪片，?drift=0 关地面那层，?snowN= ?snowA= ?driftA= 调
import * as THREE from 'three';
import { scene, U, meta, canvas, noiseTex } from './world.js';
import { query } from '../../../shared/playable/platform.js';

const NF = +(query.snow ?? 1) ? +(query.snowN ?? 2000) : 0, NN = Math.round(NF * 0.12), NL = 56;   // 远雪、近雪、镜头前
const SA = +(query.snowA ?? 1), DA = +(query.driftA ?? 1);
const W0 = [-0.482, 0.876], WV = 2.4, DV = 3.5;   // 源工程 wind.js 风向 W0；风速源工程 5.2，成片里雪片在画面上走得慢（连续两帧只挪几个像素），雪片用 2.4、地上那层 3.5
export const SNOW_C = [0.9, 0.894, 0.871];   // 0xe6e4de
const h = (x) => { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const GUST = `
float gustD(float u) { return u - 0.475 * cos(0.8 * u) - 0.11579 * cos(1.9 * u + 1.3) - 0.027907 * cos(4.3 * u + 0.4); }
float gustK(float u) { return 1.0 + 0.38 * sin(0.8 * u) + 0.22 * sin(1.9 * u + 1.3) + 0.12 * sin(4.3 * u + 0.4); }`;

let flakes = null, drift = null;
const uC = { value: new THREE.Vector3() }, uPPM = { value: 142 }, uAx = { value: new THREE.Vector4() };
export function initSnow() {
  // 镜头横向（R 的水平分量）和地面纵向（F 的水平分量）
  const R = new THREE.Vector2(meta.R[0], meta.R[2]).normalize(), F = new THREE.Vector2(meta.F[0], meta.F[2]).normalize();
  uAx.value.set(R.x, R.y, F.x, F.y);
  const asp = canvas.height / canvas.width, BW = 7.6 * 1.25 + 2, BH = 7.6 * 1.25 * asp * Math.SQRT2 + 3;   // 镜头最多拉到 1.25 倍
  if (NF > 0) {
    const n = NF + NN + NL, aP = new Float32Array(n * 4), aQ = new Float32Array(n * 4), aR = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const r = (k) => h(i * 7.31 + k * 1.913 + 0.5);
      aP.set([r(1) - 0.5, r(2) - 0.5, r(3), r(4)], i * 4);
      if (i < NF) {   // 远雪：0–6.5 m，直径 5.5–11 cm（软边画出来看着小一圈），12% 大片软边 10–15 cm（2026-12-11 用户：雪花稍微小一点，原来 7–14 / 13–19）
        const big = r(5) < 0.12, sz = Math.exp(Math.log(0.055) + r(7) * Math.log(2.0));
        aQ.set([big ? 0.8 + r(6) * 0.4 : 1.0 + r(6) * 0.7, big ? -(0.10 + r(7) * 0.05) : sz, 0.03 + r(8) * 0.05, 0.8 + r(9) * 1.2], i * 4);
        aR.set([0, 0.85 + r(10) * 0.3, r(11) * 3.0, 0.8], i * 4);
      } else if (i < NF + NN) {   // 近雪：大片软边 10–21 cm，风快 1.5 倍
        aQ.set([0.7 + r(6) * 0.4, -(0.10 + r(7) * 0.11), 0.06 + r(8) * 0.06, 0.4 + r(9) * 0.6], i * 4);
        aR.set([1, 1.4 + r(10) * 0.2, r(11) * 3.0, 0.4], i * 4);
      } else {   // 镜头前：屏幕空间，速度 px/s、半径 px（按 1920 高）、α、方向偏角
        aQ.set([500 + r(6) * 600, 14 + r(7) * 18, 0.05 + r(8) * 0.07, (r(9) - 0.5) * 0.25], i * 4);
        aR.set([2, 0, r(11) * 6.2832, 1.6], i * 4);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aP', new THREE.BufferAttribute(aP, 4)); g.setAttribute('aQ', new THREE.BufferAttribute(aQ, 4)); g.setAttribute('aR', new THREE.BufferAttribute(aR, 4));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uRes: U.uRes, uC, uPPM, uAx, uB: { value: new THREE.Vector3(BW, 6.5, BH) }, uW: { value: new THREE.Vector2(...W0) }, uA: { value: SA },
        uCol: { value: new THREE.Vector3(...SNOW_C) }, uTr: { value: new THREE.Vector3(-3.2, -6.7, 2.1) } },
      vertexShader: `attribute vec4 aP, aQ, aR;
uniform float uTime, uPPM, uA; uniform vec2 uRes, uW; uniform vec3 uC, uB, uTr; uniform vec4 uAx;
varying float vA; varying vec2 vDir; varying float vR; varying float vS;
${GUST}
// 局部坐标 (u 镜头横向, y, v 地面纵向)
vec3 raw(float t, float yb, float yl) {
  vec2 Rr = uAx.xy, Ff = uAx.zw, wl = vec2(dot(uW, Rr), dot(uW, Ff));
  float ph = aP.w * 6.2832;
  vec2 b = aP.xy * uB.xz;
  float g = gustD(t + aR.z - dot(b, wl) / 7.0);
  vec2 uv = b + wl * (${WV.toFixed(2)} * aR.y * g) + vec2(sin(t * aQ.w + ph), cos(t * aQ.w * 0.73 + ph * 1.7)) * aQ.z;
  float ta = aQ.w * 0.55, ea = 0.25 + 0.35 * fract(aP.w * 7.3);   // 每片一个慢涡旋
  uv += vec2(sin(t * ta + ph * 2.3 + aP.x * 3.1), sin(t * ta * 0.85 + ph * 1.7 + aP.y * 2.7)) * ea;
  float y = yl - mod(aP.z * yl + aQ.x * t, yl) + 0.2 * sin(t * ta * 1.1 + ph * 3.1);
  return vec3(uv.x, yb + y, uv.y);
}
vec2 lensP(float t, float px) {   // 镜头前：风在画面里往左、略往下；四边各留 80 px 出画再绕回
  float an = atan(-0.2, -0.96) + aQ.w; vec2 d = vec2(cos(an), sin(an)), M = uRes + 160.0 * px;
  vec2 p = (aP.xy + 0.5) * M + d * aQ.x * px * gustD(t * 0.9 + aR.z) / 0.9 + vec2(0.0, -60.0 * px * t * fract(aP.w * 5.3));
  return mod(p, M) - 80.0 * px;
}
vec3 world(vec3 l) { return vec3(uC.x + uAx.x * l.x + uAx.z * l.z, l.y, uC.z + uAx.y * l.x + uAx.w * l.z); }
void main() {
  vec2 hr = uRes * 0.5;
  vec2 s0, s1; float r, a0; vec4 c1;
  if (aR.x > 1.5) {   // 镜头前：屏幕空间
    float px = uRes.y / 1920.0;
    s1 = lensP(uTime, px) - hr; s0 = lensP(uTime - 0.012, px) - hr; if (length(s1 - s0) > 400.0 * px) s0 = s1;
    r = aQ.y * px; a0 = aQ.z * (0.75 + 0.5 * clamp(gustK(uTime * 0.9 + aR.z) - 1.0, 0.0, 1.0));
    c1 = vec4(s1 / hr, -0.999, 1.0); vS = 1.0;   // 贴镜头，盖在一切上面
  } else {
    float yb = aR.x > 0.5 ? 3.0 : 0.0, yl = aR.x > 0.5 ? 6.5 : 6.5;
    vec3 l1 = raw(uTime, yb, yl), l0 = raw(uTime - 0.012, yb, yl);
    // 按地面投影绕回（u 横向、v + y 纵向），两个点用同一个绕回量
    vec2 g = vec2(l1.x, l1.z + l1.y), k = floor(g / uB.xz + 0.5) * uB.xz;
    l1.xz -= k; l0.xz -= k; l0.y = l1.y + aQ.x * 0.012;
    vec3 w1 = world(l1), w0 = world(l0);
    c1 = projectionMatrix * viewMatrix * vec4(w1, 1.0); vec4 c0 = projectionMatrix * viewMatrix * vec4(w0, 1.0);
    s1 = c1.xy / c1.w * hr; s0 = c0.xy / c0.w * hr;
    r = max(abs(aQ.y) * uPPM * 0.5, 1.0);
    vS = aQ.y < 0.0 ? 1.0 : 0.0;
    float y = l1.y - yb;
    a0 = smoothstep(0.0, 0.5, y) * smoothstep(yl, yl - 1.0, y) * min(1.0, r) * (0.55 + 0.45 * fract(aP.w * 13.7)) * (vS > 0.5 ? 0.6 : 0.85);
    a0 *= mix(0.95, 2.0, smoothstep(-0.3, 0.6, gustK(uTime + aR.z - dot(l1.xz, vec2(dot(uW, uAx.xy), dot(uW, uAx.zw))) / 7.0) - 1.0));   // 阵风里亮
    vec2 gp = w1.xz + vec2(uAx.z, uAx.w) * (w1.y - 0.3);   // 这片雪盖住的托盘面
    a0 *= 1.0 - 0.8 * (1.0 - smoothstep(uTr.z - 0.2, uTr.z + 0.4, length(gp - uTr.xy)));
    a0 *= mix(0.62, 1.0, smoothstep(0.2, 0.95, length(c1.xy / c1.w * vec2(1.0, 0.8))));   // 画面中间压淡
  }
  vec2 d = s1 - s0; float L = length(d), S = 2.0 * r + L + 2.0;
  gl_Position = vec4((s1 - 0.5 * d) / hr * c1.w, c1.z, c1.w);
  gl_PointSize = S;
  vDir = vec2(d.x, -d.y) / S; vR = r / S;
  vA = a0 * aR.w * uA * pow(2.0 * r / (2.0 * r + L), 0.4);
}`,
      fragmentShader: `uniform vec3 uCol; varying float vA; varying vec2 vDir; varying float vR; varying float vS;
void main() {
  vec2 q = gl_PointCoord - 0.5, a = -0.5 * vDir;
  float hh = clamp(dot(q - a, vDir) / max(dot(vDir, vDir), 1e-6), 0.0, 1.0);
  float al = smoothstep(vR, vR * (vS > 0.5 ? 0.0 : 0.3), length(q - a - vDir * hh));
  al *= (vS > 0.5 ? al : 1.0) * mix(0.55, 1.0, hh) * vA;   // 头实尾虚
  if (al < 0.004) discard;
  gl_FragColor = vec4(uCol, al);
}`,
      transparent: true, depthWrite: false, depthTest: true, toneMapped: false,
    });
    flakes = new THREE.Points(g, mat); flakes.frustumCulled = false; flakes.renderOrder = 10;
    scene.add(flakes);
  }
  if (+(query.drift ?? 1)) {
    const m = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uRes: U.uRes, tN: { value: noiseTex() }, uW: { value: new THREE.Vector2(...W0) }, uA: { value: DA },
        uF: { value: new THREE.Vector4(-7.5, 6.0, -10.6, 3.0) }, uTr: { value: new THREE.Vector3(-3.2, -6.7, 2.1) }, uPl: { value: new THREE.Vector4(-6.2, 2.4, -10.3, -9.5) } },
      vertexShader: `varying vec2 vXZ; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vXZ = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uTime, uA; uniform vec2 uW, uRes; uniform vec4 uF, uPl; uniform vec3 uTr; uniform sampler2D tN; varying vec2 vXZ;
${GUST}
float box(vec2 g, float x0, float x1, float z0, float z1, float a, float b) { return smoothstep(x0 - a, x0 + b, g.x) * (1.0 - smoothstep(x1 - b, x1 + a, g.x)) * smoothstep(z0 - a, z0 + b, g.y) * (1.0 - smoothstep(z1 - b, z1 + a, g.y)); }
void main() {
  vec2 g = vXZ, Wp = vec2(-uW.y, uW.x);
  float al = dot(g, uW), ac = dot(g, Wp), t = uTime;
  float gk = clamp((gustK(t - al / 7.0) - 0.4) / 1.2, 0.0, 1.0);
  // 贴地吹雪：6:1 拉长，1.0 / 1.35 倍风速两层，外加顺风细长的雪蛇
  float n1 = texture2D(tN, vec2((al - ${DV.toFixed(2)} * gustD(t)) / 9.0, ac / 1.5)).r;
  float n2 = texture2D(tN, vec2((al - ${(DV * 1.35).toFixed(2)} * gustD(t + 1.3)) / 4.0 + 0.53, ac / 0.7 + 0.29)).r;
  float n3 = texture2D(tN, vec2((al - ${(DV * 1.35).toFixed(2)} * gustD(t + 1.3)) / 12.0 + 0.21, ac / 2.0 + 0.77)).r;
  float rd = pow(max(1.0 - abs(2.0 * n3 - 1.0), 0.0), 9.0) * smoothstep(0.3, 0.6, n1);
  float dg = min(1.0, 0.6 * smoothstep(0.45, 0.75, 0.6 * n1 + 0.4 * n2) + 0.75 * rd) * (0.2 + 0.8 * gk);
  // 雪幕：大团的风雪雾，顺风 0.9 / 1.15 倍风速滚（2026-12-11 用户：雪雾稍微大一点 → 团放大 1.3 倍、浓 0.34 → 0.44、盖得更广）
  float v1 = texture2D(tN, vec2((al - ${(DV * 0.9).toFixed(2)} * gustD(t)) / 26.0, ac / 4.0)).r;
  float v2 = texture2D(tN, vec2((al - ${(DV * 1.15).toFixed(2)} * gustD(t + 0.7)) / 10.0 + 0.37, ac / 1.5 + 0.61)).r;
  float dv = smoothstep(0.34, 0.72, 0.62 * v1 + 0.38 * v2) * (0.35 + 0.65 * gk);
  vec2 sc = (gl_FragCoord.xy / uRes - 0.5) * vec2(1.0, 0.75);
  float edge = smoothstep(0.55, 1.15, length(sc) * 2.0);
  float camp = box(g, uF.x, uF.y, uF.z, uF.w, 0.5, 1.0);
  float tray = 1.0 - smoothstep(uTr.z + 0.2, uTr.z + 1.0, length(g - uTr.xy));
  float pots = box(g, uPl.x, uPl.y, uPl.z, uPl.w + 0.2, 1.1, -0.35);
  float work = box(g, -4.0, 4.3, -4.5, 1.4, 0.4, 0.4), mill = box(g, 1.8, 5.3, -6.6, -2.4, 0.4, 0.4);
  float keep = 1.0 - max(tray, pots);
  float aG = 0.42 * dg * mix(1.0, 0.55, camp) * keep;
  float aV = 0.44 * dv * (0.2 + 0.8 * edge) * mix(1.0, 0.65, camp) * (1.0 - 0.6 * work) * (1.0 - 0.7 * mill) * (1.0 - 0.86 * max(tray, pots));
  float a = (1.0 - (1.0 - aG) * (1.0 - aV)) * uA;
  vec3 c = mix(vec3(0.859, 0.890, 0.925), vec3(0.957, 0.969, 0.984), aG / max(aG + aV, 1e-4));
  gl_FragColor = vec4(c, a);
}`,
      transparent: true, depthWrite: false, depthTest: true, toneMapped: false,
    });
    drift = new THREE.Mesh(new THREE.PlaneGeometry(44, 44).rotateX(-Math.PI / 2), m);
    drift.position.y = 0.12; drift.frustumCulled = false; drift.renderOrder = 4; drift.castShadow = false;
    scene.add(drift);
  }
}
// 每帧：盒子跟着镜头焦点 [x, z]；meters = 画面横向米数（镜头拉近拉远时雪片的像素大小跟着变）
export function updateSnow(fx, fz, meters = 7.6) {
  uC.value.set(fx, 0, fz);
  uPPM.value = canvas.width / meters;
  if (drift) drift.position.set(fx, 0.12, fz);
}
