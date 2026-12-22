import * as THREE from 'three'
import calibration from './motion.json'

export const SWIM=calibration.p
let ribbon=null
export function flexMap(){
  if(ribbon) return ribbon
  const {disp,slope}=calibration, W=disp[0].length,H=96
  const pixels=new Uint16Array(W*H*4)
  const dx=new Float64Array(W), dy=new Float64Array(W), bend=new Float64Array(W)
  const half=THREE.DataUtils.toHalfFloat
  for(let j=0;j<H;j++){
    const a=2*Math.PI*j/H
    const c=[Math.cos(a),Math.sin(a),Math.cos(a*2),Math.sin(a*2)]
    const bp=(data,i)=>c.reduce((s,v,k)=>s+v*data[k][i],0)
    let prev=0
    for(let i=0;i<W;i++){
      dx[i]=bp(disp,i)
      const derivative=bp(slope,i)
      bend[i]=THREE.MathUtils.clamp(derivative,-.93,.93)
      const shortening=Math.sqrt(1-Math.min(.98,derivative*derivative))-1.
      dy[i]=i?dy[i-1]+(shortening+prev)*.5/(W-1):0
      prev=shortening
    }
    for(let i=0;i<W;i++){
      const k=(j*W+i)*4
      pixels[k]=half(dx[i]); pixels[k+1]=half(dy[i]-dy[(W-1)/2])
      pixels[k+2]=half(bend[i]);pixels[k+3]=half(Math.sqrt(1-bend[i]*bend[i]))
    }
  }
  ribbon=new THREE.DataTexture(pixels,W,H,THREE.RGBAFormat,THREE.HalfFloatType)
  ribbon.wrapS=THREE.ClampToEdgeWrapping
  ribbon.wrapT=THREE.RepeatWrapping
  ribbon.magFilter=ribbon.minFilter=THREE.LinearFilter
  ribbon.generateMipmaps=false;ribbon.needsUpdate=true
  return ribbon
}
