// 导出地贴 UI 的贴图（源工程 ui.js 用画布画的：生火 / 砍树机 / 传送带 / 雇人格、白框、主角脚下的蓝圈……）：
// 每个带 userData.ui 的网格，按贴图（画布）去重存 PNG，附上网格的世界位置、大小，游戏里照着摆
const C = await import('./core.js'), THREE = C.THREE;
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const F = window.__UIF || [204 + 60 * 0.5, 204 + 60 * 9, 204 + 60 * 21, 204 + 60 * 32];
const seen = new Map(), out = [];
const up = (o, k) => { for (let p = o; p; p = p.parent) if (p.userData[k]) return true; return false; };
for (const n of F) {
  window.__placeAt(n); C.scene.updateMatrixWorld(true);
  const list = [];
  C.scene.traverse((o) => { if ((o.isMesh || o.isSprite) && up(o, 'ui') && o.visible) list.push(o); });
  for (const o of list) {
    let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) vis = false; if (!vis) continue;
    const m = Array.isArray(o.material) ? o.material[0] : o.material, img = m.map && m.map.image;
    const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    let id = img ? seen.get(img) : null;
    if (img && !id) {
      id = 'ui' + seen.size; seen.set(img, id);
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; cv.getContext('2d').drawImage(img, 0, 0);
      await save('ui/' + id + '.png', await new Promise((ok) => cv.toBlob(ok, 'image/png')));
    }
    out.push({ n, id, name: o.name, pname: o.parent && o.parent.name, c: c.toArray().map((v) => +v.toFixed(3)), s: s.toArray().map((v) => +v.toFixed(3)), col: m.color ? m.color.getHexString() : '', op: +(m.opacity ?? 1).toFixed(2), img: img ? [img.width, img.height] : null, rotY: +o.getWorldQuaternion(new THREE.Quaternion()).y.toFixed(3) });
  }
}
await save('ui/ui.json', JSON.stringify(out, null, 1));
return out.length;
