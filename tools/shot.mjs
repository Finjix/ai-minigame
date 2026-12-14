// node tools/shot.mjs <游戏名> "<网址参数>" "<条件或表达式>" <输出.jpg|--eval> [张数] [间隔毫秒]
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import sharp from 'sharp';
import { capture, withPreview } from './preview.mjs';

const [game, query = '', expression = 'true', out = 'build/shot.jpg', count = '1', gap = '500'] = process.argv.slice(2);
if (!game) throw new Error('请指定游戏目录名，例如 underwater-log');

await withPreview(game, query, async page => {
  if (out === '--eval') {
    const value = await page.evaluate(`(async () => { const d = window.__dbg; return (${expression}); })()`);
    console.log(JSON.stringify(value, null, 1));
    return;
  }

  const images = [];
  for (let i = 0; i < Number(count); i++) {
    if (i) await wait(Number(gap));
    images.push(await capture(page, expression));
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (images.length === 1) fs.writeFileSync(out, images[0]);
  else await sharp(images, { join: { across: images.length } }).jpeg({ quality: 88 }).toFile(out);
  console.log('saved', out, images.length);
});
