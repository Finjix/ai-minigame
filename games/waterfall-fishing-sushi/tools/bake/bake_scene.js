// 寿司版源工程 web/scene.js 的复制（只读引用源工程模块），多挂 window.placeAt（摆到第 n 帧不渲染）和实时档的 live_look（描边、AO，和成片一套颜色）
import './live_look.js';
import { THREE, TL, renderer, scene, camera, setCamera, placeSun, fps, RQ } from './core.js';
import { composer } from './post.js';
import { applyDebugCamera } from './wdiag.js';
import { waterUniforms } from './terrain.js';
import './props.js';
import * as actors from './actors.js';
import * as ui from './ui.js';
import * as fx from './fx.js';
import { setNow } from './hooks.js';
import { ENV_MODE, updateEnv } from './env.js';

window.TL = TL;
const FREEZE = new URLSearchParams(location.search).get('freeze');   // 诊断（11-05 ultra）：?freeze=秒 镜头照常走，其余动画都停在这一秒
// ultra_mb（11-05）：快门。RQ.shutter = 快门开的时长占一帧的比例（0.5 = 180 度快门 1/120 秒）。
// 镜头和太阳只按这一帧的时刻放一次；场景里的动画（人群、水、鱼、雪、特效、界面）在 post.js 每遍抖动前按 window.__subframe(u) 挪到快门里的第 u 个时刻，
// 镜头不动的地方照样锐，自己动的东西在帧和帧之间连起来。所有动画都只按 t 算（没有按帧累加的状态），一帧里来回设时间不会把状态走乱
const SHUTTER = (RQ && RQ.shutter) || 0;
const setContent = (t) => { setNow(t); waterUniforms.uTime.value = t; updateEnv(t); actors.update(t); ui.update(t); fx.update(t); };
window.renderFrame = (n) => {
  const tc = n / fps, t = FREEZE != null ? +FREEZE : tc;
  setNow(t);
  const c = setCamera(tc);
  placeSun(c);
  applyDebugCamera();   // V13 诊断：?dc= 调试相机
  waterUniforms.uTime.value = t;
  updateEnv(t);
  actors.update(t);
  ui.update(t);
  fx.update(t);
  window.__subframe = SHUTTER > 0 && FREEZE == null ? (u) => setContent(t + (u - 0.5) * SHUTTER / fps) : null;
  if (composer) composer.render();
  else renderer.render(scene, camera);
};
// hq：所有贴图（材质的各种 map 和着色器里的贴图）各向异性过滤拉到 16（斜着看的地面、雪、木纹不糊）
if (RQ.aniso > 0) {
  const A = Math.min(RQ.aniso, renderer.capabilities.getMaxAnisotropy()), seen = new Set();
  const fix = (t) => { if (t && t.isTexture && !t.isRenderTargetTexture && !seen.has(t)) { seen.add(t); if (t.anisotropy < A) { t.anisotropy = A; t.needsUpdate = true; } } };
  scene.traverse((o) => { for (const m of [].concat(o.material || [])) { for (const v of Object.values(m)) fix(v); if (m.uniforms) for (const u of Object.values(m.uniforms)) fix(u && u.value); } });
}
window.placeAt = (n) => { const t = n / fps; setNow(t); const c = setCamera(t); placeSun(c); waterUniforms.uTime.value = t; updateEnv(t); actors.update(t); ui.update(t); fx.update(t); };
window.COMPOSER = composer;
window.renderFrame(0);
window.READY = true;
