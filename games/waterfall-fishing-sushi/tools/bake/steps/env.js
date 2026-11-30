// run.mjs 跑的烘焙步骤：按全片每 30 帧摆一遍分出静止环境（bake_lib classify），摆到第 0 帧，藏掉会动的，
// 用和写实版同一台烘焙相机（games/waterfall-fishing 的 meta：中心 (0,0)、23×36 米、72 像素 / 米）出颜色 + 深度 + 流向
const old = await (await fetch('/games/waterfall-fishing/assets/env/meta.json')).json();
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cu = dot(old.L, old.R), cv = dot(old.L, old.U);
const cls = BK.classify(0, 30);
BK.applyHide();
const cam = BK.frame({ center: [0, 0], uMin: cu - old.Wm / 2, uMax: cu + old.Wm / 2, vMin: cv - old.Hm / 2, vMax: cv + old.Hm / 2, ppm: old.ppm });
const r = await BK.bakeAll({});
return { cls: { keep: cls.keep, hide: cls.hide, moved: cls.moved.length }, cam, old: [old.fullW, old.fullH, old.L] };
