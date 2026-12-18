// GLB optimisation for the minigame package: build/fishing-orders/bake/{chars,props}/*.glb -> games/fishing-orders/minigame/assets/models/*.glb
// weld + dedup + prune, optional simplify (meshoptimizer), resample animation keys, quantize (KHR_mesh_quantization, no decoder needed).
import { NodeIO, Document, Accessor } from '@gltf-transform/core';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { execFileSync } from 'node:child_process';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, dedup, prune, resample, quantize, simplify, join } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GAME = path.resolve(HERE, '..'), NAME = path.basename(GAME), ROOT = path.resolve(GAME, '../..');
const IN = path.join(ROOT, 'build', NAME, 'bake'), OUT = path.join(GAME, 'minigame/assets/models');
fs.mkdirSync(OUT, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await MeshoptSimplifier.ready;

// drop animation channels that never leave the rest pose, and all facial / finger channels (invisible at playable scale)
const MINOR = /Lid|Brow|Lip|Eye|Iris|Pupil|Jaw|Cheek|Nose|Tongue|Teeth|Finger|Thumb|Index|Middle|Ring|Pinky|Cup|FaceJoint|Mouth|Ear/i;
const FACE = /Lid|Brow|Lip|Eye|Iris|Pupil|Jaw|Cheek|Nose|Tongue|Teeth|FaceJoint|Mouth|Ear/i;   // 主角保留手指动作，只去脸部骨骼
function pruneAnim(doc, { eps = 1e-3, dropMinor = true, dropClips = [], minorRe = MINOR } = {}) {
  let removed = 0, kept = 0;
  for (const a of doc.getRoot().listAnimations()) {
    if (dropClips.includes(a.getName())) { for (const c of a.listChannels()) { c.getSampler().dispose(); c.dispose(); } a.dispose(); continue; }
    for (const c of a.listChannels()) {
      const node = c.getTargetNode(), path = c.getTargetPath(), s = c.getSampler(), out = s.getOutput().getArray();
      const rest = path === 'translation' ? node.getTranslation() : path === 'rotation' ? node.getRotation() : path === 'scale' ? node.getScale() : null;
      let drop = dropMinor && minorRe.test(node.getName());
      if (!drop && rest) {
        // 四元数 q 和 -q 是同一个转动：整组比（原来逐分量取 min，会把不同的转动当成一样删掉，见 docs/lessons.md）
        const k = rest.length, n = out.length / k, tol = path === 'translation' ? eps * 10 : eps; let same = true;
        for (let i = 0; i < n && same; i++) {
          let dp = 0, dm = 0; for (let j = 0; j < k; j++) { dp = Math.max(dp, Math.abs(out[i * k + j] - rest[j])); dm = Math.max(dm, Math.abs(out[i * k + j] + rest[j])); }
          if ((path === 'rotation' ? Math.min(dp, dm) : dp) > tol) same = false;
        }
        drop = same;
      }
      if (drop) { s.dispose(); c.dispose(); removed++; } else kept++;
    }
  }
  return { removed, kept };
}

const JOBS = [
  { src:'chars/hero.glb',dst:'hero.glb',anim:{ minorRe: FACE,eps:2e-4 } },
  { src:'chars/chef.glb',dst:'chef.glb',anim:{} },
  { src:'chars/red.glb',dst:'red.glb',ratio:.34,anim:{} },
  ...Object.entries({fish:.15,pack:.08,cash:1,rotor:.23,ice:.19,chute:.23,lock:.28,trike:.07,tower:.15,jian:.47,cut:.09})
    .map(([k,ratio])=>({src:'props/'+k+'.glb',dst:k+'.glb',ratio})),
];
const only = process.argv.slice(2);
if(!only.length||only.includes('cut.glb')){
  // 五组骨骼各自合批。按源 UV 和三套原贴图采色，保留可拆下来的四块鱼肉。
  const source=path.join(process.env.TW_ROOT,'assets');
  const raw=JSON.parse(fs.readFileSync(path.join(source,'v15/cutfish.json')));
  const images=['dk/fish/bc_0102','v15/cut_bone','v15/cut_flesh'].map(k=>
    execFileSync('python',['-I','-c','from PIL import Image;import sys;sys.stdout.buffer.write(Image.open(sys.argv[1]).convert("RGB").resize((512,512)).tobytes())',path.join(source,k+'.png')]));
  const doc=new Document(), buffer=doc.createBuffer(), stage=doc.createScene();
  for(const [i,bone] of Object.keys(raw.anim).entries()){
    const pos=[],colors=[];
    for(const part of raw.parts.filter(p=>p.bone===bone)){
      const id=part.mat.startsWith('NewMaterial')?0:part.mat.startsWith('defaultMat')?1:2;
      const tx=images[id],tone=id===2?[1.3,.5,.4]:[1,1,1];
      pos.push(...part.pos);
      for(let j=0;j<part.uv.length;j+=2){
        const x=Math.max(0,Math.min(511,Math.floor(part.uv[j]*512)));
        const y=Math.max(0,Math.min(511,Math.floor((1-part.uv[j+1])*512)));
        for(let c=0;c<3;c++)colors.push(Math.min(1,Math.pow(tx[3*(x+y*512)+c]/255*tone[c],2.2)));
      }
    }
    const attr=arr=>doc.createAccessor().setBuffer(buffer).setType(Accessor.Type.VEC3).setArray(new Float32Array(arr));
    const p=doc.createPrimitive().setAttribute('POSITION',attr(pos)).setAttribute('COLOR_0',attr(colors));
    stage.addChild(doc.createNode('part'+i).setMesh(doc.createMesh().addPrimitive(p)));
  }
  await io.write(path.join(IN,'props/cut.glb'),doc);
}
if(!only.length||only.includes('jian.glb')){
  // V72b hero.js 中右腕上的 ShaoHongJian。FBXLoader 的 Z→Y 旋转一并烘入。
  const data=fs.readFileSync(path.join(process.env.TW_ROOT,'assets/dk/fight/jian.fbx'));
  const fbx=new FBXLoader().parse(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'');
  fbx.updateMatrixWorld();
  const doc=new Document(), buffer=doc.createBuffer(), mesh=doc.createMesh();
  doc.createScene().addChild(doc.createNode().setMesh(mesh));
  fbx.traverse(o=>{
    if(!o.isMesh)return;
    const attr=o.geometry.applyMatrix4(o.matrixWorld).attributes;
    const p=doc.createPrimitive();
    for(const [name,k] of [['position','POSITION'],['normal','NORMAL'],['uv','TEXCOORD_0']]){
      const a=doc.createAccessor().setBuffer(buffer).setType(name==='uv'?Accessor.Type.VEC2:Accessor.Type.VEC3);
      p.setAttribute(k,a.setArray(attr[name].array));
    }
    mesh.addPrimitive(p);
  });
  await io.write(path.join(IN,'props/jian.glb'),doc);
}
for (const j of JOBS) {
  if (only.length && !only.includes(j.dst)) continue;
  const p = path.join(IN, j.src);
  if (!fs.existsSync(p)) { console.log('skip (missing)', p); continue; }
  const doc = await io.read(p);
  const strip = (d) => { for (const t of ['listNodes', 'listMeshes', 'listMaterials', 'listAnimations', 'listSkins', 'listScenes']) for (const x of d.getRoot()[t]()) x.setExtras({}); };
  strip(doc);
  if (j.dst === "red.glb") {
    const reds=doc.getRoot().listMaterials().filter(m=>/^red_[12456]$/.test(m.getName()));
    for(const mesh of doc.getRoot().listMeshes()) for(const p of mesh.listPrimitives()) if(reds.includes(p.getMaterial()))p.setMaterial(reds[0]);
    await doc.transform(join());
  }
  if (["trike.glb","tower.glb","chute.glb","lock.glb"].includes(j.dst)) {
    for(const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
      p.setAttribute("NORMAL",null);
      const color=p.getAttribute("COLOR_0").getArray();
      for (let i=0;i<color.length;i++) color[i]=Math.round(color[i]*63)/63;
    }
  }
  const tf = [dedup({ keepUniqueNames: true }), weld()];
  if (j.ratio) tf.push(simplify({ simplifier: MeshoptSimplifier, ratio: j.ratio, error: 0.075, lockBorder: false }));
  tf.push(resample({ tolerance: 5e-4 }));
  await doc.transform(...tf); tf.length = 0;
  const pa = j.anim !== undefined || doc.getRoot().listAnimations().length ? pruneAnim(doc, j.anim || {}) : null;
  if (pa) console.log('  anim channels removed', pa.removed, 'kept', pa.kept);
  tf.push(prune({ keepAttributes: true, keepLeaves: true }), dedup({ keepUniqueNames: true }), quantize({ quantizePosition: 14, quantizeNormal: j.normBits || 8, quantizeTexcoord: 12, quantizeWeight: 8 }));
  await doc.transform(...tf);
  // strip materials' extras, keep names (the game assigns textures by material name)
  const buf = await io.writeBinary(doc);
  fs.writeFileSync(path.join(OUT, j.dst), buf);
  let tris = 0; for (const m of doc.getRoot().listMeshes()) for (const pr of m.listPrimitives()) tris += (pr.getIndices() ? pr.getIndices().getCount() : pr.getAttribute('POSITION').getCount()) / 3;
  console.log(j.dst, fs.statSync(p).size, '->', buf.length, 'tris', tris, 'anims', doc.getRoot().listAnimations().length);
}
