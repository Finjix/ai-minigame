import * as T from 'three';
import { L } from '../../snow-camp/src/config.js';
import { batch,noise,tau,instance } from './mesh.js';
import { gardens } from './plants.js';

// 砂纹和草地在同一世界坐标下采样。绿洲局限在营地内，井边的颜色先变。
function sand(camp,radius){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    defines:camp?{CAMP:1}:{},
    uniforms:{r:radius,well:{value:new T.Vector2(...L.hearth)}},
    vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform vec2 well;
      uniform float r;
      float hash(vec2 p){
        vec3 f=fract(p.xyx*vec3(.1031,.1030,.0973));
        f+=dot(f,f.yzx+33.33);
        return fract((f.x+f.y)*f.z);
      }
      float n(vec2 p){
        vec2 f=fract(p),i=floor(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
          mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float dune=n(.0036*p),w=n(.012*p),s=n(.055*p);
        float grit=hash(floor(.4*p));
        float ridge=sin(dot(p,vec2(.043,.076))+4.*w+5.*dune);
        float curl=max(0.,ridge-.48)*smoothstep(.32,.8,dune);
        vec3 col=mix(vec3(.918,.542,.292),vec3(1.04,.876,.572),.22+.5*dune+.28*w);
        col+=vec3(.072,.086,.078)*curl+.023*(s-.5)+.025*(grit-.5);
        #ifdef CAMP
          col=mix(col,vec3(1.,.774,.49),.50);
          float d=length((p-well)*vec2(1.01,.92))+(w-.5)*84.+(s-.5)*23.;
          vec3 grass=mix(vec3(.306,.661,.303),vec3(.777,.887,.332),.49*w+.33*s+.18*grit);
          float pool=1.-smoothstep(127.,159.,d);
          float shore=length(p-well)+(s-.5)*15.+(w-.5)*27.;
          vec3 water=mix(vec3(.02,.69,.86),vec3(.34,.976,.88),w+.12*grit);
          grass=mix(grass,vec3(.12,.757,.52)+.15*w,pool);
          grass=mix(grass,water,1.-smoothstep(138.,146.,shore));
          float field=1.-smoothstep(r-20.,r+16.,d);
          float path=n(p*.006+35.);
          float cover=1.-.68*smoothstep(.53,.80,path)*smoothstep(115.,260.,d);
          col=mix(col,grass,field*cover);
          col*=.90+.10*smoothstep(80.,254.,length(p-well));
        #endif
        gl_FragColor=vec4(col,1.);
      }`
  });
}

// 复用 V33 的木纹与崖壁投影，把反光的积雪区域换成晒黄的木尖和分层红砂岩。
function desertMaterials({ground,rocks,lake,palisade}){
  const timber=new Set();
  for(const open of [true,false]){
    palisade.setOpen(open);
    palisade.group.traverse(o=>{if(o.isMesh)timber.add(o.material);});
  }
  for(const m of timber){
    const before=m.onBeforeCompile,id=m.customProgramCacheKey();
    m.customProgramCacheKey=()=>id+'-sunbaked';
    m.onBeforeCompile=function(s,...args){
      before.call(this,s,...args);
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        float grain=outgoingLight.r;
        float cap=smoothstep(.17,.44,min(outgoingLight.b,outgoingLight.g));
        vec3 wood=vec3(1.16,.73,.39)*outgoingLight+vec3(.065,.009,.002);
        outgoingLight=mix(wood,vec3(.93,.47,.124)*grain+.023,cap);
        #include <opaque_fragment>`);
    };
  }
  rocks.group.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material=new T.MeshBasicMaterial({map:o.material.map,vertexColors:!!o.geometry.attributes.color,side:T.DoubleSide});
    m.onBeforeCompile=s=>{
      s.vertexShader='varying float height;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n height=position.y;');
      s.fragmentShader='varying float height;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        float light=sqrt(max(0.,outgoingLight.g));
        float stripe=.88+.12*smoothstep(-.25,.5,sin(height*.192+.32));
        outgoingLight=mix(vec3(.22,.047,.028),vec3(1.,.501,.174),light*light)*stripe;
        #include <opaque_fragment>`);
    };
  });
  lake.crystals.visible=false;
  lake.glacier.visible=false;
  lake.lake.material.color.setRGB(.42,1.84,1.07);
  ground.road.material=new T.MeshBasicMaterial({color:0xffd89a,vertexColors:true,side:T.DoubleSide});
}

function gravel(scene){
  const b=batch();
  for(let j=0;j<2100;j++){
    const x=noise(j+.5)*3620-1710,z=noise(j+5803)*4050-2030;
    if(x< -657 && z<96 || x< -500 && z< -620)continue;
    const s=1.6+noise(j+400)*3.3;
    const a=noise(j+97)*tau,dx=s*Math.cos(a),dz=.6*s*Math.sin(a);
    const c=[0xcd814a,0xffe6a0,0xc87839,0xffdaa3][j%4];
    b.face(c,[x-dx,.13,z-dz],[x-dz,.13,z+dx*.57],[x+dx,.13,z+dz],[x+dz,.13,z-dx*.57]);
  }
  b.mesh('Windblown pebbles',scene,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}

// 取原营地的接触影贴图。石头、灌木和帐篷共用一批地面软影。
export function shadows(scene){
  const geo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
  const map=scene.getObjectByName('Guard shadow').material.map;
  const lists=[[],[],[]];
  const shadow=(x,z,w,d,i=1,angle=0)=>lists[i].push([x,.24,z,angle,w,1,d]);
  function finish(){
    for(const [j,rows] of lists.entries()){
      const m=new T.MeshBasicMaterial({map,transparent:true,opacity:[.21,.34,.52][j],color:0x7f362e,depthWrite:false});
      const set=instance(scene,'Dune shade',geo,m,rows.length);
      set.m.renderOrder=-57;
      rows.forEach((row,i)=>set.put(i,...row));
    }
  }
  return {shadow,finish};
}

export function desert(layers,g,scene,shadow){
  const {ground,forest}=layers.landscape;
  desertMaterials(layers.landscape);
  const radius={value:0};
  ground.snow.name='Dunes';
  ground.snow.material=sand(false,radius);
  ground.snow.scale.set(1.6,1,1.65);
  ground.earth.name='Oasis';
  ground.earth.material=sand(true,radius);
  forest.group.visible=false;
  gravel(scene);
  const grow=gardens(scene,forest,shadow);
  return t=>{
    radius.value=65+534*g.sprout;
    grow(t,radius.value);
  };
}
