import {enamel,rackEdge,rackInk,rackShape} from './glaze.js'
import * as THREE from 'three'

import {riverDepth} from '../river-depth.js'
import {flexMap} from './flex.js'

const vertex = /* glsl */`
${riverDepth}
uniform sampler2D kinematics;
attribute vec4 item;
attribute vec4 motion;
attribute vec4 body;
varying vec2 paint;
varying vec4 vItem;
varying vec4 vMotion;
varying vec3 viewN;
varying vec3 worldN;
varying vec3 co;
varying vec3 local;
varying float faceSide;
void main() {
    vec3 p = position, n = normal;
    local=p;
    vItem = item;
    vMotion = motion;
    paint=uv;
#ifdef TUNA
    float t=.5-p.z;
    p*=body.xyz;
    n/=body.xyz;
    if(abs(body.w)>.001) {
        float h=clamp((t-.24)/.76,0.,1.);
        float sw=clamp(2.12*h*body.w,-.9,.9);
        mat2 turn=mat2(sqrt(1.-sw*sw),sw,-sw,sqrt(1.-sw*sw));
        vec2 offset=turn*vec2(p.x,0.);
        p.x=offset.x+body.w*h*h;
        p.z+=offset.y+.735*h*h*h*body.w*body.w;
        n.xz=turn*n.xz;
    }
    if(item.x>.001) {
        // The centreline was fitted to eight anatomical landmarks. Preserve arc length.
        vec4 wave=texture2D(kinematics,vec2((t*96.+.5)/97.,item.y*.1591549431+.0052083333));
        float dx=p.x;
        p.x=mix(dx,dx*wave.w+wave.x,item.x);
        p.z+=item.x*(wave.z*dx-wave.y);
        n.xz=mix(n.xz,mat2(wave.w,wave.z,-wave.z,wave.w)*n.xz,item.x);
    }
#endif
#ifdef STEAK
    ${rackShape}
#endif
    co=p;
    mat3 M=mat3(instanceMatrix);
    faceSide=(mat3(viewMatrix)*mat3(modelMatrix)*M[0]).z;
    vec3 len2=vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2]));
    worldN=normalize(mat3(modelMatrix)*M*(n/max(vec3(.000001),len2)));
    viewN=normalize(mat3(viewMatrix)*worldN);
    vec4 worldPos=modelMatrix*instanceMatrix*vec4(p,1.);
    vec4 viewPos=viewMatrix*worldPos;
#ifdef TUNA
    if(item.x>.0)riverDepth(viewPos,worldPos.y);
#endif
    vec4 clip=projectionMatrix*viewPos;
#ifdef INK
    vec2 offset=viewN.xy;
    float inkWidth=item.w;
#ifdef STEAK
    if(motion.w>.5){
        // Internal rims are not visible where a neighboring cut bears against the skin.
        float seam=smoothstep(.22,.465,-sign(item.y)*local.y);
        float hollow=(1.-smoothstep(.11,.178,abs(local.x)))*smoothstep(.02,.102,local.z);
        inkWidth*=max(.08,1.-abs(item.y)*seam-.37*hollow);
    }
#endif
#ifdef TUNA
    if(paint.y>.734 && paint.y<.799) inkWidth*=.66;
    if(paint.y>.862 && paint.y<.88) inkWidth*=.84;
#endif
#ifdef STEAK
    ${rackInk}
#endif
    clip.xy+=offset*inkWidth*clip.w*2./vec2(1080.,1920.);
    clip.z+=clip.w*.00000012;
#endif
    gl_Position=clip;
}`
const fragment=/* glsl */`
uniform sampler2D pigment;
uniform float opacity;
varying vec2 paint;
varying vec4 vItem;
varying vec4 vMotion;
varying vec3 viewN;
varying vec3 worldN;
varying vec3 co;
varying vec3 local;
varying float faceSide;
void main() {
    vec3 n=normalize(worldN);
    float light=dot(n,normalize(vec3(-.42,.82,.39)));
    float facing=abs(normalize(viewN).z);
    float fres=pow(1.-min(1.,facing),2.);
    float flash=vItem.z;
    float gold=vMotion.x;
    float t=.5-local.z;
#ifdef TUNA
    if(vMotion.z>0. && t<vMotion.z) discard;
    bool eye=paint.y>.892;
    if(eye && (gold>.18 || faceSide*local.x<0. || vMotion.w<-.74)) discard;
#endif
#ifdef INK
#ifdef TUNA
    if(eye) discard;
    vec3 col=vec3(.071,.061,.125);
    col=mix(col,vec3(.032,.06,.147),vItem.x);
    col=mix(col,vec3(1.,.984,.48),gold);
#elif defined(STEAK)
    vec3 col=vec3(.048,.032,.113);
    ${rackEdge}
#else
    vec3 col=vec3(.003,.22,.022);
#endif
    col=mix(col,vec3(1.),flash*.35);
#else
    vec3 tex=texture2D(pigment,paint).rgb;
    vec3 col=linearToOutputTexel(vec4(tex,1.)).rgb;
#ifdef TUNA
    float bright=clamp(.979+.098*light+.026*n.y,.79,1.05);
    col*=bright;
    col=mix(col,vec3(.36,.29,.38),fres*.19);
    if(eye) col=linearToOutputTexel(vec4(tex,1.)).rgb;
    if(vItem.x>.0) {
        float sub=1.-smoothstep(-.061,-.040,co.y+.003*sin(159.*t+vItem.y));
        col=mix(col,vec3(.90,.88,.92),vItem.x*(1.-smoothstep(.023,.036,co.y))*(1.-smoothstep(.018,.095,t)));
        if(paint.y>.653 && paint.y<.72) col=mix(col,vec3(.89,.88,.92),1.-smoothstep(.008,.022,abs(co.y-.001)));
        if(paint.y>.862 && paint.y<.88) col=mix(col,vec3(.71,.71,.77),.61);
        vec3 soaked=mix(vec3(.019,.13,.19),col*vec3(.53,.66,.76),.31);
        if(paint.y>.862 && paint.y<.88) soaked=mix(soaked,vec3(.206,.206,.29),.84);
        col=mix(col,soaked,vItem.x*sub*vMotion.w);
        float breaking=(1.-smoothstep(.001,.0075,abs(co.y+.047+.003*sin(202.*t+2.*vItem.y))));
        float fizz=.46+.30*cos(t*174.+co.x*232.-vItem.y*4.);
        col=mix(col,vec3(.875,.936,1.),vItem.x*vMotion.w*breaking*fizz*smoothstep(.37,.56,t));
    }
    if(vMotion.w<0.){
        float frost=-vMotion.w;
        float rim=smoothstep(.03,.107,local.y);
        float shade=.664+.205*n.y+.054*light+.086*(1.-fres);
        vec3 belly=mix(vec3(.947,.938,.925),vec3(.56,.706,.928),rim)*shade;
        if(paint.y>.52 && paint.y<.82) belly=mix(belly,vec3(.15,.26,.38),.30+.14*fres);
        if(paint.y>.725 && paint.y<.788) belly*=.81;
        if(!eye) col=mix(col,belly,frost);
        if(vMotion.z>.006 && t-vMotion.z<.007) col*=vec3(.36,.32,.34);
    }
    if(gold>.0) {
        float crossDist=length(vec2(t-.109,co.y-.015));
        vec2 d=vec2(t-.109,co.y-.015);
        float cx=1.-smoothstep(.005,.011,abs(abs(d.x)-abs(d.y)));
        col=mix(col,vec3(.993,.963,.907),.24*gold);
        col=mix(col,vec3(.18,.156,.206),gold*cx*(1.-smoothstep(.024,.033,crossDist)));
        col+=gold*vec3(.17,.14,.027)*fres;
    }
#elif defined(STEAK)
    col*=clamp(.956+.089*light+.036*n.y,.78,1.03);
    col=mix(col,vec3(.26,.16,.31),.06*fres);
    if(paint.y>.798){
        float lip=smoothstep(.382,.452,abs(local.y));
        col=mix(col,vec3(.047,.029,.089),lip);
    }
    ${enamel}
    if(vMotion.w>.5){
        // Sections warm toward apricot as they clear the awning.
        float sun=clamp(vMotion.w-(vMotion.w>2.5?3.:1.),0.,1.);
        float inner=step(.80,paint.y)*step(.55,paint.x);
        float flesh=step(paint.y,.798)*smoothstep(.27,.54,col.r-col.b);
        vec3 cooler=mix(vec3(-.031,-.014,-.033),vec3(.01,.019,-.006),sun);
        vec3 warmer=mix(vec3(-.104,-.012,.044),vec3(-.04,.089,.065),sun);
        col+=mix(cooler,warmer,flesh)*smoothstep(.18,.57,col.b+col.r);
        col+=vec3(.031,.036,-.011)*inner;
        if(paint.y>.798 && abs(local.y)>.372 && inner<.5){
            float seam=smoothstep(.31,.445,-sign(vItem.y)*local.y)*abs(vItem.y);
            col=mix(col,vec3(.64,.79,.89),.135+.862*seam);
        }
        if(vMotion.w>2.5 && paint.y>.798){
            float cut=inner;
            if(local.x>.0 && local.x<.14)cut=max(cut,(1.-smoothstep(.445,.477,local.z-.041*max(0.,-local.y-.1)))*step(.20,local.z));
            float u=.665*1.856*local.x+.746*2.231*local.z;
            vec3 skin=mix(vec3(.668,.78,.899),vec3(.731,.855,.974),smoothstep(-.94,-.41,u));
            skin-=vec3(.155,.165,.14)*smoothstep(.49,1.02,u);
            skin-=vec3(.084,.079,.054)*smoothstep(.2,.52,-local.y);
            skin-=vec3(.18,.12,.055)*smoothstep(.291,.36,local.z)*step(local.x,-.16);
            skin+=vec3(.051,.047,.029)*smoothstep(.153,.383,local.y);
            vec3 salmon=mix(vec3(.382,.092,.135),vec3(.581,.151,.174),smoothstep(.502,.764,u));
            salmon+=vec3(.235,.12,.055)*smoothstep(.059,.405,local.y);
            salmon+=vec3(.304,.251,.144)*(1.-smoothstep(-.431,-.21,local.y));
            float rim=smoothstep(.374,.455,abs(local.y));
            float seam=smoothstep(.31,.463,-local.y);
            col=mix(mix(skin,salmon,cut),mix(vec3(.034,.071,.158),vec3(.115,.041,.086),cut),rim*(1.-.51*seam));
        }
        if(paint.y<.798 && local.z>.106 && abs(local.x)<.166) {
            float lip=(1.-smoothstep(.135,.165,abs(local.x)))*smoothstep(.10,.145,local.z);
            col=mix(col,vec3(1.,.787,.60),lip*.31);
        }
    }
#else
    col*=clamp(.957+.091*light,.812,1.051);
    col.g+=.03*max(n.y,0.);
    col+=vec3(.022,-.002,.022);
    if(paint.y>.790){
        float lip=smoothstep(.386,.448,abs(local.y));
        col=mix(col,vec3(.00,.305,.013),lip*.81);
    }
#endif
    col=mix(col,vec3(1.),flash*(.84+.16*fres));
    col*=vMotion.y;
#endif
    gl_FragColor=vec4(col,opacity);
}`
const V=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),M=new THREE.Matrix4()
const A=new THREE.Euler()
export const V3=(x,y,z)=>new THREE.Vector3(x,z,-y)
export function rotation(yaw=0,roll=0,pitch=0) {
  // Euler angles in the source Z-up frame. Pitch tilts the long axis, roll tilts the dorsal fin.
  return Q.setFromEuler(A.set(pitch,yaw,-roll,'YZX'))
}
export class Batch {
  constructor(root,source,kind,capacity,opacity=1) {
    this.kind=kind;this.capacity=capacity;this.count=0
    const geo=source.geometry.clone()
    this.item=new THREE.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(THREE.DynamicDrawUsage)
    this.motion=new THREE.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(THREE.DynamicDrawUsage)
    this.body=new THREE.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('item',this.item)
    geo.setAttribute('motion',this.motion)
    geo.setAttribute('body',this.body)
    const build=(ink=false)=>{
      const defines={[kind]:1}
      if(ink) defines.INK=1
      return new THREE.ShaderMaterial({defines,vertexShader:vertex,fragmentShader:fragment,
        uniforms:{opacity:{value:opacity},pigment:{value:source.material.map},kinematics:{value:kind==="TUNA"?flexMap():null}},side:ink?THREE.BackSide:THREE.FrontSide,
        transparent:opacity<1,depthWrite:opacity===1,depthTest:true,toneMapped:false})
    }
    this.fill=new THREE.InstancedMesh(geo,build(false),capacity)
    this.ink=new THREE.InstancedMesh(geo,build(true),capacity)
    this.ink.instanceMatrix=this.fill.instanceMatrix
    this.fill.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.fill.name=kind+' • pigment';this.ink.name=kind+' • ink'
    this.fill.frustumCulled=false;this.ink.frustumCulled=false
    this.ink.renderOrder=1
    root.add(this.fill,this.ink)
    this.clear()
  }
  add(pos,scale,pose=0,opt={}) {
    const i=this.count
    if(i>=this.capacity) throw new Error(this.kind+' capacity exceeded '+this.capacity)
    let q=pose
    if(typeof pose==='number') q=rotation(pose)
    else if(Array.isArray(pose)) q=rotation(...pose)
    if(typeof scale==='number') S.setScalar(scale)
    else S.set(scale[0],scale[2],scale[1])
    V.set(pos[0],pos[2],-pos[1])
    M.compose(V,q,S)
    this.fill.setMatrixAt(i,M)
    this.item.setXYZW(i,opt.swim||0,opt.phase||0,opt.hit||0,opt.ink??(this.kind==='TUNA'?2.45:this.kind==='STEAK'?3.05:1.75))
    this.motion.setXYZW(i,opt.gold||0,opt.brightness??1,opt.cut??0,opt.extra??0)
    this.body.setXYZW(i,opt.width??1,opt.height??1,opt.length??1,opt.bend??0)
    this.count++
  }
  clear() {this.count=0}
  flush(){
    this.fill.count=this.ink.count=this.count
    this.fill.visible=this.ink.visible=!!this.count
    if(!this.count) return
    for(const attr of [this.fill.instanceMatrix,this.item,this.motion,this.body]){
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,this.count*attr.itemSize)
      attr.needsUpdate=true
    }
  }
}
export function batches(root,asset){
  const find=(name)=>{
    const model=asset.scene.getObjectByName(name)
    if(!model?.geometry||!model?.material?.map) throw new Error('Missing asset '+name)
    return model
  }
  return {
    tuna:new Batch(root,find('CatchTuna'),'TUNA',130),
    steak:new Batch(root,find('CatchSteak'),'STEAK',560),
    note:new Batch(root,find('CatchNote'),'NOTE',380)
  }
}
