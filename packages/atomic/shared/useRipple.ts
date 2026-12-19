import type { Ref } from 'vue';
import { unrefElement } from '@vueuse/core';
import { onMounted, onUnmounted, watch } from 'vue';
import { createRipple } from '@tdesign/atomic-shared';

/**
 * Skewed-sweep (skewX) click-feedback animation Vue hook.
 *
 * TODO: gate the ripple on a global animation toggle (equivalent to
 * `animation.include` / `animation.exclude` handling `ripple`) once the
 * atomic layer provides a ConfigProvider-style configuration source; until
 * then the ripple is always enabled and colored via `--td-ripple-color`.
 *
 * @param el ref of the DOM element to attach the animation to (may be a
 *   component instance; resolved to the real element via `unrefElement`,
 *   compatible with wrappers like reka-ui `Primitive`)
 * @param fixedRippleColor fixed ripple color (optional; a ref to support
 *   reactive updates)
 */
export function useRipple(el: Ref<HTMLElement | undefined>, fixedRippleColor?: Ref<string | undefined>): void {
  let cleanup: (() => void) | undefined;

  const bind = (): void => {
    cleanup?.();
    cleanup = undefined;
    const dom = unrefElement(el);
    if (dom) {
      cleanup = createRipple(dom, { fixedRippleColor: fixedRippleColor?.value });
    }
  };

  watch(el, bind, { immediate: true });

  watch(() => fixedRippleColor?.value, bind);

  // Fallback: a template ref may only be bound after the watch flush (e.g. a
  // string ref later than setup); ensure it is attached on mount. Skipped when
  // already bound to avoid a needless unbind/rebind.
  onMounted(() => {
    if (!cleanup) bind();
  });

  onUnmounted(() => {
    cleanup?.();
    cleanup = undefined;
  });
}
