export const T={
  start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,mid:60,midDur:5,endAfter:2.4,cap:115,endJump:5,
  speed:8.28,stride:1.79,billDisplay:34,cashArc:4.35,payGap:.033,unit:10,volley:.10,spread:[-19,-9.5,0,9.5,19],
  swimSpeed:4.3,crewDamage:.20,customers:392,lanes:4,school:56,spacing:5.85,maxStock:24,maxFood:90,carry:25
};
// Each lane is a full loop from the headwaters to the waterfall.
export const outlet=2.3,inlet=outlet-T.spacing*T.school/T.lanes;
// World-space centre lines of the two pairs of modules from 04/world/world.glb.
export const belts={
  feeder:{model:'Feeder',x:10.228,z:-10.373,dx:1,dz:0,length:6.368,load:.54,drop:4.02,speed:7.3,gap:.58},
  dispatch:{model:'Dispatch',x:17.484,z:-15.526,dx:0,dz:-1,length:8.664,load:1.04,drop:6.22,speed:12.5,gap:.17}
};
export const dock=[1.5,-12.3],raw=[9.28,-7.06],chop=[14.52,-10.11],plate=[14.21,-15.66],counter=[17.6,-20.86];
export const steps=[
  {kind:'pair',p:[7.34,-20.97],price:10,icon:'Training'},
  {kind:'squad',p:[7.34,-20.97],price:10,icon:'Training'},
  {kind:'feeder',p:[13.25,-10.35],price:50,icon:'Transfer'},
  {kind:'dispatch',p:[17.98,-20.94],price:50,icon:'Serving'},
  {kind:'gate',p:[25.18,-10.27],price:50,icon:'Unlock'},
  {kind:'stove',p:[33.67,-10.26],price:10,icon:'Annex'}
];
export const area=[.76,35.1,-24.2,1.45];
export const blocks=[[-2,7,-25,-18.79],[-2,3.28,-1,3],[15.7,21.03,-13.96,-6.02],
  [13.9,21.42,-26,-21.26],[27.67,30,-25,-13.05],[27.67,30,-7.81,3]];
export const floor=(x,z)=>x<6.6&&z<-.1&&z>-19?0:-.18;
