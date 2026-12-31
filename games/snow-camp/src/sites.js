// tools/assets.mjs · V33
export const stations = [
  {id:'north',x:-66.5,z:-545,angle:20,art:'lock',cost:200},
  {id:'inlet',x:-479,z:-346.5,angle:-70,art:'lock',cost:300},
  {id:'glacier',x:-472,z:225,angle:-115,art:'lock',cost:400},
  {id:'axe',x:461,z:72,angle:65,art:'axe',cost:100},
  {id:'hunter',x:723,z:-60,angle:65,art:'worker',cost:150},
  {id:'supply',x:149,z:-265,angle:65,art:'line',cost:150},
  {id:'dispatch',x:5,z:144,angle:-25,art:'line',cost:150},
  {id:'mammothHunter',x:274,z:-715,angle:20,art:'worker',cost:150}
];
export const openings = [
  ['north',-18.5,-630.0,19.8],['east',513.5,-185.7,65.15],
  ['inlet',-575.8,-375.7,-70],['glacier',-574.8,312.7,-115]
];
export const workshopSlots = {
  store:  {kind:'raw',    x:470.12,z:-64.06,dx:57.14,dz:46.22, cols:2,rows:3, floor:2.62, yaw:.0024, thickness:.9983, max:120, order:[1,0,3,2,5,4]},
  grill:  {kind:'cooked', x:-27.74,z:150.73,dx:51.3,dz:46.68, cols:2,rows:2, floor:3.8, yaw:-.002, thickness:.9966, max:80, order:[1,0,3,2]},
  counter:{kind:'cooked', x:-146.5,z:489.8,dx:51.8,dz:47.4, cols:4,rows:2, floor:46,yaw:0, max:64, order:[3,2,1,0,7,6,5,4]},
  till:   {kind:'cash',   x:105.39,z:507.78,dx:55.14,dz:29.5, cols:2,rows:3, floor:39.08,yaw:25*Math.PI/180+.0008,thickness:.9992,max:48, order:[5,3,1,4,2,0]}
};
