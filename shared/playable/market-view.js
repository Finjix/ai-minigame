import * as T from 'three';
import * as base from '../../games/waterfall-fishing-sushi/src/world.js';
import * as fx from '../../games/waterfall-fishing-sushi/src/fx.js';
import * as UI from './ui.js';
import {dist,smooth} from './util.js';

export function guide(G,steps,unit,floor,scale=1){
  fx.addStatic();
  fx.pathMesh.scale.setScalar(scale);
  const height=(x,z)=>floor(x*scale,z*scale)/scale;
  let last=0,unlocked=0;
  return {
    frame(t){
      const h=G.hero,goal=G.target;
      if(G.step>unlocked){fx.flash(steps[G.step-1].p,t);unlocked=G.step}
      fx.updateTarget(t,t-last,goal&&{...goal,y:floor(...goal.p)},h.p);
      if(fx.targetRing.visible)fx.targetRing.scale.multiplyScalar(scale);
      const route=[h.p,...h.path].map(([x,z])=>[x/scale,z/scale]);
      fx.updatePath(t,t-last,route,height,goal&&dist(h.p,goal.p)>1.45*scale);
      fx.updateFx(t);last=t;
    },
    draw({W,hudY}){
      UI.spr('hudBg',W-278,hudY);
      UI.num(G.hero.cash.n*unit,W-59,hudY);
    }
  };
}
export function orders(scene,material,done,spots,size){
  const sprites=spots.map(p=>{
    const o=new T.Sprite(material);
    o.position.set(...p);scene.add(o);return o;
  });
  return (t,front)=>{
    sprites.forEach((o,i)=>{
      const guest=front(i);
      o.position.y=spots[i][1]+.09*Math.sin(t*4+i);
      o.material=t>=guest.catchAt?done:material;
      o.scale.setScalar(size*(1+.045*Math.sin(t*4+i))*smooth(1-guest.row));
    });
  };
}
// Perspective changes the screen-space axes across a large bake.
// Evaluate the projection derivative on the ground under the player.
export function axesAt(axes,[x,z]){
  const {R,U,F}=base.meta,eye=base.camera.position;
  const dot=v=>(x-eye.x)*v[0]-eye.y*v[1]+(z-eye.z)*v[2];
  const d=dot(F),r=dot(R)/d,u=dot(U)/d;
  for(const i of [0,2]){
    axes.R[i]=R[i]-F[i]*r;
    axes.U[i]=U[i]-F[i]*u;
  }
}
export function windowView(px,py,meters){
  const {meta:m,canvas,camera}=base;
  const w=meters*m.ppm,h=w*canvas.height/canvas.width;
  const x=Math.max(0,Math.min(m.fullW-w,px-w/2));
  const y=Math.max(0,Math.min(m.fullH-h,py-h/2));
  camera.setViewOffset(m.fullW,m.fullH,x,y,w,h);
  camera.updateProjectionMatrix();
  return [x/m.fullW,y/m.fullH,w/m.fullW,h/m.fullH];
}
