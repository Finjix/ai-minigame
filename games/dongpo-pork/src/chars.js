// 人物：源工程的主角（Tripo 蒙皮网格 + 手套，颜色是源工程材质在 UV 空间烘的 hero.jpg）、顾客（兜帽男 hood_m、棉帽女 res_f，同样 UV 烘焙贴图）。
// GLB 里的动作是在源工程里逐帧采样烘的（tools/bake/chars.js）：主角 runCarry / run / idleCarry / idle，顾客 walk / idle / wait / cheer。
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { outline } from './world.js';

export function proto(g) { return { scene: g.scene, clips: Object.fromEntries(g.animations.map((c) => [c.name, c])) }; }
const matCache = new Map();
function mat(key, make) { if (!matCache.has(key)) matCache.set(key, make()); return matCache.get(key); }
// 写实版的人：Lambert + 一点按反照率的自发光（暗面不死黑，源工程实时层也压过暗部）
function lit(m, amb = 0.12) {
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${amb.toFixed(3)};`); };
  m.customProgramCacheKey = () => 'lit' + amb;
  return m;
}
// 帮手：主角同一个模型、同一张贴图，着色器里把蓝棉袄换成棕色工装
function brownCoat(m) {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 c = diffuseColor.rgb; float bl = smoothstep(0.03, 0.12, c.b - max(c.r, c.g) * 0.9);
    vec3 tan = vec3(0.42, 0.22, 0.09) * clamp(c.b / 0.4, 0.35, 1.6);
    diffuseColor.rgb = mix(c, tan, bl); }`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.12;');
  };
  m.customProgramCacheKey = () => 'brownCoat';
  return m;
}
const _s = new THREE.Vector3();
function worldScale(o) { o.updateWorldMatrix(true, false); o.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), _s); return Math.max(_s.x, _s.y, _s.z); }

// kind: 'hero' | 'helper' | 'cust'
export function makeChar(P, { kind = 'cust', tex = null, cast = true, yaw = 0, tag = '' } = {}) {
  const heroLike = kind === 'hero' || kind === 'helper';
  const inner = SkeletonUtils.clone(P.scene);
  const meshes = [];
  inner.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const src = o.material;
    if (kind === 'helper' && o.isSkinnedMesh) o.material = mat('helper-body', () => brownCoat(new THREE.MeshLambertMaterial({ map: tex })));
    else if (kind === 'hero' && o.isSkinnedMesh) o.material = mat('hero-body', () => lit(new THREE.MeshLambertMaterial({ map: tex })));
    else if (heroLike) { const c = src.color ? src.color.getHex() : 0x5a4636; o.material = mat('hero-gear' + c, () => lit(new THREE.MeshLambertMaterial({ color: c }))); }
    else o.material = mat('cust' + tag, () => lit(new THREE.MeshLambertMaterial({ map: tex, color: 0xe4e6ea }), 0.06));
    o.frustumCulled = false; o.castShadow = cast; o.receiveShadow = false;
  }
  const obj = new THREE.Group(), turn = new THREE.Group(); obj.add(turn); turn.add(inner); turn.rotation.y = yaw;
  obj.updateMatrixWorld(true);
  for (const o of meshes) { const s = worldScale(o); outline(o, heroLike ? 0.013 : 0.016, 0x0b0908, s); }
  const bones = {}; inner.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  const mixer = new THREE.AnimationMixer(inner), actions = {};
  for (const [k, c] of Object.entries(P.clips)) actions[k] = mixer.clipAction(c);
  let cur = null;
  const c = {
    obj, inner, mixer, actions, bones, heading: 0, anim: '',
    has: (n) => !!actions[n],
    play(name, fade = 0.18, speed = 1, once = false) {
      const a = actions[name]; if (!a) return;
      a.timeScale = speed;
      if (cur === a) return;
      a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = once; a.play();
      if (cur) cur.crossFadeTo(a, fade, false);
      cur = a; c.anim = name;
    },
    seek(t) { if (cur) cur.time = t; },
    update(dt) { mixer.update(dt); },
    face(h, k = 1) { const d = Math.atan2(Math.sin(h - c.heading), Math.cos(h - c.heading)); c.heading += d * k; obj.rotation.y = c.heading; },
    dispose() { inner.traverse((o) => { if (o.isSkinnedMesh) o.skeleton.dispose(); }); },
  };
  return c;
}
