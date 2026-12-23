import { Matrix4 } from 'three';
import { variant } from './config.js';

const flipX = new Matrix4().makeScale(-1, 1, 1);
variant.mirror = {
  project(camera) {
    camera.projectionMatrix.premultiply(flipX);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  },
  render(renderer, scene, camera) {
    // Three.js 按模型矩阵确定正面。投影镜像也会反转绕序，仅在场景绘制时补偿一次。
    // 阴影、全屏底图和 UI 都沿用各自原来的正面，避免额外的全屏拷贝。
    const { state } = renderer;
    const setMaterial = state.setMaterial;
    state.setMaterial = (material, clockwise) => setMaterial(material, !clockwise);
    try {
      renderer.render(scene, camera);
    } finally {
      state.setMaterial = setMaterial;
    }
  },
};
