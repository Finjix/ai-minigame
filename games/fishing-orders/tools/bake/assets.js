// 由 probe.mjs 在 V72b 的 Three.js 页面中运行。材质、地贴、弧线与世界坐标均直接读取该版本。
const { THREE: T, scene } = await import('./core.js');
const { exportChar, exportProp, items } = await import('./bake_chars.js');
const { WHEELS, tiles } = await import('./world.js');
const { makeTileDK } = await import('./stations.js');
const { TRIKES, TRIKE_PATH } = await import('./trikes.js');
const { BELT2_PTS } = await import('./flow.js');
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const save = (p, body) => fetch('/_save?p=' + p, { method: 'POST', body }).then(r => r.text());
const img = async (name, cv) => save(name + '.png', await new Promise(r => cv.toBlob(r, 'image/png')));
const out = { dims: {}, belt: BELT2_PTS, road: TRIKE_PATH.getSpacedPoints(180).map(p => [+p.x.toFixed(3),+p.z.toFixed(3)]), col: items.COL_Q.toArray(), layer: items.LAYER, size: items.COL_SC };
for(const [key, o] of Object.entries(tiles)) await img('ui/' + key, o.material.map.image);
for(const [key,opts] of Object.entries({ stack: {style:'dark'}, depot:{style:'plain',sx:4.6,size:3.78} })) await img('ui/' + key, makeTileDK(opts).material.map.image);
const devil = [...document.querySelectorAll('#ui img')].find(e => e.src.startsWith('data:image/svg+xml') && e.style.width==='84px');
if (devil) {
  await devil.decode();
  const cv=document.createElement('canvas');cv.width=cv.height=128;cv.getContext('2d').drawImage(devil,0,0,128,128);
  await img('ui/devil',cv);
}
renderFrame(14*60);
const info = {};
for(const [name,kind,clips,matNames,size,uvRemap] of [
  ['hero','buster',['idle','run','fishRun','fishIdle','attack'],['body','lan','eye'],1536,false],
  ['chef','chef2',['idle','cut'],['body'],512,true],
  ['red','soldier',['run','hit','die','pick','attack'],null,512,false]
]) {
  info[name] = await exportChar(kind,{name,clipNames:clips,matNames,size,uvRemap});
  out.dims[name] = info[name].meta;
}
const parts = (pool,names) => pool.meshes.map((o,i)=>[o.geometry,o.material,names[i]]);
info.fish = await exportProp('fish', parts(items.P.fish,['body']),768);
info.pack = await exportProp('pack', parts(items.P.sushiBox,['box','food']),512);
info.cash = await exportProp('cash', parts(items.P.cash,['bill']),256);
const rotor = WHEELS[3];
info.rotor = await exportProp('rotor',rotor.spin.children.map((o,i)=>[o.geometry,o.material,String(i)]),256);
const ice = WHEELS[0].ice.userData.chunks?.body || WHEELS[0].ice;
info.ice = await exportProp('ice',[[ice.geometry.clone().applyMatrix4(ice.matrix),new T.MeshBasicMaterial({color:0xbcdeff}),'ice']]);
out.wheel=rotor.root.position.toArray();
out.board = rotor.board.position.toArray();
// 把三轮车、弩、锁板等分材质物件烘成一份顶点色网格。蒙皮物件在实际到站时取姿势。
const images = new Map();
function sample(tx,uv,c) {
  const im=tx.image;
  if (!im?.width) return;
  if (!images.has(im)) {
    const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
    const ctx=cv.getContext('2d');ctx.drawImage(im,0,0);images.set(im,ctx.getImageData(0,0,im.width,im.height).data);
  }
  const px=images.get(im);
  tx.updateMatrix();tx.transformUv(uv);
  const i=(Math.min(im.width-1,Math.max(0,Math.floor(uv.x*im.width)))+im.width*Math.min(im.height-1,Math.max(0,Math.floor(uv.y*im.height))))*4;
  c.multiply(new T.Color().setRGB(px[i]/255,px[i+1]/255,px[i+2]/255,T.SRGBColorSpace));
}
async function merge(name, group, origin, only = () => true) {
  group.updateWorldMatrix(true,true);
  const raw=[],colors=[],box=new T.Box3(), v=new T.Vector3(),uv=new T.Vector2();
  const stats=[];
  group.traverseVisible(m=>{
    if(!m.isMesh || m.isInstancedMesh || !only(m))return;
    const g=m.geometry, a=g.attributes, ix=g.index, mats=[].concat(m.material);
    const mat=origin.clone().multiply(m.matrixWorld);
    const parts=g.groups.length&&mats.length>1?g.groups:[{start:0,count:ix?.count??a.position.count,materialIndex:0}];
    for(const q of parts){
      const mm=mats[q.materialIndex] || mats[0];
      if(mm.side===T.BackSide || mm.isShaderMaterial || mm.transparent&&mm.opacity<.5)continue;
      stats.push([mm.type,mm.name,q.count,mm.map?.image?.width]);
      for(let k=q.start;k<q.start+q.count;k++){
        const j=ix?ix.getX(k):k;
        m.getVertexPosition(j,v).applyMatrix4(mat);raw.push(v.x,v.y,v.z);box.expandByPoint(v);
        const c=mm.color.clone();
        if(mm.map&&a.uv)sample(mm.map,uv.fromBufferAttribute(a.uv,j),c);
        if(mm.vertexColors&&a.color)c.multiply(new T.Color().fromBufferAttribute(a.color,j));
        colors.push(Math.min(1,c.r),Math.min(1,c.g),Math.min(1,c.b));
      }
    }
  });
  if(!raw.length){info[name]='empty';return;}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(raw,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,name}));
  const buf=await new GLTFExporter().parseAsync(m,{binary:true});
  await save('props/'+name+'.glb',buf); info[name]={stats,size:buf.byteLength};
  out.dims[name]=[box.min.toArray(),box.max.toArray()];
}
const wp = o=>new T.Matrix4().makeTranslation(-o.position.x,-o.position.y,-o.position.z);
const vehicle=TRIKES.find(t=>t.g.visible && Math.abs(t.g.position.x+10.65)<.7);
await merge('trike',vehicle.g,vehicle.g.matrixWorld.clone().invert());
const chute=scene.children.find(o=>o.isGroup && Math.abs(o.position.z+8.75)<.02 && o.visible);
await merge('chute',chute,wp(chute));
const board=WHEELS[0].board;await merge('lock',board,board.matrixWorld.clone().invert());
renderFrame(74*60);scene.updateMatrixWorld(true);
const tower=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x-3.91)<.01&&o.visible);
if(tower) await merge('tower',tower,wp(tower));
await save('info.json',JSON.stringify(out));
return info;
