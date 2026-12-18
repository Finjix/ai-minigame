// 冰面、小院、码头和分阶段建筑，沿用 V72b 页面后期与同方向远距离相机。
const { W, H, BACK, renderer: r, scene, camera, placeSun, THREE:T } = await import('./core.js');
const { WHEELS, packer } = await import('./world.js');
// 原片没有人从桌尾穿过。保留两位厨师的切鱼点，为试玩的横向通道留出身体宽度。
const table=new T.Box3().setFromObject(packer);
packer.scale.z*=2.49/(table.max.z-table.min.z);
packer.position.z+=2.19-new T.Box3().setFromObject(packer).max.z;
const save = (p, body) => fetch('/_save?p=env/' + p, { method:'POST', body }).then(r=>r.text());
const c = new T.PerspectiveCamera(), D=3000, near=D-60, far=D+60;
const L = new T.Vector3(-1.3,0,1.8);c.position.copy(L).addScaledVector(BACK,D);c.lookAt(L);c.updateMatrixWorld();
const axis=k=>new T.Vector3().setFromMatrixColumn(c.matrixWorld,k);
const R=axis(0),U=axis(1),F=axis(2).negate();
const Wm=31,Hm=44,ppm=96,fullW=Wm*ppm,fullH=Hm*ppm;
const fov=2*Math.atan(Hm/2/D)*180/Math.PI,aspect=Wm/Hm;
const meta={fullW,fullH,Wm,Hm,ppm,D,near,far,fov,aspect,L:L.toArray(),R:R.toArray(),U:U.toArray(),F:F.toArray()};
const M=44,IW=W-M*2,IH=H-M*2;
function grab(ctx,ox,oy){
  const w=Math.min(IW,fullW-ox), h=Math.min(IH,fullH-oy);
  ctx.drawImage(r.domElement,M,M,w,h,ox,oy,w,h);
}
const mats=new Map();
function depthMat(side) {
  if(!mats.has(side))mats.set(side,new T.ShaderMaterial({
    side, vertexShader: [
      'varying float d; void main(){ vec3 transformed=position;',
      '#include <project_vertex>',
      'd=(-mvPosition.z-2940.0)/120.0;}'
    ].join('\n'),
    fragmentShader: 'varying float d; void main(){ float z=floor(clamp(d,0.,1.)*65535.+.5); gl_FragColor=vec4(floor(z/256.),mod(z,256.),0.,255.)/255.; }'
  }));return mats.get(side);
}
const icon=document.querySelector('#ui image[width="74"]');
if(icon){
 const im = new Image();im.src=icon.getAttribute('href');await im.decode();
 const cv=document.createElement('canvas');cv.width=cv.height=144;cv.getContext('2d').drawImage(im,0,0,144,144);
 await save('food.png',await new Promise(ok=>cv.toBlob(ok)));
}
const sizes=[];
for(const [tag,t] of [['snow',0],['yard',57],['production',67],['port',87]]){
  camera.clearViewOffset();Object.assign(camera,{aspect:W/H,fov:window.TL.vfov,near:15,far:220});camera.updateProjectionMatrix();
  renderFrame(t*60);scene.updateMatrixWorld(true);
  const hidden=[];
  function hide(o){if(o.visible){hidden.push(o);o.visible=false;}}
  // 隐去角色、货物、鱼群、水车转子与锁板。建筑保留原版阴影，取款格由直接到账替代。
  for(const w of WHEELS)for(const e of [w.spin,w.ice,w.board,w.fx])hide(e);
  for(const o of scene.children) {
    if (!o.visible || o.isLight)continue;
    const {x,y,z}=o.position;
    if(o.isGroup){
      let actor=false;o.traverseVisible(m=>{if(m.isSkinnedMesh)actor=true;});
      if(actor || Math.abs(z+8.75)<.01 || (x===-8&&z<0) || (x===-2.57&&y>.4))hide(o);
    }else if(o.isMesh){
      if (o.userData.setFill || o.isInstancedMesh && (o.count!==80 || !Array.isArray(o.material)) ||
        (o.material?.isShaderMaterial && !o.userData.water) || Math.abs(z+7.9)<.01)hide(o);
    } else if(o.isSprite || o.isPoints)hide(o);
  }
  Object.assign(camera,{near,far,fov,aspect});camera.position.copy(c.position);camera.quaternion.copy(c.quaternion);camera.updateMatrixWorld();
  const restore=[], bg=scene.background;
  for(const depth of [false,true]){
    if(depth){
      const all=[];scene.traverseVisible(o=>{if(o.isMesh)all.push(o);});
      for(const o of all){
        const m=Array.isArray(o.material)?o.material[0]:o.material;
        if(m.transparent||o.userData.water||m.side===T.BackSide){hide(o);continue;}
        restore.push([o,o.material,o.onBeforeRender]);o.material=depthMat(m.side);o.onBeforeRender=()=>{};
      }
      scene.background=new T.Color(0xffffff);r.shadowMap.enabled=false;
    }
    const cv=document.createElement('canvas');cv.width=fullW;cv.height=fullH;
    const ctx=cv.getContext('2d');
    for(let y=0;y<fullH;y+=IH)for(let x=0;x<fullW;x+=IW){
      camera.setViewOffset(fullW,fullH,x-M,y-M,W,H);camera.updateProjectionMatrix();
      const p=L.clone().addScaledVector(R,(x+IW*.5)/ppm-Wm*.5).addScaledVector(U,Hm*.5-(y+IH*.5)/ppm);
      p.addScaledVector(F,-p.y/F.y);placeSun(p);
      r.setRenderTarget(null);r.clear();
      if(depth)r.render(scene,camera);
      else {
        window.renderSource();r.setRenderTarget(null);
      }
      grab(ctx,x,y);
    }
    sizes.push(await save(tag+(depth?'_d':'')+'.png',await new Promise(ok=>cv.toBlob(ok,'image/png'))));
    cv.width=cv.height=1;
  }
  scene.background=bg;r.shadowMap.enabled=true;
  for (const [o,m,f] of restore){o.material=m;o.onBeforeRender=f;}
  for(const o of hidden)o.visible=true;
}
await save('meta.json',JSON.stringify(meta));
return sizes;
