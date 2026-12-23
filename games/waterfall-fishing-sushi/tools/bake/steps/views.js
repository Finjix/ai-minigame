// 同一套 V17 静态物件和光照，栈桥分别朝右、朝上。分目录输出，保留 05 的烘焙结果。
BK.classify(0, 30);
BK.applyHide();
const result = {};
for (const [id, backXZ, z, w, h] of [[15, [1, 0], -2.5, 29, 24], [16, [0, 1], -3.5, 18, 36]]) {
  BK.frame({ center: [0, z], backXZ, uMin: -w/2, uMax: w/2, vMin: -h/2, vMax: h/2, ppm: 72 });
  result[id] = await BK.bakeAll({ dir: id + '/env' });
}
return result;
