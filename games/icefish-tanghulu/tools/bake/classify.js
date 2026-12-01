// 静止 / 会动分类：整条时间线每 1 秒摆一遍场景（camOnly 只更新不出图），记每个网格的世界矩阵、可见性、贴图；
// 全程都可见、矩阵一点没变的才算静止环境。地块和地贴（st94 decals）另外单列，游戏里自己画。存到 window.__STATIC（网格数组）
const C = await import('./core.js'), THREE = C.THREE, ST = await import('./st94.js');
const S = C.scene, meshes = [];
S.traverse((o) => { if (o.isMesh || o.isPoints || o.isSprite || o.isLine) meshes.push(o); });
const dec = new Set(); for (const d of Object.values(ST.decals)) d.traverse((o) => dec.add(o));
const visChain = (o) => { for (let v = o; v; v = v.parent) if (!v.visible) return false; return true; };
const st = meshes.map(() => ({ ok: true, m: null, seen: 0 }));
const N = Math.floor(TL.duration);
for (let s = 0; s <= N; s += 1) {
  camOnly(s); S.updateMatrixWorld(true);
  meshes.forEach((o, i) => {
    const e = st[i]; if (!e.ok) return;
    if (!visChain(o)) { e.ok = false; return; }
    const a = o.matrixWorld.elements; e.seen++;
    if (!e.m) { e.m = Float64Array.from(a); return; }
    for (let k = 0; k < 16; k++) if (Math.abs(a[k] - e.m[k]) > 1e-4) { e.ok = false; return; }
  });
}
const stat = [], sum = {};
meshes.forEach((o, i) => {
  if (!st[i].ok || dec.has(o) || o.isPoints || o.isSprite) return;
  stat.push(o);
  const m = o.material, k = (o.type + ':' + (m && m.type) + ':' + (m && m.transparent ? 't' : 'o'));
  sum[k] = (sum[k] || 0) + 1;
});
window.__STATIC = stat;
const box = new THREE.Box3(), bb = new THREE.Box3();
for (const o of stat) { if (o.geometry) { o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); if (isFinite(bb.min.x)) box.union(bb); } }
window.__CLS = { total: meshes.length, static: stat.length, sum, box: [box.min.toArray().map((v) => +v.toFixed(1)), box.max.toArray().map((v) => +v.toFixed(1))] };
return window.__CLS;
