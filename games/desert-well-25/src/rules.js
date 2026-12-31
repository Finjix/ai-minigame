import { pick } from '../../snow-camp-24/src/mining.js';
import { workshop } from '../../snow-camp/src/items.js';
import { L,T,clamp } from '../../snow-camp/src/config.js';

const turn=25*Math.PI/180,C=Math.cos(turn),S=Math.sin(turn);
function ease(x){
  const k=clamp(x);
  return k*k*(3-2*k);
}

// 井水和炉料各走一条路。炉子朝向来料带，侧后方的肉沿井台外绕开顶篷。
export const furnace=[82,24], tap=[-54,104];
export function toss(a,b,k){
  const dx=a[0]-L.hearth[0],dz=a[2]-L.hearth[1];
  const u=dx*C-dz*S,v=dx*S+dz*C;
  const r=Math.hypot(u,v),angle=Math.atan2(v,u);
  const diff=Math.atan2(furnace[1],furnace[0])-angle;
  const delta=Math.atan2(Math.sin(diff),Math.cos(diff));
  const arc=angle+delta*ease(k/.6);
  const radius=r+Math.max(0,192-r)*Math.sin(Math.PI*clamp(k/.85))*clamp(Math.abs(delta)*2);
  const point=workshop(radius*Math.cos(arc),radius*Math.sin(arc));
  const t=ease((k-.38-.19*clamp(Math.abs(delta)))/.41);
  return [point[0]+(b[0]-point[0])*t,
    a[1]+(b[1]-a[1])*k+4*k*(1-k)*112,
    point[2]+(b[2]-point[2])*t];
}

// 灌装位上瓶子直立，离开喷头后转平，落在真实库存格上。
function discharge(v,a,b,k){
  // 先平移离开喷头，给下一瓶让位。高垛从上方落下，不能穿过下面的存货。
  const side=clamp(k/.38),u=ease((k-.29)/.67);
  const roll=Math.PI*.5*(1-ease((k-.13)/.55));
  const right=1-(1-side)**2;
  const offset=6.5*Math.sin(roll);
  const x=a[0]+right*(55*C+28*S),z=a[2]+right*(-55*S+28*C);
  const lift=clamp(k/.61);
  const top=Math.max(a[1]+6,b[1]+28);
  const y=a[1]+(top-a[1])*lift*(2-lift);
  v.ry=turn*(1-u);
  v.roll=roll;
  v.p=[x+(b[0]-x)*u+offset*C,y+(b[1]-y)*ease((k-.54)/.46),z+(b[2]-z)*u-offset*S];
}

export function caravan({g,play,cargo}){
  g.tool=pick;
  g.hero.carryClearance=173;
  g.revenue=80;
  g.fuel=0;
  g.filled=0;
  g.sprout=0;
  let start=0,period=0;
  function pump(t){
    start=t;
    period=g.filled<T.order?.245:.145;
  }
  g.station={
    inlet:workshop(...furnace,117),outlet:workshop(...tap,89),
    beltEnd:workshop(165,-12,23),path:toss,discharge,
    get bottling(){return g.fuel>0&&g.time-start>=.045;},
    get level(){return g.fuel?clamp((g.time-start-.053)/(period-.053)):0;},
    feed(){
      if(g.fuel++===0){
        pump(g.time+.115);
        play('pop',{vol:.33,gap:.28,rate:.86});
      }
    }
  };
  return {
    afterCombat(t,dt){
      // 预留的落点随燃料转给成瓶。未投料、正在点火和瓶未灌满时都不能取走。
      while(g.fuel>0&&t+1e-7>=start+period){
        g.fuel--;
        g.incoming.grill--;
        g.filled++;
        g.flare=t;
        const v=cargo.transfer('cooked',g.station.outlet,'grill',.224,20);
        // 新物品本帧就会被绘制。从喷头下的直立姿态起步，下一帧才移向货垫。
        discharge(v,v.from,v.to(),0);
        play('splash',{vol:.36,gap:.18,rate:1.16});
        if(g.fuel)pump(start+period);
      }
      // 以真正签收的水量扩张绿洲，运到柜台但尚未交给旅客的不计入。
      const wet=clamp(g.sold/90);
      g.sprout+=(Math.sqrt(wet)-g.sprout)*(1-Math.exp(-dt*3.1));
    },
    focus(auto){
      // 开局让井、商队与第一只守卫同框。主角一出发就跟回原战斗机位。
      if(g.time<T.start&&g.hero.p.every((x,i)=>x===L.spawn[i]))return [520,0,-276,1620];
      // 建设完成后让镜头停在井和售水摊之间，保留手动接管的即时跟拍。
      if(!auto||!g.dispatch||!Number.isFinite(g.endAt))return;
      const u=clamp((g.time-g.unlocked.dispatch)/.86),k=u*u*(3-2*u);
      const [x,z]=g.hero.p;
      return [x+(-32-x)*k,0,z-16+(26-z)*k,1080];
    }
  };
}
