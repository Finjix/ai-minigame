// 启动预览后在根目录执行 node games/waterfall-fishing-sushi/tools/variantcheck.mjs
// 观察真实主循环中的入库、出库和收款。只在测试页面给现有方法加计数，不往发布包里放测试数据。
import assert from 'node:assert/strict';
import { withPreview } from '../../../tools/preview.mjs';

function watch() {
  window.__ready = () => {
    const { GM, T } = window.__dbg;
    const { hero, intake, outStack, carousel, counter, front } = GM.state();
    const grill = (counter ?? carousel).grill;
    const batches = new Map();
    let normal = 0, gold = 0, made = 0, sales = 0, bills = 0, remote = 0, afterEnd = 0;
    const opening = hero.pack.n + (carousel?.n || 0);
    let invalid = 0, cooked = 0, restocked = 0;
    const wrap = (obj, key, fn) => {
      const method = obj[key];
      obj[key] = function (...args) {
        const result = method.apply(this, args);
        fn(result, ...args);
        return result;
      };
    };
    wrap(hero.fish, 'add', () => {
      if (hero.inWater) batches.set(GM.G.t, (batches.get(GM.G.t) || 0) + 1);
    });
    if (hero.pack.items.some(it => it.type !== 'fillet')) invalid++;
    const heated = new Set();
    wrap(grill, 'load', (ok, e) => {
      if (!ok) return;
      cooked++;
      if (e !== hero) restocked++;
      const place = grill.places.find(p => p.item && !heated.has(p.item));
      if (place?.item.type === 'slice') heated.add(place.item);
      else invalid++;
    });
    wrap(grill, 'update', () => {
      for (const place of grill.places) {
        if (!place.item) continue;
        const done = (GM.G.t - place.start) / T.roastDt >= 1;
        if (place.item.type !== (done ? 'pack' : 'slice')) invalid++;
      }
    });
    if (carousel) {
      wrap(carousel, 'update', () => {
        for (const { item } of carousel.slots) {
          if (item && (item.type !== 'pack' || !heated.has(item))) invalid++;
        }
      });
    }
    wrap(intake, 'pop', it => { if (it.type === 'goldFish') gold++; else normal++; });
    wrap(outStack, 'add', (_, it) => {
      if (it.type !== 'fillet') invalid++;
      made++;
    });
    wrap(hero.cash, 'receive', (_, from, count) => {
      sales++;
      bills += count;
      const cu = front.find(c => c.p[0] === from[0] && c.lastGot === GM.G.t);
      if (!cu || cu.head.items.some(it => it.type !== 'pack' || !heated.has(it))
        || T.packPrice !== count * T.billVal) invalid++;
      if (GM.G.ended) afterEnd++;
      if (hero.p[1] < 4 && Math.hypot(...hero.vel) > 0.2) remote++;
    });

    // game_end 在这一步的场景更新前发生。在途餐盒和在途款各计一次。
    window.super_html = {
      game_end() {
        const s = GM.state();
        const left = hero.pack.n + s.helper.pack.n + outStack.n + (carousel?.n || 0)
          + grill.n + s.front.reduce((sum, c) => sum + c.inFly, 0);
        const hotLeft = grill.n + (carousel?.n || 0) + front.reduce((sum, c) => sum + c.inFly, 0);
        const spent = Object.values(s.tiles).reduce((sum, tile) => sum + tile.price - tile.left, 0);
        window.stats = {
          stages: Object.keys(GM.G.unlocked), batch: Math.max(0, ...batches.values()),
          normal, gold, made, opening, sales, remote, left, bills,
          distributed: (hero.cash.n + hero.cash.pending) * T.billVal + spent,
          revenue: sales * T.packPrice, accounting: bills * T.billVal,
          processing: normal + gold * (T.goldYield || 0) - made,
          invalid, cooked, hotLeft, restocked,
        };
      },
      download() { window.stats.afterEnd = afterEnd; },
    };
  };
}

const offset = process.argv.includes('--mirror') ? 3 : 0;
for (const n of [10, 11]) {
  const game = 'waterfall-fishing-sushi-' + (n + offset);
  const result = await withPreview(game, 'speed=3', async page => {
    await page.waitForFunction(() => window.__dbg.flow.jumped, { timeout: 90000 });
    return page.evaluate(() => window.stats);
  }, { setup: page => page.evaluateOnNewDocument(watch) });
  console.log(game, result);
  const gold = n === 10;
  assert.deepEqual(result.stages, gold ? ['staff', 'hire', 'belt'] : ['hire', 'belt', 'staff']);
  assert.equal(result.batch, gold ? 3 : 1);
  assert.equal(result.gold > 0, gold);
  assert.equal(result.opening, gold ? 0 : 6);
  assert.ok(result.processing >= 0 && result.processing <= (gold ? 3 : 1));
  assert.equal(result.made + result.opening, result.sales + result.left);
  assert.equal(result.accounting, result.revenue);
  assert.equal(result.distributed, result.revenue);
  assert.equal(result.afterEnd, 0);
  assert.ok(result.remote > 0);
  assert.equal(result.invalid, 0);
  assert.equal(result.cooked, result.sales + result.hotLeft);
  assert.ok(result.restocked > 0);
}
