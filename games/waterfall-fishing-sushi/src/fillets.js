import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// 05 寿司盒右上角那块卷的鱼肉有独立的 UV 岛。沿弧长摊开，保留原有脂纹和两侧倒角。
export function filletParts(tray, rolls, map) {
  const { position: pos, uv } = rolls.attributes;
  const faces = rolls.index.array, xyz = [], st = [];
  const outer = i => pos.getX(i) > 0.085 && pos.getZ(i) > 0 && uv.getX(i) < 0.315;
  for (let i = 0; i < faces.length; i += 3) {
    if (!outer(faces[i]) || !outer(faces[i + 1]) || !outer(faces[i + 2])) continue;
    for (let j = i; j < i + 3; j++) {
      const n = faces[j], u = uv.getX(n), v = uv.getY(n);
      const z = (pos.getZ(n) - 0.127) / 0.23;
      xyz.push((pos.getX(n) - 0.154) * 1.52 + z * 0.038, (pos.getY(n) - 0.084) * 0.64, z * 0.42);
      st.push(u, v);
    }
  }
  if (!xyz.length) throw Error('寿司模型的鱼肉 UV 岛已变化');
  const slice = new THREE.BufferGeometry();
  slice.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  slice.setAttribute('uv', new THREE.Float32BufferAttribute(st, 2));
  slice.computeVertexNormals();
  const slices = mergeGeometries([-1, 0, 1].map(i =>
    slice.clone().rotateZ(-0.32).rotateY(i * 0.12).translate(i * 0.15, 0.105, i * 0.022)));
  const flesh = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide });
  flesh.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      float fat = smoothstep(0.025, 0.58, diffuseColor.g);
      vec3 salmon = mix(vec3(1.0, 0.19, 0.045), vec3(1.0, 0.87, 0.63), fat);
      diffuseColor.rgb = salmon * (0.38 + 0.64 * diffuseColor.r);
    `);
  };
  flesh.customProgramCacheKey = () => 'salmon-slices';
  const plate = new THREE.MeshPhongMaterial({ color: 0xcbf5fc, shininess: 36 });
  return [[tray, plate], [slices, flesh]];
}
