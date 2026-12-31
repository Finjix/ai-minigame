import { createWallet } from '../../../shared/playable/wallet.js';
import { L,T,clamp } from './config.js';
import { workshopSlots } from './sites.js';

const yaw = 25*Math.PI/180;
const C = Math.cos(yaw), S = Math.sin(yaw);
export const workshop = (u,v,y=0) => [L.hearth[0]+u*C+v*S,y,L.hearth[1]-u*S+v*C];
export const kindOf = {store:'raw',west:'raw',grill:'cooked',counter:'cooked',raw:'raw',cooked:'cooked'};
const floors = {};
for (const id of ['store','grill','counter','west']) {
  const q = workshopSlots[id==='west'?'store':id];
  floors[id] = q.order.map(j=>{
    const u = j%q.cols*q.dx, v = Math.floor(j/q.cols)*q.dz;
    if (id!=='west') return workshop(q.x+u,q.z+v,q.floor);
    const a = 71.65*Math.PI/180;
    return [-332.2+(u-28)*Math.cos(a)+(v-46)*Math.sin(a),q.floor,
      -647.9-(u-28)*Math.sin(a)+(v-46)*Math.cos(a)];
  });
}
export function slot(id,n) {
  const cells = floors[id], [x,y,z] = cells[n%cells.length];
  return [x,y+Math.floor(n/cells.length)*13.08,z];
}
// 只在实际落货的底层格阻挡移动。
export function blocks(stock,x,z) {
  for (const id of ['store','west','grill']) {
    const cells = floors[id], count = Math.min(stock[id],cells.length);
    for (let i=0;i<count;i++) {
      const p=cells[i];
      if ((x-p[0])**2+(z-p[2])**2 < (id==='grill'?65:39)**2) return true;
    }
  }
  return false;
}
export function packPoint(h,kind,n) {
  const both = h.raw>0 && h.cooked>0;
  const side = both ? (kind==='raw'?-28:kind==='cooked'?28:0) : 0;
  const back = kind==='cash' ? (h.raw+h.cooked ? 87 : 42) : 45;
  const c=Math.cos(h.heading),s=Math.sin(h.heading);
  let x=h.p[0]-s*back+c*side,z=h.p[1]-c*back-s*side;
  // 背两摞时钞票在最外侧，背对炉子也要给捆钞留出半个宽度。
  const dx=x-L.hearth[0],dz=z-L.hearth[1],r=Math.hypot(dx,dz);
  const clearance=h.carryClearance??122;
  if(r<clearance && r>0) {x+=dx*(clearance/r-1);z+=dz*(clearance/r-1);}
  return [x,42+n*T.stepHeight[kind]+(h.jolt||0),z];
}
function place(list,kind,p,count=1,angle=0,roll=0) {
  if(count) list.push({kind,count,x:p[0],y:p[1],z:p[2],yaw:angle,roll});
}
// 猎场里的每一块肉都是实物。先铺满一层再堆下一层，收取时从顶层开始。
// 满背时普通肉单独落在外围，给击败奖励留出中间的位置。
function shoreSlot(j,along) {
  const across=j%2?-40:-92;
  return [-575.8+.939693*across+.34202*along,-375.7+.34202*across-.939693*along];
}
const iceEdge=[[-1028,365],[-1008,285],[-948,255],[-888,245],[-888,675],[-828,655]];
export function dropSurplus(g,i,count) {
  const {loot}=g.battles[i],[x,z]=L.zones[i].at;
  const columns=[21,15,4,iceEdge.length][i],duration=.34;
  for(let k=0;k<count;k++){
    const j=loot.length%columns,row=Math.floor(loot.length/columns);
    const a=(i===0?j+2:j)*Math.PI/12;
    const [u,v]=i===2?shoreSlot(j,j<2?-103:-154):i===3?iceEdge[j]:[x+232*Math.cos(a),z+232*Math.sin(a)];
    loot.push({p:[u,6+row*T.stepHeight.raw,v],yaw:.15*Math.sin(j),
      arc:78,spread:21,angle:j*2.4,delay:k*.014,start:g.time,duration,landAt:g.time+duration});
  }
  g.yielded+=count;
}
export function spill(g,i) {
  const z=L.zones[i],b=g.battles[i];
  const [x,y]=z.at;
  // 最后一场保留完整的抛落和落地，不延长试玩的结束计时。
  b.lootDelay=Math.min(T.lootDelay,Math.max(.48,g.endAt-g.time-.08));
  for(let k=0;k<z.loot;k++){
    const columns=i===2?10:24,j=k%columns,row=Math.floor(k/columns);
    const a=(j<8?j*2+.5:j-8)*Math.PI/8;
    const r=(j<8?86:176)+6*Math.cos(j*5.3);
    let u=x+r*Math.cos(a),v=y+r*Math.sin(a);
    if(i===1)v=y+(v-y)*.8+24;
    if(i===2)[u,v]=shoreSlot(j,Math.floor(j/2)*51-52);
    if(i===3){u=x+108+(u-x)*.74;v=y-79+(v-y)*.84;}
    const p=[u,6+row*T.stepHeight.raw,v];
    b.loot.push({p,yaw:i===2?.35:.29*Math.sin(j*7.6)+.08*row,
      arc:130+((k*73)%216),delay:.055+.035*row+.012*(j%5),angle:k*2.39996,
      start:g.time,duration:b.lootDelay,landAt:g.time+b.lootDelay});
  }
  g.yielded+=z.loot;
}
function drawLoot(list,b,z,t) {
  if(!b.loot.length)return;
  const [x,y]=z.at;
  for(const {p,yaw,arc,spread,delay,angle,start,duration} of b.loot){
    const dt=(t-start)*T.lootDelay/duration-delay;
    if(dt<0)continue;
    if(dt>=.60){place(list,'raw',p,1,yaw);continue;}
    const k=clamp(dt/.48),lift=4*k*(1-k);
    const bounce=dt>.48?15*Math.sin(Math.PI*(dt-.48)/.12):0;
    const side=lift*(spread??(79+.39*arc));
    const pos=[x+(p[0]-x)*k+side*Math.cos(angle),
      78*(1-k)+p[1]*k+lift*arc+bounce,
      y+(p[2]-y)*k+side*Math.sin(angle)];
    place(list,'raw',pos,1,yaw+(1-k)*(3+2*Math.cos(angle)),lift*Math.sin(angle)*1.15);
  }
}

export function createCargo(g,play) {
  const {hero:h,stock,incoming,flights} = g;
  function item(kind,from,opts={}) {
    return {
      kind,p:from,ry:opts.ry||0,kill(){this.dead=true;},
      goto(to,duration,arc,arrive,delay=0) {
        this.t=g.time+delay;
        this.from=this.p;
        this.to=to;
        this.arc=arc;
        this.duration=duration;
        this.arrive=arrive;
        flights.push(this);
      }
    };
  }
  const stack = {
    items:[], get n(){return this.items.length;},
    slot:i=>()=>packPoint(h,'cash',i),
    put(v){this.items.push(v);},
    pop(){
      const v=this.items.pop();
      v.p=packPoint(h,'cash',this.n);
      v.ry=h.heading;
      return v;
    }
  };
  h.cash=createWallet(stack,T.billDisplay,(p,opts)=>item('cash',opts.pop?p:packPoint(h,'cash',stack.n-1),opts),()=>{
    play('coin',{vol:.42,gap:.055});
    if(h.wait==='cash')h.actT=g.time;
  });

  // 已预订的落点计入容量，飞行中只算一次。设备接收原料后仍要保留成品落点，直到出货。
  function size(id) { return (id in stock?stock[id]:h[id])+incoming[id]; }
  function transfer(kind,from,id,duration,arc,delay=0,via=null) {
    const held = id==='raw'||id==='cooked';
    const v = item(kind,from);
    v.dest=id;
    v.via=via;
    incoming[id]++;
    v.goto(()=>held ? packPoint(h,id,h[id]) : slot(id,stock[id]),duration,arc,()=>{
      incoming[id]--;
      if(held) { h[id]++; h.actT=g.time; play('pickup',{vol:.28,gap:.08}); }
      else stock[id]++;
    },delay);
    return v;
  }
  function cook(from,via,delay=0) {
    const station=g.station;
    const dest=station?.inlet??workshop(0,0,222);
    incoming.grill++;
    const v=item('raw',from);
    v.dest='grill';
    v.via=via;
    v.goto(()=>dest,via? .26+via.duration+.28 : .32,via?51:123,()=>{
      if(station){station.feed();return;}
      incoming.grill--;
      transfer('cooked',workshop(0,117,35),'grill',.21,22);
      g.flare=g.time;
      play('pop',{vol:.2,gap:.09,rate:.9});
    },delay);
  }
  function belt(raw) {
    const src=raw?'store':'grill';
    const a=raw?workshop(434,-12,23):workshop(-1,234,23);
    const b=raw?(g.station?.beltEnd??workshop(123,-12,23)):workshop(-1,459,23);
    const via={a,b,duration:Math.hypot(a[0]-b[0],a[2]-b[2])/T.beltSpeed};
    const p=slot(src,--stock[src]);
    if(raw) cook(p,via);
    else transfer('cooked',p,'counter',.26+via.duration+.18,40,0,via);
  }
  function sendBill(x,z) {
    h.cash.pop().goto(()=>[x,4,z],.16,40,v=>v.kill());
  }
  // 每份损失沿用对应的真实模型，从背包顶层向击退方向散开。优先掉生肉。
  function dropMeat(count,dir) {
    for(let i=0;i<count;i++){
      const kind=h.raw?'raw':'cooked';
      const v=item(kind,packPoint(h,kind,h[kind]-1));
      h[kind]--;
      const spread=count===1 ? .5 : i/(count-1);
      const a=Math.atan2(dir[0],dir[1])+(spread-.5)*2.62;
      const r=159+31*(i%3);
      const target=[h.p[0]+r*Math.sin(a),8,h.p[1]+r*Math.cos(a)];
      v.lost=true;
      v.goto(()=>target,.49+.035*(i%4),91+32*(i%3),b=>b.kill());
    }
  }
  function serve(n) {
    g.serving++;
    const v=item('cooked',slot('counter',--stock.counter));
    v.goto(()=>[151,73+13*n,434],.155,31,()=>{
      g.serving--;
      g.sold++;
      g.order++;
      // 每笔按本单进度取整，兼容各版商品单价。
      const bills=(g.revenue??T.revenue)/T.bill/T.order;
      const count=Math.floor(bills*g.order)-Math.floor(bills*(g.order-1));
      h.cash.receive(L.cash,count);
      g.income+=count*T.bill;
      if (g.order===T.order) {
        g.order=0;
        g.served++;
        g.lastSale=g.time;
        g.exits.push(g.time);
        play('served',{vol:.34});
      }
    });
  }
  function update(t) {
    // 回调产生的新物品下一步才推进。按发射顺序接货和结账。
    let keep=0;
    const count=flights.length;
    for(let i=0;i<count;i++){
      const v=flights[i], age=t-v.t;
      if(v.dead)continue;
      if(age>=v.duration) {v.arrive(v);continue;}
      flights[keep++]=v;
      if(age<0)continue;
      let a=v.from,b=v.to(),k=clamp(age/v.duration),height=v.arc;
      if(v.via) {
        const via=v.via;
        if(age<.26){ b=via.a;k=age/.26; }
        else if(age<via.duration+.26){
          a=via.a;b=via.b;k=(age-.26)/via.duration;height=0;
        } else {a=via.b;k=(age-.26-via.duration)/(v.duration-.26-via.duration);}
        v.ry=yaw;
      } else if(v.kind==='cash') {
        // 钱包弧高以米给出，营地用场景单位。
        if(v.arc<2)height=v.arc*100;
        v.ry=h.heading+Math.PI*(1-k);
      } else v.ry=v.lost?k*7:h.heading*k;
      // 先举高再把肉投进炉口，水平运动滞后于抬升，避开外沿。
      if(v.kind==='raw' && v.dest==='grill' && (!v.via || a===v.via.b)){
        if(g.station?.path){v.p=g.station.path(a,b,k);continue;}
        height=128;
        const y=a[1]+k*(b[1]-a[1])+4*k*(1-k)*height;
        const s=clamp((k-.4)/.42),u=s*s*(3-2*s);
        v.p=[a[0]+u*(b[0]-a[0]),y,a[2]+u*(b[2]-a[2])];
        continue;
      }
      v.roll=v.lost?Math.sin(k*Math.PI*2)*.94:v.via?0:Math.sin(k*Math.PI)*.35;
      if(v.kind==='cooked'&&v.dest==='grill'&&g.station){
        g.station.discharge(v,a,b,k);
        continue;
      }
      v.p=[a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])+4*k*(1-k)*height,a[2]+k*(b[2]-a[2])];
    }
    for(let i=count;i<flights.length;i++)flights[keep++]=flights[i];
    flights.length=keep;
  }
  function draw() {
    const list=[];
    for(const id of ['raw','cooked','cash']) {
      place(list,id,packPoint(h,id,0),id==='cash'?stack.n:h[id],h.heading);
    }
    for(let i=0;i<g.battles.length;i++)drawLoot(list,g.battles[i],L.zones[i],g.time);
    for(let k=0;k<stock.west;k++) place(list,'raw',slot('west',k),1,1.25);
    for(const v of flights) if(v.t<=g.time){
      place(list,v.kind,v.p,1,v.ry,v.roll);
      if(v.lost)list[list.length-1].scale=1.25*clamp((v.t+v.duration-g.time)*8);
    }
    // 队首收齐后吃完离场，下一位顾客重新点餐。
    place(list,'cooked',L.cash,g.order,yaw);
    return list;
  }
  return {size,transfer,cook,belt,serve,sendBill,dropMeat,update,draw};
}
export function exitPoint(age) {
  const k=clamp(age/.108),r=Math.max(0,age-.108);
  return [159-93*k+157*r,464+55*k+344*r];
}
