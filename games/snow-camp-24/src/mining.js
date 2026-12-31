import {L,T,clamp} from '../../snow-camp/src/config.js';

const circle=2*Math.PI;
function bearing(actor,i){
  const [x,z]=L.zones[i].at;
  return Math.atan2(z-actor.p[1],x-actor.p[0]);
}

// 每人一把矿镐。两次升级只改变敲击间隔、挥舞速度和模型大小。
export const pick={
  damage:4,helperDamage:6,
  gap:[0,.50,.34,.25],
  scale:[0,1.10,1.33,1.56],
  spin:[0,5.6,7.4,9.2],
  // 游戏和表现共用同一根镐柄的角度。前端镐尖在模型局部 (76,0,±67)，握把离身 48。
  advance(actor,i,t,dt,tier,sign){
    const size=this.scale[tier],lead=Math.atan2(67*size,48+76*size);
    const cut=actor.cut,age=cut?t-cut.t:Infinity,gap=this.gap[tier];
    if(cut && age-dt<gap-1e-8){
      // 连击从停顿后的接触点顺转一圈，绕行时平滑跟随目标。
      const hold=cut.kill?T.killStop:T.hitStop;
      const u=clamp((age-hold)/(gap-hold));
      const delta=bearing(actor,cut.i)-sign*lead-actor.pickBase;
      const shift=Math.atan2(Math.sin(delta),Math.cos(delta))*u*u*(3-2*u);
      actor.toolAngle=actor.pickBase+sign*circle*u+shift;
      if(age+1e-8<gap || i!==cut.i)return false;
      actor.pickBase=actor.toolAngle;
      return true;
    }
    // 首击和重新入场只检查本帧顺着旋向扫过的弧段，不能把背后的镐瞬移到怪物身上。
    // 入圈后由巡航转速平滑过渡到本档每击一圈的转速。
    const angle=actor.toolAngle??0,spin=this.spin[tier];
    const speed=i<0?spin:circle/gap;
    actor.pickSpeed=speed+((actor.pickSpeed??spin)-speed)*Math.exp(-dt/.1);
    const step=actor.pickSpeed*dt;
    const previous=actor.pickTarget;
    actor.pickTarget=i;
    if(i>=0){
      const ahead=sign*(bearing(actor,i)-angle)-lead;
      const distance=Math.atan2(Math.sin(ahead),Math.cos(ahead));
      // 侧闪会改变目标方位。若目标在本帧迎面越过镐尖，停在上帧位置，不倒转补瞄。
      const crossed=previous===i && actor.pickLeft>0 && distance<0 && actor.pickLeft-distance<Math.PI;
      actor.pickLeft=distance-step;
      if(crossed || (distance>=0 && distance<=step+1e-8)){
        actor.pickBase=actor.toolAngle=angle+sign*Math.max(0,distance);
        actor.pickTarget=-1;
        return true;
      }
    }
    actor.toolAngle=angle+sign*step;
    return false;
  }
};
export function mining({g}){
  g.tool=pick;
  return {autoRun:820};
}
