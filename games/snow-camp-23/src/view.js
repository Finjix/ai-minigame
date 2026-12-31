import * as THREE from 'three';
import { guard,spear } from '../../bear-fishing/src/cast.js';
import { prism } from '../../snow-camp/src/quartz.js';
import { clamp } from '../../snow-camp/src/config.js';
import { floes,throwTime,iceHits,iceInterval } from './rules.js';

const {PI,sin,cos}=Math;
const smooth=u=>u*u*(3-2*u);
function frozen(scene,crystal){
  const gem=prism(crystal,142,213,[0x0386ea,0x07daff,0x0166fa,0x3cdaff,0x2fabff,0x6bffff,0x048af5,0x8dfaff]);
  const shell=new THREE.Mesh(gem,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.47,
    side:THREE.DoubleSide,depthWrite:false}));
  const rim=new THREE.LineSegments(new THREE.EdgesGeometry(gem,19),
    new THREE.LineBasicMaterial({color:0xd7ffff,transparent:true,opacity:.9,depthWrite:false}));
  shell.add(rim);
  const ice=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  const shards=new THREE.InstancedMesh(gem,ice,16);
  shards.frustumCulled=false;
  const base=new THREE.InstancedMesh(gem,ice,8);
  const stamp=new THREE.Object3D();
  for(let i=0;i<8;i++){
    const a=i*.785;
    stamp.position.set(sin(a)*58,0,cos(a)*58);
    stamp.scale.set(.34,.135+(i%3)*.058,.31);
    stamp.rotation.set(.38,a,.25,'YXZ');
    stamp.updateMatrix();
    base.setMatrixAt(i,stamp.matrix);
  }
  shell.add(base);
  scene.add(shell,shards);
  return (q,t)=>{
    const elapsed=t-q.crack,age=q.life?-1:t-q.freed;
    if(q.life){
      shell.visible=true;
      shell.position.set(q.p[0]+(elapsed<.25?5*sin(elapsed*82)*(1-elapsed*4):0),0,q.p[1]);
      shell.scale.setScalar(1+.065*clamp(1-elapsed*5));
      const damage=(iceHits-q.life)/(iceHits-1);
      shell.material.opacity=elapsed<.135?.78:.46-.12*damage;
      rim.material.opacity=.72+.28*damage;
      rim.material.color.setRGB(.68+.32*damage,1,1);
    }else shell.visible=false;
    shards.visible=elapsed<.59;
    if(!shards.visible)return;
    const n=age<0?4+2*(iceHits-q.life):16;
    shards.count=n;
    for(let i=0;i<n;i++){
      const u=clamp((elapsed-i%4*.017)/.52),a=i*2.4;
      const d=43+u*(67+13*(i%6));
      const y=(1-u)*((i%3)*35+70)+sin(u*PI)*(62+17*(i%5));
      stamp.position.set(q.p[0]+d*sin(a),y,q.p[1]+d*cos(a));
      stamp.rotation.set(a+u*7,a*.6,u*3.6);
      stamp.scale.set(.13,.19+.1*(i%3),.13).multiplyScalar((1-u*u)*(age<0?.45:1));
      stamp.updateMatrix();
      shards.setMatrixAt(i,stamp.matrix);
    }
    shards.instanceMatrix.needsUpdate=true;
  };
}

function spearFlight(scene){
  const dart=spear();
  dart.scale.setScalar(62);
  scene.add(dart);
  return (a,t)=>{
    dart.visible=!!a;
    if(!a)return;
    const u=clamp((t-a.at)/throwTime),dy=a.i===2?-54:8;
    const dx=a.to[0]-a.from[0],dz=a.to[1]-a.from[1];
    dart.position.set(a.from[0]+u*dx,83+dy*u+65*4*u*(1-u),a.from[1]+u*dz);
    dart.rotation.set(-Math.atan2(dy+260*(1-2*u),Math.hypot(dx,dz)),Math.atan2(dx,dz),0,'YXZ');
  };
}

// 使用原冰原的裂纹贴图。倒角、顶面与可行走区域共用中心，边缘略宽于落脚区。
function iceTrail(scene){
  const material=scene.getObjectByName('Ice sheet').material;
  for(const [i,[x,z,r]]of floes.entries()){
    const pos=[],uv=[],colors=[],idx=[];
    const count=11;
    const point=(a,b,h,tint)=>{
      pos.push(a,h,b);
      uv.push(.48+a/740,.52+b/740);
      colors.push(...tint);
    };
    point(0,0,0,[1.1,1.12,1.04]);
    const rings=[[r+4,0,[1.1,1.15,1.07]],[r+15,-.03,[2.34,1.56,1.17]],
      [r+21,-4,[1.42,1.25,1.07]],[r+23,-12,[.29,.71,.9]]];
    for(const [j,[radius,y,tint]]of rings.entries()){
      for(let k=0;k<count;k++){
        const a=k*2*PI/count+i*.84;
        const d=radius*(1+.035*sin(a*3+i));
        point(d*sin(a),d*cos(a),y,tint);
        const p=1+j*count+k,q=1+j*count+(k+1)%count;
        if(!j)idx.push(0,p,q);
        else idx.push(p-count,p,q,q,q-count,p-count);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    const ice=new THREE.Mesh(geo,material);
    ice.position.set(x,.07+i*.08,z);
    scene.add(ice);
  }
}
export function expedition({art,crystal},g,{scene}){
  iceTrail(scene);
  const s=g.rescue;
  // 斜俯视时，北侧的冰柱正好处在原血条高度。救完人再平滑回落。
  const bars=scene.children.filter(o=>o.name==='Health bar');
  function clearIce(i,t){
    const bar=bars[i];
    if(!bar?.visible)return;
    const cells=s.cells.slice(2*i,2*i+2);
    let height=bar.position.y;
    for(const q of cells){
      if(Math.abs(q.p[0]-bar.position.x)>232)continue;
      const top=bar.position.z-q.p[1]+277;
      const k=q.life?1:1-smooth(clamp((t-q.freed-.1)/.36));
      height=Math.max(height,bar.position.y+(top-bar.position.y)*k);
    }
    bar.position.y=height;
  }
  const heroRotor=scene.getObjectByName('Whirling axes');
  const rotor=art.createOrbit();
  scene.add(rotor);
  const poses=s.cells.map(q=>{
    const actor=guard(),ice=frozen(scene,crystal),dart=spearFlight(scene);
    const prop=actor.userData;
    actor.scale.setScalar(62);
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,18).rotateX(-PI/2),
      new THREE.MeshBasicMaterial({color:0x242146,transparent:true,opacity:.27,depthWrite:false}));
    scene.add(actor,shadow);
    return t=>{
      const r=q.ranger,[x,z]=r?.p||q.p;
      const show=Math.abs(x-g.hero.p[0])<1140&&Math.abs(z-g.hero.p[1])<1500;
      actor.visible=shadow.visible=show;
      if(!r||t-q.freed<.9)ice(q,t);
      dart(r?.shot,t);
      if(!show)return;
      const age=r?t-r.joined:0;
      const kick=r?.shot?clamp(1-(t-r.shot.at)/.23):0;
      const jump=sin(PI*clamp(age/.36));
      shadow.position.set(x,2,z);
      shadow.scale.set(r?32:79,1,r?28:65);
      actor.position.set(x,jump*44,z);
      actor.rotation.y=r?.yaw??(q.id%2?-.36:.37);
      prop.ready=r?.ready||0;
      prop.weapon.visible=!!r&&!r.shot;
      prop.motion={speed:r?.pace||0,phase:r?.phase||0,throw:kick,thrust:kick,
        flinch:jump*.5,dip:r?0:.21};
      prop.pose(r?t:q.id,'idle',q.id*.61);
    };
  });
  return t=>{
    clearIce(0,t);
    clearIce(1,t);
    const a=s.swing,age=a?t-a.at:1;
    rotor.visible=age<iceInterval;
    heroRotor.visible=!rotor.visible;
    if(rotor.visible){
      const angle=PI*(.5-smooth(clamp((age-.065)/.32))*2)-a.yaw;
      rotor.position.set(g.hero.p[0],39+19*sin(age*10),g.hero.p[1]);
      rotor.pose({phase:angle,count:1,initial:1,reach:1,charge:.25});
    }
    for(const pose of poses)pose(t);
  };
}
