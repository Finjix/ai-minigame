// 流程回归和定格截图共用同一套浏览器、预览地址和画布捕获方式。
import puppeteer from 'puppeteer-core';

export const browserPath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

export async function withPreview(game, query, run, { log = () => {}, setup } = {}) {
  const browser = await puppeteer.launch({
    executablePath: browserPath,
    args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
    defaultViewport: { width: 405, height: 720, deviceScaleFactor: 2 },
  });
  try {
    const page = await browser.newPage();
    const failed = Promise.withResolvers();
    page.on('pageerror', failed.reject);
    page.on('console', message => {
      const line = message.text();
      if (line.includes('playable fail')) failed.reject(new Error(line));
      log(line);
    });
    const url = `http://127.0.0.1:${process.env.PORT || 8770}/games/${game}/index.html?raf=timer&${query}`;
    async function play() {
      await setup?.(page);
      const response = await page.goto(url);
      if (!response.ok()) throw new Error(`HTTP ${response.status()}  ${url}`);
      await page.waitForFunction(() => window.__dbg?.st().ready, { polling: 50 });
      return run(page);
    }
    return await Promise.race([play(), failed.promise]);
  } finally {
    await browser.close();
  }
}

// 让游戏在满足条件的那一帧暂停，下一次绘制结束时由 main.js 返回 JPEG。
export async function capture(page, condition) {
  await page.waitForFunction(`(() => {
    const d = window.__dbg;
    if (!(${condition})) return false;
    d.paused = true;
    return true;
  })()`, { polling: 20, timeout: 600_000 });
  const data = await page.evaluate(() => new Promise(resolve => {
    window.__cap = image => {
      window.__dbg.paused = false;
      resolve(image);
    };
  }));
  return Buffer.from(data.split(',')[1], 'base64');
}
