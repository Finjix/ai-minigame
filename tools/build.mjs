// 打包：games/<名字>/src/main.js → games/<名字>/minigame/js/main.js（一个 IIFE，微信小游戏和浏览器调试页共用）
// 用法：node tools/build.mjs [游戏目录名…] [--dev] [--dbg]     不写名字 = games/ 下所有带 src/main.js 的游戏
//   --dbg：FORCE_DBG = true，微信里也显示左下角的状态 / 报错浮层（看 fps 用，交付前去掉）
//   --nodom：整个包裹进 (function (document, window) {…})(undefined, undefined)，在开发者工具里模拟真机（模拟器里有 document / window，真机没有）。
//            上传前跑一次看能不能起来，看完重新正常打包
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2), dev = args.includes('--dev'), dbg = args.includes('--dbg'), nodom = args.includes('--nodom');
let names = args.filter((a) => !a.startsWith('--'));
if (!names.length) names = fs.readdirSync('games').filter((n) => fs.existsSync(path.join('games', n, 'src', 'main.js')));
for (const n of names) {
  const G = path.join('games', n), out = path.join(G, 'minigame', 'js', 'main.js').replace(/\\/g, '/');
  const r = await build({
    entryPoints: [path.join(G, 'src', 'main.js')], bundle: true, format: 'iife', target: ['es2018'], outfile: out,
    minify: !dev, sourcemap: dev ? 'inline' : false, legalComments: 'none', treeShaking: true,
    define: { 'process.env.NODE_ENV': '"production"', FORCE_DBG: dbg ? 'true' : 'false' }, logLevel: 'warning', metafile: true,
  });
  console.log(n, 'bundle', (r.metafile.outputs[out].bytes / 1024).toFixed(0), 'KB');
  if (nodom) { fs.writeFileSync(out, "(function (document, window) { console.log('[flow] nodom');\n" + fs.readFileSync(out, 'utf8') + '\n})(undefined, undefined);\n'); console.log('  --nodom：模拟真机（没有 document / window），看完重新正常打包'); }
  checkJson(path.join(G, 'minigame'));
  checkGlobals(path.join(G, 'src'));
}

// 游戏源码里不能直接用 document / window：开发者工具模拟器里两个都有，真机小游戏 / 试玩环境里没有，一用就抛错、建场失败，
// 外壳按加载失败把试玩交还平台，手机上一扫码就是「试玩结束」（糖葫芦版 1.0.0：ice.js 一句没用的 document.createElement）。
// 同一行有 typeof 或 isWx 判断的算有保护
function checkGlobals(dir) {
  const bad = [];
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js')) continue;
    fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((l, i) => { if (/\b(document|window)\./.test(l.replace(/\/\/.*$/, '')) && !/typeof|isWx/.test(l)) bad.push(f + ':' + (i + 1) + '  ' + l.trim().slice(0, 100)); });
  }
  if (bad.length) { console.error('源码里直接用了 document / window（真机没有，开发者工具测不出来）：\n  ' + bad.join('\n  ')); process.exit(1); }
}

// 包里的 JSON 必须是合法 UTF-8：水下巨木的 audio.json 里有一句 GBK 中文，iOS 试玩环境按 utf8 读它两个回调都不来，
// 加载卡在 96%（1.0.2），放行后又整个没声音（1.0.3）。安卓和浏览器都不报错，所以在打包时查
function checkJson(dir) {
  const bad = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'dev') walk(p); continue; }
    if (!e.name.endsWith('.json')) continue;
    const b = fs.readFileSync(p);
    try { JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(b)); } catch (err) { bad.push(p + '：' + err.message); }
  } };
  walk(dir);
  if (bad.length) { console.error('JSON 不是合法 UTF-8 / 解析不了（改成 UTF-8 再打包）：\n  ' + bad.join('\n  ')); process.exit(1); }
}
