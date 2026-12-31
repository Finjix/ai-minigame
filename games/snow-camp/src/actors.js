import * as THREE from 'three';
import { scene,camera } from './world.js';
import { L,T,clamp } from './config.js';
import { createWildlife,reaction } from './combat-view.js';
import { exitPoint } from './items.js';

const rad = Math.PI/180, sin=Math.sin;
const v = new THREE.Vector3();
function inView(x,y,z,margin) {
  v.set(x,y,z).project(camera);
  return Math.abs(v.x)<1+margin && Math.abs(v.y)<1+margin*.68;
}

// 刃口在来敌方向停住，随后转过整数个刃间距，下一次扣血时仍有一把斧头正好切入。
// 人物走位、闪避和敌人的出手时刻都用原时钟。
const stopTime=cut=>cut.kill?T.killStop:T.hitStop;
const finishing=(cut,t)=>cut && t-cut.t<stopTime(cut)+T.axeReturn;
function swing(actor,t,count,helper) {
  // 矿镐直接用战斗判定推进的角度，不能在首击时重新瞄准。
  if(actor.toolAngle!=null)return actor.toolAngle;
  const cut=actor.cut,sign=helper?1:-1;
  const spin=helper?6:7.5;
  if(!cut)return sign*t*spin;
  const age=t-cut.t,hold=stopTime(cut);
  const gap=helper?T.harvestGap:T.attackGap;
  const [x,z]=L.zones[cut.i].at;
  const delta=Math.atan2(z-actor.p[1],x-actor.p[0])-cut.angle;
  const u=clamp((age-hold)/(gap-hold));
  const aim=cut.angle+Math.atan2(sin(delta),Math.cos(delta))*u*u*(3-2*u);
  const arc=2*Math.PI*(count===6?3:1)/count;
  return aim+sign*(arc*u+Math.max(0,age-gap)*spin);
}

// 角色还在跑时也把碰到敌人的那把斧头留在命中点，脱刃后平滑回到环绕轨道。
function holdBlade(rotor,cut,t) {
  const offset=rotor.parts.axes[0].arm.position;
  offset.set(0,0,0);
  if(!finishing(cut,t))return;
  const u=clamp((t-cut.t-stopTime(cut))/T.axeReturn);
  rotor.worldToLocal(offset.set(cut.x,cut.y,cut.z));
  offset.multiplyScalar(1-u*u*(3-2*u));
}

// 每套服装只计算一套骨架，逐人写入本帧矩阵。离场与排队沿用 V33 的不同网格。
function crowd(model,capacity) {
  const root=new THREE.Group(), parts=[];
  model.traverse(node=>{
    if(!node.isMesh)return;
    const m=new THREE.InstancedMesh(node.geometry,node.material,capacity);
    m.frustumCulled=false;
    m.name='Queue '+node.name;
    m.renderOrder=node.renderOrder;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(m);
    parts.push([node,m]);
  });
  scene.add(root);
  let n=0;
  return {
    put(x,z,heading) {
      model.position.set(x,0,z);
      model.rotation.y=heading;
      model.updateMatrixWorld(true);
      for(const [part,batch] of parts)batch.setMatrixAt(n,part.matrixWorld);
      n++;
    },
    flush(){
      root.visible=n>0;
      for(const [,m] of parts){m.count=n;m.instanceMatrix.needsUpdate=true;}
      n=0;
    }
  };
}
function makeQueue({art,orders},g) {
  const guest=art.createCustomer(),leaving=art.createLeavingCustomer();
  const reset=art.preserve(guest);
  const line=crowd(guest,16),out=crowd(leaving,12);
  const bubble=new THREE.Sprite(new THREE.SpriteMaterial({map:orders[0],depthTest:false,depthWrite:false,transparent:true}));
  bubble.center.set(.5,.064);
  bubble.renderOrder=110;
  scene.add(bubble);
  return t=>{
    const age=t-g.lastSale, k=clamp((age-.058)/.245);
    for(let j=0;j<16;j++){
      const offset=j+1-k,x=L.guest[0]+41.55*offset,z=L.guest[1]+88.98*offset;
      if(!inView(x,60,z,.19))continue;
      reset();
      guest.pose({time:t+.49*j,reach:j===0 && k===1 && g.serving?.76:.04});
      if(k<1)art.applyParka(guest,art.stride[(Math.floor(k*8)+g.served*7+j)%12]);
      line.put(x,z,-155.1*rad);
    }
    for(const start of g.exits){
      const age=t-start,[x,z]=exitPoint(age);
      if(!inView(x,60,z,.19))continue;
      const tick=Math.floor(age*30);
      leaving.stepPose(tick<2?12+tick:(tick-2)%12);
      out.put(x,z,25*rad);
    }
    line.flush();
    out.flush();
    const complete=age<.225;
    bubble.visible=complete||k>.5;
    bubble.material.map=orders[complete?4:g.order];
    bubble.position.set(158,151+(complete?65*age:4*sin(4*t)),476);
    const w=complete ? 112*clamp((.225-age)*10) : 106*clamp((k-.5)*2);
    bubble.scale.set(w,1.15*w,1);
  };
}

export function createActors(layers,g) {
  const {art}=layers,h=g.hero;
  const hero=art.createHunter(),rotor=art.createOrbit(),glow=art.createAura();
  const staff=[0,1].map(()=>({model:art.createAssistant(),rotor:art.createOrbit()}));
  scene.add(hero,rotor,glow);
  for(const s of staff)scene.add(s.model,s.rotor);
  const wildlife=createWildlife(layers,g,scene,camera,inView),guests=makeQueue(layers,g);
  const recoil=reaction(hero,h);
  return t=>{
    const [x,z]=h.p;
    hero.position.set(x,0,z);
    hero.rotation.y=h.heading;
    hero.pose({time:t,phase:h.phase,walk:h.stride});
    recoil(t);
    rotor.position.set(x,31+h.jolt,z);
    const pulse=(t-g.upgrade)/.66;
    const charge=pulse>=0 && pulse<1;
    const outside=x>615 && g.hp[0]>0 || z< -815 && g.hp[1]>0 || x< -600 && g.hp[z<0?2:3]>0;
    const blades=g.tool?1:T.blades[g.axe],cutting=finishing(h.cut,t);
    rotor.pose({phase:swing(h,t,blades,false),count:g.enemy>=0||outside||charge||cutting?blades:0,
      initial:1,reach:1+.43*sin(Math.PI*pulse),charge:charge?.95:0});
    holdBlade(rotor,h.cut,t);
    glow.position.set(x,0,z);
    glow.pose(charge?pulse:-1,g.axe===3);
    for(let i=0;i<2;i++){
      const {model,rotor}=staff[i],a=g.helpers.find(q=>q.i===i);
      model.visible=rotor.visible=!!a && inView(a.p[0],56,a.p[1],.45);
      if(!model.visible)continue;
      const age=t-a.start;
      model.position.set(a.p[0],0,a.p[1]);
      model.rotation.y=a.heading;
      model.scale.setScalar(clamp(age*5));
      model.pose({phase:a.phase,time:t,walk:a.walk});
      const react=staff[i].react??=reaction(model,a);
      react(t);
      model.parts.rig.rotation.z-=a.lean*.25;
      model.parts.rig.rotation.x+=Math.abs(a.lean)*.13;
      rotor.position.copy(model.position);
      rotor.position.y=31+a.jolt;
      const count=g.tool?1:Math.max(3,blades);
      rotor.pose({count:age>.22 && (g.hp[i]>0 || finishing(a.cut,t))?count:0,
        phase:swing(a,t,count,true),charge:charge?.85:0});
      holdBlade(rotor,a.cut,t);
    }
    wildlife(t);
    guests(t);
  };
}
