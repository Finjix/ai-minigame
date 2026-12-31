// node tools/flowcheck.mjs <游戏名> [--speed=3] [--hold|--hold=20|--tap=秒] [--shots=目录]
// 调试用 --q=log=1 --dump=秒，可用 --dumpx="d.GM.G.target" 指定要打印的表达式。
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { capture, withPreview } from './preview.mjs';

const [game, ...args] = process.argv.slice(2);
if (!game) throw new Error('请指定游戏目录名，例如 underwater-log');
const { values } = parseArgs({
  args: args.map(arg => arg === '--hold' ? '--hold=Infinity' : arg),
  options: Object.fromEntries(['speed', 'hold', 'tap', 'shots', 'q', 'dump', 'dumpx'].map(key => [key, { type: 'string' }])),
});
const { speed = '3', shots, q = '', dump, dumpx } = values;
const hold = Number(values.hold ?? 0);
const tap = Number(values.tap ?? 0);
if (!(speed > 0 && hold >= 0 && tap >= 0) || (hold && tap)) {
  throw new Error('请指定正数倍速，--hold 和 --tap 任选其一');
}

const logs = [];
function log(line) {
  if (!/\[flow\]|\[tgt\]|download|game end|error/i.test(line)) return;
  console.log(line);
  logs.push(line);
}

function prepareFlowCheck(hold, tap) {
  // 日志只保留一位小数。直接在渠道回调里取时间，避免把 59.96 秒算成 60 秒。
  window.super_html = {
    game_end() { this.end = __dbg.st().gameT; },
    download() { this.jump = __dbg.st().gameT; },
  };

  // 在首帧按住，避免高倍速下等待浏览器响应时已经进入自动玩。
  let releaseAt = Number(hold);
  if (!releaseAt && !tap) return;
  window.__ready = () => {
    const d = window.__dbg;
    const f = d.flow;
    const timer = setInterval(update, 10);
    update();
    function update() {
      if (f.ended) return clearInterval(timer);
      const t = d.st().gameT;
      if (d.mid().on || t < tap) return;
      if (!releaseAt) releaseAt = t + 0.2;
      if (t < releaseAt) {
        f.touching = true;
        if (f.firstTouch === Infinity) f.firstTouch = t;
        return;
      }
      f.touching = false;
      f.lastTouch = f.relT = t;
      console.log(`[flow] ${tap ? 'tap' : 'hold'} release t=${t.toFixed(2)} busy=${d.GM.busy(t)}`);
      clearInterval(timer);
    }
  };
}

async function dumpState(page) {
  await page.waitForFunction(t => __dbg.st().gameT >= t || __dbg.flow.jumped, { polling: 20, timeout: 600_000 }, Number(dump));
  await page.evaluate(`(() => {
    const d = __dbg, h = d.GM.state().hero;
    if (d.st().gameT < ${Number(dump)}) return;
    const result = ${dumpx || `{
      t: d.st().gameT, target: d.GM.G.target, p: h.p, path: h.path, inWater: h.inWater,
      carry: Object.fromEntries(Object.entries(h).filter(([, v]) => v?.items).map(([k, v]) => [k, v.n]))
    }`};
    console.log('[flow] dump ' + JSON.stringify(result));
  })()`);
}

async function saveEndShots(page) {
  fs.mkdirSync(shots, { recursive: true });
  for (const seconds of [1, 4]) {
    const image = await capture(page, `d.flow.ended && d.st().gameT >= d.flow.endT + ${seconds}`);
    fs.writeFileSync(path.join(shots, `${game}_end+${seconds}s.jpg`), image);
  }
}

const { end, jump, wonAt } = await withPreview(game, `speed=${speed}&${q}`, async page => {
  await Promise.all([
    page.waitForFunction(() => window.__dbg.flow.jumped, { polling: 50, timeout: 600_000 }),
    shots && saveEndShots(page),
    dump && dumpState(page),
  ]);
  return page.evaluate(() => {
    const { end, jump } = window.super_html;
    const { GM, T } = __dbg;
    const wonAt = Number.isFinite(GM.G.endAt) ? GM.G.endAt - T.endAfter : null;
    return { end, jump, wonAt };
  });
}, { log, setup: page => page.evaluateOnNewDocument(prepareFlowCheck, values.hold, tap) });

// 核对实际发出的事件，无法从日志确认的步骤不能算通过。
const errors = [];
const find = (event, from = 0) => logs.findIndex((line, i) => i >= from && line.startsWith('[flow] ' + event));
const time = index => Number(logs[index]?.match(/\bt=([\d.]+)/)?.[1]);
const near = (a, b) => Math.abs(a - b) < 0.06;
const start = time(find('auto '));
const open = find('mid open ');
const close = find('mid close timeout');
const unlocks = logs.filter(line => line.startsWith('[flow] unlock '))
  .map(line => line.split(' ').slice(2, 4).join(' '));

if (!hold && (!tap || tap > 1.5) && !near(start, 1.5)) errors.push('开局未在 1.5 秒自动玩');
if (hold === Infinity) {
  if (!near(end, 115)) errors.push('持续按住应在 115 秒结束');
  if (find('auto ') >= 0) errors.push('持续按住时进入了自动玩');
} else if (tap || hold) {
  const release = find(tap ? 'tap release' : 'hold release');
  const delay = time(find('auto ', release + 1)) - time(release);
  if (!(delay >= 2.45 && delay <= 10.6)) errors.push('松手后未在 2.5–10.5 秒内恢复自动玩');
  else console.log(`松手后 ${delay.toFixed(2)} 秒恢复自动玩`);
}
if (wonAt === null || wonAt >= 60) {
  if (!near(time(open), 60) || close <= open) errors.push('中间页应在 60 秒弹出并在倒计时后关闭');
  if (start < time(open) && find('auto ', close + 1) >= 0) errors.push('关闭中间页后重复接管');
} else if (open >= 0) {
  errors.push('已经通关，仍弹出了中间页');
}
if (!hold && wonAt === null) errors.push('自动玩超时，未完成最后一次解锁');
else if (!hold && !tap) {
  // 营地四版与手动同速，完整路线经过中间页。其他试玩仍应在首个中间页之前完成。
  const normalCamp = ['snow-camp','snow-camp-23','snow-camp-24','desert-well-25'].includes(game);
  if (normalCamp) {
    if (wonAt < 60 || end >= 115) errors.push('营地常速路线应经过中间页，并在封顶前完成建设和结尾');
  } else if (wonAt >= 60) errors.push('自动玩未在 60 秒前通关');
}
if (!(jump - end >= 5 && jump - end < 5.05)) errors.push('结束页应在显示 5 秒后跳转');

const downloads = logs.filter(line => line.includes('playable_controller download:'));
if (downloads.length !== 1 || !downloads[0].includes('download: auto')) errors.push('应只触发一次自动跳转');
const beforeJump = logs.slice(0, logs.indexOf(downloads[0]));
const marks = beforeJump.flatMap(line => line.match(/^\[flow\] time (\d+)s/)?.slice(1) ?? []);
const expected = [30, 60, 70, 80, 90, 100, 110, 120].filter(s => s <= jump);
if (marks.join() !== expected.join()) errors.push(`跳转前时长打点应为 ${expected}，实际 ${marks}`);

console.log(`解锁 ${unlocks.join('、') || '无'}，中间页${open < 0 ? '未弹出' : time(open) + ' 秒弹出'}`);
if (errors.length) {
  console.error('✗ ' + errors.join('\n✗ '));
  process.exitCode = 1;
} else {
  console.log(`✓ ${hold === Infinity ? '持续按住' : '自动玩 ' + start + ' 秒'}，结束 ${end.toFixed(2)} 秒，跳转 ${jump.toFixed(2)} 秒，打点 ${marks.length} 条`);
}
