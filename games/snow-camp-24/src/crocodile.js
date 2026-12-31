// 移植自《抢鱼之熊·鳄鱼突袭》studio/crocodile.js（陆地版）。
// 共用原版的截面、牙床、眼睑和 13 节脊骨。根据试玩相机的投影尺寸调整各部位采样密度。
// Y 向上，颌关节是原点，鼻尖朝 +Z。
import * as T from 'three';
import {smooth,lerp} from '../../../shared/playable/util.js';
const V=(...p)=>new T.Vector3(...p),Q=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
const {sin,cos,pow,min,max,abs,PI,sqrt,exp}=Math,tau=2*PI,sides=[-1,1];
const sp=(a,p)=>Math.sign(a)*pow(abs(a),p);
const bell=(a,c,w)=>exp(-(((a-c)/w)**2));
const cols=new Map(),parts=new Map(),balls=new Map();
function col(a){
  if(a.isColor)return a;
  if(!cols.has(a))cols.set(a,new T.Color(a));
  return cols.get(a);
}
const mix=(a,b,u)=>col(a).clone().lerp(col(b),max(0,min(1,u)));
const frost=0x71e7ff, azure=0x1884dd, sea=0x1c427c,
      ice=0x95eafd, cream=0xb8e2fe, creamHi=0xfff2ca, shell=0xfff9df,
      ink=0x111d42, deep=0x100f23, wine=0x651f3b, gum=0x9f2542;
function shape(rows,z){
  let k=1;while(k<rows.length-1&&rows[k][0]<z)++k;
  const a=rows[k-1],b=rows[k],p=rows[Math.max(0,k-2)],q=rows[Math.min(rows.length-1,k+1)];
  const span=b[0]-a[0],u=Math.max(0,Math.min(1,(z-a[0])/span));
  return a.slice(1).map((v,j)=>{
    const i=j+1,s=(b[i]-p[i])/(b[0]-p[0])*span,e=(q[i]-v)/(q[0]-a[0])*span;
    return lerp(v,b[i],smooth(u))+u*(1-u)*((1-u)*s-u*e);
  });
}
class Clay{
  p=[];n=[];c=[];i=[];
  add(g,tint,pos=V(),size=V(1,1,1),q=Q()){
    const a=g.attributes,base=this.p.length/3,v=V(),n=V();
    for(let j=0;j<a.position.count;j++){
      v.fromBufferAttribute(a.position,j);n.fromBufferAttribute(a.normal,j);
      const c=typeof tint==='function'?col(tint(v,j)):col(tint);
      this.c.push(c.r,c.g,c.b);
      v.multiply(size).applyQuaternion(q).add(pos);
      n.divide(size).normalize().applyQuaternion(q);
      this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);
    }
    for(let j=0;j<g.index.count;j++)this.i.push(base+g.index.array[j]);
  }
  egg(c,pos,r,q=Q(),n=14){
    if(!balls.has(n))balls.set(n,new T.SphereGeometry(1,n,Math.ceil(.64*n)));
    this.add(balls.get(n),c,V(...pos),V(...r),q);
  }
  // Rings have no seam, including in the normals at the top of the snout.
  rings(m,n,fn,reverse=false,q=Q(),pos=V()){
    const xyz=[],cs=[],ix=[];
    for(let j=0;j<=m;j++)for(let k=0;k<n;k++){
      const [x,y,z,c]=fn(j/m,k*tau/n,j,k);
      xyz.push(x,y,z);cs.push(c);
      if(j){
        const a=(j-1)*n+k,b=(j-1)*n+(k+1)%n;
        if(reverse)ix.push(a,b,a+n,b,b+n,a+n);
        else ix.push(a,a+n,b,b,a+n,b+n);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(ix);g.computeVertexNormals();
    this.add(g,(_,j)=>cs[j],pos,V(1,1,1),q);
  }
  // Short, round-ended cut ivory. A smooth backward hook keeps the tips
  // outside the opposite jaw as the two jaws come together.
  tooth(p,r,h,side,forward=0){
    const a=V(...p),sg=Math.sign(h);
    this.rings(6,10,(u,t)=>{
      const f=pow(1-u,.58)*(.98+.1*sin(PI*u))+.012;
      const x=side*r*(.76*u+.26*sin(u*PI)),z=forward*r*u-.26*r*sin(PI*u);
      return [a.x+x+f*r*sin(t),a.y+h*u,a.z+z+f*r*cos(t),
        mix(0xffdd9f,0xfffef3,.17+.83*smooth(u*3))];
    },sg>0);
  }
  // Tube along a curved brow. The local x tangent sweeps upward, giving
  // the medial end of the upper eyelid a forward-pointing wedge.
  arch(c,fn,n=20,k=12,q=Q(),p=V()){
    this.rings(n,k,(u,t)=>{
      const [x,y,z,ry,rz]=fn(u);
      return [x,y+ry*cos(t),z+rz*sin(t),c];
    },true,q,p);
  }
  done(){
    const g=new T.BufferGeometry();
    for(const [attr,arr] of [['position',this.p],['normal',this.n],['color',this.c]])
      g.setAttribute(attr,new T.Float32BufferAttribute(arr,3));
    g.setIndex(this.i);g.computeBoundingSphere();return g;
  }
}
// A deep cheek, cinched bridge and broad, upturned premaxilla form one
// surface. Last column is the bite edge, shared with the lower jaw.
const outline=[
 [-.61,.012,.249,.092],[-.52,.383,.396,.061],[-.34,.592,.528,.045],
 [-.05,.728,.597,.063],[.164,.741,.606,.092],[.318,.718,.548,.054],
 [.51,.638,.48,-.011],[.728,.589,.442,-.036],[.986,.56,.422,-.024],
 [1.167,.556,.435,.016],[1.358,.608,.5,.007],[1.508,.588,.508,-.02],
 [1.637,.487,.463,-.021],[1.717,.297,.377,-.005],[1.754,.02,.228,.041]
];
function jaws(b,top){
  const sign=top?1:-1;
  // Cosine spacing gives both rounded tips a well-behaved mesh.
  b.rings(top?72:48,top?44:32,(u,a)=>{
    const q=lerp(-.61,1.754,.5-.5*cos(PI*u)),[r,crown,line]=shape(outline,q);
    const f=smooth(u*10)*smooth((1-u)*12),k=cos(a),x=sp(sin(a),.82);
    const z=top?q:q*.957;
    const w=top?r:r*(.889+.058*bell(z,.21,.44));
    const depth=top?crown-line:.248+.104*bell(q,.047,.54)+.037*bell(q,1.37,.46);
    const rim=(top?.109:.086)*f;
    let height=rim+(k>=0?(depth-rim)*sp(k,.79):rim*sp(k,.52));
    let clr;
    if(top){
      // Sculpt both nubs directly into the bridge. A shallow channel
      // between them continues back to the brow.
      const nose=bell(abs(x*w),.24,.163)*bell(z,1.416,.204);
      const cheek=bell(abs(x),.83,.27)*bell(z,.045,.40);
      height+=(.105*nose-.072*bell(abs(x*w),.245,.089)*bell(z,1.425,.122)+.051*cheek-.069*bell(x,0,.335)*bell(z,.925,.612))*smooth(k*2.7);
      const base=mix(sea,azure,.31+.61*smooth((z+.27)/1.08)+.30*smooth(k));
      clr=mix(base,frost,.13+.48*smooth(k+.02)+.23*nose+.17*cheek);
      clr=mix(clr,ice,.85*smooth((-k+.38)*1.79));
      const freckles=bell(k,.397,.103)*bell(z,.768,.082)+.72*bell(k,.535,.081)*bell(z,.897,.057);
      clr=mix(clr,0xc8ffff,.81*freckles);
      clr=mix(clr,0x259dee,.51*smooth((z-.697)*1.7)*smooth(2*k));
    }else{
      clr=mix(0x79b5dc,creamHi,.3+.64*smooth(k+.22)+.14*bell(z,1.42,.48));
    }
    if(k<-.44){
      const lip=top?mix(gum,wine,smooth((.68-q)*1.1)):mix(0xe46460,gum,.35+.6*(1-smooth(z)));
      clr=mix(clr,lip,smooth((-k-.48)*5.7));
      if(top)height+=.066*smooth((-k-.36)*1.57)*f;
    }
    const base=top?line:line-.042;
    return [w*x,base+sign*height*f,z,clr];
  },!top);
}
// Counter-sunk nostrils. The rim and hollow have their own continuous
// radial profile, much like the rolled edge of a small ceramic bowl.
function nostril(b,s){
  const rows=[[.012,.001,deep],[.014,.51,deep],[.024,.58,0x151e42],
    [.042,.651,0x133c7a],[.056,.734,0x238ccb],[.054,.838,0x8bedff],
    [.037,.948,0x67cffe],[.018,1,0x359fe9],[-.036,1.195,0x3091da],[-.153,1.38,0x268ed5]];
  b.rings(rows.length-1,20,(u,a,j)=>{
    const [h,r,c]=rows[j];return [.099*r*sin(a),h,.133*r*cos(a),c];
  },false,Q(.237,s*.18,-s*.295),V(s*.245,.55,1.425));
}
function eye(b,s){
  // From the oblique camera the lids remain visible above the long snout.
  // Sclera, iris and pupil sit within a single arched almond-shaped socket.
  const rot=Q(-.29,s*.923,0),origin=V(s*.48,.495,.267);
  const at=(x,y,z)=>V(x,y,z).applyQuaternion(rot).add(origin);
  function pad(color,p,r,n){b.egg(color,at(...p).toArray(),r,rot,n)}
  pad(v=>mix(sea,0x48befc,smooth(.48+.42*v.y+.22*v.z)),[0,-.013,-.088],[.336,.319,.337],18);
  function lidLine(x){return .119+.508*x*s-.53*x*x}
  function visor(x,y){return .164+.128*sqrt(max(0,1-(x/.259)**2-(y/.265)**2))}
  // Concentric swatches follow the actual curvature of the cornea.
  const rings=[[0,deep],[.436,deep],[.44,0xff9d17],[.548,0xffde51],
    [.55,0x703b22],[.60,0x3d3026],[.611,0xfff9d8],[.865,0xfffce9],
    [.938,0xffefc5],[.954,ink],[1,0x182643],[1.034,0x173766]];
  b.rings(22,32,(u,a,j)=>{
    const row=min(10,Math.floor(j/2)),t=j/2-row;
    const [lo,c]=rings[row],[hi,d]=rings[row+1];
    const r=lerp(lo,hi,t),x=.246*r*sin(a)-s*.083*(1-r);
    const bound=lidLine(x),raw=.223*r*cos(a)-.049*(1-r);
    const y=raw>0?min(raw,bound-.026*(1-r)):raw;
    return [x,y,visor(x,y)-.049*smooth((r-.91)/.124),mix(c,d,t)];
  },true,rot,origin);
  const shine=(x,y,size)=>pad(0xffffff,[x,y,visor(x,y)+.004],[size,size,.019],15);
  shine(-s*.065,.010,.035);shine(s*.01,-.076,.015);
  b.arch(0x132959,u=>{
    const x=.551*(u-.5),y=lidLine(x)+.016,r=.071*pow(max(0,sin(PI*u)),.47);
    return [x,y,visor(x,y)-.029-.052*(x/.25)**4,r,r];
  },16,10,rot,origin);
  b.arch(0x2c8ee1,u=>{
    const x=.584*(u-.5),y=lidLine(x)+.082,r=.115*pow(max(0,sin(PI*u)),.6);
    return [x,y,visor(x,y)-.133-.061*(x/.28)**4,r*.94,r];
  },16,10,rot,origin);
}
function skull(b){
  jaws(b,true);
  for(const s of sides){
    eye(b,s);nostril(b,s);
    // One canine and four short upper teeth on each side.
    for(const [z,h,r] of [[.38,.154,.066],[.67,.27,.096],[.985,.172,.071],[1.30,.226,.084],[1.567,.169,.069]]){
      const [w,,y]=shape(outline,z);
      b.tooth([s*w*.884,y+.052,z],r,-h,s,z>1.56?.44:0);
    }
    b.tooth([s*.199,.054,1.654],.073,-.186,.3*s,.55);
  }
  b.egg(v=>mix(wine,0x4d1830,smooth(-v.y)),[0,-.014,.21],[.54,.201,.275],Q(.26),16);
}
function mandible(b){
  jaws(b,false);
  // The throat, a broad rounded tongue and its central furrow are
  // visible during a bite. The tongue ends inside the cream lip.
  b.egg(0x731e39,[0,-.085,.445],[.48,.147,.518],Q(.131),16);
  b.rings(24,24,(u,a)=>{
    const w=pow(max(0,sin(PI*u)),.479),z=.102+1.36*u;
    const x=sin(a),y=cos(a),groove=bell(x,0,.105)*bell(z,1.134,.47)*max(0,y);
    const c=mix(mix(0xae2848,0xff7271,smooth((u-.015)*1.45)),0xd14058,groove);
    return [.417*x*w, -.087+.118*w*y-.025*groove+.043*bell(z,1.217,.27),z,c];
  });
  for(const s of sides){
    for(const [z,h,r] of [[.556,.167,.065],[.871,.172,.069],[1.197,.256,.083],[1.5,.154,.063]]){
      const [w,,y]=shape(outline,z);
      b.tooth([s*w*.745,y-.069,z*.957],r,h,s*.94,z>=1.5?.48:0);
    }
  }
}
// Compact barrel chest and a flattened paddle tail. A cream ventral band
// and broad slanted stripes are painted onto the continuous skin.
const profile=[
 [-3.89,.003,.005,.087],[-3.795,.071,.097,.076],
 [-3.56,.154,.164,.062],[-3.21,.208,.215,.049],
 [-2.885,.245,.26,.029],[-2.48,.303,.296,.006],
 [-2.104,.414,.345,.003],[-1.737,.524,.412,.019],
 [-1.347,.645,.484,.041],[-.895,.722,.528,.061],
 [-.491,.711,.52,.064],[-.169,.637,.46,.073],
 [.135,.484,.356,.05],[.405,.014,.015,.028]
];
function crest(b,z,w,l,h,bend){
  const [r,hi,axis]=shape(profile,z);
  const base=hi+axis;
  // A wide buried foot, a softly rolled peak, and a swept-back trailing edge.
  const key=[[-.3,1,.88,.02],[.004,1,1,.02],[.23,.833,.823,-.058],
    [.546,.56,.584,-.203],[.83,.347,.365,-.404],[.95,.227,.226,-.517],
    [1,.122,.118,-.57],[1.017,.001,.001,-.601]];
  b.rings(14,14,(u,a)=>{
    const i=min(6,Math.floor(u*7)),d=u*7-i;
    const [y,rad,len,off]=key[i].map((k,j)=>lerp(k,key[i+1][j],d));
    const x=sp(sin(a),.81)*rad*w*(1-.118*cos(a));
    const q=z+l*(len*sp(cos(a),.86)+off*bend);
    const [,top,c]=shape(profile,q);
    const join=(top+c-base-.63*hi*(x/r)**2)*(1-smooth((y-.078)/.67));
    const tone=mix(0x1f307e,0x3457bd,smooth((y+.11)*1.7));
    return [x,base-.017+h*y*.872+join,q,mix(tone,0x8eeaff,.64*smooth((y-.61)*2.8))];
  },true);
}
function torso(b){
  b.rings(96,32,(u,a)=>{
    const z=lerp(-3.89,.405,.5-.5*cos(u*PI));
    const [width,height,center]=shape(profile,z),x=sp(sin(a),.96),y=sp(cos(a),.895);
    const f=sin((z-.14*pow(max(0,y),2))*12.08+.1);
    const pale=smooth((-.20-y+.04*f)*17);
    const base=mix(sea,0x42b9f9,smooth((y+.27)*1.42));
    const band=smooth((.12+cos((z+.225*y+.032*sin(3*z))*12.32))*2.48);
    const striped=band*smooth((y-.147)*2.14)*smooth((-z-.28)*5.4);
    const fade=smooth((-z-1.46)*.77);
    const stripe=mix(base,0x143a87,(.56+.26*fade)*striped);
    const tone=mix(stripe,0x9beaef,.70*bell(y,-.09,.248));
    const ventral=mix(cream,0xfff6d8,.31+.59*smooth(-y)+.096*f);
    return [x*width,center+height*y*(1+pale*.018*f),z,mix(tone,ventral,pale)];
  });
  // A single strong dorsal silhouette stays clear at the scale of the raiders.
  for(const [z,w,l,h] of [[-.406,.262,.244,.181],[-.836,.275,.269,.268],
    [-1.292,.267,.262,.304],[-1.716,.227,.237,.298],[-2.103,.179,.218,.285],
    [-2.46,.144,.197,.267],[-2.783,.129,.181,.246],
    [-3.078,.105,.166,.212],[-3.351,.088,.151,.157],[-3.584,.067,.11,.106]]){
    crest(b,z,w,l,h,1.09);
  }
}
function limb(b,shin){
  const k=shin?.779:1;
  b.rings(16,14,(u,a)=>{
    const [r]=shape([[0,.001],[.071,.151],[.237,.233],[.431,.25],
      [.676,.218],[.865,.156],[1,.001]],u);
    const c=mix(0x244782,0x37b2fd,.485+.266*cos(a)*sin(PI*u)+.123*sin(PI*u));
    return [k*r*sin(a)+.047*sin(PI*u),1.53*u-.262,k*r*cos(a),c];
  },true);
  if(!shin)b.egg(0x3384cc,[.021,.882,0],[.196,.372,.196],Q(),16);
}
function paw(b,s,front){
  const k=front?.943:1;
  b.egg(v=>mix(sea,azure,.48+.5*v.y),[.024*s,.029,.033],[.207*k,.121,.246*k],Q(.15,s*.157),14);
  for(const j of [-1,0,1]){
    const ang=s*(j*.36+.12),q=Q(.091,ang),x=s*(.052+.125*k*j),z=.256*k-.047*j*j;
    b.egg(v=>mix(sea,frost,.41+.28*v.y),[x,-.005,z-.073],[.097*k,.094,.159*k],q,10);
    b.egg(v=>mix(cream,shell,.52+.46*v.y),[x+.055*sin(ang),-.023,z+.031],[.065,.059,.092],q,10);
  }
}
const joints=[0,-.4,-.82,-1.23,-1.6,-1.91,-2.2,-2.5,-2.79,-3.08,-3.36,-3.65,-3.94];
function skin(g){
  const p=g.attributes.position,idx=[],w=[];
  for(let a=0;a<p.count;a++){
    const z=p.getZ(a);
    let i=1;while(i<joints.length-1&&z<joints[i])i++;
    const u=min(1,max(0,(z-joints[i-1])/(joints[i]-joints[i-1])));
    idx.push(i-1,i,0,0);w.push(1-u,u,0,0);
  }
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(idx,4));
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));
}
function material(){
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.47,metalness:.016});
  m.name='Ice crocodile';
  // A sky-tinted rim separates wet skin from the bright shoal without
  // texturing the eye whites or putting noise on the broad colour shapes.
  m.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      float hide=smoothstep(.04,.142,diffuseColor.b-diffuseColor.r);
      float edge=1.-min(1.,abs(dot(normal,normalize(vViewPosition))));
      outgoingLight+=vec3(.028,.072,.142)*pow(edge,3.)*hide;
      outgoingLight*=1.-.58*pow(edge,4.);
      #include <opaque_fragment>
    `);
  };
  return m;
}
export function crocodile(){
  const root=new T.Group(),mat=material();
  root.name='Crocodile';
  function mesh(name,fn,skinned=false){
    if(!parts.has(name)){
      const b=new Clay();fn(b);const g=b.done();
      if(skinned)skin(g);
      g.name=name;parts.set(name,g);
    }
    const o=skinned?new T.SkinnedMesh(parts.get(name),mat):new T.Mesh(parts.get(name),mat);
    o.name=name;o.castShadow=o.receiveShadow=true;root.add(o);return o;
  }
  const back=mesh('Ice trunk and swept ridges',torso,true);
  const spine=joints.map((z,i)=>{
    const bone=new T.Bone();bone.name='Vertebra '+String(i+1).padStart(2,'0');
    bone.position.z=z-(joints[i-1]||0);return bone;
  });
  spine.forEach((bone,i)=>(spine[i-1]||back).add(bone));
  back.bind(new T.Skeleton(spine));
  back.frustumCulled=false;
  const upper=mesh('Cranium • rostrum, eyes, teeth',skull),lower=mesh('Mandible • tongue and teeth',mandible);
  const limbs=[];
  for(const s of sides)for(const front of [true,false]){
    const thigh=mesh('Thigh',b=>limb(b,false)),shin=mesh('Shin',b=>limb(b,true));
    const foot=mesh((front?'Fore':'Hind')+'foot '+s,b=>paw(b,s,front));
    limbs.push({s,front,thigh,shin,foot});
  }
  // Hip sockets move with the axial skin. Build in bind space, before
  // applying the world rotation, so that a roll rotates all four feet too.
  const axis=V(0,1,0),delta=V();
  function reach(o,a,b){
    o.position.copy(a);delta.subVectors(b,a);
    o.scale.y=delta.length();o.quaternion.setFromUnitVectors(axis,delta.normalize());
  }
  function leg(l,hip,knee,ankle,angle,pitch){
    reach(l.thigh,hip,knee);reach(l.shin,knee,ankle);
    l.foot.position.copy(ankle);l.foot.rotation.set(pitch,angle,0,'YXZ');
  }
  function onSpine(j,v=V()){
    for(let i=j;i>=0;i--)v.applyQuaternion(spine[i].quaternion).add(spine[i].position);
    return v;
  }
  function socket({s,front}){
    return onSpine(front?1:3,V(s*(front?.534:.489),-.067,front?-.028:-.163));
  }
  function flex(beat,amp,lean,bend,turn=0){
    spine.forEach((o,j)=>{
      const tail=smooth((j-2)/4),v=sin(beat-.94-j*.423);
      const yaw=v*amp*(j===0?.089:.039+tail*.133)+bend*(j===0?.23:.07)+turn*(j<3?.14:.112);
      // 雪面上的尾段随着半径变细逐段放低，尾尖保留一点上翘。
      const drop=j===3?.154:j===6?.089:j===11?-.08:0;
      o.rotation.set(lean*(j===0?-1:j===3?.46:j===4?.54:0)-drop,yaw,
        .026*amp*cos(beat-.46*j),'YXZ');
    });
  }
  return {root,spine,upper,lower,limbs,leg,socket,flex,onSpine,mat};
}
