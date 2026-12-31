import * as THREE from 'three';
import { crocodile } from './crocodile.js';
import { footfall } from '../../../shared/playable/market.js';
import { prism } from '../../snow-camp/src/quartz.js';
import { L,dist,clamp } from '../../snow-camp/src/config.js';

const {PI,sin,cos}=Math;
const smooth=u=>u*u*(3-2*u);
const ease=(v,a,b)=>smooth(clamp((v-a)/(b-a)));
export function flash(art,g,material,i,t){
  const v=1-ease(t-g.hit[i]-(g.hp[i]?.05:.067),0,.115);
  art.hitMaterial(material,.72*v,true);
}

// 林缘的晶簇用冰湾石英建模，全部摆在通道之外。保留原雪地、雪松投影和冰湖。
function outcrops(scene,crystal){
  const sites=[
    [520,-568,.87],[667,-702,.62],[1090,-1034,1.02],[1312,-144,.66],
    [-342,-932,.88],[-132,-1480,.93],[-1040,73,.78],[-1129,806,.85],
  ];
  const ice=prism(crystal,64,147,[0x4f96e1,0x6fd6fa,0x3da8e8,0x3b8ae0,0x77ecff,0x318acc,0x96ddff,0xd3faff]);
  const color=new THREE.Color();
  const node=new THREE.Object3D();
  const group=new THREE.InstancedMesh(ice,new THREE.MeshBasicMaterial({
    side:THREE.DoubleSide,vertexColors:true
  }),sites.length*5);
  group.name='Glacier quartz';
  const shade=new THREE.InstancedMesh(new THREE.CircleGeometry(1,16).rotateX(-PI/2),
    new THREE.MeshBasicMaterial({transparent:true,opacity:.24,color:0x346caa,depthWrite:false}),sites.length);
  for(const [i,[x,z,scale]]of sites.entries()){
    node.position.set(x,1,z);
    node.rotation.set(0,.23,0);
    node.scale.set(77*scale,1,54*scale);
    node.updateMatrix();
    shade.setMatrixAt(i,node.matrix);
    const row=[[-34,1,.77,.35],[6,-10,1.17,-.09],[38,14,.78,-.46],[-6,30,.51,.28],[-40,24,.39,.56]];
    for(const [k,[u,v,h,angle]]of row.entries()){
      const j=i*row.length+k;
      node.position.set(x+u*scale,-4,z+v*scale);
      node.rotation.set(.08*sin(j*6.7),j*2.4,angle,'ZXY');
      node.scale.setScalar(scale*h*(1+.105*cos(j*3.53)));
      node.updateMatrix();
      group.setMatrixAt(j,node.matrix);
      group.setColorAt(j,k===2||k===3?color.setRGB(1.95,.38,1):color.setRGB(.91,1,1));
    }
  }
  scene.add(shade,group);
}

// 沿用瀑布捞鱼的世界空间飘雪，换成营地的尺寸和斜俯视投影。远近雪片随风轻轻错开。
export function snowfield({scene,camera,canvas},{crystal}){
  outcrops(scene,crystal);
  const count=540,positions=new Float32Array(count*3);
  const seed=x=>{const v=sin(x*97.83+.1)*43758.5453;return v-Math.floor(v);};
  for(let j=0;j<positions.length;j++)positions[j]=seed(j);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const mat=new THREE.ShaderMaterial({
    uniforms:{uT:{value:0},uC:{value:new THREE.Vector2()},uPx:{value:canvas.width/1080}},
    vertexShader:`uniform float uT,uPx;
      uniform vec2 uC;
      varying float opacity;
      void main(){
        vec2 box=vec2(1890.,4320.);
        vec3 seed=position;
        float f=fract(seed.y-uT*(.14+.10*seed.x));
        vec2 p=seed.xz*box+vec2(-uT*29.+sin(uT*1.3+seed.z*25.)*16.,uT*7.);
        p=uC+mod(p-uC+.5*box,box)-.5*box;
        float h=f*570.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p.x,h,p.y+280.,1.);
        float side=smoothstep(.13,.87,length(gl_Position.xy/gl_Position.w));
        opacity=(.35+side*.45)*smoothstep(0.,.13,f)*(1.-smoothstep(.90,1.,f));
        gl_PointSize=(3.5+seed.z*6.)*uPx;
      }`,
    fragmentShader:`varying float opacity;
      void main(){
        float a=1.-smoothstep(.13,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(1.,1.,1.,a*opacity);
      }`,
    transparent:true,depthWrite:false
  });
  const flakes=new THREE.Points(geometry,mat);
  flakes.name='Snowfall';
  flakes.frustumCulled=false;
  flakes.renderOrder=6;
  scene.add(flakes);
  return t=>{
    mat.uniforms.uT.value=t;
    mat.uniforms.uC.value.set(camera.position.x,camera.position.z-camera.position.y);
  };
}

// 紫晶从脊甲的两侧长出，底部埋入背部。每组跟随对应的脊骨摆动。
function iceSpurs(spine,ore){
  const gem=new THREE.MeshPhongMaterial({vertexColors:true,shininess:62,specular:0x836ccb});
  for(const [joint,y,width,size] of [[2,.545,.295,.96],[3,.51,.27,1.13],[4,.425,.23,.87]]){
    for(const s of [-1,1]){
      const shard=new THREE.Mesh(ore,gem);
      shard.rotation.set(-.46,(joint-3)*.24*s,PI/2-.26*s);
      shard.scale.set(.020*size,.021*size,.009*size);
      shard.position.set(s*width,y,0);
      shard.translateY(-6.5*shard.scale.y);
      spine[joint].add(shard);
    }
  }
  return gem;
}

// 复用营地投影的软边。张嘴时吻部投影缩短，脚下的接触影留在地面。
function crocShadow(scene,rig){
  const map=scene.getObjectByName('Guard shadow').material.map;
  const shape=new THREE.PlaneGeometry(1,1).rotateX(-PI/2);
  const group=new THREE.Group();
  scene.add(group);
  function blob(width,len,z,opacity){
    const mesh=new THREE.Mesh(shape,new THREE.MeshBasicMaterial({
      color:0x39478d,map,depthWrite:false,transparent:true,opacity
    }));
    mesh.scale.set(width,1,len);
    mesh.position.z=z;
    group.add(mesh);
    return mesh;
  }
  blob(198,365,-85,.35);
  const snout=blob(161,212,69,.29);
  const tail=blob(82,201,-225,.2);
  const ground=scene.getObjectByName('Guard AO').material.map;
  const contacts=rig.limbs.map(()=>{
    const pad=blob(72,89,0,.47);
    pad.material.map=ground;
    return pad;
  });
  return (scale,open,height)=>{
    const {root,limbs,onSpine}=rig;
    group.visible=root.visible;
    if(!root.visible)return;
    group.position.set(root.position.x,1,root.position.z);
    group.rotation.y=root.rotation.y;
    group.scale.setScalar(scale);
    snout.scale.z=212-35*open;
    snout.material.opacity=.29-.1*open;
    const a=onSpine(5),b=onSpine(11);
    tail.position.set(46*(a.x+b.x),0,43.5*(a.z+b.z));
    tail.rotation.y=Math.atan2(a.x-b.x,a.z-b.z);
    for(let i=0;i<4;i++){
      const leg=limbs[i],p=leg.foot.position;
      const pad=contacts[i];
      pad.material.opacity=.47*(1-ease(height+p.y,.10,.55));
      pad.position.set(92*p.x+3*leg.s,0,87*p.z+11);
    }
  };
}

// 转动时对角迈步，蓄力时抬前脚。足腕以雪面为基准，膝、肘由变形后的髋、肩反算。
function stepCroc(rig,b,height,open,jump){
  const weight=b.bank*(1-.75*open-.69*jump);
  const stride=Math.abs(weight);
  for(const leg of rig.limbs){
    const {s,front}=leg,hip=rig.socket(leg);
    const step=footfall(b.phase,s*(front?1:-1),5.1);
    const ankle=new THREE.Vector3(
      hip.x+s*(.31+.04*step.lift*stride),
      -height+.096+.22*stride*step.lift+(front?.51:.03)*open+.10*jump,
      hip.z+.12+step.z*weight*s/.64+(front?.22:.03)*open);
    const knee=hip.clone().lerp(ankle,.53);
    knee.x+=s*.22;
    knee.y+=.10+.06*step.lift*stride;
    knee.z+=(front?-.22:.24)*(1-.28*open);
    rig.leg(leg,hip,knee,ankle,s*.21,step.pitch*stride-(front?.36:0)*open);
  }
}

export function iceCroc(scene,g,art,ore){
  return landCroc(scene,g,art,spine=>iceSpurs(spine,ore));
}

export function landCroc(scene,g,art,attach){
  const bear=scene.getObjectByName('Polar bear'),arc=scene.getObjectByName('Claw arc');
  const rig=crocodile(),{root,lower,upper,mat,spine}=rig;
  const crest=attach?.(spine);
  const shade=crocShadow(scene,rig);
  scene.add(root);
  art.hitMaterial(mat,0,true);
  if(crest)art.hitMaterial(crest,0,true);
  return t=>{
    root.visible=bear.visible;
    bear.visible=arc.visible=false;
    if(!root.visible){shade();return;}
    const b=g.battles[0],a=b.action;
    const age=a?t-a.impact:1;
    const open=ease(age,-.54,-.215)*(1-ease(age,-.128,.008));
    const jump=ease(age,-.173,.002)*(1-ease(age,.069,.34));
    const target=a?dist(a.aim,L.zones[0].at):228;
    const yaw=b.yaw,breath=sin(t*3.2);
    const scale=bear.scale.x;
    // 沿用首领的转向、击退和倒地。吻端到颌轴长约 153，合颚时抵达红圈。
    // 靠近时先收颈，避免待机时吻部穿进猎人或帮手。出击期间只追踪已锁定的落点。
    const [x,z]=L.zones[0].at;
    let rest=43;
    for(const actor of [g.hero,b.helper]){
      if(!actor)continue;
      const dx=actor.p[0]-x,dz=actor.p[1]-z;
      const across=Math.abs(dx*cos(yaw)-dz*sin(yaw));
      const inFront=ease(dx*sin(yaw)+dz*cos(yaw),0,113)*(1-ease(across,55,121));
      rest=Math.min(rest,43-inFront*Math.max(0,234-Math.hypot(dx,dz)));
    }
    const offset=((rest-13*open)*(1-jump)+(target-160)*jump)*scale;
    const height=.555+.34*open+.05*jump+.019*breath;
    root.position.copy(bear.position);
    root.position.x+=sin(yaw)*offset;
    root.position.z+=cos(yaw)*offset;
    root.position.y+=height*88*scale;
    root.rotation.copy(bear.rotation);
    root.rotation.order='YXZ';
    root.scale.set(92*scale,88*scale,87*scale);
    const look=b.lead*(1-open)*(1-jump);
    upper.rotation.set(-.132-.047*breath-.73*open+.13*jump,look,0,'YXZ');
    lower.rotation.set(.049+.22*open-.031*jump,look,0,'YXZ');
    rig.flex(t*2.9+.3*b.phase,.55+.24*Math.abs(b.bank)-.23*open,.31*open,0,-.69*b.bank);
    stepCroc(rig,b,height,open,jump);
    shade(scale,open,height);
    flash(art,g,mat,0,t);
    if(crest)flash(art,g,crest,0,t);
  };
}
