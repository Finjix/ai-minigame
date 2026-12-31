import * as THREE from 'three';
import { inflateSync } from 'three/addons/libs/fflate.module.js';
import { getMainCanvas, sysInfo, loadImage, createCanvas, readBinary } from '../../../shared/playable/platform.js';
import { tex } from '../../../shared/playable/loader.js';
import { rr } from '../../../shared/playable/ui.js';
import { createArt } from './art.js';
import { png } from './images.js';
import { T } from './config.js';

export let renderer, camera, canvas, scene;
export const VIEW_M = 1080;
export const U = { uTime:{value:0} };
const s = Math.SQRT1_2, focal = 8460;
export const inputAxes = { R:[1,0,0], U:[0,s,-s] };
export const bigPx = (x,y,z) => [x,(z-y)*s];
export function initRenderer() {
  canvas = getMainCanvas();
  const { w,h,dpr } = sysInfo(), ratio = Math.min(2,dpr,1080/w);
  canvas.width = Math.round(w*ratio);
  canvas.height = Math.round(h*ratio);
  const context = canvas.getContext('webgl2', { antialias:true, depth:true, alpha:false,
    premultipliedAlpha:false, powerPreference:'high-performance' });
  if (!context) throw Error('WebGL2 不可用');
  renderer = new THREE.WebGLRenderer({canvas,context,antialias:true});
  renderer.setSize(canvas.width,canvas.height,false);
  renderer.autoClear = false;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe4eaf1);
  camera = new THREE.PerspectiveCamera(13,canvas.width/canvas.height,400,30000);
  const sun = new THREE.DirectionalLight(0xfff5ed,2);
  sun.position.set(-600,1100,450);
  scene.add(sun,new THREE.HemisphereLight(0xffffff,0xa5b9df,1.9));
  return { W:1080, H:Math.round(1080/camera.aspect) };
}
export function setView(x,y,width) {
  const z = y/s, distance = focal*width/1080;
  camera.position.set(x,distance*s,z+distance*s);
  camera.lookAt(x,0,z);
  camera.fov = 360/Math.PI*Math.atan(540/(focal*camera.aspect));
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
// 取角色脚下的透视导数，镜头平移或偏向猎物时斜划仍跟手。
export function axesAt([x,z]) {
  const eye = camera.position, depth = (eye.y+eye.z-z)*s;
  inputAxes.R[2] = (x-eye.x)*s/depth;
  inputAxes.U[2] = -eye.y/depth;
}
// 只偏移场景投影，跟拍中心、摇杆方向和单独绘制的界面保持稳定。
export function shake(cut,t) {
  if(!cut)return;
  const u=(t-cut.t)/T.shakeTime;
  if(u<0 || u>=1)return;
  const w=u*Math.PI*3.4, a=cut.angle;
  const k=(cut.kill?1.24:1)*T.shakePx*(1-u)**2*2/VIEW_M;
  const along=Math.cos(w),across=.38*Math.sin(w);
  const p=camera.projectionMatrix;
  p.elements[8]=k*(along*Math.cos(a)-across*Math.sin(a));
  p.elements[9]=-k*camera.aspect*(along*Math.sin(a)+across*Math.cos(a));
  camera.projectionMatrixInverse.copy(p).invert();
}
const edges=[], frustum=new THREE.Frustum(), vp=new THREE.Matrix4();
export function render() {
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(const edge of edges) edge.group.visible=frustum.intersectsBox(edge.bounds);
  renderer.setRenderTarget(null);
  renderer.clear();
  renderer.render(scene,camera);
}

// 原镜头外的雪原。扩展部分仍用原松树实例、树影和逐棵树的光照图集。
async function extendForest(art,ctx,forest) {
  const strips=[[],[],[],[]], placed=[...forest.trees];
  for(let row=0;row<=10;row++) for(let col=0;col<=24;col++) {
    const i=row*25+col;
    const x=-1660+col*149+43*Math.sin(i*9.23);
    for(const side of [0,1]){
      const z=side===0
        ? 865+Math.max(0,-540-x)*.38+row*142+47*Math.cos(i*4.56)
        : -2140-row*132-50*Math.sin(i*5.23);
      if(!side && x> -540 && x<1080 && (z<1680 || x>430))continue;
      if(!side && x>=1080 && z<1100)continue;
      if(side && (x< -880 || z< -3100))continue;
      if(placed.some(p=>(p[0]-x)**2+(p[1]-z)**2<119**2))continue;
      const tree=[x,z,.87+.17*Math.abs(Math.sin(i*3.67))];
      placed.push(tree);
      strips[side?3:x<=-540?0:x>=1080?1:2].push(tree);
    }
  }
  for(const strip of strips) {
    const more=await art.createForest(ctx,strip);
    const bounds=new THREE.Box3().setFromObject(more.group);
    edges.push({group:more.group,bounds});
    more.grove.material=forest.grove.material;
    forest.group.add(more.group);
  }
}

export async function loadScene() {
  const data = inflateSync(new Uint8Array(await readBinary('assets/camp.bin')));
  const n = new DataView(data.buffer,data.byteOffset).getUint32(0,true);
  const table = JSON.parse(new TextDecoder().decode(data.subarray(4,4+n)));
  const uv = data.subarray(4+n+(n%2));
  const art = createArt(key=>table[key], ([a,b])=>uv.subarray(a,b),createCanvas,rr,T.beltSpeed);
  const cache = new Map();
  const context = {
    scene,camera,renderer,standalone:true,skin:{actors:{},economy:{},landscape:{}},
    image:key=>loadImage('assets/'+key),
    texture(key) {
      if(!cache.has(key)) {
        const file = key.replace(/\.(png|webp)$/,png.has(key)?'.png':'.webp');
        cache.set(key,tex('assets/'+file).then(m=>{
          m.name=key;
          m.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
          return m;
        }));
      }
      return cache.get(key);
    }
  };
  const gates = art.createGates();
  const [landscape,economy,markers,orders,bearFur,mammothFur] = await Promise.all([
    art.createLandscape(context),art.createEconomy(context),art.createMarkers(context),
    Promise.all(['order','part','pair','last','done'].map(id=>context.texture('ui/'+id+'.png'))),
    context.texture('actors/bear-fur.png'),context.texture('actors/mammoth-fur.png'),
    art.preparePelt(context),art.fitHardware(context,gates),
  ]);
  await Promise.all([art.installTimberLighting(context,landscape),extendForest(art,context,landscape.forest)]);
  scene.add(landscape.root,economy.root,gates.root,markers.root);
  return {art,landscape,economy,gates,markers,orders,bearFur,mammothFur,
    crystal:table['landscape/crystals.json'][0]};
}
