// 两款游戏共用 05 的加载、触摸、镜头、接管和结束流程。
// stage 负责专属图集、资源与 HUD，world 保留各自的相机和地形渲染。
import * as THREE from 'three';
import * as UI from './ui.js';
import { setProgress } from './loader.js';
import { createJoystick } from './joystick.js';
import { createMid } from './midjump.js';
import { initAudio, startBgm, endMusic, resume } from './audio.js';
import { onTouch, sysInfo, raf, now, report, reportTime, gameEnd, download, autoJump,
  isWx, query, loadImage, onShowHide, createCanvas } from './platform.js';
import { smooth, backOut, lerp, hash } from './util.js';

export function startPlayable({ T, GM, world, stage }) {
  const root = isWx ? GameGlobal : window;
  const si = sysInfo(), joy = createJoystick();
  const speed = +(query.speed || 1), zoom = +(query.zoom || 1);
  const flow = {
    touching: false, lastTouch: 0, relT: 0, firstTouch: Infinity, auto: false, autoT: 0,
    ended: false, endT: Infinity, jumped: false, joy: null,
  };
  const button = { x: 44, y: 0, w: 268, h: 82 };
  const start = now(), realtime = () => (now() - start) / 1000;
  let W, H, layout, logoY, mid, ready = false, failed = false;
  let frames = 0, last = 0, gameT = 0, readyT = -1, fps = 0;
  let progress = 0.05, shown = 0, coverA = 1;
  const focus = [0, 0, 0];
  let meters = 0;
  const debug = root.__dbg = {
    UI, GM, world, flow, T, mid: () => mid, paused: false, look: null,
    st: () => ({ coverA, readyT, ready, progress, shown, gameT, frames, fps }),
  };
  const errors = [];
  if (isWx && wx.onError) wx.onError(e => errors.push(String(e.message || e).slice(0, 300)));
  const debugView = createDebugView(world, debug, errors, si.platform);

  async function boot() {
    report(1001);
    ({ W, H } = world.initRenderer());
    const scale = H / si.h;
    logoY = Math.max(34, si.safeTop * scale + 10);
    layout = { W, H, hudY: Math.max(92, (si.menu?.bottom || 0) * scale + 48), flow };
    const [logo, coverImg, icons] = await Promise.all([
      loadImage('assets/ui/logo.png'), loadImage('assets/ui/cover.jpg'), stage.atlas(),
    ]);
    const { LOGO } = UI.buildAtlas({ W, H, logo, coverImg, renderer: world.renderer, ...icons });
    button.y = logoY + LOGO.h + 10;
    mid = createMid({ W, H, at: T.mid, dur: T.midDur });
    setProgress(f => { progress = Math.max(progress, 0.08 + f * 0.82); });
    raf(frame);
    await Promise.all([stage.build(), initAudio()]);
    if (failed) return;
    updateCamera(0, true);
    world.renderer.compile(world.scene, world.camera);
    onTouch(touchStart, touchMove, p => { if (p.id === joy.id) releaseJoy(); });
    onShowHide(() => { last = realtime(); }, releaseJoy);
    progress = 1;
    ready = true;
    startBgm();
  }

  function touchStart(p) {
    resume();
    const x = p.x * W / si.w, y = p.y * H / si.h;
    if (mid.touch(x, y, realtime())) return;
    if (flow.ended) {
      if (gameT - flow.endT > 0.5) download();
      return;
    }
    if (x >= button.x - 10 && x <= button.x + button.w + 10 &&
        y >= button.y - 10 && y <= button.y + button.h + 10) {
      download();
      return;
    }
    if (joy.id !== null) return;
    joy.start(p.id, x, y);
    flow.touching = true;
    flow.auto = false;
    if (flow.firstTouch === Infinity) {
      flow.firstTouch = gameT;
      report(1004);
      report(2001);
    }
  }

  function touchMove(p) {
    if (p.id === joy.id) joy.move(p.x * W / si.w, p.y * H / si.h, world.inputAxes);
  }

  function releaseJoy() {
    if (flow.touching) flow.lastTouch = flow.relT = gameT;
    joy.reset();
    flow.touching = false;
    flow.joy = null;
    GM.input.vx = GM.input.vz = 0;
  }

  function updateFlow(t) {
    // 开发者工具或离线网页可能在跳转后继续绘制结束页，停止累计试玩时长。
    if (flow.jumped) return;
    reportTime(t);
    if (flow.ended) {
      if (t - flow.endT >= T.endJump) {
        flow.jumped = true;
        console.log('[flow] jump t=' + t.toFixed(1));
        autoJump();
      }
      return;
    }
    if (t >= Math.min(GM.G.endAt, T.cap)) {
      flow.ended = GM.G.ended = true;
      flow.endT = t;
      GM.input.active = false;
      releaseJoy();
      console.log('[flow] end t=' + t.toFixed(1) + ' served=' + GM.G.served + ' fps~' + (frames / Math.max(1, t)).toFixed(0));
      report(1011);
      report(1013);
      endMusic();
      gameEnd();
      return;
    }
    const started = flow.firstTouch !== Infinity;
    if (flow.touching) {
      flow.auto = false;
      flow.lastTouch = flow.relT = t;
    } else if (!flow.auto) {
      if (started && t - flow.relT < T.busyMax && GM.busy(t)) flow.lastTouch = t;
      if (t - flow.lastTouch >= (started ? T.idle : T.start)) {
        if (started) flow.autoT = t;
        flow.auto = true;
        console.log('[flow] auto t=' + t.toFixed(2));
      }
    }
    flow.joy = flow.touching ? joy : null;
    GM.input.active = !flow.auto;
    GM.input.vx = flow.touching ? joy.vx : 0;
    GM.input.vz = flow.touching ? joy.vz : 0;
  }

  // heroFocus 给出世界坐标 [x, y, z]，可追加取景宽度（米）。
  function updateCamera(dt, snap = false) {
    const target = debug.look || GM.heroFocus();
    const k = snap ? 1 : 1 - Math.exp(-dt * (flow.auto ? 4.5 : 16));
    for (let i = 0; i < 3; i++) focus[i] = lerp(focus[i], target[i], k);
    const width = (target[3] ?? world.VIEW_M) * zoom;
    meters = snap ? width : lerp(meters, width, 1 - Math.exp(-dt * 2.2));
    const [px, py] = world.bigPx(...focus);
    world.setView(px, py, meters);
  }

  function drawUI(rt) {
    UI.begin();
    if (ready && coverA < 1) {
      stage.draw(Math.min(gameT, flow.endT), layout);
      if (!mid.on && !flow.ended) {
        if (flow.joy) {
          UI.spr('joyBase', joy.x, joy.y);
          UI.spr('joyKnob', joy.x + joy.dx, joy.y + joy.dy);
        } else if (flow.auto || flow.firstTouch === Infinity) {
          const a = smooth((gameT - flow.autoT) / 0.3);
          const x = W / 2, y = H - 510;
          UI.spr('tutLine', x, y, { a });
          UI.spr('hand', x + Math.sin(gameT / 1.6 * Math.PI * 2) * 202.5, y + 24, { a });
          UI.spr('tutText', x, y + 202.5, { a });
        }
      }
      UI.spr('logo', 28, logoY);
      UI.spr('btnTop', button.x + button.w / 2, button.y + button.h / 2,
        { s: flow.ended ? 1 : 1 + 0.05 * Math.sin(gameT * 6) });
      if (flow.ended) {
        const r = gameT - flow.endT;
        const logo = backOut((r - 0.1) / 0.45), button = backOut((r - 0.3) / 0.45);
        UI.spr('black', 0, 0, { w: W, h: H, a: 0.55 * smooth(r / 0.25) });
        if (logo > 0.01) UI.spr('logoBig', W / 2, H * 0.4, { s: logo });
        if (button > 0.01) UI.spr('btnEnd', W / 2, H * 0.55, { s: button * (1 + 0.05 * Math.sin(r * 6)) });
      }
      mid.draw(rt);
    }
    UI.setCover(coverA);
    if (coverA > 0.003) {
      shown = progress === 1 ? 1 : lerp(shown, Math.min(0.97, progress + 0.12), shown < progress ? 0.18 : 0.015);
      drawLoading(W, H, rt, coverA, shown);
    }
    if (!isWx) root.__nq = UI.quads();
    UI.flush();
  }

  function frame() {
    if (failed) return;
    raf(frame);
    const rt = realtime();
    if (!ready) {
      world.renderer.setRenderTarget(null);
      world.renderer.clear();
      if (rt > 25) fail('timeout');
    } else {
      if (readyT < 0) {
        last = readyT = rt;
        report(1003);
        const { canvas, renderer } = world;
        console.log('[flow] first frame load=' + rt.toFixed(2) + 's canvas=' + canvas.width + 'x' + canvas.height + ' webgl2=' + renderer.capabilities.isWebGL2);
        root.__ready?.();
      }
      coverA = 1 - smooth((rt - readyT - 0.15) / 0.5);
      const elapsed = Math.max(0, rt - last);
      last = rt;
      if (elapsed > 0) fps = lerp(fps, 1 / elapsed, 0.05);
      let remaining = debug.paused || mid.on ? 0 : Math.min(0.5, elapsed) * speed;
      while (remaining > 1e-4) {
        // 一次最多追约 1/30 秒，不为小于 1/120 秒的尾数多跑一次玩法。
        const dt = remaining < 1 / 30 + 1 / 120 ? remaining : 1 / 30;
        remaining -= dt;
        // 强制结束与跳转落在 115 / 120 秒整，避免低帧率时两次向上取整。
        gameT = Math.min(gameT + dt, flow.ended ? T.cap + T.endJump : T.cap);
        updateFlow(gameT);
        if (mid.check(gameT, rt, flow.ended || GM.G.endAt < Infinity)) {
          releaseJoy();
          break;
        }
        if (flow.ended) continue;
        world.U.uTime.value = gameT;
        GM.update(gameT, dt, flow.auto);
        updateCamera(dt);
      }
      if (debug.paused && debug.look) updateCamera(0, true);
      mid.update(rt);
      stage.beforeRender?.(Math.min(gameT, flow.endT), focus, meters);
      world.render([focus[0], focus[2]]);
      frames++;
    }
    drawUI(rt);
    if (ready) debugView(rt, W, H);
    if (!isWx && root.__cap) {
      const capture = root.__cap;
      root.__cap = null;
      capture(world.canvas.toDataURL('image/jpeg', 0.88));
    }
  }

  function fail(error) {
    failed = true;
    console.error('playable fail:', error);
    if (isWx) autoJump();
  }
  boot().catch(fail);
}

function drawLoading(W, H, rt, a, shown) {
  for (let i = 0; i < 28; i++) {
    const x = hash(i * 3.1) * W, speed = 0.08 + hash(i * 5.7) * 0.08;
    const y = ((rt * speed + hash(i * 1.7)) % 1.05) * H;
    UI.spr('snow', x + Math.sin(rt * 2.4 + i) * 9, y, { s: 0.25 + hash(i * 9.3) * 0.5, a: a * (0.35 + hash(i) * 0.5) });
  }
  UI.spr('logoLoad', W / 2, H * 0.31, { a, s: 1 + 0.04 * Math.sin(rt * 2.4) });
  const bx = W * 0.17, by = H * 0.52, pc = Math.floor(shown * 100);
  UI.spr('barBg', bx, by, { w: W * 0.66, h: 16, a });
  UI.spr('barFill', bx, by, { w: Math.max(2, W * 0.66 * shown), h: 16, a });
  UI.spr('loading', W / 2 - 60, by + 52, { a });
  UI.num(pc, W / 2 + 46, by + 52, { set: 'p', align: 'left', a });
  UI.spr('pct', W / 2 + 62 + String(pc).length * 22, by + 52, { a });
}

function createDebugView(world, debug, errors, platform) {
  let canvas, scene, camera, texture, last = -1;
  return (rt, W, H) => {
    if (!FORCE_DBG && query.debug !== '1' && !(platform === 'devtools' && errors.length)) return;
    if (!canvas) {
      canvas = createCanvas(512, 256);
      texture = new THREE.Texture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2),
        new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false }));
      mesh.frustumCulled = false;
      mesh.scale.set(0.46, 0.115 * (W / H) / 0.5625, 1);
      mesh.position.set(-0.52, -0.46, 0);
      scene = new THREE.Scene();
      scene.add(mesh);
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
    }
    if (rt - last > 0.5) {
      last = rt;
      const { GM, flow } = debug, { gameT, fps } = debug.st(), { G } = GM;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 512, 256);
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(0, 0, 512, 256);
      ctx.font = '20px monospace';
      ctx.fillStyle = '#9f9';
      ctx.fillText('t=' + gameT.toFixed(1) + ' fps=' + fps.toFixed(0) + ' auto=' + +flow.auto + ' end=' + +flow.ended, 8, 26);
      ctx.fillText('unl=' + Object.keys(G.unlocked || {}).join('+'), 8, 50);
      ctx.fillText('served=' + G.served + ' target=' + G.target?.kind, 8, 74);
      ctx.fillStyle = '#f88';
      errors.slice(-5).forEach((e, i) => ctx.fillText(e.slice(0, 44), 8, 105 + i * 30));
      texture.needsUpdate = true;
    }
    world.renderer.render(scene, camera);
  };
}
