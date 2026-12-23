// Run the winter markets without the renderer. Each import creates a fresh game.
import assert from 'node:assert/strict';
globalThis.location = {search:'',pathname:'/'};
globalThis.window = {};
const rates = [24,25,30,40,60];
// Load the variant last, after all tests using the original layout.
const variant='bear-fishing-croc';
const games=['bear-fishing','icefish-archers',variant];
const source=name=>name===variant?'bear-fishing':name;
let run = 0;
const fresh = name => import('../games/'+source(name)+'/src/game.js?test='+(++run));

// During stance the sole must stay on the ground as the hips move past it.
// Test both sides, including the wrap at the end of a cycle.
const {footfall}=await import('../shared/playable/market.js');
function steps({stride,speed},hz){
  const distance=speed/hz;
  for(const side of [-1,1]){
    let last,planted=0,raised=0;
    for(let phase=0;phase<4*Math.PI;phase+=distance*stride){
      const foot=footfall(phase,side,stride);
      assert.ok(Object.values(foot).every(Number.isFinite)&&foot.lift>=0);
      if(foot.lift===0&&last?.lift===0){
        assert.ok(Math.abs(foot.z-last.z+distance)<1e-6,'planted foot slides');
        planted++;
      }
      if(foot.lift>.7)raised++;
      last=foot;
    }
    assert.ok(planted>2&&raised>2,'incomplete stride');
  }
}

async function volley(hz) {
  const {G, update, input} = await fresh('icefish-archers');
  input.vx=.001;
  for(let i=0;i<4*hz;i++){
    update(i/hz,1/hz,false);
    input.vx=0;
    if(i===0){
      const yaw=G.bolts.map(b=>b.yaw);
      assert.equal(yaw.length,5);
      assert.ok(Math.abs((yaw[4]-yaw[0])*180/Math.PI-38)<.001);
    }
  }
  assert.equal(G.volleys,40);
  assert.equal(G.shots,200);
  assert.ok(G.kills>0 && G.hits>G.kills);
  assert.equal(G.raw+G.rawFlight,G.kills);
}

// Use real joystick velocities. The same entry point can be fatal, safe,
// or costly depending on the predator's position and the time of departure.
async function biteCheck(hz){
  const {T}=await import('../games/bear-fishing/src/config.js');
  const dt=1/hz;
  const cases=[
    ['run',1.5,true,0],['cast',1.5,true,0],['dodge',1.5,false,0],
    ['late',2.65,true,8],['stay',3.28,true,8],['leave',3.28,false,10]
  ];
  let near;
  for(const [mode,go,hit,fish] of cases){
    const {G,update,input,recoil}=await fresh(variant);
    const {hero:h,croc:c}=G;
    let aim,seen=false,airborne=false,impact=false;
    for(let i=0;i<10*hz;i++){
      const t=i*dt;
      input.vz=0;
      if(t>=go&&!c.backAt){
        if(mode==='run')input.vz=1;
        else if((mode==='dodge'&&c.attacks)||(mode==='leave'&&G.trip&&t-G.castAt>=T.cast))input.vz=-1;
        else if(!G.trip)input.vz=Math.max(0,Math.min(1,(11.06-h.p[1])/(T.speed*dt)));
      }
      const loading=G.loading;
      update(t,dt,false);
      if(t<go){
        assert.equal(c.mode,'patrol');
        if(c.prey){
          assert.ok(c.school.includes(c.prey)&&c.prey.caught);
          seen=true;
        }
      }
      if(!c.attacks)continue;
      if(!aim){
        aim=c.aim.slice();
        assert.equal(G.trip,0,'approach must trigger the attack before casting');
        if(mode==='run')near=c.snap-c.at;
        if(mode==='leave')assert.ok(c.snap-c.at>near+1.6&&c.start.z>20.65);
      }
      assert.deepEqual(c.aim,aim);
      assert.equal(G.landed,G.loading+G.fish+G.stolen);
      if(c.backAt===t)airborne=loading>0;
      if(t-c.hit>.065&&t-c.hit<.14)impact||=recoil(t).lean>.9;
      if(t-c.backAt>.4)break;
    }
    const label=mode+' at '+hz;
    assert.ok(seen&&c.eaten&&c.attacks===1,label);
    assert.equal(c.bites,+hit,label);assert.equal(c.dodges,+!hit,label);
    assert.equal(impact,hit,label);
    assert.equal(c.interrupted,+(mode==='cast'),label);
    if(mode==='run')assert.equal(G.trip,0,label);
    if(mode==='late')assert.ok(airborne,label);
    assert.equal(c.lost,fish===8?2:0,label);
    assert.equal(G.fish,fish,label);
    if(hit)assert.ok(h.p[1]<10,label);
  }
  // Stop through the first safe window and let auto resume as the
  // crocodile turns back. It should wait for the next outward pass.
  const {G,update}=await fresh(variant);
  for(let i=0;i<18*hz;i++){
    const t=i*dt;
    update(t,dt,t>=T.start&&(t<5.5||t>=8.23));
    if(t>=8.23&&t<9)assert.equal(G.target?.kind,'watch');
  }
  assert.equal(G.croc.bites,1);
  assert.equal(G.croc.dodges,1);
  assert.equal(G.landed,10);
}

async function round(name,hz,at,angle) {
  const {G,update,input,recoil,load,heroFocus} = await fresh(name);
  const ice=name==='icefish-archers';
  const {T,belts,inlet,outlet}=await import('../games/'+source(name)+'/src/config.js');
  const riding={feeder:0,dispatch:0};
  const automatic=at===Infinity;
  const lanes=G.queue.columns.filter(Boolean);
  const stolenLoads=[];
  let towerHits=0;
  let gap=false,advanced=false,refilled=false;
  if(automatic)steps(T,hz);
  let firstCatch=false;
  let watched=0,retry=false;
  let previousGate=0;
  const manual=at===null;
  let minFish=Infinity, maxBolts=0, recovered=0, hits=0;
  const slots=G.shoal?.map(f=>({life:f.life,caught:false}));
  if(ice){
    assert.equal(T.customers,392);
    assert.ok(inlet< -74&&inlet> -86,'inlet must be near the headwaters');
    assert.equal(T.school%T.lanes,0);
  }
  else assert.ok(T.school>60);
  for(let i=0;i<hz*100&&G.t<G.endAt;i++){
    const t=i/hz, move=t>=at&&t<at+.74;
    input.vx=move?Math.cos(angle):0;
    input.vz=move?Math.sin(angle):0;
    if(manual){
      // Use only the arrows and manual input. No teleporting, grants or auto pickup logic.
      const h=G.hero,next=h.path[0]||h.p;
      const x=next[0]-h.p[0],z=next[1]-h.p[1],d=Math.hypot(x,z);
      const speed=d>.03?Math.min(1/d,hz/T.speed):0;
      input.vx=x*speed;input.vz=z*speed;
    }
    const {heading,motion:m}=G.hero;
    const {pace,hold,aim}=m;
    update(t,1/hz,!manual&&t>=1.5&&(t<at||t>=at+3.24));
    assert.ok(Object.values(m).every(Number.isFinite),'invalid pose');
    assert.ok(Math.abs(m.pace-pace)<=1-Math.exp(-21/hz)+1e-6,'abrupt stride change');
    assert.ok(Math.abs(m.hold-hold)<=1-Math.exp(-23/hz)+1e-6,'abrupt load change');
    if(ice)assert.ok(Math.abs(m.aim-aim)<=1/(hz*.235)+1e-6,'bow snapped');
    if(automatic){
      assert.ok(Math.abs(G.hero.heading-heading)<=12/hz+1e-6,'automatic pivot snapped');
      if(!firstCatch&&G.fish){
        assert.ok(hold>.8,'hands still down as the first fish lands');
        firstCatch=true;
      }
    }
    assert.equal(G.income,G.spent+G.hero.cash.n+G.hero.cash.pending);
    let paid=0;
    for(const lane of lanes){
      const front=lane.people[0];
      assert.equal(front.id,lane.head);
      paid+=lane.head;
      for(const sale of lane.sales)if(sale.id>=lane.head)paid++;
      if(!automatic||!lane.sales.length)continue;
      for(let j=0;j<lane.people.length;j++){
        const p=lane.people[j];
        assert.equal(p.id,lane.head+j);
        assert.equal(lane.slots[p.id%lane.slots.length],p);
        assert.ok(p.row>=j&&(!j||p.row>lane.people[j-1].row),'queue overtook a customer');
      }
      if(front.id){
        gap||=front.row>=.99;
        advanced||=front.row>.12&&front.row<.88&&front.step>0;
        refilled||=front.row===0;
      }
    }
    assert.equal(paid,ice?G.served:G.served-G.selling,'each delivered plate pays once');
    if(ice){
      assert.equal(G.shots,G.volleys*5);
      for(const o of G.cargo){
        const b=belts[o.key],elapsed=t-o.at-o.rise;
        assert.ok(o.p.every(Number.isFinite));
        if(elapsed<0||elapsed>o.ride)continue;
        riding[o.key]++;
        const [x,y,z]=o.p,d=b.load+b.speed*elapsed;
        assert.ok(Math.abs(x-b.x-b.dx*d)<1e-6&&Math.abs(z-b.z-b.dz*d)<1e-6);
        assert.ok(Math.abs(y-(o.key==='feeder'?.694:.40+.47*o.layer))<1e-6);
      }
      assert.equal(G.kills,G.raw+G.rawFlight+G.lifting+G.fish+G.feeding+G.cut);
      for(const f of G.shoal){
        const prev=slots[f.id];
        if(f.life!==prev.life){
          assert.equal(f.life,prev.life+1);
          assert.ok(f.z>=inlet&&f.z<inlet+.3,'replacement must enter at the source');
          assert.ok(prev.z>outlet-.3,'slot left the river too early');
          if(prev.caught)recovered++;
        }else if(prev.caught)assert.ok(f.caught,'caught slot refilled in view');
        prev.life=f.life;prev.caught=f.caught;prev.z=f.z;
      }
      assert.equal(G.cut*5,G.portions+G.plating+G.food+G.plateFlight+G.tray+G.selling+G.served);
      assert.ok(G.raw+G.rawFlight<=24&&G.tray+G.plateFlight<=25);
      if(t>G.unlocked.squad+3.1){
        const count=G.shoal.filter(f=>!f.caught&&f.z>=-21&&f.z<1).length;
        minFish=Math.min(count,minFish);
      }
      maxBolts=Math.max(maxBolts,G.bolts.length);
    }else{
      assert.ok(Math.abs(G.gate-previousGate)<2.14/hz,'gate snapped');
      if(G.gate<previousGate)assert.ok(t>=G.gateUntil);
      previousGate=G.gate;
      if(Math.abs(G.hero.p[1]-5.425)<.55&&Math.abs(G.hero.p[0])<1.5)assert.ok(G.gate>.99,'closed on player');
      assert.equal(G.landed+G.beltCount,G.cut+G.fish+G.raw+G.loading+G.stolen);
      if(automatic&&G.croc){
        assert.ok(G.raid.length<=6,'insufficient raider slots');
        for(const b of G.raid){
          if(b.caught&&b.escape===t)stolenLoads.push(b.caught);
          if(b.tower&&b.hit===t)towerHits++;
        }
        for(const dart of G.flights.filter(o=>o.kind==='spear')){
          const [x,y,z]=dart.to();
          assert.ok(Number.isFinite(x+z)&&y>.35&&y<.9,'javelin must aim at the low back');
        }
      }
      if(G.unlocked.belt){
        const travel=(t-G.unlocked.belt)*T.beltSpeed;
        if(travel>0)assert.ok(Math.abs(G.beltTravel-travel)<1e-6);
        assert.equal(G.beltCount,Math.max(0,1+Math.floor((travel-T.beltLength)/T.beltPitch)));
      }
      if(t-G.hitAt>.065&&t-G.hitAt<.14){
        const k=recoil(t);
        assert.ok(k.lean>.9&&k.y>.1&&load(0).every(Number.isFinite));
        hits++;
      }
      if(at===Infinity&&!G.unlocked.towers){
        const c=G.croc;
        if(c&&G.hero.p[1]>7)assert.ok(heroFocus()[3]<=9.44,'lake camera pulled back');
        if(c&&c.bites===1&&!G.landed&&G.target?.kind==='watch'&&!G.hero.run)watched+=1/hz;
        if(c?.attacks===2&&!retry){
          assert.ok(c.bites===1&&c.interrupted===1&&watched>1.5&&c.start.z>20.65);
          assert.ok(c.eaten>=2&&G.landed===0,'must watch predator hunt before retrying');
          retry=true;
        }
        if(c?.mode==='rush')for(const guard of G.guardsList)
          assert.ok(Math.hypot(guard.p[0]-G.croc.aim[0],guard.p[1]-G.croc.aim[1])>1.7,'guard in bite zone');
        for(const [j,a] of G.guardsList.entries())for(const b of G.guardsList.slice(j+1))
          assert.ok(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1])>1.35,'overlapping guards');
      }
    }
  }
  const label=[name,hz,at,G.step,G.target?.kind,G.hero.p].join(' ');
  assert.ok(G.endAt<100,label);
  assert.ok(lanes.every(lane=>lane.head>0),'a service lane never advanced');
  if(automatic)assert.ok(gap&&advanced&&refilled,'missing gap, walk or refill');
  if(automatic)assert.ok(firstCatch,'catch animation never exercised');
  if(ice){
    assert.equal(G.crew.length,6);
    assert.ok(riding.feeder>hz&&riding.dispatch>hz,'both belts must carry goods');
    assert.ok(recovered>0);
    assert.ok(minFish>=6&&maxBolts<=200,label+' river '+minFish+' arrows '+maxBolts);
    assert.equal(G.spent,180);
  }else{
    if(name===variant){
      const c=G.croc;
      assert.equal(c.bites+c.dodges,c.attacks);
      assert.ok(c.lost<=2*c.bites);
      if(manual)assert.equal(c.bites,0,'the indicated route must clear the jaws');
      if(automatic){
        assert.ok(retry&&c.bites===1&&c.dodges===3&&G.trip===4,label);
        assert.ok(G.landed===32&&G.unlocked.belt<60,label);
        assert.deepEqual(stolenLoads,[3,3,3],label);
        assert.equal(towerHits,5,label);
        assert.equal(G.defended,11,label);
      }
    }else assert.equal(G.croc,undefined);
    assert.equal(G.guards,3);
    assert.ok(Math.abs(G.endAt-G.unlocked.belt-T.beltBuild-4)<1e-6);
    assert.ok(hits>0&&G.defended>0&&G.stolen>0&&G.beltCount>0);
    assert.equal(G.spent,120);
  }
  return [G.endAt,minFish,maxBolts];
}
const log=console.log;
try {
  console.log=()=>{};
  for(const hz of rates) await volley(hz);
  for(const name of games){
    if(name===variant){
      const {lake,T,area,trail}=await import('../games/bear-fishing/src/config.js');
      const start=[lake[1],area[3],T.beltLength];
      await import('../games/bear-fishing-croc/src/config.js');
      assert.ok(trail.cut>0);
      assert.deepEqual([lake[1],area[3],T.beltLength],start.map(n=>n-trail.cut));
      for(const hz of rates)await biteCheck(hz);
      log(name,'30 approach, interruption, escape and late bite cases, 5 delayed resumes passed');
    }
    const samples=[];
    for(const hz of rates){
      samples.push(await round(name,hz,Infinity,0));
      samples.push(await round(name,hz,null,0));
    }
    for(const [i,at] of [1.9,3.7,5.1,6.4,8.4,10.6,13.7,15.2,18.2,21,24.5,27,31,33,36.3,39,42.5,46,48,51,53].entries()){
      samples.push(await round(name,rates[i%rates.length],at,i*2.4));
    }
    log(name,samples.length,'passed, slowest end',Math.max(...samples.map(s=>s[0])).toFixed(2),
      name==='icefish-archers'?['min fish',Math.min(...samples.map(s=>s[1])),'max arrows',Math.max(...samples.map(s=>s[2]))]:'');
  }
}finally{
  console.log=log;
}

// Optional renderer checks use the built packages served by tools/serve.mjs.
if(process.argv.includes('--view')){
  const {withPreview}=await import('./preview.mjs');
  // Frame the whole line for the first sale. Check the rendered
  // instances too: a valid logical row can still be lost to a broken pose.
  for(const game of games){
    const result=await withPreview(game,'',page=>page.evaluate(async ice=>{
      const d=window.__dbg,g=d.GM.G;
      d.paused=true;
      d.look=ice?[17.5,1.7,-36,45]:[-6,1.1,.3,10.5];
      const scene=d.world.scene;
      const bodies=ice?scene.getObjectByName('Blue • Coat'):scene.getObjectByName('Market queue').children[0];
      const frame=()=>new Promise(resolve=>{window.__cap=resolve});
      const counts=[];
      let t=g.t;
      while(!g.income&&t<(g.croc?24:14))d.GM.update(t+=1/30,1/30,true);
      for(let i=0;i<=60;i++){
        if(i%3===0){
          await frame();
          counts.push(bodies.count);
          if(!bodies.instanceMatrix.array.subarray(0,bodies.count*16).every(Number.isFinite))
            throw Error('invalid customer transform');
        }
        d.GM.update(t+=1/30,1/30,true);
      }
      return {counts,paid:g.income};
    },game==='icefish-archers'));
    const {counts,paid}=result;
    assert.ok(paid>0&&counts[0]>40&&Math.min(...counts)<counts[0]&&counts.at(-1)===counts[0],game+' queue '+counts);
    log(game,'customers during first sale',counts.join(' '));
  }
  for(const game of ['bear-fishing',variant])await withPreview(game,'',async page=>{
    const models=await page.evaluate(()=>{
      const {scene}=window.__dbg.world;
      const count=name=>scene.children.filter(o=>o.name===name).length;
      return [count('Polar bear'),count('Trail crocodile'),count('Crocodile')];
    });
    assert.deepEqual(models,game===variant?[0,6,1]:[6,0,0],game+' trail and lake models');
    const {fish,visible,variation}=await page.evaluate(()=>{
      const {world:{scene},T}=window.__dbg;
      const belt=scene.children.find(o=>o.userData.belt).userData.belt;
      let fish=0,visible=0;
      const cam=window.__dbg.world.camera;
      const local=cam.matrix.clone(),point=cam.position.clone();
      scene.traverse(o=>{
        if(!o.geometry?.attributes.swimStroke)return;
        fish=o.count;
        for(let i=0;i<fish;i++){
          o.getMatrixAt(i,local);
          point.setFromMatrixPosition(local).applyMatrix4(o.matrixWorld).project(cam);
          if(Math.abs(point.x)<1&&Math.abs(point.y)<1)visible++;
        }
      });
      const variation=[24,30,60].map(hz=>{
        const delta=T.beltSpeed/hz;
        let last=belt(0),min=Infinity,max=0;
        for(let d=delta;d<=T.beltLength;d+=delta){
          const p=belt(d),step=Math.hypot(p.x-last.x,p.y-last.y,p.z-last.z);
          min=Math.min(min,step);max=Math.max(max,step);last=p;
        }
        return max/min-1;
      });
      return {fish,visible,variation};
    });
    assert.ok(fish>=visible&&visible>=100,'dense school across opening view');
    const crowdCounts=await page.evaluate(async()=>{
      const d=window.__dbg,g=d.GM.G;
      d.paused=true;
      const queue=d.world.scene.getObjectByName('Market queue');
      const counts=[];
      // The camera can trail the player, particularly on a turn after leaving camp.
      for(const z of [11.95,12.05,13.15]){
        g.hero.p=[0,z];
        d.look=[0,.56,10.7,9.44];
        await new Promise(done=>{window.__cap=()=>done()});
        counts.push(queue.children[0].count);
      }
      return counts;
    });
    assert.deepEqual(crowdCounts,[132,132,132],'queue vanished before leaving view');
    assert.ok(variation.every(v=>v<.01),'uneven speed on ramp or bend');
    log(game,visible,'fish in view, max belt speed variation',Math.max(...variation));
  });
  await withPreview('icefish-archers','',async page=>{
    await page.evaluate(()=>{
      const d=window.__dbg,g=d.GM.G;
      d.paused=true;g.tray=6;g.food=16;g.raw=22;
    });
    // Straddle the old distance cutoff. Inspect the rendered batches, not just the simulation.
    for(const x of [18.95,19.05,22,25,12]){
      const counts=await page.evaluate(async x=>{
        const d=window.__dbg,g=d.GM.G;
        g.hero.p=[x,-19.8];d.look=d.GM.heroFocus();
        await new Promise(done=>{window.__cap=()=>done()});
        const cam=d.world.camera,point=cam.position.clone(),drawn=new Set();
        const visible=g.shoal.filter(f=>{
          if(f.caught)return false;
          point.set(f.x,0,f.z).project(cam);
          return Math.abs(point.x)<1&&Math.abs(point.y)<1;
        });
        const result={visible:visible.length,steaks:0,translucent:0};
        d.world.scene.traverse(o=>{
          if(o.name==='TUNA • pigment'){
            if(o.material.transparent)result.translucent+=o.count;
            const attr=o.geometry.getAttribute('item');
            for(let j=0;j<o.count;j++)if(attr.getX(j)>0){
              drawn.add(o.instanceMatrix.array[16*j+14]);
            }
          }
          if(o.name==='STEAK • pigment'){
            result.steaks+=o.count;
            if(o.material.transparent)result.translucent+=o.count;
          }
        });
        result.missing=visible.filter(f=>!drawn.has(Math.fround(f.z))).map(f=>f.id);
        return result;
      },x);
      assert.ok(counts.visible>0,'empty river at x='+x);
      assert.deepEqual(counts.missing,[],'river at x='+x);
      assert.equal(counts.steaks,22);
      assert.equal(counts.translucent,0);
    }
    // A logical spawn upstream is insufficient if the mesh stays sunk until mid-river.
    const {inlet}=await import('../games/icefish-archers/src/config.js');
    const heights=await page.evaluate(async source=>{
      const d=window.__dbg,g=d.GM.G;
      const p=g.shoal[0],saved={...p},out=[];
      for(const z of [source,source+2.6,source+5.2,-38,-32]){
        d.look=[-7,0,z,24];
        Object.assign(p,{x:-7,z,caught:false});
        await new Promise(r=>{window.__cap=r});
        const batch=d.world.scene.getObjectByName('TUNA • pigment');
        const data=batch.instanceMatrix.array;
        const i=Array.from({length:batch.count},(_,j)=>16*j).find(j=>data[j+12]===-7&&data[j+14]===Math.fround(z));
        out.push(data[i+13]);
      }
      Object.assign(p,saved);
      return out;
    },inlet);
    assert.ok(heights[0]< -4&&heights[1]>heights[0]&&heights[1]< -1);
    assert.ok(heights.slice(2).every(y=>Math.abs(y)<.05),'fish must surface near the source');
    // Read the actual WebGL pixels. A swimmer and its wake must stay behind the
    // crossbow even at the closest point on the pier. Exclude antialiased edges.
    const overlap=await page.evaluate(async()=>{
      const d=window.__dbg,g=d.GM.G,h=g.hero,{renderer,scene,render}=d.world;
      const gl=renderer.getContext(),w=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
      const leader=scene.getObjectByName('Leader');
      const pixels=show=>{
        leader.visible=show;
        render();
        const data=new Uint8Array(w*height*4);
        gl.readPixels(0,0,w,height,gl.RGBA,gl.UNSIGNED_BYTE,data);
        leader.visible=true;
        return data;
      };
      const next=()=>new Promise(done=>{window.__cap=()=>done()});
      const differs=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60;
      g.aim=true;g.raw=g.food=g.tray=g.fish=0;
      h.p=[.76,-12.3];h.heading=-2.24;h.run=0;h.shotAt=-8;
      d.look=[.08,1.31,-12.6,8.42];
      for(const f of g.shoal)f.caught=true;
      await next();
      const hero=pixels(true),empty=pixels(false),mask=[];
      for(let i=4*w;i<hero.length-4*w;i+=4){
        if(differs(hero,empty,i)&&differs(hero,empty,i-4)&&differs(hero,empty,i+4)&&
           differs(hero,empty,i-4*w)&&differs(hero,empty,i+4*w))mask.push(i);
      }
      const tests=[];
      for(const offset of [-1,0,2]){
        Object.assign(g.shoal[0],{caught:false,big:true,x:-1.82,z:h.p[1]+offset});
        await next();
        const both=pixels(true),fish=pixels(false);
        tests.push({overlap:mask.filter(i=>differs(fish,empty,i)).length,
          covered:mask.filter(i=>differs(both,hero,i)).length});
      }
      return tests;
    });
    for(const p of overlap)assert.ok(p.overlap>1000&&p.covered<p.overlap*.005,JSON.stringify(p));
    log('icefish-archers river and cargo checks passed',overlap);
  });

  // Sample actual gait cycles in the facing frame, independent of camera or route.
  await withPreview('icefish-archers','',async page=>{
    const samples=await page.evaluate(()=>new Promise(resolve=>{
      const d=window.__dbg,g=d.GM.G,h=g.hero,scene=d.world.scene;
      const leader=scene.getObjectByName('Leader'),hood=leader.getObjectByName('HeroHood'),frames=[];
      const bow=leader.getObjectByName('Crossbow').parent,bolt=leader.getObjectByName('NockedBolt');
      // Measure the entire stowed assembly relative to the player, even while turning.
      const inverse=leader.matrixWorld.clone(),local=inverse.clone();
      const backPose=()=>{
        inverse.copy(leader.matrixWorld).invert();
        return bow.children.flatMap(o=>local.multiplyMatrices(inverse,o.matrixWorld).toArray());
      };
      const after=scene.onAfterRender;
      scene.onAfterRender=()=>{
        const {x,y}=hood.position,r=hood.rotation;
        if(g.aim&&!h.run&&g.t>1.95&&g.t<3.5||!g.aim&&h.run>.95){
          const mode=g.aim?'aim':g.fish||g.tray||g.lifting||g.plateFlight?'haul':'run';
          frames.push({mode,t:g.t,x,y,stride:Math.abs(Math.sin(h.phase)),pitch:r.x,yaw:r.y,roll:r.z,
            back:h.motion.aim===0?backPose():null,bolt:bolt.position.z});
        }
        if(g.t>=12){scene.onAfterRender=after;resolve(frames)}
      };
    }));
    const meanY=frames=>frames.reduce((s,p)=>s+p.y,0)/frames.length;
    const mounted=samples.filter(p=>p.back);
    for(const mode of ['run','haul'])assert.ok(mounted.filter(p=>p.mode===mode).length>=6,mode+' stowed samples');
    const baseline=mounted[0].back;
    const drift=Math.max(...mounted.map(p=>Math.max(...p.back.map((x,i)=>Math.abs(x-baseline[i])))));
    assert.ok(drift<1e-6,'stowed crossbow drift '+drift);
    log('icefish-archers stowed crossbow',mounted.length,'samples, max drift',drift);
    for(const mode of ['aim','run','haul']){
      const seq=samples.filter(p=>p.mode===mode);
      assert.ok(seq.length>=6,mode+' head samples');
      const range=k=>Math.max(...seq.map(p=>p[k]))-Math.min(...seq.map(p=>p[k]));
      assert.ok(seq.every(p=>Math.abs(p.pitch+.30)<.06&&Math.abs(p.yaw)<.07&&Math.abs(p.roll)<.04));
      if(mode==='aim'){
        assert.ok(range('bolt')>.1,'nocked bolt no longer draws');
        assert.ok(range('y')>.01&&range('y')<.06,'no steady breathing during volleys');
        for(let i=1;i<seq.length;i++){
          const a=seq[i-1],b=seq[i];
          assert.ok(Math.abs(b.y-a.y)<=.11*(b.t-a.t)+.001,'head kicked with the bow');
        }
      }else{
        const rise=meanY(seq.filter(p=>p.stride>.9))-meanY(seq.filter(p=>p.stride<.4));
        assert.ok(rise>.025&&rise<.12&&range('x')>.04&&range('x')<.12,mode+' head does not follow gait');
      }
      log('icefish-archers',mode,'head travel',range('y').toFixed(3));
    }
  });
}
