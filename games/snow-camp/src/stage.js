import * as UI from '../../../shared/playable/ui.js';
import { loadImage } from '../../../shared/playable/platform.js';
import { updatePath, updateTarget, targetRing, pathMesh } from '../../waterfall-fishing-sushi/src/fx.js';
import * as world from './world.js';
import { createActors } from './actors.js';
import { T,clamp,dist } from './config.js';

export function createStage(game,decorate) {
  const g=game.G,h=g.hero;
  let layers,actors,detail,last=0;
  const units=68;
  async function build() {
    layers=await world.loadScene();
    actors=createActors(layers,g);
    detail=await decorate?.(layers,g,world);
    world.scene.add(targetRing,pathMesh);
    pathMesh.scale.setScalar(units);
    world.setView(...world.bigPx(...game.heroFocus()),world.VIEW_M);
    beforeRender(0);
  }
  function beforeRender(t) {
    const {landscape,economy,gates,markers}=layers;
    const f=t*60, dt=t-last;
    last=t;
    world.axesAt(h.p);
    world.shake(h.cut,t);
    actors(t);
    const state={...g,replay:false,hero:h.p};
    if(g.paying==='axe2')state.paying='axe';
    for(const [key,v] of Object.entries(g.gates))state[key+'Angle']=v.angle;
    landscape.update(f,state);
    gates.update(f,state);
    for(const o of gates.gates){
      // 按真实付款时刻抬锁舌、旋转并缩掉锁，随后门扇按玩家位置转动。
      const age=t-g.unlocked[o.id];
      if(age>=0 && age<.35){
        o.lock.root.visible=true;
        o.lock.pivot.position.y=125+19*clamp(age*9);
        o.lock.pivot.rotation.y=1.06*clamp(age*5);
        o.lock.root.scale.setScalar((1+.16*clamp(age*7))*clamp((.35-age)*8));
      }else if(o.id!=='east' && g[o.id])o.lock.root.visible=false;
    }
    markers.update(f,state);
    state.economy={stock:g.stock,items:game.items(),rawBelt:!!g.supply,cookedBelt:!!g.dispatch,
      cooking:g.cooking,serving:g.servingZone,rawPad:!!g.hunter,westPad:!!g.mammothHunter,
      apron:!g.dispatch,opened:g.opened};
    detail?.(t,state.economy);
    economy.update(f,state);
    const goal=g.target;
    const point=p=>p.map(x=>x/units);
    updateTarget(t,dt,goal&&{kind:goal.kind,p:point(goal.p),y:.065},point(h.p));
    if(targetRing.visible){
      targetRing.position.multiplyScalar(units);
      targetRing.scale.multiplyScalar(units);
    }
    const danger=g.danger && t<g.danger.impact+.14;
    if(danger)targetRing.visible=false;
    updatePath(t,dt,[h.p,...h.path].map(point),()=>.065,!danger&&goal&&dist(h.p,goal.p)>103);
    if(danger)pathMesh.visible=false;
  }
  async function atlas(){
    const money=await loadImage('assets/ui/money.webp');
    return {extra(def,{rr}){
      def('campCash',[-62,-55,204,55],c=>{
        rr(c,-7,-30,207,60,12);
        c.fillStyle='rgba(0,0,0,.27)';c.fill();
        c.strokeStyle='rgba(255,255,255,.73)';c.lineWidth=3;c.stroke();
        c.drawImage(money,-53,-49,101,98);
      });
    }};
  }
  function draw(_t,{W,hudY}){
    UI.spr('campCash',W-232,hudY);
    UI.num(h.cash.n*T.bill,W-46,hudY);
  }
  return {atlas,build,beforeRender,draw};
}
