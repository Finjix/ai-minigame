import * as THREE from 'three';
import {anchor,link,rot} from '../../bear-fishing/src/cast.js';
import {spray} from '../../bear-fishing/src/net.js';
import {trail} from '../../bear-fishing/src/config.js';
import {lerp,smooth,turnTo} from '../../../shared/playable/util.js';

const {PI,sin,cos}=Math,H=PI/2,sides=[-1,1];
const jade=0x50a941,grass=0x87c94a,olive=0x357e3a,pine=0x1a5835;
const cream=0xffdc83,ink=0x182128,ivory=0xfff9dd;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const along=rot(H);
const skin=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,flatShading:true});

// The hinge is the origin, with the snout along +Z. Octagonal sections
// keep the broad bridge of the nose and its flat jaw readable from above.
export function model(scene,land=false){
  const root=anchor(scene,land?'Trail crocodile':'Crocodile');
  const upper=link(root,'Croc • snout',b=>{
    b.lathe([[-.37,.09,.06,-.11,olive],[-.12,.47,.23,-.16,jade],
      [.32,.49,.245,-.17,grass],[.62,.36,.13,-.095,jade],
      [1.31,.365,.142,-.11,grass],[1.43,.292,.119,-.09,grass],
      [1.44,.001,.001,-.09,jade]],8,along,undefined,.52);
    const fang=new THREE.ConeGeometry(1,1,4);
    for(const s of sides){
      // A flat dark brow, warm eye and pupil on each bevel.
      const q=rot(-.45,s*.64,s*.22);
      b.box(pine,s*.342,.338,.235,.304,.19,.253,q);
      b.box(0xffc23d,s*.391,.349,.292,.245,.132,.156,q);
      b.box(ink,s*.415,.374,.321,.092,.142,.148,q);
      b.box(ink,s*.19,.244,1.252,.096,.042,.143,rot(0,s*.26));
      for(let j=0;j<3;j++)b.stamp(fang,ivory,V(s*(j?.33:.404),-.064,.464+j*.4),
        V(.084,j===1?.16:.218,.105),rot(PI,PI/4));
    }
  },skin);
  const lower=link(root,'Croc • jaw',b=>{
    b.lathe([[-.16,.35,.102,.12,olive],[.28,.47,.115,.148,cream],
      [.63,.356,.086,.135,cream],[1.32,.337,.085,.12,cream],
      [1.39,.004,.004,.103,cream]],8,along,undefined,.52);
    b.box(0x982e33,0,-.043,.75,.56,.049,1.09);
    b.box(0xf07062,0,-.011,.69,.36,.049,.78);
  },skin);
  const back=link(root,'Croc • back',b=>{
    b.lathe([[-1.69,.28,.246,0,olive],[-1.14,.512,.35,0,jade],
      [-.62,.555,.37,0,jade],[-.18,.456,.312,0,grass],
      [.13,.31,.23,0,olive]],8,along,undefined,.77);
    for(let j=0;j<3;j++)
      b.box(olive,0,.34-.032*j*j,-.438-.412*j,.56-.082*j,.21,.244,rot(-.32));
  },skin);
  const legs=[];
  if(!land)for(const s of sides)for(const front of [true,false]){
    const foot=link(back,'Croc • paddle '+s,b=>{
      b.box(jade,s*.158,-.014,-.046,.443,.175,.208,rot(0,.33*s));
      b.box(olive,s*.32,-.052,-.208,.19,.126,.338,rot(0,-.27*s));
    },skin,s*.398,-.039,front?-.41:-1.28);
    legs.push([foot,s*(front?1:-1)]);
  }
  const tail=[];
  let parent=back;
  for(let i=0;i<4;i++){
    const r=.345-.08*i;
    parent=link(parent,'Croc • tail '+i,b=>{
      b.lathe([[-.447,r-.08,r-.08,0,olive],[.086,r,r*.88,0,jade]],6,along);
      if(i<2)b.box(olive,0,r*.64,-.168,1.12*r,.15,.206,rot(-.31));
    },skin,0,0,i?-.39:-1.53);
    tail.push(parent);
  }
  return {root,upper,lower,back,legs,tail};
}

export function drawCroc(scene,c){
  const {root,upper,lower,back,legs,tail}=model(scene);
  const splash=anchor(scene,'Crocodile • spray'),drops=spray(splash);
  const wake=Array.from({length:3},()=>{
    const r=new THREE.Mesh(new THREE.RingGeometry(.94,1,24),
      new THREE.MeshBasicMaterial({color:0xd2ffff,transparent:true,depthWrite:false}));
    r.renderOrder=2;scene.add(r);return r;
  });
  const mouth=V();
  return (t,fish)=>{
    const meal=t-c.mealAt,hit=t-c.snap;
    const dash=smooth((t-c.at)/.28)*(1-smooth((hit-.06)/.57));
    const rise=smooth((hit+.48)/.35)*(1-smooth((hit-.075)/.53));
    const jump=sin(PI*smooth((hit+.31)/.54));
    const feed=smooth(meal/.2)*(1-smooth((meal-.43)/.28));
    const open=rise*(1-smooth((hit+.084)/.103))+.63*feed*(1-smooth((meal-.192)/.128));
    const beat=c.beat;
    const flex=1-.68*rise;
    root.position.set(c.x,.088+.024*sin(t*3.4)+.23*rise+.34*jump+.196*feed,c.z);
    root.rotation.set(-.18*jump-.093*feed,c.yaw+.044*sin(beat)*flex,.029*cos(beat),'YXZ');
    upper.rotation.x=-.022-.8*open;
    lower.rotation.x=.018+.226*open;
    back.rotation.set(-.18*rise,.138*sin(beat-1)*flex,0);
    for(const [foot,s] of legs){
      foot.rotation.y=.43*s*sin(beat*.63)-.16*s*dash;
      foot.rotation.x=-.25+.35*s*cos(beat*.63);
    }
    tail.forEach((joint,j)=>joint.rotation.y=(.24+.046*j)*sin(beat-.81*j-1.86)*flex);
    if(c.prey){
      const o=c.prey,k=smooth(meal/.235),swallow=smooth((meal-.43)/.266);
      root.localToWorld(mouth.set(0,.058+.26*open,1.11-.91*swallow));
      mouth.set(lerp(o.x,mouth.x,k),lerp(-o.depth,mouth.y,k)+.33*sin(PI*k),lerp(o.z-trail.cut,mouth.z,k));
      fish.put(mouth,turnTo(o.yaw,c.yaw+H,k)+.21*sin(31*meal),o.size*(1+.29*k)*(1-swallow),H*k+.28*sin(34*meal));
    }
    wake.forEach((r,i)=>{
      const u=(t*1.26+i/3)%1,d=.51+u*(1+.68*dash);
      r.position.set(c.x-sin(c.yaw)*d,.042,c.z-cos(c.yaw)*d);
      r.rotation.set(-H,c.yaw,0,'YXZ');
      r.scale.set(.44+u*.64,.96+u*(.77+.92*dash),1);
      r.material.opacity=(.46+.35*dash)*(1-u)*(1-rise);
    });
    const attack=hit>=-.312&&hit<.57;
    splash.visible=attack||meal<.75;
    if(splash.visible){
      splash.scale.setScalar(attack?.92:.43);
      if(attack)splash.position.set(c.aim[0]-2.44*sin(c.angle),.05,c.aim[1]-2.44*cos(c.angle));
      else splash.position.set(c.x+.89*sin(c.yaw),.016,c.z+.89*cos(c.yaw));
      drops(.47+(attack?hit+.312:meal));
    }
  };
}
