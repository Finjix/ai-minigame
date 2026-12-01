// 道具导出（probe.mjs 跑）：生糖葫芦串（冰里那种）、蘸好糖的成品串、锤子、钞票砖 → GLB（描边壳去掉，游戏里自己加）；
// 地块 / 地贴 / 需求气泡的画布贴图 → PNG，地贴的位置尺寸 → props/decals.json；草把子和熬糖锅的位置
const C = await import('./core.js'), THREE = C.THREE, IT = await import('./it94.js'), ST = await import('./st94.js');
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const exp = (obj) => new Promise((ok, no) => new GLTFExporter().parse(obj, ok, no, { binary: true }));
const png = (cv) => new Promise((ok) => cv.toBlob(ok, 'image/png'));
function strip(root) { const k = []; root.traverse((o) => { if (o.isMesh && (o.material.isShaderMaterial || o.material.side === THREE.BackSide)) k.push(o); }); for (const o of k) o.parent.remove(o); }
const out = {};
const box = (o) => { o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); return [b.min.toArray().map((v) => +v.toFixed(3)), b.max.toArray().map((v) => +v.toFixed(3))]; };
const items = { skewer: IT.tuna(1.0), candy: IT.plate(), hammer: IT.hammer(1.17), brick: IT.brick() };
for (const [k, o] of Object.entries(items)) { strip(o); const s = new THREE.Scene(); s.add(o); out[k] = { box: box(o), save: await save('props/' + k + '.glb', await exp(s)) }; }
await IT.BUB_READY;
const bub = IT.bubble(); out.bub = await save('props/bubble.png', await png(bub.material.map.image));
const dec = {};
for (const [k, m] of Object.entries(ST.decals)) {
  const img = m.material.map.image; if (!img) continue;
  m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox;
  dec[k] = { pos: m.position.toArray(), size: [b.max.x - b.min.x, b.max.z - b.min.z], rotY: m.rotation.y, img: [img.width, img.height] };
  await save('props/decal_' + k + '.png', await png(img));
}
await save('props/decals.json', JSON.stringify(dec, null, 1));
out.dec = dec; out.TGS = IT.TGS; out.BRICK = IT.BRICK;
return out;
