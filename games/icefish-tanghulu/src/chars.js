// 人物：源工程的主角 hero94（Tripo 蒙皮网格 + 程序挂件：白毛圈、胡子、背带；颜色是源工程材质链在 UV 空间烘的 hero.jpg）、
// 顾客 cust95（cust94 骨骼上挂的程序几何零件，顶点色）。GLB 里的动作是在源工程里按 pose()（含 Q 版比例、头缩、胳膊外张）逐帧采样烘的（tools/bake/chars.js）。
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { toon, outline } from './world.js';

export function proto(g) { return { scene: g.scene, clips: Object.fromEntries(g.animations.map((c) => [c.name, c])) }; }
const matCache = new Map();
function mat(key, make) { if (!matCache.has(key)) matCache.set(key, make()); return matCache.get(key); }
// 帮手的棕色工装：贴图里偏蓝的像素（蓝比红、绿都高出一截）和毛边上的青绿按亮度换成浅棕，浅的换成更浅的棕（线性空间）
function brownCoat(m) {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 c = diffuseColor.rgb; float bl = max(smoothstep(0.04, 0.16, c.b - max(c.r, c.g) * 0.85), smoothstep(0.12, 0.3, min(c.g, c.b) - c.r));   // 蓝，和毛边上的青绿
    vec3 tan = vec3(0.50, 0.24, 0.085) * clamp(max(c.b, c.g) / 0.55, 0.35, 1.6);
    diffuseColor.rgb = mix(c, tan, bl); }`);
  };
  m.customProgramCacheKey = () => 'brownCoat';
  return m;
}
// 人物的世界缩放（描边按世界宽度给，物体空间里要除掉）
const _s = new THREE.Vector3();
function worldScale(o) { o.updateWorldMatrix(true, false); o.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), _s); return Math.max(_s.x, _s.y, _s.z); }

// kind: 'hero' | 'helper' | 'cust'；yaw：模型朝向修正（让 obj.rotation.y = heading 时人朝 (sin h, cos h)）
// helper：帮手用主角同一个模型、同一张贴图，着色器里把蓝棉袄换成浅棕色工装（棕色裤子、手套、背带、白毛圈本来就是那个颜色，不动），包里不多一张贴图
export function makeChar(P, { kind = 'cust', tex = null, cast = true, yaw = 0 } = {}) {
  const heroLike = kind === 'hero' || kind === 'helper';
  const inner = SkeletonUtils.clone(P.scene);
  const meshes = [];
  inner.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const src = o.material;
    if (kind === 'helper' && o.isSkinnedMesh) o.material = mat('helper-body', () => toon(brownCoat(new THREE.MeshLambertMaterial({ map: tex })), { rim: 0.35, amb: 0.2 }));
    else if (kind === 'hero' && o.isSkinnedMesh) o.material = mat('hero-body', () => toon(new THREE.MeshLambertMaterial({ map: tex }), { rim: 0.35, amb: 0.2 }));
    else if (heroLike) { const c = src.color.getHex(); o.material = mat('hero-gear' + c, () => toon(new THREE.MeshLambertMaterial({ color: c }), { rim: 0.35, amb: 0.2 })); }
    else o.material = mat('toy', () => { const m = toon(new THREE.MeshLambertMaterial({ vertexColors: true }), { rim: 0.1, amb: 0.08, rimCol: 0xfff7e6 }); m.color.setScalar(1.05); return m; });
    o.frustumCulled = false; o.castShadow = cast; o.receiveShadow = false;
  }
  const obj = new THREE.Group(), turn = new THREE.Group(); obj.add(turn); turn.add(inner); turn.rotation.y = yaw;
  obj.updateMatrixWorld(true);
  // 描边（源工程：主角 0x101828、挂件 0x8a96a8 浅灰蓝、顾客 0x0a0605，宽约 1.6–3 厘米）
  for (const o of meshes) {
    const s = worldScale(o);
    if (heroLike) outline(o, o.isSkinnedMesh ? 0.016 : 0.014, o.isSkinnedMesh ? 0x0a0e18 : 0x5a6678, s);
    else outline(o, 0.024, 0x0a0605, s);
  }
  const bones = {}; inner.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  const mixer = new THREE.AnimationMixer(inner), actions = {};
  for (const [k, c] of Object.entries(P.clips)) actions[k] = mixer.clipAction(c);
  let cur = null;
  const c = {
    obj, inner, mixer, actions, bones, heading: 0, anim: '',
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
