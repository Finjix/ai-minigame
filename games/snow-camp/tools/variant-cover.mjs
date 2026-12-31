// 启动 tools/serve.mjs 后，以本版实际三维场景烘焙加载图，沿用原片页脚。
import fs from 'node:fs';
import sharp from 'sharp';
import { withPreview } from '../../../tools/preview.mjs';

for(const n of process.argv.slice(2).map(Number)){
  if(![23,24,25].includes(n))throw Error('仅支持试玩 23、24、25');
  const game=n===25?'desert-well-25':'snow-camp-'+n;
  const shot=await withPreview(game,'speed=1',async page=>{
    await page.waitForFunction(n=>{
      const d=window.__dbg,g=d.GM.G;
      if(g.time<(n===23?1.1:n===25?1.02:1.91))return false;
      d.paused=true;
      return true;
    },{timeout:30000},n);
    return page.evaluate(n=>{
      const w=window.__dbg.world;
      const [x,z,span]=n===23?[962,-720,1080]:n===25?[520,-276,1620]:[866,-705,847];
      w.setView(...w.bigPx(x,0,z),span);
      w.render();
      return w.canvas.toDataURL();
    },n);
  });
  const ui=(process.env.TW_ROOT||'D:/区域解锁玩法')+'/交付/贴图/ui/';
  const brand=await sharp(ui+'brand.png').resize(94,28).png().toBuffer();
  const caption=await sharp(ui+'caption.png').resize(417,44).png().toBuffer();
  const input=Buffer.from(shot.split(',')[1],'base64');
  const result=await sharp(input).resize(540,960).composite([{input:brand,top:870,left:38},{input:caption,top:908,left:62}])
    .jpeg({quality:78,mozjpeg:true}).toBuffer();
  fs.writeFileSync('games/'+game+'/minigame/assets/ui/cover.jpg',result);
  console.log(game,result.length);
}
