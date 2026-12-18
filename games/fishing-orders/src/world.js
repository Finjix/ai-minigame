// 复用 05 的 Three.js 上下文、相机、深度底图与影子。V72b 的相机轴读自自己的 meta。
import * as THREE from 'three';
import * as base from '../../waterfall-fishing-sushi/src/world.js';
export { scene,camera,renderer,canvas,initRenderer,initCamera,bigPx,setView,view,U,inputAxes,render,toUI } from '../../waterfall-fishing-sushi/src/world.js';
export const VIEW_M=9.04;
const patches=['yard','belt1','belt2','port'];
const progress={value:new THREE.Vector4()};
const rim={value:0};

export function setup(meta,env) {
  base.initCamera(meta);
  const az=220*Math.PI/180, el=51.65*Math.PI/180;
  base.SUN.set(Math.cos(az)*Math.cos(el),Math.sin(el),Math.sin(az)*Math.cos(el));
  const sun=new THREE.DirectionalLight(0xfff0dc,3.35);
  sun.position.copy(base.SUN).multiplyScalar(40);
  base.scene.add(sun,sun.target,new THREE.HemisphereLight(0xcddfff,0xcdbfb2,2.8));
  const placeholder=new THREE.DataTexture(new Uint8Array([128,128,0,255]),1,1);
  base.initEnv({...env.snow,flow:placeholder});
  const m=base.envMat;
  const uniforms={ uBuild:progress, uRim:rim };
  let defs='uniform vec4 uBuild; uniform float uRim;\n', stages='';
  patches.forEach((k,i)=>{
    const {col,dep}=env[k];
    dep.minFilter=dep.magFilter=THREE.NearestFilter;
    dep.generateMipmaps=false;
    uniforms['c'+i]={value:col};
    uniforms['z'+i]={value:dep};
    uniforms['w'+i]={value:new THREE.Vector4(...meta.patches[k])};
    defs+='uniform sampler2D c'+i+',z'+i+'; uniform vec4 w'+i+';\n';
    stages+=`if(uBuild[${i}]>0.0){
      vec2 uv=(tuv-w${i}.xy)/w${i}.zw;
      if(all(greaterThanEqual(uv,vec2(0.)))&&all(lessThanEqual(uv,vec2(1.)))){
        vec2 edge=min(uv,1.0-uv)*w${i}.zw;
        float a=uBuild[${i}]*smoothstep(.0,.004,min(edge.x,edge.y));
        if(a>.35)dp=texture2D(z${i},uv).rgb;
        col=mix(col,texture2D(c${i},uv).rgb,a);
      }}\n`;
  });
  Object.assign(m.uniforms,uniforms);
  const src=m.fragmentShader;
  // 以水面平面交点确定水下可见范围。水车、入池鱼、红色告警都保持实时。
  const a=src.indexOf('  float d16 ='),b=src.indexOf('  if (uShOn');
  m.fragmentShader=defs+src.slice(0,a)+`
  vec2 q=vec2((bt.x-.5)*uWm,(.5-bt.y)*uHm);
  vec3 dir=uF+(uR*q.x+uU*q.y)/uD;
  vec3 wp=uCamPos+dir*((-.16-uCamPos.y)/dir.y);
  vec2 pool=abs(wp.xz-vec2(.11,-6.84));
  float wall=max(max(pool.x-5.61,pool.y-1.59),pool.x+pool.y-6.58);
  bool water=(wall<0.0 || wp.z< -8.55);
  vec2 wob=vec2(vn(bt*80.+uTime*.65),vn(bt.yx*95.-uTime*.5))-.5;
  vec3 col=texture2D(tCol,tuv+(water?wob*3.5/uBig:vec2(0.))).rgb;
  ${stages}
  float d16=(floor(dp.r*255.+.5)*256.+floor(dp.g*255.+.5))/65535.;
  float vz=mix(uNF.x,uNF.y,d16)+.024;
  vec3 P=uCamPos+dir*vz;
  if(water) {
    float k=vn(wp.xz*4.+wob*2.+uTime*.7);
    col+=vec3(.18,.23,.3)*pow(k,6.);
    if(wp.z< -8.55) vz=max(vz,(-.3-uCamPos.y)/dir.y);
  }
  vec2 rimP=abs(P.xz-vec2(.11,-6.84));
  float rimD=max(max(rimP.x-5.61,rimP.y-1.59),rimP.x+rimP.y-6.58);
  if(rimD>-.05&&rimD<.38&&P.y>-.06&&col.r>col.b&&col.r>.55&&!(abs(P.x-.11)<1.16&&P.z> -5.21))
    col=mix(col,vec3(1.,.095,.04),uRim);
  `+src.slice(b);
}

export function environment(t,unlocked,warning) {
  patches.forEach((k,i)=>{
    const started=unlocked[['fence','belt1','belt2','up300'][i]];
    progress.value.setComponent(i,started?Math.min(1,Math.max(0,(t-started)/.38)):0);
  });
  rim.value=warning;
}
