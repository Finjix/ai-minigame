// 在原有柜台嵌入五个加热位，玩家与售货员仍站在白框里交货。
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { L, T } from '../../waterfall-fishing-sushi/src/config.js';
import { scene } from '../../waterfall-fishing-sushi/src/world.js';
import { makeHeat, makeGriddle } from '../../waterfall-fishing-sushi/src/griddle.js';

export function makeCounter(waitingSlot, deliver) {
  const { x0, x1, z, top } = L.counter;
  const x = (x0 + x1) / 2, cz = z - 0.32, w = x1 - x0 + 0.24;
  const y = top + 0.19, parts = [];
  function box(dx, dy, dz, width, height, depth, color) {
    const g = new THREE.BoxGeometry(width, height, depth).translate(dx + x, dy + y, dz + cz);
    const c = new THREE.Color(color);
    const vc = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3);
    for (let i = 0; i < vc.count; i++) vc.setXYZ(i, c.r, c.g, c.b);
    g.setAttribute('color', vc);
    parts.push(g);
  }
  box(0, -0.13, 0, w, 0.22, 0.89, 0x762d1c);
  box(0, -0.05, 0, w - 0.08, 0.04, 0.75, 0xff7616);
  for (const s of [-1, 1]) {
    box(s * (w - 0.08) / 2, 0, 0, 0.08, 0.12, 0.93, 0xffbf49);
    box(0, 0, s * 0.42, w, 0.12, 0.08, 0xffbf49);
  }
  for (let i = -12; i <= 12; i++) box(i * 0.13, 0, 0, 0.075, 0.06, 0.76, 0x353842);
  const grates = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
  grates.castShadow = true;
  scene.add(grates);
  const heat = makeHeat(x, y, cz + 0.04, w, 0.68, 1, 0);
  const grill = makeGriddle([-2, -1, 0, 1, 2].map(i => [x + i * 0.65, y + 0.035, cz]), heat);
  return {
    grill,
    load(e, t) { grill.load(e, t, T.serveDt); },
    update(t) {
      grill.update(t, it => {
        const customer = waitingSlot();
        if (!customer) return false;
        deliver(it, customer, t);
        return true;
      });
    },
    get value() { return grill.n * T.packPrice; },
  };
}
