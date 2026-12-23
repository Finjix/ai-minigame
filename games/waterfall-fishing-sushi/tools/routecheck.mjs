// 预览服务启动后执行。固定 60 帧的模拟时钟，在相同开场库存下用摇杆对比各条路线。
// 本测试跳过绘制以便快速对比选择和收益。画面与真实时长用 flowcheck、微信模拟器另测。
import assert from 'node:assert/strict';
import { withPreview } from '../../../tools/preview.mjs';

function useClock() {
  const frames = [];
  let now = 0;
  performance.now = () => 1000 + now * 1000;
  window.requestAnimationFrame = callback => frames.push(callback);
  window.tick = t => { now = t; frames.splice(0).forEach(callback => callback()); };
}

function playRoute(goal) {
  const { world, GM, flow, T } = window.__dbg;
  const { hero, carousel } = GM.state();
  const { canvas, bigPx } = world;
  world.renderer.render = () => {};
  let frame = 0, maxGrill = 0, sales = 0, hot = 0;
  const receive = hero.cash.receive;
  hero.cash.receive = (from, count) => {
    sales++;
    if (count * T.billVal === T.packPrice) hot++;
    receive(from, count);
  };
  function tick() {
    window.tick(++frame / 60);
    if (carousel) maxGrill = Math.max(maxGrill, carousel.grill.n);
  }
  const send = (type, x = 0, y = 0) => canvas.dispatchEvent(new PointerEvent(type, {
    pointerId: 1, clientX: 200 + x, clientY: 340 + y,
  }));
  send('pointerdown');
  function moveTo([x, z]) {
    const [u, v] = bigPx(x, 0, z), deadline = frame + 180;
    while (frame < deadline) {
      const [a, b] = hero.p;
      if (Math.hypot(x - a, z - b) < 0.065) break;
      const [cx, cy] = bigPx(a, 0, b), k = 12 / Math.hypot(u - cx, v - cy);
      send('pointermove', (u - cx) * k, (v - cy) * k);
      tick();
    }
  }
  moveTo(goal);
  if (goal[2]) {
    // 只给一部分鱼片加热，带着剩余鱼片去旧柜台，验证生鱼片不能变现。
    send('pointermove');
    while (hero.pack.n > 4 && frame < 240) tick();
    moveTo([0.35, 5.12]);
  }
  send('pointermove');
  while (frame < (carousel ? 1440 : 250)) tick();
  const before = {
    auto: flow.auto, raw: hero.pack.n, maxGrill, sales, hot, money: hero.cash.n * T.billVal,
    fish: hero.fish.n, gold: hero.fish.items.filter(f => f.type === 'goldFish').length,
  };
  send('pointerup');
  while (!flow.jumped && frame < 8500) tick();
  return { before, complete: Number.isFinite(GM.G.endAt) && flow.jumped };
}

// 加 --mirror 时用相同的世界目标测试 13、14，bigPx 会给出镜像后的摇杆方向。
const offset = process.argv.includes('--mirror') ? 3 : 0;
for (const [name, n, goal] of [
  ['浅水扫网', 10, [-1.86, -4.23]], ['桥头捞金鱼', 10, [0.38, -5.65]],
  ['只去旧柜台', 11, [0.35, 5.12]], ['满炉', 11, [1.49, 2.72]], ['半炉后去旧柜台', 11, [1.49, 2.72, true]],
]) {
  const { before: b, complete } = await withPreview('waterfall-fishing-sushi-' + (n + offset), 'raf=step',
    page => page.evaluate(playRoute, goal), { setup: page => page.evaluateOnNewDocument(useClock) });
  console.log(name, b, '自动接管后通关', complete);
  assert.ok(!b.auto && complete);
  if (n === 10) {
    assert.ok(b.fish > 0);
    assert.equal(b.gold > 0, name === '桥头捞金鱼');
  } else {
    if (name === '只去旧柜台') assert.deepEqual([b.raw, b.maxGrill, b.sales, b.money], [6, 0, 0, 0]);
    else if (name === '满炉') assert.deepEqual([b.raw, b.maxGrill, b.sales, b.money], [0, 6, 6, 240]);
    else assert.ok(b.maxGrill > 0 && b.maxGrill < 6);
    assert.equal(b.sales, b.maxGrill);
    assert.equal(b.hot, b.sales);
    assert.equal(b.money, b.sales * 40);
    assert.equal(b.raw + b.sales, 6);
  }
}
