// Q 版源工程 web/scene57.js 的复制（只读引用源工程模块，不开写实投影），多挂一个 window.placeAt，烘焙脚本要按帧摆场景
import { THREE, TL, renderer, scene, uiScene, camera, setCamera, placeSun, fps } from './core.js';
import { composer } from './post.js';
import './k57/world.js';
import { updateDyn } from './k57/dyn_jumu.js';
import { updateHero } from './k57/hero.js';
import { setNow } from './hooks.js';

window.TL = TL; window.THREE_ = THREE;
camera.near = 5; camera.far = 400; camera.updateProjectionMatrix();
function placeAt(n) {
  const t = n / fps;
  setNow(t);
  const c = setCamera(t);
  placeSun(c);
  updateHero(t);
  updateDyn(t);
}
window.placeAt = placeAt;
window.COMPOSER = composer;
window.renderFrame = (n) => { placeAt(n); if (composer) composer.render(); else renderer.render(scene, camera); };
window.renderFrame(0);
window.READY = true;
