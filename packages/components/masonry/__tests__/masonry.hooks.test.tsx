/* eslint-disable vue/one-component-per-file */
import { mount } from '@vue/test-utils';
import { computed, defineComponent, nextTick, ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useContainerObserver from '@tdesign/components/masonry/hooks/useContainerObserver';
import useItemSizes, { type ItemSize } from '@tdesign/components/masonry/hooks/useItemSizes';
import type { BreakpointValue, MasonryKey } from '@tdesign/common-js/masonry/utils';

class ResizeObserverMock {
  static instances: ResizeObserverMock[] = [];

  observed = new Set<Element>();

  observe = vi.fn((el: Element) => {
    this.observed.add(el);
  });

  unobserve = vi.fn((el: Element) => {
    this.observed.delete(el);
  });

  disconnect = vi.fn(() => {
    this.observed.clear();
  });

  constructor(private callback: ResizeObserverCallback) {
    ResizeObserverMock.instances.push(this);
  }

  trigger(entries: Array<{ target: Element; width: number; height: number; useContentRect?: boolean }>) {
    this.callback(
      entries.map(({ target, width, height, useContentRect }) => ({
        target,
        borderBoxSize: useContentRect ? undefined : [{ inlineSize: width, blockSize: height }],
        contentRect: { width, height },
      })) as unknown as ResizeObserverEntry[],
      this as unknown as ResizeObserver,
    );
  }
}

function findContainerObserver(wrapper: ReturnType<typeof mount>) {
  const observer = ResizeObserverMock.instances.find((item) => item.observed.has(wrapper.element));
  if (!observer) throw new Error('container observer not found');
  return observer;
}

function mountContainerObserver(
  initialColumn: BreakpointValue | undefined,
  initialGap: BreakpointValue | undefined,
  initialWidth = 600,
) {
  const widthState = { value: initialWidth };
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => widthState.value);

  const columnConfig = ref<BreakpointValue | undefined>(initialColumn);
  const gapConfig = ref<BreakpointValue | undefined>(initialGap);
  const state = {
    result: undefined as unknown as ReturnType<typeof useContainerObserver>,
  };

  const TestComponent = defineComponent({
    setup() {
      const container = ref<HTMLElement>();
      state.result = useContainerObserver(
        container,
        () => columnConfig.value,
        () => gapConfig.value,
        2,
        0,
      );
      return () => <div ref={container} />;
    },
  });

  const wrapper = mount(TestComponent);
  return { wrapper, state, columnConfig, gapConfig, widthState };
}

function mountItemSizes(initialKeys: MasonryKey[]) {
  const keysSource = ref<MasonryKey[]>(initialKeys);
  const keys = computed(() => keysSource.value);
  const state = {
    hook: undefined as unknown as ReturnType<typeof useItemSizes>,
  };

  const TestComponent = defineComponent({
    setup() {
      state.hook = useItemSizes(keys);
      return () => (
        <div>
          {keys.value.map((key) => (
            <div key={String(key)} class={`item-${key}`} ref={state.hook.getItemRef(key)} />
          ))}
        </div>
      );
    },
  });

  const wrapper = mount(TestComponent);
  return { wrapper, keysSource, state, hook: state.hook };
}

describe('Masonry hooks', () => {
  beforeEach(() => {
    ResizeObserverMock.instances = [];
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('useContainerObserver', () => {
    it('reads initial width and resolves fixed column/gap configs', () => {
      const { state } = mountContainerObserver(3, 8, 600);
      expect(state.result.containerWidth.value).toBe(600);
      expect(state.result.column.value).toBe(3);
      expect(state.result.gap.value).toBe(8);
    });

    it('resolves breakpoint configs and updates on ResizeObserver borderBoxSize', async () => {
      const { wrapper, state } = mountContainerObserver({ 0: 1, 640: 2, 1200: 4 }, { 0: 8, 640: 12, 1200: 16 }, 600);
      expect(state.result.column.value).toBe(1);
      expect(state.result.gap.value).toBe(8);

      const observer = findContainerObserver(wrapper);
      expect(observer).toBeTruthy();

      observer.trigger([{ target: wrapper.element, width: 700, height: 300 }]);
      await nextTick();
      expect(state.result.containerWidth.value).toBe(700);
      expect(state.result.column.value).toBe(2);
      expect(state.result.gap.value).toBe(12);

      observer.trigger([{ target: wrapper.element, width: 1300, height: 300 }]);
      await nextTick();
      expect(state.result.containerWidth.value).toBe(1300);
      expect(state.result.column.value).toBe(4);
      expect(state.result.gap.value).toBe(16);
    });

    it('falls back to contentRect when borderBoxSize is unavailable', async () => {
      const { wrapper, state } = mountContainerObserver({ 0: 2, 640: 3 }, { 0: 8, 640: 12 }, 500);
      expect(state.result.containerWidth.value).toBe(500);

      const observer = findContainerObserver(wrapper);
      observer.trigger([{ target: wrapper.element, width: 720, height: 200, useContentRect: true }]);
      await nextTick();
      expect(state.result.containerWidth.value).toBe(720);
      expect(state.result.column.value).toBe(3);
      expect(state.result.gap.value).toBe(12);
    });

    it('recomputes resolved values when column/gap config changes', async () => {
      const { state, columnConfig, gapConfig } = mountContainerObserver({ 0: 2, 640: 3 }, { 0: 8, 640: 12 }, 700);
      expect(state.result.column.value).toBe(3);
      expect(state.result.gap.value).toBe(12);

      columnConfig.value = 4;
      gapConfig.value = 6;
      await nextTick();
      expect(state.result.column.value).toBe(4);
      expect(state.result.gap.value).toBe(6);
    });

    it('ignores non-positive widths', async () => {
      const { wrapper, state } = mountContainerObserver(2, 8, 600);
      const observer = findContainerObserver(wrapper);

      observer.trigger([{ target: wrapper.element, width: 0, height: 100 }]);
      observer.trigger([{ target: wrapper.element, width: -10, height: 100 }]);
      await nextTick();
      expect(state.result.containerWidth.value).toBe(600);
      expect(state.result.column.value).toBe(2);
    });

    it('falls back to window resize when ResizeObserver is unavailable', async () => {
      vi.stubGlobal('ResizeObserver', undefined);
      const { wrapper, state, widthState } = mountContainerObserver({ 0: 1, 640: 2 }, 8, 500);
      expect(state.result.containerWidth.value).toBe(500);
      expect(state.result.column.value).toBe(1);

      widthState.value = 700;
      window.dispatchEvent(new Event('resize'));
      await nextTick();
      expect(state.result.containerWidth.value).toBe(700);
      expect(state.result.column.value).toBe(2);

      wrapper.unmount();
      widthState.value = 900;
      window.dispatchEvent(new Event('resize'));
      await nextTick();
      expect(state.result.containerWidth.value).toBe(700);
    });

    it('disconnects observer on unmount', () => {
      const { wrapper } = mountContainerObserver(2, 8, 600);
      const observer = findContainerObserver(wrapper);
      expect(observer.disconnect).not.toHaveBeenCalled();
      wrapper.unmount();
      expect(observer.disconnect).toHaveBeenCalled();
    });
  });

  describe('useItemSizes', () => {
    it('falls back to getBoundingClientRect when ResizeObserver is unavailable', () => {
      vi.stubGlobal('ResizeObserver', undefined);
      const rects: Record<string, ItemSize> = {
        'item-1': { width: 100, height: 80 },
        'item-2': { width: 120, height: 60 },
      };
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
        const size = rects[this.className] || { width: 0, height: 0 };
        return { ...size, top: 0, left: 0, right: size.width, bottom: size.height, x: 0, y: 0 } as DOMRect;
      });

      const { hook } = mountItemSizes([1, 2]);
      expect(hook.sizes.value.get(1)).toEqual({ width: 100, height: 80 });
      expect(hook.sizes.value.get(2)).toEqual({ width: 120, height: 60 });
      expect(hook.getItemRef(1)).toBe(hook.getItemRef(1));
      expect(hook.getItemRef(1)).not.toBe(hook.getItemRef(2));
    });

    it('observes items and updates sizes from borderBoxSize/contentRect', async () => {
      const { wrapper, hook } = mountItemSizes([1, 2]);
      const observer = ResizeObserverMock.instances[0];
      expect(ResizeObserverMock.instances).toHaveLength(1);
      expect(observer).toBeTruthy();

      const element1 = wrapper.find('.item-1').element;
      const element2 = wrapper.find('.item-2').element;
      expect(observer.observe).toHaveBeenCalledWith(element1);
      expect(observer.observe).toHaveBeenCalledWith(element2);

      observer.trigger([{ target: element1, width: 100, height: 80 }]);
      observer.trigger([{ target: element2, width: 100, height: 40 }]);
      expect(hook.sizes.value.get(1)).toEqual({ width: 100, height: 80 });
      expect(hook.sizes.value.get(2)).toEqual({ width: 100, height: 40 });

      const previousSizes = hook.sizes.value;
      observer.trigger([{ target: element1, width: 100, height: 80 }]);
      expect(hook.sizes.value).toBe(previousSizes);

      observer.trigger([{ target: element1, width: 110, height: 90, useContentRect: true }]);
      expect(hook.sizes.value.get(1)).toEqual({ width: 110, height: 90 });
    });

    it('ignores entries whose element is not tracked', () => {
      const { hook } = mountItemSizes([1]);
      const observer = ResizeObserverMock.instances[0];
      const previousSizes = hook.sizes.value;
      observer.trigger([{ target: document.createElement('div'), width: 100, height: 100 }]);
      expect(hook.sizes.value).toBe(previousSizes);
      expect(hook.sizes.value.has(1)).toBe(false);
    });

    it('replaces and removes observed elements through ref callbacks', () => {
      const { hook } = mountItemSizes([]);
      const callback = hook.getItemRef('a');
      const first = document.createElement('div');
      callback(first);

      const observer = ResizeObserverMock.instances[0];
      expect(observer).toBeTruthy();
      expect(observer.observe).toHaveBeenCalledWith(first);
      expect(observer.observe).toHaveBeenCalledTimes(1);

      callback(first);
      expect(observer.observe).toHaveBeenCalledTimes(1);

      const second = document.createElement('div');
      callback(second);
      expect(observer.unobserve).toHaveBeenCalledWith(first);
      expect(observer.observe).toHaveBeenCalledWith(second);

      callback(null);
      expect(observer.unobserve).toHaveBeenCalledWith(second);
    });

    it('cleans removed keys from callbacks, elements and sizes', async () => {
      const { wrapper, keysSource, hook } = mountItemSizes([1, 2]);
      const observer = ResizeObserverMock.instances[0];
      const element1 = wrapper.find('.item-1').element;
      const element2 = wrapper.find('.item-2').element;
      const firstCallback = hook.getItemRef(1);

      observer.trigger([
        { target: element1, width: 100, height: 80 },
        { target: element2, width: 100, height: 40 },
      ]);
      expect(hook.sizes.value.has(1)).toBe(true);
      expect(hook.sizes.value.has(2)).toBe(true);

      keysSource.value = [2];
      await nextTick();
      await nextTick();

      expect(hook.sizes.value.has(1)).toBe(false);
      expect(hook.sizes.value.get(2)).toEqual({ width: 100, height: 40 });
      expect(observer.unobserve).toHaveBeenCalledWith(element1);
      expect(hook.getItemRef(1)).not.toBe(firstCallback);
    });

    it('disconnects observer on unmount', () => {
      const { wrapper } = mountItemSizes([1]);
      const observer = ResizeObserverMock.instances[0];
      expect(observer.disconnect).not.toHaveBeenCalled();
      wrapper.unmount();
      expect(observer.disconnect).toHaveBeenCalled();
    });
  });
});
