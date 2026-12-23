// Movement, flying inventory and payment common to the two winter markets.
import {moveManual} from './joystick.js';
import {walk,route} from './pathfinding.js';
import {clamp,dist,damp,hash,lerp,wrapA} from './util.js';
import {createWallet} from './wallet.js';
import {play} from './audio.js';
import {report} from './platform.js';

export const point=(p,y)=>[p[0],y,p[1]];
export function relative(h,forward,y,side=0){
  const s=Math.sin(h.heading),c=Math.cos(h.heading);
  return [h.p[0]+s*forward+c*side,y,h.p[1]+c*forward-s*side];
}
// Automatic turns only. Manual movement sets the heading on this frame.
export function face(yaw,target,dt,rate=18){
  const delta=wrapA(target-yaw)*(1-Math.exp(-rate*dt));
  return yaw+clamp(delta,-12*dt,12*dt);
}

// The planted sole recedes exactly one unit per unit travelled. The returning
// foot uses a cubic arc with matching velocity at toe-off and heel strike.
export function footfall(phase,side,stride){
  const a=wrapA(phase+(side<0?Math.PI:0));
  const span=2.04, u=a/span;
  if(Math.abs(u)>=1)return {z:(Math.sign(a)*Math.PI-a)/stride,lift:0,pitch:0};
  const k=Math.PI/(2*span);
  const lift=(1-u*u)**2;
  return {z:a*(k*(3-u*u)-1)/stride,lift:lift*(1-.65*u),pitch:lift*(.54-1.26*u)};
}

export function market(T,steps,spawn,billSlot){
  const hero={p:spawn.slice(),heading:0,run:0,phase:0,actT:-100,waitT:-100,wait:false,path:[]};
  const m=hero.motion={pace:0,drive:0,turn:0,hold:0,weight:0,reach:0,dip:0,lift:0,sway:0};
  const input={active:true,vx:0,vz:0};
  const G={hero,t:0,served:0,endAt:Infinity,ended:false,step:0,due:steps[0].price,
    unlocked:{},flights:[],target:null,spent:0,income:0,paidAt:-1};
  const act=()=>{hero.actT=G.t};
  const busy=t=>t-hero.actT<T.busyGap || (hero.wait&&t-hero.waitT<T.busyWait);
  function wait(v){
    if(v&&!hero.wait)hero.waitT=G.t;
    hero.wait=!!v;
  }
  let note=0;
  function item(kind,p,pop=false){
    return {kind,p:[...p],kill(){this.dead=true},goto(to,duration,height,done){
      // Only incoming notes scatter. The same mesh can later pay for a tile.
      if(pop){
        const n=note++;
        this.angle=n*2.4;this.spin=hash(n)*5-2.5;
        duration+=.19+.08*hash(n+1);
        height=T.cashArc*(.72+.48*hash(n+2));
        pop=false;
      }else this.spin=0;
      Object.assign(this,{to,start:this.p.slice(),duration,height,done,age:0});
      G.flights.push(this);
      return this;
    }};
  }
  function fly(kind,p,to,duration,height,done){
    return item(kind,p).goto(typeof to==='function'?to:()=>to,duration,height,done);
  }
  const bills={items:[],get n(){return this.items.length},slot:i=>()=>billSlot(hero,i),
    put(o){this.items.push(o)},pop(){return this.items.pop()}};
  hero.cash=createWallet(bills,T.billDisplay,(p,opts)=>item('bill',p,opts.pop),()=>{
    act();play('coin',{vol:.67,gap:.07});
  });
  function serve(kind,from,flight,height,hold,count,done){
    const guest=G.queue.reserve(G.t+flight);
    const food=fly(kind,from,guest.to,flight,height,o=>{
      guest.pay(G.t,o.p);
      G.lastSale=G.t;G.income+=count;
      hero.cash.receive(o.p,count);
      done();
    });
    food.hold=hold;
  }
  function tick(t,dt){
    G.t=t;
    G.queue.update(t);
    for(let i=G.flights.length-1;i>=0;i--){
      const o=G.flights[i],u=Math.min(1,(o.age+=dt)/o.duration);
      const dst=o.to();
      const travel=o.spin?u*u:u;
      for(let j=0;j<3;j++)o.p[j]=lerp(o.start[j],dst[j],travel);
      if(o.spin){
        const spread=4*u*(1-u)*T.cashArc*.42;
        o.p[0]+=spread*Math.cos(o.angle);o.p[2]+=spread*Math.sin(o.angle);
      }
      o.p[1]+=4*u*(1-u)*o.height;
      if(o.age>=o.duration+(o.hold||0)){G.flights.splice(i,1);o.done?.(o)}
    }
  }
  // Pose only. Input, inventory and all of the interaction tests use the live state.
  // Move the hands before the first item lands, then let the elbows take its weight.
  function animate(dt,holding,extend){
    const h=hero;
    const yaw=wrapA(h.heading-(m.heading??h.heading));
    m.heading=h.heading;
    m.turn=damp(m.turn,clamp(yaw/(dt*9),-1,1),13,dt);
    m.pace=damp(m.pace,h.run,21,dt);
    m.drive=damp(m.drive,m.pace,12,dt);
    m.hold=damp(m.hold,+!!holding,holding?23:14,dt);
    m.weight=damp(m.weight,m.hold,11,dt);
    m.reach=damp(m.reach,extend,extend>m.reach?19:12,dt);
    m.dip=Math.max(0,m.drive-m.pace)+.85*Math.max(0,m.hold-m.weight);
    m.lift=m.pace*(.15+.85*Math.sin(h.phase-.16)**2)-m.dip;
    m.sway=m.pace*Math.sin(h.phase-.4)-m.turn;
    bills.items.forEach((o,i)=>o.p=billSlot(h,i));
  }
  function pay(near,dt,complete){
    const k=steps[G.step];
    if(!k||!near){G.payTime=0;return}
    G.payTime=(G.payTime||0)-dt;
    if(!hero.cash.n){G.payTime=0;return}
    while(G.payTime<=0&&hero.cash.n&&G.due>0){
      G.payTime+=T.payGap;
      hero.cash.pop().goto(()=>point(k.p,.12),.2,.55,o=>o.kill());
      G.spent++;G.due--;G.paidAt=G.t;act();play('pay',{gap:.055,vol:.66});
    }
    if(G.due)return;
    G.unlocked[k.kind]=G.t;
    console.log('[flow] unlock '+k.kind+' t='+G.t.toFixed(2));
    report(Math.min(1010,1008+G.step));report(2010+G.step);
    play('unlock');G.step++;G.due=steps[G.step]?.price||0;
    if(G.step===steps.length)G.endAt=G.t+T.endAfter;
    complete(k);
  }
  function move(dt,auto,target,blocks,area){
    G.target=target;
    const h=hero,base=h.p.slice();
    h.path=target?route(h.p,target.p,blocks,area):[];
    if(!auto)moveManual(h,input,T.speed,dt,(h,x,z,d)=>walk(h.p,x*d,z*d,blocks,area));
    else if(h.path.length){
      const q=h.path[0],r=dist(h.p,q);
      if(r>(h.path.length>1?.001:target.stop??.07)){
        const dx=q[0]-h.p[0],dz=q[1]-h.p[1],f=Math.min(1,T.speed*dt/r);
        h.heading=face(h.heading,Math.atan2(dx,dz),dt,21);
        walk(h.p,dx*f,dz*f,blocks,area);
      }
    }
    const distance=dist(base,h.p);
    h.run=Math.min(1,distance/(T.speed*dt));
    h.phase+=distance*T.stride;
  }
  return {G,hero,input,bills,act,busy,wait,fly,serve,pay,move,tick,animate};
}
