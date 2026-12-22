// Read-only source player. Outputs stay in _ref or build.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
export async function withFilm(bear,callback){
  const root = bear ? (process.env.BEAR_ROOT || 'D:/GOF3D9949_EN_FZK1抢鱼之熊-优化版_ThreeJS_V3工程')+'/studio' : (process.env.ICE_ROOT || 'D:/IceFish')+'/04';
  const js = bear ? `import {production} from './director.js'; window.ready=production(document.querySelector('canvas'),'v',true).then(s=>window.film=s)` :
    `import {assemble} from './studio/scene.mjs'; import * as T from 'three';
    import {create as world} from './world/world.mjs'; import {create as actors} from './actors/actors.mjs'; import {create as items} from './catch/catch.mjs';
    window.T=T;window.ready=assemble({canvas:document.querySelector('canvas'),masters:{world,actors,catch:items},
      readAsset:n=>fetch(n+'/'+n+'.glb').then(r=>r.arrayBuffer()),w:540,h:960,preserveDrawingBuffer:true}).then(s=>window.film=s)`;
  const bundle=await build({stdin:{contents:js,resolveDir:root},nodePaths:[path.resolve('node_modules')],bundle:true,write:false,loader:{'.png':'dataurl'},format:'esm'});
  const server=http.createServer((req,res)=>{
    const name=req.url.slice(1);
    if(!name) return res.end('<!doctype html><canvas></canvas><script type="module" src="/app.js"></script>');
    if(name==='app.js'){res.setHeader('Content-Type','text/javascript');return res.end(bundle.outputFiles[0].contents)}
    if(!/^[\w/]+\.(json|glb)$/.test(name))return res.writeHead(404).end();
    fs.createReadStream(path.join(root,name)).on('error',()=>res.writeHead(404).end()).pipe(res);
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--enable-gpu','--disable-background-timer-throttling'],protocolTimeout:240000});
  try{
    const page=await browser.newPage();
    page.on('console',msg=>console.log(msg.text().slice(0,500)));
    page.on('pageerror',console.error);
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
    await page.evaluate(async()=>{await window.ready;film.draw(0)});
    await callback(page);
  } finally {await browser.close();server.close()}
}
if(process.argv[1]===import.meta.filename){
 for(const bear of [false,true]){
  const dir='_ref/'+(bear?'bear-fishing':'icefish-archers');
  fs.mkdirSync(dir,{recursive:true});
  await withFilm(bear,async page=>{
    const frames=bear?[0,89,154,248,402,490,570,657,780,1090,1282,1500,1780,1900,2260,2530,2900,3060,3200,3340]:[0,202,480,564,690,800,944,1140,1470,1688,1950,2107,2370,2620,2800,3030,3300,3480,3630,3828];
    const parts=[];
    for(const [j,f] of frames.entries()){
      const img=await page.evaluate(f=>{film.draw(f);return film.renderer.domElement.toDataURL('image/jpeg',.95).split(',')[1]},f);
      const bytes=Buffer.from(img,'base64');
      fs.writeFileSync(dir+'/'+f+'.jpg',bytes);
      parts.push({input:await sharp(bytes).resize(198,352).png().toBuffer(),left:j%5*198,top:Math.floor(j/5)*352});
    }
    await sharp({create:{width:990,height:1408,channels:3,background:'black'}}).composite(parts).jpeg({quality:91}).toFile(dir+'/sheet.jpg');
  });
 }
}
