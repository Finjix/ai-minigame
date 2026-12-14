// node tools/wxide.mjs <工具名> [--project <绝对路径>] [其他参数]
// 直接传参数数组，避免 wechatide.cmd 对引号和 JS 表达式做二次解析。
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const dir = process.env.WXIDE_DIR || 'C:/Program Files (x86)/Tencent/微信web开发者工具';
const exe = process.env.WXIDE_EXE || path.join(dir, '微信开发者工具.exe');
const cli = path.join(dir, 'resources/app.asar.unpacked/js/common/cli/skill-index.js');
const client = process.env.WXIDE_CLIENT || 'codex-ai-minigame';
const args = process.argv.slice(2).filter(arg => arg !== '--electron');
const result = spawnSync(exe, [cli, '--electron', '-c', client, ...args], {
  cwd: dir,
  env: { ...process.env, ELECTRON_RUN_AS_NODE: '1', cwd: process.cwd() },
  encoding: 'utf8',
  maxBuffer: 64e6, // 截图以 base64 返回
});

if (result.error) throw result.error;
process.stdout.write(result.stdout.split('\n').filter(line => !line.startsWith('[wechatide]')).join('\n'));
if (result.stderr) process.stderr.write(result.stderr);
process.exitCode = result.status ?? 1;
