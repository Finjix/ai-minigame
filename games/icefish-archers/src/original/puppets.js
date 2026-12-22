/** Rigid-joint rigs with independent leg, sleeve, forearm, palm and hood pivots. */
import * as T from 'three';
import {xyz,face,mix,mix3,sat,angle,ease,mod,turn,pi,rad,at,rotate,pivot,makePart,rod,lerpKeys,ramp,painted} from './stage.js';
import {bow} from './equipment.js';
import {footfall} from '../../../../shared/playable/market.js';
import {T as timing} from '../config.js';

const {sin,cos,min,max}=Math;
const signs=[-1,1];
export function makeRig(stage,library,shadows,paint,label,{chief=false,cook=false}={}){
  const root=pivot(stage,label);
  // Keep the crossbow and hands together as the player strafes along the river.
  const torso=chief?pivot(root,'Aim'):root;
  const spine=pivot(torso,'Sway • sternum',0,0,1.30);
  const prefix=chief?'Hero':'Crew';
  const piece=(parent,name,...v)=>makePart(parent,library,prefix+name,paint,...v);
  const body=piece(spine,'Tunic');
  const hem=piece(root,'Skirt',0,0,1.30);
  // Anchor the leader's hood above the collar without inheriting the bow's recoil.
  const hood=piece(chief?torso:spine,'Hood');
  hood.scale.setScalar(chief?1.33:1.08);
  const grip=new T.Vector3(),inverse=new T.Quaternion();
  const sleeves=signs.map(s=>piece(spine,s<0?'SleeveR':'SleeveL'));
  const cuffs=signs.map(()=>piece(spine,'Cuff'));
  const hands=signs.map(s=>piece(spine,s<0?'GloveR':'GloveL'));
  const fingers=signs.map(s=>piece(spine,s<0?'ReachR':'ReachL'));
  const boots=signs.map(()=>piece(root,'Boot'));
  const legs=signs.map(()=>piece(root,'Thigh'));
  const knee=new T.Vector3();
  const armBow=cook?null:bow(torso,library,paint);
  const knife=cook?makePart(spine,library,'Cleaver',paint):null;
  const bladeFrame=new T.Matrix4();
  function setArm(i,elbow,wrist,palm,open=false){
    const s=signs[i];
    const shoulder=[s*.745,.004,.864];
    const e=[elbow[0],elbow[1],elbow[2]-1.3];
    const w=[wrist[0],wrist[1],wrist[2]-1.3];
    rod(sleeves[i],shoulder,e,.687);
    rod(cuffs[i],e,w,.786);
    if(chief)for(const part of [sleeves[i],cuffs[i]])part.scale.x=part.scale.z=.91;
    hands[i].visible=!open;fingers[i].visible=open;
    rotate(at(open?fingers[i]:hands[i],...w),...palm);
  }
  function setBlade(hand,theta){
    // X is the cutting edge, Z points from hilt to tip, Y is across the steel.
    const vX=xyz(0,-sin(theta),-cos(theta));
    const vZ=xyz(0,-cos(theta),sin(theta));
    const negY=xyz(-1,0,0);
    bladeFrame.makeBasis(vX,vZ,negY);
    at(knife,hand[0],hand[1]-.11,hand[2]-1.29).quaternion.setFromRotationMatrix(bladeFrame);
  }
  return {
    root,spine,hood,body,paint,
    arm:setArm,blade:setBlade,
    pose({f,foot,yaw,aim=0,run=0,haul=0,wave=0,step=0,wait=0,fire=null,motion,sweep=0,
          lean=0,look=0,dip=0,reach=0,exclaim=0}){
      const [x,y,z]=foot;
      root.visible=true;
      at(root,x,y,z);
      rotate(root,0,0,yaw);
      if(chief)torso.rotation.y=motion.upper-yaw;
      const stride=sin(step)*run;
      const drive=motion?.drive??run,corner=motion?.turn||0;
      const breath=sin(f*.069+.3);
      const rest=breath*.035;
      const bob=rest+.163*run*sin(step)**2*(1-.25*haul)-dip;
      const punch=fire?.punch||0;
      const pitch=.019-.065*aim+(.12*drive+.093*(run-drive))*(1-aim)
        -.088*haul+.055*reach+.053*punch+.012*breath+lean;
      const firing=aim*(1-wait);
      const sway=fire?.kick||0;
      const bank=.071*stride+.015*cos(.061*f)-.092*corner*(1-aim);
      const turn=.21*sin(step+.23)*run*(1-aim)*(1-haul*.58)+.034*cos(.049*f)+.115*corner*(1-aim);
      const shift=.076*run*cos(step-.08)+.028*sin(.064*f);
      rotate(at(spine,shift,0,1.419+bob-.051*firing),pitch,-bank-.126*wait,turn+(.125+.62*sweep)*firing);
      rotate(at(hem,.47*shift,0,1.478+bob*.61-.031*firing),pitch*.32,.035*run*sin(step-.61),
        -.095*run*sin(step-.43)-.16*corner);
      if(chief){
        // The hood only follows the slower weight transfer, never the weapon kick.
        const follow=run*(1-.38*aim)*(1-.18*haul);
        const swing=sin(step-.18)*follow;
        const lift=sin(step-.18)**2*follow;
        const leanIn=drive*(1-aim);
        at(hood,-.051*swing+.017*run*cos(step),-.34-.048*leanIn+.034*haul,
          2.60+.026*breath+.097*lift+.018*leanIn-.42*dip);
        rotate(hood,-.30-.032*leanIn+.014*breath+.012*lift,
          -.028*swing-.004*cos(.061*f),.046*swing*(1-aim)+.011*cos(.049*f)+.16*sweep*aim);
        inverse.copy(spine.quaternion).invert();
      }else{
        at(hood,-.032+.073*wait,-.056,1.178);
        rotate(hood,.135-.21*firing+cos(f*.074)*.026,-.026*stride,look+.451*firing-.094*wait+.016*sin(f*.057));
        hood.rotateX(-.079+.118*firing);
      }
      for(let i=0;i<2;i++){
        const s=signs[i];
        const footStep=footfall(step,s,timing.stride);
        const lift=footStep.lift*run;
        const fx=s*(.385+.044*run+.061*aim);
        const fy=s*.096*aim*(1-run)-footStep.z*run;
        // The boot pivot is at the top of the shaft. Pitch the toe on recovery only.
        const ankle=footStep.pitch*run*.62;
        const fz=.775+.34*lift-.58*(1-cos(ankle));
        rotate(at(boots[i],fx,fy,fz),ankle,s*.045*lift,s*.164);
        knee.set(0,-.287,0).applyQuaternion(boots[i].quaternion).add(boots[i].position);
        rod(legs[i],[s*.302,.008,1.046+.44*bob],[knee.x,-knee.z,knee.y],.599);
        if(cook)continue;
        const a=s*sin(step-.22);
        // Walking hands swing from the shoulder. Both elbows flex before grasping a stack.
        const idleElbow=mix3([s*1.046,.09+.071*breath,1.597],[s*1.069,.08+.437*a,1.587+.145*a*a],run);
        const idleWrist=mix3([s*(1.039+.035*breath),-.095+.09*breath,.904+.035*breath],
          [s*1.013,-.414+.68*a,1.357-.37*a+.20*a*a],run);
        const carryElbow=[s*(.974+.064*reach),-.362-.12*reach,1.591+.066*reach+.047*a*run];
        // Undo the shoulder rotation at the grip so both palms support the same stack.
        const carryWrist=[0,0,0];
        if(chief){
          grip.set(s*.76+.052*motion.sway,1.44+.115*motion.lift+.18*reach-z,1.15+.22*reach)
            .sub(spine.position).applyQuaternion(inverse);
          carryWrist[0]=grip.x;carryWrist[1]=-grip.z;carryWrist[2]=grip.y+1.30;
        }
        let e=mix3(idleElbow,carryElbow,haul);
        let w=mix3(idleWrist,carryWrist,haul);
        let p=mix3([mix(-.139,-1.097+.391*a,run),.055*s*run,-s*(.07+.15*run)],[-1.51-.5*reach,.06*s,-s*.232],haul);
        const aimElbow=[s*(s<0?1.034:.94),-.257-.085*wait,
          1.523+.286*wait+.119*punch-.076*sway];
        const aimWrist=[s*(s<0?.45:.638),-1.05+.069*punch,1.264+.625*wait+.188*punch-.09*sway];
        e=mix3(e,aimElbow,aim);
        w=mix3(w,aimWrist,aim);
        if(chief&&s<0)w[0]-=.56*sin(pi*aim);
        p=mix3(p,[-1.133+.09*wait,s*.113,-s*.084],aim);
        const raised=(s<0?wave:0)+exclaim;
        if(raised>.001){
          const t=.52*f+s*1.378;
          e=mix3(e,[s*1.066,-.39,2.207+.19*cos(.3*f)],raised);
          w=mix3(w,[s*(1.066+.30*sin(t)),-.577,2.993+.091*cos(t)],raised);
          p=mix3(p,[-2.83,s*.43*sin(t),s*-.29],raised);
        }
        setArm(i,e,w,p,(haul>.4&&reach>.18)||raised>.38);
      }
      if(armBow)armBow({aim,bob,step,run,haul,wait,chief,facing:yaw,greet:wave,bank,sweep,...(fire||{})});
      shadows.add(x+.147,y-.049,z,1.234,.985,yaw-.487);
      shadows.add(x-.14,y+.012,z,.867,.694,yaw);
    },
    hide(){root.visible=false}
  };
}

// Nine-frame cleaver cycle. The strike count and duration vary with fish size.
const arc=[[0,154],[.95,113],[2.02,57],[3.17,10],[3.95,-6],[5.11,15],[6.2,50],[7.2,90],[8.31,132],[9.19,154]];
const handH=[[0,3.056],[1,3.07],[2,2.86],[3,2.351],[4,1.958],[5,2.021],[6,2.451],[7,2.870],[8,2.912],[9.19,3.056]];
export function chefUpdater(stage,library,shadows,paint){
  const chef=makeRig(stage,library,shadows,paint,'Fishmonger',{cook:true});
  const foot=[19.61,9.78,-.18];
  let facing=-pi/2,last=0;
  return function update(f,state,chop,phase){
    const t=phase;
    const theta=lerpKeys(t,arc)*rad;
    const down=ease(135,-4,theta/rad);
    const hit=ease(2.24,3.78,t)*ease(6.24,4.39,t)*chop;
    const idleYaw=face(state.hero[0]-foot[0],state.hero[1]-foot[1]);
    const target=angle(idleYaw,-pi/2,chop);
    facing=angle(facing,target,1-Math.exp(-max(0,f-last)*.24));
    last=f;
    const breath=cos(.115*f);
    chef.pose({f,foot,yaw:facing,dip:.184*hit,lean:.096*hit+.042*chop,
      look:-.065*chop+.092*sin(.08*f)*(1-chop)});
    const elbow=mix3([-1.031,-.281,1.799],[-1.026+down*.166,-.33-down*.431,2.452-down*.287],chop);
    const wrist=mix3([-.962,-.892,1.873+.053*breath],
      [-.91+.439*down,-.521-.707*down,lerpKeys(t,handH)],chop);
    chef.arm(0,elbow,wrist,[-1.426,0,-.056]);
    chef.blade(wrist,mix(1.86+.04*breath,theta,chop));
    chef.arm(1,mix3([1.031,-.002,1.51],[1.109,-.583,1.872+.058*hit],chop),
      mix3([1.039,-.176,.844],[1.231,-1.317,1.718+.169*hit],chop),
      [mix(-.139,-1.56,chop),0,-.047],chop>.55);
  }
}
