// 在只读 V72b 页面里烘焙。与其他游戏共用 serve.mjs 和 V17 的 UV 导出器。
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const args = process.argv.slice(2), steps = args.filter(a => !a.startsWith('--'));
const extra = args.find(s => s.startsWith('--qs='))?.slice(5) || '';
const base = 'http://127.0.0.1:' + (process.env.SRC_PORT || 8818);
const url = base + '/web/index.html?art72=old&fish72=old&hero72=old&chef72=old&meat72=old&rq=std&fishhi=1800&fishlo=720&fishtris=4500&' + extra;
const executablePath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await puppeteer.launch({ executablePath, headless: true, protocolTimeout: 3600e3,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
  defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 } });
try {
  const page = await browser.newPage();
  const uv = fs.readFileSync(new URL('../../waterfall-fishing-sushi/tools/bake/bake_chars.js', import.meta.url), 'utf8')
    .replace('./items_v7.js', './items.js');
  await page.setRequestInterception(true);
  page.on('request', r => r.url() === base + '/web/bake_chars.js'
    ? r.respond({ status: 200, contentType: 'text/javascript', body: uv })
    : r.continue());
  page.on('console', m => { if (m.type() === 'error' || process.env.VERBOSE) console.error(m.text().slice(0,1250)); });
  page.on('pageerror', e => console.error(e.stack || e.message));
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'load', timeout: 600e3 });
  await page.waitForFunction('window.READY === true', { timeout: 600e3, polling: 500 });
  console.error('ready', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  await page.evaluate(async () => {
    const {composer} = await import('/web/post.js');
    window.renderSource = composer.render.bind(composer);
    composer.render = () => {};
  });
  for (const step of steps) {
    const src = fs.readFileSync(new URL('./bake/' + step + '.js', import.meta.url), 'utf8');
    const result = await page.evaluate('(async () => {' + src + '})()');
    console.log(step, JSON.stringify(result, null, 1));
  }
} finally {
  await browser.close();
}
