import {T,inlet,outlet,belts,steps,area,blocks,raw,chop,plate,dock,counter,floor} from './config.js';
import {market,relative,face} from '../../../shared/playable/market.js';
import {marketQueue} from '../../../shared/playable/market-queue.js';
import {dist,clamp,hash,lerp,smooth,wrapA} from '../../../shared/playable/util.js';
import {play} from '../../../shared/playable/audio.js';
import {report} from '../../../shared/playable/platform.js';

export const engine=market(T,steps,[1.57,-13.42],(h,i)=>relative(h,-1.42,floor(...h.p)+1.03+i*.403+.10*h.motion.lift,.04*h.motion.sway));
export const {G,hero:h,input,busy}=engine;
export const state=()=>G;
export const customerX=(col,row)=>8.63+col*1.17+.46*(1-Math.abs(row%2-1));
export const railAt=x=>26.55-2.56*Math.max(0,Math.cos((x-17.57)*Math.PI/20.05));
G.queue=marketQueue(3,10,col=>Math.ceil((T.customers-col)/16),(col,row)=>{
  const x=customerX(col,row);
  return [x,2.88,-railAt(x)-.15-row*.99];
});
h.heading=-Math.PI*.725;h.shotAt=-20;
Object.assign(h.motion,{aim:1,upper:-2.24});
const shoal=Array.from({length:T.school},(_,i)=>({
  id:i,lane:i%T.lanes,z:1-i*T.spacing/T.lanes,life:0,hit:-10,caught:false
}));
function spawn(f){
  const index=f.id+f.life++*T.school;
  f.big=hash(index+8)>.73;
  f.hp=f.big?22:15;
  f.caught=false;
  f.speed=T.swimSpeed*(.94+.041*f.lane);
  f.x=f.center=-2.48-f.lane*3.13+.59*(hash(index*3)-.5);
  f.hit=-100;
}
shoal.forEach(f=>spawn(f));
Object.assign(G,{shoal,cargo:[],bolts:[],shots:0,volleys:0,kills:0,hits:0,crew:[],raw:0,fish:0,lifting:0,drawAt:0,plating:0,food:0,tray:0,plateFlight:0,
  rawFlight:0,feeding:0,cut:0,portions:0,selling:0,lastSale:-20,cutAt:-20,nextShot:0,
  sellTime:0,loadTime:0,feedTime:0,readyAt:0,recruit:[],passAt:-10,boardAt:Infinity});
const near=(p,r)=>dist(h.p,p)<r;
const pier=()=>h.p[0]<4.85&&h.p[1]<-.25&&h.p[1]>-18.96;
const cash=()=>h.cash.n+h.cash.pending;
const covered=()=>cash()+G.selling>=G.due;
const board=[17.71,1.95,-10.08];
export const stack=i=>[8.18+1.66*(i%2),.41+Math.floor(i/2)*1.23,-10.31];
export const dish=i=>[15.89+i%3*1.67,.11+Math.floor(i/3)*.47,-15.63];
function carriedSlot(distance,height,i){
  const m=h.motion;
  return relative(h,distance+.22*m.reach,height+.115*m.lift+.18*m.reach,.052*m.sway-.007*i*m.turn);
}
export const catchSlot=i=>carriedSlot(1.66,1.87+i*1.22,i);
export const hands=i=>carriedSlot(1.56,1.77+i*.47,i);
const landing=(n)=>[15.96+n%3*1.66,1.82,-22.87];
const target=()=>{
  const k=steps[G.step];
  if(!k)return null;
  if(G.fish||G.lifting)return {kind:'chop',p:chop};
  if(G.tray||G.plateFlight)return {kind:'serve',p:counter};
  if(covered()||G.unlocked.dispatch||G.paying&&cash())return {kind:'tile',p:k.p};
  if(G.food||G.portions||G.plating||G.feeding||G.unlocked.feeder)return {kind:'plate',p:plate};
  if(G.raw||G.rawFlight||G.crew.length)return {kind:'cut',p:raw};
  return {kind:'fish',p:dock};
};
function fire(a,t){
  const [x,z]=a.p;
  const aim=Math.sin(t*4.6)*.082;
  for(const offset of T.spread){
    const angle=offset*Math.PI/180+aim;
    G.bolts.push({x:x-1.63,z,vx:-Math.cos(angle)*42,vz:Math.sin(angle)*42,
      yaw:angle-Math.PI/2,age:0,y:1.48,damage:a===h?1:T.crewDamage});
  }
  G.shots+=T.spread.length;G.volleys++;
  a.shotAt=t;
  play('arrow',{gap:.093,rate:1.35,vol:.41});report(2021);
}
function hit(f,t,damage){
  f.hit=t;G.hits++;
  if(G.raw+G.rawFlight>=T.maxStock)return;
  f.hp-=damage;
  if(f.hp>0)return;
  const from=[f.x,.31,f.z];
  G.kills++;play('fish',{gap:.17,vol:.59});report(2022);
  // Leave a gap in the lane. Only the upstream inlet can supply another fish.
  f.caught=true;
  const index=G.raw+G.rawFlight++;
  engine.fly('fish',from,()=>stack(Math.min(G.raw,index)),.57,4.17,()=>{
    G.rawFlight--;G.raw++;play('drop',{vol:.54});
    if(near(raw,3))engine.act();
  });
}
function shooting(t,dt){
  for(const f of shoal){
    f.z+=dt*f.speed*(1+.069*G.crew.length);
    if(f.z>outlet){f.z=inlet+(f.z-outlet);spawn(f)}
    f.x=f.center+.42*Math.sin(f.id*23.7+t*1.27);
  }
  const need=!G.crew.length&&G.raw+G.rawFlight<4;
  G.aim=pier()&&!G.tray&&!G.fish&&!G.lifting&&(!G.auto||need);
  if(G.aim){
    if(!h.run)h.heading=face(h.heading,-2.24,dt,19);
    if(G.started&&t+1e-7>=G.nextShot){
      fire(h,t);
      G.nextShot=Math.max(t-dt,G.nextShot)+T.volley;
    }
  }else G.nextShot=t;
  for(const a of G.crew){
    const u=clamp((t-a.begin)/a.duration,0,1);
    const x=a.p[0],z=a.p[1];
    a.p[0]=5.21+(1.05-5.21)*Math.min(1,u*1.52);a.p[1]=-20.76+(20.76-a.z)*u;
    a.travel+=Math.hypot(a.p[0]-x,a.p[1]-z);
    if(u===1&&t>=a.nextShot){
      fire(a,t);a.nextShot=Math.max(t-dt,a.nextShot)+T.volley;
    }
  }
  G.bolts=G.bolts.filter(b=>{
    const prev=b.x;
    b.x+=b.vx*dt;b.z+=b.vz*dt;b.age+=dt;b.y=Math.max(.23,1.48-b.age*4.6);
    if(b.x< -15||b.z>2.5||b.z< -26)return false;
    for(const f of shoal){
      // Swept intersection avoids tunneling at the 24 Hz step.
      const radius=f.big?1.05:.75;
      if(f.caught||f.z>1.25||f.x< b.x-radius||f.x>prev+radius)continue;
      const z=b.z+(f.x-b.x)*b.vz/b.vx;
      if(Math.abs(z-f.z)>(f.big?2.94:1.96))continue;
      hit(f,t,b.damage);return false;
    }
    return true;
  });
}
// Each piece is reserved once. Its route has a short load, a straight ride
// in contact with the moving cleats, and a separate transfer off the end.
function transport(key,column,finish,layer,done){
  const b=belts[key],fish=key==='feeder';
  const start=fish?stack(column):dish(column);
  const rise=fish?.26:.195,ride=(b.drop-b.load)/b.speed,exit=rise;
  if(fish)G.boardAt=G.t+rise+ride+exit;
  G.cargo.push({key,column,start,finish,done,layer,at:G.t,rise,ride,exit,p:start.slice(),on:0});
}
function advanceCargo(t){
  for(let j=G.cargo.length-1;j>=0;j--){
    const o=G.cargo[j],b=belts[o.key],a=t-o.at-o.rise;
    if(a>=o.ride+o.exit){
      G.cargo.splice(j,1);o.done();continue;
    }
    const d=b.load+b.speed*clamp(a,0,o.ride);
    const x=b.x+b.dx*d,z=b.z+b.dz*d,y=o.key==='feeder'?.694:.40+.47*o.layer;
    const target=a<0?o.start:o.finish;
    const f=a<0?smooth(-a/o.rise):smooth((a-o.ride)/o.exit);
    o.on=1-f;
    o.p[0]=lerp(x,target[0],f);
    o.p[1]=lerp(y,target[1],f)+4*f*(1-f)*(a<0?.24:1.04);
    o.p[2]=lerp(z,target[2],f);
  }
}
function ship(hand,layer){
  const n=G.served+G.selling,at=landing(n);
  G.selling++;
  const deliver=()=>{
    engine.serve('dish',at,.29,2,.095,1,()=>{
      G.selling--;G.served++;play('sell',{gap:.092,vol:.67});report(2023);
    });
  };
  if(hand){G.passAt=G.t;engine.fly('dish',hand,at,.18,1.4,deliver)}
  else transport('dispatch',--G.food%3,at,layer,deliver);
}
function processFish(t,dt){
  const haveBelt=G.unlocked.feeder,haveShop=G.unlocked.dispatch;
  const manual=near(chop,1.96);
  const remaining=T.maxFood-G.food-G.portions-G.plating-G.feeding*5;
  const limit=G.auto?Math.min(5,Math.ceil((G.due-cash()-G.selling)/5)):5;
  const atStack=near(raw,1.77)||near([8.98,-10.31],2.77);
  if(atStack&&(!G.auto||near(raw,1.73)&&G.target?.kind==='cut')&&!haveBelt&&G.raw&&!G.tray&&!G.plateFlight&&G.fish+G.lifting<limit&&
    t>=G.drawAt&&remaining>=5*(G.fish+G.lifting+1)){
    G.drawAt=t+.102;
    const j=G.fish+G.lifting++;
    engine.fly('pickup',stack(--G.raw),()=>catchSlot(j),.17,1.32,()=>{
      G.lifting--;G.fish++;engine.act();play('pickup',{vol:.65});
    });
    engine.act();
  }
  const carried=manual&&G.fish&&!G.lifting;
  if((carried||haveBelt&&G.raw)&&t>=G.feedTime&&remaining>=5){
    G.feedTime=t+(haveBelt?belts.feeder.gap:.51);G.feeding++;
    // Automatic feed draws from the foot of each column at belt height.
    const cut=()=>{
      G.feeding--;G.cut++;G.cutAt=G.t;G.portions+=5;play('chop',{vol:.65});
    };
    if(carried){
      G.passAt=t;G.boardAt=t+.31;
      engine.fly('fish',catchSlot(--G.fish),board,.31,1.07,cut);
    }
    else transport('feeder',--G.raw%2,board,0,cut);
    if(manual)engine.act();
  }
  if(G.portions&&t>=G.readyAt&&t-G.cutAt>.092){
    G.portions--;G.readyAt=t+.086;
    const index=G.food+G.plating++;
    engine.fly('slice',board,()=>dish(Math.min(G.food,index)),.23,1.28,()=>{G.plating--;G.food++});
    play('cut',{gap:.132,vol:.47});
  }
  const pickup=(near(plate,1.82)||near([17.45,-15.55],2.86))&&!haveShop&&!G.fish&&!G.lifting;
  const goal=Math.min(T.carry,Math.max(0,G.due-cash()-G.selling));
  const want=G.auto?goal:T.carry;
  if(pickup&&t>=G.loadTime&&G.food&&G.tray+G.plateFlight<want&&(!G.auto||G.target?.kind==='plate')){
    G.loadTime=t+.064;
    const p=dish(--G.food),idx=G.tray+G.plateFlight++;
    engine.fly('dish',p,()=>hands(Math.min(idx,G.tray)),.184,1.53,()=>{
      G.plateFlight--;G.tray++;engine.act();play('pickup',{gap:.086,vol:.56});
    });
    engine.act();
  }
  if(near(counter,2.11)&&G.tray&&!G.plateFlight){
    G.sellTime-=dt;
    while(G.sellTime<=0&&G.tray){
      G.sellTime+=.049;ship(hands(--G.tray));engine.act();
    }
  }else if(haveShop&&G.food){
    G.sellTime-=dt;
    if(G.sellTime<=0){
      G.sellTime+=belts.dispatch.gap;
      for(let row=0;row<2&&G.food;row++)ship(null,row);
    }
  }else G.sellTime=0;
}
function unlock(k){
  G.paying=false;
  if(k.kind==='feeder')G.feedTime=G.t+.04;
  if(k.kind!=='pair'&&k.kind!=='squad')return;
  const n=k.kind==='pair'?2:4;
  for(let j=0;j<n;j++){
    const id=5-G.crew.length,begin=G.t+j*.53,duration=.61+.16*(5-id);
    G.crew.push({p:[5.21,-20.76],begin,duration,travel:0,z:2.24+2.856*id,nextShot:begin+duration,shotAt:-1});
    G.recruit.push(begin*60);
  }
}
export function update(t,dt,auto){
  G.auto=auto;engine.tick(t,dt);advanceCargo(t);
  if(auto||input.vx||input.vz)G.started=true;
  let goal=target();
  const atDock=pier()&&!G.crew.length&&G.raw+G.rawFlight<4&&!G.fish&&!G.lifting&&!G.tray&&!G.food&&!G.portions&&!covered();
  const filling=near(plate,1.82)&&!G.fish&&!G.lifting&&!G.unlocked.dispatch&&G.tray+G.plateFlight<Math.min(T.carry,G.due-cash()-G.selling)&&
    (G.food||G.plating||G.portions||G.feeding||G.unlocked.feeder);
  if(atDock&&G.started)goal={kind:'fish',p:dock};
  if(filling)goal={kind:'plate',p:plate};
  if(near(raw,1.77)&&!G.unlocked.feeder&&!G.tray&&!covered()&&
    (G.raw||G.rawFlight)&&G.fish+G.lifting<Math.min(5,Math.ceil((G.due-cash()-G.selling)/5))&&
    G.food+G.plating+G.portions+5*(G.feeding+G.fish+G.lifting)<T.maxFood-4)goal={kind:'cut',p:raw};
  const terrain=[...area];
  if(!G.unlocked.gate)terrain[1]=27.5;
  const barriers=blocks.slice();
  if(G.raw)barriers.push([6.87,11.14,-13.18,-7.53]);
  if(G.food)barriers.push([14.59,20.43,-17.11,-14.02]);
  engine.move(dt,auto,goal,barriers,terrain);
  if(!h.run&&G.fish&&near(chop,1.96))h.heading=face(h.heading,Math.PI/2,dt,14);
  shooting(t,dt);processFish(t,dt);
  const k=steps[G.step];
  const atTile=k&&near(k.p,1.68);
  if(atTile&&h.cash.n&&!G.fish&&!G.lifting&&(!auto||goal?.kind==='tile'))G.paying=true;
  engine.pay(atTile&&!G.fish&&!G.lifting&&(!auto||goal?.kind==='tile'),dt,unlock);
  engine.wait(atDock||filling||manualWait()||near(raw,2.15)&&(G.rawFlight||G.feeding||G.crew.length)||
    near(counter,2.11)&&(G.selling||h.cash.pending)||atTile&&h.cash.pending);
  const lifting=G.plateFlight||G.lifting,pass=t-G.passAt<.11;
  engine.animate(dt,pass||lifting||G.tray||G.fish,pass?1:lifting?.56:0);
  // Keep the upper body aimed across the river while the feet follow the stick.
  const m=h.motion;
  m.aim=clamp(m.aim+(G.aim?1:-1)*dt/.235,0,1);
  const yaw=G.aim?-2.24:h.heading;
  m.upper=m.aim||G.aim?m.upper+clamp(wrapA(yaw-m.upper),-14*dt,14*dt):h.heading;
}
function manualWait(){return near(chop,1.96)&&(G.fish||G.feeding)||G.lifting||G.plateFlight}
export function heroFocus(){
  const [x,z]=h.p;
  if(G.unlocked.stove)return [37.8,1.2,-13.7,25.9];
  if(G.auto&&G.unlocked.dispatch&&!G.unlocked.gate)return [18.83,1.45,-15.73,27.1];
  if(x<6.6&&z>-19)return [x-4.46,0,z-1.82,23.9];
  if(G.unlocked.squad&&G.t-G.unlocked.squad<4.72)return [1.5,0,-11.64,26.72];
  return [x,1.44,z-.46,24.3];
}
