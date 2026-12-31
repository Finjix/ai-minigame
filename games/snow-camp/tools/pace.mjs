// 自动走完整条路线时，每一步都用手动满幅摇杆的速度和逐件搬运节奏。
import assert from 'node:assert/strict';
import { T,dist } from '../src/config.js';

export function checkPace(m){
  const g=m.G,h=g.hero;
  let prev=h.p;
  const handled=new Set();
  return dt=>{
    assert.ok(dist(prev,h.p)<=T.speed*dt+1e-6,'自动移动超过满幅摇杆速度 t='+g.time);
    prev=h.p;
    handled.clear();
    for(const f of g.flights){
      if(f.t<g.time || f.via)continue;
      const action=f.dest==='grill'&&f.kind==='raw'?'feed':
        f.dest==='cooked'?'take':f.dest==='counter'?'sell':null;
      if(!action)continue;
      assert.ok(!handled.has(action),'自动搬运一次多件 '+action+' t='+g.time);
      handled.add(action);
    }
    if(g.station&&g.time>=T.start&&!g.unlocked.axe){
      assert.equal(m.heroFocus()[3],1080,'首次回井途中改变了常规取景宽度');
    }
  };
}
