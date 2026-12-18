// 不启动渲染器，沿每个建设阶段的实际交互点走一遍。
import assert from 'node:assert/strict';
import { L, ORDER, obstacles, T } from '../src/config.js';
import { route, walk } from '../src/route.js';
import { dist } from '../../../shared/playable/util.js';

const wall = [[0, 1, -1, 1]];
const foot = [-1, 0];
walk(foot, 3, .5, wall);
assert.deepEqual(foot, [0, .5], '大步穿墙或丢失沿墙移动量');
walk(foot, 0, .5, wall);
walk(foot, 1, 0, wall);
assert.deepEqual(foot, [1, 1], '沿边拐角');
walk(foot, 9, -20, []);
assert.deepEqual(foot, [5.2, -4.72], '场地边界');

const legal = ([x, z], blocks) => !blocks.some(([a, b, c, d]) =>
  x > a + 1e-6 && x < b - 1e-6 && z > c + 1e-6 && z < d - 1e-6);
// 空地能直穿。第一件落地后只挡所在格，取完后重新放行。
for (const [center,flags,counts,first,last] of [
  [L.fish,{},[1,0],[-.18,-.2],[-.01,.70]],
  [L.out,{},[0,1],[-.41,-.41],[.41,.41]],
  [L.depot,{up300:true},[0,1],[-1.62,-1.215],[1.62,1.215]],
]) {
  const [x,z]=center, start=[x-2.5,z], end=[x+2.5,z];
  const partial=obstacles(flags,...counts);
  assert.ok(!legal([x+first[0],z+first[1]],partial));
  assert.ok(legal([x+last[0],z+last[1]],partial),'空格不应挡路');
  const empty=obstacles(flags,0,0);
  assert.deepEqual(route(start,end,empty),[end]);
  walk(start,5,0,empty);
  assert.ok(dist(start,end)<1e-6,'手动应能穿过空地');
}
// 从四周靠近满堆，允许肩膀贴进边缘，躯干仍受阻。原料南侧紧挨切鱼桌。
for(const [[x,z],flags,edges] of [
  [L.fish,{},[.18+.646,.738-.01,.2+.498]],
  [L.out,{},[.41+.402,.41+.365,.41+.365,.41+.365]],
  [L.depot,{up300:true},[1.62+.402,1.62+.365,1.215+.365,1.215+.365]],
]){
  for(const [i,edge] of edges.entries()){
    const [dx,dz]=[[-1,0],[1,0],[0,-1],[0,1]][i];
    const p=[x+dx*(edge+.6),z+dz*(edge+.6)];
    walk(p,-dx,-dz,obstacles(flags,T.rawCap,T.outCap));
    const margin=dist(p,[x,z])-edge;
    assert.ok(margin>.18 && margin<.26,JSON.stringify({x,z,p,margin}));
  }
}
const aisle = [-4.5, 2.8];
walk(aisle,5,0,obstacles({belt1:true,belt2:true},T.rawCap,T.outCap));
assert.deepEqual(aisle,[.5,2.8],'桌尾横向通道应连续可走');
const u = {};
let checked = 0;
for (const next of [...ORDER, null]) {
  for(const counts of [[0,0],[1,1],[T.rawCap,T.outCap]]) {
    const blocks = obstacles(u,...counts);
    const targets = [L.pool, L.raid, L.drop, L.sale];
    if (!u.belt2) targets.push(L.pickup);
    if (next) targets.push(L.pad[next].p);
    const starts = [L.start, ...targets];
    for (const [a, b, c, d] of blocks) {
      // 贴墙四角与升级时刚好站在新建筑里的情况。
      for (const p of [[a,c],[b,c],[a,d],[b,d],[(a+b)/2,(c+d)/2]]) {
        if (p[0] >= -6.8 && p[0] <= 5.2 && p[1] >= -4.72 && p[1] <= 8.9) starts.push(p);
      }
    }
    for (const start of starts) for (const target of targets) {
      const p = [...start];
      const path = route(p, target, blocks);
      const label = JSON.stringify({ next, start, target, path });
      for (const q of path) {
        for (let step = 0; step < 200 && dist(p, q) > 1e-6; step++) {
          const k = Math.min(1, T.carry / 30 / dist(p, q));
          walk(p, (q[0]-p[0])*k, (q[1]-p[1])*k, blocks);
          assert.ok(legal(p, blocks), label);
        }
        assert.ok(dist(p, q) < 1e-6, label);
      }
      assert.ok(dist(p, target) < 1e-6, label);
      checked++;
    }
  }
  if (next) u[next] = true;
}
console.log(`通过 ${checked} 条路线，包括贴墙、叠加障碍和新建筑脱困`);
