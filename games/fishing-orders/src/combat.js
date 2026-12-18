// 偷鱼只让鱼群闪红。蓄水池告警独立按库存触发，箭塔是拦住下一批红兵的长期防线。
import { dist, hash, lerp, smooth } from '../../../shared/playable/util.js';
import { play } from '../../../shared/playable/audio.js';
import { report } from '../../../shared/playable/platform.js';
import { flash, puff } from '../../waterfall-fishing-sushi/src/fx.js';
import { Item } from '../../waterfall-fishing-sushi/src/items.js';
import { L } from './config.js';

export function combat(g){
  const h=g.hero;
  const mob=Array.from({length:66},(_,i)=>({
    x:5.94+(i%6)*.57+hash(i+41)*.14,z:-3.95+Math.floor(i/6)*.91+hash(i*3)*.28,
    phase:hash(i*8.3),die:-100,
  }));
  Object.assign(g,{wave:0,won:0,raid:null,mob,arrows:[],kills:0,attackAt:-10,damageAt:-10,hp:1});
  let nextHit=0, nextVolley=0, nextSteal=0;
  function spawn(t) {
    g.wave++;
    g.raid=L.enemy.map(([x,z],i)=>({p:[10+i*1.4,z+1], x,z, hp:i===0?2:3, max:i===0?2:3, hit:-1, due:t+1.65+i*.19, die:Infinity}));
    play('warn',{vol:.66});
  }
  function update(t,dt){
    if(!g.wave && g.shipped && (h.bag.n===0 || g.trikePaid>=5))spawn(t);
    else if(g.wave===1&&g.unlocked.net2&&(h.bag.n>=15||t-g.unlocked.net2>3))spawn(t);
    if(g.raid){
      const all=g.raid;
      let stealing=false;
      for(const r of all){
        const k=smooth(1-(r.due-t)/1.7);
        r.p[0]=lerp(r.x+6.6,r.x,k);
        r.p[1]=lerp(r.z+1,r.z,k);
        if(r.hp && k>.96){
          stealing=true;
          if(t>=nextSteal&&g.pool>0){
            g.pool--;g.stolen++;
            play('steal',{vol:.45});nextSteal=t+.86;
            const it=new Item('fish',[r.x,-.06,-5.93]);
            it.goto(()=>[r.p[0]-.1,.64,r.p[1]-.22,Math.PI/2],.23,.52,()=>it.kill());
          }
        }
      }
      const near=all.filter(r=>r.hp&&dist(h.p,r.p)<1.9 && r.p[0]<5.85);
      if(near.length && t>=nextHit){
        g.hp=Math.max(.34,g.hp-.105);g.damageAt=t;
        g.attackAt=t;g.slash=Math.atan2(near[0].p[0]-h.p[0],near[0].p[1]-h.p[1]);
        nextHit=t+.55;
        play('hit',{vol:.7});play('whoosh',{vol:.29});
        for(const r of near){
          r.hp--;r.hit=t;
          puff([r.p[0],.86,r.p[1]],t,.88);
          if(r.hp===0) {
            r.die=t;g.kills++;
            g.receive([r.p[0],.77,r.p[1]],g.wave===1?25:125);
          }
        }
      }
      g.stealing=stealing;
      if(all.every(r=>!r.hp)){
        if(g.won!==g.wave){g.won=g.wave;report(2015+g.wave);play('coin',{vol:.7});}
        if(all.every(r=>t-r.die>.68)){g.raid=null;g.stealing=false;}
      }
    }
    if(t-g.damageAt>1)g.hp=Math.min(1,g.hp+dt*.4);
    if(!g.unlocked.tower||t-g.unlocked.tower<.42)return;
    if(t>=nextVolley){
      nextVolley=t+.56;
      const target=mob.filter(m=>t-m.die>2.2).sort((a,b)=>a.x-b.x);
      const group=target.slice(0,12).sort((a,b)=>a.z-b.z);
      for(const m of [group[2],group[6],group[10]])if(m)g.arrows.push({start:t,m});
      play('arrow',{vol:.62});
    }
    for(let i=g.arrows.length-1;i>=0;i--){
      const {start,m}=g.arrows[i];if(t-start<.34)continue;
      const p=[m.x,m.z];
      m.die=t;g.kills++;g.arrows.splice(i,1);
      puff([m.x,.64,m.z],t,1);
      g.receive([m.x,.72,m.z],15);
      play('hit',{vol:.23});
    }
  }
  return update;
}
