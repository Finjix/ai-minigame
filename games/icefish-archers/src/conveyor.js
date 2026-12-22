import * as Three from 'three';
import {belts} from './config.js';
import {smooth} from '../../../shared/playable/util.js';

// Original modules are mirrored copies. The eight crossbars wrap on one
// continuous run so that their velocity matches the parcels across the join.
export function conveyors(scene,library){
  const paint=new Three.MeshBasicMaterial({vertexColors:true,side:Three.DoubleSide});
  const shadow=new Three.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});
  const lines=Object.entries(belts).map(([key,b])=>{
    const group=new Three.Group();
    group.name=b.model;scene.add(group);
    const part=(suffix,count,material=paint)=>{
      const mesh=new Three.InstancedMesh(library[b.model+'_Drive_'+suffix],material,count);
      mesh.frustumCulled=false;group.add(mesh);return mesh;
    };
    const frames=part('Frame',2),shades=part('Shade',2,shadow),bars=part('Cleat_0',8);
    const m=new Three.Matrix4();
    const at=(d,h)=>m.makeTranslation(b.x+b.dx*d,h,b.z+b.dz*d);
    for(let i=0;i<2;i++){
      const d=b.length*(.25+.5*i);
      frames.setMatrixAt(i,at(d,.15));shades.setMatrixAt(i,at(d,0));
    }
    return (t,unlocked)=>{
      const age=t-(unlocked[key]??Infinity);
      group.visible=age>=0;
      if(!group.visible)return;
      group.position.y=-.38*(1-smooth(age/.24));
      for(let i=0;i<8;i++){
        const d=(age*b.speed+i*b.length/8)%b.length;
        bars.setMatrixAt(i,at(d,.156));
      }
      bars.instanceMatrix.needsUpdate=true;
    };
  });
  return (t,unlocked)=>{for(const run of lines)run(t,unlocked)};
}
