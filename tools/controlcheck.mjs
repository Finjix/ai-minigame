// node tools/controlcheck.mjs <游戏名>，使用已启动的本地预览。在出生点附近测试输入，再单独模拟一批收款。
import assert from 'node:assert/strict';
import { withPreview } from './preview.mjs';

const game = process.argv[2];
if (!game) throw new Error('请指定游戏目录名');

const result = await withPreview(game, '', page => page.evaluate(async () => {
  const d = window.__dbg, h = d.GM.state().hero, { canvas, bigPx } = d.world;
  const deadline = performance.now() + 10000;
  const frame = async () => {
    const t = d.st().gameT;
    while (d.st().gameT === t) {
      if (performance.now() >= deadline) throw new Error('输入或收款超时');
      await new Promise(resolve => setTimeout(resolve, 4));
    }
  };
  const send = (type, x = 0, y = 0) => canvas.dispatchEvent(new PointerEvent(type, {
    pointerId: 1, clientX: innerWidth / 2 + x, clientY: innerHeight / 2 + y,
  }));
  const project = ([x, z]) => bigPx(x, 0, z);
  const angle = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
  const error = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 180 / Math.PI;
  const checks = [];
  send('pointerdown');
  for (const [x, y] of [[0.025, 0], [-1, 0], [0, 0], [3, 0], [-10, 0], [8, -8], [-8, 8]]) {
    const p = project(h.p);
    send('pointermove', x, y);
    await frame();
    const q = project(h.p);
    if (!x && !y) {
      if (p[0] !== q[0] || p[1] !== q[1]) throw new Error('摇杆回到原点后仍在移动');
      continue;
    }
    const facing = project([h.p[0] + Math.sin(h.heading), h.p[1] + Math.cos(h.heading)]);
    const target = Math.atan2(y, x);
    checks.push({ x, y, moved: p[0] !== q[0] || p[1] !== q[1],
      movementError: error(angle(p, q) - target), facingError: error(angle(q, facing) - target) });
  }
  send('pointerup');
  const stop = [...h.p];
  await frame();
  const stopped = stop.every((v, i) => h.p[i] === v) && !d.flow.touching;

  // 超出显示上限后继续收款，飞行中转向并花一笔，最后验证能全部付出。
  const wallet = h.cash ?? h.gold, limit = d.T.billDisplay ?? d.T.goldDisplay;
  // 部分游戏的启动资金也在背包里，必须和这批测试收入一起结算。
  const initial = wallet.n + wallet.pending;
  const from = [h.p[0] + 1, 1, h.p[1]];
  for (let i = 0; i < limit + 2; i++) wallet.receive(from, 1);
  while (wallet.pending) await frame();
  const full = wallet.n;
  wallet.receive(from, 2);
  const inFlight = wallet.pending === 2 && wallet.n === full;
  wallet.pop().kill();
  send('pointerdown');
  send('pointermove', 10, -5);
  while (wallet.pending) await frame();
  send('pointercancel');
  const cancelledAt = [...h.p];
  await frame();
  const cancelled = !d.flow.touching && cancelledAt.every((v, i) => h.p[i] === v);
  let paid = 0;
  while (wallet.n && paid < initial + limit + 5) {
    wallet.pop().kill();
    paid++;
  }
  return { checks, stopped, cancelled, inFlight, initial, limit, full, paid, remaining: wallet.n };
}));

console.log(game, result);
for (const c of result.checks) assert.ok(c.moved && c.movementError < 1 && c.facingError < 1);
assert.ok(result.stopped && result.cancelled && result.inFlight);
assert.equal(result.full, result.initial + result.limit + 2);
assert.equal(result.paid, result.full + 1);
assert.equal(result.remaining, 0);
