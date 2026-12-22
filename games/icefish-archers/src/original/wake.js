import {clip,lerp,mix,ease,add,arc,keys,quat,pointToCamera,randomSeed,smooth,TAU,PI,sin,cos,abs,max,min} from './timing.js'
import {FINSHADOW,SHADOW,GOLD,HAZE,WAKE,RIPPLE,STAR,SPECTRUM,BLOOD,WAVE,PINK,SPRITZ} from './effects.js'
export function wake(f,fish,fx){
  const {pos,ratio:r,phase,depth,id}=fish
  const a=1-smooth(3,28,depth)
  if(a<.01)return
  const size=7.372*r
  const p=[pos[0]+1.16*r,pos[1]-.68*r,-.316]
  fx.ground(p,FINSHADOW,size*.528,size*1.114,.51*a,.05+.05*sin(phase),0x003f8e)
  const behind=add(pos,.13*r,size*.468,0);behind[2]=-.303
  for(let j=0;j<2;j++){
    const v=(f*(.026+.003*j)+.501*j+.123*id)%1
    const drift=.42*r*sin(phase-v*5)
    const center=add(behind,drift,size*(v-.38)*.45,0)
    fx.ground(center,WAKE,.4*size*(1+v*.26),size*.72,(1.12-.35*v)*a*min(1,v*4,(1.-v)*4),.023*sin(f*.24),0xf3f8ff)
  }
  const white=add(pos,.37*r*cos(phase)+.50*r,2.036*r,.002)
  fx.air(white,WAVE,size*.501,size*.228,(.94+.18*sin(phase*2))*a,.555,0xe1f5ff,0)
  fx.air(add(white,-.91*r,.08*r,-.05),WAVE,size*.49,size*.153,(.77+.17*cos(phase*1.7))*a,.62,0xe9faff,0)
  const spritz=randomSeed(5193+id)
  for(let i=0;i<13;i++){
    const z=(f*(.025+spritz()*.054)+spritz())%1.
    const t=.35+spritz()*.78
    const sign=(i%3)?1:-1
    const spread=(.33+spritz()*.61)*sign+.29*cos(phase-2*z)
    const q=add(pos,spread*r,1.76*t*r+2.89*z*r,.22*r*sin(z*PI))
    const k=(.082+.16*spritz())*r*(1-.41*z)
    fx.air(q,WAVE,k*2.28,k*1.51,1.72*a*sin(PI*z),.74+.6*spritz(),0xf2fbff,0)
  }
}
