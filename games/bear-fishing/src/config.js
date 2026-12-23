const beltBuild=1.09;
export const T={
  start:1.5,idle:2.5,busyGap:.6,busyWait:3,busyMax:8,mid:60,midDur:5,endAfter:beltBuild+4,cap:115,endJump:5,
  speed:3.39,stride:3.85,billDisplay:27,cashArc:2.18,payGap:.049,cast:2.65,
  beltLength:18.55,beltBuild,beltSpeed:10.4,beltPitch:1.12,school:268
};
export const lake=[.12,16.22],counter=[-2.82,2.27];
// Variants configure the trail before the game and conveyor are constructed.
export const trail={
  cut:0,spawn:[.12,15.03],focus:19.95,focusX:.17,castRadius:1.24,
  raids:[[15.75,11.36],[15.75,13.9,10.6],[15.75,14.74,13.1,10.4]],
  towerWave:9.2,guardDelay:1.19,raidGap:0,raidSide:-1,spawnZ:z=>z-2.22
};
export const steps=[
  {kind:'guard1',p:[.19,-1.98],price:10},
  {kind:'guard2',p:[.19,-1.98],price:20},
  {kind:'guard3',p:[.19,-1.98],price:30},
  {kind:'towers',p:[3.42,3.29],price:30},
  {kind:'belt',p:[1.62,3.26],price:30}
];
export const area=[-4.42,4.39,-4.3,16.52];
export const blocks=[[-5,-3.04,-2.47,4.02],[-1.16,1.45,-5,-2.75],[3.04,5,-5,-2.91],
  [-5,-.97,4.43,5.8],[1.28,5,4.43,5.8],[-5,-2.86,5.8,17],[2.98,5,5.8,17]];
