import * as THREE from 'three';
import { snowfield,iceCroc,flash } from './glacier.js';
import { tradeMeshes } from '../../snow-camp/src/trade.js';

function reskinStock(economy,key,geometry,ink){
  const body=economy.batches[key];
  const border=economy.root.getObjectByName('Flow edge/'+key);
  body.geometry=geometry;
  body.material=new THREE.MeshPhongMaterial({vertexColors:true,shininess:key==='raw'?72:94,
    specular:key==='raw'?0x8163b8:0xffe994,side:THREE.DoubleSide});
  border.geometry=geometry.clone().scale(1.049,.98,1.08);
  border.material.color.setHex(ink);
}

// 着色只改受光前的底色，保留皮毛、转身、命中闪白和角色受击的原始着色器。
function dye(material,name,code){
  const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.customProgramCacheKey=()=>key+'-ore-'+name;
  material.onBeforeCompile=function(shader,...args){
    previous.call(this,shader,...args);
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n'+code+'\n');
  };
}
function palette(scene){
  const seen=new Set();
  scene.traverse(node=>{
    const mat=node.material;
    if(!node.isMesh || !mat || seen.has(mat) || mat.transparent)return;
    seen.add(mat);
    const key=mat.map?.name||'';
    // 只给帮手换橙色外套，主角始终使用 22 的原始贴图和材质。
    if(mat.name==='Expedition parka'){
      dye(mat,'parka',`
        vec3 coat = diffuseColor.rgb;
        float dyeFactor = smoothstep(.045,.20,coat.b-coat.r);
        diffuseColor.rgb=mix(coat,vec3(coat.b*1.25,coat.g*.31+coat.r*.05,coat.b*.019),dyeFactor);
      `);
    }else if(key==='actors/mammoth-fur.png'){
      dye(mat,'mammoth','diffuseColor.rgb*=vec3(.51,.65,1.02);');
    }else if(key==='actors/shark-hide.png'){
      dye(mat,'shark','diffuseColor.rgb*=vec3(.48,1.37,1.12);');
    }else if(key==='actors/sentry-hide.png'){
      dye(mat,'beast','diffuseColor.rgb=diffuseColor.bgr*vec3(.38,1.09,1.73)+vec3(.01,.055,.28);');
    }else if(mat.name==='Economy/furnace'){
      mat.color.setHex(0xf9b626).multiplyScalar(.09);
      mat.emissive.setHex(0xffad62);
    }
  });
}
// 晶簇随躯干一起俯仰和倾倒。与背包、地面掉落使用同一块七面石英。
function deposits(scene,ore,art){
  const parent=scene.getObjectByName('Mammoth').getObjectByName('Coat');
  const y=231,z=5;
  const material=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x9c83f8,shininess:42});
  art.hitMaterial(material,0,true);
  const rows=[[-21,5,.9,.43],[20,4,.84,-.51],[1,-12,1.45,0],[0,32,.77,.17]];
  for(const [x,d,height,lean] of rows){
    const shard=new THREE.Mesh(ore,material);
    const k=1.3;
    shard.position.set(x*k,y+6,z+d*k);
    shard.rotation.set(-.36,0,Math.PI/2+lean,'ZXY');
    shard.scale.set(height*1.42*k,1.95*k,.8*k);
    parent.add(shard);
  }
  return (t,g)=>flash(art,g,material,1,t);
}
export async function goldMine(layers,g,world){
  const {scene}=world;
  const {economy,art}=layers;
  const [ore,bar,pickaxe]=await tradeMeshes();
  reskinStock(economy,'raw',ore,0x311157);
  reskinStock(economy,'cooked',bar,0x814319);
  const steel=new THREE.MeshPhongMaterial({vertexColors:true,shininess:42,specular:0x887355});
  const picks=[];
  for(const rotor of scene.children)if(rotor.name==='Whirling axes'){
    const part=rotor.parts.axes[0];
    const mesh=part.axe.children[0];
    mesh.geometry=pickaxe;
    mesh.name='Mining pick';
    // 矿工的公转方向和主角相反，拖尾始终在镐头后方。
    if(picks.length)part.tail.rotation.x=Math.PI;
    picks.push(part);
  }
  palette(scene);
  const glint=deposits(scene,ore,art);
  const snow=snowfield(world,layers),bite=iceCroc(scene,g,art,ore);
  return t=>{
    snow(t);
    bite(t);
    glint(t,g);
    const size=g.tool.scale[g.axe];
    for(const {arm,axe,tail} of picks){
      if(!arm.visible)continue;
      axe.children[0].material=steel;
      axe.position.set(48,0,0);
      axe.rotation.set(0,0,0);
      axe.scale.setScalar(size);
      tail.scale.setScalar((48+104*size)/150);
    }
  };
}
