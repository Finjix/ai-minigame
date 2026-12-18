// 直接读取原工程经过 skin56、调色和材质修改的骨骼及网格。贴图另存，微信无需 Blob。
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const exporter = new GLTFExporter(), textures = new Map(), files = {}, sizes = {};
const png = cv => new Promise(ok => cv.toBlob(ok, 'image/png'));
async function image(path, img) {
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
  cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
  await save(path+'.png', await png(cv));
}
function material(source, name) {
  const m = new T.MeshStandardMaterial({color: source?.color ?? 0xffffff, vertexColors: source?.vertexColors || false});
  const map=source?.map;
  if (map) {
    if(!textures.has(map.image)) {
      const count = [...textures.values()].filter(v=>v.name.startsWith(name)).length;
      textures.set(map.image, {name: name + (count || ''), flipY:map.flipY});
    }
    m.name = textures.get(map.image).name;
  } else m.name = name;
  return m;
}
function clean(o, name) {
  if(name==='cust' && o.material.map) { o.material = new T.MeshStandardMaterial({color:0x311f19}); }
  o.material = material(o.material,name);
  o.geometry = o.geometry.clone();
  for(const a of Object.keys(o.geometry.attributes)) {
    if (!['position','normal','uv','color','skinWeight','skinIndex'].includes(a) || (a==='uv' && !['hero','tuna','packer'].includes(name))) o.geometry.deleteAttribute(a);
  }
  if(!o.material.vertexColors) o.geometry.deleteAttribute('color');
}
async function write(name, obj, clips = []) {
  const data = await exporter.parseAsync(obj, { binary:true, animations:clips, onlyVisible:false });
  await save('models/'+name+'.glb',new Uint8Array(data));
  sizes[name] = [data.byteLength, bounds(obj)];
}
function find(root, test) { let found; root.traverse(o => {if(!found && test(o)) found=o;}); if(!found) throw Error('找不到模型 '+test);return found; }
const sk = A.getSkinned('player',{outline:null});
H.skin56(sk.root);
const slide = new Map(), path = [];
for(let i=0;i<=28;i++) {
  frame(12.2 + i/30);
  const h=H.hero;
  path.push([h.position.z,h.position.y,h.rotation.x].map(fixed));
  h.traverse(o=>{
    if(!o.isBone)return;
    if(!slide.has(o.name)) slide.set(o.name,{t:[],q:[],p:[]});
    const a=slide.get(o.name);a.t.push(i/30);a.q.push(...o.quaternion.toArray());a.p.push(...o.position.toArray());
  });
}
const tracks = [];
for(const [name,a] of slide){
  tracks.push(new T.QuaternionKeyframeTrack(name+'.quaternion',a.t,a.q),new T.VectorKeyframeTrack(name+'.position',a.t,a.p));
}
const slideClip = new T.AnimationClip('slide',-1,tracks);
frame(14);
for (const [key, model, names] of [
  ['hero','player',['idle','run','carry','carryidle','scare']],
  ['chef','chef',['idle','stir','toss']],
  ['cust','cust',['idle','prot1','prot2','walk','receive','carryrun']],
  ['tuna','tuna',['swim']],['packer','packer39',['Take 001']]
]) {
  const ch=key==='hero'?sk:A.getSkinned(model,{outline:null});
  ch.root.traverse(o=>{if(o.isMesh)clean(o,key);});
  const clips=names.map(n=>ch.actions[n].getClip());
  if(key==='hero')clips.push(slideClip);
  await write(key,ch.root,clips);
}
async function prop(name,parts) {
  const root=new T.Group();
  for(const part of parts){
    const geo = part.geo.clone();
    for(const a of Object.keys(geo.attributes))if(!['position','normal','uv','color'].includes(a))geo.deleteAttribute(a);
    if(part.local)geo.applyMatrix4(part.local);
    const m=material(part.color,name);
    if(!m.vertexColors)geo.deleteAttribute('color');
    const mesh = new T.Mesh(geo,m);root.add(mesh);
  }
  await write(name,root);
}
await prop('cash',I.partsCash());
await prop('sushi',I.partsNigiri());
await prop('tray',I.partsBoxEmpty());

function parts(root, matrix=new T.Matrix4()) {
  const list=[];
  root.traverseVisible(o=>{
    if(!o.isMesh || o.material.isShaderMaterial || o.material.transparent)return;
    const geo=o.geometry.clone().applyMatrix4(matrix.clone().multiply(o.matrixWorld));
    const map=o.material.map;
    if(map && geo.attributes.uv) {
      const uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++){const v=new T.Vector2().fromBufferAttribute(uv,i).applyMatrix3(map.matrix);uv.setXY(i,v.x,v.y);}
    }
    list.push({geo,color:o.material});
  });
  return list;
}
const wheel=U.MDBG51().wheel.children[0];
await prop('wheel',parts(wheel,wheel.matrixWorld.clone().invert()));
const blade=find(U.UPPER,o=>o.isGroup&&o.children.length===6&&Math.abs(o.rotation.z)>8);
await prop('blade',parts(blade,blade.matrixWorld.clone().invert()));
const post=find(C.scene,o=>o.isMesh&&o.geometry.attributes.position.count===34&&o.material.map&&bounds(o)[2]>14&&bounds(o)[0]<-3);
const wood=parts(post.parent,post.parent.matrixWorld.clone().invert());
for(const p of wood){
  // FTX39 将木纹系数设为 0，取最终平涂颜色，避免带入未被使用的旧木纹图。
  const sh={uniforms:{},fragmentShader:'',vertexShader:''};
  p.color.onBeforeCompile(sh);
  const [r,g,b]=sh.uniforms.uFC.value.toArray();
  p.color={color:new T.Color().setRGB(r,g,b,T.SRGBColorSpace)};
  p.geo.deleteAttribute('uv');
}
await prop('post',wood);
const pads=[];
C.scene.traverseVisible(o=>{if(o.isMesh&&o.material?.map?.image?.width===1024&&o.renderOrder===2&&o.position.y===0.02)pads.push(o);});
for(const [i,p] of pads.entries())await image('ui/pad'+i,p.material.map.image);
frame(29);
const store=find(C.scene,o=>o.visible&&o.isMesh&&o.material?.map?.image?.width===1024&&o.renderOrder===2&&Math.abs(o.position.x-9.7)<.01);
await image('ui/pad5',store.material.map.image);
await image('ui/bank',document.querySelector('#cash img.ic'));
frame(35);
const intake = find(C.scene,o=>o.isMesh && o.material?.color?.getHexString()==='3a8ae0' && bounds(o)[5]>8 && bounds(o)[2]<3.5);
await prop('belt',parts(intake.parent));
for (const key of ['lock','warn','angry','panic']) {
  const svg=document.querySelector('.'+key+' svg').cloneNode(true);
  svg.removeAttribute('style');
  const im=new Image();
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await im.decode();await image('ui/'+key,im);
}
await image('ui/order',document.querySelector('.bub2 .ic39'));
const shell = find(C.scene, o=>o.isMesh && o.geometry.type==='TubeGeometry' && o.renderOrder===6 && o.material?.uniforms?.uTint);
const {vertexShader,fragmentShader,uniforms:{uTint,uEdge,uL,uK}} = shell.material;
const glass={vertexShader,fragmentShader,radius:shell.geometry.parameters.radius,
  tint:uTint.value.toArray(),edge:uEdge.value.toArray(),light:uL.value.toArray(),strength:uK.value};
const meta = {path, box:I.partsBox().slice(1).map(p=>p.local.elements.map(fixed)), tube:F.TUBE.pts.map(p=>p.map(fixed)), intake:F.INTAKE.dense.map(p=>p.map(fixed)), wheel:wheel.parent.matrixWorld.toArray().map(fixed), blade:blade.parent.matrixWorld.toArray().map(fixed), pads:pads.map(p=>bounds(p)), post:post.parent.matrixWorld.toArray().map(fixed)};
for(const [img,rec] of textures){
  files[rec.name] = rec.flipY;
  await image('tex/'+rec.name,img);
}
await save('models/data.json',JSON.stringify({...meta,glass,files}));
return { files,sizes,pads:meta.pads };
