import { BufferAttribute, DynamicDrawUsage, Matrix4, Quaternion, Vector3 } from 'three';
import { clamp } from './config.js';

// V33 的轮廓修正和毛皮投影只适合开场朝向。转身时沿用它的原始立体网格、
// 关节和描边壳，在绑定姿势一次性校正。部件顺序见源工程 actors/bear.js。
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};

// 原头部的截面中心为侧面镜头向一边偏移。沿颈部中心对正，保留鼻梁的收窄。
const center=[0,-1,-3,-7,-13,-18,-23,-25,-25,-23,-19,-18];
const width=[1,1,1.12,1.18,1.24,1.25,1.22,1.14,1.08,1.12,1.2,1.16];
const arch=[0,0,1,2,4,5,6,6,5,3,2,2];
function head(i,p) {
  const {x,y,z}=p;
  if(i<528) {
    const r=Math.floor((i%264)/22);
    p.x=(x-center[r])*width[r];
    p.y=85+(y-85)*width[r]+arch[r];
  }else if(i<1540){
    // 每侧依次是耳朵、内耳、眼睛、眉和颊毛，连同各自的反向描边。
    const s=i<1034?-1:1, k=(i-528)%506;
    if(k<212){
      p.set(s*31+(x+20-s*25)*1.48,114+(y-98)*1.34,176+(z-181)*1.58);
    }else if(k<320){
      p.set(s*18+(x+22-s*15)*1.28,100+(y-91)*2.12,210+(z-212)*1.46);
    }else if(k<338){
      p.set((x+22)*1.14,y+10,z-1);
    }else{
      p.set((x+18)*1.09,y+9,z);
    }
  }else if(i<1828){
    p.set((x+17)*1.26,81+(y-78)*1.19,238+(z-237)*1.1);
  }else{
    p.x=(x+22-.15*(z-207))*1.09;
    p.y+=1;
  }
}

// 从着地姿势沿原来的 14 个截面打开肘腕，
// 同一截面的毛皮和描边绕同一根轴转。末四圈连同四枚趾爪一起移动。
function forearm(mesh) {
  const geo=mesh.geometry,{position}=geo.attributes;
  const centers=[
    [28,119,79],[34,113,86],[41,105,97],[48,94,111],[59,79,128],
    [72,59,151],[82,44,175],[84,36,195],[81,32,215],[74,30,233],
    [72,26,248],[69,24,258],[65,23,267],[63,23,274]
  ].map(q=>new Vector3(...q));
  const bind=centers.map((_,r)=>{
    const v=new Vector3(),p=new Vector3();
    for(let i=0;i<18;i++)v.add(p.fromBufferAttribute(position,18*r+i));
    return v.divideScalar(18);
  });
  const tangent=(curve,r)=>curve[Math.min(13,r+1)].clone().sub(curve[Math.max(0,r-1)]).normalize();
  const axis=centers.map((_,r)=>new Quaternion().setFromUnitVectors(tangent(bind,r),tangent(centers,r)));
  const rest=position.array.slice(),p=new Vector3(),q=new Quaternion(),o=new Vector3();
  position.setUsage(DynamicDrawUsage);
  geo.boundingSphere.radius+=155;
  let previous=0;
  return open=>{
    if(!open&&!previous)return false;
    previous=open;
    // 肩、肘、腕的展开幅度各异。点位从绑定姿势重算，逐帧折返不会累积位移。
    let last=-1;
    if(!open)position.array.set(rest);
    else for(let i=0;i<position.count;i++){
      const r=i<504?Math.floor((i%252)/18):i<560?10-Math.floor((i-504)%28/14):13;
      if(last!==r){
        o.copy(bind[r]).lerp(centers[r],open);
        q.identity().slerp(axis[r],open);
        last=r;
      }
      p.fromArray(rest,3*i).sub(bind[r]).applyQuaternion(q);
      const size=1+open*.22*smooth((r-6)/5);
      p.x*=size;
      p.y*=size;
      p.add(o);
      position.setXYZ(i,p.x,p.y,p.z);
    }
    position.needsUpdate=true;
    geo.computeVertexNormals();
    return true;
  };
}

// 关节是独立的刚性网格。以躯干为基准计算相交处的毛皮法线，离开躯干的
// 部分渐变回各自的原始法线，抬肩和转头时不会把阴影边界一起转走。
function joint(mesh,face,leg,flex) {
  const {position,normal}=mesh.geometry.attributes;
  const count=face?264:leg?(leg.front?252:180):510;
  const rest=normal.array.slice(0,3*count);
  const p=new Vector3(),n=new Vector3(),coat=new Vector3();
  const toBody=new Matrix4(),toLocalNormal=new Matrix4();
  normal.setUsage(DynamicDrawUsage);
  return (inverse,open,floor)=>{
    const moved=flex?.(open);
    // 用熊脚下的雪面作为零高。姿势和网格都已采样后，只修正下沉的量，
    // 抬爪和迈步保持原高度，倾倒时随整个模型一起转。
    if(leg?.front){
      const e=toBody.multiplyMatrices(floor,mesh.matrixWorld).elements;
      let low=0;
      for(let i=108;i<252;i++){
        low=Math.min(low,e[1]*position.getX(i)+e[5]*position.getY(i)+e[9]*position.getZ(i)+e[13]);
      }
      if(low<0){
        const up=toBody.multiplyMatrices(floor,leg.bone.parent.matrixWorld).elements[5];
        leg.bone.position.y-=low/Math.max(.5,up);
        leg.bone.updateMatrixWorld(true);
      }
    }
    toBody.multiplyMatrices(inverse,mesh.matrixWorld);
    // 前爪沿腕轴伸缩，躯干法线转回肢体局部坐标要用正向矩阵的转置。
    toLocalNormal.copy(toBody).transpose();
    for(let i=0;i<count;i++){
      p.fromBufferAttribute(position,i).applyMatrix4(toBody);
      const {x,y,z}=p;
      const cap=Math.max(0,Math.abs(z)-86);
      const d=(x/72)**2+((y-84)/78)**2+(cap/66)**2;
      const w=leg||face?(1-smooth((d-1.02)/.58))*(leg?smooth((y-35)/35):1):
        Math.max(smooth((z-86)/28),smooth((Math.abs(x)-27)/18)*smooth((y-38)/30));
      if(moved)n.fromBufferAttribute(normal,i);
      else n.fromArray(rest,3*i);
      if(w>0){
        const slope=32*smooth((z-66)/68)-9*smooth((z+20)/66)+10*smooth((-z-15)/42)-86*smooth((-z-68)/84);
        coat.set(x,(y-84)*.93,slope).transformDirection(toLocalNormal);
        n.lerp(coat,w).normalize();
      }
      normal.setXYZ(i,n.x,n.y,n.z);
    }
    normal.needsUpdate=true;
  };
}

export function finishBear(root,fur) {
  const {body,neck,paws,material}=root.parts;
  material.map=fur;
  const joints=[],inverse=new Matrix4(),floor=new Matrix4();
  function fit(mesh,face,leg) {
    const geo=mesh.geometry,{position,color}=geo.attributes;
    const uv=new BufferAttribute(new Float32Array(position.count*2),2);
    const p=mesh.position.clone();
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i);
      if(face)head(i,p);
      if(leg){
        const low=smooth((86-p.y)/68);
        const {front,s}=leg;
        const foot=smooth((39-p.y)/20);
        // 待机时双腕前倾，掌面向下。按高度而非截面编号过渡，腕背不会折出一条棱。
        if(front){
          const slope=smooth((114-p.y)/88),palm=smooth((p.z-108)/42);
          p.x+=.21*palm*(p.x-s*90)-s*(6-4.5*slope+11.5*palm);
          p.z+=24*slope;
        }else{
          p.x+=foot*(p.x-s*81)*.23-s*(6+7*low);
          p.y+=foot*(p.y-4)*.14;
        }
      }
      position.setXYZ(i,p.x,p.y,p.z);
      // 整圈共用原毛皮图中干净的背毛。按模型坐标取样，避开图集里的脚印、
      // 固定方向的阴影和相邻部件。暗色五官、爪子、描边使用原顶点色。
      const {x,y,z}=p;
      if(color.getY(i)>.34){
        uv.setXY(i,(202-.59*z+.14*x)/512,1-(99+.145*z-.23*(y-92)+.1*x)/352);
        const low=smooth((94-y)/83);
        if(face && i>=528 && i<1540 && (i-528)%506>=72 && (i-528)%506<212){
          color.setXYZ(i,.53,.38,.38);
        }else{
          color.setXYZ(i,.963-.225*low,.995-.27*low,1.025-.24*low);
        }
      }else uv.setXY(i,16/512,1-16/352);
    }
    geo.setAttribute('uv',uv);
    if(face||leg)geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const blend=joint(mesh,face,leg,leg?.front&&leg.s>0?forearm(mesh):null);
    if(face||leg)joints.push(blend);
    else blend(inverse);
  }
  fit(body.getObjectByName('Torso'));
  fit(neck.getObjectByName('Snout & ears'),true);
  for(const leg of paws)fit(leg.bone.getObjectByName('Claws'),false,leg);
  root.parts.blendCoat=(open=0)=>{
    root.updateMatrixWorld(true);
    inverse.copy(body.matrixWorld).invert();
    floor.copy(root.matrixWorld).invert();
    for(const blend of joints)blend(inverse,open,floor);
  };
  root.parts.blendCoat();
  return root;
}
