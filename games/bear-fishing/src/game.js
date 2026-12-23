import {T,steps,lake,counter,area,blocks,trail} from './config.js';
import {market,point,relative,face} from '../../../shared/playable/market.js';
import {marketQueue} from '../../../shared/playable/market-queue.js';
import {dist,clamp,smooth,lerp} from '../../../shared/playable/util.js';
import {play} from '../../../shared/playable/audio.js';
import {report} from '../../../shared/playable/platform.js';

export const engine=market(T,steps,trail.spawn,(h,i)=>relative(h,-.55,.71+i*.146+.051*h.motion.lift,.02*h.motion.sway));
export const {G,hero:h,input,busy}=engine;
export const state=()=>G;
export const customerX=row=>-6.49-row*.788;
export const customerZ=col=>-3.84+col*.762;
G.queue=marketQueue(2,8,()=>11,(col,row)=>[customerX(row)+.35,1.69,customerZ(col)]);
Object.assign(G,{gate:0,gateUntil:-1,guards:0,hiredAt:-100,trip:0,castAt:-100,fish:0,landed:0,stolen:0,cut:0,
  raw:0,food:0,loading:0,selling:0,cutTime:0,cutAt:-10,sendTime:0,passAt:-10,lastSale:-100,
  raid:[],guardsList:[],hitAt:-100,defended:0});
const croc=trail.createCroc?.(engine,load);
const bill=()=>h.cash.n+h.cash.pending;
const near=(q,r)=>dist(q,h.p)<r;
export const onNet=()=>G.t-G.castAt<T.cast;
export function recoil(t){
  const age=t-G.hitAt;
  if(age<0||age>.53)return {lean:0,x:0,y:0,z:0};
  const lean=smooth(age/.064)*(1-smooth((age-.07)/.46));
  const kick=.256*lean-.055*Math.sin(Math.PI*age/.53);
  return {lean,x:G.knockX*kick,y:.194*Math.sin(Math.min(1,age/.246)*Math.PI),z:G.knockZ*kick};
}
export function load(i){
  const k=recoil(G.t),m=h.motion;
  const p=relative(h,.824+.12*m.reach,1.03+i*.224+.057*m.lift+.056*m.reach,
    .024*m.sway-.006*i*m.turn);
  return [p[0]+k.x*(1-.14*i),p[1]+k.y+.136*k.lean,p[2]+k.z*(1-.14*i)];
}
export const steakPos=i=>[-4.94+i%2*.754,.943+Math.floor(i/6)*.174,.19-Math.floor(i%6/2)*.821];
export const rawPos=i=>[-4.47,1.05+i*.22,2.59];

function target(){
  const k=steps[G.step];
  if(!k)return null;
  if(G.fish||G.loading||G.raw||G.food||G.selling||G.slice)return {kind:'sell',p:counter};
  if(bill()>=G.due||G.paying&&bill()>0)return {kind:'tile',p:k.p};
  return croc?croc.fishGoal():{kind:'fish',p:lake};
}
function cast(t){
  if(!G.started||G.castAt+T.cast>t||G.unlocked.belt||!near(lake,G.auto?trail.castRadius:1.24))return;
  if(croc&&!croc.canCast(t))return;
  if(G.fish||G.loading||G.raw||G.food||G.selling||G.slice)return;
  if(!G.auto&&h.run>.01)return;
  if(G.auto&&G.target?.kind!=='fish')return;
  G.castAt=t;G.trip++;G.launched=false;G.raiders=0;G.nextRaid=t;
  G.castPoint=croc?[h.p[0]+1.23,.05,20.74-trail.cut]:[clamp(h.p[0]+.47,-1.8,1.8),.05,20.32-trail.cut];
  G.paying=false;engine.act();play('whoosh');report(2021);
}
function net(t){
  const a=t-G.castAt;
  if(!G.launched&&a>.62&&!G.splashed){G.splashed=true;play('splash')}
  if(a<1.67||G.launched)return;
  G.launched=true;G.splashed=false;
  const n=G.guards?11:10;
  G.loading+=n;G.landed+=n;
  for(let j=0;j<n;j++){
    const [x,,z]=G.castPoint;
    engine.fly('fish',[x+.66*Math.cos(j*2.4),.3,z+.66*Math.sin(j*2.4)],()=>load(j),.58+j*.035,3.16,()=>{
      G.loading--;G.fish++;engine.act();play('pickup',{gap:.1});
    });
  }
}
function stepTo(o,q,v,dt){
  const r=dist(o.p,q);
  if(r<.0001)return 0;
  const x=q[0]-o.p[0],z=q[1]-o.p[1],k=Math.min(1,v*dt/r);
  o.p[0]+=x*k;o.p[1]+=z*k;o.yaw=face(o.yaw,Math.atan2(x,z),dt,16);
  const distance=r*k;
  o.travel+=distance;
  return distance;
}
function spawn(side,z,t,tower=false){
  G.raid.push({p:[side*3.62,z],born:t,side,travel:0,rear:0,yaw:-side*1.57,tower,id:(G.trip*2+G.raiders)%12});
  G.raiders++;
  play('warn',{vol:.53});
}
function hunt(t,dt){
  const z=h.p[1];
  if(G.fish&&!G.loading&&z>5.6&&(!croc||croc.clearOfBite(t))){
    const triggers=trail.raids[Math.min(G.guards,2)];
    if(z<triggers[G.raiders]&&t>=G.nextRaid){
      spawn(G.raiders%2?-trail.raidSide:trail.raidSide,trail.spawnZ(z),t);
      G.nextRaid=t+trail.raidGap;
    }
  }
  const towerTime=t-(G.unlocked.towers??Infinity);
  if(towerTime>0&&G.towerWave<5&&towerTime>1.11+.54*G.towerWave){
    spawn(G.towerWave%2?1:-1,trail.towerWave+G.towerWave%3,t,true);G.towerWave++;
  }
  for(const [i,o] of G.guardsList.entries()){
    const tower=G.unlocked.towers&&i<2;
    // Narrow the two flanks before the gate. The third guard has his own lane behind them.
    const followZ=clamp(z+(i===2?-2.15:.88),i===2?-3.16:-2,16.32-trail.cut);
    const gate=smooth((2.13-Math.abs(followZ-5.11))/1.16);
    const center=clamp(h.p[0],-1.05,1.05)*(1-gate)+.12*gate;
    const side=i===0?-1:i===1?1:0;
    const q=tower?[i?2.84:-2.68,6.37]:[center+side*(1.48-.63*gate),followZ];
    if(!tower&&trail.lookouts){
      const k=smooth((z-7.55)/1.38);
      for(let j=0;j<2;j++)q[j]=lerp(q[j],trail.lookouts[i][j],k);
    }
    const moved=stepTo(o,q,tower?6.4:4.57,dt);
    o.run+=(Math.min(1,moved/(dt*T.speed))-o.run)*(1-Math.exp(-dt*21));
    o.height=tower?Math.max(0,1-dist(o.p,q)/1.4)*1.16:0;
    if(tower&&o.run<.02)o.yaw=face(o.yaw,0,dt,9);
  }
  G.raid=G.raid.filter(b=>t-(b.hit??Infinity)<1.75&&t-b.born<7&&Math.abs(b.p[0])<6.3);
  for(const b of G.raid){
    if(b.hit)continue;
    if(b.escape){
      const ease=smooth((t-b.escape)/.23);
      b.rear=b.caught?1-ease:0;
      stepTo(b,[b.side*7,b.p[1]+1.4],4.36*ease,dt);
      continue;
    }
    const q=b.tower?[0,b.p[1]]:h.p;
    const guard=G.guardsList.find(o=>o.next<=t&&dist(o.p,b.p)<(b.tower?7:5.7));
    if(guard&&!b.shot){
      guard.next=t+trail.guardDelay;guard.fire=t;guard.throwYaw=Math.atan2(b.p[0]-guard.p[0],b.p[1]-guard.p[1]);b.shot=true;
      const s=point(guard.p,1.27+guard.height);
      const aim=()=>trail.spearTarget?.(b)??point(b.p,1.1);
      const dart=engine.fly('spear',s,aim,.195,.24,()=>{
        b.hit=G.t;G.defended++;play('hit',{vol:.75});
      });
      dart.yaw=guard.throwYaw;play('arrow',{vol:.85});
    }
    const gap=dist(b.p,q);
    stepTo(b,q,Math.min(5.51,Math.max(0,gap-1.12)/dt),dt);
    if(b.shot||b.tower)continue;
    if(!G.fish){b.escape=t;continue}
    const r=dist(b.p,q);
    if(r>1.53){b.grab=null;b.rear=0;continue}
    b.grab??=t;
    b.rear=smooth((t-b.grab)/.17);
    if(b.rear<1)continue;
    const n=Math.min(3,G.fish);
    G.stolen+=n;G.hitAt=t;b.escape=t;b.caught=n;
    G.knockX=(h.p[0]-b.p[0])/r;G.knockZ=(h.p[1]-b.p[1])/r;
    const mouth=()=>trail.raidMouth?.(b,G.t)??[b.p[0]+Math.sin(b.yaw)*1.26,1.28+b.rear,b.p[1]+Math.cos(b.yaw)*1.26];
    for(let j=0;j<n;j++)engine.fly('stolen',load(--G.fish),mouth,.29,.99+j*.32);
    play('hit',{vol:.64});
    play('hurt',{vol:.92,rate:b.side<0?1:.91});
    report(2022);
  }
}
function kitchen(t,dt){
  const here=near(counter,1.48);
  const pieces=G.guards>=2?4:3;
  if(here&&G.fish&&!G.loading&&t>G.castAt+T.cast){
    G.sendTime-=dt;
    if(G.sendTime<=0){
      const p=load(--G.fish);G.loading++;G.passAt=t;
      engine.fly('fish',p,()=>rawPos(G.raw),.155,.8,()=>{G.raw++;G.loading--;play('drop');engine.act()});
      G.sendTime=.02;engine.act();
    }
  }
  if(G.raw&&G.food<54){
    G.cutTime-=dt;
    if(G.cutTime<=0){
      G.cutTime+=.22;G.raw--;G.cut++;G.cutAt=t;play('cut',{vol:.64});
      for(let i=0;i<pieces;i++){
        G.slice++;
        engine.fly('steak',[-4.42,1.2,1.04],()=>steakPos(G.food+i),.205+i*.026,.57,()=>{G.slice--;G.food++});
      }
    }
  }
  if(G.food&&(G.unlocked.belt||!G.raw&&!G.fish&&!G.loading&&!G.slice)){
    G.saleTime-=dt;
    while(G.food&&G.saleTime<=0){
      G.saleTime+=.042;
      // The first customers hold their steaks until the rest of the row catches up.
      const hold=.063+.031*(7-G.served%8);
      const amount=G.guards?2:1;
      G.selling++;
      engine.serve('steak',steakPos(--G.food),.28,.83,hold,amount,()=>{
        G.selling--;play('sell',{gap:.09});report(2023);
      });
      G.served++;
    }
  }
  if(G.unlocked.belt){
    const time=t-G.unlocked.belt;
    G.beltTravel=time*T.beltSpeed;
    if(G.beltTravel>=T.beltLength+G.beltCount*T.beltPitch){
      G.raw++;G.beltCount++;play('conv',{gap:.6});
    }
  }
}
Object.assign(G,{slice:0,saleTime:0,beltCount:0,towerWave:0});
function updateGate(t,dt){
  const nearDoor=([x,z])=>Math.abs(z-5.425)<2.65&&Math.abs(x-.14)<2.35;
  if(nearDoor(h.p)||G.guardsList.some(o=>nearDoor(o.p)))G.gateUntil=t+1.15;
  const opening=G.unlocked.belt||t<G.gateUntil;
  G.gate=clamp(G.gate+(opening?dt/.47:-dt/.78),0,1);
}
export function update(t,dt,auto){
  engine.tick(t,dt);G.auto=auto;
  if(auto||input.vx||input.vz)G.started=true;
  const a=target();
  engine.move(dt,auto,onNet()?null:a,blocks,area);
  if(!onNet())cast(t);
  if(onNet()){
    if(!h.run)h.heading=face(h.heading,.1,dt);
    net(t);
  }
  if(near(counter,1.48)&&!h.run)h.heading=face(h.heading,-1.66,dt,14);
  croc?.update(t,dt);
  hunt(t,dt);updateGate(t,dt);kitchen(t,dt);
  const tile=steps[G.step];
  const atTile=tile&&near(tile.p,1.03);
  if(atTile&&h.cash.n&&(!auto||a?.kind==='tile'))G.paying=true;
  engine.pay(atTile&&(!auto||a?.kind==='tile'),dt,k=>{
    if(k.kind.startsWith('guard')){
      G.guards++;G.hiredAt=t;
      G.guardsList.push({p:[.16,-4.13],travel:0,run:0,yaw:0,fire:-10,next:t+.55,height:0});
    }
    G.paying=false;
  });
  engine.wait(onNet()||near(counter,1.48)&&(G.raw||G.food||G.selling||G.loading||h.cash.pending)||atTile&&h.cash.pending);
  const catching=onNet()&&t-G.castAt>2.02;
  engine.animate(dt,catching||G.fish||t-G.passAt<.09,t-G.passAt<.105?1:0);
}
export function heroFocus(){
  const [x,z]=h.p;
  if(G.unlocked.belt)return [-.38,.35,7.51-.5*trail.cut,13.96-.5*trail.cut];
  if(G.unlocked.towers&&G.t-G.unlocked.towers<1.44)return [1,0,5.64,10.6];
  if(croc)return croc.camera();
  const leave=G.fish||G.loading?smooth((G.t-G.castAt-1.83)/.74):0;
  const shore=smooth((z-10.55+trail.cut)/4.45)*(1-.48*leave);
  return [x+(trail.focusX-x)*.72*shore,.56,z+(trail.focus-z)*shore,z>6?9.44:9.17];
}
