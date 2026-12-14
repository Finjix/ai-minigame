// 用游戏里的餐盘、鱼片和纹理直接烘焙订单图标，避免气泡和场景里的食物不一致。
import fs from 'node:fs';
import { build } from 'esbuild';
import puppeteer from 'puppeteer-core';
import { browserPath } from '../../../tools/preview.mjs';

const source = 'games/waterfall-fishing-sushi/minigame/assets/';
const bundle = await build({
  stdin: { contents: `
    import * as THREE from 'three';
    import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
    import { filletParts } from './games/waterfall-fishing-sushi/src/fillets.js';
    window.renderDish = async (model, image) => {
      const bytes = Uint8Array.from(atob(model), c => c.charCodeAt(0));
      const { scene } = await new GLTFLoader().parseAsync(bytes.buffer, '');
      const food = {};
      scene.updateMatrixWorld();
      scene.traverse(o => {
        if (!o.isMesh) return;
        const g = new THREE.BufferGeometry();
        for (const key of ['position', 'normal', 'uv']) {
          const a = o.geometry.attributes[key], values = [];
          for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) values.push(a.getComponent(i,j));
          g.setAttribute(key, new THREE.Float32BufferAttribute(values, a.itemSize));
        }
        g.setIndex(o.geometry.index);
        food[o.material.name] = g.applyMatrix4(o.matrixWorld);
      });
      const map = await new THREE.TextureLoader().loadAsync('data:image/jpeg;base64,' + image);
      map.colorSpace = THREE.SRGBColorSpace;
      const world = new THREE.Scene(), sun = new THREE.DirectionalLight(0xfff0e4, 2.05);
      sun.position.set(2, 4, 1);
      world.add(sun, new THREE.HemisphereLight(0xffffff, 0xb0baca, 1.7));
      for (const [g, m] of filletParts(food.pack_box, food.pack_food, map)) world.add(new THREE.Mesh(g, m));
      const camera = new THREE.OrthographicCamera(-0.41,0.41,0.41,-0.41,0.1,10);
      camera.position.set(-0.7, 2.5, 1.42);
      camera.lookAt(0, 0.08, 0);
      const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
      renderer.setSize(144,144);
      renderer.render(world, camera);
      return renderer.domElement.toDataURL().split(',')[1];
    };
  `, resolveDir: process.cwd() }, bundle: true, write: false,
});
const browser = await puppeteer.launch({ executablePath: browserPath, args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage();
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const data = await page.evaluate((...args) => window.renderDish(...args),
    ...['models/pack.glb', 'tex/pack_food.jpg'].map(file => fs.readFileSync(source + file, 'base64')));
  for (const n of [10, 11]) {
    fs.writeFileSync('games/waterfall-fishing-sushi-' + n + '/minigame/assets/ui/fillet.png', data, 'base64');
  }
} finally {
  await browser.close();
}
