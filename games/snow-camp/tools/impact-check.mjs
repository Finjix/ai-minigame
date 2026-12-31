// 用实际构建包逐帧测量刃口、镜头和角色脚下的投影。先启动 node tools/serve.mjs。
import assert from 'node:assert/strict';
import { withPreview } from '../../../tools/preview.mjs';

await withPreview('snow-camp','speed=1',async page=>{
  await page.waitForFunction(()=>window.__dbg.st().readyT>=0);
  const {frames,hold,shake,peak,release,flashes}=await page.evaluate(async()=>{
    const d=window.__dbg,{GM:{G:g},T,world}=d;
    const {scene,camera}=world,rotor=scene.getObjectByName('Whirling axes');
    let now=performance.now();
    performance.now=()=>now;
    async function step(dt){
      const before=g.time;
      now+=dt*1000;
      while(g.time===before&&!d.flow.ended){
        // 测试页冻结了帧时钟，中间页期间仍要推进倒计时，关闭后继续逐帧采样。
        if(d.mid().on){
          now+=(T.midDur+.05)*1000;
          while(d.mid().on)await new Promise(r=>setTimeout(r,4));
          now+=dt*1000;
        }
        await new Promise(r=>setTimeout(r,4));
      }
    }
    while(g.time<1.4)await step(Math.min(.1,1.4-g.time+.001));
    while(!g.hero.cut && g.time<2)await step(1/60);
    if(!g.hero.cut)throw Error('没有打到白熊');
    const frames=[],cut=g.hero.cut,{arm,axe}=rotor.parts.axes[0];
    const blade=()=>axe.localToWorld(axe.position.clone().set(70,0,-22));
    const contact=blade();
    for(let k=0;k<=14;k++){
      if(k)await step(1/60);
      const p=camera.projectionMatrix.elements;
      const px=Math.hypot(p[8],p[9]/camera.aspect)*world.VIEW_M/2;
      const angle=rotor.rotation.y+cut.angle;
      const [x,z]=g.hero.p,eye=camera.position,s=Math.SQRT1_2;
      const depth=(eye.y+eye.z-z)*s;
      const axesError=Math.abs(world.inputAxes.U[2]+eye.y/depth)+Math.abs(world.inputAxes.R[2]-(x-eye.x)*s/depth);
      frames.push({age:g.time-cut.t,angle,px,axesError,hp:g.hp[0],
        travel:Math.hypot(x-cut.x,z-cut.z),drift:blade().distanceTo(contact),offset:arm.position.length()});
    }
    // 主角已离开猛犸猎场、猎手独自战斗时，镜头不能跟着远处的挥斧震动。
    while(!g.battles[1].assisted && g.time<T.mid)await step(.15);
    if(!g.battles[1].assisted || g.time-g.hero.cut.t<T.shakeTime)throw Error('没有观察到猎手独自攻击');
    const last=g.battles[1].assisted;
    while(g.battles[1].assisted===last && g.time<T.mid)await step(1/30);
    if(g.battles[1].assisted===last)throw Error('猎手没有继续进攻');
    const p=camera.projectionMatrix.elements;
    if(p[8] || p[9])throw Error('远处猎手攻击时镜头偏移');
    // 用实际扣血时刻检查每一击，确认换材质、反击和最后一斧都能闪白。
    const flashes=[];
    for(const [i,name] of [[2,'Hammerhead'],[3,'Frost beast']]){
      const model=scene.getObjectByName(name),surfaces=new Set(),shadows=new Set();
      model.traverse(o=>{
        if(o.isMesh)(o.material.transparent?shadows:surfaces).add(o.material);
      });
      if(!surfaces.size || !shadows.size)throw Error(name+' 缺少实体或投影');
      const uniforms=mat=>world.renderer.properties.get(mat).uniforms;
      let strikes=0,restored=0;
      while(!d.flow.ended && g.time<T.cap && (g.hp[i] || g.time-g.battles[i].deadAt<.21)){
        await step(g[i===2?'inlet':'glacier']?1/30:.15);
        if(!g.strikes[i])continue;
        const age=g.time-g.hit[i];
        if(strikes!==g.strikes[i]){
          strikes=g.strikes[i];
          for(const mat of surfaces){
            if(!(uniforms(mat)?.animalHit?.value>.6))throw Error(name+' 漏闪 '+mat.name);
            if(i===2 && !uniforms(mat).tailFlex)throw Error('摆尾被覆盖');
          }
          for(const mat of shadows)if(uniforms(mat)?.animalHit)throw Error(name+' 阴影闪白');
        }
        if(age>.19 && restored<strikes){
          for(const mat of surfaces)if(uniforms(mat).animalHit.value!==0)throw Error(name+' 未恢复原色');
          restored++;
        }
      }
      flashes.push({name,materials:surfaces.size,strikes,restored});
    }
    return {frames,hold:T.hitStop,shake:T.shakeTime,peak:T.shakePx,release:T.axeReturn,flashes};
  });
  assert.deepEqual(flashes.map(f=>[f.strikes,f.restored]),[[16,16],[20,20]]);
  console.log('西区命中闪白与恢复',flashes);
  assert.ok(hold>=.1 && peak===2.5);
  assert.ok(Math.abs(frames[0].px-peak)<1e-6);
  const locked=frames.filter(f=>f.age<hold-1e-6);
  assert.ok(locked.some(f=>f.travel>20),'没有在移动中采样');
  assert.ok(locked.every(f=>f.drift<1e-5),'斧刃在停顿期间跟着人物滑动');
  for(const f of frames) {
    assert.equal(f.hp,frames[0].hp);
    assert.ok(f.axesError<1e-8,'震屏影响摇杆方向');
    if(f.age<hold-1e-6)assert.ok(Math.abs(f.angle)<1e-6,'命中时斧刃没有停在敌人方向');
    if(f.age>hold+.01)assert.ok(f.angle>0,'飞斧没有恢复');
    if(f.age>=hold+release)assert.equal(f.offset,0,'斧头没有回到环绕轨道');
    if(f.age>=shake)assert.equal(f.px,0,'镜头没有复位');
    assert.ok(f.px<=peak*Math.max(0,1-f.age/shake)**2+1e-6);
  }
  console.log('首击停顿',hold*1000,'ms，场景偏移峰值',frames[0].px.toFixed(1),'px，回正',shake*1000,'ms，摇杆投影不变');
  console.log('60 fps 命中停顿',locked.length,'帧，主角位移',locked.at(-1).travel.toFixed(1),'，刃口位移',Math.max(...locked.map(f=>f.drift)).toFixed(5));
}, {
  // 在首帧前固定测试时钟，避免慢机加载耗时叠到第一次 1/60 秒采样里。
  setup:page=>page.evaluateOnNewDocument(()=>{performance.now=()=>1000;})
});
