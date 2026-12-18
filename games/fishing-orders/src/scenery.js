import * as T3 from 'three';
import { hash, lerp, smooth, clamp01 } from '../../../shared/playable/util.js';
import { bakedGeo } from '../../waterfall-fishing-sushi/src/items.js';
import { scene, U, camera } from './world.js';
import { G } from './game.js';
import { L,wheelX } from './config.js';

function meshes(model) {
  const parts=[];
  model.scene.traverse(o=>{
    if(!o.isMesh)return;
    const geo=bakedGeo(o);
    if(!geo.attributes.normal)geo.computeVertexNormals();
    parts.push([geo,o.material.name]);
  });
  return parts;
}
function pool(g,m,n,cast=true){
  const im=new T3.InstancedMesh(g,m,n);im.frustumCulled=false;im.count=0;im.castShadow=cast;
  im.instanceMatrix.setUsage(T3.DynamicDrawUsage);scene.add(im);
  const o=new T3.Object3D();
  return {
    im,
    add(x,y,z,a=0,s=1,b=0,c=0){
      o.position.set(x,y,z);o.rotation.set(b,a,c,'YXZ');
      o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(im.count++,o.matrix);
    },
    start(){im.count=0;im.instanceMatrix.needsUpdate=true;}
  };
}
function fishMaterial(tex,tint) {
  const m=new T3.MeshPhongMaterial({map:tex,shininess:54,specular:0x7793ae});
  m.onBeforeCompile=sh=>{
    sh.uniforms.now=U.uTime;sh.uniforms.tint=tint;
    sh.vertexShader='uniform float now; varying float height;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float tail=1.0-smoothstep(-.50,.17,position.x);
      float ph=now*10.+instanceMatrix[3].x*1.4+instanceMatrix[3].z*.87;
      transformed.z+=sin(ph+position.x*6.)*tail*.145;
      height=instanceMatrix[3].y;`);
    sh.fragmentShader='uniform float tint; varying float height;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
      float wet=1.-smoothstep(-.35,.16,height);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.65,.83,1.05)+vec3(.003,.068,.19),wet);
      outgoingLight=mix(outgoingLight,vec3(.89,.016,.044)+.28*outgoingLight,tint);
      #include <opaque_fragment>`);
  };
  return m;
}

export function scenery(models,tex,fishGeo){
  const all=[],batch=(...args)=>{const b=pool(...args);all.push(b);return b;};
  const prop=(key,n,cast=true)=>batch(meshes(models[key])[0][0],new T3.MeshLambertMaterial({vertexColors:true}),n,cast);
  const trike=prop('trike',6),lock=prop('lock',10),chute=prop('chute',10),tower=prop('tower',1);
  const wheels=meshes(models.rotor).map(([g,k])=>batch(g,new T3.MeshPhongMaterial({map:tex[k],shininess:25}),10));
  const iceGeo=meshes(models.ice)[0][0];
  const iceMat=new T3.MeshPhongMaterial({color:0x9adaff,transparent:true,opacity:.43,specular:0xffffff,shininess:47,depthWrite:false});
  const ice=batch(iceGeo,iceMat,10,false);
  const shell=batch(iceGeo,new T3.MeshPhongMaterial({color:0xb8e9ff,transparent:true,opacity:.45,side:T3.BackSide,depthWrite:false}),10,false);
  shell.im.renderOrder=4;ice.im.renderOrder=5;
  const tint={value:0};
  const school=batch(fishGeo,fishMaterial(tex.fish_body,{value:0}),425,false);
  const tank=batch(fishGeo,fishMaterial(tex.fish_body,tint),132,false);
  // 从塔口到受击点的三连发蓝色箭光。
  const bolts=new T3.CylinderGeometry(.037,.011,1,6);
  const shots=[1,3].map((n,i)=>{
    const mat=new T3.MeshBasicMaterial({color:i?0x33ccff:0xbffaff,transparent:true,
      opacity:i?.34:.96,depthWrite:false,blending:T3.AdditiveBlending});
    return batch(bolts.clone().scale(n,1,n),mat,6,false);
  });
  const UP=new T3.Vector3(0,1,0),arrow=new T3.Object3D();
  const a=new T3.Vector3(4.4,2.49,.99),dir=new T3.Vector3();
  const tmp=new T3.Vector3();
  function onScreen(x,z){
    tmp.set(x,0,z).project(camera);
    return Math.abs(tmp.x)<1.17&&Math.abs(tmp.y)<1.2;
  }
  const unlocked=G.unlocked;
  return t=>{
    for(const b of all)b.start();
    for(const car of G.cars)trike.add(car.p[0],.055,car.p[1],car.p[2]);
    if(unlocked.tower)tower.add(3.91,.01,.99,0,smooth((t-unlocked.tower)/.4));
    for(let i=0;i<10;i++){
      const x=wheelX(i);
      const unlockAt=([3,4].includes(i)?unlocked.net:[1,2,5,6].includes(i)?unlocked.net2:unlocked.up300);
      const spin=unlockAt?Math.max(0,t-unlockAt-.12)-.6*Math.max(0,t-Math.max(unlockAt,unlocked.belt1||Infinity)):0;
      for(const w of wheels)w.add(x,.30,-9.38,0,1,spin*3.);
      if(unlockAt)chute.add(x,.36,-8.75);
      if(!unlockAt||t-unlockAt<.22){
        const s=unlockAt?1-smooth((t-unlockAt)/.22):1;
        ice.add(x,.3,-9.38,0,s);shell.add(x,.3,-9.38,0,s);
        lock.add(x,.305,-8.69,0,s);
      }
    }
    for(let i=0;i<400;i++){
      const p=i*1.85, a=t*(.29+.3*hash(i+61))+p;
      const x=-7+22*hash(i*7+9)+1.6*Math.cos(a),z=-10.97-6.6*hash(i*7+5)+.92*Math.sin(a);
      if(onScreen(x,z))school.add(x,-.19-.15*hash(i+13),z,Math.atan2(-.92*Math.cos(a),-1.6*Math.sin(a)),1.04+hash(i*5)*.46,.1*Math.sin(p+t));
    }
    tint.value=G.stealing?.56+.27*Math.sin(t*13):0;
    for(let i=0;i<G.pool;i++){
      const a=i*1.81+t*(.69+.52*hash(i+21));
      const x=.11+4.34*(hash(i*8+21)*2-1)+.64*Math.cos(a);
      const z=-6.84+1.35*(hash(i*6+9)-.5)+.52*Math.sin(a);
      const jump=clamp01((G.pool-72)/36)*Math.pow(Math.max(0,Math.sin(i*3.4+t*(2.5+.97*hash(i)))),11);
      const h=-.195-.135*hash(i*7)+jump*(.46+.48*hash(i*14));
      if(onScreen(x,z))tank.add(x,h,z,Math.atan2(-.52*Math.cos(a),-.64*Math.sin(a)),.98+.16*hash(i+22),.13*Math.sin(a),jump*.68);
    }
    for(const f of G.wet){
      const u=clamp01((t-f.t)/.69);
      const x=wheelX(f.i),y=-.16+1.09*Math.sin(Math.PI*u)+.1;
      school.add(x,y,-9.92+2.05*u,0,.7,3.3*u);
    }
    for(const {start,m} of G.arrows){
      const k=clamp01((t-start)/.34);
      dir.set(m.x,.85,m.z).sub(a);
      const l=Math.min(k,.57);
      arrow.position.copy(a).addScaledVector(dir,k-l/2);
      arrow.scale.y=l*dir.length();
      arrow.quaternion.setFromUnitVectors(UP,dir.normalize());arrow.updateMatrix();
      for(const b of shots)b.im.setMatrixAt(b.im.count++,arrow.matrix);
    }
  };
}
