// 本地预览和烘焙共用一个服务。源工程只读，烘焙页通过 POST /_save?p=相对路径 保存产物。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { buffer } from 'node:stream/consumers';

const root = path.resolve(import.meta.dirname, '..');
const game = process.env.BAKE_GAME || 'waterfall-fishing';
const source = process.env.TW_ROOT || 'D:/AI 3D 写实版 工程/20261027_Township换皮_V17写实';
const port = Number(process.env.PORT || 8770);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
};

function resolveFile(url) {
  const match = url.match(/^\/games\/([^/]+)\/(.*)$/);
  if (match) return path.join(root, 'games', match[1], 'minigame', match[2]);
  // 保持烘焙页面相对于源工程 web/ 的导入路径。
  if (url.startsWith('/web/bake_')) return path.join(root, 'games', game, 'tools/bake', url.slice('/web/'.length));
  if (url.startsWith('/repo/node_modules/')) return path.join(root, url.slice('/repo/'.length));
  if (url.startsWith('/build/')) return path.join(root, url);
  return path.join(source, url);
}

function invalidPath(value) {
  return !value || value.includes('\0') || value.split(/[\\/]/).includes('..');
}

http.createServer(async (req, res) => {
  const reply = (status, body) => res.writeHead(status).end(body);
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (invalidPath(pathname)) return reply(400, 'bad path');

    if (req.method === 'POST' && pathname === '/_save') {
      const rel = url.searchParams.get('p');
      if (invalidPath(rel)) return reply(400, 'bad path');
      const file = path.join(root, 'build', game, 'bake', rel);
      const data = await buffer(req);
      await fs.promises.mkdir(path.dirname(file), { recursive: true });
      await fs.promises.writeFile(file, data);
      console.log('saved', rel, data.length);
      return reply(200, 'ok ' + data.length);
    }

    const file = resolveFile(pathname.endsWith('/') ? pathname + 'index.html' : pathname);
    const stat = await fs.promises.stat(file);
    if (!stat.isFile()) return reply(404, 'not found');
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store', 'Content-Length': stat.size,
    });
    fs.createReadStream(file).on('error', error => res.destroy(error)).pipe(res);
  } catch (error) {
    if (error instanceof URIError || error.code === 'ERR_INVALID_URL') return reply(400, 'bad URL');
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return reply(404, 'not found');
    console.error(error);
    reply(500, 'server error');
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}  烘焙 ${game}  源工程 ${source}`));
