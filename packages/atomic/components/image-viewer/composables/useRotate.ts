import { imageViewerConstMap, calcResetRotation } from '@tdesign/atomic-shared';
import { ref } from 'vue';

/**
 * 旋转状态管理
 * @returns rotate 响应式角度、onRotate 旋转一步、resetRotate 最短路径归零
 */
export function useRotate() {
  const rotate = ref(0);

  const onRotate = () => {
    rotate.value += imageViewerConstMap.rotateDeg;
  };

  const resetRotate = () => {
    const adjusted = calcResetRotation(rotate.value);
    if (adjusted !== 0) {
      rotate.value -= adjusted;
    }
  };

  return { rotate, onRotate, resetRotate };
}
