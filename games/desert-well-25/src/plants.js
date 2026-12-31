import * as T from 'three';
import { L,clamp } from '../../snow-camp/src/config.js';
import { batch,noise,tau,instance } from './mesh.js';

const {sin,cos}=Math;
function palm(){
  const b=batch();
  const trunk=(v,r=0)=>[25*v*v+r,185*v,-17*sin(v*2.4)];
  for(let j=0;j<11;j++){
    const s=16-j*.64;
    b.bar(j%2?0x965035:0xb5612c,trunk(j/11),trunk((j+1.03)/11),s,s+4,8);
  }
  // 三层叶柄弯向外侧，每片叶子沿中脉折成两面，外沿留出自然的裂口。
  for(let j=0;j<15;j++){
    const a=j*2.4,k=j/15,width=19*(1-.26*k);
    const length=(126-53*k)*(1+.11*sin(j*6.94));
    const leaf=(u,v=0)=>{
      const w=v*width*Math.pow(Math.max(0,sin(u*Math.PI)),.55),r=length*u;
      return [25+cos(a)*r-sin(a)*w,182+(78+133*k)*u-(139-10*k)*u*u-.49*Math.abs(w),-12+sin(a)*r+cos(a)*w];
    };
    const d=new T.Color().setHSL(.375-.146*k,.74,.265+.18*k);
    for(let i=0;i<8;i++){
      const u=i/8,v=(i+1)/8;
      for(const side of [-1,1]){
        const c=d.clone().multiplyScalar((side<0?.91:1.18)*(.9+.22*u));
        const s=i>0 && i%2===0 ? .49 : 1;
        b.face(c,leaf(u),leaf(u,side*s),leaf(v,side),leaf(v));
      }
    }
  }
  for(let j=0;j<5;j++)b.oval(0x894021,25+cos(j*1.26)*13,163+9*sin(9*j),-12+sin(j*1.26)*14,10,14,11);
  return b.geometry();
}

function cactus(){
  const b=batch();
  const branch=(x,z,y,top,r,tint)=>{
    b.pole(tint,x,(y+top)/2,z,r,r,top-y,10);
    b.oval(tint,x,top,z,r,r,r);
    for(let j=0;j<6;j++){
      const a=j*tau/6;
      const dx=x+cos(a)*r*.91,dz=z+sin(a)*r*.91;
      b.pole(0x8ac943,dx,(y+top)/2,dz,1.3,1.6,top-y,4);
    }
  };
  branch(0,0,0,144,18,0x39a758);
  for(const s of [-1,1]){
    const y=72+18*s;
    b.bar(0x419f4d,[s*9,y,0],[s*41,y+3,0],12,12);
    b.oval(0x419f4d,s*41,y+3,0,12,12,12);
    branch(41*s,0,y+3,y+37,12,0x53b951);
  }
  for(let j=0;j<5;j++)b.oval(0xff3655,6*cos(j*1.26),161,6*sin(j*1.26),5,8,6);
  b.oval(0xffcd46,0,168,0,6,4,6);
  return b.geometry();
}

function agave(bloom){
  const b=batch();
  for(let j=0;j<16;j++){
    const a=j*2.4,r=40-1.82*j,h=19+j*2.1;
    const v=(d,u,y)=>[cos(a)*d-sin(a)*u,y,sin(a)*d+cos(a)*u];
    for(const s of [-1,1]){
      const c=[0x238867,0x219764,0x64b543,0x96d933,0xc6df50][Math.floor(j/4)+(s>0?1:0)];
      b.face(c,[0,0,0],v(.43*r,6*s,.28*h),v(r,0,h),v(.44*r,0,.57*h));
    }
  }
  if(bloom){
    b.bar(0x5d9b29,[0,30,0],[0,61,0],2);
    for(let j=0;j<5;j++){
      const a=tau*j/5;
      b.oval(0xff5232,9*sin(a),58,9*cos(a),5,6,10,-.3,a);
    }
    b.oval(0xffd03a,0,63,0,7,5,7);
  }
  return b.geometry();
}
function stones(){
  const b=batch();
  for(let j=0;j<4;j++){
    const s=1-j*.18;
    b.add(new T.DodecahedronGeometry(1).scale(49*s,35*s,36*s),[0xd77340,0xf1a156,0xb7492a,0xe78846][j],
      j?52*sin(j*2.21):0,11*s,j?41*cos(j*2.21):0,.17,j,.16);
  }
  return b.geometry();
}
function dryTuft(){
  const b=batch();
  for(let i=0;i<12;i++){
    const a=tau*i/12,l=17+24*noise(i);
    b.face(i%2?0xde8a22:0xffc13d,[-4,0,-2],[4,0,3],[cos(a)*l,l*.82,sin(a)*l]);
  }
  return b.geometry();
}

export function gardens(scene,forest,shadow){
  const tree=palm(),flower=agave(true);
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const models=[tree,cactus(),agave(false),stones(),dryTuft(),flower];
  const names=['Date palms','Saguaro','Agave','Sandstone','Dune grass','Desert rose'];
  const patches=models.map(()=>[]);
  function plant(id,x,z,s,a){
    patches[id].push([x,-1,z,a,s]);
    const w=[118,68,72,132,71,75][id]*s;
    shadow(x,z,w,w*.8,1);
    if(id<2)shadow(x+26*s,z-38*s,w*1.3,134*s,0,-.56);
  }
  // 直接沿用原森林和补边实例的落脚点，树间穿插岩石、龙舌兰和开花仙人掌。
  const p=new T.Vector3(),scale=new T.Vector3(),m=new T.Matrix4(),q=new T.Quaternion();
  let j=0;
  forest.group.traverse(o=>{
    if(!o.isInstancedMesh || o.geometry!==forest.grove.geometry && o.name!==forest.grove.name)return;
    for(let k=0;k<o.count;k++,j++){
      o.getMatrixAt(k,m);m.decompose(p,q,scale);
      const {x,z}=p,a=noise(j+1)*tau;
      if(x< -840 && z<80 || x>1680 || z< -2660 || z>2340)continue;
      const edge=x< -500||Math.abs(x-.47*z)<350&&z>400;
      const v=noise(j+13);
      const id=v<(edge?.32:.105)?0:v<.44?1:v<.65?3:v<.81?2:4;
      const s=(.69+.47*noise(j+123))*scale.x;
      plant(id,x,z,s,a);
      if(id<2||id===3)plant(noise(j+309)>.48?2:4,x+39*cos(a),z+38*sin(a),s*.87,-a);
    }
  });
  for(const [i,[id,x,z,s]]of [
    [0,524,-643,.94],[2,511,-590,.85],[1,625,-740,.84],[1,1321,-198,1.03],
    [1,1043,-949,.95],[2,983,-948,.84],[3,1095,-963,1.15],[0,1137,-1087,1.18],
    [3,1361,-739,.83],[2,1264,-802,.74],[0,845,135,.9],[1,776,152,.86],
    [0,-313,-980,.92],[3,-342,-915,.92],[2,-264,-916,1.12],[1,-143,-1445,.93],
    [0,-968,98,1.04],[1,-1033,93,.76],[3,-874,70,.87],[0,-1153,794,1.12],
    [2,-1181,677,1.18],[5,-811,75,.97],[5,-205,615,1.03],[0,494,544,.94]
  ].entries())plant(id,x,z,s,(i%2?1:-1)*noise(i)*.74);

  models.forEach((geo,k)=>{
    const rows=patches[k];
    const {put}=instance(scene,names[k],geo,mat,rows.length);
    rows.forEach((row,i)=>put(i,...row));
  });

  // 井旁花苞和围墙下的椰枣树随草地边缘依次展开。高物件都长在行走范围以外。
  const anchors=[[-226,-189],[-222,-30],[-73,-247],[-172,-2],[-250,-125],
    [-425,-58],[-454,-70],[-480,-185],[-411,-305],[-320,-439],[-240,-519],
    [-386,109],[-285,230],[-153,325],[-96,348],[159,-436],[245,-351],[335,-243],
    [372,-196],[392,160],[306,214],[246,264],[-334,311]];
  const rows=anchors.map(([x,z],i)=>[x,z,.53+.37*noise(i),i<5?100+i*28:Math.hypot(x-L.hearth[0],z-L.hearth[1])*.91]);
  const shrubs=instance(scene,'Bloom',flower,mat,rows.length);
  shrubs.m.frustumCulled=false;
  const dates=[[-446,-694,.82,168],[-716,17,.87,247],[-414,590,.85,316],[357,366,.88,404],[-47,531,.85,471]];
  const palms=instance(scene,'Caravan palms',tree,mat,dates.length);
  palms.m.frustumCulled=false;
  return (t,r)=>{
    for(const [set,points]of [[shrubs,rows],[palms,dates]]){
      for(const [i,[x,z,s,threshold]]of points.entries()){
        const u=clamp((r-threshold)/52),size=s*u*u*(3-2*u);
        set.put(i,x,0,z,i+.046*sin(2.1*t+i),Math.max(.001,size));
      }
      set.m.instanceMatrix.needsUpdate=true;
    }
  };
}
