import {riverDepth} from '../river-depth.js'
import * as THREE from 'three'
import {randomSeed,PI,TAU,sin,cos,min,max,clip} from './timing.js'

export const SHADOW=0, FINSHADOW=1, RIPPLE=2, WAKE=3, GOLD=4, STAR=5, BLOOD=6, SPECTRUM=7,
  BUBBLE=8, SOOT=9, SQUIRT=10, GREEN=11, WAVE=12, HAZE=13, RED=14, PUFF=15, SOUP=16, TRAIL=17, LIME=18, BILLOW=19, BILL_SHADE=20, PINK=21, SPRITZ=22
const T=256, N=5
const vertex=/* glsl */`
  ${riverDepth}
  attribute vec4 modifiers;
  attribute vec3 tint;
  varying vec2 coord;
  varying vec4 colour;
  void main(){
    vec2 cell=vec2(mod(modifiers.x,5.),4.-floor(modifiers.x*.2));
    coord=(cell+(uv*.981+.0095))*.20;
    colour=vec4(tint,modifiers.y);
    vec4 worldPos=modelMatrix*instanceMatrix*vec4(position,1.);
    vec4 positionV=viewMatrix*worldPos;
    if(modifiers.w>.5)riverDepth(positionV,worldPos.y);
    else positionV.xyz*=1.-modifiers.z;
    gl_Position=projectionMatrix*positionV;
  }`
const fragment=/* glsl */`
  uniform sampler2D tex;
  varying vec2 coord;
  varying vec4 colour;
  void main(){
    vec4 c=texture2D(tex,coord)*colour;
    if(c.a<.004)discard;
    gl_FragColor=c;
  }`
class Paint {
  constructor(root,texture,n,order,test){
    const geo=new THREE.PlaneGeometry(1,1)
    this.m=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4, false).setUsage(THREE.DynamicDrawUsage)
    this.c=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3,false).setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('modifiers',this.m);geo.setAttribute('tint',this.c)
    const material=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,
      toneMapped:false,depthTest:test,side:THREE.FrontSide,uniforms:{tex:{value:texture}}})
    this.mesh=new THREE.InstancedMesh(geo,material,n)
    this.mesh.name='Catch • particles '+order;this.mesh.frustumCulled=false;this.mesh.renderOrder=order
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.max=n;this.count=0
    root.add(this.mesh)
  }
  put(mat,slot,alpha,rgb,bias){
    if(alpha<.003)return
    if(this.count>=this.max) throw new Error('Particle pool exhausted '+this.max)
    const i=this.count++
    this.mesh.setMatrixAt(i,mat)
    const water=slot===WAVE||slot===FINSHADOW||slot===WAKE
    this.m.setXYZW(i,slot,alpha,bias,water?1:0)
    this.c.setXYZ(i,(rgb>>16&255)/255,(rgb>>8&255)/255,(rgb&255)/255)
  }
  flush(){
    this.mesh.visible=!!this.count;this.mesh.count=this.count
    if(!this.count)return
    for(const attr of [this.mesh.instanceMatrix,this.m,this.c]){
      attr.clearUpdateRanges();attr.addUpdateRange(0,this.count*attr.itemSize);attr.needsUpdate=true
    }
  }
}
const q=new THREE.Quaternion(),turn=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),mat=new THREE.Matrix4()
const axis=new THREE.Vector3(0,0,1)
const horizontal=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-PI/2)
export function effects(root,camera,texture){
  const ground=new Paint(root,texture,700,4,true),mist=new Paint(root,texture,1480,17,true),hud=new Paint(root,texture,32,41,false)
  return {
    ground(pos,slot,w,h,alpha=1,rot=0,rgb=0xffffff,bias=0){
      p.set(pos[0],pos[2],-pos[1]);s.set(w,h,1)
      q.copy(horizontal).multiply(turn.setFromAxisAngle(axis,rot))
      ground.put(mat.compose(p,q,s),slot,alpha,rgb,bias)
    },
    air(pos,slot,w,h,alpha=1,rot=0,rgb=0xffffff,bias=.009,overlay=false){
      p.set(pos[0],pos[2],-pos[1]);s.set(w,h,1)
      q.copy(camera.quaternion).multiply(turn.setFromAxisAngle(axis,rot))
      ;(overlay?hud:mist).put(mat.compose(p,q,s),slot,alpha,rgb,bias)
    },
    clear(){ground.count=mist.count=hud.count=0},
    flush(){ground.flush();mist.flush();hud.flush()}
  }
}
