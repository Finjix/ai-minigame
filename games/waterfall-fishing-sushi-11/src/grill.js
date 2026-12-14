import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { L } from '../../waterfall-fishing-sushi/src/config.js';
import { scene } from '../../waterfall-fishing-sushi/src/world.js';
import { Zone, iconTex } from '../../waterfall-fishing-sushi/src/fx.js';
import { makeHeat, makeGriddle } from '../../waterfall-fishing-sushi/src/griddle.js';
import { dist } from '../../../shared/playable/util.js';

// 机身、支架、炉边、烤网共用一个顶点色网格。烤位坐标也用来放食材。
const top = 0.96;
function stove() {
  const [x, z] = L.grill, parts = [];
  function box(dx, y, dz, w, h, d, hex) {
    const g = new THREE.BoxGeometry(w, h, d).translate(x + dx, y, z + dz);
    const c = new THREE.Color(hex), vc = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3);
    for (let i = 0; i < vc.count; i++) vc.setXYZ(i, c.r, c.g, c.b);
    g.setAttribute('color', vc);
    parts.push(g);
  }
  box(0, 0.15, 0, 1.28, 0.26, 2.03, 0x323844);
  box(0, 0.50, 0, 1.4, 0.6, 2.25, 0xb32d20);
  box(0, 0.83, 0, 1.53, 0.16, 2.36, 0x502b26);
  box(0, 0.9, 0, 1.41, 0.025, 2.17, 0xff7216);
  for (const side of [-1, 1]) {
    box(side * 0.74, 0.94, 0, 0.09, 0.12, 2.4, 0xffbd50);
    box(0, 0.94, side * 1.15, 1.49, 0.12, 0.1, 0xffbd50);
    box(0, 0.51, side * 1.13, 1.02, 0.37, 0.05, 0x2c1e22);
    for (let i = 0; i < 6; i++) box(i * 0.15 - 0.37, 0.5, side * 1.16, 0.065, 0.23, 0.03, 0xff831d);
  }
  for (let i = 0; i < 15; i++) box(0, 0.94, i * 0.148 - 1.04, 1.43, 0.04, 0.066, 0x323445);
  const body = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
  body.castShadow = true;
  scene.add(body);
  return makeHeat(x, top, z, 1.54, 0.85, 3, 0.74);
}

export function makeGrill(sushiIcon) {
  const heat = stove();
  const zone = new Zone(L.grillSpot, 0.91, 0.035, iconTex(g => g.drawImage(sushiIcon, 6, 6, 116, 116)), L.grill);
  const points = [-0.64, 0, 0.64].flatMap(z => [-0.35, 0.35].map(x =>
    [L.grill[0] + x, top + 0.02, L.grill[1] + z]));
  const grill = makeGriddle(points, heat);
  grill.near = p => dist(p, L.grillSpot) < 0.91;
  grill.showZone = (t, dt, use, hint) => zone.update(t, dt, true, use, hint);
  return grill;
}
