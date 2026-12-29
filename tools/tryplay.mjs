// 微信服务商平台操作。上传代码用微信开发者工具，完整步骤见 docs/tryplay-upload.md。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { parseArgs } from 'node:util';
import puppeteer from 'puppeteer-core';
import { browserPath } from './preview.mjs';
import { assertAllOffline } from './tryplay-gate.mjs';

const dir = path.resolve(import.meta.dirname, '../build/tryplay');
const port = 9333;
const browserURL = `http://127.0.0.1:${port}`;
const service = 'https://fuwu.weixin.qq.com/service';
const tryplay = 'https://fuwu.weixin.qq.com/service-provider/miniGames/tryplay';
const cgi = '/cgi-bin/gamewxagchannelwap/';

const { values, positionals: [command, ...args] } = parseArgs({
  allowPositionals: true,
  options: {
    org: { type: 'string', default: '上海青笛科技有限公司' },
    game: { type: 'string', default: '无尽冬日' },
    bind: { type: 'string', default: 'wxada4175c8b2a9864' },
    help: { type: 'boolean', short: 'h' },
  },
});
const usage = `node tools/tryplay.mjs <命令>
  start / stop                    启动或关闭专用 Edge
  login [--org 企业名]            登录并选择企业
  games                           查看可关联的小游戏
  list [关键词]                   查找试玩 AppID
  create <名称> [--game 名称] [--bind 小游戏AppID]
  versions <试玩AppID…>           查看开发版本
  release-check <试玩AppID> [--bind 小游戏AppID]
                                  只读上线门禁，旧版未全部下线或状态不明时退出失败
  qr <试玩AppID…>                 保存最新开发版本的体验码`;

async function running() {
  try {
    return (await fetch(browserURL + '/json/version')).ok;
  } catch {
    return false;
  }
}

async function start() {
  fs.mkdirSync(dir, { recursive: true });
  if (await running()) return;
  spawn(browserPath, [
    '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(dir, 'profile')}`,
    '--no-first-run', '--disable-extensions', '--window-size=1400,900', 'about:blank',
  ], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  for (let i = 0; i < 30; i++) {
    await wait(500);
    if (await running()) return;
  }
  throw new Error('Edge 未启动，请检查 CHROME_PATH');
}

// 平台可能重复使用按钮文字。只点击最后一个可见且文字相同的元素。
async function clickText(frame, label, selector = '*') {
  const element = await frame.waitForFunction((label, selector) =>
    [...document.querySelectorAll(selector)].findLast(el => el.offsetParent && el.innerText?.trim() === label),
    {}, label, selector);
  await element.evaluate(el => el.click());
}

async function login(page) {
  await page.goto(service, { waitUntil: 'networkidle2' });
  const loggedIn = async () => (await (await fetch('/ngi/getuserinfo')).json()).success === true;
  if (await page.evaluate(loggedIn)) return;

  // 首页显示的是占位图，点击登录后才返回本次扫码地址。
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/ngi/getWxQrCodeInfo')),
    clickText(page, '登录', 'button'),
  ]);
  const qr = (await response.json()).data?.qrCodeUrl;
  if (!qr) throw new Error('未取得登录二维码');
  const file = path.join(dir, 'login-qr.jpg');
  const image = await fetch('https://open.weixin.qq.com' + qr);
  fs.writeFileSync(file, Buffer.from(await image.arrayBuffer()));
  console.log('QR ' + file);
  await page.waitForFunction(loggedIn, { polling: 3000, timeout: 300_000 });
}

async function openPlatform(page) {
  await page.goto(tryplay, { waitUntil: 'networkidle2' });
  if (command === 'login') {
    await page.waitForFunction(() =>
      document.body.innerText.includes('选择登录账号') || document.querySelector('iframe[src*="game.weixin.qq.com"]'));
    if (await page.evaluate(() => document.body.innerText.includes('选择登录账号'))) {
      await clickText(page, values.org);
      await page.waitForNetworkIdle();
      await page.goto(tryplay, { waitUntil: 'networkidle2' });
    }
  }
  const frame = await page.waitForFrame(f => f.url().startsWith('https://game.weixin.qq.com/'));
  await frame.waitForFunction(() => /试玩AppID管理|去制作/.test(document.body.innerText));
  if (!await frame.evaluate(() => document.body.innerText.includes('试玩AppID管理'))) {
    await clickText(frame, '去制作');
    await frame.waitForFunction(() => document.body.innerText.includes('试玩AppID管理'));
  }
  return frame;
}

// 数据接口与试玩管理页同源，在 iframe 内请求。
const data = (frame, endpoint, options) => frame.evaluate(async (url, options) => {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok || result.errcode || !result.data) throw new Error(result.errmsg || '平台未返回数据，请检查登录状态');
  return result.data;
}, cgi + endpoint, options);

async function accounts(frame, name = '', appid = '') {
  const filter = { bind_appid: '', appid, playable_nick_name: name };
  const query = encodeURIComponent(JSON.stringify({ cur_page: 0, per_page: 99, filter }));
  return (await data(frame, 'getplayableaccountlistforfuwu?data=' + query)).account_list || [];
}

async function games(frame) {
  return (await data(frame, 'getplayablebindminigamelist')).playable_game_list || [];
}

async function create(frame, name) {
  const sameName = async () => (await accounts(frame, name)).find(a => a.playable_nick_name === name);
  let account = await sameName();
  const status = account ? 'EXISTS' : 'CREATED';
  if (!account) {
    const game = (await games(frame)).find(g => g.appname === values.game);
    if (game?.appid !== values.bind) throw new Error(`请核对「${values.game}」的 AppID，平台返回 ${game?.appid}`);
    await clickText(frame, '创建试玩广告', 'button');
    const dialog = await frame.waitForSelector('.weui-desktop-dialog:has(.name-input input)', { visible: true });
    // 平台可能保留上次输入的名称。
    const input = await dialog.$('.name-input input');
    await input.evaluate(el => el.select());
    await input.type(name);
    await dialog.$eval('.game-select input', el => el.click());
    await clickText(frame, values.game, '.weui-desktop-dropdown__list-ele__text');
    await frame.waitForFunction((dialog, game) => dialog.querySelector('.game-select input').value === game, {}, dialog, values.game);
    if (await input.evaluate(el => el.value) !== name) throw new Error('试玩名称与输入不符，已停止提交');
    await dialog.$eval('.confirm-button button', el => el.click());

    // 提交只做一次，等待列表同步。
    for (let i = 0; i < 20 && !account; i++) {
      await wait(500);
      account = await sameName();
    }
    if (!account) throw new Error('已提交，列表尚未更新。请先到平台核对');
  }
  console.log(`${status} ${account.appid} bind=${account.bind_appid} ${name}`);
  if (account.bind_appid !== values.bind) throw new Error('同名试玩关联的小游戏与 --bind 不符');
  console.log('APPID ' + account.appid);
}

function onlineVersions(frame, id, page) {
  return data(frame, 'getplayableversionlistforfuwu', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ cur_page: page, per_page: 10, appid: id, filter: { version_nick_name: '' } }),
  });
}

async function releaseCheck(frame, id) {
  const account = (await accounts(frame, '', id)).find(a => a.appid === id);
  if (!account || account.bind_appid !== values.bind) throw new Error(`无法确认 ${id} 关联的小游戏为 ${values.bind}，禁止上线`);
  const count = await assertAllOffline(id, page => onlineVersions(frame, id, page));
  console.log('PASS', id, account.playable_nick_name, count ? `${count} 个旧版均已下线` : '无历史版本');
}

async function previewCode(frame, id, version) {
  const { preview_appid } = await onlineVersions(frame, id, 0);
  if (!preview_appid) throw new Error('平台未返回 preview_appid');
  const query = new URLSearchParams({ appid: preview_appid, path: version.preview_path });
  const bytes = await frame.evaluate(async url => {
    const response = await fetch(url);
    if (!response.ok) throw new Error('未取得体验码');
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, cgi + 'getwxagappqrcodeforfuwu?' + query);
  const file = path.join(dir, `preview-${id}.jpg`);
  fs.writeFileSync(file, Buffer.from(bytes));
  console.log(`QR ${file}\t${version.custom_version}\t${version.version_nick_name}`);
}

async function versions(frame, id) {
  const { version_list: list } = await data(frame, 'getplayablebizversionlistforfuwu?appid=' + encodeURIComponent(id));
  if (!list?.length) return console.log(`${id}\t（没有开发版本）`);
  if (command === 'qr') return previewCode(frame, id, list[0]);
  for (const item of list) {
    const date = new Date(item.commit_time * 1000).toLocaleString('zh-CN');
    console.log([id, item.custom_version, date, item.user_name, item.version_nick_name, item.playable_outid].join('\t'));
  }
}

async function run(page) {
  if (command === 'login') await login(page);
  const frame = await openPlatform(page);
  switch (command) {
    case 'login':
      console.log('LOGGED IN', (await games(frame)).map(g => g.appname + '=' + g.appid).join(' '));
      break;
    case 'games':
      for (const g of await games(frame)) console.log(`${g.appname}\t${g.appid}`);
      break;
    case 'list':
      for (const a of await accounts(frame, args[0])) console.log(`${a.appid}\tbind=${a.bind_appid}\t${a.playable_nick_name}`);
      break;
    case 'create':
      await create(frame, args[0]);
      break;
    case 'release-check':
      await releaseCheck(frame, args[0]);
      break;
    case 'versions':
    case 'qr':
      for (const id of args) await versions(frame, id);
  }
}

async function main() {
  if (values.help || !command) return console.log(usage);
  if (command === 'stop') {
    if (await running()) await (await puppeteer.connect({ browserURL })).close();
    return;
  }
  if (!['start', 'login', 'games', 'list', 'create', 'versions', 'qr', 'release-check'].includes(command)) throw new Error(usage);
  if (command === 'release-check' && (args.length !== 1 || !args[0])) throw new Error(usage);
  if (['create', 'versions', 'qr'].includes(command) && !args[0]) throw new Error(usage);
  await start();
  if (command === 'start') return console.log('Edge 在 ' + port);

  const browser = await puppeteer.connect({ browserURL, defaultViewport: { width: 1400, height: 900 } });
  try {
    const page = await browser.newPage();
    try {
      await run(page);
    } finally {
      await page.close();
    }
  } finally {
    await browser.disconnect();
  }
}

main().catch(error => {
  console.error('ERR ' + error.message);
  process.exitCode = 1;
});
