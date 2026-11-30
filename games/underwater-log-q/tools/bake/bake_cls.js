// 共用：把 Q 版场景里的网格按写实版的 real57 清单（build/underwater-log/lists.json）分成静止环境 / 会动的。
// 签名 = 颜色 + 实例数 + 是否蒙皮 + 包围盒（0.1 米）。返回 { env, hideB, un }（un：两边都对不上的，当会动的藏）
const THREE = window.THREE_;
const LJ = await (await fetch('/build/underwater-log/lists.json')).json();
const { scene } = await import('/web/core.js');
window.placeAt(600); scene.updateMatrixWorld(true);
// 签名：实例数 + 是否蒙皮 + 包围盒；包围盒按 L∞ 距离找最近的一条（0.25 米以内算对上），V21 改过颜色的也认得出
const ent = (e, k) => ({ k, inst: e[3], skin: !!e[4], bb: e[5] ? e[5].flat() : null });
const all = [...LJ.env.map((e) => ent(e, 'env')), ...LJ.hideB.map((e) => ent(e, 'hid'))].filter((e) => e.bb);
const env = [], hideB = [], un = [];
scene.traverse((o) => {
  if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.visible) return;
  let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) vis = false; if (!vis) return;
  const bb = new THREE.Box3().setFromObject(o);
  if (bb.isEmpty()) { un.push(o); return; }
  const v = [...bb.min.toArray(), ...bb.max.toArray()], inst = o.isInstancedMesh ? o.count : 0;
  let best = null, bd = 1e9;
  for (const e of all) { if (e.inst !== inst || e.skin !== !!o.isSkinnedMesh) continue; let d = 0; for (let i = 0; i < 6; i++) d = Math.max(d, Math.abs(e.bb[i] - v[i])); if (d < bd || (d === bd && e.k === 'env')) { bd = d; best = e; } }
  if (best && bd < 0.25) (best.k === 'env' ? env : hideB).push(o); else un.push(o);
});
window.CLS = { env, hideB, un };
BK.setLists(env, [...hideB, ...un]);
