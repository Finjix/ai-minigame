// Arctic cast. Y up, facing +Z. All motion is a pure function of the shot clock.
// One indexed mesh per rigid link. Geometry, vertex colours and materials are shared.
import * as THREE from 'three';
import {footfall} from '../../../shared/playable/market.js';
import {T} from './config.js';

const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const X = V(1), Y = V(0,1), Z = V(0,0,1);
const { PI, sin, cos, max, min, sqrt, abs } = Math;
const tau=2*PI, both=[-1,1], saturate=x=>max(0,min(1,x));
const smooth=(a,b,x)=>{x=saturate((x-a)/(b-a));return x*x*(3-2*x)};
const cache=new Map(), palette=new Map();
function color(c){
  if(c.isColor)return c;
  if(!palette.has(c))palette.set(c,new THREE.Color(c));
  return palette.get(c);
}
const fabric=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.84});
const wet=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.33,metalness:.08});
const paper=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.57,emissive:0x062c01});
const skin=0xf9bf88, fur=0xf9fbff, felt=0x0698dd, leather=0xac501b,
      gold=0xffb62b, ink=0x241c21, iron=0xbcc0cf;
const geoSphere=new Map(), geoCylinder=new Map();
function oval(l){
  if(!geoSphere.has(l))geoSphere.set(l,new THREE.SphereGeometry(1,l,max(4,Math.ceil(l*.61))));
  return geoSphere.get(l);
}
function rod(l){
  if(!geoCylinder.has(l))geoCylinder.set(l,new THREE.CylinderGeometry(1,1,1,l));
  return geoCylinder.get(l);
}
const rot=(x=0,y=0,z=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
const axis=(p,q)=>new THREE.Quaternion().setFromUnitVectors(Y,q.clone().sub(p).normalize());
class Builder {
  constructor(){this.p=[];this.n=[];this.c=[];this.i=[];}
  stamp(g,c,pos=V(),scale=V(1,1,1),q=rot()){
    const m=new THREE.Matrix4().compose(pos,q,scale), nrm=new THREE.Matrix3().getNormalMatrix(m);
    const a=g.attributes, start=this.p.length/3, p=V(), n=V();
    const f=typeof c==='function',rgb=f?null:color(c);
    for(let j=0;j<a.position.count;j++){
      p.fromBufferAttribute(a.position,j);
      const col=f?color(c(p,j)):rgb;
      this.c.push(col.r,col.g,col.b);
      p.applyMatrix4(m);n.fromBufferAttribute(a.normal,j).applyNormalMatrix(nrm);
      this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);
    }
    for(let j=0;j<(g.index?.count??a.position.count);j++)this.i.push(start+(g.index?g.index.array[j]:j));
    return this;
  }
  ball(c,x,y,z,rx,ry=rx,rz=rx,q=rot(),l=10){
    return this.stamp(oval(l),c,V(x,y,z),V(rx,ry,rz),q);
  }
  bar(c,p,q,w,d=w,l=8){
    p=V(...p);q=V(...q);
    return this.stamp(rod(l),c,p.clone().lerp(q,.5),V(w,p.distanceTo(q),d),axis(p,q));
  }
  box(c,x,y,z,w,h,d,q=rot()){
    return this.stamp(unitBox,c,V(x,y,z),V(w,h,d),q);
  }
  stroke(c,pts,r,n=5,sides=6,closed=false){
    const path=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),closed);
    return this.stamp(new THREE.TubeGeometry(path,n,r,sides,closed),c);
  }
  // Each ring: [height, rx, rz, centerZ, color, centerX]. Optional superellipse exponent.
  lathe(rings,l=14,q=rot(),pos=V(),power=1){
    const p=[],i=[];
    const pow=x=>Math.sign(x)*abs(x)**power;
    rings.forEach(([y,x,z=x,oz=0,col,ox=0],j)=>{
      for(let k=0;k<l;k++){
        const a=tau*k/l;
        p.push(ox+x*pow(sin(a)), y, oz+z*pow(cos(a)));
        const m=j*l+k,t=j*l+(k+1)%l;
        if(j)i.push(m-l,t-l,m,t-l,t,m);
      }
    });
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.setIndex(i);g.computeVertexNormals();
    return this.stamp(g,(p,j)=>{
      const c=rings[Math.floor(j/l)][4]??rings[0][4];
      return typeof c==='function'?c(p,j%l):c;
    },pos,V(1,1,1),q);
  }
  done(){
    const g=new THREE.BufferGeometry();
    for(const [k,arr] of [['position',this.p],['normal',this.n],['color',this.c]])
      g.setAttribute(k,new THREE.Float32BufferAttribute(arr,3));
    g.setIndex(this.i);g.computeBoundingSphere();
    return g;
  }
}
const unitBox=new THREE.BoxGeometry(1,1,1);
function link(parent,name,build,mat=fabric,x=0,y=0,z=0){
  let node;
  if(build){
    if(!cache.has(name)){
      const b=new Builder();build(b);const g=b.done();g.name=name;cache.set(name,g);
    }
    node=new THREE.Mesh(cache.get(name),mat);
    node.castShadow=node.receiveShadow=true;
  }else node=new THREE.Group();
  node.name=name;node.position.set(x,y,z);if(parent)parent.add(node);return node;
}
function anchor(parent,name,x=0,y=0,z=0){return link(parent,name,null,null,x,y,z)}
export {link,anchor,rot,wet};
function trim(b,x,y,z,rx,rz,r,n=13,col=fur){
  b.lathe([[-.94*r,rx-.12*r,rz-.12*r,0,col],[-.71*r,rx+.75*r,rz+.75*r],
    [0,rx+.91*r,rz+.91*r],[.71*r,rx+.75*r,rz+.75*r],[.94*r,rx-.12*r,rz-.12*r]],n,rot(),V(x,y,z));
  b.ball(col,x,y,z,rx+r*.63,r*.99,rz+r*.63);
  for(let j=0;j<n;j++){
    const a=tau*j/n;
    b.ball(col,x+rx*sin(a),y+sin(a*3)*r*.06,z+rz*cos(a),r,r*1.05,r,rot(),7);
  }
}
function boot(b,blue){
  const sole=blue?0x241909:0x211917, shoe=blue?0xad7432:0x38251e;
  b.lathe([
    [-.102,.001,.001,.04,sole],[-.102,.105,.172,.047],[-.063,.112,.181,.045],
    [-.055,.111,.176,.047,shoe],[.014,.107,.17,.046],[.054,.103,.133,.015],
    [.099,.104,.104,-.018],[.122,.108,.102,-.018],[.122,.001,.001,-.016]
  ],10,rot(),V(),.78);
  if(blue){
    b.bar(0xf7be35, [0,.052,-.014],[0,.09,-.014],.114,.122,12)
      .bar(0xf0b434,[-.086,.055,.064],[.086,.036,.086],.018,.019,6)
      .box(gold,.079,.066,.085,.044,.039,.021,rot(0,.5,0))
      .ball(0xb98338,0,-.011,.145,.11,.063,.09,rot(),10)
      .bar(0x74501c,[-.098,-.034,.118],[.098,-.034,.118],.012,.026);
    for(let j=0;j<5;j++)b.box(0x241809,0,-.103,j*.059-.073,.162,.008,.023);
  }
}
function coatTail(b){
  b.lathe([
    [-.295,.002,.002,0,0x11346b],[-.261,.472,.374,-.016,0x06498e],
    [-.222,.458,.364,-.013,0x0b65a8],[-.091,.393,.332,-.004,0x0c81b9],
    [.019,.359,.291,0,0x1158a1],[.061,.31,.24,0,0x1059aa]
  ],20);
  trim(b,0,-.258,-.014,.443,.339,.068,23);
  b.box(0xe6a637,.012,-.126,-.342,.246,.158,.033,rot(-.33,.014,.073));
  b.box(0xb87426,.012,-.126,-.361,.208,.126,.024,rot(-.33,.014,.073));
  for(const s of both)b.box(0xaf671d,.012,-.126+.037*s,-.377+.014*s,.147,.011,.009,rot(-.33,.014,.073));
  b.ball(0xca8621,.019,-.172,.338,.095,.063,.027);
}
function makeCoat(b){
  b.lathe([
    [.671,.011,.011,0,0x11346b],[.716,.35,.28,0,0x1158a1],[.967,.404,.31,0,0x0e81c3],
    [1.154,.47,.32,0,0x0798d6],[1.258,.446,.29,0,0x09aee7],
    [1.33,.351,.226,0,0x12b0db],[1.34,.001,.001,0,0x1bb7ec]
  ],18);
  b.lathe([[.704,.371,.307,0,0x753418],[.72,.381,.314,0,leather],[.812,.381,.314],[.826,.37,.306,0,0x793813]],18);
  for(const s of both){
    const path=[[s*.154,.775,.28],[s*.229,1.08,.306],[s*.29,1.298,.18],[s*.29,1.35,.014],[s*.267,1.3,-.172],[s*.21,1.15,-.288],[s*.136,.939,-.301],[s*.105,.796,-.295]];
    b.stroke(leather,path,.058,18,8);
    b.stroke(0xe78224,path.map(([x,y,z])=>[x+s*.002,y+.024,z*1.036]),.041,15,7);
    b.box(0x753012,.278*s,.684,.241,.146,.219,.127,rot(.1,s*.63,0))
      .box(leather,.293*s,.718,.257,.152,.107,.13,rot(.1,s*.63,0))
      .ball(gold,.333*s,.706,.31,.02);
  }
  b.box(0x6f2e0f,0,.709,.321,.369,.231,.14)
    .box(leather,0,.731,.358,.359,.15,.097)
    .box(0xcc7727,0,.784,.368,.339,.05,.088)
    .box(gold,0,.684,.414,.108,.082,.022)
    .box(0x8e4416,0,.686,.427,.065,.043,.011);
  for(const s of both)b.box(0xf5ad31,.126*s,.714,.408,.025,.146,.013);
  for(const s of both){
    // Gold lacing stays over the shoulder when the elbow moves forward.
    const x=s*.37;
    b.ball(0x0e89b5,x,1.254,0,.108,.116,.218,rot(),12);
    b.stroke(0x187498,[[x,1.222,.201],[x,1.302,.133],[x,1.32,0],[x,1.313,-.127],[x,1.218,-.196]],.059,10,7);
    for(let j=0;j<4;j++){
      const z=(j-1.5)*.108, h=1.382-2.72*z*z;
      b.stroke(0xfeb52d,[[x-.064*s,h+.004,z-.022],[x+.009*s,h+.003,z-.01],[x+.083*s,h-.036,z+.032]],.0185,5);
    }
    b.stroke(0xbc681c,[[x+.076*s,1.293,.188],[x+.076*s,1.344,.003],[x+.076*s,1.285,-.192]],.009,8);
  }
  b.stroke(fur,[[-.23,1.35,.135],[-.183,1.262,.293],[0,1.108,.36],[.109,1.03,.338]],.076,9);
  b.stroke(fur,[[.215,1.36,.145],[.175,1.254,.299],[.029,1.137,.322]],.065,9);
  b.ball(fur,0,1.216,.27,.16,.115,.067);
  for(let j=0;j<6;j++)b.ball(fur,.048*j-.134,1.201-.036*j,.335+.016*sin(j/2),.075,.07,.065,rot(),8);
}
function face(b,blue){
  const f=blue?0xffdab0:0xffcebb;
  b.ball(f,0,-.024,.037,.199,.218,.193,rot(),14);
  b.ball(f,0,-.089,.109,.159,.146,.149);
  for(const s of both){
    b.ball(blue?0xe39468:0xf39475,.104*s,-.058,.192,.058,.03,.032);
    b.ball(0xffefcf,.075*s,-.019,.21,.051,.027,.014,rot(0,.16*s,0));
    b.ball(0x26191a,.065*s,-.022,.225,.019,.025,.011);
    b.ball(ink,.081*s,.022,.221,.059,.016,.016,rot(0,.276*s,.23*s));
    b.ball(0x2e1d18,.058*s,-.103,.244,.078,blue?.024:.048,.027,rot(0,.25*s,-s*(blue?.46:.39)));
    if(blue)b.stroke(0x281d1a,[[0,-.082,.263],[s*.092,-.113,.241],[s*.114,-.177,.211]],.019,6);
    if(!blue){
      b.ball(ink,.194*s,-.013,.069,.021,.092,.061);
      b.ball(f,.199*s,-.04,.009,.042,.059,.045);
    }
  }
  b.ball(blue?0xffc280:0xffc4a5,0,-.058,.237,blue?.05:.066,blue?.052:.061,blue?.051:.067);
  b.ball(0x733428,0,-.159,.237,.054,.009,.01);
  if(blue){
    b.lathe([[-.188,.001,.001,0,0x145795],[-.124,.214,.129,-.067,0x0667af],
      [-.015,.238,.19,-.065,0x0788d1],[.126,.216,.191,-.069,0x0bb7e2],
      [.214,.157,.156,-.095,0x1ac8e7],[.27,.103,.096,-.138,0x22cfdf],
      [.287,.067,.063,-.151,0x2cd6e5],[.296,.001,.001,-.157,0x32d5e5]],18);
    for(let i=0;i<16;i++){
      const a=tau*i/16;
      const s=1+.101*cos(7*a);
      b.ball(fur,.217*sin(a),.195*cos(a),.14+.032*cos(a),.084*s,.101*s,.096*s,rot(),10);
    }
    trim(b,0,-.101,-.039,.239,.219,.082,15);
  }else{
    b.ball(0x39251e,0,.008,-.035,.226,.22,.211);
    b.lathe([[-.016,.241,.248,0,0x5b362b],[.013,.251,.261,0,0xa58069],
      [.047,.262,.263,0,0xb58e71],[.061,.258,.253,0,0x92664e],[.07,.241,.241,0,0x755040],
      [.087,.231,.235,0,0x705040],[.161,.211,.212,0,0x77513e],
      [.227,.143,.149,-.018,0x876450],[.246,.001,.001,-.031,0x996959]],18);
    b.ball(0x694735,0,.04,-.242,.078,.07,.078);
    b.stroke(0xa48067,[[-.122,.216,-.12],[-.052,.178,-.181],[.031,.125,-.217],[.032,.071,-.251]],.012,7);
    for(const s of both){
      b.ball(0x82624f,.068*s,-.019,-.316,.052,.052,.142,rot(-.65,s*-.514,0));
      b.stroke(0xa07c60,[[0,.042,-.271],[s*.055,-.017,-.361],[s*.101,-.085,-.396]],.017,7);
    }
    b.ball(0x422622,0,-.221,.165,.081,.038,.063);
  }
}
function makeApron(b){
  b.lathe([[.293,.002,.002,0,0x281815],[.299,.325,.259],[.363,.361,.279,0,0x4e3429],
    [.62,.31,.25,0,0x442d24],[.708,.291,.216,0,0x4b3127],
    [.86,.299,.25,0,0x493128],[1.086,.328,.247,0,0x563832],
    [1.226,.239,.208,0,0x543a31],[1.234,.001,.001]],14);
  b.ball(0xe3ceb0,0,1.202,0,.22,.118,.201);
  b.bar(0x7c4532,[0,.668,0],[0,.736,0],.305,.234,16)
    .box(0x986642,0,.707,.245,.085,.056,.022);
  for(const s of both){
    b.stroke(0x41291e,[[s*.159,.908,.224],[s*.214,1.199,.11],[s*.2,1.217,-.111],[s*.168,.962,-.197]],.043,9)
      .ball(0xbf7b37,s*.172,1.031,.217,.02);
  }
}
function glove(b,blue){
  const c=blue?0x80613c:0xa66a3d;
  b.ball(c,0,0,0,.115,.099,.129);
  for(let i=0;i<4;i++)b.ball(blue?0x906b41:c,(i-1.5)*.047,-.028,.097-.009*abs(i-2),.025,.047,.083,rot(.23,0,0),8);
  b.ball(c,.082,.032,.069,.043,.046,.079,rot(0,-.4,0));
}
export function spear(){
  const shaft=link(null,'Orange spear',b=>{
    b.bar(0xe7790f,[0,0,-.916],[0,0,.76],.061,.061,10)
      .bar(0xff9b09,[0,0,-.816],[0,0,.776],.064,.064,10)
      .bar(0x7f3d1d,[0,0,.715],[0,0,.802],.067,.067);
    b.lathe([[.734,.001,.001,0,0x897e85],[.819,.157,.085,0,iron],
      [1.205,.002,.002,0,0xf6f2fe]],4,rot(PI/2,0,0));
  },wet);
  shaft.userData.pose=()=>{};return shaft;
}
function pivot(parent,name,build){return link(parent,name,build)}
function limb(g,blue,s){
  const side=blue?'ParkA':'Ranger';
  const thigh=pivot(g,side+' thigh',b=>b.ball(blue?0x69422b:0x3d2a26,0,-.132,0,.124,.178,.129));
  const shin=pivot(g,side+' calf',b=>{
    b.ball(blue?0x965c28:0x452c20,0,-.119,0,.114,.167,.12);
    if(blue){
      b.bar(0xae6e29,[0,-.129,0],[0,-.065,0],.126,.126,10)
        .bar(0xf4b334,[0,-.11,0],[0,-.08,0],.13,.13,10);
    }
  });
  const shoe=pivot(g,side+' boot',b=>boot(b,blue));
  const arm=pivot(g,side+' upper arm',b=>{
    b.ball(blue?0x0eb6e8:0xeddad1,0,-.142,0,blue?.186:.13,.298,blue?.188:.127,rot(),14);
  });
  const wrist=pivot(g,side+' forearm',b=>{
    b.lathe([[-.326,.04,.04,0,blue?0x0968ab:0xc1a98d],[-.269,blue?.154:.113,blue?.162:.117],
      [-.063,blue?.171:.123,blue?.177:.123,0,blue?0x0eabe1:0xf3e4d0],
      [.039,blue?.159:.113,blue?.154:.109,0,blue?0x09b3e6:0xf5e3c6],
      [.119,.023,.025]],12);
    if(blue){
      trim(b,0,-.234,0,.143,.145,.077,11);
      b.ball(0x0bafe6,0,.013,0,.167,.133,.162,rot(),12);
    }
    else b.bar(0xf8dec6,[0,-.249,0],[0,-.143,0],.134,.127,12);
  });
  const palm=pivot(g,side+' glove',b=>glove(b,blue));
  if(s===1)palm.rotation.y=PI;
  return {thigh,shin,shoe,arm,wrist,palm,s};
}
const down=V(0,-1,0);
// Analytic two-link IK. Keep the hands on the load and the feet on the ground.
function bend(a,b,start,end,pole,l1,l2){
  const dir=end.clone().sub(start),dist=max(.001,dir.length());
  dir.multiplyScalar(1/dist);
  pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  const u=(l1*l1-l2*l2+dist*dist)/(2*dist),v=sqrt(max(0,l1*l1-u*u));
  a.position.copy(start);
  b.position.copy(start).addScaledVector(dir,u).addScaledVector(pole,v);
  const aim=b.position.clone().sub(start);
  a.scale.y=aim.length()/l1;
  a.quaternion.setFromUnitVectors(down,aim.normalize());
  aim.subVectors(end,b.position);
  b.scale.y=aim.length()/l2;
  b.quaternion.setFromUnitVectors(down,aim.normalize());
}
// Net motion sampled at the reversal, impact and pull. Each row contains
// frame, torso yaw / pitch, height, head pitch, right and left hand targets.
const throwKeys=[
  [26,0,.06,0,.14, -.53,.82,.49, .51,.85,.31],
  [28,.58,.09,-.04,.168, .08,1.04,.62, .49,1.05,.38],
  [31,1.67,.122,-.08,.176, .49,1.041,.395, .698,1.184,.123],
  [36,2.587,.018,-.042,.04, .374,1.352,-.316, -.703,1.578,-.66],
  [42,2.683,.055,-.055,.11, .42,1.481,-.414, -.722,1.564,-.703],
  [46,2.76,.025,-.053,.08, .63,.979,.054, -.37,1.562,-.809],
  [50,.83,.11,-.041,.045, .153,.97,.61, .74,1.47,-.4],
  [54,.162,-.072,0,-.256, -1.093,1.325,.224, .536,1.448,.627],
  [59,.023,-.084,.039,-.292, -1.191,1.511,.105, .396,1.348,.71],
  [69,.007,.025,.005,-.139, -1.127,1.311,.095, .271,1.077,.814],
  [76,-.07,.202,-.038,.12, -.86,.899,.401, .21,.907,.772],
  [81,-.078,.243,-.117,.228, -.351,.648,.787, .149,.809,.793],
  [86,.077,.291,-.149,.199, -.103,.645,.799, .153,.687,.836],
  [97,.184,.461,-.196,.123, -.071,.62,.964, .081,.642,.968],
  [111,.232,.49,-.214,.129, -.05,.654,.931, .093,.683,.978],
  [115,-.049,-.296,-.038,-.312, -.07,.839,.706, .074,.831,.698],
  [120,-.182,-.62,.012,-.397, -.075,1.581,.411, .088,1.56,.409],
  [125,-.191,-.64,.01,-.411, -.074,1.793,.381, .085,1.772,.38],
  [131,-.188,-.571,.012,-.352, -.065,1.653,.462, .074,1.64,.451],
  [137,-.093,-.28,-.024,-.125, -.086,1.209,.61, .089,1.204,.63],
  [141,-.057,.119,-.104,.115, -.296,.947,.605, .28,.814,.626],
  [146,-.016,.16,-.14,.138, -.404,.973,.526, .414,.806,.54],
  [151,0,.072,0,.211, -.516,.678,.339, .506,.659,.224],
  [157,0,.01,0,.122, -.597,.563,.089, .598,.561,.073],
  [164,0,-.062,0,.04, -.471,.832,.553, .47,.824,.568]
];
function castPose(f){
  let i=0;
  while(i<throwKeys.length-2&&throwKeys[i+1][0]<f)i++;
  const a=throwKeys[i],b=throwKeys[i+1],prev=throwKeys[i-1]||a,next=throwKeys[i+2]||b;
  const span=b[0]-a[0],t=saturate((f-a[0])/span);
  // Match velocity across unevenly spaced keys, stopping at each reversal.
  function slope(p,q,r,j){
    if((q[j]-p[j])*(r[j]-q[j])<=0)return 0;
    return span*(r[j]-p[j])/(r[0]-p[0]);
  }
  return a.map((value,j)=>value+(b[j]-value)*t*t*(3-2*t)
    +t*(1-t)*((1-t)*slope(prev,a,b,j)-t*slope(a,b,next,j)));
}
function actor(blue){
  const root=anchor(null,blue?'Fisher':'Watchman');
  const g=anchor(root,'Centre of gravity');
  const body=link(g,blue?'Hooded parka':'Overalls',blue?makeCoat:makeApron);
  const hem=blue?link(g,'Swinging hem',coatTail,fabric,0,.787,0):null;
  const head=link(body,blue?'Fur hood':'Bandana',b=>face(b,blue),fabric,0,blue?1.503:1.425,.038);
  if(blue)body.scale.set(.975,1.056,.981);
  else body.scale.set(1.036,1.014,1.045);
  const limbs=both.map(s=>limb(g,blue,s));
  const prop=root.userData;
  prop.grip=anchor(limbs[1].palm,'Rope anchor',0,.03,.025);
  if(!blue){prop.weapon=spear();limbs[0].palm.add(prop.weapon)}
  prop.pose=(t=0,action='idle',phase=0)=>{
    const shot=prop.motion;
    const carry=shot?.load??Number(action==='carry');
    const run=shot?.speed??Number(action==='run'||action==='carry');
    const cast=shot?.cast??(action==='fish'?26+(t%2.31)*60:-1);
    const castMix=smooth(26,31,cast)*(1-smooth(138,157,cast));
    const pose=castMix?castPose(cast):null;
    const blend=(value,j)=>pose?value+(pose[j]-value)*castMix:value;
    const hit=shot?.flinch??Number(action==='hit'),dead=action==='dead';
    const drive=shot?.drive??run,turn=shot?.turn||0,dip=shot?.dip||0,give=shot?.reach||0;
    const step=shot?.phase??((t*60-836)*PI*.075+PI/2+phase);
    const swing=sin(step),breath=sin(3.83*t+phase);
    const attack=shot?.throw??Number(action==='attack'),stab=shot?.thrust??attack;
    const stride=run*(1-castMix);
    const rise=blend(stride*(.01+.082*swing*swing)*(1-.23*carry)-.104*dip-.027*give,3)+.016*breath;
    const twist=shot?.twist||0;
    const pitchCarry=carry*(1-run)*.029;
    g.position.y=dead?.336:rise;
    g.rotation.z=dead?1.52:stride*.033*swing-.078*turn+(shot?.roll||0);
    const wind=pose?pose[1]*castMix/2.76:0;
    g.position.x=dead?.65:-.035*wind+.035*stride*cos(step)+.011*sin(t*2.13+phase);
    body.rotation.x=blend(drive*(blue?.191:.168)-.10*carry-.398*hit+.17*stab
      +(blue?.015:.031)+pitchCarry+.078*give+.12*(run-drive)+.022*breath,2);
    body.rotation.y=blend(run*(blue?.306:.232)*(1-.67*carry)*sin(step+.31)
      -.29*stab+.17*turn+.053*sin(t*2.4+phase)+twist,1);
    body.rotation.z=stride*.047*sin(step-.44)-.039*turn-.062*give+.012*breath;
    body.position.z=-.665*body.rotation.x;
    body.updateMatrix();
    if(blue){
      hem.position.set(0,.739+.037*run,.006).applyMatrix4(body.matrix);
      hem.rotation.set(.026+.185*drive-.18*castMix,body.rotation.y-.41*stride*swing-.67*twist-.23*turn-.73*wind,
        .156*stride*sin(step-.56)+.059*turn,'YXZ');
      hem.scale.set(.983+.069*run,.998+.011*breath,1+.108*run);
    }
    head.rotation.set(blend((blue?.154:-.084)-.063*drive-.034*carry-.43*hit+.012*breath+.036*give,4),
      (-.68+.47*castMix)*body.rotation.y+.042*sin(t*1.96+phase)+.069*turn,
      .021*breath-.083*hit-.025*stride*swing+.037*turn);
    for(const l of limbs){
      const s=l.s,reach=s*swing;
      const stepAt=footfall(step,s,blue?T.stride:4.08);
      const pivotLift=castMix*.081*sin(PI*max(0,wind))*(s===1?1:.32);
      const flight=stride*stepAt.lift;
      const standingZ=(1-castMix)*(blue?.019:.065)*s+castMix*(.231*s-.034);
      // Cancel the hip's sideways weight shift and roll while the sole is planted.
      const foot=l.shoe.position.set((blue?.158:.146)*s-g.position.x,
        .108-rise+.255*flight+pivotLift, stride*(stepAt.z-.031)+(1-stride)*standingZ);
      foot.applyAxisAngle(Z,-g.rotation.z);
      if(blue)l.shoe.scale.set(1.041,1.035,1.01);
      l.shoe.rotation.set(stride*stepAt.pitch,s*.139+.51*wind,s*flight*.105-g.rotation.z);
      const hip=V((blue?.157:.132)*s,.643,0).applyMatrix4(body.matrix);
      bend(l.thigh,l.shin,hip,foot,V(s*.123,0,1),.338,.317);
      const shoulder=V((blue?.391:.313)*s,blue?1.181:1.101,.009).applyMatrix4(body.matrix);
      const hand=V(s*((blue?.61:.483)+.017*breath),(blue?.507:.596)+.023*breath,.076+.045*sin(t*2.4+phase+s));
      const driver=sin(step-.23)*s;
      hand.lerp(blue?V(s*(.505+.042*driver),.823-.178*driver+.077*driver*driver,.239-.424*driver)
                     :V(s*.464,.892-.164*driver,.225-.41*driver),run);
      // Both hands absorb the weight at the same height as the incoming stack.
      hand.lerp(V(.449*s+.219*twist,.911+.07*hit+.014*driver*run-rise+.057*(shot?.lift||0)+.056*give,
        .536-.051*hit-.262*s*twist+.12*give),carry);
      if(pose)hand.lerp(V().fromArray(pose,s===1?8:5),castMix);
      l.palm.rotation.set(blue?(pose&&cast<150?.07:(1-run)*1.093+.286*run-.672*carry):.03,s===1?PI:0,.072*s,'YXZ');
      if(!blue&&s===-1){
        // The watchmen carry their spears upright through the gate and
        // shoulder them in the woods. The keeper stays at the cabin.
        const f=t*60;
        const ready=prop.ready??(phase===1?0:Math.max(
          smooth(896,911,f)*(1-smooth(1365,1416,f)),
          smooth(1952,1972,f)*(1-smooth(2385,2424,f)),
          phase===0||Math.abs(phase-2.13)<.01?smooth(2934,2950,f):0
        ));
        const up=ready+(1-ready)*attack;
        hand.set(-.461+.085*stab,1.043-.052*run*reach+up*.294+.11*attack-.19*stab+.023*breath,
          .363-.052*run*reach-.258*up+.564*stab-.08*attack);
        const angle=(1-ready)*(-PI/2+.135*run+.053*run*reach)+ready*(-.128+.112*run*reach)+.047*breath;
        prop.weapon.rotation.set(angle,ready*.078,0);
      }
      if(hit)hand.lerp(shot?V(.401*s,1.032,.537):V(.721*s,1.206,.059),hit);
      l.palm.position.copy(hand);
      const pole=V(s*(blue?.532:.247),-.465,-1.202);
      if(run>.01)pole.lerp(V(s*.81,-.299,-.566),run);
      if(carry>.01)pole.lerp(V(s*.613,-1.162,-.531),carry);
      bend(l.arm,l.wrist,shoulder,hand,pole,blue?.368:.305,blue?.395:.324);
      if(blue){
        const dir=hand.clone().sub(l.wrist.position).normalize();
        l.palm.quaternion.setFromUnitVectors(Z,dir);
        l.palm.rotateZ(-s*(.711+.859*carry));
        l.palm.scale.setScalar(1-.179*carry);
      }
    }
  };
  prop.pose();return root;
}
export function hunter(){return actor(true)}
export function guard(){return actor(false)}

// The queue shares two compact drawables per guest. Only one shoulder is articulated.
const guestYellow=new THREE.Color(1.29,1.26,.001);
const queueFabric=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});
queueFabric.onBeforeCompile=program=>{
  // The yellow down absorbs less of the ambient light between successive rows.
  program.fragmentShader=program.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float yellowPanel = smoothstep(.37,.75,min(diffuseColor.r,diffuseColor.g)-diffuseColor.b);
    totalEmissiveRadiance += diffuseColor.rgb*(.115+.30*yellowPanel);
  `);
};
function makeGuest(b){
  const boot=0x40353d, wool=0xfffbfa, yellow=guestYellow, coat=0xfffb00, hair=0x4d4e56;
  for(const s of both){
    const x=s*.128;
    b.ball((p,j)=>p.z>.46&&Math.sin(j*2.28)>.03?0x8a8381:boot,x,.085,.056,.115,.092,.193,rot(0,s*.099,0),8)
      .lathe([[.062,.1,.101,0,boot,x],[.283,.114,.107,0,0x393438,x],
        [.292,.117,.108,0,wool,x],[.353,.117,.109,0,wool,x],
        [.361,.119,.118,0,0x211d2a,x],[.633,.129,.138,0,0x181621,x]],8);
  }
  b.lathe([[.508,.002,.002,0,0xaa7000],[.515,.282,.242,0,0xeac703],
    [.637,.292,.254,0,coat],[.837,.274,.217,0,yellow],[1.059,.307,.249,0,yellow],
    [1.158,.242,.213,0,0xfff025],[1.204,.006,.005]],10);
  b.stroke(0x854d19,[[-.128,.824,.214],[-.064,.882,.236],[.074,.882,.236],[.145,.824,.222]],.029,5,5)
    .ball(0x552e22,0,.888,.247,.062,.026,.023,rot(),6)
    .ball(yellow,.309,.909,.028,.124,.29,.128,rot(-.245,0,.083),8)
    .ball(boot,.335,.601,.118,.093,.143,.104,rot(),8)
    .bar(0x665f60,[.334,.642,.102],[.328,.714,.069],.118,.111,8)
    .lathe([[.997,.172,.166,.036,0xb8b1a6],[1.034,.304,.297,.073,0xebdee0],
       [1.122,.344,.319,.064,wool],[1.199,.337,.302,.056,wool],
       [1.255,.282,.248,.036,0xfffcf8],[1.291,.105,.095,.044,wool]],12)
    .ball(0xffc6b1,0,1.36,.115,.178,.168,.206,rot(),10)
    .ball(0xffcab4,0,1.352,.31,.033,.038,.046,rot(),6)
    .ball(hair,0,1.489,.028,.182,.14,.193,rot(),10);
  for(const s of both){
    b.ball(0x281c23,s*.071,1.377,.31,.018,.022,.014,rot(),6)
      .ball(ink,s*.073,1.403,.31,.051,.015,.014,rot(0,.35*s,.138*s),6)
      .ball(hair,s*.139,1.46,.114,.068,.108,.115,rot(.33,0,s*.28),7);
  }
  const strands=[
    [-.132,1.48,.091, -.225,1.651,-.026,.112],
    [.011,1.49,.121, .087,1.716,-.015,.156],
    [.117,1.478,.095, .207,1.676,.012,.103],
    [-.067,1.491,.092, -.118,1.694,-.071,.133],
    [.048,1.473,-.034, .097,1.668,-.201,.13],
    [.001,1.518,.172, -.043,1.362,.297,.105],
    [.096,1.468,.092, .144,1.377,.25,.095],
  ];
  for(const [x,y,z,u,v,w,radius] of strands){
    const p=V(.85*x,1.498+.85*(y-1.49),.85*z),q=V(.85*u,1.498+.85*(v-1.49),.85*w);
    const d=p.distanceTo(q),r=.85*radius;
    b.lathe([[0,r,r,0,hair],[d*.56,r*.71,r*.7,0,0x53555b],[d,.002,.002,0,0x5e6064]],6,axis(p,q),p);
  }
}
export function customer(){
  const r=anchor(null,'Guest'),body=link(r,'Yellow down jacket',makeGuest,queueFabric);
  const arm=link(body,'Waving sleeve',b=>{
    b.ball(guestYellow,0,-.181,0,.121,.278,.124,rot(),7)
      .bar(0x66574d,[0,-.415,0],[0,-.346,0],.114,.12,7)
      .ball(0x413637,0,-.503,.034,.106,.119,.106,rot(),7)
      .ball(0x59443a,.083,-.493,.074,.036,.059,.052,rot(),5);
    for(const x of [-.054,0,.054])b.ball(0x6b5853,x,-.561,.086,.03,.039,.05,rot(),5);
  },queueFabric,-.27,1.088,.011);
  r.userData.pose=(t=0,receive=0,phase=0)=>{
    const k=t*4.07+phase,h=t*1.61+phase*3.143;
    const wave=smooth(.353,.851,sin(h));
    body.rotation.y=.102*sin(k*.622)+.013-.094*receive;
    body.rotation.x=.059+.039*sin(k)+.095*receive;
    body.scale.y=1+.013*sin(k)+.039*wave;
    arm.rotation.set((-.19-wave*(2.49+.438*sin(t*14.23+phase)))*(1-receive)-1.95*receive,
      .08+.14*receive,-.127-wave*.127+.12*sin(k));
  };
  r.userData.pose();return r;
}

// Use the view-space fur normal to darken the last fraction of the silhouette.
// Choreography clones the material once per animal. Keep the shader on clones.
class PolarCoat extends THREE.MeshStandardMaterial {
  constructor(){super({vertexColors:true,roughness:.94});}
  onBeforeCompile(program){
    program.fragmentShader=program.fragmentShader.replace('#include <opaque_fragment>',`
      float facingBear=abs(dot(normal,normalize(vViewPosition)));
      float edgeBear=1.-smoothstep(.08,.229,facingBear);
      float hitBear=clamp(emissive.r*5.26,0.,1.);
      float snowBear=smoothstep(.39,.89,diffuseColor.r);
      vec3 neutralBear=outgoingLight*vec3(.958,1.031,1.008);
      float furLight=dot(neutralBear,vec3(.22,.67,.11));
      vec3 icyBear=mix(neutralBear,vec3(.983,1.,1.02)*furLight,.46);
      icyBear=mix(icyBear,vec3(.847,.857,.878),.59*(1.-smoothstep(.68,1.55,furLight)));
      outgoingLight=mix(outgoingLight,icyBear,snowBear*(1.-hitBear));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.75,.64,.61),.47*(1.-snowBear));
      outgoingLight+=hitBear*vec3(.002,.29,.253)*smoothstep(.23,.82,furLight);
      outgoingLight*=mix(vec3(1.),vec3(1.,.57,.58),hitBear*(1.-smoothstep(.25,.87,facingBear)));
      outgoingLight*=1.-edgeBear*.154;
      #include <opaque_fragment>`);
  }
}
const polarCoat=/* @__PURE__ */ new PolarCoat();
class PolarEdge extends THREE.MeshStandardMaterial {
  constructor(){super({side:THREE.BackSide});}
  onBeforeCompile(program){
    program.vertexShader=program.vertexShader.replace('#include <begin_vertex>',
      'vec3 transformed=position+normal*.0076;');
    program.fragmentShader=program.fragmentShader.replace('#include <opaque_fragment>',
      'outgoingLight=vec3(.089,.082,.106)+emissive*.22;\n#include <opaque_fragment>');
  }
}
const polarEdge=/* @__PURE__ */ new PolarEdge();
function bearBody(b){
  // High haunch, narrower lumbar arch, scapular ridge and a deep throat.
  b.lathe([
    [-1.084,.003,.003,-.684,0xe0e1e3],[-1.039,.181,.199,-.683,0xeeeeee],
    [-.967,.313,.322,-.697,0xf3f3f3],[-.863,.394,.391,-.716,0xf6f7f8],
    [-.704,.440,.438,-.723,0xf9fafa],[-.526,.431,.422,-.710,0xf8f8f8],
    [-.328,.390,.391,-.702,0xf6f7f9],[-.105,.376,.376,-.687,0xf5f7f8],
    [.081,.393,.402,-.687,0xf7f7f8],[.240,.424,.441,-.704,0xf8f9fa],
    [.392,.426,.453,-.722,0xfbfbfb],[.526,.400,.426,-.736,0xfafbfc],
    [.650,.361,.394,-.734,0xfafafb],[.773,.329,.358,-.720,0xf9f9fa],
    [.855,.302,.307,-.711,0xf6f6f7],[.940,.274,.255,-.708,0xf4f5f6],
    [1.012,.217,.202,-.709,0xf1f2f3],[1.084,.104,.106,-.703,0xededed],
    [1.122,.003,.003,-.70,0xeaeaea]
  ],24,rot(PI/2));
  b.ball(0xeeeeef,0,.703,-1.002,.062,.062,.109,rot(.32),10);
}
function bearHead(b){
  b.lathe([
    [-.311,.002,.002,.005,0xeeeeee],[-.239,.213,.195,.004,0xf5f5f5],
    [-.151,.294,.262,.003,0xf8f8f9],[-.047,.320,.284,.013,0xfdfdfd],
    [.045,.309,.275,.014,0xfdfdfd],[.159,.268,.235,.017,0xfcfcfc],
    [.243,.218,.180,.027,0xfafafb],[.302,.174,.144,.039,0xf7f7f7],
    [.369,.162,.118,.051,0xf8f8f8],[.434,.150,.100,.053,0xf9f9f9],
    [.493,.130,.082,.052,0xf7f7f7],[.525,.088,.060,.051,0xe7e7e8],
    [.541,.003,.003,.054,0xd7d7d7]
  ],24,rot(PI/2));
  for(const s of both){
    b.ball(0xeeeeef,s*.254,.17,-.037,.071,.106,.040,rot(-.31,s*.73,-s*.43),15)
      .ball(0xb2878c,s*.271,.191,-.019,.048,.072,.022,rot(-.26,s*.69,-s*.42),13)
      .ball(0x805256,s*.277,.183,-.012,.035,.046,.018,rot(-.32,s*.69,-s*.4),12)
      .ball(0xf4f4f4,s*.249,.118,.022,.059,.082,.067,rot(),11)
      .ball(0x887b7c,s*.162,.055,.254,.046,.031,.036,rot(0,s*.61,s*.23),12)
      .ball(0x100e0e,s*.156,.051,.269,.035,.029,.033,rot(0,s*.62,s*.28),13)
      .ball(0xf8f8f7,s*.149,.062,.297,.006)
      .ball(0xf9f9f9,s*.169,.106,.195,.103,.037,.061,rot(0,s*.54,s*.31),12)
      .ball(0xf5f5f5,s*.071,-.101,.410,.089,.068,.109,rot(),12)
      .ball(0x635758,s*.131,-.098,.446,.007)
      .ball(0x665858,s*.107,-.118,.485,.006)
      .ball(0x605455,s*.126,-.127,.462,.007)
      .lathe([[-.234,.001,.001,0,0xfff8e7],[-.196,.019,.020],[-.142,.026,.031]],9,rot(),V(s*.103,0,.418));
    for(const d of [.026,.064])b.lathe([[-.190,.010,.009,0,0xfff8e9],[-.163,.019,.017],[-.139,.019,.016]],8,rot(),V(s*d,0,.448));
  }
  b.ball(0x161416,0,-.043,.522,.089,.051,.043,rot(.34,0,0),17)
    .ball(0x392f32,0,-.016,.537,.047,.012,.016)
    .ball(0x390916,0,-.163,.313,.148,.026,.16)
    .ball(0x48061d,0,-.194,.244,.141,.103,.111);
}
export function bear(){
  const r=anchor(null,'Polar bear'), pivot=anchor(r,'Balance',0,.65,0),
        g=anchor(pivot,'Shoulder girdle',0,-.65,0);
  const body=link(g,'White coat',bearBody,polarCoat);
  const head=link(body,'Polar bear head',bearHead,fabric,0,.767,.847);
  const jaw=link(head,'Lower jaw',b=>{
    b.ball(0xf6f6f6,0,-.047,.135,.145,.073,.193,rot(),14)
      .ball(0x580e26,0,-.004,.135,.122,.048,.163,rot(),13)
      .ball(0xc73854,0,.019,.154,.086,.027,.111);
    for(const s of both)b.lathe([[.018,.020,.017,0,0xf5f3e6],[.078,.001,.001]],7,rot(),V(s*.091,0,.217));
  },fabric,0,-.174,.151);
  r.userData.mouth=anchor(head,'Bite',0,-.216,.357);
  const legs=[];
  for(const s of both)for(const k of both){
    const front=k===1;
    const limb=link(g,front?'Foreleg':'Haunch',b=>{
      const o=front?-.067:.058, j=front?1:1.095;
      b.lathe([
        [-.463,.012,.012,o,0xececee],[-.435,.112,.119,o,0xf0f0f1],
        [-.371,.170,.175,o,0xf3f3f4],[-.305,.189,.207,o*.88,0xf4f4f5],
        [-.185,.212,.238*j,o*.64,0xf5f5f6],[-.065,.222,.265*j,o*.29,0xf8f8f8],
        [.065,.215,.258*j,0,0xf8f8f8],[.161,.177,.209*j,.007,0xf8f8f8],
        [.238,.109,.133*j,.014,0xf8f8f8],[.275,.017,.021,.012,0xf8f8f8]
      ],18);
    },fabric,.264*s,.72,front?.468:-.639);
    const shank=link(limb,front?'Forearm':'Hock',b=>{
      b.lathe([
        [-.357,.001,.001,.018,0xe1e2e2],[-.322,.117,.123,.015,0xf1f1f2],
        [-.224,.144,.147,.003,0xf3f3f4],[-.110,.156,.162,front?-.011:-.024,0xf4f4f5],
        [-.029,.170,.173,-.009,0xf6f6f7],[.048,.168,.172,0,0xf6f6f7],
        [.117,.123,.125,0,0xf6f6f7],[.151,.002,.002,0,0xf6f6f7]
      ],16);
    },fabric,0,-.344,front?-.061:.055);
    const paw=link(shank,'Bear paw',b=>{
      b.ball(0xf4f4f4,0,.009,.042,.150,.120,.180,rot(.19,0,0),16)
        .ball(0x796e6d,0,-.107,.059,.079,.011,.077);
      for(let j=-2;j<=2;j++){
        const x=j*.048,z=.154-j*j*.012;
        b.ball(0xf2f2f3,x,-.035,z,.050,.064,.076,rot(),9)
          .ball(0x362d31,x*1.06,-.066,z+.053,.014,.017,.035,rot(.19,0,0),8)
          .ball(0x695660,x,-.096,z-.002,.018,.011,.019,rot(),7);
      }
    },fabric,0,-.283,.002);
    legs.push({limb,shank,paw,s,k});
  }
  const furMeshes=[];
  r.traverse(o=>{if(o.isMesh){o.material=polarCoat;furMeshes.push(o)}});
  for(const mesh of furMeshes){
    const border=new THREE.Mesh(mesh.geometry,polarEdge);
    border.name='Bear silhouette';
    border.castShadow=border.receiveShadow=false;
    mesh.add(border);
  }
  const foot=V(), groundPoint=(paw,dx,dy,dz)=>{
    foot.set(dx,dy,dz);
    for(let o=paw;o!==r;o=o.parent)foot.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position);
    return foot.y;
  };
  r.userData.pose=(t=0,action='idle',id=0,stand=0,hit=-1,view='h',travel=0)=>{
    const attack=action==='attack', carry=action==='carry';
    const rear=saturate(stand),straight=id%2===0;
    const elapsed=hit>=0?hit:action==='dead'?.6:0;
    const injured=hit>=0||action==='dead'||action==='hit';
    const knocked=injured?smooth(-.037,.053,elapsed):0;
    const verticalFall=view==='v'&&(id===6||id===8);
    const upwards=!verticalFall&&(id===6||id===8||id===11);
    const prone=id===4||upwards;
    const side=(id===1||id===3||id===7||id===10||id===12)?-1:1;
    const impact=injured?smooth(0,.094,elapsed)*(1-smooth(.095,.333,elapsed)):0;
    const tip=injured?smooth(.112,.392,elapsed):0;
    const land=injured?smooth(.239,.461,elapsed):0;
    const rebound=injured?sin(saturate((elapsed-.206)/.317)*PI):0;
    const curl=verticalFall?smooth(.052,.389,elapsed):0;
    // Footfall follows travelled distance, independent of the film's attack frame numbers.
    const lunge=attack?.17*sin(PI*rear)*(1-knocked):0;
    const crouch=carry?.27*sin(PI*rear):0;
    const gait=(action==='idle'?0:1-rear)*(1-knocked);
    const phase=travel*tau/2.19+id*.81;
    const spine=cos(phase),sway=sin(phase),low=.93;
    const stretch=gait*low*spine;
    const pitch=-(straight?1.237:1.214)*rear;
    const gape=attack?max(smooth(.12,.68,rear),.49*lunge):0;
    pivot.rotation.order='YXZ';
    pivot.rotation.x=pitch-.121*lunge+.036*gait*sway+.215*impact+.118*tip-.063*land;
    pivot.rotation.y=.033*gait*sway+(upwards?-.094:.109)*impact*side;
    pivot.rotation.z=.033*gait*sway+side*(prone?
      (upwards?-.37*impact+.153*tip+.31*land:.29*knocked+.36*tip-.12*land):
      (1.49*tip+.176*rebound+.156*impact));
    if(verticalFall){
      pivot.rotation.z=.34*knocked+1.23*curl+.17*rebound;
      pivot.rotation.y-=.19*impact+(id===6?.905:1.036)*curl;
      pivot.rotation.x+=.08*curl;
    }
    pivot.position.x=-.291*curl;
    pivot.position.z=-.191*curl;
    pivot.position.y=.651+.64*sin(-pitch)+.022*rear+.755*lunge-.076*crouch
      +gait*(.037+.073*low*max(0,spine))+.175*impact-(prone?.173:.143)*tip+.048*rebound;
    body.scale.set(1.05+.064*rear+.057*knocked,1.002+.013*rear,1+.063*stretch+.043*lunge-.038*knocked);
    body.position.y=.008*sin(t*4.28+id)-.042*tip;
    body.rotation.set(.036*gait*sway-.006*rear+.034*impact,-.041*side*tip,.018*stretch);
    head.position.set(0,.712+.029*rear-.016*carry-.088*tip,.856+.071*rear+.029*lunge);
    const turnToFish=straight?-.217*rear:.137*rear;
    head.rotation.set(.126+.062*gait*sin(phase-.41)+(straight?.116:.611)*rear-.187*lunge
        +.025*carry+.155*tip-.161*rebound,
      turnToFish+.045*cos(t*2.34+id)-side*.144*tip+.062*impact,.032*sway-.055*tip+.123*rear*(straight?0:1));
    jaw.rotation.x=.014+gape*(straight?1.06:.163)+(carry?.22:0)+.104*tip+.117*impact;
    let floor=10;
    for(const {limb,shank,paw,s,k:f} of legs){
      const front=f===1, near=s===1, reach=front&&straight?rear:0;
      const q=phase+(near?-.17:.34)+(front?.714:-.12);
      const stride=cos(q)*low, swing=sin(q), ext=max(0,stride);
      // The shoulder leads the wrist into contact, while the hip and heel
      // unfold in the opposite direction and leave the snow a few frames later.
      const launch=front?.581:1.465;
      const raised=front?(straight?.701:1.22):(straight?1.157:.775);
      const move=front?.307-.799*stride:-.105+.89*stride;
      const bend=front?-.57-.394*max(0,-stride):.591+.158*max(0,stride);
      const rest=front?.23:-.236;
      let upper=rest+(move-rest)*gait, lower=front?-.474:.496;
      lower+=(bend-lower)*gait;
      upper+=(launch-upper)*lunge;
      lower+=((front?-.78:.201)-lower)*lunge;
      upper+=(raised-upper)*rear;
      lower+=((front?-.651:.234)-lower)*rear;
      const sprawl=front?-.728:.563;
      const rag=upwards?(front?-.936:(near?.78:-.468)):(id===4?(front?1.17:.483):
        id===5?(front?.068:-.031):id===7||id===10?(front?.40:.43):sprawl);
      upper+=(rag-upper)*knocked+(.31*impact+.178*rebound)*s;
      lower+=((front?-.49:.659)-lower)*knocked;
      if(verticalFall){
        upper+=(front?.28:(s===1?.09:.86))*impact;
        upper+=(front?.587:-.838)*curl;
        lower+=(front?.246:-.186)*curl;
      }
      const out=upwards?(front?.21:.612-.449*land):id===4?(front?.88:.786):
          id===1||id===3||id===5?(front?.344:.676)*(1-.987*tip):.22;
      const spread=(front?.085:.078)+rear*(front?(straight?1.067:.791):.102)
          +(front?.678:.131)*lunge+out*knocked+.113*impact+gait*(front?.133:.204);
      limb.rotation.set(upper,0,s*(spread+(verticalFall&&!front?.208*impact:0)));
      limb.scale.set(front?1.06:1.083,1+.087*lunge+.072*ext*gait,1.048);
      limb.position.set(s*((front?.292:.276)+.055*rear+.055*lunge+.034*gait),
        .748-.087*crouch+.025*rear-.087*gait*stride*stride-.039*knocked,
        (front?.443:-.631)+(front?.047:-.078)*stretch+(front?.043:-.099)*lunge);
      shank.rotation.set(lower,.073*s*impact,-s*(.758*reach+.077*lunge+.16*knocked));
      const trail=front?0:1.175*lunge+1.296*ext*gait;
      paw.scale.set(1.044,1.06,1.146);
      paw.rotation.set(-(upper+lower+pitch)*.872+.193*gait*max(0,-swing)
         +trail+(front?.421:.023)*rear+.322*knocked+(front?.387:0)*lunge,0,
         -.068*s*gait*swing-.162*s*knocked);
      floor=min(floor,groundPoint(paw,0,-.116,.032),groundPoint(paw,0,-.089,.196));
      if(injured)floor=min(floor,groundPoint(paw,.142,0,.042),groundPoint(paw,-.142,0,.042),
        groundPoint(paw,0,.116,.023),groundPoint(paw,0,.012,-.127));
    }
    // A brief unsupported phase is intentional during a bound or roll.
    if(!injured){
      const air=low*gait*max(0,cos(phase-.15))**2*.106;
      pivot.position.y+=max(-.141,min(.141,air-floor))*(1-lunge)*(1-.42*crouch);
    }else pivot.position.y+=max(0,min(.265,-.03-floor));
  };
  // Solve only the last portion of the grab. The shoulder and elbow aim
  // at the live stack in world coordinates, without scaling the skeleton.
  r.userData.grab=(point,weight)=>{
    pivot.position.y+=.138*weight;
    r.updateMatrixWorld(true);
    const left=new THREE.Vector3(1,0,0).applyQuaternion(r.quaternion);
    for(const {limb,shank,paw,s,k} of legs){
      if(k!==1)continue;
      const target=point.clone().addScaledVector(left,s*.226);
      const shoulder=limb.getWorldPosition(V());
      const reach=target.distanceTo(shoulder);
      const original=[limb,shank].map(m=>m.quaternion.clone());
      for(let step=0;step<5;step++){
        for(const joint of [shank,limb]){
          const p=joint.getWorldPosition(V());
          const inv=joint.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
          const tip=paw.getWorldPosition(V()).sub(p).applyQuaternion(inv).normalize();
          const goal=target.clone().sub(p).applyQuaternion(inv).normalize();
          const rot=new THREE.Quaternion().setFromUnitVectors(tip,goal);
          joint.quaternion.premultiply(rot);
          joint.updateMatrixWorld(true);
        }
      }
      const interest=weight*(.95-.27*smooth(.84,1.4,reach));
      limb.quaternion.slerp(original[0],1.-interest);
      shank.quaternion.slerp(original[1],1.-interest);
      paw.rotation.x*=1.-interest*.62;
    }
    r.updateMatrixWorld(true);
  };
  r.userData.pose();return r;
}

const scales=[
  [0,0xfffaf5],[.265,0xfcfaf5],[.47,0xf1f4ef],[.52,0xc6ecdb],
  [.58,0x43e7bd],[.655,0x0c98b9],[.731,0x1d1fc5],[.83,0x100699],[1,0x0b0352]
];
const fishClock={value:0};
function tunaSkin(submerged){
  const skin=wet.clone();
  skin.roughness=submerged?.345:.282;skin.metalness=.02;
  if(submerged)skin.defines={...skin.defines,SUBMERGED_TUNA:1};
  skin.onBeforeCompile=shader=>{
    shader.uniforms.fishClock=fishClock;
    shader.vertexShader=`
      varying vec3 bodyLocal; varying vec3 bodyWorld; varying float depthFish;
      #ifdef SUBMERGED_TUNA
        attribute vec3 swimStroke;
        // A travelling lateral wave bends the tail, finlets and caudal fork
        // together. The steering bias points to the inside of a turn.
        vec2 bendFish(float z) {
          float arm=max(0.,.57-z);
          float phase=swimStroke.x+3.78*z;
          float wave=swimStroke.y*sin(phase)+swimStroke.z;
          return vec2(arm*arm*wave,arm*(arm*3.78*swimStroke.y*cos(phase)-2.*wave));
        }
      #endif
    `+shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      #ifdef SUBMERGED_TUNA
        objectNormal.z-=objectNormal.x*bendFish(position.z).y;
        objectNormal=normalize(objectNormal);
      #endif
    `).replace(
      '#include <begin_vertex>',`#include <begin_vertex>
        mat4 swimmer=modelMatrix;
        #ifdef USE_INSTANCING
          swimmer=swimmer*instanceMatrix;
        #endif
        bodyLocal=position;
        depthFish=-swimmer[3].y;
        #ifdef SUBMERGED_TUNA
          vec2 stroke=bendFish(position.z);
          transformed.x+=stroke.x;
          transformed.z+=.41*stroke.x*stroke.x;
        #endif
        bodyWorld=(swimmer*vec4(transformed,1.)).xyz;
      `);
    shader.fragmentShader='varying vec3 bodyLocal; varying vec3 bodyWorld; varying float depthFish; uniform float fishClock;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
        float z=bodyLocal.z;
        // Streak of reflected skylight along the dorsal ridge.
        float stripe=exp(-pow(abs(bodyLocal.x-.053-.009*sin(6.*z)),2.)*9400.);
        float crest=stripe*smoothstep(.097,.165,bodyLocal.y)*(1.-smoothstep(.076,.36,abs(z-.14)));
        float facing=max(0.,dot(normal,normalize(vViewPosition)));
        float nacre=pow(max(0.,1.-facing),3.);
        float blue=smoothstep(.015,.143,bodyLocal.y)*(1.-smoothstep(.43,.631,z));
        #ifdef SUBMERGED_TUNA
          float sunlight=sin(5.5*bodyWorld.x+fishClock*1.85)+cos(7.5*bodyWorld.z-fishClock*2.05);
          float scattering=.98*smoothstep(.393,1.48,depthFish);
          float silver=(1.-smoothstep(-.052,.105,bodyLocal.y))*smoothstep(.048,.113,abs(bodyLocal.x));
          outgoingLight*=vec3(.168,.803,.625)*(.89+.096*sunlight);
          outgoingLight+=vec3(.001,.014,.132)+vec3(.004,.002,.095)*blue;
          outgoingLight+=vec3(.068,.589,.094)*silver*(1.-smoothstep(.54,1.02,depthFish));
          outgoingLight+=vec3(2.43,1.37,.83)*crest*(1.-smoothstep(.46,.855,depthFish));
          float tip=smoothstep(.227,.287,bodyLocal.y)*smoothstep(.116,.21,z);
          outgoingLight+=vec3(1.7,.36,.074)*tip*(1.-smoothstep(.45,.765,depthFish));
          outgoingLight=mix(outgoingLight,vec3(.039,.79,.735),scattering);
        #else
          // The dorsal stripe reflects blue sky even between adjacent fish.
          outgoingLight+=vec3(.008,.006,.091)*blue;
          outgoingLight+=vec3(.048,.051,.131)*nacre+vec3(.64,.75,.98)*crest*.34;
          float gill=exp(-pow(abs(z-.437),2.)*46.-pow(abs(bodyLocal.y-.046),2.)*380.);
          outgoingLight+=vec3(.012,.159,.065)*gill;
          outgoingLight+=vec3(.036,.048,.039)*(1.-smoothstep(-.095,.04,bodyLocal.y));
        #endif
        #include <opaque_fragment>`);
  };
  return skin;
}
const tunic=tunaSkin(false),submergedTunic=tunaSkin(true);
function fishTone(u){
  for(let i=1;i<scales.length;i++){
    const [a,c]=scales[i-1],[b,d]=scales[i];
    if(u<=b)return color(c).clone().lerp(color(d),saturate((u-a)/(b-a)));
  }
  return color(scales[scales.length-1][1]);
}
// A swept fin has a thin, bright leading edge and a dark trailing edge.
function fin(b,profile,c,d,w,x=0){
  const path=profile.map(([y,z])=>new THREE.Vector2(y,z));
  const tris=THREE.ShapeUtils.triangulateShape(path,[]),m=path.length;
  const verts=[],idx=[];
  for(const side of both)for(const p of path)verts.push(x+side*w,p.x,p.y);
  for(const [a,k,j] of tris)idx.push(a,j,k,m+a,m+k,m+j);
  for(let j=0;j<m;j++){
    const k=(j+1)%m;
    idx.push(j,k,m+k,j,m+k,m+j);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
  g.setIndex(idx);g.computeVertexNormals();b.stamp(g,(p,j)=>j%m===0?c:d);
}
function fishBody(b){
  // Large pelagic profile. Finlets and jaw remain visible when the fish rests on its side.
  const rings=[
    [-.526,.022,.037,.009],[-.475,.028,.047,.013],[-.408,.04,.064,.017],
    [-.281,.063,.103,.015],[-.112,.102,.152,.017],[-.028,.117,.177,.018],
    [.065,.133,.201,.016],[.167,.144,.216,.009],[.263,.149,.221,.004],
    [.353,.146,.218,.001],[.429,.139,.205,0],[.502,.124,.181,0],
    [.595,.105,.145,.004],[.661,.079,.108,.011],[.723,.059,.072,.013],
    [.771,.038,.039,.015],[.809,.017,.014,.011],[.819,.002,.002,.01]
  ];
  b.lathe(rings.map(([z,rx,ry,y])=>[z,rx,ry,-y,(p,k)=>{
    const u=.5-.5*cos(tau*k/24);
    const c=fishTone(u);
    if(z>.453)c.lerp(color(u>.58?0x837382:0xd4c4c0),.78*(z-.45)/.367);
    if(z<-.275)c.lerp(color(0x327b91),.74*(-z-.28)/.25);
    return c;
  }]),24,rot(PI/2));
  for(const s of both){
    b.ball(0xaea5a3,s*.099,.035,.605,.013,.058,.056,rot(0,s*.31,0),10)
      .ball(0x514155,s*.112,.035,.604,.016,.039,.038,rot(0,s*.25,0),10)
      .ball(0x130d22,s*.121,.036,.608,.012,.028,.027,rot(),8)
      .ball(0xeaf9ff,s*.133,.047,.614,.005,.007,.007,rot(),6);
    // Operculum and folded pectoral fin
    b.stroke(0x9c9691,[[s*.099,.139,.422],[s*.14,.028,.427],[s*.117,-.087,.395],[s*.051,-.176,.413]],.0037,7,4);
    fin(b,[[.017,.319],[.031,.263],[.027,.193],[-.006,.053],[-.042,-.068],[-.047,.106],[-.034,.263]],0x496192,0x8f9ab8,.009,.149*s);
    b.stroke(0x22326d,[[s*.159,.024,.269],[s*.159,.019,.154],[s*.156,-.031,-.055]],.006,6,4);
    b.bar(0xe5bc56,[s*.158,-.035,.074],[s*.158,-.041,-.058],.006,.006,4);
    b.stroke(0xc9ffff,[[s*.053,-.006,-.331],[s*.097,-.013,-.109],[s*.152,-.01,.233]],.004,6,4);
  }
  b.ball(0xdad1c3,0,-.063,.714,.051,.024,.094,rot(.106,0,0),10)
    .ball(0x251429,0,-.033,.739,.054,.018,.069,rot(.36,0,0),8);
  fin(b,[[.195,.42],[.283,.324],[.357,.205],[.343,.176],[.308,.164],[.251,.108],[.19,.078]],0xcfcee0,0x8792b1,.016);
  fin(b,[[.165,.054],[.275,-.111],[.279,-.154],[.241,-.108],[.146,-.104]],0x8f937d,0x263667,.009);
  fin(b,[[-.145,.018],[-.271,-.10],[-.25,-.024],[-.218,.063],[-.166,.141]],0xdec960,0x53618a,.009);
  fin(b,[[-.181,.408],[-.337,.322],[-.270,.293],[-.175,.246]],0xdadad6,0xa9a698,.008);
  for(const s of both){
    for(let i=0;i<7;i++){
      const z=-.145-.045*i,y=.146-.0146*i+s*.013;
      fin(b,[[s*y,z],[s*(y+.026),z-.039],[s*(y-.018),z-.033]],0xd6a545,0x26335e,.005);
    }
  }
}
function crescent(b){
  b.lathe([[-.118,.024,.032,-.006,0x0c335c],[-.048,.031,.036,-.007,0x147792],[.025,.037,.042,-.007,0x3e918e]],8,rot(PI/2));
  for(const s of both){
    fin(b,[
      [s*.027,.014],[s*.101,-.016],[s*.158,-.048],[s*.215,-.106],[s*.261,-.179],
      [s*.283,-.248],[s*.261,-.239],[s*.203,-.189],[s*.145,-.148],[s*.072,-.117],[0,-.108],[-s*.013,-.039]
    ],0x1f8998,0x10244a,.015);
    b.stroke(0x275069,[[0,0,-.047],[0,s*.119,-.064],[0,s*.219,-.138],[0,s*.277,-.229]],.007,7,5);
  }
}
// Thin back-facing shell along the real silhouette. Leave submerged fish
// without the hard outline, as their edges are softened by refraction.
const blueEdge=new THREE.MeshStandardMaterial({
  color:0x071139,roughness:.9,emissive:0x050821,side:THREE.BackSide
});
blueEdge.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\ntransformed+=normal*.0122;');
};
export function tuna(schoolSize=0){
  const submerged=schoolSize>0;
  if(submerged){
    const r=anchor(null,'Swimming bluefin');
    const g=link(r,'Flexing torso and caudal fork',b=>{
      fishBody(b);
      const start=b.p.length;
      crescent(b);
      for(let j=start+2;j<b.p.length;j+=3)b.p[j]-=.51;
    },submergedTunic);
    g.geometry.setAttribute('swimStroke',new THREE.InstancedBufferAttribute(new Float32Array(schoolSize*3),3).setUsage(THREE.DynamicDrawUsage));
    r.userData.pose=(t=0,action='run',phase=0)=>{
      fishClock.value=t;
      g.rotation.z=.079*cos(.478*phase);
      g.rotation.y=.029*sin(phase+1.47);
    };
    return r;
  }
  const r=anchor(null,'Bluefin'),g=link(r,'Tuna',fishBody,tunic);
  const fin=link(g,'Caudal fin',crescent,tunic,0,0,-.51);
  if(!submerged){
    for(const source of [g,fin]){
      const line=new THREE.Mesh(source.geometry,blueEdge);
      line.name=source.name+' • contour';source.add(line);
    }
  }
  r.userData.pose=(t=0,action='idle',phase=0)=>{
    fishClock.value=t;
    const f=(12.4+1.65*cos(phase*7.123))*t+phase*3.7,swim=action==='run'||action==='fish';
    g.rotation.y=swim?.068*sin(f):0;
    g.rotation.z=swim?.134*cos(f*.48):0;
    fin.rotation.y=swim?.55*sin(f-1.27):0;
  };
  return r;
}

// Cross-section of salmon with a split belly and a curved strip of blue skin.
function fillet(b){
  const shape=new THREE.Shape();
  shape.moveTo(.131,.31);
  shape.bezierCurveTo(.284,.27,.332,.072,.321,-.043);
  shape.bezierCurveTo(.299,-.387,-.297,-.387,-.32,-.016);
  shape.bezierCurveTo(-.337,.158,-.242,.306,-.148,.304);
  shape.bezierCurveTo(-.064,.312,-.063,.272,-.114,.16);
  shape.bezierCurveTo(-.205,-.046,.19,-.06,.095,.157);
  shape.bezierCurveTo(.05,.253,.049,.3,.131,.31);
  const layer=(col,y,h,w,bevel=.005)=>{
    const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:5});
    b.stamp(g,col,V(0,y,0),V(w,w,1),rot(-PI/2));
  };
  layer(0x29172c,-.078,.132,1.045,.009);
  layer(0x27b5ea,-.055,.086,1.079,.007);
  layer(0xfff5df,.057,.006,.984,.003);
  layer(0xff6014,.065,.005,.849,.002);
  for(const s of both){
    b.stroke(0xffdbb3,[[s*.138,.074,-.22],[s*.205,.074,-.108],[s*.209,.074,.045],[s*.169,.074,.156]],.006,9,4)
      .stroke(0xffe2c6,[[s*.043,.074,-.032],[s*.156,.074,-.029],[s*.272,.074,-.047]],.006,6,4)
      .stroke(0xfb9b64,[[s*.094,.074,-.199],[s*.111,.074,-.091],[s*.079,.074,-.061]],.007,6,4);
  }
  b.ball(0xfff2eb,0,.074,.067,.039,.008,.041,rot(),10)
    .bar(0xffead6,[0,.073,.067],[0,.073,.256],.007,.007,5);
}
export function steak(){
  const r=link(null,'Salmon slice',fillet,wet);r.userData.pose=()=>{};return r;
}
function banknote(b){
  b.lathe([
    [-.059,.001,.001,0,0x006812],[-.059,.215,.124,0,0x008215],
    [-.048,.23,.134,0,0x00a200],[.042,.23,.134,0,0x44f900],
    [.059,.218,.122,0,0x36f005],[.06,.201,.106,0,0x7fff00],
    [.06,.191,.101,0,0xc5ff09],[.061,.001,.001,0,0xc6ff00]
  ],16,rot(),V(),.21);
  b.ball(0xfcffdb,0,.061,0,.093,.005,.093);
  for(const s of both)b.ball(0xfcff89,.145*s,.062,0,.021,.006,.021,rot(),8);
  b.stroke(0x00b310,[[.044,.068,-.045],[.014,.068,-.055],[-.039,.068,-.044],
    [-.038,.068,-.014],[.033,.068,.012],[.04,.068,.042],[.002,.068,.056],[-.046,.068,.044]],.012,14,5)
    .bar(0x049600,[0,.068,-.08],[0,.068,.081],.007,.007,6);
}
export function cash(){
  const r=link(null,'Banknotes',banknote,paper);r.userData.pose=()=>{};return r;
}
