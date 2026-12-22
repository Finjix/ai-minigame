import {withFilm} from './source.mjs';
import fs from 'node:fs';
import sharp from 'sharp';
const cache='build/icefish-archers/bake/',out='games/icefish-archers/minigame/assets/env/';
for(const p of [cache,out])fs.mkdirSync(p,{recursive:true});
const shots=[['base',700],['gate',3820,36,-11,32]];
if(!process.argv.includes('--compress'))await withFilm(false,async page=>{
  const atlas=await page.evaluate(()=>{
    let img;
    film.scene.traverse(o=>{const c=o.material?.uniforms?.tex?.value?.image;if(c?.width===1280)img=c});
    return img.toDataURL().split(',')[1];
  });
  await sharp(Buffer.from(atlas,'base64')).resize(640).png({palette:true,colours:128}).toFile(out+'effects.png');
  const meta=await page.evaluate(()=>{
    const {scene,camera:c,renderer:r,stages}=film;
    const L=new T.Vector3(16,0,-12);
    const axis=new T.Vector3(56.7673,85.4185,63.8263);
    const D=axis.length(),Wm=88,ppm=44,fullW=Wm*ppm;
    c.position.copy(L).add(axis);c.lookAt(L);c.updateMatrixWorld();
    const [R,U,F]=[0,1,2].map(j=>new T.Vector3().setFromMatrixColumn(c.matrixWorld,j).multiplyScalar(j===2?-1:1).toArray());
    const fov=2*Math.atan(Wm/(2*D))*180/Math.PI;
    const cfg={R,U,F,L:L.toArray(),D,near:45,far:195,fov,aspect:1,fullW,fullH:fullW,Wm,Hm:Wm,ppm};
    for(const obj of scene.children)if(!obj.isLight&&obj!==stages.world.root)obj.visible=false;
    Object.assign(c,{aspect:1,fov,near:45,far:195});c.updateProjectionMatrix();
    const depth=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying float h;void main(){vec4 p=modelMatrix*vec4(position,1.);h=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader:`varying float h;void main(){gl_FragColor=vec4(vec3(clamp((h+1.)/12.,0.,1.)),1.);}`});
    window.paint=(f,x,z,size,dep)=>{
      const set=stages.world.root;
      stages.world.update(f);stages.river.update(0);
      set.traverse(o=>{if(/^(Pay|Feeder|Dispatch)_/.test(o.name))o.visible=false});
      // Keep the checkout and moving fence at their normal serving position.
      for(const n of ['Supply_Counter','Crowd_Rail']){const obj=stages.world.node(n);if(obj?.userData.bakePos)obj.position.copy(obj.userData.bakePos);else if(obj)obj.userData.bakePos=obj.position.clone()}
      c.clearViewOffset();
      let w=fullW,left=0,top=0;
      if(size){
        const p=new T.Vector3(x,1,z).project(c);
        w=size*ppm;
        left=Math.round((p.x+1)*fullW/2-w/2);top=Math.round((1-p.y)*fullW/2-w/2);
        c.setViewOffset(fullW,fullW,left,top,w,w);
      }
      r.setSize(w,w,false);
      const hidden=[];
      if(dep)set.traverseVisible(o=>{if(o.isMesh&&o.material.transparent){o.visible=false;hidden.push(o)}});
      scene.overrideMaterial=dep?depth:null;
      r.render(scene,c);
      for(const o of hidden)o.visible=true;
      return {box:[left/fullW,top/fullW,w/fullW],data:r.domElement.toDataURL(dep?'image/png':'image/jpeg',.97).split(',')[1]};
    };
    window.sign=(k,f)=>{
      scene.overrideMaterial=null;stages.world.update(f);
      const el=stages.world.node('Pay_'+k);
      const tile=el.clone();tile.position.set(0,0,0);tile.scale.setScalar(1);tile.visible=true;
      tile.traverse(m=>{if(m!==tile)m.visible=!/Glyph|Fill/.test(m.name)});
      const s=new T.Scene();s.add(tile);
      const cam=new T.OrthographicCamera(-2.5,2.5,2.5,-2.5,.1,30);cam.position.set(0,10,0);cam.up.set(0,0,-1);cam.lookAt(0,0,0);
      r.setSize(256,256,false);r.setClearColor(0x00ff00);
      r.render(s,cam);
      return r.domElement.toDataURL().split(',')[1];
    };
    return cfg;
  });
  meta.boxes={};
  for(const [id,f,x,z,size] of shots)for(const dep of [false,true]){
    const {box,data}=await page.evaluate((...args)=>window.paint(...args),f,x,z,size,dep);
    meta.boxes[id]=box;
    fs.writeFileSync(cache+id+(dep?'.png':'.jpg'),Buffer.from(data,'base64'));
  }
  fs.writeFileSync(out+'meta.json',JSON.stringify(meta));
  for(const [k,f] of [['Training',700],['Transfer',2800],['Serving',3200],['Unlock',700],['Annex',3839]]){
    const data=Buffer.from(await page.evaluate((k,f)=>window.sign(k,f),k,f), 'base64');
    const pix=await sharp(data).ensureAlpha().raw().toBuffer();
    for(let i=0;i<pix.length;i+=4)if(pix[i+1]>pix[i]+45&&pix[i+1]>pix[i+2]+45)pix.fill(0,i,i+4);
    await sharp(pix,{raw:{width:256,height:256,channels:4}}).png({palette:true}).toFile(out+k+'.png');
  }
});
for(const [id] of shots){
  await sharp(cache+id+'.jpg').jpeg({quality:86,mozjpeg:true}).toFile(out+id+'.jpg');
  await sharp(cache+id+'.png').greyscale().resize({width:id==='base'?2024:undefined,kernel:'nearest'}).toColourspace('b-w').png({compressionLevel:9,adaptiveFiltering:true}).toFile(out+id+'.png');
  await sharp(cache+id+'.jpg').resize(930).toFile(cache+id+'-small.jpg');
}
