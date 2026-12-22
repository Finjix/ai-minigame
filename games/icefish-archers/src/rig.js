import * as T from 'three';
import {json,tex} from '../../../shared/playable/loader.js';
import {readBinary} from '../../../shared/playable/platform.js';
import {Batch} from './original/batch.js';

export async function loadRig(scene){
  const [info,data]=await Promise.all([json('assets/rig.json'),readBinary('assets/rig.bin')]);
  let start=0;
  const library={},batches={};
  const maps=[];
  for(const [id,[n,k]] of Object.entries(info)){
    const item=id.startsWith('Catch'),g=new T.BufferGeometry();
    const attr=(type,offset,size,scale)=>new T.BufferAttribute(
      Float32Array.from(new type(data,start+n*offset,n*size),scale),size);
    g.setAttribute('position',attr(Int16Array,0,3,v=>v/8000));
    const belt=/^(Feeder|Dispatch)_/.test(id);
    if(belt){
      const colors=new Uint8Array(data,start+n*6,n*4);
      g.setAttribute('color',new T.BufferAttribute(Float32Array.from(colors,(v,i)=>i%4===3?v/255:(v/255)**2),4));
    }else{
      g.setAttribute('normal',attr(Int8Array,6,3,v=>v/127));
      if(item)g.setAttribute('uv',attr(Int16Array,10,2,v=>v/16000));
      else g.setAttribute('color',attr(Uint8Array,9,3,v=>(v/255)**2));
    }
    start+=n*(belt?10:item?14:12);
    g.setIndex(new T.BufferAttribute(new Uint16Array(data,start,k),1));
    start+=k*2;
    if(item){
      maps.push(tex('assets/'+id+'.jpg',{flipY:false}).then(map=>{
        const kind=id.slice(5).toUpperCase();
        const source={geometry:g,material:{map}};
        batches[kind]=new Batch(scene,source,kind,kind==='TUNA'?128:220);
      }));
    }else library[id]=g;
  }
  await Promise.all(maps);
  return {library,batches};
}
