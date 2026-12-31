// node tools/serve.mjs 运行时检查构建包里的四种敌人。单独观察网格，去掉遮挡轮廓的场景和特效。
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { withPreview } from '../../../tools/preview.mjs';
import { L } from '../src/config.js';

const dir='build/snow-camp/wildlife';
mkdirSync(dir,{recursive:true});
const turn=[15,55,90,140,180,217,271,325];
const swing=[-.36,-.19,-.11,-.06,0,.06,.12,.23];
await withPreview('snow-camp','speed=1',async page=>{
  await page.evaluate(()=>{
    window.__dbg.paused=true;
    window.__dbg.world.renderer.setSize(508,508,false);
  });
  for(const [i,zone] of L.zones.entries()){
    for(const [mode,series] of Object.entries({turn,swing})){
      const frames=[];
      for(const [k,value] of series.entries()){
        const png=await page.evaluate(async({zone,i,mode,k,value})=>{
          const d=window.__dbg,{scene,camera,renderer:r}=d.world,g=d.GM.G;
          const {at:[x,z],area,wind}=zone,b=g.battles[i];
          const model=scene.getObjectByName(['Polar bear','Mammoth','Hammerhead','Frost beast'][i]);
          const turning=mode==='turn';
          const yaw=(turning?value:[-61,50,48,32][i])*Math.PI/180;
          const dir=[Math.sin(yaw),Math.cos(yaw)],impact=d.st().gameT-value;
          d.look=[x,85,z,1080];
          g.hit[i]=-5;
          b.yaw=yaw;
          b.bank=turning?(k<4?.87:-.87):0;
          b.lead=b.bank*.24;
          b.phase=k*1.8+.65;
          b.action=turning?null:{i,dir,aim:[x+245*dir[0],z+245*dir[1]],radius:area,start:impact-wind,impact};
          // 等待游戏本身采样完这一帧，不能仅靠浏览器动画回调猜摄像机是否更新过。
          await new Promise((resolve,reject)=>{
            const pose=model.pose;
            const timer=setTimeout(()=>reject(Error('没有更新 '+model.name)),8000);
            model.pose=parameters=>{
              model.pose=pose;
              clearTimeout(timer);
              resolve();
              return pose(parameters);
            };
          });
          model.updateWorldMatrix(true,true);
          model.traverse(o=>{
            if(!o.matrixWorld.elements.every(Number.isFinite))throw Error('变换异常 '+o.name);
          });
          if(i===1){
            const coat=model.getObjectByName('Coat'),head=model.getObjectByName('Forelock');
            const uv=coat.geometry.attributes.uv,eye=head.geometry.attributes.position;
            if(coat.material.map.name!=='actors/mammoth-fur.png')throw Error('毛皮图错误');
            for(let j=0;j<512;j++)
              if(uv.getX(j)<.39||uv.getX(j)>.48||uv.getY(j)<.68||uv.getY(j)>.89)throw Error('背毛出界 '+j);
            for(const [j,cx] of [[1180,-54],[1795,44]]){
              for(let v=j;v<j+189;v++)
                if(Math.hypot(eye.getX(v)-cx,eye.getY(v)-178,eye.getZ(v)-175)>9)throw Error('眼睛错位 '+v);
            }
          }else if(i===2){
            const {position:p,uv}=model.getObjectByName('Cephalofoil').geometry.attributes;
            let dorsal=0;
            for(let j=0;j<p.count;j++)if(p.getY(j)>140&&p.getZ(j)>-300){
              if(uv.getX(j)>.01)throw Error('背鳍仍采到图集杂色');
              dorsal++;
            }
            if(!dorsal)throw Error('未找到背鳍');
          }else if(i===3){
            const parts=name=>model.getObjectsByProperty('name',name);
            const v=camera.position.clone();
            for(const [index,arm] of parts('Foreleg').entries()){
              const wrist=parts('Wrist')[index],claw=parts('Claw')[index];
              arm.localToWorld(v.set(0,-80,0));
              if(wrist.worldToLocal(v).length()>.01)throw Error('上臂与手腕脱节');
              wrist.localToWorld(v.set(0,-80,0));
              if(claw.worldToLocal(v).length()>19)throw Error('手腕与足掌脱节');
              const leg=parts('Hindleg')[index];
              leg.geometry.computeBoundingBox();
              leg.geometry.boundingBox.getCenter(v);
              v.applyMatrix4(leg.matrix);
              if(v.x*(index?1:-1)<43)throw Error('后腿中心偏移');
            }
          }
          const parent=i<2?model:model.parent;
          const flags=scene.children.map(m=>m.visible);
          for(const o of scene.children)o.visible=!!o.isLight||o===parent;
          const other=parent.children.filter(o=>o.visible&&(o.name==='Contact'||(i>=2&&o!==model)));
          for(const o of other)o.visible=false;
          const c=camera.clone(),a=[79,119,-96,40][i],w=[575,753,865,692][i],h=[89,135,76,107][i];
          const cx=x+dir[0]*a,cz=z+dir[1]*a;
          c.position.set(cx,5982+h,cz+5982);
          c.lookAt(cx,h,cz);
          c.aspect=1;
          c.fov=360/Math.PI*Math.atan(w/16920);
          c.updateProjectionMatrix();
          r.setRenderTarget(null);
          r.clear();
          r.render(scene,c);
          const img=r.domElement.toDataURL('image/png').split(',')[1];
          scene.children.forEach((m,j)=>m.visible=flags[j]);
          for(const o of other)o.visible=true;
          return img;
        },{zone,i,mode,k,value});
        frames.push(await sharp(Buffer.from(png,'base64')).resize(288).png().toBuffer());
      }
      const file=dir+'/'+zone.id+'-'+mode+'.png';
      await sharp(frames,{join:{across:4}}).png().toFile(file);
      console.log(file);
    }
  }
});
