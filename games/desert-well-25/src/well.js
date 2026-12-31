import * as T from 'three';
import { L,clamp } from '../../snow-camp/src/config.js';
import { batch,noise,tau,instance } from './mesh.js';
import { furnace,tap } from './rules.js';

const {sin,cos,PI}=Math;
const wood=0x874120,dark=0x542c27,gold=0xffad21,turquoise=0x079eab,cream=0xffedba;
const iron=0x362e42,steel=0x535973,brass=0xffb628,copper=0xd4681c;
const [fx,fz]=furnace,[tx,tz]=tap;
const wx=-31,wz=-14;

// 井水从左侧取水管上升。右边的炉膛独立进料，主角和传送带都投到同一炉口。
function masonry(campus){
  const b=batch();
  b.pole(0x8a4533,wx,6,wz,87,90,12,24);
  b.pole(0x8d5335,wx,42,wz,72,77,70,24);
  for(let i=0;i<4;i++){
    const top=i===3,rad=top?73:i===0?76:72;
    for(let j=0;j<16;j++){
      const a=(j+(i%2)*.5)*tau/16;
      const c=top?[0xffebb8,0xffd388,0xffe19d][j%3]:[0xe28c48,0xefac58,0xfaca7e,0xd38543][(i*3+j*7)%4];
      b.box(c,wx+rad*sin(a),19+i*19,wz+rad*cos(a),rad*.39,top?18:16.7,top?27:18,0,a);
    }
  }
  b.pole(0x794024,wx,49,wz,83,83,16,32);
  b.pole(turquoise,wx,49,wz,84,84,10,32);
  for(let j=0;j<16;j++){
    const a=j*tau/16;
    b.box(gold,wx+84*sin(a),49,wz+84*cos(a),10,10,2,0,a,PI/4);
  }
  for(const s of [-1,1]){
    const x=wx+63*s;
    b.box(wood,x,142,-53,14,153,16);
    b.bar(dark,[x,159,-53],[x-36*s,196,-53],5);
    b.box(0xb75d28,x-3,142,-44,4,146,2);
    b.box(gold,x,103,-53,18,15,21);
    b.box(dark,x,189,-53,18,18,23);
    b.box(gold,x,189,-53,18,8,24);
    b.pole(gold,x,225,-57,7,9,13,8);
    b.oval(gold,x,237,-57,7,8,7);
  }
  b.box(wood,wx,204,-53,158,15,18);
  for(let i=0;i<9;i++){
    const c=i%2?cream:0xe43924,x=wx-81+18*i;
    const u=220+9*(Math.abs(i-4)/4)**2,v=220+9*(Math.abs(i-3)/4)**2;
    for(const z of [-24,-86]){
      b.face(c,[x,u,-55],[x+18,v,-55],[x+18,v-21,z],[x,u-21,z]);
      b.face(c,[x,u-21,z],[x+18,v-21,z],[x+18,v-32,z],[x,u-32,z]);
      b.face(c,[x,u-32,z],[x+18,v-32,z],[x+9,(u+v)/2-38,z]);
    }
  }
  b.mesh('Caravan well',campus);
}

// 出水嘴、曲柄、动力传动轴和接瓶台。台面与瓶底同高，喷头正对瓶口。
function machinery(campus){
  const b=batch();
  b.bar(brass,[fx,86,fz],[0,86,42],12);
  b.bar(steel,[2,84,29],[tx,84,9],10);
  b.pole(iron,tx,104,9,20,22,60,14);
  b.pole(turquoise,tx,128,9,18,18,63,14);
  for(const y of [94,143,157])b.pole(brass,tx,y,9,21,21,7,14);
  b.bar(copper,[tx,144,9],[tx,144,31],12);
  b.bar(brass,[tx,144,25],[tx,176,47],12,12,14);
  b.oval(brass,tx,176,47,12,12,12);
  b.bar(brass,[tx,176,47],[tx,176,tz],12,12,14);
  b.oval(brass,tx,176,tz,12,12,12);
  b.pole(brass,tx,165,tz,12,12,22,14);
  b.pole(iron,tx,154,tz,14,14,9,14);
  b.pole(0xffd05b,tx,149,tz,14,12,5,14);
  for(const z of [58,88])b.bar(copper,[tx,176,z],[tx,176,z+6],14,14,14);
  b.pole(iron,tx,6,tz,31,36,12,16);
  b.pole(turquoise,tx,34,tz,22,24,48,16);
  b.pole(iron,tx,57,tz,29,27,10,16);
  b.pole(brass,tx,62,tz,28,30,6,16);
  // 炉膛采用深色金属包边和红色耐火砖。料斗内侧是开放的，火苗从炉口冒出。
  b.pole(iron,fx,8,fz,53,57,16,20);
  b.pole(copper,fx,22,fz,46,51,17,20);
  b.pole(0xa73713,fx,53,fz,44,48,61,20);
  for(const y of [31,76,85])b.pole(y===76?brass:iron,fx,y,fz,49,50,8,20);
  b.pole(steel,fx,97,fz,51,42,22,20);
  b.pole(brass,fx,109,fz,54,54,9,20);
  b.pole(iron,fx,114,fz,46,46,3,20);
  for(let k=0;k<10;k++){
    const a=tau*k/10;
    b.oval(0xffdc64,fx+47*sin(a),104,fz+47*cos(a),4,4,4);
  }
  const grate=new T.Mesh(new T.BoxGeometry(51,35,6),new T.MeshBasicMaterial({color:0x481727}));
  grate.name='Firebox grate';
  grate.position.set(fx-16,53,fz+43);
  grate.rotation.y=-.38;
  campus.add(grate);
  for(let i=-3;i<=3;i++)b.box(iron,fx-18+i*8,53,fz+47+i*3.2,4,36,7,0,-.38);
  b.mesh('Boiler and water pump',campus);

  const w=batch();
  w.add(new T.TorusGeometry(30,5,6,22),0xe54114);
  for(let j=0;j<4;j++)w.box(gold,0,0,0,5,58,5,0,0,j*PI/4);
  w.bar(iron,[0,0,-6],[0,0,7],10);
  w.bar(cream,[0,0,7],[0,0,12],6);
  w.oval(cream,0,26,3,6,6,6);
  const wheel=w.mesh('Pump flywheel',campus);
  wheel.position.set(0,101,58);
  wheel.rotation.y=-.41;
  const p=batch();
  p.pole(steel,0,0,0,8,8,44);
  p.pole(0xd92613,0,23,0,15,15,12,14);
  p.pole(brass,0,30,0,11,11,4,14);
  const piston=p.mesh('Pump piston',campus);
  piston.position.set(tx,159,9);
  return {wheel,piston,grate};
}

﻿// 装瓶时水位从瓶底向上升，离开喷头时才换成有瓶盖的商品模型。
function bottling(campus,bottle){
  const shape=bottle.clone().translate(0,-6.38,0).scale(1,2.14,1).rotateZ(PI/2);
  const level={value:0};
  const glass=new T.Mesh(shape,new T.ShaderMaterial({
    uniforms:{level},side:T.DoubleSide,
    vertexShader:`varying vec3 p;
      void main(){
        p=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec3 p;
      uniform float level;
      void main(){
        if(p.y>19.) discard;
        float v=p.y+24.-level*43.;
        vec3 c=mix(vec3(0.,.43,.98),vec3(.74,.94,1.),smoothstep(-.75,.75,v));
        c+=.27*exp(-abs(v))+.40*exp(-abs(p.x+7.)*.67);
        c*=.85+.2*p.z/14.;
        if(abs(p.y+5.)<5. || p.y>16.) c=vec3(.95,1.,1.);
        gl_FragColor=vec4(c,1.);
      }`
  }));
  glass.name='Bottle under tap';
  glass.position.set(tx,89,tz);
  campus.add(glass);
  const flow=new T.Mesh(new T.CylinderGeometry(5,7,40,10),
    new T.MeshBasicMaterial({color:0x00dfff}));
  flow.position.set(tx,127,tz);
  flow.name='Water jet';
  campus.add(flow);
  const drops=instance(campus,'Filling splash',new T.SphereGeometry(1,6,5),
    new T.MeshBasicMaterial({color:0x8efbff}),13);
  drops.m.frustumCulled=false;
  return (t,u,running)=>{
    glass.visible=running;
    flow.visible=drops.m.visible=running&&u>0;
    if(!running)return;
    level.value=u;
    flow.scale.x=flow.scale.z=.92+.13*sin(t*37);
    for(let j=0;j<13;j++){
      const v=(t*4.3+noise(j))%1,h=4*v*(1-v),r=5+21*v,a=j*2.4;
      const s=(1.7+noise(j+13)*2.5)*h;
      drops.put(j,tx+cos(a)*r,106+h*(11+noise(j+.33)*16)-v*25,tz+sin(a)*r,a,s,s*(1.7-v),s);
    }
    drops.m.instanceMatrix.needsUpdate=true;
  };
}

function fire(campus){
  const coal=new T.Mesh(new T.CircleGeometry(37,18).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xfe730d}));
  coal.name='Firebox mouth';
  coal.position.set(fx,116,fz);
  campus.add(coal);
  // 两层火焰和上升的火星合在同一次绘制中。
  const shape=new T.SphereGeometry(1,8,6);
  const pos=shape.attributes.position;
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),a=1-.48*y;
    pos.setXYZ(i,pos.getX(i)*a+.23*y*y,y,pos.getZ(i)*a);
  }
  const flame=instance(campus,'Meat fuel flames',shape,new T.MeshBasicMaterial(),28);
  flame.m.frustumCulled=false;
  const c=new T.Color();
  for(let j=0;j<28;j++)flame.m.setColorAt(j,c.setHex(j>=20?0xff9c06:j<10?0xff4c05:0xffdf14));
  return (t,f)=>{
    coal.material.color.setRGB(.14+.86*f,.013+.36*f,.003);
    flame.m.visible=f>0;
    if(!f)return;
    for(let j=0;j<20;j++){
      const a=j*tau/10+t*.77,r=j<10?21:12;
      const h=(j<10?24:18)*(1+.41*cos(9*t+j*1.93)+.23*sin(21*t+j))*f;
      flame.put(j,fx+cos(a)*r,116+h*.67,fz+sin(a)*r,a,10*f,h,10*f);
    }
    for(let j=0;j<8;j++){
      const u=(noise(j)+t*1.65)%1,a=j*2.4,s=(1-u)*f*4;
      flame.put(20+j,fx+cos(a)*33,140+76*u,fz+sin(a)*27,a,s,s*1.7,s);
    }
    flame.m.instanceMatrix.needsUpdate=true;
  };
}

function animate(campus,g,bottle){
  const {wheel,piston,grate}=machinery(campus);
  const burn=fire(campus),pour=bottling(campus,bottle);
  const clock={value:0},fill={value:0};
  const pool=new T.Mesh(new T.CircleGeometry(64,40).rotateX(-PI/2),new T.ShaderMaterial({
    uniforms:{clock,fill},
    vertexShader:`varying vec2 p;
      void main(){
        p=position.xz/64.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 p;
      uniform float clock,fill;
      void main(){
        float r=length(p),d=length(p-vec2(-.359,.359));
        float wave=sin(clock*4.+p.x*6.)*.03+sin(clock*2.+p.y*13.)*.016;
        float ring=fract((d+wave)*2.+clock*1.6);
        vec3 c=mix(vec3(.03,.49,.94),vec3(.09,.96,1.),.38+.41*r+wave*2.);
        c*=1.-.5*smoothstep(.82,1.,r);
        c+=vec3(.45,.3,.26)*smoothstep(.88,.98,ring)*(.25+.75*fill);
        c+=.55*smoothstep(.93,.97,r+wave)*smoothstep(.05,.34,p.y);
        gl_FragColor=vec4(c,1.);
      }`
  }));
  pool.name='Well water';
  pool.position.set(wx,78,wz);
  campus.add(pool);
  return t=>{
    clock.value=t;
    const u=g.station.level,running=g.fuel>0;
    const hot=running?1:clamp(1-(t-g.flare)*4);
    fill.value=hot;
    burn(t,hot);
    pour(t,u,g.station.bottling);
    const phase=(g.filled+u)*PI;
    wheel.rotation.z=phase;
    piston.position.y=157+14*Math.pow(sin(phase),2);
    grate.material.color.setRGB(.12+hot*.88,.008+hot*.26,.002);
  };
}

function stalls(scene,shadow){
  const b=batch();
  // 两边分开的布篷，不遮挡排队、交水和收款的位置。
  for(const side of [-1,1]){
    const x=side*256,z=side>0?52:116;
    for(const s of [-1,1]){
      b.pole(wood,x+s*88,57,z,6,6,114);
      b.pole(wood,x+s*88,34,z+117,5,6,68);
      b.oval(gold,x+s*88,120,z,7,10,7);
    }
    for(let j=0;j<7;j++){
      const a=x-98+28*j,c=j%2?cream:side>0?turquoise:0xcf3427;
      b.face(c,[a,116,z],[a+28,116,z],[a+28,62,z+118],[a,62,z+118]);
      b.face(c,[a,116,z],[a+28,116,z],[a+28,64,z-80],[a,64,z-80]);
      b.face(c,[a,62,z+118],[a+28,62,z+118],[a+14,42,z+118]);
    }
    b.box(dark,x,24,z+22,171,46,118);
    b.box(wood,x,52,z+22,180,10,126);
    b.bar(gold,[x-101,115,z],[x+101,115,z],4);
  }
  const tents=b.mesh('Caravan market',scene);
  tents.position.set(165,0,580);
  tents.rotation.y=25*PI/180;
  for(const s of [-1,1]){
    const pos=tents.localToWorld(new T.Vector3(256*s,0,s>0?52:116));
    shadow(pos.x,pos.z,312,273,1);
  }
}

export function well({economy},g,scene,shadow,bottle){
  const {campus}=economy.facilities;
  for(const key of ['Furnace','Furnace / pool of light','Furnace / cast shadow']){
    campus.getObjectByName(key).visible=false;
  }
  shadow(...L.hearth,334,291,2);
  shadow(L.hearth[0]+38,L.hearth[1]-54,284,243,1,-.4);
  masonry(campus);
  stalls(scene,shadow);
  return animate(campus,g,bottle);
}
