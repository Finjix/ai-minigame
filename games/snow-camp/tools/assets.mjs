// 只读提取 V33 原始三维部件。保留骨架、关节、UV、材质和着色器，不带网页外壳或回放时间线。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';
import { build } from 'esbuild';
import sharp from 'sharp';

const root = process.env.TW_ROOT || 'D:/区域解锁玩法';
const src = path.resolve(root, '工程/src');
const game = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(game, 'minigame/assets');
function save(dest, bytes) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, bytes);
}
const read = p => fs.readFileSync(p, 'utf8').replaceAll('\r', '');
const raw = read(path.join(root, '交付/轻量试玩.html'));
const prefix = 'window.__SNOW_FILES__=';
const start = raw.indexOf(prefix) + prefix.length;
const packed = JSON.parse(raw.slice(start, raw.indexOf('};', start) + 1));
const png = [];
let bytes = 0;
for (const [key, uri] of Object.entries(packed)) {
  if (!/^(actors|economy|landscape|world|ui)\/[\w-]+\.(png|webp)$/.test(key)) continue;
  if (/^ui\/(brand|caption|digits|open-caption|plus|none)\./.test(key)) continue;
  let data = Buffer.from(uri.split(',')[1], 'base64');
  if (uri.startsWith('data:image/png')) png.push(key);
  // 保持透明度/高度通道。压小松树的遮光图，地面和角色沿用原精度。
  if (key === 'landscape/canopy-light.webp') {
    const { width } = await sharp(data).metadata();
    data = await sharp(data).resize(Math.round(width * .83)).webp({ quality: 86, alphaQuality: 96 }).toBuffer();
  }
  save(path.join(out, key.replace(/\.(png|webp)$/, png.includes(key) ? '.png' : '.webp')), data);
  bytes += data.length;
}
save(path.join(game,'src/images.js'), '// tools/assets.mjs\nexport const png = new Set(' + JSON.stringify(png) + ');\n');
// 原片的订单从 3 跳到 1。逐块交付会在 2 停留，用同一套气泡和原片数字补齐这一档。
const part=path.join(out,'ui/part.webp');
const patch=await sharp(part).extract({left:23,top:67,width:8,height:27}).resize(22,27,{fit:'fill'}).png().toBuffer();
const digit=await sharp(path.join(root,'交付/贴图/ui/digits.png')).extract({left:56,top:0,width:28,height:38})
  .resize(19,27,{fit:'fill'}).png().toBuffer();
await sharp(part).composite([{input:patch,left:55,top:67},{input:digit,left:57,top:67}])
  .webp({quality:95}).toFile(path.join(out,'ui/pair.webp'));
const prev = path.join(game,'../bear-fishing-croc/minigame/assets');
// 各版的 bgm.mp3 和记录循环区间的 audio.json 成对保存在本版。
for (const file of ['sfx.mp3', 'endcard.mp3']) {
  save(path.join(out, 'audio', file), fs.readFileSync(path.join(prev, 'audio', file)));
}
fs.copyFileSync(path.join(prev, 'ui/logo.png'), path.join(out, 'ui/logo.png'));
await sharp(path.join(root, '交付/预览/回放/F2280.png')).resize(540,960).jpeg({quality:80}).toFile(path.join(out,'ui/cover.jpg'));

// 定位、定价从原场地提取，渲染和交互共用。
const specs = ['markers','gates'].map(name => read(path.join(src,'world/'+name+'.js')).match(/export const (stations|openings) = \[[\s\S]+?\];/)[0]);
specs.push(read(path.join(src,'economy/stock.js')).match(/export const workshopSlots = \{[\s\S]+?\n\};/)[0].replace('AZIMUTH','25*Math.PI/180'));
save(path.join(game,'src/sites.js'), '// tools/assets.mjs · V33\n'+specs.join('\n')+'\n');
const tables = new Map();
const {outputFiles} = await build({
  absWorkingDir:src,
  stdin:{resolveDir:src,contents:`
    import {createLandscape} from './landscape.js';
    import {createForest} from './landscape/fir.js';
    import {createEconomy,worldFromWorkshop,workshopSlots,itemHeight} from './economy.js';
    import {createHunter,createAssistant,createCustomer,createBear,createMammoth,
      createOrbit,createHealthBar,createAura,createClawSweep,preparePelt} from './actors.js';
    import {createFrontier} from './actors/abyss.js';
    import {hitMaterial} from './actors/sculpt.js';
    import {createLeavingCustomer} from './actors/crowd.js';
    import {preserve,applyParka} from './actors/parka.js';
    import stride from './actors/queue.json';
    import {createGates,openings} from './world/gates.js';
    import {createMarkers,stations} from './world/markers.js';
    import {fitHardware} from './world/hardware.js';
    import {installTimberLighting} from './world/lighting.js';
    export default {createLandscape,createForest,createEconomy,worldFromWorkshop,workshopSlots,itemHeight,
      createHunter,createAssistant,createCustomer,createBear,createMammoth,createFrontier,hitMaterial,createOrbit,
      createHealthBar,createAura,createClawSweep,preparePelt,createLeavingCustomer,preserve,applyParka,stride,
      createGates,openings,createMarkers,stations,fitHardware,installTimberLighting};`},
  bundle:true,write:false,format:'esm',target:'es2020',charset:'utf8',minifySyntax:true,
  external:['three'],define:{__LITE_ONLY__:'true'},
  plugins:[{name:'live-art',setup(b) {
    b.onLoad({filter:/\.json$/},({path:p})=>{
      const name=path.relative(src,p).replaceAll('\\','/');
      tables.set(name,JSON.parse(read(p)));
      return {contents:'export default /* @__PURE__ */campTable("'+name+'");'};
    });
    b.onLoad({filter:/\.js$/},({path:p})=>{
      let code=read(p)
        .replaceAll("document.createElement('canvas')",'canvas2D(1,1)')
        .replaceAll('c.roundRect(', 'rounded(c,')
        .replace("new T.ImageLoader().loadAsync(ctx.assetURL('world/depth.png'))","ctx.image('world/depth.png')")
        .replace("Uint8Array.from(atob(packed?data.slice(1):data),x=>x.charCodeAt(0))","packetBytes(data)");
      // UV 表为无损二进制，按偏移取片段。无需 DOM、atob 或供用户换皮的像素比较。
      if (p.endsWith('islands.js')) code=code.replace("data[0]==='~'",'false')
        .replace('new Uint16Array(bytes.buffer)','new Uint16Array(bytes.buffer,bytes.byteOffset,bytes.length/2)')
        // 允许整块独立网格沿用原顶点色，坏的图集边界不能只替换半个三角形。
        .replace('ink=a===0&&b===0','ink=(a===0&&b===0)||options.paint?.(mesh.name,src)');
      if (p.endsWith('same-pelt.js')) code=code.replace(/\{[\s\S]*$/, '{return a===map?.image;}');
      if (p.endsWith('factory.js')) code=code.replace('const t=active==null?productionTick(f)-1770:.5*f;', 'const t=active==null?productionTick(f)-1770:.5*(f-opened);')
        .replace('.07332239*t','(beltSpeed/30/pitch)*t').replace('.07340042*t','(beltSpeed/30/pitch)*t');
      if (p.endsWith('economy.js')) code=code.replace('if(signal.flow)conveyorItems(f,pool.put,signal.rawBelt,signal.cookedBelt,true);','');
      return {contents:code};
    });
  }}]
});
// 保留可读的模型源码，静态数组单独无损压缩。仅列入导出部件确实用到的表。
let body = outputFiles[0].text;
const imports = [];
body = body.replace(/^import .*;$/gm, line=>{if(line!=='import "three";')imports.push(line);return '';});
const match = body.match(/export \{\s*(\w+) as default\s*\};\s*$/);
if(!match) throw Error('模型入口变化，请核对导出');
body = body.slice(0,match.index);
// esbuild 按源文件生成的同名空间别名统一到 THREE。
body = body.replace(/\b(?:THREE|T)\d*\./g,'THREE.');
const headers = ['import * as THREE from "three";',...imports.filter(s=>!s.startsWith('import *'))];
const data = {};
for(const [key,arr] of [...tables].sort(([a],[b])=>a.localeCompare(b,'en'))) if(body.includes('"'+key+'"')) data[key]=arr;
const blocks=[];
let offset=0;
for (const set of Object.values(data['actors/islands.json'])) for (const record of set) {
  const buf=Buffer.from(record[3],'base64');
  record[3]=[offset,offset+buf.length];
  blocks.push(buf);
  offset+=buf.length;
}
const json=Buffer.from(JSON.stringify(data));
const head=Buffer.alloc(4);
head.writeUInt32LE(json.length);
const binary=deflateRawSync(Buffer.concat([head,json,Buffer.alloc(json.length%2),...blocks]),{level:9});
save(path.join(out,'camp.bin'),binary);
const generated=`// 由 tools/assets.mjs 从雪境营地 V33 导出。修改适配逻辑后重新导出。
${headers.join('\n')}
export function createArt(campTable, packetBytes, canvas2D, rounded, beltSpeed) {
${body}
return ${match[1]};
}
`;
save(path.join(game,'src/art.js'),generated);
console.log('Textures',bytes,'data',binary.length,'art',body.length, Object.keys(data));
