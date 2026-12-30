import { imageViewerConstMap } from '@tdesign/atomic-shared';
import { ref } from 'vue';

/** 切换镜像状态：1 → -1，-1 → 1 */
const toggleMirror = (current: number): number => (current > 0 ? -1 : 1);

/**
 * 镜像（水平翻转）状态管理
 * @returns mirror 响应式值（1 正常 / -1 翻转）、onMirror 切换、resetMirror 重置
 */
export function useMirror() {
  const mirror = ref(imageViewerConstMap.mirrorDefault);

  const onMirror = () => {
    mirror.value = toggleMirror(mirror.value);
  };

  const resetMirror = () => {
    mirror.value = imageViewerConstMap.mirrorDefault;
  };

  return { mirror, onMirror, resetMirror };
}
