import * as T from 'three';
import * as base from '../../waterfall-fishing-sushi/src/world.js';
import {windowView} from '../../../shared/playable/market-view.js';
import {tex,json} from '../../../shared/playable/loader.js';
import {smooth} from '../../../shared/playable/util.js';
export {initRenderer,renderer,canvas,scene,camera,U,bigPx,toUI} from '../../waterfall-fishing-sushi/src/world.js';
export const inputAxes={R:[1,0,0],U:[0,0,-1]};
export const VIEW_M=24;
const win={value:new T.Vector4()},gate={value:0};
const env=new T.Scene();
export function setView(...args){win.value.fromArray(windowView(...args))}
export async function setup(){
  const dir='assets/env/';
  const m=await json(dir+'meta.json');
  base.initCamera(m);
  const uniforms={win,gate,time:base.U.uTime,res:base.U.uRes,origin:{value:base.camera.position},
    R:{value:new T.Vector3(...m.R)},U:{value:new T.Vector3(...m.U)},F:{value:new T.Vector3(...m.F)}};
  const names=['base','gate'];
  await Promise.all(names.map(async (k,i)=>{
    const [col,dep]=await Promise.all(['.jpg','.png'].map(ext=>tex(dir+k+ext,{srgb:false})));
    dep.generateMipmaps=false;dep.magFilter=dep.minFilter=T.NearestFilter;
    uniforms['c'+i]={value:col};uniforms['h'+i]={value:dep};
    uniforms['w'+i]={value:new T.Vector3(...m.boxes[k])};
  }));
  // Store world height rather than eye distance. Flat ice and snow retain precise contact at grazing angles.
  const mat=new T.ShaderMaterial({uniforms,depthFunc:T.AlwaysDepth,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      uniform vec4 win;uniform vec2 res;uniform float time;
      uniform vec3 origin,R,U,F; uniform float gate;
      uniform sampler2D c0,h0,c1,h1;
      uniform vec3 w1;
      void blendPlot(vec2 p,vec3 box,float k,sampler2D col,sampler2D dep,inout vec3 rgb,inout float h){
        vec2 uv=(p-box.xy)/box.z;
        if(k<=0.||any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return;
        uv.y=1.-uv.y;
        vec2 a=min(uv,1.-uv);
        float b=k*smoothstep(.0,.036,min(a.x,a.y));
        rgb=mix(rgb,texture2D(col,uv).rgb,b);
        if(b>.48)h=texture2D(dep,uv).r;
      }
      void main(){
        vec2 q=gl_FragCoord.xy/res;
        vec2 p=win.xy+vec2(q.x,1.-q.y)*win.zw;
        vec2 uv=vec2(p.x,1.-p.y);
        vec3 dir=F+((uv.x-.5)*R+(uv.y-.5)*U)*(88./120.8);
        vec3 pos=origin-dir*((origin.y+.36)/dir.y);
        bool river=pos.x<-.05&&pos.x>-14.77&&pos.z<2.26&&texture2D(h0,uv).r<.085;
        if(river)uv+=.00051*vec2(sin(pos.z*5.1+pos.x*2.7-time*3.),cos(pos.x*4.12+pos.z*1.9-time*2.43));
        vec3 rgb=texture2D(c0,uv).rgb;
        float h=texture2D(h0,uv).r;
        blendPlot(p,w1,gate*smoothstep(23.,26.,pos.x),c1,h1,rgb,h);
        float y=h*12.-1.;
        if(y<.04&&y>-.12)y=0.;
        if(y<-.12&&y>-.27)y=-.18;
        // Leave room for the submerged fins without moving swimmers in front of the dock.
        if(river)y=-1.88;
        float d=(y-.029-origin.y)/dir.y;
        gl_FragDepth=195./150.*(1.-45./d);
        gl_FragColor=vec4(rgb,1.);
      }`});
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),mat);
  plane.frustumCulled=false;env.add(plane);
}
export function animate(t,k){
  gate.value=smooth((t-(k.gate??Infinity))/.41);
}
export function render(){
  const {renderer,camera,scene}=base;
  renderer.clear();renderer.render(env,camera);renderer.render(scene,camera);
}
