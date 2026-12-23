import {clamp,hash} from '../../../shared/playable/util.js';

// A slightly inset version of the lake contour, biased towards the fishing
// shore. Keep a margin beyond both sides of the portrait camera.
const cx=.15,cz=24.77,rx=8.43,rz=7.08,power=2.68;
const {sin,cos,abs,sqrt,PI}=Math;
const shape=(x,z)=>abs((x-cx)/rx)**power+abs((z-cz)/rz)**power;
const current=(x,z,t)=>.84*sin(.46*x+.22*z+t*.42)+.68*cos(.62*z-.21*x-t*.35);

export function createSchool(count,cut=0){
  const fish=[];
  let seed=1917;
  const random=()=>hash(++seed);
  for(let i=0;i<count;i++){
    let x=cx,z=cz,best=-1;
    // Prefer a free patch of water while keeping placement irregular.
    for(let j=0;j<36&&best<.78**2;j++){
      const u=cx+(2*random()-1)*rx,v=cz+(2*random()-1)*rz;
      if(shape(u,v)>.93)continue;
      let gap=Infinity;
      for(const o of fish)gap=Math.min(gap,(u-o.x)**2+(v-o.z)**2);
      if(gap>best){x=u;z=v;best=gap}
    }
    const yaw=PI/2+current(x,z,0)+(random()-.5)*.98+(random()<.35?PI:0);
    fish.push({x,z,yaw,dx:sin(yaw),dz:cos(yaw),phase:random()*2*PI,
      size:.51+.29*random(),speed:.79+.91*random(),depth:.38+.5*random(),
      rate:.80+.88*random(),bias:random()*2*PI,fx:0,fz:0});
  }
  let time=0;
  function step(dt,croc){
    for(const a of fish){a.fx=0;a.fz=0}
    for(let i=0;i<fish.length;i++){
      const a=fish[i];
      if(a.caught)continue;
      for(let j=0;j<i;j++){
        const b=fish[j],x=a.x-b.x,z=a.z-b.z;
        if(abs(x)>1.62||abs(z)>1.62||b.caught)continue;
        const d2=x*x+z*z;
        if(d2>1.62**2)continue;
        const d=sqrt(d2),push=(Math.max(0,.84-d)*5.3+.52*(1.62-d))/Math.max(d,.01);
        const align=.16*(1-d/1.62);
        a.fx+=x*push+b.dx*align;a.fz+=z*push+b.dz*align;
        b.fx+=-x*push+a.dx*align;b.fz+=-z*push+a.dz*align;
      }
    }
    for(const a of fish){
      if(a.caught)continue;
      const wave=time*a.rate+a.bias;
      const flow=PI/2+current(a.x,a.z,time);
      const turn=.68*sin(wave)+.41*cos(1.71*wave)+.36*sin(2*(flow-a.yaw));
      // Look ahead before turning at the bank. An inward bias prevents
      // swimmers from following the shoreline in a single file.
      const x=(a.x-cx)/rx,z=(a.z-cz)/rz;
      const nx=x*abs(x)**(power-2),nz=z*abs(z)**(power-2)*rx/rz;
      const shore=nx*x+nz*z*rz/rx;
      const edge=Math.max(0,shore-.50);
      const inward=edge*(4.6+4*Math.max(0,nx*a.dx+nz*a.dz))+15*Math.max(0,shore-.89);
      // Part the school around the predator without changing the catch count.
      if(croc){
        const dx=a.x-croc.x,dz=a.z-cut-croc.z,r2=dx*dx+dz*dz;
        if(r2<2.3**2){
          const push=(1-r2/2.3**2)*3.4;
          a.fx+=dx*push;a.fz+=dz*push;
        }
      }
      const fx=a.fx-nx*inward,fz=a.fz-nz*inward;
      const yawRate=clamp(turn+fx*a.dz-fz*a.dx,-3.35,3.35);
      a.yaw+=yawRate*dt;
      a.dx=sin(a.yaw);a.dz=cos(a.yaw);
      const speed=a.speed*(1+.20*sin(wave*1.57))*(1-.12*abs(yawRate));
      a.x+=dt*(speed*a.dx+.55*fx);
      a.z+=dt*(speed*a.dz+.55*fz);
      a.phase+=dt*(5.2+3.15*speed+.85*abs(yawRate));
    }
  }
  return (t,croc)=>{
    while(t-time>1e-6){
      const dt=Math.min(t-time,1/30);
      step(dt,croc);time+=dt;
    }
    return fish;
  };
}
