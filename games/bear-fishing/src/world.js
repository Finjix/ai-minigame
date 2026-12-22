import * as T from 'three';
import * as base from '../../waterfall-fishing-sushi/src/world.js';
import {windowView} from '../../../shared/playable/market-view.js';
export {initRenderer,renderer,canvas,scene,camera,U,bigPx,toUI} from '../../waterfall-fishing-sushi/src/world.js';
export const inputAxes={R:[1,0,0],U:[0,0,-1]};
export const VIEW_M=9.23;
export const setView=windowView;
let sun;
export function setup(){
  const yaw=40*Math.PI/180,tilt=50*Math.PI/180;
  const F=new T.Vector3(-Math.sin(yaw)*Math.cos(tilt),-Math.sin(tilt),-Math.cos(yaw)*Math.cos(tilt));
  const R=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
  const U=new T.Vector3().crossVectors(R,F);
  base.initCamera({R:R.toArray(),U:U.toArray(),F:F.toArray(),L:[0,0,8],D:76,fullW:6400,fullH:6400,ppm:100,
    fov:Math.atan(32/76)*360/Math.PI,aspect:1,near:20,far:135});
  const {scene,renderer}=base;
  scene.background=new T.Color(0xdce5ef);
  const rim=new T.DirectionalLight(0xc1e5ff,.61);
  rim.position.set(-6,4,-9);
  sun=new T.DirectionalLight(0xfff1e8,2.05);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.bias=-.00011;sun.shadow.normalBias=.012;sun.shadow.radius=2;
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.15,far:64});
  sun.shadow.camera.updateProjectionMatrix();
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
  scene.add(sun,sun.target,rim,new T.HemisphereLight(0xeff1ff,0xd1d1ec,1.56));
}
export function render([,z]){
  sun.target.position.set(0,0,Math.round(z*16)/16);
  sun.position.set(9.3,24,sun.target.position.z+1.35);
  base.renderer.clear();
  base.renderer.render(base.scene,base.camera);
}
