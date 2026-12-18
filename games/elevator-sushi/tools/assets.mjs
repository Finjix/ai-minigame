import { NodeIO } from '@gltf-transform/core';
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

// 移除静止轨道，主角保留手指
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

const jobs = {
  hero: 1, chef: .23, cust: .16, tuna: .14, packer: .25, cash: .30,
  sushi:.31, tray:.15, wheel:.1, blade:.12, post:1, belt:.36,
};
const only=process.argv.slice(2);
for(const [name,ratio] of Object.entries(jobs)){
  if(only.length && !only.includes(name))continue;
  const file = name+'.glb', d=await io.read(path.join(IN,'models',file)), root=d.getRoot();
  for(const t of ['listNodes','listMeshes','listMaterials','listAnimations','listSkins','listScenes'])for(const x of root[t]()) x.setExtras({});
  const hero=name==='hero', chars=name==='chef'||name==='cust';
  if(name==='blade') {
    for(const mesh of root.listMeshes())for(const pr of mesh.listPrimitives()){
      pr.setAttribute('NORMAL',null);
      pr.setAttribute('TEXCOORD_0',null);
    }
  }
  if(chars) {
    const mat=d.createMaterial('outfit');
    for(const mesh of root.listMeshes()){
      for(const pr of mesh.listPrimitives()){
        const color=pr.getMaterial().getBaseColorFactor(), a=pr.getAttribute('COLOR_0'), n=pr.getAttribute('POSITION').getCount();
        const vals=new Float32Array(n*3);
        for(let i=0;i<n;i++){
          const v=a?a.getElement(i,[0,0,0,1]):[1,1,1];
          for(let j=0;j<3;j++)vals[3*i+j]=v[j]*color[j];
        }
        pr.setAttribute('COLOR_0',d.createAccessor().setType('VEC3').setArray(vals).setBuffer(root.listBuffers()[0]));
        pr.setMaterial(mat);
      }
    }
  }
  await d.transform(weld(),dedup({keepUniqueNames:true}),resample({tolerance:hero?.00025:.001}));
  pruneAnim(d,{minorRe:hero?FACE:MINOR,eps:hero?.0002:.001});
  await d.transform(prune({keepAttributes:true,keepLeaves:true}));
  if(ratio<1) await d.transform(simplify({simplifier:MeshoptSimplifier,ratio,error:.015,lockBorder:false}));
  await d.transform(prune({keepAttributes:true,keepLeaves:true}),dedup({keepUniqueNames:true}),
    quantize({quantizePosition:14,quantizeNormal:hero?12:8,quantizeTexcoord:12,quantizeWeight:hero?12:8,quantizeColor:8}));
  const fileData=await io.writeBinary(d);
  fs.writeFileSync(path.join(OUT,file),fileData);
  let tris=0;
  for(const mesh of root.listMeshes())for(const p of mesh.listPrimitives()) tris+=(p.getIndices()||p.getAttribute('POSITION')).getCount()/3;
  console.log(name, fileData.length,'bytes',tris,'triangles',root.listAnimations().length,'clips');
}
