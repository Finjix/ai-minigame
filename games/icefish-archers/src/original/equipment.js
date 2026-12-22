/** Trigger pulls, two-part bowstrings, and the fast-moving bolts over the river. */
import * as T from 'three';
import {at,rotate,mix,sat,ease,rad,pi,pivot,rod,up,makePart,instanced} from './stage.js';

import straps from './harness.json';
import gestures from './gestures.json';

function harness(f){
  let lo=0,hi=straps.length-1;
  while(hi-lo>1){
    const k=(lo+hi)>>1;
    if(straps[k][0]<=f)lo=k;else hi=k;
  }
  const a=straps[lo],b=straps[hi];
  const h=sat((f-a[0])/(b[0]-a[0]));
  return a.slice(1).map((x,j)=>mix(x,b[j+1],h));
}

export function bow(parent,library,paint){
  const cradle=pivot(parent,'Pivot • maple bow');
  const stock=makePart(cradle,library,'Crossbow',paint);
  const arrow=makePart(cradle,library,'NockedBolt',paint);
  const strings=[-1,1].map(s=>makePart(cradle,library,'StringHalf',paint));
  const idle=harness(551),carry=harness(748);
  return function pose({aim=0,punch=0,kick=0,draw=1,loaded=true,bob=0,step=0,run=0,haul=0,wait=0,
    facing=0,chief=false,greet=0,bank=0,sweep=0}){
    const shoot=[-.168-.007*kick,-.932+.051*kick+.104*punch,1.017+bob-.066*kick+.12*punch,
      .119-.104*punch,.33,.59+sweep];
    const home=ease(.03,.749,facing);
    const holding=[-.404+.251*home+.305*greet,-.942-.041*greet,
      2.299+bob+.12*(1-home)-.028*greet,.222+.166*greet,.133,
      .409+.296*home+.242*greet];
    let q=shoot.map((v,i)=>mix(v,holding[i],wait));
    if(chief){
      // Interpolate the first recoil cycle, closing it back onto the starting pose.
      const t=20*draw,j=Math.floor(t);
      const a=gestures.aim[j%20],b=gestures.aim[(j+1)%20];
      q=a.map((v,i)=>mix(v,b[i],t-j));
      q[2]+=bob;q[5]+=sweep;
      arrow.position.z=-q[6];
      if(aim<1){
        // Sample the actual strap positions by gait rather than looping the film clock.
        const swing=Math.sin(step-.52);
        const light=harness(488+10*swing),heavy=harness(684+18*swing);
        const around=Math.sin(pi*aim);
        for(let i=0;i<6;i++){
          const back=mix(mix(idle[i],carry[i],haul),mix(light[i],heavy[i],haul),run);
          q[i]=mix(back,q[i],aim);
        }
        q[0]+=.27*bank-1.19*around;
        q[2]+=.55*around+.37*bob*(1-aim);
        q[5]-=.62*around;
      }
    }
    at(cradle,q[0],q[1],q[2]);
    cradle.rotation.set(q[3],q[5],-q[4],'YZX');
    // The loaded arrow shares the metal channel and becomes a separate projectile at release.
    const [x,y,z]=gestures.stock;
    cradle.scale.set(mix(.99,chief?x:mix(.842,.904,wait),aim),
                     mix(.844,chief?z:mix(.872,.823,wait),aim),
                     mix(.824,chief?y:mix(.899,.755,wait),aim));
    const pull=mix(1,draw,aim);
    arrow.visible=chief?aim<.6||q[7]>=.5:loaded;
    for(let i=0;i<2;i++){
      rod(strings[i],[i?1.398:-1.398,-.857,.163],[0,mix(-.827,.438,pull),.257],1,up);
    }
    stock.scale.z=chief?1.:mix(.98,1,pull);
    arrow.scale.z=chief?1.:.966;
  }
}

/** Four-point green glints at each recruitment. */
export function createHireEffect(parent,departures){
  const g=new T.BufferGeometry();
  const P=[0,0,0],C=[1,1,.72];
  for(let k=0;k<8;k++){
    const a=k*pi/4,r=(k%2===0)?1:.282;
    P.push(r*Math.cos(a),r*Math.sin(a),0);
    C.push(.55,1,.27);
  }
  const idx=[];
  for(let k=0;k<8;k++)idx.push(0,1+k,1+(k+1)%8);
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));
  g.setAttribute('color',new T.Float32BufferAttribute(C,3));
  g.setIndex(idx);
  const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
  const stars=instanced(parent,g,m,40,'Hire confirmation');
  stars.renderOrder=15;
  const o=new T.Object3D();
  const axis=new T.Vector3(0,0,1);
  const q=new T.Quaternion();
  return function update(f,camera){
    let n=0;
    for(const t of departures){
      if(f<t-9||f>t+20)continue;
      for(let j=0;j<12;j++){
        const h=(f-t+9-(j*3)%10)/(11+(j*7)%10);
        if(h<0||h>=1)continue;
        const theta=2.375*j;
        const r=1.03+h*.78;
        const size=(.10+.18*((j*39)%71)/71)*Math.sin(h*pi);
        at(o,5.21+r*Math.cos(theta),20.76+r*Math.sin(theta),.37+((j*37)%83)/36+h*1.28);
        o.scale.setScalar(size);
        o.quaternion.copy(camera.quaternion).multiply(q.setFromAxisAngle(axis,h*2.05));
        o.updateMatrix();
        stars.setMatrixAt(n++,o.matrix);
      }
    }
    stars.count=n;stars.visible=n>0;stars.instanceMatrix.needsUpdate=true;
  }
}

export function createArrows(parent,library,paint){
  const capacity=200;
  const darts=instanced(parent,library.AirBolt,paint,capacity,'Flight • steel and blue');
  const trace=new T.BufferGeometry();
  const P=new Float32Array([
    1.09,.093,0, 1.09,-.093,0, 2.37,-.044,0, 2.37,.044,0
  ]);
  trace.setAttribute('position',new T.BufferAttribute(P,3));
  trace.setIndex([0,1,2,0,2,3]);
  const glow=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying float alpha;
      void main(){
        alpha=clamp((2.37-position.x)/1.28,0.,1.);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying float alpha;
      void main(){
        gl_FragColor=vec4(.88,.96,1.,.81*alpha);
        #include <colorspace_fragment>
      }`
  });
  const wakes=instanced(parent,trace,glow,capacity,'Flight • slipstream');
  const o=new T.Object3D();
  return function update(bolts){
    let n=0;
    for(const b of bolts){
      o.position.set(b.x,b.y,b.z);
      o.rotation.set(.094,b.yaw,0,'YXZ');o.updateMatrix();
      darts.setMatrixAt(n,o.matrix);
      o.rotation.set(0,b.yaw+pi/2,0);o.updateMatrix();
      wakes.setMatrixAt(n++,o.matrix);
    }
    for(const mesh of [darts,wakes]){mesh.visible=n>0;mesh.count=n;mesh.instanceMatrix.needsUpdate=true}
  }
}
