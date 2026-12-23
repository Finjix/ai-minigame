// Throw, submersion and retrieval. All phases, including the spray, are seekable.
import * as THREE from 'three';

const { PI, sin, cos, max, min }=Math, TAU=PI*2;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const limit=q=>min(1,max(0,q));
const ease=(a,b,v)=>{v=limit((v-a)/(b-a));return v*v*(3-2*v)};
const mix=(a,b,v)=>a+(b-a)*v;
const hash=j=>{const x=sin(76.27*j+7.343)*27418.6273;return x-Math.floor(x)};

// A single indexed object holds the five weighted circles, eight ribs, and the line.
// Tube sections follow the moving lattice so thickness and shading survive a side view.
function lattice(parent){
  const mesh=new THREE.BufferGeometry(), S=5;
  const cords=[],indices=[],colors=[];
  const straw=new THREE.Color(0xffde88),hemp=new THREE.Color(0xc37831);
  const c=new THREE.Color();
  let count=0;
  function thread(n,rad,ring,spoke){
    const points=[],closed=ring>0;
    for(let j=0;j<=n;j++){
      const a=closed?j*TAU/n:spoke;
      points.push({x:cos(a),z:sin(a),d:closed?ring:j/n,p:V()});
      const start=count+j*S;
      for(let s=0;s<S;s++){
        const k=start+s,h=start+(s+1)%S;
        if(j<n)indices.push(k,h,k+S,h,h+S,k+S);
        c.copy(hemp).lerp(straw,.413+.359*cos(2.522*j+TAU*s/S));
        colors.push(c.r,c.g,c.b);
      }
    }
    cords.push({n,rad,closed,points});
    count+=S*(n+1);
  }
  for(let j=1;j<=5;j++)thread(20+12*j,j===5?.026:.019,j*.2,0);
  for(let j=0;j<8;j++)thread(24,.021,0,j*PI/4);
  thread(36,.011,0,0);
  const data=[new THREE.BufferAttribute(new Float32Array(count*3),3),
    new THREE.BufferAttribute(new Float32Array(count*3),3)];
  for(const a of data)a.setUsage(THREE.DynamicDrawUsage);
  mesh.setAttribute('position',data[0]);mesh.setAttribute('normal',data[1]);
  mesh.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  mesh.setIndex(indices);
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.73,emissive:0x693d09,side:THREE.DoubleSide});
  const object=new THREE.Mesh(mesh,mat);
  object.name='Braided casting net';object.frustumCulled=false;object.receiveShadow=true;
  parent.add(object);
  const peg=new THREE.Mesh(new THREE.CylinderGeometry(.174,.169,.115,18),
    new THREE.MeshStandardMaterial({color:0xf6b348,roughness:.65}));
  peg.name='Cork';peg.castShadow=true;parent.add(peg);
  const dx=V(),dy=V(),dz=V(),n=V(),up=V(0,1,0),right=V(1,0,0);
  const tangent=[],lateral=[];
  for(let s=0;s<S;s++){tangent.push(cos(TAU*s/S));lateral.push(sin(TAU*s/S))}
  const q=new THREE.Quaternion(),e=new THREE.Euler(0,0,0,'YXZ');
  return (u,hand,home,yaw,tilt,radius,sag,wrap,opacity)=>{
    q.setFromEuler(e.set(tilt,yaw,0,'YXZ'));
    peg.position.copy(home);peg.quaternion.copy(q);peg.scale.setScalar(opacity);
    peg.visible=opacity>.13;
    object.castShadow=home.y>.2;
    let vertex=0;
    for(let a=0;a<cords.length;a++){
      const {n:steps,rad,closed,points}=cords[a],line=a===cords.length-1;
      for(const {x,z,d,p} of points){
        if(line){
          p.copy(hand).lerp(home,d);
          const slack=sin(PI*d)*(1-ease(.427,.85,u));
          p.y+=slack*(.204*sin(7*u+3*d)+.095);
          p.x+=slack*.15*sin(8*d-4*u);
        }else{
          const r=mix(d,sin(d*2.67),wrap)*radius;
          const arch=mix(sag*sin(d*1.54),-.758*(1-cos(d*2.49)),wrap);
          const wobble=.044*sin(6.5*x+5*z+u*19)*sin(4.2*d)*ease(.446,.695,u)*(1-ease(1.21,1.407,u));
          p.set(x*r,arch+wobble,z*r).applyQuaternion(q).add(home);
        }
      }
      for(let j=0;j<=steps;j++){
        const p=points[j].p;
        const prev=j?j-1:(closed?steps-1:0),next=j<steps?j+1:(closed?1:steps);
        dz.subVectors(points[next].p,points[prev].p).normalize();
        if(line)dx.crossVectors(dz,Math.abs(dz.y)>.98?right:up).normalize();
        else if(closed)dx.set(points[j].x,0,points[j].z).applyQuaternion(q);
        else dx.set(-points[j].z,0,points[j].x).applyQuaternion(q);
        dy.crossVectors(dz,dx).normalize();dx.crossVectors(dy,dz).normalize();
        for(let s=0;s<S;s++,vertex++){
          n.copy(dx).multiplyScalar(tangent[s]).addScaledVector(dy,lateral[s]);
          const w=rad*opacity;
          data[0].setXYZ(vertex,p.x+n.x*w,p.y+n.y*w,p.z+n.z*w);
          data[1].setXYZ(vertex,n.x,n.y,n.z);
        }
      }
    }
    for(const a of data)a.needsUpdate=true;
  };
}

const turbulence=`
  float hash(vec2 p) {
    vec3 r=fract(p.xyx*vec3(.1031,.11369,.13787));
    r+=dot(r,r.yxz+19.19);
    return fract((r.x+r.y)*r.z);
  }
  float n(vec2 p){
    vec2 a=floor(p),b=fract(p); b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
               mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.)),b.x),b.y);
  }
  mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
`;
// Fine reflections travel outwards while the disturbed ice-blue water turns inwards.
function ripples(parent,clock){
  const mat=new THREE.ShaderMaterial({
    uniforms:{clock},transparent:true,depthWrite:false,
    vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:turbulence+`
      uniform float clock;
      varying vec2 p;
      void main(){
        float t=clock-.45;
        float r=length(p);
        float a=atan(p.y,p.x);
        vec2 q=turn(-t*1.47-r*1.33)*p;
        float a1=n(q*3.+.54)-.5,a2=n(q*6.+t*.713)-.5;
        float d=r+.175*a1+.077*a2+.045*cos(3.*a-t*3.);
        float foam=0.,shine=0.;
        for(int j=0;j<5;j++){
          float b=t-.186*float(j);
          float pos=.045+2.51*smoothstep(0.,1.25,b);
          float env=smoothstep(0.,.134,b)*(1.-smoothstep(.42,1.124,b));
          float r1=abs(d-pos);
          foam+=env*exp(-r1*r1*35.);
          shine+=env*exp(-r1*r1*1575.);
        }
        float annulus=exp(-pow(abs(d-1.16)*1.76,2.));
        float swirl=n(vec2(d*14.,2.05*a+.9*d-4.*t));
        float grain=n(q*17.14-2.*t);
        float lift=smoothstep(.875,1.061,t)*(1.-smoothstep(1.11,1.65,t));
        float bubbles=pow(n(q*29.31-t*.9),9.);
        float ring=smoothstep(.01,.176,t)*(1.-smoothstep(.99,1.77,t));
        float white=ring*annulus*(.078+.263*swirl*swirl+.116*grain*grain*grain+1.23*bubbles);
        float collapse=lift*exp(-r*r*.9);
        float alpha=.177*foam+.56*shine+white*1.32+collapse*.475;
        alpha*=1.-smoothstep(2.48,2.91,r);
        gl_FragColor=vec4(mix(vec3(.37,.899,1.),vec3(1.),min(1.,.32+.46*shine+white+collapse)),min(.977,alpha));
        #include <colorspace_fragment>
      }`
  });
  const m=new THREE.Mesh(new THREE.CircleGeometry(2.94,80),mat);
  m.rotation.x=-PI/2;m.renderOrder=3;m.name='Surface vortex';parent.add(m);
}

// Irregular rising sheet. The crest tears into transparent gaps and separate droplets.
function plumes(parent,clock){
  const mat=new THREE.ShaderMaterial({
    uniforms:{clock},transparent:true,depthWrite:false,side:THREE.DoubleSide,
    vertexShader:turbulence+`
      uniform float clock;
      varying vec3 uvh;
      varying float power;
      void main(){
        float t1=clamp((clock-.451)/.578,0.,1.);
        float t2=clamp((clock-1.359)/.681,0.,1.);
        float first=1.-step(1.32,clock);
        float t=mix(t2,t1,first);
        float a=uv.x*6.283185307;
        float v=uv.y;
        vec2 d=vec2(cos(a),sin(a));
        float j=n(d*15.+t*.329),k=n(d*6.23+t*.215);
        float h=sin(3.14159265*pow(t,.786));
        float r=mix(.559,.91,first)+(1.042*t+.15*k)*mix(1.,.56,first);
        r+=v*v*h*(.14+.32*j)+.062*sin(19.*a+t*5.);
        float y=v*h*pow(.284+.842*j+.446*k,1.34)*mix(1.01,.66,first);
        power=h*mix(1.,.52,first);
        uvh=vec3(d*12.,v);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(r*d.x,.013+y,r*d.y,1.);
      }`,
    fragmentShader:turbulence+`
      uniform float clock;
      varying vec3 uvh;
      varying float power;
      void main(){
        float u=uvh.z;
        float f=n(uvh.xy+vec2(2.*u-clock*3.4,.36*clock));
        float g=n(uvh.xy*2.+u*1.1);
        float breaks=smoothstep(.254,.665,f*.63+g*.37+u*.19);
        float edge=smoothstep(.74,.957,u);
        float alpha=power*(breaks*(.191+u*u*.67)+edge*.267+.117)*smoothstep(.213,.63,g+.143);
        gl_FragColor=vec4(mix(vec3(.417,.89,.99),vec3(1.),edge+.346*f),min(1.,alpha));
        #include <colorspace_fragment>
      }`
  });
  const crown=new THREE.Mesh(new THREE.PlaneGeometry(1,1,256,5),mat);
  crown.name='Breaking water';crown.frustumCulled=false;crown.renderOrder=4;
  parent.add(crown);
}
export function spray(parent){
  const material=new THREE.MeshPhongMaterial({color:0xe2f9ff,emissive:0x79b4dc,shininess:60,
      transparent:true,depthWrite:false,opacity:.68});
  const count=174,mesh=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),material,count);
  mesh.name='Ballistic droplets';mesh.frustumCulled=false;mesh.renderOrder=5;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);parent.add(mesh);
  const node=new THREE.Object3D(),yAxis=V(0,1,0),vel=V(),seeds=[];
  for(let j=0;j<count;j++){
    const theta=TAU*hash(j+4);
    seeds.push({
      x:cos(theta),z:sin(theta),start:hash(j+21)*.271,flight:.49+hash(j+811)*.478,
      height:.54+hash(j+87)*1.726,dist:.41+hash(j+63)*1.291,
      r:.021+.093*Math.pow(hash(j+317),2.36),side:(hash(j+453)-.5)*.563
    });
  }
  return u=>{
    mesh.count=0;
    for(const b of seeds)for(let j=0;j<2;j++){
      const t=(u-(j?1.363:.469)-b.start*.574)/(b.flight*(j?.901:.851));
      if(t<0||t>1)continue;
      const k=j?1:.744,d=(.726+b.dist*t)*k,w=b.side*t;
      const r=b.r*k*Math.pow(4*t*(1-t),.515);
      const stretch=1+Math.pow(1-2*t,2)*2.237;
      node.position.set(d*b.x+w*b.z,k*b.height*4*t*(1-t),d*b.z-w*b.x);
      vel.set(k*b.dist*b.x+b.side*b.z,k*b.height*4*(1-2*t),k*b.dist*b.z-b.side*b.x);
      node.quaternion.setFromUnitVectors(yAxis,vel.normalize());
      node.scale.set(r/Math.sqrt(stretch),r*stretch,r/Math.sqrt(stretch));
      node.updateMatrix();mesh.setMatrixAt(mesh.count++,node.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}

const takes=[.68];
export function createNet(scene){
  const rig=new THREE.Group(),net=new THREE.Group(),water=new THREE.Group();
  rig.name='Fishing';net.name='Net and line';water.name='Splash';
  rig.add(net,water);scene.add(rig);rig.visible=false;
  const clock={value:0},animate=lattice(net),droplets=spray(water);
  ripples(water,clock);plumes(water,clock);
  const hand=V(),origin=V(),home=V(),left=V(),fly=V(),to=V();
  return function setTime(t,hero,center,retract=0){
    const at=takes.find(start=>t>=start-.25&&t<start+2.681);
    rig.visible=at!==undefined;if(!rig.visible)return;
    const u=t-at;clock.value=u;
    water.visible=u>.44;net.visible=u<1.72;
    if(water.visible){
      water.position.copy(center);
      water.position.y=max(.039,center.y);
      droplets(u);
    }
    if(!net.visible)return;
    hero.updateWorldMatrix(true,false);
    hero.getWorldPosition(origin);
    if(hero.userData.grip)hero.userData.grip.getWorldPosition(hand);
    else hand.set(.164,1.166,.478).applyMatrix4(hero.matrixWorld);
    const launch=limit((u-.202)/.268),strike=ease(.407,.534,u);
    const draw=ease(.526,1.217,u),wrap=ease(.522,1.307,u)*(1-ease(1.538,1.787,u));
    const lift=limit((u-1.255)/.423),unfold=ease(1.48,1.72,u);
    const appear=ease(-.25,-.14,u)*(1-ease(1.59,1.72,u));
    left.set(mix(.238,1.079,ease(-.075,.086,u)),1.191,mix(-.733,.174,ease(-.02,.121,u)))
      .applyMatrix4(hero.matrixWorld);
    fly.set(-.258,1.425,1.165).applyMatrix4(hero.matrixWorld);
    home.copy(left).lerp(fly,ease(.105,.214,u)).lerp(center,launch);
    home.x-=.244*sin(PI*launch);
    home.y+=sin(PI*launch)*1.132+.019*strike+.176*draw;
    if(lift>0){
      to.set(0,2.99,.912).applyMatrix4(hero.matrixWorld);
      home.lerp(to,ease(0,1,lift));
      home.y+=1.48*sin(PI*lift);
    }
    const yaw=Math.atan2(center.x-origin.x,center.z-origin.z)+1.89*(1-ease(.024,.199,u))+.327*sin(u*4.14)-.892*(1-ease(.294,.51,u));
    const tilt=mix(-.96,-.094,ease(.281,.493,u))*(1-strike)+lift*.934;
    const radius=(.543+1.43*ease(.206,.47,u)-.77*draw+.67*unfold)*(.243+.757*appear);
    const sag=.165+.07*sin(PI*launch)-.412*ease(.492,.696,u)-.15*draw+.598*unfold;
    // A startled cast folds back into the hand without lifting a catch.
    const size=1-retract;
    if(retract)home.lerp(hand,retract);
    animate(u,hand,home,yaw,tilt,radius*size,sag*size,wrap*size,appear*size);
    if(!retract && u>.47 && u<1.5)return home;
  };
}
