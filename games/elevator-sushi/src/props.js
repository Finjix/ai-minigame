import * as THREE from 'three';
import { scene, outline, toon } from './world.js';
import { poseBank, crowd, machines } from './actors.js';
import { G, loosePos, trayPos, boxPos, pilePos } from './game.js';
import { L } from './config.js';
import { tunaBlockVariants, GRAIN72, NIGIRI72 } from './fish72.js';
import { clamp01, lerp, hash, arc, smooth, backOut } from '../../../shared/playable/util.js';

const pools=[];
const transform=new THREE.Object3D(), boxMat=new THREE.Matrix4(), offset=new THREE.Matrix4();
function matrix(p,yaw,scale,rx=0,rz=0) {
  transform.position.set(...p);
  transform.rotation.set(rx,yaw,rz,'YXZ');
  transform.scale.setScalar(scale);
  transform.updateMatrix();
  return transform.matrix;
}
function pool(geo,material,n,line=.008,shadow=true) {
  const mesh=new THREE.InstancedMesh(geo,material,n);
  mesh.count=0;
  mesh.castShadow=shadow;
  mesh.frustumCulled=false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);
  const hull=line?outline(mesh,line,0x392734):null;
  pools.push({mesh,hull});
  function add(m) { if(mesh.count<n)mesh.setMatrixAt(mesh.count++,m); }
  return {add,put(p,yaw=0,scale=1,rx=0,rz=0){add(matrix(p,yaw,scale,rx,rz));}};
}
// 解码 KHR_mesh_quantization 后再应用源模型变换，避免在整型顶点缓冲内做米制缩放。
function geometry(o) {
  const g=new THREE.BufferGeometry();
  for(const [k,a] of Object.entries(o.geometry.attributes)){
    const data=new Float32Array(a.count*a.itemSize);
    for(let i=0;i<a.count;i++)for(let j=0;j<a.itemSize;j++)data[i*a.itemSize+j]=a.getComponent(i,j);
    g.setAttribute(k,new THREE.BufferAttribute(data,a.itemSize));
  }
  if(o.geometry.index)g.setIndex(o.geometry.index.clone());
  g.applyMatrix4(o.matrixWorld);
  if(!g.attributes.normal)g.computeVertexNormals();
  return g;
}
function striate(material) {
  const before=material.onBeforeCompile, key=material.customProgramCacheKey();
  material.onBeforeCompile=(sh,r)=>{
    before(sh,r);
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP72;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvP72=position;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP72;\n'+GRAIN72)
      .replace('#include <map_fragment>','#include <map_fragment>\n'+NIGIRI72('smoothstep(.04,.25,diffuseColor.r-diffuseColor.g)','0.0'));
  };
  material.customProgramCacheKey=()=>key+'-nigiri';
}
function prop(model,tex,count,stroke,shadow){
  const pieces=[];
  model.scene.updateMatrixWorld(true);
  model.scene.traverse(o=>{
    if(!o.isMesh)return;
    const map=o.geometry.attributes.uv ? tex[o.material.name]:null;
    const color=o.material.color;
    const m=toon(new THREE.MeshLambertMaterial({ map:map||null, color }),{rim:.065,amb:.14});
    if(o.material.name==='sushi')striate(m);
    if(o.material.name==='belt'||o.material.name.startsWith('post'))m.side=THREE.DoubleSide;
    pieces.push(pool(geometry(o),m,count,stroke,shadow));
  });
  const add=mat=>{for(const p of pieces)p.add(mat);};
  return {add,put:(p,yaw=0,s=1,rx=0,rz=0)=>add(matrix(p,yaw,s,rx,rz))};
}
function tubePath() {
  const path=new THREE.CatmullRomCurve3(G.meta.tube.map(p=>new THREE.Vector3(...p)));
  const {vertexShader,fragmentShader,radius,tint,edge,light,strength}=G.meta.glass;
  const uniforms={
    uTint:{value:new THREE.Color(...tint)}, uEdge:{value:new THREE.Color(...edge)},
    uL:{value:new THREE.Vector3(...light)}, uK:{value:strength},
  };
  const front=new THREE.Mesh(new THREE.TubeGeometry(path,224,radius,18),
    new THREE.ShaderMaterial({uniforms,vertexShader,fragmentShader,depthWrite:false,transparent:true}));
  front.renderOrder=6;
  scene.add(front);
  return path.getSpacedPoints(224).map(p=>p.toArray());
}
function point(path,k){
  const f=clamp01(k)*(path.length-1),i=Math.min(path.length-2,Math.floor(f));
  const a=path[i],b=path[i+1];
  return [lerp(a[0],b[0],f-i),lerp(a[1],b[1],f-i),lerp(a[2],b[2],f-i)];
}
const pi=Math.PI;
export function buildProps(models,tex){
  const setup=machines(models,tex), clients=crowd(models,pool);
  const tuna=poseBank(models.tuna,tex.tuna,{swim:5},pool,32);
  const wheel=prop(models.wheel,tex,1,.006,true);
  const blade=prop(models.blade,tex,1,.007,true);
  const post=prop(models.post,tex,42,.015,true);
  const belt=prop(models.belt,tex,1,0,true);
  // 钞票折角的外扩描边会穿出顶面，保留贴图边线和投影。
  const cash=prop(models.cash,tex,96,0,true);
  const cuts=tunaBlockVariants().map(([p])=>pool(p.geo,p.color,48,p.ow,true));
  let cut=0, blanks=9,lastPress,nextBlank=Infinity;
  const red={put(p,a,s,x,z){cuts[cut++%4].put(p,a,s*2.1,x,z);}};
  const sushi=prop(models.sushi,tex,2350,0,true);
  const inTube=prop(models.sushi,tex,64,0,false);
  const tray=prop(models.tray,tex,86,.009,true);
  const tube=tubePath(),localBox=G.meta.box.map(p=>new THREE.Matrix4().fromArray(p));
  const wheelBase=new THREE.Matrix4().fromArray(G.meta.wheel);
  const bladeBase=new THREE.Matrix4().fromArray(G.meta.blade);
  const spin=new THREE.Matrix4();
  const feedPath=G.meta.intake.map(([x,z])=>[x,.37,z]);
  const loop=[[1.82,4.29,-4.46],[2.9,4.36,-5.68],[3.35,4.36,-6.18],[4.42,4.36,-6.20],[5.06,4.36,-5.91],[5.24,4.36,-5.34]];
  function box(p,yaw=0,s=1){
    boxMat.copy(matrix(p,yaw,s));
    tray.add(boxMat);
    for(const m of localBox)sushi.add(offset.multiplyMatrices(boxMat,m));
  }
  function factory(t){
    cut=0;
    wheel.add(offset.multiplyMatrices(wheelBase,spin.makeRotationZ(-t*2.54)));
    blade.add(offset.multiplyMatrices(bladeBase,spin.makeRotationZ(-t*8.1)));
    for(let i=0;i<24;i++){
      const z=-13+Math.cos(i*1.15+t*.58)*(2.8+.8*hash(i));
      const x=2+Math.sin(i*1.15+t*.58)*(3.4-hash(i+1));
      tuna('swim',t+hash(i)).put([x,5.86+.075*Math.sin(i+t*4),z],pi/2+i*1.15+t*.58,1.04);
    }
    for(let i=0;i<4;i++){
      const f=(t*.49+i*.25)%1;
      const p=point([[2,6,-10],[2,6.72,-9.94],[2,7.94,-9.52],[2,8.1,-8.67],[1.78,7.84,-7.87],[1.51,6.57,-7.37],[1.5,5.57,-6.60],[1.5,5.18,-5.74]],f);
      tuna('swim',t+f).put(p,0,.92+.45*f,f>.68?.88:-Math.cos(f*4)*.55);
    }
    for(let i=0;i<8;i++){
      const f=(t*1.12+i/8)%1;
      red.put([1.5,lerp(5.11,4.32,f),lerp(-5.84,-4.38,f)],pi/2,.51,.12,.38);
    }
    for(let i=0;i<85;i++){
      const r=Math.sqrt(i%29+.18)*.213, a=i*2.4;
      red.put([2.02+r*Math.cos(a),4.03+Math.floor(i/29)*.16,-3.5+r*Math.sin(a)],i*2.8,.48,.18*Math.sin(i),.23*Math.cos(i*3));
    }
    for(let i=0;i<18;i++){
      const f=(i/18+t*.20)%1;
      const p=f<.5?point(loop,f*2):[5.25,4.36,lerp(-5.34,-.58,2*f-1)];
      if(f<.5 || p[2]<L.chefs[G.chefs-1]+.3)red.put(p,Math.sin(f*17),.48);
    }
    for(let i=0;i<G.chefs;i++){
      const f=(t+i*.41)%1;
      red.put([5.26+.8*f,4.36+.33*f+.45*Math.sin(f*pi),L.chefs[i]],.9*f,.42);
    }
  }
  function product(t){
    for(const it of G.tube){
      const elapsed=t-it.t, z=L.chefs[it.j];
      let p;
      if(elapsed<.51) p=arc([], [6.04,4.83,z],[7.75,4.35,z],1,elapsed/.51);
      else if(elapsed<1.7)p=[7.75,4.35,lerp(z,.3,(elapsed-.51)/1.19)];
      else if(elapsed<3.87){
        p=point(tube,(elapsed-1.7)/2.17);
        p[1]-=.13;
        inTube.put(p,elapsed*2.34,1,.1,.15);
        continue;
      }else p=arc([],tube[tube.length-1],pilePos(G.pile),.77,(elapsed-3.87)/.41);
      sushi.put(p,elapsed*2.34,1,.1,.15);
    }
    for(let i=0;i<G.pile;i++)sushi.put(pilePos(i),i*1.12,1,.19*Math.cos(i),.35*Math.sin(i));
    const age=t-G.unlocked.conveyor;
    if(age>=0){
      const p=backOut(age/.51);
      belt.add(offset.makeScale(1,p,1));
      tex.belt.offset.y=-t*1.5%1;
    }
    const phase=t-G.press;
    if(G.press!==lastPress){
      lastPress=G.press;
      blanks=Math.max(3,blanks-1);
      nextBlank=t+.5;
    }
    if(t>=nextBlank&&blanks<14){blanks++;nextBlank=t+1/2.4;}
    for(let i=0;i<blanks;i++)tray.put([3.08,1.06+i*.098,8.78],0,.92);
    if(phase>=0&&phase<.26)box([2.33,.75-.36*phase,9.32+phase*2],0,.93);
    for(let i=0;i<G.tray;i++)box(trayPos(i));
  }
  function carrier(a){
    const inflight=G.flights.filter(f=>f.kind==='loose').length;
    for(let i=0;i<a.loose-inflight;i++)sushi.put(loosePos(a,i),a.heading);
    for(let i=0;i<a.boxes;i++)box(boxPos(a,i),a.heading);
    if(a.bills)for(const b of a.bills)cash.put(b.p,a.heading);
  }
  function flying(t){
    for(const f of G.flights){
      const k=clamp01((t-f.begin)/f.duration);
      if(f.kind==='cash')cash.put(f.p,k*2*pi);
      else if(f.kind==='box')box(f.p,k*pi);
      else if(f.kind==='belt'){
        const p=k<.27?arc([],f.start,feedPath[0],.56,k/.27):point(feedPath,(k-.27)/.73);
        sushi.put(p,k*3,.75);
      }else sushi.put(f.p,k*3*pi);
    }
  }
  function rush(t){
    const e=t-G.rushAt;
    if(e<0)return;
    // 寿司从管口冲向柜台。越靠管口堆得越高，前排向外翻滚，冲过围栏。
    for(let i=0;i<1740;i++){
      const k=hash(i*17.4), a=(hash(i+79)-.5)*1.64-.15, d=Math.sqrt(k)*15.7;
      const u=e-d*.106;
      if(u<0)continue;
      const r=d*(.76+.24*smooth(u*1.94))+.21*Math.sin(5*u+i);
      const x=4.58+Math.sin(a)*r,z=4.32+Math.cos(a)*r;
      if(x< -3.6 || x>10.8)continue;
      const y=(.13+hash(i*3.1)*(1.8+1.6*(1-k)))*smooth(u*2.7)+.56*Math.sin(Math.min(1,u*1.63)*pi);
      sushi.put([x,y,z],i+u,1.3,.43*Math.cos(7*u+i),.8*Math.sin(i+u*4));
    }
  }
  return t=>{
    for(const {mesh} of pools)mesh.count=0;
    setup(t);
    if(!G.hero.floor || Math.min(G.hero.p[1],G.worker?.p[1]??20)<8.4)factory(t);
    for(let i=0;i<38;i++){
      const x=-3.4+i*.324;
      if(x>1.13&&x<4.07)continue;
      const wave=smooth((t-G.rushAt-1.28)*3.4);
      offset.makeRotationY(pi/2).scale(pointScale.set(.4,.348,.4));
      offset.premultiply(spin.makeRotationX(wave*1.53-.039*Math.sin(3*t+i*1.72)));
      offset.setPosition(x,0,14.424);
      post.add(offset);
    }
    product(t);
    carrier(G.hero);
    if(G.worker)carrier(G.worker);
    flying(t);
    if(G.hero.floor)clients(t,box);
    rush(t);
    for(const {mesh,hull} of pools){
      mesh.visible=!!mesh.count;
      if(mesh.count)mesh.instanceMatrix.needsUpdate=true;
      if(hull){hull.visible=mesh.visible;hull.count=mesh.count;}
    }
  };
}
const pointScale=new THREE.Vector3();
