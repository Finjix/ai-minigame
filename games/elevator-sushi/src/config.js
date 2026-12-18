// 世界坐标取自 V39 的 S.js。二维向量是 [x,z]，三维点是 [x,y,z]。
export const L = {
  start: [3.31, 0.09],
  chefs: [-5.8, -4.6, -3.4, -2.2, -1],
  slide: [-0.62, -0.18],
  collect: [3.2, 5.88],
  feed: [2.32, 7.75],
  deposit: [4.80, 6.76],
  tray: [1.25, 10.98],
  desk: [1.97, 13.2],
  hand: [3.79, 11.25],
  till: [3.38, 13.10],
  store: {p:[9.70,7.36],price:200,capacity:60,collect:[7.20,6.34]},
  pads: [
    { id: 'helper', p: [9.85, 7.50], stand:[8.95,7.5], price: 200 },
    { id: 'conveyor', p: [0.75, 9.30], stand:[0.75,9.3], price: 200 },
    { id: 'rush', p: [5.05, 9.75], stand:[5.05,9.75], price: 225 },
  ],
  upper: [-3.88, 4.75, -6.64, 0.17],
  floor: [-2.93, 10.65, 1.35, 13.72],
  upperBlocks: [[0.52,3.62,-7,-2.58]],
  blocks: [
    [-1.52,0.28,1.1,6.43], [5.1,8.93,1.1,3.83], [8.21,11,1,5.94], [8.21,11,8.56,14],
    [1.46,3.83,8.07,10.48], [1.63,3.43,10.45,11.66],
  ],
  beltBlock: [1.5,4.42,6.13,8.18],
};
export const T = {
  start:1.5, idle:2.5, busyGap:0.6, busyWait:3, busyMax:8,
  mid:60, midDur:5, endAfter:2.4, cap:115, endJump:5,
  speed:4.05, workerSpeed:3.55, station:100, initial:400, billVal:25, billDisplay:28,
  perBox:6, carry:8, trayCap:20, pileCap:150, gatherGap:0.096, feedGap:0.062,
  boxGap:0.53, unloadGap:0.16, pickGap:0.155, conveyorGap:0.19,
};
