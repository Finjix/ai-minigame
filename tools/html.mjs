// 正常打包后执行 node tools/html.mjs <游戏目录名> [输出.html]。
import fs from 'node:fs';
import path from 'node:path';

const [name, output] = process.argv.slice(2);
if (!name) throw new Error('用法　node tools/html.mjs <游戏目录名> [输出.html]');
const dir = path.join('games', name, 'minigame');
const assets = {};
for (const file of fs.readdirSync(path.join(dir, 'assets'), { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const src = path.join(file.parentPath, file.name);
  const key = path.relative(dir, src).replaceAll('\\', '/');
  assets[key] = fs.readFileSync(src, 'base64');
}

// 复用浏览器调试页的画布样式和加载顺序。资源由 platform.js 从 window.__ASSETS 读取。
const template = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const title = template.match(/<title>([^<（(]*)/)?.[1].trim() || name;
const entry = /<script\s+src=["'](?:\.\/)?js\/main\.js["']\s*><\/script>/i;
if (!entry.test(template)) throw new Error(`${dir}/index.html 缺少 js/main.js 入口`);
const js = fs.readFileSync(path.join(dir, 'js', 'main.js'), 'utf8');
const inner = template.replace(entry, () =>
  `<script>window.__ASSETS=${JSON.stringify(assets)};</script>\n<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`);

// 竖屏铺满，宽屏居中。外层脚本只负责把完整页面交给 iframe。
const html = `<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<style>
body{margin:0;background:#000}
iframe{display:block;margin:auto;border:0;width:min(100vw,56.25vh);height:100vh;background:#10141a}
</style>
</head><body>
<iframe title="${title}" allow="autoplay"></iframe>
<script>document.querySelector('iframe').srcdoc=${JSON.stringify(inner).replaceAll('<', '\\u003c')};</script>
</body></html>`;

const out = output || path.join('build', name, name + '.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`${name} → ${out}，${(Buffer.byteLength(html) / 1048576).toFixed(2)} MiB，${Object.keys(assets).length} 个资源`);
