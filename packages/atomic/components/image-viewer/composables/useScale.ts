import type { ImageScale } from '@tdesign/atomic-shared';
import type { ZoomOptions, ZoomResult } from '@tdesign/atomic-shared';
import type { Ref } from 'vue';
import { clamp, mergeImageScale, zoomIn, zoomOut } from '@tdesign/atomic-shared';
import { useThrottleFn } from '@vueuse/core';
import { ref } from 'vue';

export interface UseScaleReturn {
  scale: Ref<number>;
  onZoomIn: (options?: ZoomOptions) => ZoomResult;
  onZoomOut: (options?: ZoomOptions) => ZoomResult;
  resetScale: () => void;
  onTouchStart: (e: TouchEvent) => void;
  onTouchMove: (e: TouchEvent) => void;
  onTouchEnd: () => void;
}

/**
 * 缩放状态管理
 * - 滚轮/按钮缩放带 50ms leading-only 节流，防止高频触发
 * - 支持双指 pinch-to-zoom
 * - onZoomIn/onZoomOut 返回位移补偿结果，供 useDrag 同步更新 translate
 */
export function useScale(imageScale?: Partial<ImageScale>): UseScaleReturn {
  const { max, min, step, defaultScale: rawDefault } = mergeImageScale(imageScale);
  const defaultScale = clamp(rawDefault, min, max);
  const scale = ref(defaultScale);
  const lastZoomResult = ref<ZoomResult>({});
  let pinchDistance = 0;

  const doZoomIn = useThrottleFn(
    (options: ZoomOptions | undefined) => {
      const { newScale, zoomResult } = zoomIn(scale.value, step, min, max, options);
      scale.value = newScale;
      lastZoomResult.value = zoomResult;
    },
    50,
    true,
  );

  const doZoomOut = useThrottleFn(
    (options: ZoomOptions | undefined) => {
      const { newScale, zoomResult } = zoomOut(scale.value, step, min, max, options);
      scale.value = newScale;
      lastZoomResult.value = zoomResult;
    },
    50,
    true,
  );

  const onZoomIn = (options?: ZoomOptions): ZoomResult => {
    const prevScale = scale.value;
    doZoomIn(options);
    if (scale.value === prevScale) return {};
    return lastZoomResult.value;
  };

  const onZoomOut = (options?: ZoomOptions): ZoomResult => {
    const prevScale = scale.value;
    doZoomOut(options);
    if (scale.value === prevScale) return {};
    return lastZoomResult.value;
  };

  const resetScale = () => {
    scale.value = defaultScale;
  };

  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    const [touch1, touch2] = Array.from(e.touches);
    pinchDistance = Math.hypot(touch2.pageX - touch1.pageX, touch2.pageY - touch1.pageY);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    const [touch1, touch2] = Array.from(e.touches);
    const currentDistance = Math.hypot(touch2.pageX - touch1.pageX, touch2.pageY - touch1.pageY);
    if (currentDistance > pinchDistance) {
      onZoomIn();
    } else {
      onZoomOut();
    }
    pinchDistance = currentDistance;
  };

  const onTouchEnd = () => {
    pinchDistance = 0;
  };

  return { scale, onZoomIn, onZoomOut, resetScale, onTouchStart, onTouchMove, onTouchEnd };
}
