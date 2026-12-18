// 只替换声音、绘图与埋点，沿用真正的角色移动、帮手、钱包和物品飞行回调。
// 此处只测玩法，接管、暂停和结束时间由根目录 tools/flowcheck.mjs 检查。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { build } from 'esbuild';
import { L, T } from '../src/config.js';
import { route, steer } from '../src/navigation.js';
import { dist } from '../../../shared/playable/util.js';

const result = await build({
  entryPoints: [fileURLToPath(new URL('../src/game.js', import.meta.url))],
  bundle: true, format: 'cjs', write: false,
  plugins: [{
    name: 'logic',
    setup(b) {
      b.onResolve({ filter: /\/(fx|platform|audio)\.js$/ }, a => ({ path: a.path, namespace: 'stub' }));
      b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
        contents: 'export const query={}, report=()=>{}, play=()=>{}, flash=()=>{}, puff=()=>{}, updateTarget=()=>{}, updatePath=()=>{}, updateFx=()=>{};',
      }));
    },
  }],
});
const script = new vm.Script(result.outputFiles[0].text);
const meta = JSON.parse(fs.readFileSync(new URL('../minigame/assets/env/meta.json', import.meta.url)));

// 卸货途中只剩一两份时也要居中。检查掉头当帧，不能依赖上帧的偏移。
{
  const module = {};
  script.runInNewContext({ module });
  const { G, build, loosePos, billPos } = module.exports;
  build(meta);
  const h = G.hero;
  for (const a of [0, Math.PI, .7, .7 - Math.PI]) {
    h.heading = a;
    const local = ([x,,z]) => {
      const dx=x-h.p[0], dz=z-h.p[1];
      return [dx*Math.cos(a)-dz*Math.sin(a), -dx*Math.sin(a)-dz*Math.cos(a)];
    };
    h.loose=0;
    for (const i of [0,T.billDisplay-1]) {
      const [x,depth]=local(billPos(i));
      assert.ok(Math.abs(x)<1e-6 && depth>.403+.113 && depth<.54, '单背钞票应靠近后背且避开跑姿');
    }
    h.boxes=1;
    assert.ok(Math.abs(local(billPos(0))[1]-.605)<1e-6, '手托餐盒时保留原位');
    h.boxes=0;
    for (h.loose=1; h.loose<=48; h.loose++) {
      const [cashX, depth] = local(billPos(0));
      let sum = 0;
      for (let i=0; i<h.loose; i++) {
        const [x, back] = local(loosePos(h,i));
        sum += x;
        assert.ok(back > .6 && depth-back > .25+.113, '钞票应在肉后方');
      }
      assert.ok(Math.abs(cashX)+Math.abs(sum)<1e-6, '肉和钞票都应居中');
    }
  }
}

function simulate(fps, mode = '自动玩') {
  const surplus=mode==='带余货', expansion=mode==='手动扩建', overstock=mode==='连续投料';
  const module = {};
  script.runInNewContext({ module });
  const gm = module.exports;
  gm.build(meta);
  const g = gm.G, h = g.hero;
  let manual = false, carried = false, unloaded = false, maxFeed = 0;
  for (let frame = 1; frame < T.cap * fps; frame++) {
    const t = frame / fps;
    // 在钱够铺带时，模拟玩家先捡三份散寿司，随后带着余货买下传送带，再交回自动玩。
    const funds = (h.cash.n + h.cash.pending + g.sold - g.served) * T.billVal;
    if (surplus && g.level === 1 && funds >= L.pads[1].price && !manual) {
      h.p = [...L.collect];
      manual = true;
    }
    if (surplus && manual && h.loose >= 3 && !carried) {
      h.p = [...L.pads[1].stand];
      carried = true;
    }
    if (h.belt) manual = false;
    if (expansion && g.level === 1 && g.storeAt === Infinity && (manual || funds >= L.store.price)) {
      h.p = [...L.store.p];
      manual = true;
    }
    if (g.storeAt <= t) manual = false;
    // 先装满打包机和托盘，再搬一趟散寿司交回自动玩。
    if (overstock && h.floor && !carried) {
      manual = true;
      if (!h.loose) h.p = [...L.collect];
      if (h.loose === T.carry*T.perBox) {
        h.p = [...L.feed];
        if (g.feed >= 72 && g.tray === T.trayCap) {
          manual = false;
          carried = true;
        }
      }
    }
    gm.input.active = t < T.start || manual;
    gm.update(t, 1 / fps, !gm.input.active);
    maxFeed = Math.max(maxFeed, g.feed);
    if (h.belt && carried && h.loose === 0) unloaded = true;

    const label = fps + ' fps, t=' + t.toFixed(2);
    const flying = g.flights.filter(f => f.kind === 'box').length;
    assert.equal(g.packed, g.tray + h.boxes + (g.worker?.boxes || 0) + flying + g.served, '餐盒 ' + label);
    assert.equal(g.made, g.pile + g.tube.length + g.transit + h.loose + g.feed + g.packed * T.perBox, '寿司 ' + label);
    assert.equal(T.initial + g.served * T.billVal, g.spent + (h.cash.n + h.cash.pending) * T.billVal, '现金 ' + label);
    if (t >= g.endAt) break;
  }
  if (surplus) assert.ok(carried && unloaded, '带着余货解锁后没有卸完');
  if (overstock) assert.ok(carried && maxFeed >= 120, '托盘满后仍应允许卸货');
  assert.deepEqual(Object.keys(g.unlocked), ['chef2', 'chef3', 'chef4', 'chef5', ...L.pads.map(p => p.id)]);
  const extra = expansion ? L.store.price : 0;
  assert.equal(g.storePaid, extra, '扩建扣款');
  assert.equal(g.spent, T.initial + L.pads.reduce((sum, p) => sum + p.price, 0) + extra);
  assert.ok(g.endAt < T.cap);
  console.log(fps, 'fps', mode, '最后解锁', g.rushAt.toFixed(2), '交付', g.served);
}

for (const fps of [24, 30, 60]) simulate(fps);
for (const mode of ['带余货', '手动扩建', '连续投料']) simulate(30, mode);

const stops = [L.collect, L.tray, L.desk, L.hand, L.till, ...L.pads.map(p => p.stand)];
let count = 0;
for (const belt of [false, true]) {
  const targets = [...stops, belt ? L.deposit : L.feed];
  for (const from of [...targets, [2, 7.4], [-2, 12.9], [6.8, 5.51]]) for (const to of targets) {
    const actor = { p: [...from], heading: 0, floor: true, belt };
    for (let i = 0; i < 200 && dist(actor.p, to) > .07; i++) {
      steer(actor, route(actor, to), T.speed, 1 / 24);
    }
    assert.ok(dist(actor.p, to) < .07, JSON.stringify({ from, to, belt, p: actor.p }));
    count++;
  }
}
console.log('通过', count, '条楼下路线');
