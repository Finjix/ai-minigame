import { L,T,dist,clamp,turn } from './config.js';
import { clear } from './navigation.js';

// 锁定脚下的一块地。预警圈、挥爪朝向和实际判定都读这一份坐标。
export function inStrike(a,p) {
  return dist(a.aim,p)<=a.radius;
}
function telegraph(i,t,p,target) {
  const {at,wind,area}=L.zones[i];
  const d=dist(p,at),dir=[(p[0]-at[0])/d,(p[1]-at[1])/d];
  const reach=Math.min(269,d);
  return {i,target,dir,start:t,impact:t+wind,radius:area,
    aim:[at[0]+dir[0]*reach,at[1]+dir[1]*reach],resolved:false,side:null};
}

// 在左右侧和后方搜索一段真实可走的短路。优先横切到攻击圈外、仍能挥斧的位置。
function escapePoint(g,a,actor) {
  const p=actor.p, zone=L.zones[a.i], [x,z]=a.dir;
  const helper=actor!==g.hero, battle=g.battles[a.i];
  if(dist(p,a.aim)>a.radius+36)return null;
  let best=null,score=-Infinity;
  const preferred=(helper?battle.helperSwings:battle.swings)%2===1?1:-1;
  const other=helper?g.hero.p:battle.helper?.p;
  const stance=helper?(a.i===1?278:263):246;
  for(const gap of [64,35,14])for(const side of [preferred,-preferred]){
    for(let j=-4;j<9;j++){
      const angle=j*Math.PI/16, forward=Math.sin(angle), lateral=side*Math.cos(angle);
      const u=x*forward-z*lateral, v=z*forward+x*lateral;
      const q=[a.aim[0]+(gap+a.radius)*u,a.aim[1]+(gap+a.radius)*v];
      const length=dist(p,q),range=dist(q,zone.at);
      if(length>(helper?T.sidestepSpeed:T.speed)*(a.impact-g.time+.05) || range<182)continue;
      if(helper && range>zone.radius-16)continue;
      // 满背钞票时尽量朝屏幕下方闪，避免钱堆正好遮住主角和落点。
      const spacing=other?Math.max(0,140-dist(other,q)):0;
      const visible=!helper && g.hero.cash.n>=12 && q[1]>p[1]+88 ? 48 : 0;
      const value=visible-spacing+gap+50*Math.abs(lateral)-Math.abs(range-stance)*(helper?1.7:.58)-.1*length+(side===preferred?14:0);
      if(value<=score || !clear(...p,...q,g))continue;
      best=q;score=value;
    }
  }
  return best;
}

const bound=(v,max)=>Math.max(-max,Math.min(max,v));
const facing=(from,to)=>Math.atan2(to[0]-from[0],to[1]-from[1]);

// 沿最短弧转身。头先追视，身体有角速度和惯性，脚步相位由真实转角驱动。
// 弹簧速度加上各自的加速度上限，跨过 ±π 时不掉头，变帧率下也能平稳刹住。
function steer(b,zone,goal,dt) {
  const delta=goal-b.yaw;
  let error=Math.atan2(Math.sin(delta),Math.cos(delta));
  // 目标从正后方穿过时，保留已经开始的转向，避免在 ±π 两边反复换向。
  if(Math.abs(error)>Math.PI-.13 && error*b.velocity<-.6)error-=Math.sign(error)*2*Math.PI;
  const max=zone.turnRate,w=10.75,decay=Math.exp(-w*dt);
  const u=(b.velocity-w*error)*dt;
  const velocity=bound((b.velocity-w*u)*decay,max);
  const dv=bound(velocity-b.velocity,max*5*dt);
  const step=(b.velocity+.5*dv)*dt;
  b.velocity+=dv;
  b.yaw+=step;
  b.lead+=(bound(error*.5,.245)-b.lead)*(1-Math.exp(-dt*8));
  b.bank+=(b.velocity/max-b.bank)*(1-Math.exp(-dt*7));
  b.phase+=Math.abs(step)*5.6;
  return Math.abs(error-step);
}

export function createCombat(g,cargo,play,vibrate,flow) {
  const h=g.hero;
  g.battles=L.zones.map(z=>({
    yaw:z.yaw*Math.PI/180,velocity:0,lead:0,bank:0,phase:0,ready:0,action:null,
    swings:0,dodges:0,hits:0,helperSwings:0,helperDodges:0,helperHits:0,
    assisted:0,deadAt:null,loot:[],nextGrab:0,nextHaul:0
  }));
  g.danger=null;
  g.meatLost=0;
  h.hurtAt=-10;
  h.jolt=h.dropped=0;
  let lastPush=0;
  function dodge(auto) {
    const a=g.danger;
    if(!a)return null;
    if(!auto) {a.side=null;return null;}
    if(g.time-a.start<.15 || g.time>a.impact+.085)return null;
    if(!a.side&&!a.resolved && dist(h.p,a.aim)<=a.radius+27)a.side=escapePoint(g,a,h);
    return a.side;
  }
  function hurt(a) {
    h.hurtAt=g.time;
    h.push=a.dir;
    lastPush=0;
    // 只掉背上已经收到的肉，飞行中的货、库存和钱包都不受影响。
    h.dropped=Math.min(Math.ceil((h.raw+h.cooked)*T.meatLossRate),T.meatLossCap);
    g.meatLost+=h.dropped;
    cargo.dropMeat(h.dropped,a.dir);
    play('hurt',{vol:.96,rate:1.02});
    play('hit',{vol:.85,rate:.85});
    vibrate();
  }
  // 同时处理推杆和击退。逐帧叠加位移，沿用围栏、门、货堆的碰撞检测。
  function knockback(move) {
    if(!h.push)return false;
    const u=clamp((g.time-h.hurtAt)/T.pushTime);
    const d=T.pushDistance*(1-(1-u)**3);
    const delta=d-lastPush;
    lastPush=d;
    h.jolt=26*4*u*(1-u);
    if(delta>0)move(h,h.push[0],h.push[1],delta);
    if(g.time-h.hurtAt>.38)h.push=null;
    return delta>0;
  }
  function recruit(i,q) {
    const helper={i,p:[q.x,q.z],home:[q.x,q.z],start:g.time,phase:0,walk:0,heading:Math.PI,attack:0,
      stance:i?[325,-1028]:[852,-310],hurtAt:-10,jolt:0,lean:0};
    g.battles[i].helper=helper;
    g.helpers.push(helper);
  }
  function moveHelper(helper,dt) {
    const {i,p}=helper, battle=g.battles[i],a=battle.action;
    if(battle.deadAt!==null){
      helper.stance=battle.loot.length?L.zones[i].p:helper.home;
    }
    const stunned=g.time-helper.hurtAt<.31;
    // 脱离锁定区域后留在新侧翼继续打，敌人收招后才会转向新的位置。
    if(a && !a.resolved && !a.flank && !stunned && g.time>=a.start+.13 &&
      dist(p,a.aim)<a.radius+36) {
      const q=escapePoint(g,a,helper);
      if(q)a.flank=helper.stance=q;
    }
    const avoiding=a?.flank && g.time<a.impact+.08;
    const dx=helper.stance[0]-p[0],dz=helper.stance[1]-p[1];
    const n=Math.hypot(dx,dz), speed=avoiding?T.sidestepSpeed:T.helperSpeed;
    const m=stunned?0:Math.min(n,dt*speed);
    if(m>0)helper.p=[p[0]+m*dx/n,p[1]+m*dz/n];
    const enemy=facing(helper.p,L.zones[i].at);
    const heading=n>35 && !avoiding?Math.atan2(dx,dz):enemy;
    helper.heading=turn(helper.heading,heading,dt*9);
    helper.phase+=m*.044;
    helper.walk+=(clamp(m/dt/310)-helper.walk)*(1-Math.exp(-dt*21));
    const lean=avoiding && m>0?(dx*Math.cos(enemy)-dz*Math.sin(enemy))/n:0;
    helper.lean+=(lean-helper.lean)*(1-Math.exp(-dt*17));
    helper.jolt=stunned?16*Math.sin(Math.PI*(g.time-helper.hurtAt)/.31):0;
    return !stunned;
  }

  function resolve(b,a,t,vol) {
    const helper=b.helper;
    if(!a.launched && t>=a.impact-.135){
      a.launched=true;
      if(vol)play(a.i===2?'splash':'whoosh',{vol:.68*vol,rate:a.i===1?.86:1.19});
    }
    if(a.resolved || t<a.impact)return;
    a.resolved=true;
    a.hit=inStrike(a,h.p);
    a.contact=[...h.p];
    if(a.hit){b.hits++;hurt(a);}
    else{
      if(a.side)b.dodges++;
      if(vol)play(a.i===3?'ice':'thud',{vol:(a.i===1?.64:.4)*vol,rate:1.07});
    }
    a.helperHit=!!helper && inStrike(a,helper.p);
    if(a.helperHit){
      b.helperHits++;
      helper.hurtAt=t;
      helper.push=a.dir;
    }else if(a.flank)b.helperDodges++;
    const onHelper=a.target==='helper';
    if(flow && (!onHelper || b.helperSwings===1 || a.hit || a.helperHit)){
      const p=onHelper?helper.p:h.p;
      const result=a.hit?'hit meat -'+h.dropped:onHelper?(a.helperHit?'helper hit':a.flank?'helper dodge':'helper miss'):a.side?'dodge':'miss';
      console.log('[combat] '+L.zones[a.i].id+' '+result+
        ' t='+t.toFixed(2)+' clearance='+Math.round(dist(a.aim,p)-a.radius));
    }
  }

  function update(t,dt) {
    g.danger=null;
    for(let i=0;i<L.zones.length;i++){
      const zone=L.zones[i],b=g.battles[i],helper=b.helper;
      if(b.deadAt!==null || zone.gate && !g[zone.gate])continue;
      const dh=dist(h.p,zone.at),ds=helper?dist(helper.p,zone.at):Infinity;
      // 狩猎与反击共用同一条距离边界，避免站在外沿只能单向挥斧。
      const heroIn=g.enemy===i,helperIn=ds<T.helperRange;
      // 两人都能打到时轮换。锁定后即使目标已闪开也要打完原处，再转身追视。
      const onHelper=helperIn?(!heroIn || b.last==='hero'):!heroIn && ds<dh;
      const target=onHelper?helper:h;
      let a=b.action;
      if(a && t-a.impact>.4)b.action=a=null;
      // 收爪前保持朝向。帮手闪开后，若主角已经靠近，在两击之间直接转向他。
      // 预瞄只影响追视，能否出手、轮到谁仍按真实攻击范围决定。
      const locked=a && t<=a.impact+(i===0?.29:.18);
      const closing=((b.heroRange??dh)-dh)/Math.max(dt,.001);
      b.heroRange=dh;
      const entering=dh<zone.radius+55 && closing*Math.min(.36,b.ready-t)>dh-zone.radius;
      const watch=onHelper&&b.last==='helper'&&t<b.ready-.24&&entering?h:target;
      const focus=locked?a.aim:Math.min(ds,dh)<540?watch.p:null;
      const angle=focus?facing(zone.at,focus):zone.yaw*Math.PI/180;
      const error=steer(b,zone,angle,dt);
      const vol=clamp((780-dh)/378);
      if(!a && (heroIn || helperIn) && error<.65 && t>=b.ready && t+zone.wind+.19<=Math.min(g.endAt,T.cap)){
        b.last=onHelper?'helper':'hero';
        b.action=a=telegraph(i,t,target.p,b.last);
        if(onHelper)b.helperSwings++;else b.swings++;
        b.ready=t+zone.period;
        if(vol)play('warn',{vol:.48*vol,rate:1.25});
      }
      if(!a)continue;
      if(a.target==='hero'||a.side||dist(h.p,a.aim)<a.radius+85)g.danger=a;
      resolve(b,a,t,vol);
    }
  }
  return {dodge,knockback,update,recruit,moveHelper};
}
