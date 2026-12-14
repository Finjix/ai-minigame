// 两种柜台使用同一套加热状态。切好的鱼片离盘上炉，翻面和加热完成后才装成寿司。
import * as THREE from 'three';
import { T } from './config.js';
import { scene, U } from './world.js';
import { puff } from './fx.js';
import { clamp01 } from '../../../shared/playable/util.js';
import { play } from '../../../shared/playable/audio.js';

export function makeHeat(x, y, z, width, height, rows, pitch) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uT: U.uTime, uA: { value: 0.7 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uT; uniform float uA; varying vec2 vU;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main(){
  vec2 p = vU; float f = n(vec2(p.x * 6.0, p.y * 3.0 - uT * 2.6)) * 0.6 + n(vec2(p.x * 13.0, p.y * 6.0 - uT * 4.1)) * 0.4;
  float shape = (1.0 - p.y) * smoothstep(0.0, 0.25, p.x) * (1.0 - smoothstep(0.75, 1.0, p.x));
  float fl = smoothstep(0.35, 0.95, f * shape * 1.6) * uA;
  vec3 c = mix(vec3(1.0, 0.32, 0.05), vec3(1.0, 0.82, 0.35), smoothstep(0.4, 1.0, fl));
  gl_FragColor = vec4(c * fl, 1.0);
}`, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  });


  for (let i = 0; i < rows; i++) {
    const flame = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    flame.position.set(x, y + height * 0.44, z + (i - (rows - 1) / 2) * pitch);
    flame.renderOrder = 6;
    scene.add(flame);
  }
  return mat.uniforms.uA;
}

export function makeGriddle(points, heat) {
  const places = points.map(([x, y, z]) => ({ p: [x, y, z, 0, 0], top: y, item: null }));
  function load(e, t, interval) {
    // 先占靠近投放者的位置。等货期间不抢占、不把已经熟的寿司挤下炉面。
    let place, nearest = Infinity;
    for (const q of places) {
      if (q.item) continue;
      const distance = Math.hypot(q.p[0] - e.p[0], q.p[2] - e.p[1]);
      if (distance < nearest) { nearest = distance; place = q; }
    }
    if (!place) return false;
    place.item = e.pack.pop();
    place.item.type = 'slice';
    place.start = t + 0.31;
    place.p[4] = 0;
    place.item.goto(() => place.p, 0.31, 0.95, () => play('fire', { vol: 0.34, gap: 0.35 }));
    e.actT = t;
    e.nx.serve = t + interval;
    return true;
  }
  function update(t, dispatch) {
    let burning = 0;
    for (const place of places) {
      const it = place.item;
      if (!it || it.fly) continue;
      const progress = clamp01((t - place.start) / T.roastDt);
      const turn = clamp01((progress - 0.18) / 0.58);
      const p = place.p;
      p[1] = place.top + Math.sin(turn * Math.PI) * 0.38;
      p[4] = turn * Math.PI * 2;
      if (progress < 1) {
        burning++;
        continue;
      }
      if (it.type === 'slice') {
        it.type = 'pack';
        puff([p[0], place.top + 0.25, p[2]], t, 0.95);
        play('ding', { vol: 0.35, gap: 0.36 });
      }
      if (dispatch(it, [p[0], p[2]])) place.item = null;
    }
    heat.value = (burning ? 2.5 : 0.85) * (1 + 0.08 * Math.sin(t * 12));
  }
  return { places, load, update, get n() { return places.reduce((sum, p) => sum + !!p.item, 0); } };
}
