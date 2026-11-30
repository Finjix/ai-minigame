// run.mjs 跑的烘焙步骤：人物、道具的固有色（寿司版材质链按 UV 空间求值，bake_chars.js），连同几何 / 动作导出 GLB，写到 build/waterfall-fishing-sushi/bake/{chars,props}/
// 名字和写实版一致（tex.py、assets.mjs 照旧用）：hero_body/lan/eye、fisher_*、cust_body/eye、chef_body、fish_body、pack_*、cash_bill
const out = {};
out.hero = await BC.exportChar('buster', { name: 'hero', size: 2048, matNames: ['body', 'lan', 'eye'], clipNames: ['idle', 'run', 'carry', 'swim'] });
out.fisher = await BC.exportChar('buster', { name: 'fisher', size: 1024, variant: 'beige', matNames: ['body', 'lan', 'eye'], clipNames: ['idle'] });
out.cust = await BC.exportChar('customer', { name: 'cust', size: 1024, matNames: ['body', 'eye'], splitParts: [8, 9], clipNames: ['idle', 'walk', 'receive', 'cheer', 'carryIdle'] });
out.chef = await BC.exportChar('chef2', { name: 'chef', size: 512, matNames: ['body'], uvRemap: true, clipNames: ['idle', 'cut', 'holdIdle', 'holdWalk'] });
const P = BC.items.makePools();
const parts = (pool, names) => pool.meshes.map((m, i) => [m.geometry, m.material, names[i]]);
out.fish = await BC.exportProp('fish', parts(P.raw, ['body']), 512);
out.pack = await BC.exportProp('pack', parts(P.cooked, ['box', 'food']), 512);
out.cash = await BC.exportProp('cash', parts(P.cash, ['bill']), 256);
for (const p of Object.values(P)) for (const m of p.meshes) m.parent.remove(m);
return out;
