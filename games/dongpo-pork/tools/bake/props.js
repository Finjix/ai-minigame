// 道具导出（probe.mjs 跑）：锅里出来的肉（带葱段）、扎好绳的成品肉、金锭（带印板）、一捆柴 → GLB。
// 几何和贴图照源工程 items.js 的实例池，材质换成 MeshStandardMaterial（物理材质的清漆 / 环境图游戏里自己调）
const C = await import('./core.js'), THREE = C.THREE, IT = await import('./items.js');
const { GLTFExporter } = await import('/repo/node_modules/three/examples/jsm/exporters/GLTFExporter.js');
const save = (p, data) => fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }).then((r) => r.text());
const exp = (obj) => new Promise((ok, no) => new GLTFExporter().parse(obj, ok, no, { binary: true }));
const std = (m) => new THREE.MeshStandardMaterial({ name: m.name, color: m.color, map: m.map || null, roughness: m.roughness ?? 0.8, metalness: m.metalness ?? 0, emissive: m.emissive || new THREE.Color(0), emissiveMap: m.emissiveMap || null, emissiveIntensity: m.emissiveIntensity ?? 1, side: m.side });
const pools = { raw: window.__pork.rawPork, fin: window.__pork.finPork, gold: IT._dbgGolds(), wood: IT._dbgSacks() };
const out = {};
for (const [k, pl] of Object.entries(pools)) {
  const s = new THREE.Scene(), g = new THREE.Group(); g.name = k; s.add(g);
  pl.meshes.forEach(({ m, local }, i) => { const me = new THREE.Mesh(m.geometry, std(m.material)); me.name = k + i; local.decompose(me.position, me.quaternion, me.scale); g.add(me); });
  const b = new THREE.Box3().setFromObject(g);
  out[k] = { box: [b.min.toArray().map((v) => +v.toFixed(3)), b.max.toArray().map((v) => +v.toFixed(3))], mats: pl.meshes.map(({ m }) => [m.material.type, '#' + m.material.color.getHexString(), !!m.material.map, m.material.emissive ? '#' + m.material.emissive.getHexString() : '', m.material.emissiveIntensity, m.material.roughness, m.material.metalness]), save: await save('props/' + k + '.glb', await exp(s)) };
}
await save('props/props.json', JSON.stringify(out, null, 1));
return out;
