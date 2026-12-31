import * as THREE from 'three';

// 取材自冰湾第一块石英。按顶点环恢复原有截面和斜切的尖顶，用于冰封和矿柱。
export function prism({rows,top},width,height,colors){
  const geometry=new THREE.BufferGeometry(),points=[],tints=[];
  const center=rows[0].reduce((a,p)=>a.map((n,j)=>n+p[j]/7),[0,0,0]);
  const p=([x,y,z])=>[(x-center[0])*width/90,y*height/top[1],(z-center[2])*width/90];
  function face(a,b,c,hex,gain){
    const tint=new THREE.Color(hex).multiplyScalar(gain);
    for(const v of [a,b,c]){points.push(...p(v));tints.push(tint.r,tint.g,tint.b);}
  }
  for(let i=0;i<7;i++){
    const j=(i+1)%7;
    for(let k=0;k<2;k++){
      const a=rows[k],b=rows[k+1];
      face(a[i],a[j],b[j],colors[i],k?1:.76);
      face(a[i],b[j],b[i],colors[i],k?1:.61);
    }
    face(rows[2][i],rows[2][j],top,colors[7],.68+.16*(i%4));
    face(rows[0][i],center,rows[0][j],colors[i],.45);
  }
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(tints,3));
  geometry.computeVertexNormals();
  return geometry;
}
