import { onBeforeUnmount, shallowRef, watch } from 'vue';
import type { ComponentPublicInstance, ComputedRef, ShallowRef } from 'vue';
import type { MasonryKey } from '@tdesign/common-js/masonry/utils';

export interface ItemSize {
  width: number;
  height: number;
}

type ItemRef = Element | ComponentPublicInstance | null;
type ItemRefCallback = (el: ItemRef) => void;

/**
 * 测量瀑布流各项渲染后的实际宽高；不在 keys 中的项会被清理。
 */
export default function useItemSizes(keys: ComputedRef<MasonryKey[]>): {
  sizes: ShallowRef<Map<MasonryKey, ItemSize>>;
  getItemRef: (key: MasonryKey) => ItemRefCallback;
} {
  const sizes = shallowRef<Map<MasonryKey, ItemSize>>(new Map());
  let observer: ResizeObserver | null = null;
  const elementKeyMap = new WeakMap<Element, MasonryKey>();
  const refCallbacks = new Map<MasonryKey, ItemRefCallback>();
  const elements = new Map<MasonryKey, HTMLElement>();

  const updateSizes = (updates: Array<[MasonryKey, ItemSize | undefined]>) => {
    const next = new Map(sizes.value);
    let changed = false;
    updates.forEach(([key, size]) => {
      if (size === undefined) {
        if (next.delete(key)) changed = true;
        return;
      }
      const prevSize = next.get(key);
      if (!prevSize || prevSize.width !== size.width || prevSize.height !== size.height) {
        next.set(key, size);
        changed = true;
      }
    });
    if (changed) sizes.value = next;
  };

  const getObserver = () => {
    if (!observer && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver((entries) => {
        const updates: Array<[MasonryKey, ItemSize]> = [];
        entries.forEach((entry) => {
          const key = elementKeyMap.get(entry.target);
          if (key === undefined) return;
          const box = entry.borderBoxSize?.[0];
          updates.push([
            key,
            box
              ? { width: box.inlineSize, height: box.blockSize }
              : { width: entry.contentRect.width, height: entry.contentRect.height },
          ]);
        });
        if (updates.length) updateSizes(updates);
      });
    }
    return observer;
  };

  const getItemRef = (key: MasonryKey) => {
    let callback = refCallbacks.get(key);
    if (!callback) {
      callback = (rawEl: ItemRef) => {
        const el = rawEl as HTMLElement | null;
        const prevEl = elements.get(key);
        if (prevEl === el) return;

        const currentObserver = getObserver();
        if (prevEl) {
          currentObserver?.unobserve(prevEl);
          elementKeyMap.delete(prevEl);
          elements.delete(key);
        }
        if (!el) return;

        elements.set(key, el);
        elementKeyMap.set(el, key);
        if (currentObserver) {
          currentObserver.observe(el);
        } else {
          const rect = el.getBoundingClientRect();
          updateSizes([[key, { width: rect.width, height: rect.height }]]);
        }
      };
      refCallbacks.set(key, callback);
    }
    return callback;
  };

  watch(keys, (nextKeys) => {
    const activeKeys = new Set(nextKeys);
    const removed: Array<[MasonryKey, undefined]> = [];
    refCallbacks.forEach((_, key) => {
      if (activeKeys.has(key)) return;
      refCallbacks.delete(key);
      const el = elements.get(key);
      if (el) {
        observer?.unobserve(el);
        elementKeyMap.delete(el);
        elements.delete(key);
      }
      removed.push([key, undefined]);
    });
    if (removed.length) updateSizes(removed);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
    refCallbacks.clear();
    elements.clear();
  });

  return { sizes, getItemRef };
}
