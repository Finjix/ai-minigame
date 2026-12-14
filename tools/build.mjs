// node tools/build.mjs [游戏目录名…] [--dev] [--dbg] [--nodom]
// 微信和浏览器共用单个 IIFE。调试参数见 README。
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';

const { values: { dev, dbg, nodom }, positionals: names } = parseArgs({
  allowPositionals: true,
  options: { dev: { type: 'boolean' }, dbg: { type: 'boolean' }, nodom: { type: 'boolean' } },
});
const games = names.length ? names : fs.readdirSync('games').filter(name => fs.existsSync(`games/${name}/src/main.js`));
const utf8 = new TextDecoder('utf-8', { fatal: true });
const limit = 4 * 1024 * 1024;

// 模拟器有 DOM，手机试玩没有。只检查本次构建实际引用的游戏源码，包括共用入口的版本。
function checkGlobals(inputs) {
  const bad = [];
  for (const file of Object.keys(inputs)) {
    if (!/^games\/[^/]+\/src\/.*\.js$/.test(file)) continue;
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      const code = line.split('//', 1)[0];
      if (/\b(document|window)\./.test(code) && !/\b(typeof|isWx)\b/.test(code)) {
        bad.push(`${file}:${i + 1}  ${line.trim().slice(0, 100)}`);
      }
    });
  }
  if (bad.length) throw new Error('真机没有 DOM，请检查以下访问\n' + bad.join('\n'));
}

// 统计本地体积时跳过调试文件和旧产物。iOS 读取非 UTF-8 的 JSON 可能卡住加载。
function packageBytes(dir, bundleBytes) {
  let bytes = bundleBytes;
  for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const rel = path.relative(dir, file).replaceAll('\\', '/');
    if (rel.startsWith('dev/') || ['index.html', 'js/main.js', 'project.private.config.json'].includes(rel)) continue;
    if (rel.endsWith('.json')) {
      try {
        JSON.parse(utf8.decode(fs.readFileSync(file)));
      } catch (error) {
        throw new Error(`${file} 需要有效的 UTF-8 JSON，${error.message}`);
      }
    }
    bytes += fs.statSync(file).size;
  }
  return bytes;
}

for (const name of games) {
  const dir = `games/${name}/minigame`;
  const outfile = `${dir}/js/main.js`;
  const result = await build({
    entryPoints: [`games/${name}/src/main.js`], outfile, write: false, metafile: true,
    bundle: true, format: 'iife', target: 'es2018', legalComments: 'none',
    minify: !dev, sourcemap: dev ? 'inline' : false,
    define: { 'process.env.NODE_ENV': '"production"', FORCE_DBG: String(!!dbg) },
  });
  checkGlobals(result.metafile.inputs);
  const [output] = result.outputFiles;
  const code = nodom
    ? Buffer.from(`(function (document, window) { console.log('[flow] nodom');\n${output.text}\n})(undefined, undefined);\n`)
    : output.contents;
  const bytes = packageBytes(dir, code.length);
  fs.mkdirSync(path.dirname(outfile), { recursive: true });
  fs.writeFileSync(outfile, code);
  console.log(`${name}  脚本 ${Math.round(code.length / 1024)} KiB，预估包体 ${bytes} 字节`);
  if (!dev && bytes >= limit) console.warn('  已达 4 MiB 上限，压缩建议见 docs/lessons.md');
}
if (nodom) console.log('已屏蔽 document 和 window。验证后请重新正常打包。');
