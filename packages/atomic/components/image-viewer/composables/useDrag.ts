import type { Ref } from 'vue';
import { ref } from 'vue';

interface InitTransform {
  translateX: number;
  translateY: number;
}

/** 从 MouseEvent 或 TouchEvent 中提取统一的坐标 */
function getEventCoords(e: MouseEvent | TouchEvent): { pageX: number; pageY: number } | undefined {
  if ('touches' in e) {
    const touch = e.touches[0] || e.changedTouches[0];
    return touch ? { pageX: touch.pageX, pageY: touch.pageY } : undefined;
  }
  return { pageX: (e as MouseEvent).pageX, pageY: (e as MouseEvent).pageY };
}

export interface UseDragReturn {
  transform: Ref<InitTransform>;
  pointerDownHandler: (e: MouseEvent | TouchEvent) => void;
  resetTransform: () => void;
}

/**
 * 拖拽位移状态管理
 * 支持鼠标和触摸（单指）拖拽，在 document 上监听 move/up 以支持快速移出元素
 */
export function useDrag(initTransform: InitTransform): UseDragReturn {
  const transform = ref<InitTransform>({ ...initTransform });

  const pointerDownHandler = (e: MouseEvent | TouchEvent) => {
    // 鼠标事件只处理左键
    if ('button' in e && e.button !== 0) return;

    const startCoords = getEventCoords(e);
    if (!startCoords) return;
    const { pageX: startX, pageY: startY } = startCoords;
    const { translateX, translateY } = transform.value;

    const moveHandler = (ev: MouseEvent | TouchEvent) => {
      const coords = getEventCoords(ev);
      if (!coords) return;
      transform.value = {
        translateX: translateX + coords.pageX - startX,
        translateY: translateY + coords.pageY - startY,
      };
    };

    const removeHandler = () => {
      document.removeEventListener('mousemove', moveHandler);
      document.removeEventListener('mouseup', upHandler);
      document.removeEventListener('mouseleave', leaveHandler);
      document.removeEventListener('touchmove', moveHandler);
      document.removeEventListener('touchend', upHandler);
      document.removeEventListener('touchcancel', upHandler);
    };

    const upHandler = () => removeHandler();
    const leaveHandler = () => removeHandler();

    document.addEventListener('mousemove', moveHandler);
    document.addEventListener('mouseup', upHandler);
    document.addEventListener('mouseleave', leaveHandler);
    document.addEventListener('touchmove', moveHandler, { passive: false });
    document.addEventListener('touchend', upHandler);
    document.addEventListener('touchcancel', upHandler);
  };

  const resetTransform = () => {
    transform.value = { ...initTransform };
  };

  return { transform, pointerDownHandler, resetTransform };
}
