// 成片里有、第一版没做的细节（2026-12-11 用户：「细节还是没原视频多……东西本身要在」），都是代码现画、不进包：
//   · 进度环：每口点着的锅上方一个朝镜头的小圆牌（半透明深底 + 淡白底圈 + 白色进度弧，12 点起顺时针），读满一圈吐一块肉（源工程 ui.js 769 行）。
//     8 个牌子拼成一个网格、一次 draw call，进度和大小每帧写进顶点属性
//   · 马灯：三根马灯柱和柜台上的提灯一团暖光（源工程 world.js lamps，烘底图时光晕贴片藏掉了）
//   · 蒸汽：托盘后半圈一直往上冒白汽（不罩肉堆），点着的砂锅口一小股一小股冒（源工程 fx.js VENTS / 锅边白汽）；一个 Points、一次 draw call
//   · 青色光圈：主角站在地块、交接区干活时脚下一圈青色亮光（成片里站上地块 / 柜台后都有）
import * as THREE from 'three';
import { scene, canvas, noiseTex } from './world.js';
import { L } from './config.js';
import { query } from '../../../shared/playable/platform.js';
const STA = +(query.steamA ?? 1), STZ = +(query.steamZ ?? 0);   // 调试：蒸汽 α 倍数、要不要深度测试（默认不测：托盘后沿和肉堆的烘焙深度会把汽整个挡掉）
import { hash, clamp01, smooth, backOut } from '../../../shared/playable/util.js';

const RING_R0 = 0.115, RING_R1 = 0.165, RING_Y = 0.55 + 0.5 + 0.42 + 0.5;   // 源工程 PLAT.h + STOVE_H + POT_H + 0.5
const LAMPS = [[2.75, 1.95, -8.45, 0.9], [-6.6, 1.95, -9.3, 0.9], [2.9, 1.95, -9.3, 0.9], [2.2, 0.95 + 0.16, 0.45, 0.3]];   // 源工程 plan.js LANTERNS（最后一盏在柜台上）
const W0 = [-0.482, 0.876];
let rings = null, lamps = [], steam = null, heroRing = null;
const SN = 56, sp = [];   // 蒸汽粒子：{ x, y, z, t0, life, s0, s1, a, vy, seed }

export function initDetail(glowTex, nStoves) {
  // ---- 进度环
  const n = nStoves, g = new THREE.BufferGeometry(), C = new Float32Array(n * 4 * 3), Q = new Float32Array(n * 4 * 2), US = new Float32Array(n * 4 * 2), I = [];
  for (let i = 0; i < n; i++) {
    const s = L.stoves[i];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((q, k) => { C.set([s[0], RING_Y, s[1]], (i * 4 + k) * 3); Q.set(q, (i * 4 + k) * 2); });
    I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(C, 3)); g.setAttribute('aQ', new THREE.BufferAttribute(Q, 2)); g.setAttribute('aUS', new THREE.BufferAttribute(US, 2)); g.setIndex(I);
  const R = RING_R1 + 0.035;
  rings = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: `attribute vec2 aQ, aUS; varying vec2 vQ; varying float vU;
void main() {
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 p = position + (r * aQ.x + u * aQ.y) * ${R.toFixed(3)} * aUS.y;
  vQ = aQ * ${R.toFixed(3)}; vU = aUS.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,
    fragmentShader: `varying vec2 vQ; varying float vU;
void main() {
  float r = length(vQ), e = 0.006;
  float disc = 1.0 - smoothstep(${(RING_R1 + 0.03).toFixed(3)} - e, ${(RING_R1 + 0.03).toFixed(3)}, r);
  float band = smoothstep(${RING_R0.toFixed(3)} - e, ${RING_R0.toFixed(3)}, r) * (1.0 - smoothstep(${RING_R1.toFixed(3)} - e, ${RING_R1.toFixed(3)}, r));
  float an = atan(vQ.x, vQ.y); an = an < 0.0 ? an + 6.28318 : an;   // 12 点起顺时针
  float arc = band * step(an / 6.28318, vU);
  vec3 c = mix(vec3(0.063, 0.086, 0.118), vec3(1.0), clamp(band * 0.22 / max(disc * 0.62 + band * 0.22, 1e-3) + arc, 0.0, 1.0));
  float a = max(disc * 0.62, max(band * 0.3, arc * 0.96));
  if (a < 0.01) discard;
  gl_FragColor = vec4(c, a);
}`,
    transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
  }));
  rings.frustumCulled = false; rings.renderOrder = 11; scene.add(rings);
  // ---- 马灯光晕
  for (const [x, y, z, s] of LAMPS) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd090, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
    m.position.set(x, y, z); m.scale.setScalar(s); m.renderOrder = 7; scene.add(m); lamps.push({ m, s });
  }
  // ---- 蒸汽
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SN * 3), 3));
  sg.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(SN * 3), 3));   // 直径（米）、α、种子
  steam = new THREE.Points(sg, new THREE.ShaderMaterial({
    uniforms: { uPPM: { value: 142 }, tN: { value: noiseTex() } },
    vertexShader: `attribute vec3 aS; uniform float uPPM; varying vec2 vS;
void main() { vS = aS.yz; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); gl_PointSize = aS.x * uPPM; }`,
    fragmentShader: `uniform sampler2D tN; varying vec2 vS;
void main() {
  vec2 q = gl_PointCoord - 0.5; float r = length(q) * 2.0;
  float n = texture2D(tN, gl_PointCoord * 0.45 + vS.y * 7.3).r;
  float a = (1.0 - smoothstep(0.2, 1.0, r + 0.35 * (n - 0.5))) * vS.x;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vec3(0.93, 0.94, 0.95), a);
}`,
    transparent: true, depthWrite: false, depthTest: !!STZ, toneMapped: false,
  }));
  steam.frustumCulled = false; steam.renderOrder = 7; scene.add(steam);
  for (let i = 0; i < SN; i++) sp.push({ t0: -99, life: 1 });
  // ---- 主角脚下的青色光圈
  const N = 128, d = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const r = Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2) / (N / 2), k = (y * N + x) * 4;
    const a = Math.max(0, 1 - Math.abs(r - 0.82) / 0.09) ** 1.5 * 0.95 + Math.max(0, 1 - Math.abs(r - 0.82) / 0.3) ** 2 * 0.35 + (r < 0.82 ? 0.16 * r : 0);
    d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(Math.min(1, a) * 255);
  }
  const rt = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); rt.magFilter = rt.minFilter = THREE.LinearFilter; rt.needsUpdate = true;
  const rg = new THREE.PlaneGeometry(1, 1); rg.rotateX(-Math.PI / 2);
  heroRing = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: rt, color: 0x38d6ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
  heroRing.renderOrder = 5; heroRing.position.y = 0.05; scene.add(heroRing);
}

let nextTray = 0, ringOn = 0;
// st：{ stoves: [{ x, z, lit, litT, prev, next, full }], heroP, heroActive }；meters = 画面横向米数
export function updateDetail(t, dt, st, meters) {
  const ppm = canvas.width / meters;
  // 进度环
  const US = rings.geometry.attributes.aUS;
  st.stoves.forEach((s, i) => {
    let u = -1, sc = 0;
    if (s.lit && t > s.litT) {
      sc = Math.max(0, backOut(clamp01((t - s.litT) / 0.25)));   // 点着 0.25 秒弹出来
      u = s.full ? 1 : clamp01((t - s.prev) / Math.max(0.05, s.next - s.prev));
      if (u >= 0.97) sc *= 1 + 0.12 * Math.sin(Math.PI * clamp01((u - 0.97) / 0.03));
    }
    for (let k = 0; k < 4; k++) US.setXY(i * 4 + k, u, sc);
  });
  US.needsUpdate = true;
  // 马灯一闪一闪
  lamps.forEach((l, i) => l.m.scale.setScalar(l.s * (0.94 + 0.05 * Math.sin(t * 7.3 + i * 2.1) + 0.03 * Math.sin(t * 17 + i))));
  // 蒸汽：托盘后半圈（离镜头远的那半边，不罩肉堆）+ 点着的锅口
  const spawn = (x, y, z, life, s0, s1, a, vy) => { const p = sp.find((q) => t - q.t0 > q.life); if (!p) return; Object.assign(p, { x, y, z, t0: t, life, s0, s1, a, vy, seed: hash(t * 13.7 + x) }); };
  if (t >= nextTray) {
    nextTray = t + 0.22;
    const an = Math.PI * (1.25 + 0.7 * (hash(t * 3.1) - 0.5)), r = 1.2 + 0.75 * hash(t * 5.3);   // 托盘离镜头远的那半圈（−x −z，画面里在肉堆后面）
    spawn(L.tray.x + Math.cos(an) * r, 0.5, L.tray.z + Math.sin(an) * r, 2.6, 0.45, 1.5, 0.26, 0.38);
  }
  for (const s of st.stoves) if (s.lit && t > s.litT + 0.3 && t >= (s.steamT || 0)) { s.steamT = t + 0.55 + 0.4 * hash(t + s.x); spawn(s.x + 0.05, 1.5, s.z, 1.5, 0.22, 0.7, 0.3, 0.45); }
  const P = steam.geometry.attributes.position, S = steam.geometry.attributes.aS;
  sp.forEach((p, i) => {
    const e = t - p.t0, k = e / p.life;
    if (k < 0 || k >= 1) { S.setXYZ(i, 0, 0, 0); return; }
    const w = Math.max(0, p.y + e * p.vy - 1.2) * 0.6;   // 升过灶后墙那么高才被风带走
    P.setXYZ(i, p.x + W0[0] * w + Math.sin(e * 1.3 + p.seed * 9) * 0.08, p.y + e * p.vy, p.z + W0[1] * w);
    S.setXYZ(i, p.s0 + (p.s1 - p.s0) * Math.sqrt(k), p.a * STA * smooth(k / 0.18) * (1 - smooth((k - 0.45) / 0.55)), p.seed);
  });
  P.needsUpdate = true; S.needsUpdate = true; steam.material.uniforms.uPPM.value = ppm;
  // 青色光圈
  ringOn += ((st.heroActive ? 1 : 0) - ringOn) * Math.min(1, dt * 10);
  heroRing.visible = ringOn > 0.01;
  if (heroRing.visible) { heroRing.position.set(st.heroP[0], 0.05, st.heroP[1]); heroRing.scale.setScalar(0.95 * (0.85 + 0.15 * ringOn) * (1 + 0.04 * Math.sin(t * 6))); heroRing.material.opacity = 0.9 * ringOn; }
}
