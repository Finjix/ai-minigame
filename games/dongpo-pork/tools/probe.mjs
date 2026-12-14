// 无头 Edge 打开源工程页面（tools/serve.mjs 以素材包 源码/ 为根，端口 SRC_PORT 默认 8773），等 READY，按顺序跑几段脚本
// （async 函数体，可 await import('./core.js') 拿 scene / camera / renderer，和页面是同一个模块实例），打印最后一段的返回值。
// 用法：node games/dongpo-pork/tools/probe.mjs <脚本.js…> | -e "代码"  [--qs=额外网址参数] [--page=web_d14_v7|web_nohall16] [--shot=out.png]
import fs from 'node:fs';
const { default: puppeteer } = await import('puppeteer-core');
const exe = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const argv = process.argv.slice(2);
const opt = (k) => (argv.find((a) => a.startsWith(`--${k}=`)) || '').slice(k.length + 3);
const shot = opt('shot'), qs = opt('qs'), pg = opt('page') || 'web_d14_v7';
const rest = argv.filter((a) => !a.startsWith('--'));
const bodies = rest[0] === '-e' ? [rest[1], ...rest.slice(2).map((f) => fs.readFileSync(f, 'utf8'))] : rest.map((f) => fs.readFileSync(f, 'utf8'));
const PAGE = `http://127.0.0.1:${process.env.SRC_PORT || 8773}/${pg}/index.html?${qs}`;
const browser = await puppeteer.launch({ executablePath: exe, headless: true, protocolTimeout: 3600e3,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
  defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 } });
const page = await browser.newPage();
page.on('console', (m) => { if (process.env.VERBOSE) console.error('[page]', m.type(), m.text().slice(0, 400)); });
page.on('pageerror', (e) => console.error('[pageerror]', e.stack || e.message));
const t0 = Date.now();
await page.goto(PAGE, { waitUntil: 'load', timeout: 600e3 });
await page.waitForFunction('window.READY === true', { timeout: 1800e3, polling: 500 });
console.error('ready in', ((Date.now() - t0) / 1000).toFixed(1), 's');
let res; for (const body of bodies) res = await page.evaluate(`(async () => { ${body} })()`);
if (shot) { const c = await page.$('canvas'); await c.screenshot({ path: shot }); }
console.log(JSON.stringify(res, null, 1));
await browser.close();
