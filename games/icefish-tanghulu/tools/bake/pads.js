// 加的升级牌（probe.mjs 跑）：召唤帮手（人像 +，200）、调高价格的建坝（木桩，1000；站上去发光的那张也出）。
// 画法全用源工程 st94.js 的 upgradeTex（底板、括号、钞票、价格字），图标照 hammerIcon 的白填 + 黑描边 + 右上「+」画一个人像
const ST = await import('./st94.js');
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const png = (cv) => new Promise((ok) => cv.toBlob(ok, 'image/png'));
const helperIcon = (g, w, h) => {
  g.save(); g.translate(w * 0.44, h * 0.36);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#000000'; g.lineWidth = 16; g.lineJoin = 'round';
  // 身子：圆肩的半身像
  g.beginPath(); g.moveTo(-96, 96); g.lineTo(-96, 52); g.bezierCurveTo(-96, -6, -54, -22, 0, -22); g.bezierCurveTo(54, -22, 96, -6, 96, 52); g.lineTo(96, 96); g.closePath(); g.fill(); g.stroke();
  // 头 + 帽子（帮手戴帽子）
  g.beginPath(); g.arc(0, -78, 52, 0, Math.PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-60, -92); g.quadraticCurveTo(0, -170, 60, -92); g.closePath(); g.fill(); g.stroke();
  g.restore();
  g.font = 'bold 110px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = '#1e120e'; g.strokeText('+', w * 0.76, h * 0.3); g.fillStyle = '#ffffff'; g.fillText('+', w * 0.76, h * 0.3);
};
const P = (globalThis.PADS || { help: 200, dam: 1000 });
const out = {};
const jobs = { ['helper' + P.help]: ST.upgradeTex(helperIcon, String(P.help)), ['dam' + P.dam]: ST.upgradeTex(ST.logsIcon, String(P.dam)), ['dam' + P.dam + 'g']: ST.upgradeTex(ST.logsIcon, String(P.dam), true) };
for (const [k, tx] of Object.entries(jobs)) { const img = tx.image; out[k] = [img.width, img.height, await save('props/decal_' + k + '.png', await png(img))]; }
return out;
