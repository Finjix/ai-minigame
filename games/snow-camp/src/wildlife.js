import { BufferAttribute, Group, Vector3 } from 'three';

// 原工程的猛犸在第一台镜头下烘过单面轮廓、象牙和毛发。使用未投影的
// 完整几何体，用背毛内部的一片连续纹理调制原来的明暗、鬃毛和象鼻褶皱。
export function finishMammoth(model,fur) {
  const {material,paws,snout}=model.parts;
  model.traverse(mesh=>{
    if(!mesh.isMesh||![material,paws,snout].includes(mesh.material))return;
    const geo=mesh.geometry,{position:p,color:c}=geo.attributes;
    const uv=new BufferAttribute(new Float32Array(p.count*2),2);
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(c.getY(i)<.18)uv.setXY(i,16/512,1-16/560);
      else{
        uv.setXY(i,(219+.098*x-.018*z)/512,1-(111-.21*(y-125)+.078*z)/560);
        c.setXYZ(i,c.getX(i)*1.1,c.getY(i)*1.12,c.getZ(i)*1.17);
      }
    }
    geo.setAttribute('uv',uv);
    mesh.material.map=fur;
  });
  // 眼睛原来为固定视角让了位置，调回到眉下，两侧都露出眼睛和高光。
  const geo=model.getObjectByName('Forelock').geometry,p=geo.attributes.position;
  // 头球 850 个顶点，两侧各 615 个，依次是耳、眼、高光、眉。
  for(const side of [-1,1]){
    const start=850+(side>0?615:0)+330,cx=49*side-5;
    for(let i=start;i<start+189;i++){
      p.setXYZ(i,cx+(p.getX(i)-cx)*1.36+side*1.8,178+(p.getY(i)-178)*1.36,175+(p.getZ(i)-170)*1.36);
    }
  }
  return model;
}

export function frontier(art) {
  // 对背鳍接缝、冰刺与头甲保留源网格自带的顶点绘色，其他部位仍用原图集。
  // 双层鱼身 55×48，锤头 18×28，背鳍 5×16，后面依次为胸鳍、尾鳍和眼。
  return art.createFrontier({
    hammerhead:{paint:(_,i)=>i<2*(55*48+18*28+5*16+2*(4*12+3*8))},
    frostBeast:{paint:name=>['Face plates','Crystal ridge','Shoulders','Foreleg','Wrist'].includes(name)}
  });
}

// 原片的冰兽是朝固定方向侧身摆拍，后腿网格自带 68 的横向偏移，
// 头、肩、脊刺和地面投影各有不同的中心。将它们对在同一条脊线上。
export function rigBeast(dragon) {
  const back=dragon.getObjectByName('Shoulders'),crest=dragon.getObjectByName('Crystal ridge');
  const helmet=dragon.getObjectByName('Helmet'),jaw=dragon.getObjectByName('Lower beak');
  const parts=name=>dragon.children.filter(o=>o.name===name);
  const hind=parts('Hindleg'),arms=parts('Foreleg'),wrists=parts('Wrist'),claws=parts('Claw');
  const rear=new Group(),upper=new Group();
  back.position.set(0,14,0);
  back.material.roughness=.47;
  crest.position.set(-43,33,-11);
  jaw.position.x=0;
  for(const part of [...dragon.children]){
    if(part.name.startsWith('Ice shadow')){
      part.position.x=0;part.position.z=5;
      part.scale.set(.81,1,.8);
    }else if(part.name!=='Hindleg')upper.add(part);
  }
  rear.position.set(0,67,-76);
  upper.position.set(0,-67,76);
  rear.add(upper);
  dragon.add(rear);
  const down=new Vector3(0,-1,0),direction=new Vector3(),joint=new Vector3(),palm=new Vector3();
  function segment(mesh,start,end){
    direction.subVectors(end,start);
    mesh.position.copy(start);
    mesh.scale.y=direction.length()/80;
    mesh.quaternion.setFromUnitVectors(down,direction.normalize());
  }
  const top=new Vector3();
  return (guard,lift,brace,strike,follow,phase,weight,lead)=>{
    rear.rotation.set(-.39*lift-.105*brace-.09*follow,.43*lead,.085*lift-.037*strike-.083*weight);
    helmet.position.x=0;
    helmet.position.y+=7;
    helmet.rotation.x-=.21+.14*lift;
    helmet.rotation.y=.65*lead-.18*lift+.1*follow;
    helmet.rotation.z=.18*helmet.rotation.z+.11*weight;
    // 前爪先提起，再沿肘部展开。上臂、腕部、足掌共用两个关节点，转向时不分家。
    for(let j=0;j<2;j++){
      const s=j?1:-1,step=s*Math.sin(phase),shift=step*weight;
      const stepUp=Math.max(0,-step)*Math.abs(weight);
      hind[j].position.set(-68+12*s-8*shift,10*Math.max(0,step)*Math.abs(weight),9*s*weight);
      const raised=guard*(j?.83:1),swing=strike*(j?.79:1);
      top.set(s*61,124+4*raised,78+25*raised+20*swing);
      joint.set(s*(87+9*raised-12*swing)-4*shift,58+29*raised+6*stepUp,
        51+82*raised+89*swing);
      const foot=claws[j].position;
      foot.set(s*(90-16*raised-36*swing)-11*shift,17+95*raised+15*stepUp+3*strike,
        102+94*raised+107*swing-20*s*weight);
      palm.copy(foot).lerp(joint,.12);
      segment(arms[j],top,joint);
      segment(wrists[j],joint,palm);
      claws[j].rotation.set(-.93*raised,.33*s-.53*s*swing,.14*s*raised);
    }
  };
}
