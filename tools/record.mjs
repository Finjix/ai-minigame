// node tools/record.mjs <游戏目录名…> 或 --html <独立 HTML…> [--out 目录] [--overwrite]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { buffer } from 'node:stream/consumers';
import { parseArgs } from 'node:util';
import { randomUUID } from 'node:crypto';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { browserPath } from './preview.mjs';

const root = path.resolve(import.meta.dirname, '..');
const { values, positionals: games } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string', default: 'build/videos' }, html: { type:'boolean' }, overwrite: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
});
if (values.help || !games.length) {
  console.log('node tools/record.mjs <游戏目录名…> [--out 目录] [--overwrite]\nnode tools/record.mjs --html <独立 HTML…> [--out 目录] [--overwrite]\n默认输出到 build/videos，加 --overwrite 才会覆盖同名文件。');
  process.exit(values.help ? 0 : 1);
}
const spec = { width: 720, height: 1280, fps: 30, rate: 44100, maxSeconds: 145 };

// 仅注入本次无头浏览器。按帧推进游戏原有 raf 回调，不改发布包。
function install({ width, height, fps, rate, maxSeconds }, key, html) {
  let frame = 0, end = -1, jumped = false, audio, gl, sounds = 0, ready = -1;
  const queue = new Map();
  let id = 0;
  const pixels = new Uint8Array(width * height * 4);
  const time = () => frame / fps;
  const post = window.fetch.bind(window);
  performance.now = () => 1000 + time() * 1000;
  window.requestAnimationFrame = fn => { queue.set(++id, fn); return id; };
  window.cancelAnimationFrame = n => queue.delete(n);
  window.super_html = { game_end() { end = frame; }, download() { jumped = true; } };

  // 游戏按 ctx.currentTime 限制音效频率，start(0) 表示当前帧立即播放。
  // 在原有音频图上排程并离线混音，保留循环点、音量、变速、淡出和结束音。
  window.AudioContext = function () {
    audio = new OfflineAudioContext(2, maxSeconds * rate, rate);
    Object.defineProperty(audio, 'currentTime', { get: time });
    if (html) Object.defineProperty(audio, 'state', { get: () => 'running' });
    const create = audio.createBufferSource.bind(audio);
    audio.createBufferSource = () => {
      const source = create(), start = source.start.bind(source);
      source.start = (when = 0, ...args) => {
        start(Math.max(time(), when), ...args);
        sounds++;
      };
      return source;
    };
    return audio;
  };

  async function send(type, data) {
    const r = await post('/' + key + '/' + type, { method: 'POST', body: data });
    if (!r.ok) throw Error(type + ' 写入失败 ' + r.status);
  }
  function tick() {
    const callbacks = [...queue.values()];
    queue.clear();
    for (const fn of callbacks) fn(performance.now());
    return callbacks.length;
  }
  if (html) window.coverFrame = () => {
    if (window.READY && ready < 0) ready = frame;
    tick();
    frame++;
    return !document.getElementById('cover') && ready >= 0;
  };
  window.recordGame = async () => {
    const deadline = Date.now() + 30000;
    while (!queue.size) {
      if (Date.now() > deadline) throw Error('等待游戏首帧超时');
      await new Promise(r => setTimeout(r, 10));
    }
    const canvas = document.querySelector(html ? '#wrap canvas' : 'canvas');
    gl = canvas.getContext('webgl2');
    if (!gl || (!html && (canvas.width !== width || canvas.height !== height))) throw Error('画布尺寸或类型不符');
    const composite = html && new OffscreenCanvas(width,height).getContext('2d',{alpha:false});
    const ui = html && document.querySelector('#ui canvas');
    while (frame < maxSeconds * fps) {
      if (!tick()) throw Error('游戏渲染循环中断');
      if (!html && window.__dbg.st().ready && ready < 0) ready = frame;
      // 旧 HTML 在片尾动画刚开始时即请求跳转。屏蔽跳转并保留 5 秒动态结束页。
      if (html ? end >= 0 && frame >= end + fps * 5 : jumped) break;
      if (gl.isContextLost()) throw Error('WebGL 上下文丢失');
      if (html) {
        composite.drawImage(canvas,0,0,width,height);
        if (ui && getComputedStyle(ui).display !== 'none') composite.drawImage(ui,0,0,width,height);
        pixels.set(composite.getImageData(0,0,width,height).data);
      } else gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      frame++;
      await send('video', pixels);
      if (!(frame % (fps * 10))) console.log('[record]', time(), 's');
    }
    const d = window.__dbg;
    if (html && (!jumped || end < 0 || frame-end < fps*5)) throw Error('HTML 未触发正常结束和跳转');
    if (!html && (!jumped || end < 0 || !Number.isFinite(d.GM.G.endAt) || frame - end < fps * d.T.endJump - 1))
      throw Error('未完整通关或结束页时长不足 ' + JSON.stringify(d.GM.G.unlocked));
    if (!audio || sounds < 3) throw Error('未捕获游戏音频');
    const pcm = await audio.startRendering();
    const left = pcm.getChannelData(0), right = pcm.getChannelData(1);
    const samples = Math.round(time() * rate);
    const stereo = new Float32Array(samples * 2);
    let peak = 0;
    for (let i = 0; i < samples; i++) {
      peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
      stereo[2 * i] = left[i];
      stereo[2 * i + 1] = right[i];
    }
    if (!(peak > 1e-5) || !Number.isFinite(peak)) throw Error('游戏混音静音或采样异常');
    await send('audio', stereo);
    return { frame, ready, end, sounds, seconds: time(), unlocks: d?.GM?.G?.unlocked };
  };
}

// 只在回环地址提供当前游戏资源。等待编码器接收完一帧后再推进游戏。
function serverFor(dir, key, input, audioFile, html) {
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json',
    '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
  return http.createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(req.url.split('?')[0]);
      if (req.method === 'GET') {
        if (html) {
          if (url !== '/index.html') return res.writeHead(404).end();
          res.setHeader('Content-Type',mime['.html']);
          res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self' data: blob:; worker-src blob:; font-src data: blob:; media-src blob: data:");
          fs.createReadStream(html).on('error', e => res.destroy(e)).pipe(res);
          return;
        }
        const file = path.resolve(dir, '.' + url);
        if (!file.startsWith(dir + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile())
          return res.writeHead(404).end();
        res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
        fs.createReadStream(file).on('error', e => res.destroy(e)).pipe(res);
        return;
      }
      const video = url === '/' + key + '/video';
      if (req.method !== 'POST' || (!video && url !== '/' + key + '/audio')) return res.writeHead(403).end();
      const size = Number(req.headers['content-length']);
      if (!(video ? size === spec.width * spec.height * 4 : size > 0 && size <= spec.maxSeconds * spec.rate * 8))
        return res.writeHead(400).end();
      const data = await buffer(req);
      if (video) {
        if (input.destroyed) throw Error('编码器退出');
        await new Promise((resolve, reject) => input.write(data, err => err ? reject(err) : resolve()));
      } else fs.writeFileSync(audioFile, data);
      res.writeHead(204).end();
    } catch (e) { console.error(e); res.writeHead(500).end(); }
  });
}

async function capture(dir, tmp, html) {
  const key = randomUUID();
  const ff = spawn('ffmpeg', ['-v','error','-nostdin','-f','rawvideo','-pix_fmt','rgba','-s',spec.width+'x'+spec.height,
    '-framerate',String(spec.fps),'-i','pipe:0','-vf',(html?'':'vflip,')+'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v','libx264','-crf','22','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
    path.join(tmp,'video.mp4')], { stdio: ['pipe','ignore','inherit'], windowsHide: true });
  const exit = once(ff,'close');
  ff.stdin.on('error', e => console.error(e.message));
  const server = serverFor(dir, key, ff.stdin, path.join(tmp,'mix.f32'), html);
  let browser;
  try {
    server.listen(0, '127.0.0.1');
    await once(server,'listening');
    browser = await puppeteer.launch({ executablePath: browserPath, protocolTimeout: 900000,
      args: ['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'],
      defaultViewport: { width: spec.width / 2, height: spec.height / 2, deviceScaleFactor: 2 } });
    const page = await browser.newPage();
    const failed = Promise.withResolvers();
    page.on('pageerror', failed.reject);
    page.on('console', msg => {
      const line = msg.text();
      if (/^\[(record|flow)\]/.test(line)) console.log(line);
      if (/playable fail|audio (decode|load|not ready)/i.test(line) || (msg.type()==='error' && !line.includes('404')))
        failed.reject(Error(line));
    });
    await page.evaluateOnNewDocument(install, spec, key, !!html);
    async function play() {
      await page.goto('http://127.0.0.1:' + server.address().port + '/index.html', { waitUntil: 'domcontentloaded' });
      if (html) {
        const deadline = Date.now()+35000;
        // 封面是带 CSS 动画的 DOM，消失后再切换到场景和 UI 两层画布。
        for (;;) {
          if (Date.now()>deadline) throw Error('HTML 加载超时');
          const done = await page.evaluate(() => window.coverFrame());
          const data = await sharp(await page.screenshot()).ensureAlpha().raw().toBuffer();
          if (!ff.stdin.write(data)) await once(ff.stdin,'drain');
          if (done) break;
        }
        console.log('进入游戏',await page.evaluate(()=>Array.from(document.querySelectorAll('canvas'),c=>[c.width,c.height])));
      }
      return page.evaluate(() => window.recordGame());
    }
    const result = await Promise.race([play(), failed.promise]);
    ff.stdin.end();
    if ((await exit)[0] !== 0) throw Error('视频编码失败');
    return result;
  } finally {
    await browser?.close();
    server.close();
    if (!ff.stdin.writableEnded) ff.stdin.end();
    await exit;
  }
}

function finish(tmp, file, result) {
  const run = (cmd, args) => execFileSync(cmd, args, { encoding:'utf8', windowsHide:true });
  const output = path.join(tmp,'final.mp4');
  run('ffmpeg',['-v','error','-nostdin','-i',path.join(tmp,'video.mp4'),'-f','f32le','-ar',String(spec.rate),'-ac','2',
    '-i',path.join(tmp,'mix.f32'),'-c:v','copy','-c:a','aac','-b:a','192k','-ar',String(spec.rate),
    '-af','alimiter=limit=0.95:level=false:latency=true','-movflags','+faststart',output]);
  const streams = JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',output])).streams;
  const [v,a] = streams;
  if (v.codec_name !== 'h264' || v.pix_fmt !== 'yuv420p' || v.width !== spec.width || v.height !== spec.height ||
      v.avg_frame_rate !== spec.fps+'/1' || +v.nb_frames !== result.frame || a.codec_name !== 'aac' ||
      +a.sample_rate !== spec.rate || a.channels !== 2 || Math.abs(+a.duration - +v.duration) > 1/spec.fps)
    throw Error('音视频规格或时长不符');
  run('ffmpeg',['-v','error','-xerror','-i',output,'-f','null','-']);
  fs.copyFileSync(output, file, values.overwrite ? 0 : fs.constants.COPYFILE_EXCL);
  console.log('完成', file, JSON.stringify(result));
}

for (const game of games) {
  const html = values.html && path.resolve(game);
  if (html ? !/\.html$/i.test(game) || !fs.statSync(html).isFile() : !/^[\w-]+$/.test(game)) throw Error('游戏目录名或 HTML 文件无效');
  const dir = html ? null : path.join(root,'games',game,'minigame');
  const projectname = html ? path.parse(html).name : JSON.parse(fs.readFileSync(path.join(dir,'project.config.json'),'utf8')).projectname;
  const name = (projectname || game).replace(/[<>:"/\\|?*]/g,'_');
  const file = path.resolve(values.out, name + '_自动试玩.mp4');
  if (!values.overwrite && fs.existsSync(file)) throw Error('文件已存在 ' + file);
  const work = path.join(root,'build',html ? 'html' : game);
  fs.mkdirSync(work, {recursive:true});
  fs.mkdirSync(path.dirname(file), {recursive:true});
  const tmp = fs.mkdtempSync(path.join(work,'record-'));
  console.log('录制', game, tmp);
  const result = await capture(dir, tmp, html);
  finish(tmp, file, result);
  for (const f of ['mix.f32','video.mp4','final.mp4']) fs.unlinkSync(path.join(tmp,f));
  fs.rmdirSync(tmp);
}
