import {T,lake,trail} from '../../bear-fishing/src/config.js';
import {createSchool} from '../../bear-fishing/src/school.js';
import {face} from '../../../shared/playable/market.js';
import {dist,lerp,smooth,turnTo,wrapA} from '../../../shared/playable/util.js';
import {play} from '../../../shared/playable/audio.js';

const {sin,cos,atan2,abs,PI}=Math;
const watch=[.12,9.38], chargeZ=10.53, radius=1.34;
const shoreZ=11.56, reach=1.15, sprint=3.13, finish=.32;
const orbit=a=>({
  x:lake[0]+2.7*sin(a)+1.13*(1-cos(a)),z:lake[1]+6.73-4.12*cos(a),
  yaw:atan2(2.7*cos(a)+1.13*sin(a),4.12*sin(a))
});

export function createCroc(engine,load){
  const {G,hero,input}=engine;
  const castGoal={kind:'fish',p:[lake[0],lake[1]-.74],stop:.035};
  const swim=createSchool(T.school,trail.cut);
  let phase=-1.81,nextMeal=.94,openingRun=true,approach=false;
  const c=G.croc={...orbit(phase),beat:0,mode:'patrol',school:swim(0),mealAt:-100,eaten:0,
    at:-100,snap:-100,hit:-100,bites:0,dodges:0,lost:0,attacks:0,interrupted:0};
  function fishGoal(){
    // The demo risks the bank once. Taking the stick disables that decision,
    // even if the player subsequently lets auto play resume.
    if(G.auto&&G.t-c.hit<.34)return null;
    if(G.auto&&openingRun&&!c.attacks)return castGoal;
    if(c.mode==='rush'&&hero.p[1]>=chargeZ)return castGoal;
    // A window that opened while the player held still can close again.
    // Commit only after actually stepping away from the lookout.
    if(c.mode!=='patrol'||hero.p[1]<watch[1]-.2||c.z<20.65)approach=false;
    else if(dist(hero.p,watch)<.21)approach=sin(phase)>.24;
    return approach?castGoal:{kind:'watch',p:watch};
  }
  // Pick an actual swimmer just ahead of the jaws. It leaves the school
  // while in the mouth, then rejoins from deep water beyond the frame.
  function feed(t){
    if(t<nextMeal)return;
    const x=c.x+sin(c.yaw)*1.56,z=c.z+cos(c.yaw)*1.56;
    let prey,best=.98**2;
    for(const o of c.school){
      const d=(o.x-x)**2+(o.z-trail.cut-z)**2;
      if(d<best){prey=o;best=d}
    }
    if(!prey)return;
    prey.caught=true;c.prey=prey;c.mealAt=t;c.eaten++;
    nextMeal=t+1.94+.34*cos(phase*3);
    if(hero.p[1]>6)play('splash',{rate:1.41,vol:.31});
  }
  function charge(t){
    c.mode='rush';c.attacks++;c.at=t;approach=false;
    c.aim=[hero.p[0],shoreZ];
    const dx=c.aim[0]-c.x,dz=shoreZ-c.z;
    c.start={x:c.x,z:c.z,yaw:c.yaw};
    c.angle=atan2(dx,dz);
    c.turn=.14+.42*abs(wrapA(c.angle-c.yaw))/PI;
    c.range=Math.hypot(dx,dz)-reach;
    c.run=Math.max(0,c.range-1.82);
    c.snap=t+c.turn+c.run/sprint+finish;
    c.alerted=c.sprayed=false;
  }
  function bite(t){
    c.mode='return';c.backAt=t;
    c.from={x:c.x,z:c.z,yaw:c.yaw};
    c.exit=c.aim[0]<-.5?-.54:.54;
    play('thud',{rate:1.28,vol:.76});
    if(dist(hero.p,c.aim)>radius){c.dodges++;return}
    c.hit=G.hitAt=t;c.bites++;c.push=Math.max(0,hero.p[1]-watch[1]);
    G.knockX=sin(c.yaw);G.knockZ=cos(c.yaw);
    if(!G.launched&&t-G.castAt<T.cast){
      c.fumble={start:G.castAt,at:t};
      G.castAt=-100;G.splashed=false;c.interrupted++;
    }
    const mouth=()=>[c.x+sin(c.yaw)*.96,.55,c.z+cos(c.yaw)*.96];
    // Take the top fish first, including any still travelling from the net.
    let n=0;
    for(let i=G.flights.length-1;i>=0&&n<2;i--){
      const o=G.flights[i];
      if(o.kind!=='fish')continue;
      Object.assign(o,{kind:'stolen',start:o.p.slice(),age:0,duration:.29,height:.72+n*.36,to:mouth,done:null});
      G.loading--;n++;
    }
    while(n<2&&G.fish){
      engine.fly('stolen',load(--G.fish),mouth,.29,.72+n*.36);n++;
    }
    c.lost+=n;G.stolen+=n;
    play('hurt',{vol:.95});play('hit',{rate:.86,vol:.68});
  }
  function attack(t){
    const a=t-c.at,until=c.snap-t;
    const run=Math.max(0,Math.min(c.run,(a-c.turn)*sprint));
    const d=run*(.57+.43*run/(c.run||1))+(c.range-c.run)*smooth(1-until/finish);
    c.yaw=turnTo(c.start.yaw,c.angle,smooth(a/c.turn));
    c.x=c.start.x+sin(c.angle)*d;c.z=c.start.z+cos(c.angle)*d;
    if(!c.alerted&&until<.98){c.alerted=true;play('warn',{rate:.82,vol:.8})}
    if(!c.sprayed&&until<finish){c.sprayed=true;play('splash',{rate:1.24,vol:.92})}
    if(until<=0)bite(t);
  }
  function retreat(t){
    const a=t-c.backAt,home=orbit(c.exit),u=smooth((a-.11)/1.46);
    c.x=lerp(c.from.x,home.x,u);c.z=lerp(c.from.z,home.z,u);
    c.yaw=turnTo(c.from.yaw,home.yaw,smooth((a-.38)/.98));
    if(u>=1){phase=c.exit;c.mode='patrol';nextMeal=t+.15}
  }
  function update(t,dt){
    if(input.vx||input.vz||(!G.auto&&t>=T.start))openingRun=false;
    c.beat+=dt*(c.mode==='rush'?9.22:5.52);
    swim(t,c);
    if(c.prey&&t-c.mealAt>.73){
      Object.assign(c.prey,{caught:false,x:3.5*sin(c.eaten*2.4),z:30.8,yaw:PI,dx:0,dz:-1});
      c.prey=null;
    }
    if(c.mode==='patrol'){
      phase+=dt*.96;
      Object.assign(c,orbit(phase));
      if(hero.p[1]>=chargeZ)charge(t);
      else feed(t);
    }
    if(c.mode==='rush')attack(t);
    else if(c.mode==='return')retreat(t);
    const a=t-c.hit;
    if(a<.32+dt)hero.p[1]-=c.push*(smooth(a/.32)-smooth((a-dt)/.32));
    if(G.target?.kind==='watch'&&!hero.run&&G.started)
      hero.heading=face(hero.heading,atan2(c.x-hero.p[0],c.z-hero.p[1]),dt,9);
  }
  function camera(){
    const [x,z]=hero.p;
    const shore=smooth((z-5.55)/(G.fish||G.loading?5.5:3.55));
    const opening=!G.landed&&!c.bites?smooth((z-5.3)/2.14)*(1-smooth((z-7.44)/1.94)):0;
    // Keep the original fishing camera scale. Follow deep water with
    // a small pan instead of pulling back to show the whole pond.
    const bank=Math.max(shore,opening);
    const deep=shore*smooth((c.z-15.8)/5.6)*(.18+.82*smooth((z-watch[1])/1.64));
    const fx=1.97+.74*x+1.23*deep;
    const fz=15.08-.42*opening+2.63*deep;
    return [lerp(x,fx,bank),.56,lerp(z,fz,bank),lerp(9.17,9.44,bank)];
  }
  return {fishGoal,update,camera,canCast:t=>t-c.hit>=.55&&!input.vx&&!input.vz,
    clearOfBite:t=>hero.p[1]<10.07&&t-c.hit>.55};
}
