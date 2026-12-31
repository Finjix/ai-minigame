// 瓶装水与月牙刃，打包与地贴、订单均取自同一份网格。
import * as THREE from 'three';

const vec=(...p)=>new THREE.Vector3(...p);
const tau=Math.PI*2;
function kit(){
  const data={p:[],c:[],n:[],idx:[]};
  function add(geo,color){
    const {position,normal}=geo.attributes,base=data.p.length;
    for(let j=0;j<position.count;j++){
      data.p.push(vec().fromBufferAttribute(position,j));
      data.n.push(vec().fromBufferAttribute(normal,j));
      data.c.push(new THREE.Color(color));
    }
    for(const i of geo.index.array)data.idx.push(base+i);
  }
  // X 为瓶口方向，横截面为扁椭圆。每层留出 13.12 个单位的堆叠高度。
  function rings(rows,hex,cy=6.38,n=12){
    const pos=[],ids=[];
    for(const [j,[x,h,w]]of rows.entries())for(let k=0;k<n;k++){
      const a=tau*k/n;
      pos.push(x,cy+h*Math.cos(a),w*Math.sin(a));
      if(j){
        const i=(j-1)*n+k,b=(j-1)*n+(k+1)%n;
        ids.push(i,b,i+n,b,b+n,i+n);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setIndex(ids);
    geo.computeVertexNormals();
    add(geo,hex);
  }
  return {data,add,rings};
}

// 沿 X 轴平放的螺口瓶，水蓝色瓶身、白色水滴标和金色瓶盖。
// 出水口把短轴撑成圆形，离开喷头后转到背包的扁平层距。
export function bottle(){
  const {data,rings}=kit();
  const body=0x008eff,blue=0x025dcc,ice=0x51eaff;
  rings([[-24,0,0],[-24,5,11],[-22,6.3,13.8],[-19,6.5,14],[-17,6,13.2],
    [-14,6.33,14],[7,6.33,14],[10,6,13],[13,5.1,11],[16.2,3,6.1],[20,3,6.1],[20,0,0]],body);
  rings([[-23,5.8,12.1],[-21.8,6.54,14.2],[-19,6.5,14.2],[-18,6,13.2]],blue);
  for(const x of [-16,6]){
    rings([[x-1,6.03,13],[x,6.57,14.3],[x+1.7,6.25,13.5]],ice);
  }
  rings([[-12,6.4,14.2],[-11,6.5,14.47],[2.6,6.5,14.47],[3.5,6.4,14.2]],0xf2ffff);
  rings([[-10,0,0],[-9,.11,3.25],[-6,.1,4.6],[-4,.11,4.6],[2.3,0,0]],blue,12.95,8);
  rings([[9,6.25,13.4],[11,6.2,12.9],[15,3.95,7.8],[16,3.15,6.4]],0x84faff);
  rings([[16.2,3,6.1],[17,4,7.8],[19,4,7.8],[20,3,6.3]],0xfaffff);
  rings([[19,3,6.1],[19.25,4.2,8],[23,4.2,8],[24,3.6,7],[24,0,0]],0xffa512);
  for(const p of data.p)p.y=(p.y+.2)*.982;
  return data;
}

// 采用 24 的握点和尖端，保留击中前的连续扫弧。宽弧金刃内缘镶绿松石。
export function blade(){
  const {data,rings,add}=kit();
  rings([[0,0,0],[0,7,7],[58,6,6],[78,10,10]],0x733324,0);
  for(const x of [2,16,42,58,72]){
    const w=x===58?13:9;
    rings([[x-2,6,6],[x-2,w,w],[x+2,w,w],[x+2,6,6]],0xffbc36,0);
  }
  const pts=[],indices=[],colors=[];
  const tones=[0x814021,0xff9320,0xffea7b,0x0d8d99,0xffcd3b,0xfff6ab,0xffffed];
  const contour=[[0,0],[.04,6],[.23,8],[.32,8.4],[.53,8.4],[.76,6],[1,0]];
  for(const s of [-1,1]){
    for(let j=0;j<=22;j++){
      const v=(j-11)/11,arc=Math.sqrt(1-v*v),z=v*67;
      const inner=76+7*arc,outer=76+48*arc;
      for(const [k,[u,h]] of contour.entries()){
        pts.push(inner+(outer-inner)*u,h*s*arc,z);
        colors.push(...new THREE.Color(tones[k]).toArray());
        const i=pts.length/3-1;
        if(j&&k)indices.push(...(s>0?[i-8,i-1,i,i-8,i,i-7]:[i-8,i,i-1,i-8,i-7,i]));
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const start=data.p.length;
  add(geo,0xffffff);
  for(let i=0;i<pts.length/3;i++)data.c[start+i].fromArray(colors,i*3);
  add(new THREE.SphereGeometry(1,12,8).scale(17,11,16).translate(81,0,0),0xffb526);
  add(new THREE.SphereGeometry(1,9,6).scale(10,13,10).translate(81,0,0),0x13dccc);
  return data;
}
