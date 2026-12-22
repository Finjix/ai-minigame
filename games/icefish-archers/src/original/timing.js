import * as THREE from 'three'
export const {sin,cos,PI,exp,abs,sqrt,min,max,round,floor,ceil}=Math
export const TAU=PI*2
export const clip=(x,a=0,b=1)=>x<a?a:x>b?b:x
export const lerp=(a,b,t)=>a+(b-a)*t
export const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]
export const ease=t=>t<0?0:t>1?1:t*t*(3-2*t)
export const smooth=(a,b,x)=>ease((x-a)/(b-a))
export const add=(a,x=0,y=0,z=0)=>[a[0]+x,a[1]+y,a[2]+z]
export const arc=(a,b,t,h=0)=>add(mix(a,b,t),0,0,4*t*(1-t)*h)
export function randomSeed(seed){
  let x=(seed+1)*0x6D2B79F5|0
  return ()=>{
    x=(x+0x6D2B79F5)|0
    let q=Math.imul(x^x>>>15,1|x)
    q=q+Math.imul(q^q>>>7,61|q)^q
    return ((q^q>>>14)>>>0)/4294967296
  }
}
export function keys(path,f,interpolate=true) {
  if(!path?.length)return null
  if(f<=path[0][0])return path[0].slice(1)
  let i=0,j=path.length-1
  if(f>=path[j][0])return path[j].slice(1)
  while(j-i>1){const m=(i+j)>>1;if(path[m][0]>f)j=m;else i=m}
  const a=path[i],b=path[j]
  if(!interpolate)return a.slice(1)
  const t=(f-a[0])/(b[0]-a[0])
  return a.slice(1).map((x,k)=>lerp(x,b[k+1],t))
}
export function curve(path,f) {
  const [x]=keys(path,f)
  return x
}
export function quat(yaw=0,roll=0,pitch=0){
  return new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch,yaw,-roll,'YZX'))
}
export function pointToCamera(camera){
  // Nose to screen left, dorsal fin to screen top and starboard side towards the eye.
  const basis=new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0,0,1),new THREE.Vector3(0,1,0),new THREE.Vector3(-1,0,0))
  return camera.quaternion.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(basis))
}
