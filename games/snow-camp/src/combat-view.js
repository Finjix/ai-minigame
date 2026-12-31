import * as THREE from 'three';
import { targetRing } from '../../waterfall-fishing-sushi/src/fx.js';
import { spray } from '../../bear-fishing/src/net.js';
import { L,clamp,dist } from './config.js';
import { finishMammoth, frontier, rigBeast } from './wildlife.js';
import { finishBear } from './bear.js';

const {sin,cos,PI}=Math;
function ease(t,lo,hi) {
  const k=clamp((t-lo)/(hi-lo));
  return k*k*(3-2*k);
}
const pulse=(t,start,top,end)=>ease(t,start,top)*(1-ease(t,top,end));

// 角色阴影留在地上。受击叠在步态和持物动作之后，移动中也有仰身、抬手和落地收势。
export function reaction(hero,h) {
  const {rig,arms,head}=hero.parts;
  const surfaces=new Set();
  rig.traverse(o=>{if(o.isMesh&&o.material.emissive)surfaces.add(o.material);});
  return t=>{
    const age=t-h.hurtAt;
    const force=pulse(age,-.024,.056,.236)-.27*pulse(age,.185,.258,.373);
    const flash=1-ease(age,.056,.185)+.47*pulse(age,.17,.221,.307);
    const [dx,dz]=h.push||[0,0], c=cos(h.heading),s=sin(h.heading);
    rig.position.y=h.jolt;
    rig.rotation.x=.43*force*(dx*s+dz*c);
    rig.rotation.z=-.46*force*(dx*c-dz*s);
    if(force) {
      head.rotation.x-=.29*force;
      for(let k=0;k<2;k++){
        arms[k].rotation.z+=(2*k-1)*.95*force;
        arms[k].rotation.x-=.63*force;
      }
    }
    for(const mat of surfaces)mat.emissive.setRGB(1.8*flash,.049*flash,.025*flash);
  };
}

// 复用现有目标圈，外缘对齐判定半径。内圈的扩张只显示出手进度。
function warning(scene) {
  const ring=targetRing.clone();
  ring.name='Strike footprint';
  ring.material=targetRing.material.clone();
  ring.material.uniforms.uC.value.setHex(0xf82713);
  ring.renderOrder=7;
  const fill=ring.clone();
  fill.material=ring.material.clone();
  fill.material.uniforms.uC.value.setHex(0xff631d);
  scene.add(ring,fill);
  return (a,t)=>{
    ring.visible=fill.visible=!!a && t<a.impact+.12;
    if(!ring.visible)return;
    const progress=clamp((t-a.start)/(a.impact-a.start)), decay=1-ease(t-a.impact,0,.12);
    ring.position.set(a.aim[0],6,a.aim[1]);
    fill.position.copy(ring.position);
    ring.scale.setScalar(a.radius/.92);
    fill.scale.setScalar(a.radius*(.15+.76*progress));
    ring.material.uniforms.uT.value=.34+progress*.22;
    fill.material.uniforms.uT.value=progress*1.36;
    ring.material.uniforms.uA.value=decay;
    fill.material.uniforms.uA.value=(.62+.36*progress)*decay;
  };
}

// 每个猎场各有一组预警和击地效果，主角跨区时不会覆盖另一场战斗。
function effects(scene,i) {
  const snow=new THREE.Group(), droplets=spray(snow), warn=warning(scene);
  scene.add(snow);
  return (a,t,fall)=>{
    warn(a,t);
    const age=a?t-a.impact:fall;
    snow.visible=age>-.025 && age<.39;
    if(!snow.visible)return;
    const p=a?a.aim:L.zones[i].at;
    snow.position.set(p[0],3,p[1]);
    snow.scale.setScalar(a?[61,88,119,95][i]:163);
    droplets(.47+(age+.025)*2.09);
  };
}

// 对角的两足轮流离地，内外侧前后错步。角速度归零时逐渐落回原来的站姿。
function footwork(legs,phase,bank) {
  for(const {bone,pivot,front,s} of legs){
    const leg=bone||pivot, side=front?1:-1;
    const step=side*s*Math.sin(phase);
    const up=Math.max(0,step)*Math.abs(bank);
    if(pivot)leg.position.y=104;
    leg.position.y+=up*(pivot?14:12);
    leg.rotation.z+=.19*side*bank*step;
    leg.rotation.x+=.14*s*bank*step;
  }
}

// 白熊的脚沿身体旋转的切线交替错步，脚掌朝下。支撑期逆着转向挪动，
// 摆动期才离地跟上。只让头和肩膀参与小角度的追视。
function bearSteps(legs,phase,weight){
  const stride=.75*phase,step=sin(stride),lift=cos(stride);
  for(const {bone,front,s} of legs){
    const side=front?s:-s;
    const turn=-.087*side*weight*step;
    const up=Math.max(0,-side*lift);
    bone.position.x+=turn*(front?80:-78);
    bone.position.z-=turn*s*(front?48:45);
    bone.rotation.y+=turn;
    bone.position.y+=up*up*Math.abs(weight)*(front?10:7);
  }
}

// 原网格越靠近尾端，摆幅越大。转弯时尾部滞后，直游时继续小幅摆尾。
function bendTail(fin) {
  const flex={value:new THREE.Vector2()};
  fin.material.onBeforeCompile=shader=>{
    shader.uniforms.tailFlex=flex;
    shader.vertexShader='uniform vec2 tailFlex;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float back = smoothstep(42.,420.,-position.z);
      transformed.x += back * (tailFlex.y + 31. * sin(tailFlex.x - back * 2.1));
      transformed.z += back * back * abs(tailFlex.y) * .12;
    `);
  };
  return (t,bank)=>flex.value.set(t*6.3,bank*86);
}

// 西区模型的 pose 不接收 hit。复用白熊的闪白着色器，排除投影，并保留每种材质的底色。
function bindHit(model,art) {
  const surfaces=new Set();
  model.traverse(o=>{
    if(o.isMesh && o.material.vertexColors && !o.material.transparent)surfaces.add(o.material);
  });
  const flash=amount=>{
    for(const material of surfaces)art.hitMaterial(material,amount,true);
  };
  flash(0);
  return flash;
}

export function createWildlife({art,landscape,bearFur,mammothFur},g,scene,camera,inView) {
  const animals=[finishBear(art.createBear({fit:false}),bearFur),finishMammoth(art.createMammoth({fit:false,ridges:true}),mammothFur)];
  const {fish,dragon,root}=frontier(art);
  animals.push(fish,dragon);
  landscape.lake.bindWake(fish);
  const shade=fish.getObjectByName('Blue depth');
  if(shade)landscape.lake.clipShadow(shade);
  const roots=animals[1].parts.sockets.map(p=>p.position.clone());
  const bars=animals.map((_,i)=>art.createHealthBar({width:i===1?265:240}));
  const [support,paw]=animals[0].parts.paws.filter(p=>p.front).map(p=>p.bone);
  const shoulder=animals[0].getObjectByName('Rise');
  const fin=fish.getObjectByName('Cephalofoil');
  const tail=bendTail(fin),poseBeast=rigBeast(dragon);
  // 先安装摆尾，再包装材质，避免覆盖摆尾的顶点着色器。
  const flashFish=bindHit(fish,art),flashBeast=bindHit(dragon,art);
  const claw=art.createClawSweep(), fx=animals.map((_,i)=>effects(scene,i));
  scene.add(root,animals[0],animals[1],claw,...bars);
  // 45° 相机下，同屏高度取决于 y-z。跟随原网格的高点，避免转身后血条盖住头、鳍和背刺。
  const top=new THREE.Vector3();
  const helmet=dragon.getObjectByName('Helmet');
  const landmarks=[
    [[animals[0].parts.neck,0,29,105],[paw,0,0,99]],
    [[animals[1].parts.skull.base,0,264,175],...animals[1].parts.sockets.map((joint,i)=>[joint.children[0],i?87:-87,60,314])],
    [[fin,0,201,-201],[fin,0,155,-460],[fin,-148,78,94],[fin,148,71,40]],
    [[helmet,0,55,114],[helmet,51,59,85],[helmet,-51,59,85],[dragon.getObjectByName('Crystal ridge'),40,210,117]]
  ];
  return t=>{
    claw.visible=false;
    for(const [i,model] of animals.entries()){
      const {at:[x,z],height,wind,life}=L.zones[i];
      const {action:a,yaw:yawNow,lead,bank,phase,deadAt,cut}=g.battles[i];
      const fall=deadAt===null?Infinity:t-deadAt;
      const bar=bars[i];
      const visible=inView(x,112,z,.84);
      model.visible=visible && (deadAt===null || fall<.39);
      fx[i](visible?a:null,t,visible?fall:Infinity);
      if(!model.visible){bar.visible=false;continue;}
      const active=!!a,age=active?t-a.impact:1;
      // 敌人先回弹，避免加长斧刃停顿时也延长全身闪白。
      const release=t-g.hit[i]-(cut?.kill?.067:.05);
      const hit=1-ease(release,0,.115);
      // 转向、压低重心、蓄力、快速伸展、回弹分开采样。动作相位与实际命中共用时钟。
      const track=ease(age,-wind,-.18)*(1-ease(age,.105,.4));
      const lift=ease(age,-wind+.04,-.19)*(1-ease(age,-.158,.01));
      const strike=pulse(age,-.145,.003,.289);
      const follow=pulse(age,-.008,.09,.35);
      const brace=pulse(age,-wind,-wind+.085,-.20);
      const idle=1-track;
      const angle=active?Math.atan2(a.dir[0],a.dir[1]):yawNow;
      const weight=bank*(1-.82*lift-.7*strike);
      const reach=active?dist([x,z],a.aim):0;
      const run=clamp((reach-170)/100);
      const impact=hit*(1-.75*track);
      let forward=-11*lift+(24+run*26)*strike;
      if(i===0)forward=-14*lift+(19*run-13)*strike;
      if(i===1)forward*=.54;
      if(i===2)forward=-38*lift+(55+run*54)*strike+idle*21*sin(t*2.9);
      model.position.set(x+sin(yawNow)*forward,0,z+cos(yawNow)*forward);
      // 冲击来自实际出手的一侧。反击时减弱位移，让落爪仍能对准红圈。
      if(cut && release<.17){
        const kick=(hit-.14*pulse(release,.075,.118,.17))*(i===1?8:11)*(1-.68*strike);
        model.position.x+=kick*cos(cut.angle);
        model.position.z+=kick*sin(cut.angle);
      }
      model.rotation.y=yawNow;
      if(i===0){
        const cast=ease(age,-.23,-.005)*(1-ease(age,.057,.325));
        const sweep=ease(age,-.038,.067)*(1-ease(age,.087,.276));
        const coil=pulse(age,-.29,-.107,-.008);
        model.pose({time:t,hit:.7*impact,
          phase:t*5.5,walk:.28*brace+.21*follow,
          bend:-.37*lift-.12*follow,
          swipe:-.93*lift+1.2*strike,
          lift:.23*impact+.43*lift, nod:.46*impact+.24*follow+.3*brace,
          tuck:.73*lift,rise:.76*lift+.13*brace,reach:.32*strike});
        bearSteps(model.parts.paws,phase,weight);
        const neck=model.parts.neck;
        neck.position.set(-6*cast,85+9*cast,110);
        neck.rotation.x-=.14*cast;
        neck.rotation.y+=lead-.2*strike+.032*idle*sin(t*2.2);
        shoulder.rotation.y+=.15*lead-.24*lift-.104*sweep;
        shoulder.rotation.z=.12*lift-.055*strike-.031*weight;
        model.parts.stance.position.x=3.2*weight;
        // 抬肩、向外亮爪、前拍、掠过中线后收肘。另一前足先落地支撑身体。
        support.rotation.x+=.03*cast-.42*lift;
        support.rotation.z+=.095*cast;
        support.position.z+=13*cast;
        paw.position.x+=9*cast+8*sweep;
        paw.rotation.x=(paw.rotation.x-1.13*lift)*(1-cast)-cast*(.22*coil+.03*sweep);
        paw.rotation.y=(paw.rotation.y+.53*lift)*(1-cast)+cast*(.43*lift+.36*coil-.065*strike-.37*sweep);
        paw.rotation.z=(paw.rotation.z+.53*lift)*(1-cast)+.16*coil;
        model.parts.blendCoat(cast*(.27+.73*clamp((reach-125)/112)));
        if(age>=-.095 && age<.185){
          claw.position.set(x,0,z);
          claw.rotation.y=angle+PI/2;
          // 弧光沿挥爪的正侧向负侧划过，末端随腕落下。
          claw.scale.set((reach+27)/237,1.03-.57*ease(age,-.076,.033),-.52);
          claw.pose((age+.095)/.28);
        }
      }else if(i===1){
        model.pose({time:t,hit:.68*impact,phase:t*4.4,walk:.14*idle+.41*brace+.32*follow,
          swish:.24*idle*sin(t*3.4)+.31*lift-.24*strike,
          sway:.87*idle*sin(t*2)-.67*lift+.79*follow,turn:-lift+strike,
          raise:.86*lift+.07*brace+.075*follow,
          roar:.29*impact+.5*lift+.14*follow,fold:.64*strike,droop:.18*follow});
        const {skull,trunk,tip,legs,rise,sockets}=model.parts;
        // 原正片按侧拍轮廓扭过象牙。挺起时固定牙根，象牙随头整体抬起。
        for(let j=0;j<2;j++){
          sockets[j].position.copy(roots[j]);
          const side=j?1:-1;
          sockets[j].rotation.set(-.12*lift,side*.036,side*.084);
        }
        footwork(legs,phase,weight);
        rise.pivot.rotation.z=-.053*weight;
        skull.pivot.rotation.y+=.84*lead;
        trunk.pivot.rotation.z+=.09*weight+.09+.053*lift;
        tip.pivot.rotation.z+=.17*weight;
      }else if(i===2){
        model.rotation.y+=.085*idle*sin(t*2.5)-.30*lift+.18*follow;
        model.pose({time:t,swim:sin(t*3.7)+1.5*lift-1.2*follow});
        fin.position.y+=27*strike-12*lift;
        fin.rotation.x=-.27*pulse(age,-.2,-.037,.036)+.17*follow;
        fin.rotation.z+=.2*lift-.14*strike-.26*weight;
        fin.rotation.y+=.45*lead;
        tail(t,bank);
        flashFish(.72*hit);
      }else{
        model.rotation.y+=.065*idle*sin(t*2.7)-.14*lift+.19*follow;
        const guard=clamp(lift+.31*impact+.13*idle*(1+sin(t*3.6)));
        model.pose({time:t,guard});
        poseBeast(guard,lift,brace,strike,follow,phase,weight,lead);
        flashBeast(.72*hit);
      }
      if(deadAt!==null){
        // 先失衡倾倒，再随爆出的原料一起散开。红圈、血条和攻击在最后一斧即停止。
        bar.visible=false;
        const sink=ease(fall,.082,.39), tip=ease(fall,0,.31);
        model.rotation.order='YXZ';
        model.rotation.z=.93*tip;
        model.rotation.x=-.3*tip;
        model.position.y=22*pulse(fall,0,.086,.27)-63*sink;
        model.scale.setScalar((1+.085*pulse(fall,0,.05,.165))*(1-sink));
        continue;
      }
      bar.position.copy(model.position);
      bar.position.y=height+46*lift;
      bar.visible=active||g.enemy===i || t-g.hit[i]<1.2;
      if(bar.visible){
        for(const [node,px,py,pz] of landmarks[i]){
          node.localToWorld(top.set(px,py,pz));
          const gap=i===3?79:i===2&&pz===-460?93:59;
          // 尾巴侧向摆动时远离血条，逐渐取消它对高度的影响。
          const side=i===2?clamp((Math.abs(top.x-bar.position.x)-166)/100):0;
          const y=top.y+bar.position.z-top.z+gap;
          bar.position.y+=Math.max(0,y-bar.position.y)*(1-side);
        }
        bar.pose(g.hp[i]/life,camera);
      }
    }
  };
}
