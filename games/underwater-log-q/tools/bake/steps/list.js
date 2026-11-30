// 列出分类结果（bake_cls.js），看对不上的有哪些（按材质 / 颜色归并）
const body = await (await fetch('/web/bake_cls.js')).text();
await (new Function('return (async () => {' + body + '})()'))();
const grp = (arr) => { const m = new Map(); for (const o of arr) { const x = BK.describe(o); const k = [x.path.replace(/^.*?Scene\//, ''), x.mat, x.col, x.inst ? 'I' : '', x.skin ? 'S' : ''].join(' | '); const g = m.get(k) || { n: 0, bb: x.bb }; g.n++; m.set(k, g); } return [...m].map(([k, g]) => k + ' x' + g.n + ' ' + JSON.stringify(g.bb)); };
return { n: [CLS.env.length, CLS.hideB.length, CLS.un.length], un: grp(CLS.un), env: grp(CLS.env) };
