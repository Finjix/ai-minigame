import * as T from 'three';

export const point=(...a)=>new T.Vector3(...a);
export const tau=Math.PI*2;
export const noise=i=>{const x=Math.sin(i*72.691+1.762)*28578.28;return x-Math.floor(x);};

// 把井台砌块、木架和每种植被的静止部件合为一个有顶点色的网格。
export function batch(){
  const pos=[],norm=[],color=[],ids=[];
  function add(geo,tint,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const base=pos.length/3,c=new T.Color(tint);
    const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ'));
    const {position,normal}=geo.attributes,v=point();
    for(let j=0;j<position.count;j++){
      v.fromBufferAttribute(position,j).applyQuaternion(q);
      pos.push(x+v.x,y+v.y,z+v.z);
      v.fromBufferAttribute(normal,j).applyQuaternion(q);
      norm.push(v.x,v.y,v.z);
      color.push(c.r,c.g,c.b);
    }
    if(geo.index)for(const i of geo.index.array)ids.push(base+i);
    else for(let i=0;i<position.count;i++)ids.push(base+i);
  }
  function box(c,x,y,z,w,h,d,...r){add(new T.BoxGeometry(w,h,d),c,x,y,z,...r);}
  function oval(c,x,y,z,w,h,d,...r){add(new T.SphereGeometry(1,9,6).scale(w,h,d),c,x,y,z,...r);}
  function pole(c,x,y,z,top,bottom,h,n=10,...r){add(new T.CylinderGeometry(top,bottom,h,n),c,x,y,z,...r);}
  function bar(c,a,b,width,top=width,n=8){
    const v=point(...b).sub(point(...a)),center=point(...a).addScaledVector(v,.5);
    const shape=new T.CylinderGeometry(top,width,v.length(),n);
    shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(point(0,1,0),v.normalize()));
    add(shape,c,...center.toArray());
  }
  function face(c,...pts){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));
    g.setIndex(pts.length===3?[0,1,2]:[0,1,2,0,2,3]);
    g.computeVertexNormals();
    add(g,c);
  }
  function geometry(){
    const g=new T.BufferGeometry();
    for(const [key,values] of Object.entries({position:pos,normal:norm,color})){
      g.setAttribute(key,new T.Float32BufferAttribute(values,3));
    }
    if(pos.some(v=>!Number.isFinite(v)))throw Error("Invalid scenery vertex");
    g.setIndex(ids);
    return g;
  }
  function mesh(name,parent,material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})){
    const obj=new T.Mesh(geometry(),material);
    obj.name=name;
    parent.add(obj);
    return obj;
  }
  return {add,box,oval,pole,bar,face,geometry,mesh};
}

export function instance(parent,name,geometry,material,count){
  const m=new T.InstancedMesh(geometry,material,count);
  m.name=name;
  parent.add(m);
  const o=new T.Object3D();
  function put(i,x,y,z,angle,sx,sy=sx,sz=sx){
    o.position.set(x,y,z);
    o.rotation.y=angle;
    o.scale.set(sx,sy,sz);
    o.updateMatrix();
    m.setMatrixAt(i,o.matrix);
  }
  return {m,put};
}
