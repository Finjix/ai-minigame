// 启动 tools/serve.mjs 后用实际构建的白熊检查转身和挥爪。
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { withPreview } from '../../../tools/preview.mjs';

await withPreview('snow-camp','speed=1',async page=>{
  const result=await page.evaluate(async()=>{
    const d=window.__dbg,{scene,camera,renderer}=d.world;
    const bear=scene.getObjectByName('Polar bear');
    const {body,neck,paws,material}=bear.parts;
    const torso=body.getObjectByName('Torso'),face=neck.getObjectByName('Snout & ears');
    const front=paws.find(q=>q.front&&q.s>0).bone.getObjectByName('Claws');
    // 原始环数包含整圈背面。检查外表面全部三角形都在使用连续的毛皮坐标，
    // 不能让其中一侧退回描边用的单色像素，或重新拆成只朝一个方向的贴片。
    const shells=[[torso,510],[face,264],...paws.map(q=>[q.bone.getObjectByName('Claws'),q.front?252:180])];
    let checked=0;
    for(const [mesh,n] of shells){
      const {index,attributes:{uv}}=mesh.geometry;
      for(let i=0;i<(2*n-4)*3;i++){
        const j=index.getX(i);
        if(j>=n || !(uv.getX(j)>.08 && uv.getX(j)<.66 && uv.getY(j)>.39 && uv.getY(j)<.99))
          throw Error('毛皮取样越界 '+mesh.name+' '+j);
      }
      checked+=n;
    }
    // 跟随第一击的真实预警时钟，确认落爪时指尖在胸前，转身后法线仍归一。
    let now=performance.now();
    performance.now=()=>now;
    async function advance(t) {
      while(d.st().gameT<t-.0001) {
        const start=d.st().gameT;
        now+=1000*Math.min(.15,t-start);
        while(d.st().gameT===start)await new Promise(r=>setTimeout(r,5));
      }
    }
    const tip=bear.position.clone(),center=tip.clone().set(0,0,0);
    function claws(mesh) {
      const p=mesh.geometry.attributes.position;
      center.set(0,0,0);
      // 末尾为四枚趾爪，各取末端一圈。左右前肢的伤痕顶点数不同。
      for(let claw=0;claw<4;claw++)for(let j=0;j<7;j++){
        center.add(tip.fromBufferAttribute(p,p.count-224+claw*56+21+j));
      }
      return mesh.localToWorld(center.divideScalar(28));
    }
    const forelegs=paws.filter(q=>q.front).map(q=>q.bone.getObjectByName('Claws'));
    const idle=[];
    for(const t of [.65,.85,1.05,1.25,1.45]){
      await advance(t);
      const pair=forelegs.map(mesh=>bear.worldToLocal(claws(mesh)).toArray());
      for(const [x,y,z] of pair){
        if(Math.abs(x)<68 || z<180 || y<0 || y>10)throw Error('待机前爪蜷缩或悬空 '+[x,y,z]);
      }
      if(Math.abs(pair[0][2]-pair[1][2])>2)throw Error('待机两爪前后不齐');
      idle.push(...pair.map(p=>p[2]));
    }
    if(Math.max(...idle)-Math.min(...idle)>2)throw Error('待机时仍然挥爪');
    await advance(1.98);
    const {impact,aim,dir,radius}=d.GM.G.battles[0].action;
    const rest=front.geometry.attributes.position.array.slice();
    await advance(impact);
    body.worldToLocal(claws(front));
    const world=body.localToWorld(center.clone());
    const nose=tip.clone().set(0,0,0);
    for(let i=1540;i<1657;i++)nose.add(tip.fromBufferAttribute(face.geometry.attributes.position,i));
    face.localToWorld(nose.divideScalar(117));
    const advanceBy=(world.x-nose.x)*dir[0]+(world.z-nose.z)*dir[1];
    const miss=Math.hypot(world.x-aim[0],world.z-aim[1]);
    if(miss>radius)throw Error('落爪偏离预警圈 '+miss);
    for(let i=1;i<=14;i++){
      await advance(impact+i/30);
      for(const mesh of forelegs){
        const p=mesh.geometry.attributes.position,e=mesh.matrixWorld.elements;
        for(let j=108;j<252;j++){
          if(e[1]*p.getX(j)+e[5]*p.getY(j)+e[9]*p.getZ(j)+e[13]<-.01)
            throw Error('收爪时掌底穿过地面 '+i);
        }
      }
    }
    if(rest.some((x,i)=>x!==front.geometry.attributes.position.array[i]))throw Error('收招未还原网格');
    d.paused=true;
    for(const item of scene.children)item.visible=!!item.isLight || item===bear;
    bear.parts.shadow.visible=false;
    bear.position.set(0,0,0);
    renderer.setSize(530,530,false);
    camera.aspect=1;
    camera.fov=360/Math.PI*Math.atan(226/8460);
    camera.position.set(0,8460*Math.SQRT1_2+85,8460*Math.SQRT1_2+28);
    camera.lookAt(0,85,28);camera.updateProjectionMatrix();
    const frames=[];
    for(const yaw of [21,75,112,156,180,-130,-68,0]){
      bear.pose({time:0});
      bear.rotation.y=yaw*Math.PI/180;
      bear.parts.blendCoat();
      for(const [mesh,n] of shells){
        for(let i=0;i<n;i++){
          const len=tip.fromBufferAttribute(mesh.geometry.attributes.normal,i).length();
          if(!(Math.abs(len-1)<.001))throw Error('法线异常 '+mesh.name+' '+i);
        }
      }
      renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera);
      frames.push(renderer.domElement.toDataURL('image/png').split(',')[1]);
    }
    return {frames,checked,tip:center.toArray(),map:material.map.name,miss,advanceBy,idle};
  });
  assert.equal(result.map,'actors/bear-fur.png');
  console.log('待机爪尖前伸范围',Math.min(...result.idle).toFixed(1),Math.max(...result.idle).toFixed(1));
  assert.ok(result.tip[2]>255 && result.tip[1]<35 && Math.abs(result.tip[0])<75,'未向前落爪 '+result.tip);
  assert.ok(result.advanceBy>24,'常规距离挥爪没有越过口鼻 '+result.advanceBy);
  console.log('第一击沿攻击方向超过鼻尖',result.advanceBy.toFixed(1),'距预警中心',result.miss.toFixed(1),'收招网格已还原');
  const out='build/snow-camp/bear-views.png';
  mkdirSync('build/snow-camp',{recursive:true});
  const frames=await Promise.all(result.frames.map(x=>sharp(Buffer.from(x,'base64')).resize(300).png().toBuffer()));
  await sharp(frames,{join:{across:4}}).png().toFile(out);
  console.log('白熊',result.checked,'个毛皮顶点，落爪位置',result.tip.map(Math.round),'八方向检查通过',out);
});
