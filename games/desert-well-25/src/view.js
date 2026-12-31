import * as T from 'three';
import { tradeMeshes } from '../../snow-camp/src/trade.js';
import { landCroc } from '../../snow-camp-24/src/glacier.js';
import { desert,shadows } from './terrain.js';
import { well } from './well.js';

function goods(economy,kind,shape,edge){
  const mesh=economy.batches[kind],border=economy.root.getObjectByName('Flow edge/'+kind);
  mesh.geometry=shape;
  mesh.material=new T.MeshPhongMaterial({vertexColors:true,shininess:33,
    specular:0x81dbff,side:T.DoubleSide});
  border.geometry=shape.clone().scale(1.068,1,1.088);
  border.material.color.setHex(edge);
}

function weapon(scene,g,blade){
  const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:45,specular:0xffd381});
  const swings=[];
  for(const o of scene.children)if(o.name==='Whirling axes'){
    const part=o.parts.axes[0];
    const m=part.axe.children[0];
    m.name='Crescent';
    m.geometry=blade;
    if(swings.length)part.tail.rotation.x=Math.PI;
    swings.push(part);
  }
  return ()=>{
    const size=g.tool.scale[g.axe];
    for(const {arm,axe,tail} of swings){
      if(!arm.visible)continue;
      axe.children[0].material=mat;
      axe.position.set(48,0,0);
      axe.rotation.set(0,0,0);
      axe.scale.setScalar(size);
      tail.scale.setScalar((48+104*size)/150);
    }
  };
}

// 沿用原来的表面明暗、毛皮纹理和命中闪白。只替换沙地角色的固有色。
function costumes(scene){
  const tones={
    'Ice crocodile':`
      float cool=smoothstep(.014,.12,diffuseColor.b-diffuseColor.r);
      vec3 scaleColor=mix(vec3(.016,.081,.033),vec3(.23,.51,.045),diffuseColor.g);
      scaleColor=mix(scaleColor,vec3(.89,.68,.19),smoothstep(.31,.60,diffuseColor.r));
      diffuseColor.rgb=mix(diffuseColor.rgb,scaleColor,cool);`,
    'hunter.parka':`
      vec3 c=diffuseColor.rgb;
      float dye=smoothstep(.058,.19,c.b-c.r);
      diffuseColor.rgb=mix(c,c.b*vec3(.008,.69,.68),dye);`,
    'Expedition parka':`
      vec3 c=diffuseColor.rgb;
      diffuseColor.rgb=mix(c,c.b*vec3(1.03,.13,.028),smoothstep(.06,.21,c.b-c.r));`,
    'customer.parka':`
      vec3 c=diffuseColor.rgb;
      float dye=smoothstep(.018,.071,c.b-c.r);
      diffuseColor.rgb=mix(c,c.b*vec3(1.02,.195,.041),dye);`,
    'Blue crystal':'diffuseColor.rgb=vec3(1.3,.43,.027)*diffuseColor.b+vec3(.12,.017,.001);',
    'Submerged blue':'diffuseColor.rgb*=vec3(.63,1.47,1.02);'
  };
  const touched=new Set();
  // 等候、接水、离开的两套头部网格共用同一条头巾。衣服与头巾按局部高度分色。
  scene.traverse(o=>{
    if(!o.isMesh)return;
    if(o.name==='Ice shadow'||o.name==='Ice shadow up')o.material.color.setHex(0x803125);
    if(o.name!=='Queue Hood'&&o.name!=='Queue Coat')return;
    const hood=o.name==='Queue Hood',m=o.material=o.material.clone();
    m.name=hood?'Caravan scarf':'Caravan tunic';
    m.customProgramCacheKey=()=>m.name;
    m.onBeforeCompile=s=>{
      s.vertexShader='varying float band;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n band=position.y+.14*position.x;');
      const code=hood
        ? 'vec3 tint=band>2.&&band<7.?vec3(.26,.055,.023):vec3(1.68,1.43,1.05);'
        : 'vec3 tint=band>39.&&band<48.?vec3(.22,.056,.024):vec3(1.02,.195,.041);';
      s.fragmentShader='varying float band;\n'+s.fragmentShader.replace('#include <color_fragment>',
        '#include <color_fragment>\n{'+code+
        'vec3 c=diffuseColor.rgb; diffuseColor.rgb=mix(c,c.b*tint,smoothstep(.012,.06,c.b-c.r)); }');
    };
  });
  scene.traverse(o=>{
    const m=o.material;
    if(!o.isMesh ||!m ||touched.has(m)||m.transparent)return;
    touched.add(m);
    let code=tones[m.name];
    if(m.map?.name==='actors/sentry-hide.png'&&!code)
      code='diffuseColor.rgb=vec3(.36,.105,.046)*diffuseColor.b+vec3(.038,.011,.006);';
    if(m.map?.name==='actors/mammoth-fur.png')code='diffuseColor.rgb*=vec3(.79,.51,.42);';
    if(!code)return;
    const prior=m.onBeforeCompile,key=m.customProgramCacheKey();
    m.customProgramCacheKey=()=>key+'-desert-'+m.name;
    m.onBeforeCompile=function(s,...args){
      prior.call(this,s,...args);
      s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',
        '#include <color_fragment>\n{'+code+'}\n');
    };
  });
}

export async function oasis(layers,g,{scene}){
  const [full,blade]=await tradeMeshes();
  goods(layers.economy,'cooked',full,0x04377d);
  const swing=weapon(scene,g,blade);
  const creatures=landCroc(scene,g,layers.art);
  costumes(scene);
  const {shadow,finish}=shadows(scene);
  const land=desert(layers,g,scene,shadow);
  const draw=well(layers,g,scene,shadow,full);
  finish();
  return t=>{
    land(t);
    draw(t);
    creatures(t);
    swing();
  };
}
