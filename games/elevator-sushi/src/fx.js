import * as THREE from 'three';
import { scene,camera } from './world.js';
import { createCanvas } from '../../../shared/playable/platform.js';
import { backOut, clamp01, smooth, lerp } from '../../../shared/playable/util.js';
const canvasTex = (w, h, draw) => { const c = createCanvas(w, h), g = c.getContext('2d'); draw(g); const t = new THREE.Texture(c); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.anisotropy = 4; return t; };
const flat = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.rotateX(-Math.PI / 2); return g; };

// ------------------------------------------------------------------ 目标光圈
const targetMat = new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uA: { value: 0 }, uC: { value: new THREE.Color('#fff0b8') } },
  vertexShader: 'varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uT, uA; uniform vec3 uC; varying vec2 vU;
void main(){
  float r = length(vU), aa = max(fwidth(r) * 1.2, 1e-3);
  float ring = smoothstep(0.78 - aa, 0.84, r) * (1.0 - smoothstep(0.92, 0.98 + aa, r));
  float ph = fract(uT * 0.7), rr = mix(0.25, 0.86, ph);
  float wave = (1.0 - smoothstep(0.0, 0.07 + aa, abs(r - rr))) * (1.0 - ph) * 0.8;
  float fill = (1.0 - smoothstep(0.5, 0.9, r)) * 0.12;
  float a = max(max(ring * (0.75 + 0.25 * sin(uT * 4.0)), wave), fill) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uC, a);
#include <colorspace_fragment>
}`, transparent: true, depthWrite: false,
});
export const targetRing = new THREE.Mesh(flat(2, 2), targetMat); targetRing.renderOrder = 4; targetRing.visible = false;
let ringKey = '', ringT0 = 0, ringV = 0;
export function updateTarget(t, dt, tgt, heroP) {
  const R = tgt ? (tgt.kind === 'tile' ? 1.15 : tgt.kind === 'fish' ? 1.3 : 0.9) : 0;
  const key = tgt ? tgt.kind + (tgt.kind === 'fish' ? '' : tgt.p[0].toFixed(1) + tgt.p[1].toFixed(1)) : '';   // 同一类目标位置小幅变化不重新弹出
  if (key && key !== ringKey) { ringKey = key; ringT0 = t; }
  const near = tgt && Math.hypot(tgt.p[0] - heroP[0], tgt.p[1] - heroP[1]) < Math.max(0.8, R * 0.9);
  ringV += ((tgt && !near ? 1 : 0) - ringV) * Math.min(1, dt * 10);
  if (ringV < 0.01) { targetRing.visible = false; return; }
  const a = backOut((t - ringT0) / 0.3);
  if (tgt) { targetRing.position.set(tgt.p[0], (tgt.y ?? 0) + 0.04, tgt.p[1]); targetRing.userData.R = R; }
  targetRing.scale.setScalar((targetRing.userData.R || 1) * (0.6 + 0.4 * a)); targetMat.uniforms.uT.value = t; targetMat.uniforms.uA.value = ringV * clamp01(a); targetRing.visible = true;
}

// ------------------------------------------------------------------ 地上的箭头路（黄底棕边的人字纹顺着走的方向流）
const NSEG = 90, HALF = 0.18 * 0.6 / 0.46 * 0.6;
const pathPos = new Float32Array(NSEG * 2 * 3), pathU = new Float32Array(NSEG * 2 * 2);
const pathGeo = new THREE.BufferGeometry();
pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPos, 3).setUsage(THREE.DynamicDrawUsage));
pathGeo.setAttribute('aU', new THREE.BufferAttribute(pathU, 2).setUsage(THREE.DynamicDrawUsage));
{ const ix = []; for (let i = 0; i < NSEG - 1; i++) { const r = i * 2; ix.push(r, r + 1, r + 2, r + 1, r + 3, r + 2); } pathGeo.setIndex(ix); }
const pathMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uS0: { value: 0 }, uS1: { value: 1 }, uA: { value: 0 }, uC: { value: new THREE.Color('#ffd23f') }, uO: { value: new THREE.Color('#5a3200') } },
  vertexShader: 'attribute vec2 aU; varying vec2 vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uTime, uS0, uS1, uA; uniform vec3 uC, uO; varying vec2 vU;
void main(){
  const float k = 0.75, P = 1.0, hw = 0.1, ow = 0.05, arm = 0.38;
  float m = mod(vU.x + abs(vU.y) * k - uTime * 1.4, P);
  float sd = max(abs(m - 0.5 * P) * inversesqrt(1.0 + k * k) - hw, abs(vU.y) - arm);
  float aa = max(length(fwidth(vU)) * 0.75, 1e-4);
  float fill = 1.0 - smoothstep(-aa, aa, sd), edge = 1.0 - smoothstep(ow - aa, ow + aa, sd);
  float a = edge * smoothstep(uS0, uS0 + 0.5, vU.x) * (1.0 - smoothstep(uS1 - 0.45, uS1, vU.x)) * uA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(uO, uC, fill), a);
#include <colorspace_fragment>
}`, transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
export const pathMesh = new THREE.Mesh(pathGeo, pathMat); pathMesh.frustumCulled = false; pathMesh.renderOrder = 4; pathMesh.visible = false;
const chaikin = (r) => { for (let s = 0; s < 2 && r.length > 2; s++) { const o = [r[0]]; for (let c = 0; c < r.length - 1; c++) { const [h, e] = r[c], [n, i] = r[c + 1]; if (c > 0) o.push([h * 0.75 + n * 0.25, e * 0.75 + i * 0.25]); if (c < r.length - 2) o.push([h * 0.25 + n * 0.75, e * 0.25 + i * 0.75]); } o.push(r[r.length - 1]); r = o; } return r; };
let pathV = 0;
export function updatePath(t, dt, pts, yOf, show) {
  pathV += ((show && pts && pts.length > 1 ? 1 : 0) - pathV) * Math.min(1, dt * 8);
  if (pathV < 0.01 || !pts || pts.length < 2) { pathMesh.visible = false; return; }
  const P = chaikin(pts); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = L[L.length - 1]; if (tot < 1.2) { pathMesh.visible = false; return; }
  const W2 = 0.42, sc = 1 / (2 * W2);
  let j = 0;
  for (let i = 0; i < NSEG; i++) {
    const s = Math.min(tot, (i / (NSEG - 1)) * tot);
    while (j < L.length - 2 && L[j + 1] < s) j++;
    const a = P[j], b = P[j + 1], k = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]);
    const x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k), dx = b[0] - a[0], dz = b[1] - a[1], dl = Math.hypot(dx, dz) || 1, nx = -dz / dl, nz = dx / dl, y = yOf(x, z) + 0.03;
    pathPos.set([x + nx * W2, y, z + nz * W2, x - nx * W2, y, z - nz * W2], i * 6);
    pathU.set([s * sc, 0.5, s * sc, -0.5], i * 4);
  }
  pathGeo.attributes.position.needsUpdate = true; pathGeo.attributes.aU.needsUpdate = true;
  Object.assign(pathMat.uniforms, {}); pathMat.uniforms.uTime.value = t; pathMat.uniforms.uS0.value = 0.9 * sc; pathMat.uniforms.uS1.value = (tot - 0.6) * sc; pathMat.uniforms.uA.value = pathV * 0.95;
  pathMesh.visible = true;
}
const glowT = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,240,0.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const puffT = canvasTex(128, 128, (g) => { for (let i = 0; i < 7; i++) { const x = 64 + Math.cos(i * 0.9) * 22, y = 64 + Math.sin(i * 1.7) * 18, r = 26 + (i % 3) * 6; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
const splashT = canvasTex(128, 128, (g) => { g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 38, 0, 7); g.stroke(); });
const pillarT = canvasTex(64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.6, 'rgba(255,250,220,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0.95)'); g.fillStyle = gr; const h = g.createLinearGradient(0, 0, 64, 0); g.fillRect(0, 0, 64, 256); g.globalCompositeOperation = 'destination-in'; h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.5, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.fillRect(0, 0, 64, 256); });
const fxList = [];
const bbGeo = new THREE.PlaneGeometry(1, 1), flatGeo = flat(1, 1);   // 共用，特效结束只释放材质
function addFx(kind, p, t, o = {}) {
  const tex = kind === 'glow' ? glowT : kind === 'puff' ? puffT : kind === 'pillar' ? pillarT : splashT;
  const m = new THREE.Mesh(kind === 'splash' ? flatGeo : bbGeo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: kind !== 'glow', blending: kind === 'puff' ? THREE.NormalBlending : THREE.AdditiveBlending }));
  m.renderOrder = 8; m.position.set(p[0], p[1], p[2]); scene.add(m);
  fxList.push({ m, kind, t0: t, dur: o.dur || (kind === 'puff' ? 0.55 : kind === 'pillar' ? 0.9 : 0.6), size: o.size || 1, p: [...p] });
}
export const flash = (p, t, y = 0) => { addFx('glow', [p[0], y+0.6, p[1]], t, { size: 4.2, dur: 0.55 }); addFx('pillar', [p[0], y+2, p[1]], t, { size: 1.6, dur: 0.9 }); addFx('splash', [p[0], y+0.06, p[1]], t, { size: 3.2, dur: 0.6 }); };
export const puff = (p, t, size = 0.7) => addFx('puff', p, t, { size });
export function updateFx(t) {
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i], k = (t - f.t0) / f.dur;
    if (k >= 1) { scene.remove(f.m); f.m.material.dispose(); fxList.splice(i, 1); continue; }
    if (f.kind !== 'splash') f.m.quaternion.copy(camera.quaternion);
    if (f.kind === 'glow') { f.m.scale.setScalar(f.size * (0.4 + 0.8 * smooth(k))); f.m.material.opacity = 1 - k; }
    else if (f.kind === 'pillar') { f.m.scale.set(f.size * (1 - 0.6 * k), f.size * 3.2, 1); f.m.material.opacity = Math.sin(Math.PI * Math.min(1, k * 1.3)); }
    else if (f.kind === 'puff') { f.m.scale.setScalar(f.size * (0.5 + 0.9 * k)); f.m.position.y = f.p[1] + k * 0.5; f.m.material.opacity = 0.8 * (1 - k); }
    else { f.m.scale.setScalar(f.size * (0.3 + 0.9 * smooth(k))); f.m.material.opacity = 0.9 * (1 - k); }
  }
}
export function addStatic() { scene.add(targetRing, pathMesh); }
