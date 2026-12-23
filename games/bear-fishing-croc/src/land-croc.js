import {Vector3} from 'three';
import {link,rot} from '../../bear-fishing/src/cast.js';
import {footfall} from '../../../shared/playable/market.js';
import {smooth} from '../../../shared/playable/util.js';
import {model} from './croc-view.js';

const {sin,cos,PI}=Math;
const size=.64,stride=5.1;
const V=(...xyz)=>new Vector3(...xyz);

// The gameplay position stays on the ground. Tilt around the hips to bite,
// then let the head lead the turn while the tail trails behind.
function pose(b,t){
  const hit=t-(b.hit??Infinity),away=t-(b.escape??Infinity);
  const down=smooth(hit/.36),kick=sin(PI*smooth(hit/.32));
  const phase=b.travel*stride+b.id*2.17;
  const rise=b.rear*(1-down),run=(1-rise)*(1-down);
  const turn=smooth(away/.26);
  const shift=.09+.14*rise+.23*turn-.48*smooth(hit/.26);
  const yaw=b.yaw+.059*sin(phase)*run;
  const x=b.p[0]+shift*sin(yaw),z=b.p[1]+shift*cos(yaw);
  const y=size*(.43+.048*run*sin(phase)**2)+.46*rise+.2*kick+.066*down;
  const pitch=.07+.36*rise+.12*turn+.027*run*cos(2*phase)+.28*kick-.11*down;
  return {x,y,z,yaw,pitch,rise,run,phase,hit,down,kick,away};
}

// Both the flying fish and the carried fish use the same moving bite point.
export function raidMouth(b,t){
  const {x,y,z,yaw,pitch}=pose(b,t);
  const reach=size*(1.08*cos(pitch)-.06*sin(pitch));
  return [x+reach*sin(yaw),y+size*(1.08*sin(pitch)+.06*cos(pitch)),z+reach*cos(yaw)];
}

export function spearTarget(b){
  return [b.p[0]-.21*sin(b.yaw),size*.83+.31*b.rear,b.p[1]-.21*cos(b.yaw)];
}

// A diagonal pair takes a step together. During stance the foot travels
// backwards by the distance covered, and the short leg reaches to the ankle.
function legs(root,back,mat){
  const up=V(0,1,0),hip=V(),knee=V(),ankle=V(),dir=V();
  function reach(link,start,end){
    link.position.copy(start);
    dir.subVectors(end,start);
    link.scale.y=dir.length();
    link.quaternion.setFromUnitVectors(up,dir.normalize());
  }
  const limbs=[];
  for(const s of [-1,1])for(const front of [true,false]){
    const thigh=link(root,'Croc • thigh',g=>g.box(0x50a941,0,.5,0,.245,1.25,.265),mat);
    const leg=link(root,'Croc • shin',g=>g.box(0x419339,0,.5,0,.17,1.23,.19),mat);
    const foot=link(root,'Croc • foot '+s,g=>{
      g.box(0x357e3a,0,0,.028,.205,.128,.315,rot(0,s*.25));
      for(const i of [-1,1])g.box(0xffdc83,.055*i+s*.038,-.012,.171,.057,.072,.105,rot(0,s*.25));
    },mat);
    limbs.push({thigh,leg,foot,s,front,z:front?-.45:-1.26});
  }
  return ({phase,rise,run,down})=>{
    for(const {thigh,leg,foot,s,front,z} of limbs){
      const step=footfall(phase,s*(front?1:-1),stride);
      hip.set(s*.39,-.015,z).applyQuaternion(back.quaternion);
      ankle.set(s*(.68+.067*step.lift*run-.13*down)+.72*(hip.x-s*.39),
        -.364+step.lift*.245*run-(front?.18:.71)*rise-.09*down,
        z+run*step.z/size+(front?.29:-.19)*rise);
      knee.lerpVectors(hip,ankle,.53);
      knee.x+=s*(.21-.12*down);
      knee.y+=.09+.06*step.lift*run;
      knee.z+=(front?-.21:.19)*(1-.42*rise);
      reach(thigh,hip,knee);
      reach(leg,knee,ankle);
      foot.position.copy(ankle);
      foot.rotation.x=step.pitch*run-.43*rise;
    }
  };
}

export function drawLandCroc(scene,fish,burst){
  const {root,upper,lower,back,tail}=model(scene,true);
  // Reuse the swimmer's geometry, but keep the hit flash local to one animal.
  const mat=upper.material.clone();
  root.traverse(o=>{if(o.isMesh)o.material=mat});
  const walk=legs(root,back,mat),mouth=V();
  return (b,t)=>{
    root.visible=!!b;if(!b)return;
    const p=pose(b,t);
    const {x,y,z,yaw,pitch,rise,run,phase,hit,down,kick,away}=p;
    const shrink=1-smooth((hit-.83)/.39);
    if(!shrink){root.visible=false;return}
    const snatch=b.caught?1-.76*smooth((away-.19)/.1):smooth(rise*1.8);
    const gape=(snatch+.12*run+.53*kick)*(1-down);
    const turn=b.side*sin(PI*smooth(away/.4));
    root.position.set(x,y*shrink,z);
    root.scale.setScalar(size*shrink);
    root.rotation.set(0,yaw,.046*sin(phase)*run+b.side*(1.47*down+.65*kick),'YXZ');
    upper.rotation.x=-pitch-.026-.73*gape;
    lower.rotation.x=-pitch+.018+.21*gape;
    const lean=.51*rise;
    back.rotation.set(-lean,.123*sin(phase-.91)*run+b.side*.17*down+.57*turn,0);
    walk(p);
    tail.forEach((joint,j)=>{
      joint.rotation.x=j===0?lean+.043:0;
      joint.rotation.y=(.18+.05*j)*sin(phase-1.64-.78*j)*run+.31*turn+.14*kick;
    });
    mat.emissive.setRGB(.57*kick,.055*kick,.016*kick);
    if(b.hit)burst(...spearTarget(b),hit/.47);
    if(b.caught&&away>=.29)fish.put(mouth.fromArray(raidMouth(b,t)),yaw+PI/2,.72,PI/2);
  };
}
