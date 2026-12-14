import * as THREE from 'three';
import { L, T } from '../../waterfall-fishing-sushi/src/config.js';
import { Item } from '../../waterfall-fishing-sushi/src/items.js';
import { scene, realLook } from '../../waterfall-fishing-sushi/src/world.js';
import { play } from '../../../shared/playable/audio.js';
import { makeGrill } from './grill.js';

// 从左端沿顾客面向右走，过右弯回到补货面。几何、格位和履带纹理共用同一条等弧长轨迹。
const left = -1.14, right = 1.86, span = right - left, radius = 0.54;
const turn = Math.PI * radius, length = 2 * (span + turn);
const z = L.counter.z - radius + 0.075, top = L.counter.top + 0.19;
function point(m, offset = 0) {
  const s = m % length, r = radius + offset;
  if (s < span) return [left + s, z + r, 0];
  if (s < span + turn) {
    const a = (s - span) / radius;
    return [right + r * Math.sin(a), z + r * Math.cos(a), a];
  }
  if (s < 2 * span + turn) return [right - (s - span - turn), z - r, Math.PI];
  const a = (s - 2 * span - turn) / radius + Math.PI;
  return [left + r * Math.sin(a), z + r * Math.cos(a), a];
}

// 一个带状网格画机身、滚动的蓝色履带和两边压条。使用原传送带配色。
function buildTrack(clock) {
  const pos = [], uv = [], colors = [], index = [];
  function strip(inner, y0, outer, y1, color, moving = false) {
    const c = new THREE.Color(color);
    for (let i = 0; i <= 144; i++) {
      const f = i / 144, a = point(f * length, inner), b = point(f * length, outer);
      const j = pos.length / 3;
      pos.push(a[0], y0, a[1], b[0], y1, b[1]);
      uv.push(f, +moving, f, +moving);
      colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
      if (i) index.push(j - 2, j - 1, j, j, j - 1, j + 1);
    }
  }
  strip(-0.41, 0.63, 0.41, 0.63, 0x1f3f6a);
  strip(0.41, 0.63, 0.41, top - 0.04, 0x1f3f6a);
  strip(-0.41, top - 0.04, -0.41, 0.63, 0x1f3f6a);
  strip(-0.35, top, 0.35, top, 0x347fcf, true);
  for (const side of [-1, 1]) {
    strip(0.41 * side, top - 0.04, 0.41 * side, top + 0.04, 0xd58936);
    strip(0.41 * side, top + 0.04, 0.35 * side, top + 0.04, 0xffce60);
    strip(0.35 * side, top + 0.04, 0.35 * side, top, 0x825231);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const mat = realLook(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, renderer) => {
    prev(sh, renderer);
    sh.uniforms.uLap = clock;
    sh.vertexShader = 'varying vec2 vTrack;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvTrack = uv;');
    sh.fragmentShader = 'uniform float uLap; varying vec2 vTrack;\n' + sh.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float f = fract((vTrack.x - uLap) * 36.0);
      diffuseColor.rgb *= mix(1.,0.34 + 0.66 * smoothstep(0.04,0.14,f) + 0.18 * smoothstep(0.89,1.,f),vTrack.y);
    `);
  };
  mat.customProgramCacheKey = () => 'sushi-track';
  const track = new THREE.Mesh(geo, mat);
  track.castShadow = true;
  scene.add(track);
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.68, 0.74),
    realLook(new THREE.MeshLambertMaterial({ color: 0x784325 })));
  base.position.set((left + right) / 2, 0.34, z - radius);
  base.castShadow = true;
  scene.add(base);
}

export function makeCarousel(hero, customers, deliver, sushiIcon) {
  const clock = { value: 0 };
  buildTrack(clock);
  const grill = makeGrill(sushiIcon);
  const slots = Array.from({ length: T.slots }, (_, index) => ({
    item: null,
    position() {
      const [x, pz, yaw] = point((clock.value + index / T.slots) * length);
      return [x, top + 0.01, pz, yaw];
    },
  }));
  for (let i = 0; i < T.starterPacks; i++) hero.pack.put(new Item('fillet', hero.pack.slot(i)()));

  // 回转台只有烤炉一个进货口。寿司抛出时占格，落稳后才能取走。
  function dispatch(item, from) {
    if (item.type !== 'pack') return false;
    let best, distance = Infinity;
    for (const slot of slots) {
      if (slot.item) continue;
      const [x, , pz] = slot.position();
      const d = Math.hypot(from[0] - x, from[1] - pz);
      if (d < distance) { best = slot; distance = d; }
    }
    if (!best) return false;
    best.item = item;
    best.item.goto(best.position, 0.51, 1.54, () => play('drop', { vol: 0.35 }));
    return true;
  }

  function update(t) {
    clock.value = (t / T.lap) % 1;
    grill.update(t, dispatch);
    if (t < T.start) return;
    for (const slot of slots) {
      if (slot.item?.type !== 'pack' || slot.item.fly) continue;
      const [x, , pz] = slot.position();
      if (pz < L.counter.z - 0.12) continue;
      const cu = customers.find(c => c.state === 'wait'
        && c.got + c.inFly < c.need && Math.abs(c.p[0] - x) < 0.23);
      if (!cu) continue;
      deliver(slot.item, cu, t);
      slot.item = null;
    }
  }
  return {
    slots, update, grill,
    get n() { return slots.reduce((sum, s) => sum + !!s.item, 0); },
    get value() { return (this.n + grill.n) * T.packPrice; },
  };
}
