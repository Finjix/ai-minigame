import * as T from 'three';
import {createCanvas} from '../../../shared/playable/platform.js';
const {PI,cos,sin}=Math;
export class Flock {
  constructor(parent,proto,count,shadow=true){
    this.model=proto;this.parts=[];this.root=new T.Group();parent.add(this.root);
    proto.traverse(o=>{
      if(!o.isMesh)return;
      const m=new T.InstancedMesh(o.geometry,o.material,count);m.count=0;
      m.frustumCulled=false;m.castShadow=shadow;m.receiveShadow=true;
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      this.root.add(m);this.parts.push([o,m]);
    });
  }
  begin(){for(let [,m] of this.parts)m.count=0}
  put(p,yaw=0,s=1,roll=0,pitch=0,pose=null){
    const o=this.model;o.position.copy(p);o.scale.setScalar(s);o.rotation.set(pitch,yaw,roll,'YXZ');
    if(pose)o.userData.pose(...pose);
    o.updateMatrixWorld(true);
    for(let [obj,m] of this.parts)m.setMatrixAt(m.count++,obj.matrixWorld);
  }
  flush(){for(let [,m] of this.parts){m.instanceMatrix.needsUpdate=true;m.visible=m.count>0}}
}
export function orderIcon(complete=false){
  const c=createCanvas(192,192); c.width=c.height=192;
  const g=c.getContext('2d');g.translate(96,86);
  g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#2f2332';g.fillStyle='#fffdfa';
  g.beginPath();g.arc(0,0,79,0,PI*2);g.fill();g.stroke();
  g.beginPath();g.moveTo(-13,75);g.lineTo(0,100);g.lineTo(13,75);g.stroke();g.fill();
  g.rotate(.69);g.lineWidth=7;
  for(const [r,col,y] of [[49,'#2e91bc',5],[46,'#ff5726',-4]]){
    g.beginPath();g.ellipse(0,y,r,r*1.12,0,1.96,7.465);
    g.bezierCurveTo(1,y+58,14,y+36,15,y+15);g.bezierCurveTo(16,y-7,-16,y-7,-15,y+15);
    g.bezierCurveTo(-13,y+35,-2,y+56,-r*.38,y+r*1.04);g.closePath();
    g.fillStyle=col;g.strokeStyle='#261e2d';g.stroke();g.fill();
  }
  g.strokeStyle='#fff1bb';g.lineWidth=4;g.stroke();
  for(const s of [-1,1]){g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*43,-34,s*29,-41);g.stroke();g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*35,-7,s*46,9);g.stroke()}
  if(complete){
    g.resetTransform();g.lineJoin='round';g.lineCap='round';
    g.beginPath();g.moveTo(95,139);g.lineTo(122,165);g.lineTo(181,103);
    g.lineWidth=30;g.strokeStyle='#211923';g.stroke();
    g.lineWidth=18;g.strokeStyle='#36ff10';g.stroke();
  }
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  return new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false});
}
