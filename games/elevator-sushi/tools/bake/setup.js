const C = await import('./core.js'), A = await import('./assets.js'), S = await import('./film/S.js'), U = await import('./film/upper.js'), L = await import('./film/lower.js'), H = await import('./film/hero.js'), I = await import('./film/items.js'), F = await import('./film/flow.js'), T = C.THREE;
const { composer } = await import('./post.js');
const save = async (p, data) => { const r = await fetch('/_save?p=' + encodeURIComponent(p), { method: 'POST', body: data }); if (!r.ok) throw Error('save '+p+' '+r.status); };
const frame = t => {
  const render = composer.render;
  composer.render = () => {};
  try { renderFrame(Math.round(t * 60)); } finally { composer.render = render; }
  C.scene.updateMatrixWorld(true);
};
const fixed = x => Math.round(x * 10000) / 10000;
const bounds = o => {
  const b = new T.Box3().setFromObject(o);
  return [...b.min.toArray(), ...b.max.toArray()].map(fixed);
};
Object.assign(window,{C,A,S,U,L,H,I,F,T,composer,save,frame,fixed,bounds});
