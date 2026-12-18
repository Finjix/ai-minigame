import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

// 原工程出片脚本读全历史角色，首次打开较慢。可用 --keep 保持烘焙页供后续 --attach 重用。
const argv = process.argv.slice(2);
const base = 'http://127.0.0.1:' + (process.env.PORT || 8817);
const pagePath = '/_tmp_v39r87/index.html?fps=60&manifest=/_tmp_v39r87/manifest60.json&wkyc39=85735e&rice51=1&raw55=1&pkr68=1&r70=1&sl71=1&sl71gl=b&sl71bt=a&fish72=1&aa39=0&ssaa=1';
const opts = { protocolTimeout: 900000, defaultViewport: {width:1080, height:1920} };
const attached = argv.includes('--attach'), keep = argv.includes('--keep');
const browser = attached ? await puppeteer.connect({ ...opts, browserURL: 'http://127.0.0.1:9887' }) : await puppeteer.launch({
  ...opts, executablePath: process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args: ['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--hide-scrollbars',...(keep?['--remote-debugging-port=9887']:[])]
});
try {
  const page = attached ? (await browser.pages()).find(p => p.url().startsWith(base)) : await browser.newPage();
  page.on('pageerror', e => console.error(e.stack || e.message));
  page.on('console', m => { if(m.type() === 'error' || m.type() === 'log') console.error(m.text().slice(0,240)); });
  page.on('response', r => {if(!r.ok())console.error('HTTP', r.status(), r.url());});
  if(!attached) await page.goto(base + pagePath, {waitUntil: 'load',timeout: 600000});
  await page.waitForFunction('window.READY === true',{timeout:900000,polling:1000});
  console.error('READY');
  const args = argv.filter(a=>!a.startsWith('--'));
  for(let i=0; i<args.length; i++){
    const code = args[i]==='-e'?args[++i]:fs.readFileSync(args[i],'utf8');
    const result = await page.evaluate('(async()=>{'+code+'\n})()');
    if(result!==undefined) console.log(JSON.stringify(result));
  }
  if(keep) await new Promise(r=>browser.once('disconnected',r));
} finally {
  if(attached && !argv.includes('--close')) browser.disconnect();
  else await browser.close();
}
