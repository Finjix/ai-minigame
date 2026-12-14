import * as THREE from 'three';
import { T, WATER_Y } from '../../waterfall-fishing-sushi/src/config.js';
import { scene } from '../../waterfall-fishing-sushi/src/world.js';
import { registerFish } from '../../waterfall-fishing-sushi/src/items.js';
import { splash } from '../../waterfall-fishing-sushi/src/fx.js';
import { play } from '../../../shared/playable/audio.js';

// 共用 05 的纹理明暗、眼睛和鳍。只对活鱼摆尾，出水和入网后仍能认出金色。
function goldenMaterial(map, clock, swimming) {
  const mat = new THREE.MeshPhongMaterial({ map, shininess: 32, specular: 0xffd36a });
  mat.customProgramCacheKey = () => 'golden-fish-' + swimming;
  mat.onBeforeCompile = sh => {
    sh.uniforms.uClock = clock;
    const vars = 'uniform float uClock; varying float vAlong;\n';
    sh.vertexShader = vars + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vAlong = position.x;
      ${swimming ? 'transformed.z += 0.105 * (1.0 - smoothstep(-0.52, 0.14, vAlong)) * sin(6.0 * vAlong - 9.0 * uClock);' : ''}
    `);
    sh.fragmentShader = vars + sh.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      float lum = dot(diffuseColor.rgb, vec3(0.24,0.56,0.20));
      vec3 gold = mix(vec3(0.84,0.115,0.003), vec3(1.0,0.70,0.045), smoothstep(0.005,0.36,lum));
      gold = mix(gold,vec3(1.0,0.95,0.51),smoothstep(0.36,1.0,lum));
      float sweep = pow(max(0.0, cos(vAlong*5.0 - uClock*4.6)), 15.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, gold, smoothstep(0.001,0.016,lum));
      totalEmissiveRadiance += diffuseColor.rgb * (0.21 + 0.52 * sweep);
    `);
  };
  return mat;
}

export function makeGoldenSchool(geo, map) {
  const clock = { value: 0 };
  // 侧躺后竖向是模型的 Z 轴。保持厚度，背上与砧板上的金鱼不会压住相邻的鱼。
  registerFish('goldFish', geo.clone().scale(1.38, 1.06, 1), goldenMaterial(map, clock, false), 48);
  // 金鱼和普通鱼共用同一把扇形网。靠近桥头就能直接捞，另外两条在瀑布下巡游。
  const lanes = [
    [-0.15, -6.50, 1.56, 0.80, 0.88, -1.82, 2.46],
    [-1.93, -8.86, 1.21, 1.17, -1.02, 2.63, 2.06],
    [1.10, -9.73, 1.65, 0.87, 0.90, 0.20, 2.20],
  ];
  const fish = lanes.map(lane => ({ gold: true, scale: lane[6], alive: true, back: 0, jumping: false }));
  const mesh = new THREE.InstancedMesh(geo, goldenMaterial(map, clock, true), lanes.length);
  mesh.frustumCulled = false;
  const pose = new THREE.Object3D();
  scene.add(mesh);

  function update(t) {
    clock.value = t;
    mesh.count = 0;
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      if (!f.alive && t < f.back) continue;
      const [cx, cz, rx, rz, speed, start, size] = lanes[i];
      const a = speed * t + start, sin = Math.sin(a), cos = Math.cos(a);
      f.x = cx + rx * cos;
      f.z = cz + rz * sin;
      f.h = Math.atan2(-rx * sin * speed, rz * cos * speed);
      const u = (t + 1.34 * i + 3.22) % 3.75, jump = u < 1;
      f.y = WATER_Y - 0.18 + (jump ? 3.8 * u * (1 - u) : 0.05 * sin);
      if (!f.alive || jump !== f.jumping) splash([f.x, f.z], t, jump ? 1.3 : 2.05);
      f.jumping = jump;
      f.alive = true;
      pose.position.set(f.x, f.y, f.z);
      pose.rotation.set(0, f.h - Math.PI / 2, jump ? 0.47 * Math.sin(2 * Math.PI * u) : 0, 'YXZ');
      pose.scale.setScalar(size);
      pose.updateMatrix();
      mesh.setMatrixAt(mesh.count++, pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  function caught(f, t) {
    f.back = t + T.goldReturn;
    splash([f.x, f.z], t, 2.8);
    play('ding', { vol: 0.75, gap: 0.1 });
  }
  update(0);
  return { fish, update, caught };
}
