// Keep every vertex, including both sets of fingers. Local positions fit in ±4.
import fs from 'node:fs';
import sharp from 'sharp';
import {NodeIO} from '@gltf-transform/core';
const base=(process.env.ICE_ROOT||'D:/IceFish')+'/04/';
const out='games/icefish-archers/minigame/assets/';
const io=new NodeIO(),chunks=[],info={};
for(const name of ['actors','catch','world']){
 const doc=await io.read(base+name+'/'+name+'.glb');
 for(const n of doc.getRoot().listNodes()){
  const mesh=n.getMesh(),id=n.getExtras().part||n.getName();
  const belt=name==='world';
  if(!mesh||info[id]||belt&&!/^(Feeder|Dispatch)_Drive_(Frame|Cleat_0|Shade)$/.test(id))continue;
  const p=mesh.listPrimitives()[0],v=p.getAttribute('POSITION'),a=p.getAttribute('NORMAL'),c=p.getAttribute(name==='catch'?'TEXCOORD_0':'COLOR_0');
  const num=v.getCount(),buf=Buffer.alloc(num*(belt?10:name==='actors'?12:14));
  const pos=[],norm=[],col=[];
  for(let i=0;i<num;i++){
    v.getElement(i,pos);a.getElement(i,norm);c.getElement(i,col);
    if(belt)buf[num*6+i*4+3]=Math.round((col[3]??1)*255);
    for(let j=0;j<3;j++){
      buf.writeInt16LE(Math.round(pos[j]*8000),i*6+j*2);
      if(belt){buf[num*6+i*4+j]=Math.round(Math.sqrt(col[j])*255);continue}
      buf.writeInt8(Math.round(norm[j]*127),num*6+i*3+j);
      if(name==='actors')buf[num*9+i*3+j]=Math.round(Math.sqrt(col[j])*255);
      else if(j<2)buf.writeInt16LE(Math.round(col[j]*16000),num*10+i*4+j*2);
    }
  }
  const idx=Uint16Array.from(p.getIndices().getArray());
  chunks.push(buf,Buffer.from(idx.buffer));info[id]=[num,idx.length];
  if(name==='catch'){
    const tex=p.getMaterial().getBaseColorTexture();
    await sharp(tex.getImage()).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile(out+id+'.jpg');
  }
 }
}
fs.writeFileSync(out+'rig.bin',Buffer.concat(chunks));
fs.writeFileSync(out+'rig.json',JSON.stringify(info));
const read=name=>JSON.parse(fs.readFileSync(base+'actors/'+name+'.json','utf8'));
const gestures=read('gestures');
gestures.aim=Array.from({length:42},(_,i)=>gestures.aim[i]);
delete gestures.neck;
// Frame 551 is the neutral back mount. Keep the six local pose components only.
const harness=read('harness').find(([frame])=>frame===551).slice(1);
for(const [name,data] of Object.entries({gestures,harness}))fs.writeFileSync('games/icefish-archers/src/original/'+name+'.json',JSON.stringify(data)+'\n');
