// 复用 22 的资源，从现有工程烘焙 24 的矿具和 25 的水囊、月牙刃。无需外部素材或浏览器。
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { inflateRawSync, deflateRawSync } from 'node:zlib';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
import sharp from 'sharp';

const root=fileURLToPath(new URL('../../',import.meta.url));
const assets=game=>root+game+'/minigame/assets/';
const src=assets('snow-camp');
const path=n=>assets(n===25?'desert-well-25':'snow-camp-'+n);
const selected=process.argv.slice(2).map(Number);
if(selected.some(n=>![23,24,25].includes(n)))throw Error("仅支持试玩 23、24、25");
const want=n=>!selected.length||selected.includes(n);
for(const n of [23,24,25])if(want(n)){
  fs.cpSync(src,path(n),{recursive:true,filter:file=>{
    // 保留各自的配乐及其循环区间。
    if (/[\\/]audio[\\/](bgm\.mp3|audio\.json)$/.test(file)) return false;
    return !file.endsWith('cover.jpg')||!fs.existsSync(path(n)+'ui/cover.jpg');
  }});
}
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const vec=(...p)=>new THREE.Vector3(...p);
const color=c=>new THREE.Color(c);
const shape=()=>({p:[],n:[],c:[],idx:[]});

async function readModel(game,id,dimensions,tones){
  const doc=await io.read(assets(game)+'models/'+id+'.glb');
  const data=shape(),bounds=new THREE.Box3();
  for(const node of doc.getRoot().listNodes()){
    if(!node.getMesh())continue;
    const matrix=new THREE.Matrix4().fromArray(node.getWorldMatrix());
    const normal=new THREE.Matrix3().getNormalMatrix(matrix);
    for(const part of node.getMesh().listPrimitives()){
      const pos=part.getAttribute('POSITION'),norm=part.getAttribute('NORMAL'),tint=part.getAttribute('COLOR_0');
      // 以握把末端分界，移除整个旧锤头及顶盖。
      if(id==='hammer'){
        const center=vec(...pos.getMinNormalized([])).lerp(vec(...pos.getMaxNormalized([])),.5);
        if(center.applyMatrix4(matrix).x>.97)continue;
      }
      const offset=data.p.length;
      for(let i=0;i<pos.getCount();i++){
        const p=vec(...pos.getElement(i,[])).applyMatrix4(matrix);
        bounds.expandByPoint(p);
        data.p.push(p);
        data.n.push(vec(...norm.getElement(i,[])).applyNormalMatrix(normal));
        const rgb=tint?tint.getElement(i,[]):part.getMaterial().getBaseColorFactor();
        data.c.push(tones(node.getName(),new THREE.Color().fromArray(rgb),p));
      }
      for(const index of part.getIndices()?.getArray()??Array.from({length:pos.getCount()},(_,i)=>i))
        data.idx.push(index+offset);
    }
  }
  const size=bounds.getSize(vec()),origin=bounds.getCenter(vec());
  const scale=vec(...dimensions).divide(size);
  if(id==='gold')origin.y=bounds.min.y;
  if(id==='hammer')origin.x=bounds.min.x;
  data.p.forEach(p=>p.sub(origin).multiply(scale));
  data.n.forEach(n=>n.divide(scale).normalize());
  return data;
}

// 取营地冰湾现成的七面石英，沿长轴放倒，压到与原料堆层距一致。
function ore(){
  const bin=inflateRawSync(fs.readFileSync(src+'camp.bin'));
  const table=JSON.parse(bin.toString('utf8',4,4+bin.readUInt32LE(0)));
  const {rows}=table['landscape/crystals.json'][0],data=shape();
  const ring=rows.map((row,k)=>{
    const pts=row.map(([x,,z])=>vec(0,x,z));
    const center=pts.reduce((s,p)=>s.add(p),vec()).divideScalar(pts.length);
    return pts.map(p=>{
      const a=Math.atan2(p.z-center.z,p.y-center.y);
      const w=[.72,1,.92][k];
      return vec([-22,-8,13][k],6.5+6.4*w*Math.cos(a),18*w*Math.sin(a));
    });
  });
  const tones=[0x9955ee,0x6525cd,0x8327f0,0xce6bff,0xf6b9ff,0xa362fe,0x7333e6];
  const face=(a,b,c,hex,gain)=>{
    const normal=vec().subVectors(b,a).cross(vec().subVectors(c,a)).normalize();
    if(normal.dot(a.clone().add(b).add(c).divideScalar(3).sub(vec(0,6.5,0)))<0){
      [a,b]=[b,a];normal.negate();
    }
    for(const p of [a,b,c]){
      data.idx.push(data.p.length);data.p.push(p);data.n.push(normal);
      data.c.push(color(hex).multiplyScalar(gain));
    }
  };
  for(let i=0;i<7;i++){
    const j=(i+1)%7;
    for(let k=0;k<2;k++){
      const a=ring[k],b=ring[k+1];
      face(a[i],a[j],b[j],tones[i],k?.94:1.02);
      face(a[i],b[j],b[i],tones[i],k?1.1:.68);
    }
    face(ring[0][i],ring[0][j],vec(-26,6.5,0),tones[(i+1)%7],.92);
    face(ring[2][i],ring[2][j],vec(26,6.5,1),tones[(i+6)%7],1.12);
  }
  return data;
}
// 保留冰钓工具的握把、尾帽和两道金属箍，宽锤头改成中厚、两端收尖的弧形镐刃。
async function pickaxe(){
  const data=await readModel('icefish-tanghulu','hammer',[100,16,16],(_,c,p)=>{
    if(p.x<.344)return color(0x4a3240);
    if(p.x>.94)return color(0xffb537);
    return c;
  });
  const face=(a,b,c,d,hex)=>{
    const normal=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    const base=data.p.length;
    for(const p of [a,b,c,d]){
      data.p.push(p);data.n.push(normal);data.c.push(color(hex));
    }
    data.idx.push(base,base+1,base+2,base,base+2,base+3);
  };
  // 八边截面，受光面和刃口用不同的钢色，木柄两侧留出包边。
  function loft(rows,tones,alongX=false){
    let prev;
    for(const [z,x,w,h] of rows){
      const ring=[[1,-.47],[1,.47],[.65,1],[-.65,1],[-1,.47],[-1,-.47],[-.65,-1],[.65,-1]]
        .map(([a,b])=>alongX?vec(z,h*b,-w*a):vec(x+w*a,h*b,z));
      if(prev)for(let i=0;i<8;i++){
        const j=(i+1)%8;
        face(prev[i],prev[j],ring[j],ring[i],tones[i]);
      }
      prev=ring;
    }
  }
  const brass=[0x8b4619,0xffc441,0xff9f1c,0xffdc75,0xad591d,0x9d5b13,0x743722,0xb56525];
  const steel=[0x283855,0xe7faff,0x8299b4,0x465979,0x24324c,0x516781,0x344159,0x93b7dd];
  const edge=[0x9dd6ff,0xffffff,0xc5eaff,0x86b9e3,0x415578,0x637f9b,0x34455d,0x8cc6ef];
  loft([[-67,76,.1,.1],[-52,90,6,4]],edge);
  loft([[-52,90,6,4],[-39,98,8,6],[-24,104,10,8],[-10,107,12,10],
    [10,107,12,10],[24,104,10,8],[39,98,8,6],[52,90,6,4]],steel);
  loft([[52,90,6,4],[67,76,.1,.1]],edge);
  loft([[90,0,9,9],[94,0,13,13],[116,0,13,13],[121,0,10,10],[121,0,0,0]],steel,true);
  loft([[94,0,13.5,13.5],[98,0,14,14],[112,0,14,14],[116,0,13.5,13.5]],brass,true);
  loft([[121,0,8,8],[124,0,7,7],[124,0,0,0]],brass,true);
  return data;
}

function pack(n,items){
  const blocks=[];
  for(const {p,c,idx,n:norm} of items){
    const buf=Buffer.alloc(4+p.length*12+idx.length*2);
    buf.writeUInt16LE(p.length);buf.writeUInt16LE(idx.length,2);
    for(let i=0;i<p.length;i++){
      const v=p[i].toArray(),a=norm[i].toArray(),rgb=c[i].toArray();
      const start=4+12*i;
      for(let j=0;j<3;j++){
        buf.writeInt16LE(Math.round(v[j]*256),start+2*j);
        buf.writeInt8(Math.round(a[j]*127),start+6+j);
        buf[start+9+j]=Math.round(255*Math.min(1,Math.sqrt(rgb[j])));
      }
    }
    idx.forEach((index,k)=>buf.writeUInt16LE(index,4+p.length*12+k*2));
    blocks.push(buf);
  }
  const bytes=deflateRawSync(Buffer.concat(blocks),{level:9});
  fs.writeFileSync(path(n)+'trade.bin',bytes);
  console.log(n,'trade.bin',bytes.length);
}

// 对实物网格做正交投影，生成地贴和订单中的同款物件。带深度，背面不覆盖正面。
async function icon(data,angle,tilt,outline,flat=false){
  const matrix=new THREE.Euler(tilt,angle,0,'XYZ');
  const pts=data.p.map(p=>p.clone().applyEuler(matrix));
  const box=new THREE.Box3().setFromPoints(pts),size=box.getSize(vec()),center=box.getCenter(vec());
  const res=360,scale=(res-36)/Math.max(size.x,size.y);
  pts.forEach(p=>{p.sub(center).multiplyScalar(scale);p.x+=res/2;p.y=res/2-p.y;});
  const pixels=Buffer.alloc(res*res*4),depth=new Float32Array(res*res).fill(-Infinity);
  const illumination=vec(-.38,.83,.57).normalize();
  const colors=data.c.map((c,i)=>c.clone().multiplyScalar(.62+.62*Math.max(0,
    data.n[i].clone().applyEuler(matrix).dot(illumination))).convertLinearToSRGB().toArray());
  for(let k=0;k<data.idx.length;k+=3){
    const ids=data.idx.slice(k,k+3),[a,b,c]=ids.map(i=>pts[i]);
    const [ca,cb,cc]=ids.map(i=>colors[i]);
    const d=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
    if(Math.abs(d)<1e-6)continue;
    for(let y=Math.floor(Math.min(a.y,b.y,c.y));y<=Math.max(a.y,b.y,c.y);y++){
      for(let x=Math.floor(Math.min(a.x,b.x,c.x));x<=Math.max(a.x,b.x,c.x);x++){
        const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/d;
        const v=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/d,w=1-u-v;
        if(Math.min(u,v,w)<-1e-5)continue;
        const z=a.z*u+b.z*v+c.z*w,i=x+y*res;
        if(depth[i]>=z)continue;
        depth[i]=z;
        for(let j=0;j<3;j++)pixels[4*i+j]=flat?255:Math.min(255,Math.round(255*(ca[j]*u+cb[j]*v+cc[j]*w)));
        pixels[4*i+3]=255;
      }
    }
  }
  const buffer=Buffer.from(pixels);
  for(let i=0;i<depth.length;i++)if(pixels[4*i+3]){
    for(let y=-outline;y<=outline;y++)for(let x=-outline;x<=outline;x++){
      const j=i+x+y*res;
      if(x*x+y*y<=outline*outline&&!pixels[4*j+3])buffer.writeUInt32BE(flat?0x372131c0:0x421f2bff,4*j);
    }
  }
  return sharp(buffer,{raw:{width:res,height:res,channels:4}}).trim({threshold:3}).png().toBuffer();
}
const fit=(a,width,height)=>sharp(a).resize(width,height,{fit:'contain',background:'#0000'}).png().toBuffer();
async function orders(n,art){
  const input=await fit(art,60,48);
  for(const file of ['order','part','pair','last']){
    const {data,info}=await sharp(src+'ui/'+file+'.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true});
    // 保留原气泡、进度、数字和尖角，只清掉商品所在区域。
    const {width,height}=info;
    for(let y=4;y<66;y++)for(let x=13;x<92;x++){
      if(Math.hypot(x-52,y-51)>45.8)continue;
      const i=(y*width+x)*4;
      const green=file==='last'||(file==='part'||file==='pair')&&y>=49;
      data.writeUInt32BE(green?0x29f91cff:0xfaf9f5ff,i);
    }
    await sharp(data,{raw:{width,height,channels:4}}).composite([{input,left:22,top:12}])
      .webp({quality:91}).toFile(path(n)+'ui/'+file+'.webp');
  }
}
async function stamp(n,file,art){
  await sharp({create:{width:192,height:192,channels:3,background:'#564b42'}})
    .composite([{input:await fit(art,172,150),left:10,top:21}])
    .webp({quality:94}).toFile(path(n)+'economy/'+file+'Mark.webp');
}
async function equipment(n,art,staff){
  for(const name of ['axe','axe2','pad-axe','pad-axe2','worker','pad-worker','pad-worker2']){
    const plate=name.startsWith('pad');
    const {data,info}=await sharp(src+'ui/'+name+'.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const {width,height}=info;
    const recruit=name.includes('worker');
    const clean=plate?data.readUInt32BE((126*width+62)*4):0;
    const old=Buffer.from(data);
    for(let y=plate?46:0;y<(plate?162:height);y++)for(let x=plate?56:0;x<(plate?181:212);x++){
      if(recruit){
        // 用原工装右肩补齐工具后面的左肩，保留工帽与加号。
        const u=x/width,v=y/height,cx=plate?.50:.481;
        if(u>.64||v<(plate?.236:.156)||v>(plate?.60:.63))continue;
        if(v>(plate?.41:.40)){
          if(v<(plate?.563:.577) && u>cx-.164){
            const sample=Math.round(width*(cx+Math.min(.17,Math.abs(cx-u))));
            const paint=old.readUInt32BE((width*y+sample)*4);
            data.writeUInt32BE(Math.abs(cx-u)<.093 && v>.422?0xfffefeef:paint,4*(y*width+x));
          }else if(u>cx-.16 && v<(plate?.569:.582))continue;
          else if(u>.62 || u<.31)continue;
          else data.writeUInt32BE(clean,4*(y*width+x));
          continue;
        }
        if(plate?x>105:x>108)continue;
      }else if(x>(plate?144:172)&&y<(plate?101:108))continue;
      data.writeUInt32BE(clean,4*(x+width*y));
    }
    const s=recruit?(plate?80:119):plate?103:154;
    await sharp(data,{raw:{width,height,channels:4}}).composite([{input:await fit(recruit?staff:art,s,s),left:recruit?(plate?58:37):plate?57:42,top:recruit?(plate?72:62):plate?46:28}])
      .webp({quality:93}).toFile(path(n)+'ui/'+name+'.webp');
  }
}

if(want(25)){
  const {bottle,blade}=await import('../../desert-well-25/tools/kits.mjs');
  const full=bottle(),crescent=blade();
  // 直接沿用 22 的肉排网格、纹理和货垫。水瓶从同一份网格烘焙瓶身和订单。
  pack(25,[full,crescent]);
  const art={...full,p:full.p.map(v=>v.clone().applyAxisAngle(vec(0,0,1),.93)),
    n:full.n.map(v=>v.clone().applyAxisAngle(vec(0,0,1),.93))};
  const water=await icon(art,-.2,.26,8);
  await stamp(25,'cooked',water);
  await orders(25,water);
  await equipment(25,await icon(crescent,2.43,1.50,4,true),await icon(crescent,2.26,1.50,6,true));
  for(const [file,source] of [['economy/cooked','economy/cookedMark'],['actors/hatchet','ui/axe']]){
    await sharp(path(25)+source+'.webp').resize(48).webp().toFile(path(25)+file+'.webp');
  }
  // V33 仍会解析这些材质。沙漠改用三维植被和水井，只留加载占位。
  for(const group of ['landscape/canopy-light forest-floor fir-shadow fir snow glacier quartz',
    'actors/bear-fur bear-curled bear-earth bear-settled bear-stretched bear-upright',
    'economy/furnace furnaceLight furnaceShadow ports']){
    const [dir,names]=group.split('/');
    for(const name of names.split(' ')){
      const file=dir+'/'+name+'.webp';
      await sharp(src+file).resize(8,8).webp().toFile(path(25)+file);
    }
  }
}
if(want(24)){
  // 雪林使用 22 的完整松树材质及逐棵树的光照图集。
  const bars=await readModel('dongpo-pork','gold',[49,13.05,32],name=>color(name==='gold0'?0xffbd19:0xfff898));
  const tool=await pickaxe();
  const stone=ore();
  pack(24,[stone,bars,tool]);
  const gold=await icon(bars,.42,.82,7);
  await stamp(24,'cooked',gold);
  await stamp(24,'raw',await icon(stone,.46,1,7));
  await orders(24,gold);
  await equipment(24,await icon(tool,2.43,1.50,4,true),await icon(tool,2.26,1.50,6,true));
  // 兼容 V33 的贴图加载表，旧的肉类和斧头纹理不随矿场资源发出。
  for(const [file,source] of [['economy/raw','economy/rawMark'],['economy/cooked','economy/cookedMark'],['actors/hatchet','ui/axe']]){
    await sharp(path(24)+source+'.webp').resize(48).webp().toFile(path(24)+file+'.webp');
  }
}
