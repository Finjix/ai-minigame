// 对应 tools/variant-assets.mjs 的紧凑顶点表，仅由换了实物的入口加载。
import * as THREE from 'three';
import { inflateSync } from 'three/addons/libs/fflate.module.js';
import { readBinary } from '../../../shared/playable/platform.js';

export async function tradeMeshes(){
  const bytes=inflateSync(new Uint8Array(await readBinary('assets/trade.bin')));
  const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  const meshes=[];
  for(let at=0;at<bytes.length;){
    const count=data.getUint16(at,true),len=data.getUint16(at+2,true);
    at+=4;
    const p=[],normal=[],color=[],index=[];
    for(let i=0;i<count;i++,at+=12){
      for(let j=0;j<3;j++){
        p.push(data.getInt16(at+2*j,true)/256);
        normal.push(data.getInt8(at+6+j)/127);
        color.push((data.getUint8(at+9+j)/255)**2);
      }
    }
    for(let i=0;i<len;i++,at+=2)index.push(data.getUint16(at,true));
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    geo.setAttribute('normal',new THREE.Float32BufferAttribute(normal,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
    geo.setIndex(index);
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    meshes.push(geo);
  }
  return meshes;
}
