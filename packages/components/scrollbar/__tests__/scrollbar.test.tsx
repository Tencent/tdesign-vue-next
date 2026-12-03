import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { Scrollbar } from '@tdesign/components/scrollbar';
import type { PositionEdge, ScrollbarInstanceFunctions, TdScrollbarProps } from '@tdesign/components/scrollbar';

const WRAP = '.t-scrollbar__wrap';
const VIEW = '.t-scrollbar__view';

interface SizeOptions {
  clientWidth?: number;
  clientHeight?: number;
  scrollWidth?: number;
  scrollHeight?: number;
  scrollLeft?: number;
  scrollTop?: number;
}

// JSDOM 无布局能力，尺寸与滚动位置默认全为 0，需按用例逐项打桩
function mockSize(el: HTMLElement, options: SizeOptions = {}) {
  const {
    clientWidth = 0,
    clientHeight = 0,
    scrollWidth = 0,
    scrollHeight = 0,
    scrollLeft = 0,
    scrollTop = 0,
  } = options;

  Object.defineProperty(el, 'clientWidth', { value: clientWidth, configurable: true });
  Object.defineProperty(el, 'clientHeight', { value: clientHeight, configurable: true });
  Object.defineProperty(el, 'scrollWidth', { value: scrollWidth, configurable: true });
  Object.defineProperty(el, 'scrollHeight', { value: scrollHeight, configurable: true });
  Object.defineProperty(el, 'scrollLeft', { value: scrollLeft, writable: true, configurable: true });
  Object.defineProperty(el, 'scrollTop', { value: scrollTop, writable: true, configurable: true });
}

// JSDOM 未实现 Element.scrollTo / scrollBy，按浏览器规则裁剪到可滚动上限后写回位置
function stubScrollApi(el: HTMLElement) {
  const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(0, max));
  const scrollTo = vi.fn((options: ScrollToOptions = {}) => {
    if (typeof options.left === 'number') {
      el.scrollLeft = clamp(options.left, el.scrollWidth - el.clientWidth);
    }
    if (typeof options.top === 'number') {
      el.scrollTop = clamp(options.top, el.scrollHeight - el.clientHeight);
    }
  });
  const scrollBy = vi.fn((options: ScrollToOptions = {}) => {
    if (typeof options.left === 'number') {
      el.scrollLeft = clamp(el.scrollLeft + options.left, el.scrollWidth - el.clientWidth);
    }
    if (typeof options.top === 'number') {
      el.scrollTop = clamp(el.scrollTop + options.top, el.scrollHeight - el.clientHeight);
    }
  });

  Object.defineProperty(el, 'scrollTo', { value: scrollTo, configurable: true });
  Object.defineProperty(el, 'scrollBy', { value: scrollBy, configurable: true });

  return { scrollTo, scrollBy };
}

function render(props: Partial<TdScrollbarProps> = {}) {
  return mount(Scrollbar, {
    props,
    slots: { default: () => <div class="test-content">content</div> },
  });
}

const getWrap = (wrapper: ReturnType<typeof render>) => wrapper.find(WRAP).element as HTMLElement;

const getExposed = (wrapper: ReturnType<typeof render>) =>
  wrapper.vm.$.exposed as unknown as ScrollbarInstanceFunctions;

const getThumb = (wrapper: ReturnType<typeof render>, axis: 'vertical' | 'horizontal') =>
  wrapper.find(`.t-scrollbar__thumb--${axis}`).element as HTMLElement;

describe('Scrollbar', () => {
  describe('props', () => {
    it(':ariaLabel[string]', () => {
      const wrapper = render({ ariaLabel: 'scrollable content' });
      expect(wrapper.find(VIEW).attributes('aria-label')).toBe('scrollable content');
    });

    it(':autoExpand[boolean]', () => {
      expect(render().classes()).toContain('t-scrollbar--auto-expand');
      expect(render({ autoExpand: false }).classes()).not.toContain('t-scrollbar--auto-expand');
    });

    it(':autoresize[boolean]', () => {
      const autoresize = render({ container: { maxHeight: 200 } });
      expect((autoresize.element as HTMLElement).style.height).toBe('auto');

      const fixed = render({ container: { maxHeight: 200 }, autoresize: false });
      expect((fixed.element as HTMLElement).style.height).toBe('200px');
    });

    it(':container[object]', () => {
      const wrapper = render({ container: { height: 120, width: 240, maxWidth: 320 } });
      const root = wrapper.element as HTMLElement;

      expect(root.style.height).toBe('120px');
      expect(root.style.width).toBe('240px');
      expect(root.style.maxWidth).toBe('320px');

      const maxHeightWrapper = render({ container: { maxHeight: 200 } });
      expect((maxHeightWrapper.element as HTMLElement).style.maxHeight).toBe('200px');
      expect(getWrap(maxHeightWrapper).style.maxHeight).toBe('200px');
    });

    it(':disabled[boolean]', async () => {
      const wrapper = render({ disabled: true, container: { height: 100 } });
      const wrap = getWrap(wrapper);

      expect(wrapper.classes()).toContain('t-scrollbar--disabled');

      mockSize(wrap, { clientHeight: 100, scrollHeight: 400 });
      await wrapper.find(WRAP).trigger('scroll');
      expect(wrapper.find('.t-scrollbar__bar').exists()).toBeFalsy();
    });

    it(':id[string]', () => {
      expect(render({ id: 'view-id' }).find(VIEW).attributes('id')).toBe('view-id');
    });

    it(':role[string]', () => {
      expect(render().find(VIEW).attributes('role')).toBe('scrollbar');
      expect(render({ role: 'region' }).find(VIEW).attributes('role')).toBe('region');
    });

    it.each([['0'], [0]] as [string | number][])(':tabindex[%s]', (tabindex) => {
      expect(render({ tabindex }).find(WRAP).attributes('tabindex')).toBe(String(tabindex));
    });

    it(':thumbMinSize[number]', async () => {
      const wrapper = render({ container: { height: 100 } });
      const wrap = getWrap(wrapper);

      mockSize(wrap, { clientHeight: 100, scrollHeight: 5000 });
      await wrapper.find(WRAP).trigger('scroll');
      expect(getThumb(wrapper, 'vertical').style.height).toBe('20px');

      const largeWrapper = render({ container: { height: 100 }, thumbMinSize: 40 });
      const largeWrap = getWrap(largeWrapper);

      mockSize(largeWrap, { clientHeight: 100, scrollHeight: 5000 });
      await largeWrapper.find(WRAP).trigger('scroll');
      expect(getThumb(largeWrapper, 'vertical').style.height).toBe('40px');
    });

    it(':viewClassName[string]', () => {
      expect(render({ viewClassName: 'custom-view' }).find(`${VIEW}.custom-view`).exists()).toBeTruthy();
    });

    it.each([
      ['always', true],
      ['hover', false],
      ['hide', false],
    ] as [TdScrollbarProps['visibility'], boolean][])(':visibility[%s]', (visibility, barsVisible) => {
      const wrapper = render({ visibility });
      expect(wrapper.classes().includes('t-scrollbar--bars-visible')).toBe(barsVisible);
    });

    it(':wrapClassName[string]', () => {
      expect(render({ wrapClassName: 'custom-wrap' }).find(`${WRAP}.custom-wrap`).exists()).toBeTruthy();
    });
  });

  describe('events', () => {
    it('scroll', async () => {
      const onScroll = vi.fn();
      const wrapper = render({ onScroll });
      const wrap = getWrap(wrapper);

      mockSize(wrap, { clientHeight: 100, scrollHeight: 400, scrollTop: 40 });
      await wrapper.find(WRAP).trigger('scroll');

      expect(onScroll).toHaveBeenCalledTimes(1);
      expect(onScroll).toHaveBeenCalledWith({ scrollTop: 40, scrollLeft: 0 });
    });
  });

  describe('slots', () => {
    it('default', () => {
      expect(render().find(`${VIEW} .test-content`).exists()).toBeTruthy();
    });
  });

  describe('instanceFunctions', () => {
    it('getValues()', async () => {
      const wrapper = render({ container: { height: 100, width: 100 } });
      const wrap = getWrap(wrapper);

      mockSize(wrap, {
        clientWidth: 100,
        clientHeight: 100,
        scrollWidth: 400,
        scrollHeight: 400,
        scrollLeft: 150,
        scrollTop: 150,
      });
      await wrapper.find(WRAP).trigger('scroll');

      expect(getExposed(wrapper).getValues()).toEqual({
        left: 37.5,
        top: 37.5,
        scrollLeft: 150,
        scrollTop: 150,
        scrollWidth: 400,
        scrollHeight: 400,
        clientWidth: 100,
        clientHeight: 100,
      });
    });

    it('scrollTo(x, y)', () => {
      const wrapper = render();
      const { scrollTo } = stubScrollApi(getWrap(wrapper));

      getExposed(wrapper).scrollTo(0, 120);
      expect(scrollTo).toHaveBeenCalledWith({ left: 0, top: 120, behavior: 'smooth' });
    });

    it('scrollTo(options)', () => {
      const wrapper = render();
      const { scrollTo } = stubScrollApi(getWrap(wrapper));

      getExposed(wrapper).scrollTo({ top: 50 });
      expect(scrollTo).toHaveBeenCalledWith({ behavior: 'smooth', top: 50 });

      getExposed(wrapper).scrollTo({ top: 50, behavior: 'auto' });
      expect(scrollTo).toHaveBeenLastCalledWith({ behavior: 'auto', top: 50 });
    });

    it.each([
      ['left', 0, 0],
      ['right', 200, 0],
      ['top', 0, 0],
      ['bottom', 0, 300],
    ] as [PositionEdge, number, number][])('scrollToEdge(%s)', (position, left, top) => {
      const wrapper = render();
      const wrap = getWrap(wrapper);
      stubScrollApi(wrap);

      mockSize(wrap, { clientWidth: 100, clientHeight: 100, scrollWidth: 300, scrollHeight: 400 });
      getExposed(wrapper).scrollToEdge(position);

      expect(wrap.scrollLeft).toBe(left);
      expect(wrap.scrollTop).toBe(top);
    });
  });

  describe('scenarios', () => {
    it.each([
      [
        { deltaX: 5, deltaY: 5 },
        { left: 10, top: 20 },
      ],
      [
        { deltaX: -5, deltaY: -5 },
        { left: -10, top: -20 },
      ],
    ] as [{ deltaX: number; deltaY: number }, ScrollToOptions][])(
      '滚轮按 step.x / step.y 滚动：%o',
      async (event, expected) => {
        const wrapper = render({ step: { x: 10, y: 20 } });
        const { scrollBy } = stubScrollApi(getWrap(wrapper));

        await wrapper.find(WRAP).trigger('wheel', event);
        expect(scrollBy).toHaveBeenCalledWith(expected);
      },
    );

    it.each([
      ['ArrowLeft', { left: -10 }],
      ['ArrowRight', { left: 10 }],
      ['ArrowUp', { top: -20 }],
      ['ArrowDown', { top: 20 }],
    ] as [string, ScrollToOptions][])('方向键 %s 按 step 滚动', async (key, expected) => {
      const wrapper = render({ step: { x: 10, y: 20 } });
      const { scrollBy } = stubScrollApi(getWrap(wrapper));

      await wrapper.find(WRAP).trigger('keydown', { key });
      expect(scrollBy).toHaveBeenCalledWith(expected);
    });

    it('拖拽滑块按比例更新位置，mouseup 后解绑', async () => {
      const wrapper = render({ container: { height: 100, width: 100 } });
      const wrap = getWrap(wrapper);
      mockSize(wrap, { clientWidth: 100, clientHeight: 100, scrollWidth: 400, scrollHeight: 400 });
      await wrapper.find(WRAP).trigger('scroll');

      // 视口 100 / 内容 400 → 滑块 25px、可偏移 75px，对应可滚动距离 300px，拖拽比例 4
      await wrapper.find('.t-scrollbar__thumb--vertical').trigger('mousedown', { clientY: 10 });
      expect(wrapper.classes()).toContain('t-scrollbar--dragging');

      document.dispatchEvent(new MouseEvent('mousemove', { clientY: 20 }));
      expect(wrap.scrollTop).toBe(40);

      document.dispatchEvent(new MouseEvent('mouseup'));
      await nextTick();
      expect(wrapper.classes()).not.toContain('t-scrollbar--dragging');

      document.dispatchEvent(new MouseEvent('mousemove', { clientY: 30 }));
      expect(wrap.scrollTop).toBe(40);
    });

    it('点击轨道按可视区尺寸翻页', async () => {
      const wrapper = render({ container: { height: 100, width: 100 } });
      const wrap = getWrap(wrapper);
      const { scrollBy } = stubScrollApi(wrap);
      mockSize(wrap, { clientWidth: 100, clientHeight: 100, scrollWidth: 400, scrollHeight: 400 });
      await wrapper.find(WRAP).trigger('scroll');

      await wrapper.find('.t-scrollbar__bar--vertical').trigger('mousedown', { clientY: 10 });
      expect(scrollBy).toHaveBeenCalledWith({ top: 100 });
    });

    it('visibility=hover 时由鼠标进出控制显示', async () => {
      const wrapper = render();
      expect(wrapper.classes()).not.toContain('t-scrollbar--bars-visible');

      await wrapper.trigger('mouseenter');
      expect(wrapper.classes()).toContain('t-scrollbar--bars-visible');

      await wrapper.trigger('mouseleave');
      expect(wrapper.classes()).not.toContain('t-scrollbar--bars-visible');
    });

    it('disabled 屏蔽滚轮与键盘输入', async () => {
      const wrapper = render({ disabled: true, step: { x: 10, y: 10 } });
      const { scrollBy } = stubScrollApi(getWrap(wrapper));

      await wrapper.find(WRAP).trigger('wheel', { deltaY: 100 });
      await wrapper.find(WRAP).trigger('keydown', { key: 'ArrowDown' });

      expect(scrollBy).not.toHaveBeenCalled();
    });

    it('prefers-reduced-motion 时滚动方法降级为 auto', () => {
      const wrapper = render();
      const { scrollTo } = stubScrollApi(getWrap(wrapper));
      const original = window.matchMedia;
      Object.defineProperty(window, 'matchMedia', {
        value: vi.fn(() => ({ matches: true })),
        configurable: true,
      });

      try {
        getExposed(wrapper).scrollTo({ top: 10 });
        expect(scrollTo).toHaveBeenCalledWith({ behavior: 'auto', top: 10 });
      } finally {
        Object.defineProperty(window, 'matchMedia', { value: original, configurable: true });
      }
    });
  });
});
