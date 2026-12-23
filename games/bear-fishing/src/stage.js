import * as T from 'three';
import {loadImage} from '../../../shared/playable/platform.js';
import {axesAt,guide,orders} from '../../../shared/playable/market-view.js';
import {smooth,hash,turnTo} from '../../../shared/playable/util.js';
import {makeSnow} from '../../waterfall-fishing-sushi/src/fx.js';
import * as world from './world.js';
import {hunter,guard,bear,spear,tuna,steak,cash,customer} from './cast.js';
import {Flock,orderIcon} from './flock.js';
import {stage as camp} from './camp.js';
import {createSchool} from './school.js';
import {createNet} from './net.js';
import {G,engine,onNet,rawPos,steakPos,recoil,load,customerX,customerZ} from './game.js';
import {steps,T as timings,trail} from './config.js';

const V=(...xyz)=>new T.Vector3(...xyz),H=Math.PI/2;
let view,paint;
export const atlas=()=>({});
export function draw(t,layout){view.draw(layout)}
export function beforeRender(t,focus){paint(t,focus);view.frame(t);axesAt(world.inputAxes,G.hero.p)}
export function drawBear(scene,fish,burst){
  const o=bear(),fur=new Map();
  scene.add(o);
  o.traverse(m=>{if(m.isMesh){
    if(!fur.has(m.material))fur.set(m.material,m.material.clone());
    m.material=fur.get(m.material);
  }});
  return (b,t)=>{
    o.visible=!!b;if(!b)return;
    const hit=b.hit?t-b.hit:-1;
    o.position.set(b.p[0],0,b.p[1]);o.rotation.y=b.yaw;
    o.scale.setScalar(1-smooth((hit-1.35)/.35));
    const act=b.escape?'carry':b.rear>0?'attack':'run';
    o.userData.pose(t,act,b.id,b.rear,hit,'v',b.travel);
    if(!b.hit&&b.rear>0){
      // Finish the reach before folding the forelegs back under the chest.
      if(act==='attack'&&G.fish)b.grip=load(Math.min(4,G.fish-1));
      if(b.grip)o.userData.grab(V(...b.grip),b.rear*.86*(b.escape?1-smooth((t-b.escape)/.15):1));
    }
    for(const m of fur.values()){
      const red=hit>=0?1-smooth(hit/.36):0;m.color.setRGB(1,1-.81*red,1-.78*red);
    }
    burst(b.p[0],1.17,b.p[1],hit/.47);
    if(b.caught&&t-b.escape>=.29)fish.put(o.userData.mouth.getWorldPosition(V()),b.yaw+H,.77,H);
  };
}
export async function build(makeRaider){
  world.setup();
  const scene=world.scene;
  const add=o=>{scene.add(o);return o};
  const env=add(camp(await loadImage('assets/ui/Training.png'))),hero=add(hunter()),seller=add(guard());
  seller.position.set(.15,0,-4.17);
  const coat=hero.getObjectByName('Hooded parka').material.clone();
  hero.traverse(o=>{if(o.isMesh)o.material=coat});
  const guards=Array.from({length:3},()=>add(guard()));
  const net=createNet(scene),snow=makeSnow(176);
  const school=new Flock(scene,tuna(timings.school),timings.school,false),fish=new Flock(scene,tuna(),100);
  const food=new Flock(scene,steak(),140),money=new Flock(scene,cash(),128);
  const crowd=new Flock(scene,customer(),160,false),spears=new Flock(scene,spear(),12);
  const sparks=new Flock(scene,new T.Mesh(new T.IcosahedronGeometry(.049,1).scale(1,.91,1.68),
    new T.MeshBasicMaterial({color:0x8b0313})),120,false);
  const shine=new Flock(scene,new T.Mesh(new T.OctahedronGeometry(.055),
    new T.MeshBasicMaterial({color:0xfff690})),100,false);
  const puffs=new Flock(scene,new T.Mesh(new T.IcosahedronGeometry(.35,1),
    new T.MeshBasicMaterial({color:0xf6f6ff,transparent:true,opacity:.47,depthWrite:false})),144,false);
  const chips=new Flock(scene,new T.Mesh(new T.BoxGeometry(.13,.037,.091),
    new T.MeshBasicMaterial({color:0x8af600})),144,false);
  const ghost=new Flock(scene,tuna(),10,false);
  for(const [,m] of ghost.parts){
    m.material=m.material.clone();
    m.material.emissive.setHex(0xff1665);m.material.emissiveIntensity=.39;
  }
  const group=[school,fish,food,money,crowd,spears,sparks,shine,ghost,puffs,chips];
  function checkout({p:[x,y,z],t:paid,id},t){
    const u=(t-paid-.042)/.55;
    if(u<0||u>=1)return;
    for(let j=0;j<6;j++){
      const a=j*2.4+id+z,r=.22+.47*u;
      const dx=r*Math.cos(a),dz=r*Math.sin(a);
      puffs.put(V(x-.31+dx,y-1.24+.18*j+u*.7,z+dz),a,(1-smooth(u))*(.74+.52*hash(a)));
      chips.put(V(x-.16+dx*1.52,y-.65+u*(3+hash(a)*2.4-5*u),z+dz*1.52),a+u*7,1.14-u,a-u*6);
    }
  }
  function burst(x,y,z,u){
    if(u<0||u>=1)return;
    for(let j=0;j<12;j++){
      const a=j*2.4,r=(1+hash(j))*u;
      sparks.put(V(x+r*Math.cos(a),y+u*(2+hash(j+1)*3-5*u),z+r*Math.sin(a)),a,1-u,u*6);
    }
  }
  const raiders=Array.from({length:6},()=>makeRaider(scene,fish,burst));
  const stroke=school.parts[0][1].geometry.getAttribute('swimStroke');
  const demand=orders(scene,orderIcon(),orderIcon(true),[-2.13,-.48,1.23,3.02].map((z,i)=>[-7.14-i%2*.72,2.53,z]),1.01);
  const front=i=>G.queue.columns[2+i*2].people[0];
  view=guide(G,steps,1,()=>0);
  const swim=G.croc?()=>G.croc.school:createSchool(timings.school,trail.cut);
  const crocodile=trail.drawCroc?.(scene,G.croc);
  const frustum=new T.Frustum(),vp=new T.Matrix4();
  const waterBounds=new T.Sphere(V(),.99);
  // Include waving arms, jumps and a full row of padding on every side.
  const queueBounds=new T.Box3(V(-15.6,-.6,-5.2),V(-5.15,3.2,5.9));
  crowd.root.name='Market queue';
  function water(t){
    for(const o of swim(t)){
      if(o.caught)continue;
      const p=waterBounds.center.set(o.x,-o.depth+.068*Math.sin(.73*t+o.bias),o.z-trail.cut);
      if(!frustum.intersectsSphere(waterBounds))continue;
      stroke.setXYZ(school.parts[0][1].count,o.phase,.088,.025);
      school.put(p,o.yaw,o.size,.065*Math.sin(o.phase*.44),0,[t,'run',o.phase]);
    }
    stroke.needsUpdate=true;
  }
  function people(t){
    const h=G.hero,a=t-G.castAt;
    const k=recoil(t),age=t-G.hitAt;
    hero.position.set(h.p[0]+k.x,k.y,h.p[1]+k.z);hero.rotation.y=h.heading;
    const roll=-(k.x*Math.cos(h.heading)-k.z*Math.sin(h.heading))*1.12;
    hero.userData.motion={...h.motion,load:h.motion.hold,speed:h.motion.pace,phase:h.phase,cast:onNet()?26+a*60:-1,
      flinch:k.lean,roll,twist:roll*.71};
    const flash=1-smooth(age/.18)+.42*(1-smooth(Math.abs(age-.25)/.083));
    coat.emissive.setRGB(.87*flash,.05*flash,.016*flash);
    if(age<.42)for(let i=0;i<8;i++){
      const q=i*.785+age*4;
      const r=.53+age*1.65;
      shine.put(V(h.p[0]+r*Math.cos(q),1.75+.37*Math.sin(q)+age*1.5,h.p[1]+r*Math.sin(q)),q,2.78*(1-age/.42),q);
    }
    hero.userData.pose(t);
    seller.visible=G.guards<3&&t-G.hiredAt>.64;
    seller.userData.pose(t,'idle',1);
    guards.forEach((o,i)=>{
      const g=G.guardsList[i];o.visible=!!g;if(!g)return;
      const since=t-g.fire,follow=smooth(since/.105)*(1-smooth((since-.15)/.28));
      o.position.set(g.p[0],g.height,g.p[1]);
      o.rotation.y=turnTo(g.yaw,g.throwYaw??g.yaw,follow);
      o.userData.ready=smooth((g.p[1]-4.38)/1.34);
      o.userData.motion={speed:g.run,phase:g.travel*4.08+2.13*i,
        throw:follow,thrust:smooth(since/.087)*(1-smooth((since-.093)/.19))};
      o.userData.pose(t,'idle',i*2.13);
      o.userData.weapon.visible=since>=.32;
      o.userData.weapon.scale.setScalar(smooth((since-.32)/.13));
    });
    raiders.forEach((drawRaider,i)=>drawRaider(G.raid[i],t));
    if(frustum.intersectsBox(queueBounds)){
      for(let c=0;c<11;c++)for(let r=0;r<12;r++){
        const guest=G.queue.columns[r]?.slots[c];
        if(guest?.scale===0)continue;
        const p=c*2.22+r*4.42,row=guest?.row??c;
        const receive=guest?smooth((t-guest.catchAt+.2)/.2):0;
        const step=guest?.step||0,sway=Math.sin(t*15+p)*step;
        const jump=.16*receive+.056*Math.max(0,Math.sin(t*7.47+p))**3+.09*Math.abs(sway);
        crowd.put(V(customerX(row)+.068*Math.sin(p+t*3)+.11*receive,jump,customerZ(r)+.094*Math.cos(p)+.046*sway),
           1.27+.15*Math.sin(p)+.13*sway,1.03*(guest?.scale??1),.032*Math.sin(p+t*4)+.08*sway,
           -.087+.11*receive+.14*step,[t,receive,p]);
      }
      for(const lane of G.queue.columns)if(lane)for(const sale of lane.sales)checkout(sale,t);
    }
    demand(t,front);
  }
  paint=(t,focus)=>{
    group.forEach(o=>o.begin());
    env.userData.update(t,G);
    snow.update(t,[focus[0],focus[2]],world.canvas.width/810);
    vp.multiplyMatrices(world.camera.projectionMatrix,world.camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(vp);
    people(t);water(t);crocodile?.(t,fish);
    const h=G.hero;
    burst(-4.42,1.15,1.04,(t-G.cutAt)/.19);
    const miss=G.croc?.fumble,retract=miss&&t-miss.at<.26;
    const start=retract?miss.start:G.castAt;
    const cork=net(onNet()||retract?t-start+.43:-1,hero,V(...(G.castPoint||[0,0,0])),
      retract?smooth((t-miss.at)/.26):0);
    if(cork)for(let i=0;i<8;i++)fish.put(cork.clone().add(V(.71*Math.cos(i*2.4),-.42,.71*Math.sin(i*2.4))),i*2,.61,H);
    for(let j=0;j<G.fish;j++)fish.put(V(...load(j)),h.heading-H,.954,H+.16+.043*Math.sin(j+t*6));
    for(let j=0;j<G.raw;j++)fish.put(V(...rawPos(j)),Math.PI,1,-H);
    for(let j=0;j<G.food;j++)food.put(V(...steakPos(j)),3.03,1.06);
    const kick=recoil(t);
    for(const o of engine.bills.items)money.put(V(...o.p).add(V(kick.x,kick.y,kick.z)),H+h.heading,1.34);
    for(const o of G.flights){
      const p=V(...o.p),u=Math.min(1,o.age/o.duration);
      if(o.kind==='bill')money.put(p,h.heading+H+o.spin*Math.sin(u*Math.PI),1.34,.47*Math.sin(u*Math.PI));
      else if(o.kind==='spear'){
        if(trail.spearTarget){
          // The tip meets the target at the end of the arc, even from a tower.
          const [x,y,z]=o.to(),dx=x-o.start[0],dz=z-o.start[2];
          const yaw=Math.atan2(dx,dz),pitch=Math.atan2(o.start[1]-y+4*o.height*(2*u-1),Math.hypot(dx,dz));
          const tip=1.205*smooth(u),reach=tip*Math.cos(pitch);
          p.x-=reach*Math.sin(yaw);p.y+=tip*Math.sin(pitch);p.z-=reach*Math.cos(yaw);
          spears.put(p,yaw,1,0,pitch);
        }else spears.put(p,o.yaw,1,0,-.3+.66*u);
      }
      else if(o.kind==='steak')food.put(p,Math.PI+u,1.06,0,.34*Math.sin(u*3.14));
      else (o.kind==='stolen'?ghost:fish).put(p,h.heading-H+Math.sin(Math.PI*u),.96,H+.37*Math.sin(6*u));
      if(o.kind==='bill'||o.kind==='fish'){
        const a=u*6+p.y;
        shine.put(p.add(V(.47*Math.cos(a),.25,.47*Math.sin(a))),a,1.37*Math.sin(Math.PI*u),a);
      }
    }
    if(G.unlocked.belt)for(let d=G.beltTravel-G.beltCount*timings.beltPitch;d>=0;d-=timings.beltPitch){
      const q=env.userData.belt(d);fish.put(V(q.x,q.y+.17,q.z),q.yaw,1.01,H+.32);
    }
    group.forEach(o=>o.flush());
  };
  paint(0,[0,0,15-trail.cut]);
}
