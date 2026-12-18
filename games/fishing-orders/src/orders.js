// 柜台上货、三轮车排队和最终货车。只有送达买家手里的盒子才产生收入。
import { Stack } from '../../waterfall-fishing-sushi/src/items.js';
import { play } from '../../../shared/playable/audio.js';
import { report } from '../../../shared/playable/platform.js';
import { lerp, clamp } from '../../../shared/playable/util.js';
import { T, L, advance } from './config.js';

function path(points) {
  const lengths=[0];
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i], [a,b]=points[i-1];
    lengths[i]=lengths[i-1]+Math.hypot(x-a,z-b);
  }
  const length=lengths[lengths.length-1];
  return {
    length, nearest(x,z){
      let k=0,min=Infinity;
      points.forEach(([a,b],i)=>{const d=Math.hypot(x-a,z-b);if(d<min){min=d;k=i;}});
      return lengths[k];
    },
    pos(s){
      let k=1;
      while(k<lengths.length-1 && s>lengths[k])k++;
      const p=points[k-1],q=points[k],f=clamp((s-lengths[k-1])/(lengths[k]-lengths[k-1]),0,1);
      return [lerp(p[0],q[0],f),lerp(p[1],q[1],f),Math.atan2(q[0]-p[0],q[1]-p[1])];
    }
  };
}

export function makeOrders(g,meta) {
  const road=path(meta.road), belt=path(meta.belt), stop=road.nearest(-10.65,.4);
  const counter=new Stack(()=>[-8,0,1.37],.18);
  // V72b flow.js 的三层斜货架，每层四格，每格三盒。物品池可绕局部 X 倾斜。
  counter.slot=i=>()=>{
    const cell=Math.floor(i/3),row=Math.floor(cell/4)%3;
    const [x,y,angle]=[[-.5,.2,.23],[-.1,.57,.35],[.35,.98,0]][row];
    return [-8+x,y+.18*(i%3+3*Math.floor(i/36)),1.37+(cell%4-1.5)*.5315,-Math.PI/2,angle];
  };
  function spawn(i) {
    const car={s:stop-2.78*i-1.4, leave:Infinity, count:0, loaded:0};
    car.p=road.pos(car.s);
    car.cargo=new Stack(()=>{
      const [x,z,a]=car.p;
      return [x-.52*Math.sin(a),.476,z-.52*Math.cos(a),a];
    },.158);
    return car;
  }
  const cars=Array.from({length:5},(_,i)=>spawn(i));
  Object.assign(g,{cars,counter,offers:0,shipped:0,trikePaid:0,truckLoaded:0,truckSent:0});
  let nextLoad=0,nextBelt=0,nextTruck=0;
  const onBelt=[];
  let inbound=0;
  function post(it) {
    it.scale=.58;
    const slot=counter.slot(counter.n+inbound++);
    it.goto(slot,.24,.68,()=>{inbound--;counter.put(it);});
    play('drop',{vol:.27,gap:.13});
  }
  // 进入履带或从主角背上离手时只算一次在途货值。
  g.deliver=it=>{g.shipped++;g.offers++;post(it);};
  function sendToTruck(t){
    if(t<nextTruck || g.truckSent>=T.truckCap || g.stock.n===0 || g.stock.items[g.stock.n-1].fly)return;
    const it=g.stock.pop(),i=g.truckSent++;
    it.scale=.81;
    const end=[L.truck[0]+(i%2-.5)*.64, .68+Math.floor(i/6)*.186,L.truck[1]-.56+(Math.floor(i/2)%3-1)*.65,0];
    it.goto(()=>end,.61,2.5,()=>{
      g.truckLoaded++;
      g.receive(end,T.price);
      play('drop',{vol:.26,gap:.07});
      if(g.truckLoaded===T.truckCap) {
        g.served++;report(2003);play('truck',{vol:.45});
      }
    });
    nextTruck=advance(nextTruck,t,.047);
  }
  function update(t,dt){
    const active=cars.find(c=>!Number.isFinite(c.leave));
    g.customer=active;
    let queue=0;
    for(const car of cars) {
      if(t>car.leave)car.s+=dt*6.4;
      else if(!Number.isFinite(car.leave)){
        const goal=stop-2.78*queue++;
        const prev=cars[cars.indexOf(car)-1];
        car.s=Math.min(goal,prev?prev.s-2.5:Infinity,car.s+dt*6.4);
      }
      car.p=road.pos(car.s);
    }
    if(cars[0].s>stop+8.4) {
      const car=cars.shift();
      for(const it of car.cargo.items)it.kill();
      const next=spawn(0);
      next.s=cars[cars.length-1].s-2.78;
      next.p=road.pos(next.s);
      cars.push(next);
    }
    if(g.unlocked.up300)sendToTruck(t);
    // 原脚本的弧形出餐带，使用源工程逐段等弧长采样。
    if(g.unlocked.belt2 && !g.unlocked.up300 && g.stock.n && t>=nextBelt && g.offers<28){
      const it=g.stock.pop();
      g.offers++;g.shipped++;
      const p=belt.pos(0);
      it.scale=.83;it.goto(()=>[p[0],.575,p[1],p[2]],.21,.38);
      onBelt.push({it,ts:t+.21});nextBelt=t+T.beltDt;
    }
    for(let i=onBelt.length-1;i>=0;i--){
      const {it,ts}=onBelt[i];
      if(t<ts)continue;
      const d=(t-ts)*4.9,p=belt.pos(d);
      if(d>=belt.length){onBelt.splice(i,1);post(it);}
      else it.stick(()=>[p[0],.575,p[1],p[2]]);
    }
    if(!active||active.s<stop-.04||active.count>=T.trikeCap||t<nextLoad||!counter.n)return;
    const it=counter.items[counter.n-1];
    if(it.fly)return;
    counter.pop(); it.scale=.68;
    active.count++;
    nextLoad=advance(nextLoad,t,T.orderDt);
    active.cargo.add(it,.22,.7,()=>{
      active.loaded++;g.offers--;g.trikePaid++;
      const [x,z]=active.p;
      g.receive([x,1.2,z],T.price);
      if(active.loaded===T.trikeCap) {
        active.leave=g.t+.24;g.served++;report(2003);play('served',{vol:.32});
      }
    });
  }
  return update;
}
