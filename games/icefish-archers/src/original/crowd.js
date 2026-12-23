/**
 * Articulated queue. Each observed pom is a 3D target, stored on a common
 * elevation plane. We solve backwards from it so boots stay behind the rail.
 */
import * as T from 'three';
import {at,rotate,instanced,shadowPool,mix,ease,pi,lerpKeys,sat,down} from './stage.js';
import pushCycle from './reach.json';
import cycles from './queuecycles.json';

const {sin,cos,min,max}=Math;
const {receive:handoff,march:gait}=cycles;
const seed=i=>.5+.5*sin(i*171.934+3.75);
const xyz=(v,x,y,z)=>v.set(x,z,-y);

function joint(keys,f,out){
  if(!keys?.length)return false;
  let a=0,b=keys.length/4-1;
  while(b-a>1){
    const c=(a+b)>>1;
    if(keys[4*c]<=f)a=c;else b=c;
  }
  a*=4;b*=4;
  const t=sat((f-keys[a])/(keys[b]-keys[a]||1));
  out.set(mix(keys[a+1],keys[b+1],t),mix(keys[a+2],keys[b+2],t),mix(keys[a+3],keys[b+3],t)).multiplyScalar(.005);
  return true;
}

function envelope(keys,f){
  if(!keys?.length)return 0;
  let a=0,b=(keys.length-3)/2;
  while(b-a>1){
    const c=(a+b)>>1;
    if(keys[2*c+1]<=f)a=c;else b=c;
  }
  a=a*2+1;b=b*2+1;
  return .01*mix(keys[a+1],keys[b+1],sat((f-keys[a])/(keys[b]-keys[a]||1)));
}

function gesture(keys,f,pose){
  if(!keys?.length||f<keys[0]||f>keys[keys.length-12])return 0;
  let a=0,b=keys.length/12-1;
  while(b-a>1){
    const c=(a+b)>>1;
    if(keys[12*c]<=f)a=c;else b=c;
  }
  a*=12;b*=12;
  if(!keys[a+1]&&!keys[b+1])return 0;
  const t=sat((f-keys[a])/(keys[b]-keys[a]||1));
  for(let j=1;j<12;j++)pose[j]=.01*mix(keys[a+j],keys[b+j],t);
  return pose[1];
}

function fold(axis,b,t,s){
  const aLen=axis.length(),bLen=b.length();
  const pull=max(0,-axis.dot(b)/max(.001,aLen*bLen));
  axis.lerp(b,t);
  // Carry the elbow forward during a high wave, without shortening the sleeve.
  const bend=pull*t*(1-t)*aLen;
  axis.x+=bend*.86*s;axis.z+=bend*1.73;
  axis.setLength(mix(aLen,bLen,t));
}

function rail(x,cy,f,gold){
  if(gold)return 26.55-.34*sat((f-3806)/33)*Math.max(0,cos((x-39.75)*pi/20.05));
  return 26.55-(25.51-cy)*max(0,cos((x-17.57)*pi/20.05));
}

export function batch(parent,library,paint,prefix){
  const cap=432;
  const part=(label,n=1)=>instanced(parent,library[prefix+label],paint,cap*n,prefix+' • '+label);
  const coat=part('Coat'),head=part('Head'),arms=part('Arm',2),mitts=part('Mitt',2),legs=part('Leg',2);
  const shins=part('Shin',2),feet=part('Foot',2);
  const hands=[part('PalmL'),part('PalmR')];
  const members=[coat,head,arms,mitts,legs,shins,feet,...hands];
  const shade=new T.Color(),wavePose=new Float32Array(12);
  for(const h of hands)h.setColorAt(0,shade);
  if(prefix==='Amber'){
    // A warmer bounce on the bright yellow cloth in the last market lane.
    for(const m of [coat,arms,mitts,legs]){
      shade.setRGB(...(m===coat?[1.372,1.398,1.465]:[1.264,1.252,1.277]));
      for(let i=0;i<m.instanceMatrix.count;i++)m.setColorAt(i,shade);
    }
  }
  const root=new T.Object3D(),piece=new T.Object3D(),shin=new T.Object3D(),shoe=new T.Object3D();
  const body=new T.Object3D(),face=new T.Object3D(),world=new T.Matrix4();
  const target=new T.Vector3(),delta=new T.Vector3(),shoulder=new T.Vector3(),elbow=new T.Vector3(),palm=new T.Vector3(),axis=new T.Vector3();
  const wrist=new T.Vector3(),upper=new T.Vector3(),fore=new T.Vector3(),hand=new T.Vector3();
  function append(mesh,obj){
    obj.updateMatrix();
    world.multiplyMatrices(root.matrix,obj.matrix);
    mesh.setMatrixAt(mesh.count++,world);
  }
  function link(mesh,A,B,base){
    axis.subVectors(B,A);
    const len=axis.length();
    piece.position.copy(A);
    piece.quaternion.setFromUnitVectors(down,axis.multiplyScalar(1/max(len,.0001)));
    piece.scale.set(1,len/base,1);
    append(mesh,piece);
  }
  return {
    begin(){for(const o of members)o.count=0},
    person(x,y,f,p,fy,motion,camera,shadows){
      const depth=y-fy;
      const receiving=p.catchAt===undefined?0:ease(-9,p.atRail?0:-2,f-p.catchAt)*ease(24,10,f-p.catchAt);
      const order=receiving?handoff[min(43,max(0,Math.round(f-p.catchAt)+22))]:null;
      motion*=1.-receiving;
      const reach=ease(2.12,.68,depth);
      const press=ease(1.53,-.24,depth);
      const grip=p.joints?.[1];
      const blend=envelope(grip,f);
      const beat=pushCycle[(Math.round(f)-(grip?.[0]||0)+100)%100];
      const strideKeys=p.joints?.[5];
      const moving=strideKeys&&f>=strideKeys[0]&&f<=strideKeys[1];
      const march=moving?strideKeys[3]*ease(strideKeys[0],strideKeys[0]+8,f)*ease(strideKeys[1],strideKeys[1]-10,f):p.guest?.step||0;
      const offset=moving?strideKeys[2]-strideKeys[0]:Math.round(p.phase);
      const phase=(Math.round(f)+offset+50)%50;
      const walking=march*(1-blend)*(1-receiving);
      const cycle=walking?gait[phase]:null;
      const salute=moving&&strideKeys[4]?ease(17,4,Math.abs(f-strideKeys[4])):0;
      const breathing=sin(f*.059+p.phase);
      const step=sin(f*.277+p.phase);
      let yaw=mix(p.yaw+.1*breathing+.18*step*motion,beat[2],blend);
      let tilt=mix(.115+.716*press+.14*reach+.088*motion+.075*step,beat[0],blend);
      let hip=mix(1.338-.159*press-.046*motion,beat[1],blend);
      if(cycle){
        yaw=mix(yaw,cycle[0],walking);
        tilt=mix(tilt,cycle[1],walking);
        hip=mix(hip,cycle[2],walking);
      }
      if(order){
        tilt=mix(tilt,order[0],receiving);
        hip=mix(hip,order[1],receiving);
        yaw=mix(yaw,order[2],receiving);
      }
      const swayWeight=(1-blend)*(1-receiving)*(1-walking);
      rotate(body,tilt,.063*step*swayWeight,-.048*breathing*swayWeight);
      body.scale.set(1,1.047,1);
      xyz(body.position,0,0,-1.338*body.scale.y).applyQuaternion(body.quaternion);
      body.position.y+=hip;
      body.updateMatrix();
      if(!joint(p.joints?.[0],f,target)){
        target.set(-.261+.106*reach+.026*breathing,.185+.013*step,.305+.034*breathing);
      }
      if(order){
        target.x=mix(target.x,order[3],receiving);
        target.y=mix(target.y,order[4],receiving);
        target.z=mix(target.z,order[5],receiving);
      }
      rotate(face,target.x,target.y,target.z-yaw);
      face.scale.set(1.03,1.013,1.03);
      xyz(face.position,0,-.008,2.626).applyMatrix4(body.matrix);
      face.updateMatrix();
      rotate(root,0,0,yaw);
      root.scale.set(p.size,1,p.size);
      // Centre of the pom in the head's Blender local coordinates.
      xyz(delta,0,.09,4.004-2.626).applyMatrix4(face.matrix);
      delta.multiply(root.scale).applyQuaternion(root.quaternion);
      const realH=delta.y-.18;
      const zPlane=p.gold?4.081:4.097-.012*reach;
      const t=(realH-zPlane)/(camera[2]-zPlane);
      const dx=p.gold?.009:.016-.007*reach;
      const bx=x+dx+(camera[0]-x)*t-delta.x;
      let by=y+.882*dx+(camera[1]-y)*t+delta.z;
      by=max(by,fy+.607);
      const tuck=max(0.,fy+1.061-by);
      const size=p.guest?.scale??1;
      root.scale.multiplyScalar(size);
      at(root,bx,by,-.18+p.hop);
      root.updateMatrix();
      append(coat,body);append(head,face);
      shadows.add(bx+.103,by-.057,-.18,.94*size,.8*size);
      const brace=reach;
      const forward=by-fy;
      for(let s=-1;s<=1;s+=2){
        const phi=p.phase+s*1.683+f*p.frequency;
        const wave=.5+.5*sin(phi);
        const raised=ease(.38,.9,wave)*(s===p.side?1:.83);
        const sway=motion*.393*step*s;
        xyz(shoulder,s*.532,0,2.398).applyMatrix4(body.matrix);
        // Upper sleeve and mitten move independently. Leading customers hold the rail.
        const ox=.32-.041*raised;
        const oy=-.21+.114*raised+.31*sway;
        const oz=-.442+.934*raised;
        xyz(elbow,s*mix(ox,.184,brace),mix(oy,-.389,brace),mix(oz,-.016+.21*wave+.54*raised,brace));
        elbow.normalize().multiplyScalar(.516+.083*raised*(1-brace)).add(shoulder);
        upper.subVectors(elbow,shoulder);
        xyz(palm,s*(.134+.214*sin(phi*2.04)),min(.075,.51*sway-.36+.327*wave),-.648+1.396*raised);
        palm.normalize().multiplyScalar(.697+.057*raised).add(elbow);
        const handTip=max(.73,min(1.79,forward+.043+.149*sin(phi*1.415)));
        palm.x=mix(palm.x,s*(.568+.141*wave),brace);
        palm.y=mix(palm.y,1.92+.21*wave+.99*raised,brace);
        palm.z=mix(palm.z,handTip,brace);
        axis.subVectors(palm,elbow);
        axis.setLength(min(.825,max(.585,axis.length())));
        fore.copy(axis).multiplyScalar(.71);
        hand.copy(axis).setLength(.209);
        if(cycle){
          const swing=s*cos(phase*pi/25);
          xyz(target,s*.188,-.098+.362*swing,-.494).setLength(.562);
          fold(upper,target,walking,s);
          xyz(target,s*.032,-.193+.235*swing,-.424).setLength(.506);
          fold(fore,target,walking,s);
          xyz(target,-s*.043,-.107+.063*swing,-.179).setLength(.213);
          fold(hand,target,walking,s);
          if(salute){
            const r=salute*walking;
            fold(upper,xyz(target,s*.43,-.161,.275),r,s);
            fold(fore,xyz(target,s*.29,-.188,.381),r,s);
            fold(hand,xyz(target,s*.061,-.104,.168),r,s);
          }
        }
        const hidx=s<0?0:1;
        const waveMix=gesture(p.joints?.[hidx+2],f,wavePose)*(1.-blend);
        let pigment=1.-.085*raised;
        if(waveMix>.001){
          fold(upper,xyz(target,wavePose[2],wavePose[3],wavePose[4]),waveMix,s);
          fold(fore,xyz(target,wavePose[5],wavePose[6],wavePose[7]),waveMix,s);
          fold(hand,xyz(target,wavePose[8],wavePose[9],wavePose[10]),waveMix,s);
          pigment=mix(pigment,wavePose[11],waveMix);
        }
        if(blend>.001){
          const a=s<0?3:12;
          upper.lerp(xyz(target,beat[a],beat[a+1],beat[a+2]),blend);
          fore.lerp(xyz(target,beat[a+3],beat[a+4],beat[a+5]),blend);
          hand.lerp(xyz(target,beat[a+6],beat[a+7],beat[a+8]),blend);
        }
        if(order){
          const a=s<0?6:15;
          fold(upper,xyz(target,order[a],order[a+1],order[a+2]),receiving,s);
          fold(fore,xyz(target,order[a+3],order[a+4],order[a+5]),receiving,s);
          fold(hand,xyz(target,order[a+6],order[a+7],order[a+8]),receiving,s);
          pigment=mix(pigment,.92,receiving);
        }
        if(upper.lengthSq()<.132)upper.setLength(.364);
        if(fore.lengthSq()<.104)fore.setLength(.323);
        if(hand.lengthSq()<.026)hand.setLength(.161);
        elbow.copy(shoulder).add(upper);
        wrist.copy(elbow).add(fore);
        palm.copy(wrist).add(hand);
        link(arms,shoulder,elbow,.576);
        link(mitts,elbow,wrist,.505);
        const glove=hands[hidx];
        glove.setColorAt(glove.count,shade.setScalar(pigment));
        link(glove,wrist,palm,.213);
        const stride=step*s,walk=motion*(1-brace);
        const swing=walk*.483*stride;
        let bend=.095+.19*tuck+walk*(.221+.363*max(0,stride));
        let thigh=swing-.48*bend+.656*tuck;
        let scale=hip/1.36;
        let ankle=.074*(thigh+bend)+.57*walk*max(0,stride);
        if(cycle){
          const j=s>0?3:7;
          thigh=mix(thigh,cycle[j]+.52*tuck,walking);
          bend=mix(bend,cycle[j+1]+.13*tuck,walking);
          scale=mix(scale,cycle[j+2],walking);
          ankle=mix(ankle,cycle[j+3],walking);
        }
        const span=.614*cos(thigh)+.443*cos(thigh+bend);
        rotate(at(piece,s*.257,.307*tuck,hip),thigh,-s*.05,s*.073);
        piece.scale.set(1,min(scale,(hip-.285)/max(.54,span)),1);
        append(legs,piece);
        shin.position.set(0,-.614*piece.scale.y,0).applyQuaternion(piece.quaternion).add(piece.position);
        shin.quaternion.copy(piece.quaternion);
        shin.rotateX(bend);
        shin.scale.copy(piece.scale);
        append(shins,shin);
        shoe.position.set(0,-.443*shin.scale.y,0).applyQuaternion(shin.quaternion).add(shin.position);
        shoe.quaternion.copy(shin.quaternion);
        shoe.rotateX(ankle-thigh-bend);
        append(feet,shoe);
      }
    },
    end(){for(const m of members){
      m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;
      if(m.instanceColor)m.instanceColor.needsUpdate=true;
    }}
  };
}
