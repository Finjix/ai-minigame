// 无头 Edge 打开源工程糖葫芦版页面（源工程自己的 serve.mjs，端口 SRC_PORT 默认 8019），等 READY，跑一段脚本（async 函数体，可 await import('./core.js') 拿 scene / camera / renderer），打印 JSON。
// 用法：node games/icefish-tanghulu/tools/probe.mjs <脚本.js…> | -e "代码"  [--qs=额外网址参数] [--shot=out.png]
// 几个脚本按顺序在同一个页面里跑（前面的把结果放到 window 上给后面的用），只打印最后一个的返回值
import fs from 'node:fs';
const { default: puppeteer } = await import('puppeteer-core');
const exe = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const argv = process.argv.slice(2);
const shot = (argv.find((a) => a.startsWith('--shot=')) || '').slice(7);
const qs = (argv.find((a) => a.startsWith('--qs=')) || '').slice(5);
const rest = argv.filter((a) => !a.startsWith('--'));
const bodies = rest[0] === '-e' ? [rest[1]] : rest.map((f) => fs.readFileSync(f, 'utf8'));
const PAGE = `http://127.0.0.1:${process.env.SRC_PORT || 8772}/web_tg11_hb/${process.env.SRC_PAGE || 'fullA.html'}?dk49=1.2&bk49=1.12&ok=1.7&ow=0.011&owc=0.011&ss49=0&rc49=0${qs ? '&' + qs : ''}`;
const browser = await puppeteer.launch({ executablePath: exe, headless: true, protocolTimeout: 3600e3,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
  defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 } });
const page = await browser.newPage();
page.on('console', (m) => { if (process.env.VERBOSE) console.error('[page]', m.type(), m.text().slice(0, 400)); });
page.on('pageerror', (e) => console.error('[pageerror]', e.stack || e.message));
const t0 = Date.now();
await page.goto(PAGE, { waitUntil: 'load', timeout: 600e3 });
await page.waitForFunction('window.READY === true', { timeout: 600e3, polling: 500 });
console.error('ready in', ((Date.now() - t0) / 1000).toFixed(1), 's');
let res; for (const body of bodies) res = await page.evaluate(`(async () => { ${body} })()`);
if (shot) { const c = await page.$('canvas'); await c.screenshot({ path: shot }); }
console.log(JSON.stringify(res, null, 1));
await browser.close();
