import * as T3 from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { proto,makeChar,CM } from '../../waterfall-fishing-sushi/src/chars.js';
import { lerp, smooth } from '../../../shared/playable/util.js';
import { scene } from './world.js';
import { G } from './game.js';
import { floorY, CUT_FRAMES } from './config.js';

// V72b cutfish.js 的小刀和挂点，按手腕、中指根和拇指的朝向固定刀面。
function knife(actor,cm) {
  const w=actor.bones.Wrist_R, mid=actor.bones.MiddleFinger1_R, thumb=actor.bones.ThumbFinger1_R;
  const blade=new T3.Shape();
  blade.moveTo(0,0);blade.lineTo(.16,0);blade.lineTo(.16,.006);
  blade.quadraticCurveTo(.12,.022,0,.022);blade.lineTo(0,0);
  const g=new T3.ExtrudeGeometry(blade,{depth:.006,bevelEnabled:false}).translate(.035,-.011,-.003);
  const steel=new T3.MeshPhongMaterial({color:0xc7d1e0,shininess:110});
  const obj=new T3.Group(), wood=new T3.MeshLambertMaterial({color:0x52331f});
  obj.add(new T3.Mesh(g,steel),new T3.Mesh(new T3.BoxGeometry(.07,.018,.016),wood));
  const X=mid.position.clone().normalize(),Z=X.clone().cross(thumb.position).normalize(),Y=Z.clone().cross(X);
  obj.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(X,Y,Z));
  obj.scale.setScalar(1/cm);obj.position.copy(mid.position).multiplyScalar(.55);w.add(obj);
}

function makeRed(c){
  c.obj.traverse(o=>{
    if(!o.isMesh)return;
    o.material=o.material.clone();
    if(!o.material.map)o.material.color.setRGB(.32,.008,.012);
  });
  return c;
}

// 同一帧的冲锋/砸墙动作只做一次蒙皮，每种朝向和位置在实例矩阵上变化。
function army(c) {
  const poses=[],v=new T3.Vector3();
  for(const action of ['run','attack']){
    c.play(action,0);
    const a=c.actions[action];
    for(let j=0;j<5;j++){
      a.time=j*a.getClip().duration/5;c.mixer.update(0);c.obj.updateMatrixWorld(true);
      const byMat=new Map(),parts=[];
      c.obj.traverse(o=>{
        if(!o.isSkinnedMesh)return;
        const g=new T3.BufferGeometry(),pos=o.geometry.attributes.position;
        const xs=new T3.Float32BufferAttribute(new Float32Array(pos.count*3),3);
        for(let k=0;k<pos.count;k++){
          o.getVertexPosition(k,v).applyMatrix4(o.matrixWorld);
          xs.setXYZ(k,v.x,v.y,v.z);
        }
        g.setIndex(o.geometry.index);
        g.setAttribute('position',xs);
        // 模型量化后各分件的 UV 可能分别存成 uint8、uint16 或 float。
        const uv=o.geometry.attributes.uv;
        const out=new T3.Float32BufferAttribute(new Float32Array(pos.count*2),2);
        if(uv)for(let k=0;k<pos.count;k++)out.setXY(k,uv.getX(k),uv.getY(k));
        g.setAttribute('uv',out);
        g.computeVertexNormals();
        const key=o.material.map?.uuid||'red';
        if(!byMat.has(key))byMat.set(key,[o.material,[]]);
        byMat.get(key)[1].push(g);
      });
      for(const [mat,gs] of byMat.values()){
        const m=new T3.InstancedMesh(mergeGeometries(gs),mat,G.mob.length);
        m.frustumCulled=false;m.castShadow=true;m.count=0;scene.add(m);parts.push(m);
      }
      poses.push(parts);
    }
  }
  const obj=new T3.Object3D();
  return t=>{
    for(const parts of poses)for(const m of parts)m.count=0;
    if(!G.unlocked.fence)return;
    const elapsed=t-G.unlocked.fence;
    for(const r of G.mob){
      const dead=t-r.die;
      if(dead>.31&&dead<1.35)continue;
      const k=dead<2.2?1-smooth((dead-1.35)/.85):1-smooth((elapsed-.35-r.phase*1.6)/2);
      let x=r.x+9*k;
      if(x>12.4)continue;
      const run=k>.01;
      obj.position.set(x+(G.unlocked.up300?.36:0),0,r.z);
      obj.rotation.set(0,-Math.PI/2+(r.phase-.5)*.42,dead<.31?-dead*3.8:0);
      obj.scale.setScalar(dead<.31?Math.max(.03,1-dead/.31):1);
      obj.updateMatrix();
      const index=Math.floor((t*(run?8:5.4)+r.phase*5)%5)+(run?0:5);
      for(const m of poses[index])m.setMatrixAt(m.count++,obj.matrix);
    }
    for(const parts of poses)for(const m of parts)if(m.count)m.instanceMatrix.needsUpdate=true;
  };
}

export function actors(models,tex,meta){
  const make=(name,maps,k=1)=>{
    const [cm,minY]=meta.actors[name];
    const c=makeChar(proto(models[name],minY),maps,{scale:k*cm/CM});
    c.play('idle',0);
    return c;
  };
  const hero=make('hero',{hero_lan:tex.hero_lan,'*':tex.hero_body},.9);
  scene.add(hero.obj);
  const sword=models.jian.scene;
  const steel=new T3.MeshPhongMaterial({map:tex.jian,specular:0x908a79,shininess:70});
  sword.traverse(o=>{if(o.isMesh){o.castShadow=true;o.material=steel;}});
  sword.scale.setScalar(.0055/hero.bones.Wrist_R.getWorldScale(new T3.Vector3()).x);
  hero.bones.Wrist_R.add(sword);
  const chefs=G.jobs.map(job=>{
    const c=make('chef',{'*':tex.chef},1.05);
    knife(c,meta.actors.chef[0]);c.obj.position.set(job.p[0],.02,job.p[1]);
    c.face(-Math.PI/2);c.play('cut',0);scene.add(c.obj);
    const fish=c.fish=models.cut.scene.clone();
    const mat=new T3.MeshPhongMaterial({vertexColors:true,shininess:28});
    fish.traverse(o=>{
      if(!o.isMesh)return;
      if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals();
      o.castShadow=true;o.material=mat;
    });
    scene.add(fish);
    return c;
  });
  const red=()=>makeRed(make('red',{red_0:tex.red_0,red_3:tex.red_3,'*':null}));
  const thieves=[red(),red()];
  for(const c of thieves){scene.add(c.obj);c.play('run',0);}
  const drawArmy=army(red());
  const slash=new T3.Mesh(new T3.RingGeometry(.5,1.42,44,1,-1.4,2.62).rotateX(-Math.PI/2),
    new T3.MeshBasicMaterial({color:0xc7faff,transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending}));
  scene.add(slash);
  return (t,dt)=>{
    const h=G.hero,du=t-G.attackAt;
    hero.obj.position.set(h.p[0],floorY(...h.p),h.p[1]);
    hero.face(h.heading);
    // 鱼和餐盒都背在身后。原 fishIdle / fishRun 是手托姿势。
    const run=h.speed>0;
    const name=du<.49&&!run?'attack':run?'run':'idle';
    hero.play(name,.082,run?Math.max(.5,h.speed/3.65):name==='attack'?1.9:1);
    hero.update(dt);
    sword.visible=du<.6;
    slash.visible=du<.28;
    if(slash.visible){
      slash.position.copy(hero.obj.position);slash.position.y=.88;
      slash.rotation.y=G.slash-Math.PI/2+lerp(-.73,.62,du/.28);slash.material.opacity=.58*Math.sin(du/.28*Math.PI);
    }
    chefs.forEach((c,i)=>{
      c.obj.visible=!i||!!G.unlocked.chef;
      const {item,frame,size,spot,pieces}=G.jobs[i];
      const f=c.fish;
      c.obj.position.z=spot[2];
      f.visible=!!item&&frame>=0;
      c.actions.cut.time=f.visible?c.actions.cut.getClip().duration*frame/132:0;
      c.update(0);
      if(!f.visible)return;
      f.position.set(spot[0],spot[1],spot[2]);
      f.scale.setScalar(size);
      // 原版 67–73 帧沿鱼身轴翻面，四块肉分别在离刀帧变为餐盒。
      f.rotation.set(Math.PI*smooth((frame-66)/7),spot[3],0,'YXZ');
      CUT_FRAMES.forEach((_,n)=>{f.getObjectByName('part'+(n+1)).visible=n>=pieces;});
    });
    thieves.forEach((c,i)=>{
      const f=G.raid?.[i];c.obj.visible=!!f;
      if(!f)return;
      c.obj.position.set(f.p[0],.02,f.p[1]);
      c.face(t<f.due? -Math.PI/2:t-G.attackAt<1?Math.atan2(h.p[0]-f.p[0],h.p[1]-f.p[1]):Math.PI,Math.min(1,dt*12));
      c.play(!f.hp?'die':t-f.hit<.23?'hit':t<f.due?'run':t-G.attackAt<1?'attack':'pick',.09,!f.hp?2.8:1.3);
      c.update(dt);
      c.obj.scale.setScalar(f.hp?1:1-smooth((t-f.die-.29)/.32));
      c.obj.traverse(o=>{if(o.isMesh)o.material.emissive.setScalar(.65*Math.max(0,1-(t-f.hit)/.14));});
    });
    drawArmy(t);
  };
}
