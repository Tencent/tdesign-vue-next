import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { resolveBreakpointValue } from '@tdesign/common-js/masonry/utils';
import type { BreakpointValue } from '@tdesign/common-js/masonry/utils';
import type { ComputedRef, Ref } from 'vue';

export interface ContainerObserverResult {
  /** 根据容器宽度解析后的实际列数 */
  column: ComputedRef<number>;
  /** 根据容器宽度解析后的实际间距 */
  gap: ComputedRef<number>;
  /** 当前容器宽度 */
  containerWidth: Ref<number>;
}

/**
 * 监听容器元素尺寸变化，根据断点配置实时解析 column 和 gap。
 */
export default function useContainerObserver(
  containerRef: Ref<HTMLElement | undefined>,
  getColumn: () => BreakpointValue | undefined,
  getGap: () => BreakpointValue | undefined,
  defaultColumn = 2,
  defaultGap = 0,
): ContainerObserverResult {
  const containerWidth = ref(0);
  let observer: ResizeObserver | null = null;

  const updateWidth = (width: number) => {
    if (!width || width <= 0) return;
    if (containerWidth.value !== width) containerWidth.value = width;
  };

  const handleWindowResize = () => {
    const target = containerRef.value;
    if (target) updateWidth(target.clientWidth);
  };

  const cleanup = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', handleWindowResize);
    }
  };

  const setup = (target: HTMLElement | undefined) => {
    cleanup();
    if (!target) return;

    updateWidth(target.clientWidth);

    if (typeof ResizeObserver === 'undefined') {
      if (typeof window !== 'undefined') {
        window.addEventListener('resize', handleWindowResize);
      }
      return;
    }

    observer = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        const box = entry.borderBoxSize?.[0];
        updateWidth(box ? box.inlineSize : entry.contentRect.width);
      });
    });
    observer.observe(target);
  };

  watch(containerRef, (target) => setup(target));

  onMounted(() => setup(containerRef.value));
  onBeforeUnmount(cleanup);

  const column = computed(() => resolveBreakpointValue(containerWidth.value, getColumn(), defaultColumn));
  const gap = computed(() => resolveBreakpointValue(containerWidth.value, getGap(), defaultGap));

  return { column, gap, containerWidth };
}
