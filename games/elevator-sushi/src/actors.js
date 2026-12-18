import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { scene, outline, toon, toUI, W, H } from './world.js';
import { customerPos, G } from './game.js';
import { L } from './config.js';
import { hash, smooth, backOut, clamp01 } from '../../../shared/playable/util.js';

const point=new THREE.Vector3(), right=new THREE.Vector3();
function surface(src, tex, worker=false) {
  const map = tex[src.material.name];
  const m=toon(new THREE.MeshLambertMaterial({
    color:src.material.color, vertexColors:!!src.geometry.attributes.color, map:map || null,
  }));
  if(worker && src.material.name==='hero1'){
    const before=m.onBeforeCompile, key=m.customProgramCacheKey();
    m.onBeforeCompile=(shader,r)=>{
      before(shader,r);
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        vec3 coat=diffuseColor.rgb;
        float blue=smoothstep(0.015,0.12,coat.b-max(coat.r,coat.g));
        diffuseColor.rgb=mix(coat,vec3(1.1,0.76,0.42)*pow(coat.b,0.70),blue);`);
    };
    m.customProgramCacheKey=()=>key+'-helper';
  }
  return m;
}
function character(model,tex,worker=false) {
  const root=clone(model.scene), obj=new THREE.Group();
  obj.add(root); scene.add(obj);
  const bones={},meshes=[];
  root.updateMatrixWorld(true);
  root.traverse(o=>{if(o.isBone)bones[o.name]=o; if(o.isMesh)meshes.push(o);});
  for(const o of meshes){
    o.material=surface(o,tex,worker);
    o.castShadow=true; o.frustumCulled=false;
    // 量化后的骨骼网格已在绑定矩阵里还原尺度，不能再按骨骼父级的缩放除一次。
    outline(o,.008,0x30232a);
  }
  const mixer=new THREE.AnimationMixer(root);
  const acts=Object.fromEntries(model.animations.map(c=>[c.name,mixer.clipAction(c)]));
  let current, prev=-1;
  function animate(name,t,phase) {
    const dt=prev<0?0:t-prev;
    prev=t;
    const a=acts[name];
    if(current!==a) {
      a.reset().play();
      if(current)current.crossFadeTo(a,.105,false);
      current=a;
    }
    if(phase!=null)a.time=phase%(a.getClip().duration||1);
    mixer.update(phase!=null?0:dt);
    // 明确指定时间的动作也要完成交叉淡入。
    if(phase!=null&&dt>0){a.timeScale=0;mixer.update(dt);}
  }
  return {obj,animate,bones};
}

function updateCarrier(actor,rig,t,worker) {
  const age=worker?t-G.unlocked.helper:1;
  rig.obj.visible=!!actor;
  if(!actor)return;
  const p=actor.p;
  rig.obj.position.set(p[0],actor.y,p[1]);
  rig.obj.rotation.set(actor.tilt,actor.heading,0,'YXZ');
  const carry=actor.boxes||actor.loading;
  const scare=t-G.rushAt;
  if(worker) rig.obj.scale.setScalar(.94*backOut(age/.38));
  if(actor.slide!=null)rig.animate('slide',t,actor.slide);
  else if(scare>=0)rig.animate('scare',t,Math.min(1.97,scare));
  else rig.animate(carry?(actor.moving?'carry':'carryidle'):(actor.moving?'run':'idle'),t);
  if(carry) {
    rig.bones.Wrist_L.getWorldPosition(point);rig.bones.Wrist_R.getWorldPosition(right);
    point.add(right).multiplyScalar(.5);
    actor.hand=[point.x,point.y-.035,point.z];
  }else actor.hand=null;
}
export function machines(models,tex) {
  const hero=character(models.hero,tex);
  const worker=character(models.hero,tex,true);
  const chefs=L.chefs.map((z,i)=>{
    const c=character(models.chef,tex);
    c.obj.position.set(6.85,4,z);
    c.obj.rotation.y=-Math.PI/2;
    return c;
  });
  const packer=character(models.packer,tex);
  packer.obj.scale.setScalar(.41);
  packer.obj.position.set(2.64,.087,9.31);
  packer.obj.rotation.y=-Math.PI/2;
  return t=>{
    updateCarrier(G.hero,hero,t,false);
    updateCarrier(G.worker,worker,t,true);
    for(let i=0;i<5;i++){
      const c=chefs[i];
      const q=t-(i?G.unlocked['chef'+(i+1)]:-10);
      c.obj.visible=i<G.chefs;
      if(!c.obj.visible)continue;
      c.obj.scale.setScalar(.78*backOut(q/.4));
      c.obj.rotation.y=-Math.PI/2+Math.PI*2*(1-smooth(q/.4))+.39*Math.sin(t*3.1+i);
      const lift=(t+i*.21)%2.78;
      c.animate(lift<1.76?'stir':'toss',t);
    }
    const phase=t-G.press;
    packer.animate('Take 001',t,phase>=0?Math.min(.997,phase/.52):0);
  };
}

// GLTF 多段蒙皮先统一到场景空间，同一姿势下所有围观者共用一个网格。
// 不在主循环为每位顾客单独更新骨骼。
function pose(clip,root,mixer,f) {
  mixer.stopAllAction();
  const action=mixer.clipAction(clip);
  action.play();action.time=clip.duration*f;mixer.update(0);
  root.updateMatrixWorld(true);
  const xyz=[],uv=[],rgb=[],idx=[],v=new THREE.Vector3();
  root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const base=xyz.length/3, g=o.geometry, a=g.attributes;
    o.skeleton.update();
    for(let i=0;i<a.position.count;i++){
      o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);
      xyz.push(v.x,v.y,v.z);
      if(a.uv)uv.push(a.uv.getX(i),a.uv.getY(i));
      if(a.color)rgb.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));
    }
    for(let i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+base);
  });
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  if(uv.length)geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  if(rgb.length)geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.setIndex(idx);geo.computeVertexNormals();
  return geo;
}
export function poseBank(model,tex,counts,makePool,limit=145) {
  const bank={}, mixer=new THREE.AnimationMixer(model.scene);
  for(const [name,n] of Object.entries(counts)){
    const clip=model.animations.find(a=>a.name===name);
    const poses=[];
    for(let i=0;i<n;i++){
      const geo=pose(clip,model.scene,mixer,i/n);
      const mat=toon(new THREE.MeshLambertMaterial({map:tex||null,vertexColors:!!geo.attributes.color}));
      poses.push(makePool(geo,mat,limit,tex ? .008 : .009,false));
    }
    bank[name]={poses,duration:clip.duration};
  }
  return (name,t)=>{const {poses,duration}=bank[name]; return poses[Math.floor((t/duration%1)*poses.length)]};
}
export function crowd(models,pool) {
  const actor=poseBank(models.cust,null,{idle:4,prot1:6,prot2:5,walk:6,receive:4,carryrun:5},pool);
  const projected=[0,0];
  const people=[];
  for(let row=0;row<10;row++)for(let col=0;col<17;col++){
    if(row<2&&col>=5&&col<=10)continue;
    const k=people.length;
    people.push({p:[-3.68+.85*col+.20*hash(k+2),15.64+row*.86+.15*hash(k+3)],
      yaw: Math.PI+.4*(hash(k)-.5),s:.89+.12*hash(k*1.1),seed:k});
  }
  G.crowd=people;
  return (t,putBox)=>{
    const wave=smooth((t-G.rushAt-.4)/1.5);
    for(const c of people){
      const i=c.seed, age=t+9*hash(i*1.3);
      const x=c.p[0]+wave*(hash(i)-.5)*2, z=c.p[1]+wave*(1.6+hash(i));
      toUI(x,1,z,projected);
      if(projected[0]<-125||projected[0]>W+125||projected[1]<-210||projected[1]>H+210)continue;
      const a=wave>0?'walk':age%5.3<2.6?'idle':i%2?'prot1':'prot2';
      actor(a,age).put([x,0,z],c.yaw+wave*Math.PI,c.s);
    }
    for(const c of [...G.queue,...G.leaving]){
      const p=customerPos(c,t), run=c.leave!=null;
      const act=run?'carryrun':t-c.enter<.74?'walk':t-c.last<.36?'receive':'prot2';
      const y=run?(c.slot<2?-1:1)*.92:Math.PI;
      actor(act,t+.43*c.slot).put([p[0],0,p[1]],y,.95);
      for(let i=0;i<c.got;i++)putBox([p[0],1.64+.225*i,p[1]],y);
    }
  };
}
