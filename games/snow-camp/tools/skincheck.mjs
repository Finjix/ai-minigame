// 先编译雪境营地和冰晶矿场，启动 node tools/serve.mjs。只在测试浏览器内固定每次绘制的时钟。
import assert from 'node:assert/strict';
import { checkPace } from './pace.mjs';
import { withPreview } from '../../../tools/preview.mjs';
import { mining,pick } from '../../snow-camp-24/src/mining.js';
import { createGame } from '../src/game.js';
import { L,T } from '../src/config.js';

// 逐档输入相同站位，避免只看到了模型变大，却没有核对实际伤害和间隔。
for(let tier=1;tier<=3;tier++){
  const m=createGame({rules:mining,flow:false}),g=m.G,h=g.hero;
  g.axe=tier;
  g.battles[0].ready=Infinity;
  h.p=L.zones[0].p.slice();
  h.toolAngle=Math.PI*.8;
  let total=0,prev,first;
  for(let frame=1;frame<Math.min(250,(first??Infinity)+180);frame++){
    const hp=g.hp[0],t=frame/60;
    m.update(t,1/60,false);
    if(hp===g.hp[0])continue;
    first??=frame;
    assert.equal(hp-g.hp[0],4);
    if(prev){
      const gap=t-prev;
      assert.ok(gap>=pick.gap[tier]-1e-8&&gap<pick.gap[tier]+1/60);
    }
    prev=t;total++;
  }
  assert.ok(first>1,'背向目标时首帧不能命中');
  assert.equal(total,[0,6,9,12][tier]);
}
// 首次挥空后离场，在圈外转过敌人方向也不能造成伤害。返回后按当下角度重新结算。
{
  const m=createGame({rules:mining,flow:false}),g=m.G,h=g.hero;
  g.battles[0].ready=Infinity;
  h.toolAngle=Math.PI*.8;
  const start=g.hp[0];
  let first;
  for(let f=1;f<=100;f++){
    h.p=(f>4 && f<=70?L.spawn:L.zones[0].p).slice();
    const last=h.toolAngle;
    m.update(f/60,1/60,false);
    if(h.cut){
      first=f;
      assert.ok(last-h.toolAngle>=0 && last-h.toolAngle<=2*Math.PI/pick.gap[1]/60+1e-6);
      break;
    }
    assert.equal(g.hp[0],start);
    assert.equal(g.hit[0],-10);
    assert.equal(g.yielded,0);
  }
  assert.ok(first>71 && first<=100);
  assert.equal(g.hp[0],start-pick.damage);
  console.log('首击接触前撤出无伤害、无掉矿，重返后第 '+(first-70)+' 帧命中');
}
for(const rate of [24,25,30,40,60,90,120,144,240]){
  const m=createGame({rules:mining,flow:false}),g=m.G;
  // 包括首次进入、撤出后再打、帮手各自的首击。相邻两帧的转角不能超过该档速度。
  const seen=new Set(),pace=checkPace(m);
  for(let f=1; f/rate<Math.min(g.endAt,T.cap);f++){
    const actors=[g.hero,...g.helpers],before=actors.map(a=>[a.cut,a.toolAngle??0]);
    m.update(f/rate,1/rate,f/rate>=T.start);
    pace(1/rate);
    for(const [k,a] of actors.entries()){
      const [cut,angle]=before[k],sign=k?1:-1;
      const turn=sign*(a.toolAngle-angle);
      assert.ok(turn>=-1e-7,'旋转途中出现反转');
      if(!a.cut || cut===a.cut || (cut && a.cut.t-cut.t<pick.gap[g.axe]+1/rate+1e-7))continue;
      assert.ok(turn<=2*Math.PI/pick.gap[g.axe]/rate+1e-6,'首击跳过了正常旋转');
      const size=pick.scale[g.axe],tip=a.toolAngle+sign*Math.atan2(67*size,48+76*size);
      assert.ok(Math.cos(tip-a.cut.angle)>.98,'首击时镐尖仍在目标之外');
      seen.add(k);
    }
  }
  assert.equal(seen.size,3);
  assert.ok(g.unlocked.dispatch>=T.mid&&g.endAt<T.cap&&g.spent===1800&&g.meatLost===0);
  assert.equal(g.helpers.length,2);
  assert.deepEqual(g.hp,[0,0,0,0]);
  assert.deepEqual(g.strikes.slice(2),[24,30]);
  assert.ok(g.battles.every(b=>!b.hits&&!b.helperHits&&b.dodges&&b.deadAt<g.unlocked.dispatch));
}
console.log('矿镐三档实测首击起三秒敲击 6、9、12 次，每次 4 点伤害，九档帧率自动通关');

// 用实包的矿镐网格检查停顿、脱刃方向和下一次命中的衔接。固定站位，排除绕怪走位的影响。
await withPreview('snow-camp-24','speed=1',async page=>{
  await page.waitForFunction(()=>window.__dbg.st().readyT>=0);
  const turns=await page.evaluate(async p=>{
    const {GM,world,T}=window.__dbg,g=GM.G,h=g.hero;
    const rotor=world.scene.getObjectByName('Whirling axes'),{axe}=rotor.parts.axes[0];
    let now=performance.now();
    performance.now=()=>now;
    const update=GM.update;
    GM.update=(t,dt)=>update(t,dt,false);
    h.p=p;
    g.battles[0].ready=Infinity;
    async function step(){
      const before=g.time;
      now+=1000/60;
      while(g.time===before)await new Promise(r=>setTimeout(r,4));
    }
    const turns=[];
    for(const tier of [1,2,3]){
      g.axe=tier;
      const before=g.hp[0];
      h.cut=null;
      h.toolAngle=Math.PI*.8;
      h.pickTarget=-1;
      let angle=-h.toolAngle,approach=0,maxStep=0;
      while(!h.cut && approach<60){
        await step();
        maxStep=Math.max(maxStep,Math.abs(rotor.rotation.y-angle));
        angle=rotor.rotation.y;
        approach++;
        if(!h.cut && (g.hp[0]!==before || g.hit[0]===g.time))throw Error('提前命中');
      }
      if(!h.cut)throw Error('矿镐转过目标却未命中');
      const cut=h.cut,tip=()=>axe.localToWorld(axe.position.clone().set(76,0,-67));
      const contact=tip();
      const aim=Math.atan2(contact.z-cut.z,contact.x-cut.x);
      const error=Math.abs(Math.sin(aim-cut.angle));
      let last=rotor.rotation.y,arc=0,locked=1,drift=0,min=Infinity,tilt=0;
      for(let k=0;k<35 && h.cut===cut;k++){
        await step();
        const angle=rotor.rotation.y,d=angle-last;
        const delta=Math.atan2(Math.sin(d),Math.cos(d));
        last=angle;
        tilt=Math.max(tilt,Math.abs(axe.rotation.z));
        if(g.time-cut.t<T.hitStop){
          drift=Math.max(drift,tip().distanceTo(contact));
          locked++;
        }else min=Math.min(min,delta);
        arc+=delta;
      }
      turns.push({tier,approach,maxStep,error,locked,drift,min,arc,tilt,hit:h.cut!==cut});
    }
    return turns;
  },L.zones[0].p);
  for(const {tier,approach,maxStep,error,locked,drift,min,arc,tilt,hit} of turns){
    assert.ok(approach>1 && maxStep<=2*Math.PI/pick.gap[tier]/60+1e-5 && error<1e-5,'镐尖未旋转到目标就命中 '+JSON.stringify({tier,approach,maxStep,error}));
    assert.ok(hit && locked===7 && drift<1e-5,'命中后镐尖未锁定 7 帧');
    assert.ok(min>0 && tilt===0,'矿镐脱刃时回弹或抬柄');
    assert.ok(Math.abs(arc-2*Math.PI)<1e-5,'下一击未转满一圈');
    console.log(tier+' 档入圈后第 '+approach+' 帧命中，停顿 '+locked+' 帧，镐尖偏移 '+drift.toFixed(5)+'，随后同向旋转 360°');
  }
}, {
  // 在首帧前固定测试时钟，避免慢机加载耗时叠到第一次 1/60 秒采样里。
  setup:page=>page.evaluateOnNewDocument(()=>{performance.now=()=>1000;})
});

async function sample(game,manual){
  const errors=[];
  return withPreview(game,'',async page=>{
    await page.waitForFunction(()=>__dbg.flow.jumped,{polling:100,timeout:160000});
    const info=await page.evaluate(()=>{
      const d=window.__dbg;
      const {scene}=d.world;
      const hunter=scene.getObjectByName('hunter.rig').parent;
      const croc=scene.getObjectByName('Crocodile');
      const winter=[];
      scene.traverse(node=>{
        if(!node.isMesh||!['Snowfield','Deep lake','Ice sheet','Fir · instances'].includes(node.name))return;
        const map=node.material.map;
        winter.push([node.name,map?.name,map?.image?.width,map?.image?.height,
          node.geometry.attributes.position.count,node.count]);
      });
      // 在结算后单独画出原角色，避免只比较贴图、漏掉 onBeforeCompile 的二次染色。
      for(const node of scene.children)node.visible=node.isLight||node===hunter;
      const w=d.world,px=document.createElement('canvas');
      px.width=px.height=320;
      const ctx=px.getContext('2d');
      hunter.position.set(0,0,0);
      w.setView(...w.bigPx(0,65,0),218);
      const portraits=[.34,Math.PI-.34].map(yaw=>{
        hunter.rotation.y=yaw;
        hunter.pose({time:0,phase:0,walk:0});
        w.render();
        const {canvas}=w;
        ctx.drawImage(canvas,0,(canvas.height-canvas.width)/2,canvas.width,canvas.width,0,0,320,320);
        return px.toDataURL();
      });
      return {mine:!!croc,spine:croc?.getObjectByName('Ice trunk and swept ridges')?.skeleton?.bones.length,
        portraits,picks:window.picks,updates:window.updates,winter,
        snow:!!scene.getObjectByName('Snowfall'),crystals:scene.getObjectByName('Glacier quartz')?.count,

        spent:d.GM.G.spent,order:Object.keys(d.GM.G.unlocked),strikes:d.GM.G.strikes,step:d.GM.G.step,hp:d.GM.G.hp,dropped:d.GM.G.meatLost,end:d.flow.endT};
    });
    assert.deepEqual(errors,[]);
    assert.equal(info.mine,game==='snow-camp-24');
    assert.equal(new Set(info.winter.map(q=>q[0])).size,4);
    if(info.mine){
      assert.ok(info.snow&&info.crystals>0);
      assert.equal(info.spine,13);
      assert.equal(info.picks.invalid,0,'同一人出现多把武器或保留了旧工具');
      assert.deepEqual(info.picks.sizes.sort(),pick.scale.slice(1));
      assert.ok(info.picks.helper>0);
      if(!manual)assert.deepEqual(info.strikes.slice(2),[24,30]);
    }else if(!manual){
      assert.deepEqual(info.strikes.slice(2),[16,20]);
    }
    assert.ok(info.portraits[0]!==info.portraits[1],'主角正背面应可见');
    assert.equal(info.step,9);
    assert.deepEqual(info.hp,[0,0,0,0]);
    assert.ok(info.updates>1200);
    assert.equal(info.spent,1800);
    if(manual)assert.ok(info.dropped>0);
    return info;
  },{
    log:s=>{if(/error|failed|playable fail/i.test(s))errors.push(s.slice(0,240));},
    setup:page=>page.evaluateOnNewDocument(steer=>{
      // 预览默认用定时器驱动，回放切回下面的逐帧时钟。
      if(location.protocol==='http:')history.replaceState(null,'',location.pathname);
      let clock=1000;
      performance.now=()=>clock;
      window.requestAnimationFrame=f=>setTimeout(()=>{
        if(window.__dbg?.st().ready)clock+=200;
        f(clock);
      },10);
      const picks=window.picks={sizes:[],helper:0,invalid:0};
      window.updates=0;
      window.__ready=()=>{
        const {GM:m}=window.__dbg,g=m.G,h=g.hero,update=m.update;
        const orbits=window.__dbg.world.scene.children.filter(n=>n.name==='Whirling axes');
        m.update=(t,dt,auto)=>{
          if(g.tool)for(const [index,rotor] of orbits.entries()){
            if(!rotor.visible)continue;
            const arms=rotor.parts.axes.filter(q=>q.arm.visible);
            if(arms.length!==1||arms[0].axe.children[0].name!=='Mining pick'){
              picks.invalid++;continue;
            }
            if(index)picks.helper++;
            else if(!picks.sizes.includes(arms[0].axe.scale.x))picks.sizes.push(arms[0].axe.scale.x);
          }
          // 手动路线固定从东门起步，走到白熊面前停手，再让自动玩接管。
          if(steer&&t<3.2){
            auto=false;
            m.input.vx=Number(t>.38&&t<.82)*.7071;
            m.input.vz=-m.input.vx;
          }
          update(t,dt,auto);
          window.updates++;
        };
      };
    },manual)
  });
}

for(const manual of [false,true]){
  const first=await sample('snow-camp',manual);
  const skin=await sample('snow-camp-24',manual);
  assert.ok(skin.portraits.every((image,i)=>image===first.portraits[i]),'主角正背面与 22 的渲染结果一致');
  assert.deepEqual(skin.winter,first.winter,'雪地、冰湖、冰原、雪松的几何和贴图');
  assert.deepEqual(first.order,skin.order);
  console.log(manual?'主动接管并受击':'自动玩',skin.updates,'次更新，单镐三档、地图、建设顺序和主角正背面通过，受击损失',
    skin.dropped,'份，结束',skin.end.toFixed(2));
}
