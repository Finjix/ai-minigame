// node tools/glbsize.mjs <模型.glb> [其他模型.glb…]
// 统计解码后的数据量。GLB 文件还包含 JSON、对齐填充等开销。
import path from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { KHRONOS_EXTENSIONS } from '@gltf-transform/extensions';

const io = new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);
for (const file of process.argv.slice(2)) {
  const root = (await io.read(file)).getRoot();
  const bytes = { 索引: 0, 动画: 0, 贴图: 0 };
  const seen = new Set();

  // 多个图元可共用顶点数据，多个动画采样器也常共用时间轴。
  function count(key, accessor) {
    if (!accessor || seen.has(accessor)) return;
    seen.add(accessor);
    bytes[key] = (bytes[key] ?? 0) + accessor.getByteLength();
  }

  for (const mesh of root.listMeshes()) {
    for (const primitive of mesh.listPrimitives()) {
      count('索引', primitive.getIndices());
      for (const key of primitive.listSemantics()) count(key, primitive.getAttribute(key));
    }
  }
  for (const animation of root.listAnimations()) {
    for (const sampler of animation.listSamplers()) {
      count('动画', sampler.getInput());
      count('动画', sampler.getOutput());
    }
  }
  for (const skin of root.listSkins()) count('蒙皮逆绑定矩阵', skin.getInverseBindMatrices());
  for (const texture of root.listTextures()) bytes.贴图 += texture.getImage()?.byteLength ?? 0;

  const sizes = Object.entries(bytes).map(([key, n]) => [key, (n / 1024).toFixed(1) + ' KiB']);
  console.log(path.basename(file), Object.fromEntries(sizes));
}
