import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { Masonry } from '@tdesign/components/masonry';
import type { MasonryItem } from '@tdesign/components/masonry/type';
import type { TNode } from '@tdesign/components/common';
import props from '@tdesign/components/masonry/props';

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

  trigger(entries: Array<{ target: Element; width: number; height: number }>) {
    this.callback(
      entries.map(({ target, width, height }) => ({
        target,
        borderBoxSize: [{ inlineSize: width, blockSize: height }],
        contentRect: { width, height },
      })) as unknown as ResizeObserverEntry[],
      this as unknown as ResizeObserver,
    );
  }
}

let mockedContainerWidth = 359;

const flush = async () => {
  await nextTick();
  await nextTick();
  await nextTick();
};

const findItemObserver = (wrapper: ReturnType<typeof mount>) =>
  ResizeObserverMock.instances.find((instance) =>
    [...instance.observed].some((el) => el.classList.contains('t-masonry__item')),
  );

const triggerItemSizes = (
  wrapper: ReturnType<typeof mount>,
  sizes: Array<{ index: number; width: number; height: number }>,
) => {
  const observer = findItemObserver(wrapper);
  expect(observer).toBeTruthy();
  const elements = wrapper.findAll('.t-masonry__item');
  observer!.trigger(
    sizes.map(({ index, width, height }) => ({
      target: elements[index].element,
      width,
      height,
    })),
  );
};

// 组件运行时直接渲染 renderItem 返回值，类型侧 TNode 为渲染函数，测试中做断言适配
const renderTextItem = (item: MasonryItem) => (<span>{item.text}</span>) as unknown as TNode;

describe('Masonry', () => {
  beforeEach(() => {
    mockedContainerWidth = 359;
    ResizeObserverMock.instances = [];
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => mockedContainerWidth);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('props', () => {
    it('provides defaults, validators and prop declarations', () => {
      expect(props.column.default).toBe(2);
      expect(props.column.type).toEqual([Number, Object]);
      expect(props.gap.default).toBe(0);
      expect(props.gap.type).toEqual([Number, Object]);
      expect(props.items.type).toBe(Array);
      expect(props.renderItem.type).toBe(Function);
      expect(props.strategy.default).toBe('shortest');
      expect(props.type.default).toBe('fixed-width');
      expect(props.onLayoutChange).toBe(Function);

      expect(props.strategy.validator('shortest')).toBe(true);
      expect(props.strategy.validator('sequential')).toBe(true);
      // @ts-expect-error invalid enum
      expect(props.strategy.validator('other')).toBe(false);
      expect(props.type.validator('fixed-width')).toBe(true);
      expect(props.type.validator('fixed-both')).toBe(true);
      expect(props.type.validator('fixed-height')).toBe(true);
      expect(props.type.validator('free-size')).toBe(true);
      // @ts-expect-error invalid enum
      expect(props.type.validator('other')).toBe(false);
    });

    describe('items', () => {
      it('renders items with renderItem(item, index)', async () => {
        const items = [
          { key: 1, text: 'one' },
          { key: 2, text: 'two' },
        ];
        const renderItem = vi.fn(
          (item: MasonryItem, index: number) => (<span>{`${index}:${item.text}`}</span>) as unknown as TNode,
        );
        const wrapper = mount(<Masonry items={items} renderItem={renderItem} />);
        await flush();

        expect(renderItem).toHaveBeenNthCalledWith(1, items[0], 0);
        expect(renderItem).toHaveBeenNthCalledWith(2, items[1], 1);
        const elements = wrapper.findAll('.t-masonry__item');
        expect(elements).toHaveLength(2);
        expect(elements[0].text()).toBe('0:one');
        expect(elements[1].text()).toBe('1:two');
      });

      it('renders nothing without renderItem or with empty items', async () => {
        const withoutRenderItem = mount(<Masonry items={[{ key: 1, text: 'one' }]} />);
        await flush();
        expect(withoutRenderItem.findAll('.t-masonry__item')).toHaveLength(0);

        const emptyItems = mount(<Masonry items={[]} renderItem={renderTextItem} />);
        await flush();
        expect(emptyItems.findAll('.t-masonry__item')).toHaveLength(0);
      });
    });

    describe('column', () => {
      it('supports breakpoint configuration', async () => {
        mockedContainerWidth = 724;
        const items = [
          { key: 1, text: 'one' },
          { key: 2, text: 'two' },
          { key: 3, text: 'three' },
        ];
        const wrapper = mount(<Masonry items={items} column={{ 0: 2, 640: 3 }} gap={8} renderItem={renderTextItem} />);
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 236, height: 100 },
          { index: 1, width: 236, height: 50 },
          { index: 2, width: 236, height: 50 },
        ]);
        await flush();

        const elements = wrapper.findAll('.t-masonry__item');
        expect(elements[0].attributes('style')).toContain('width: 236px');
        expect(elements[1].attributes('style')).toContain('translate3d(244px, 0px, 0');
        expect(elements[2].attributes('style')).toContain('translate3d(488px, 0px, 0');
      });
    });

    describe('gap', () => {
      it('supports breakpoint configuration', async () => {
        mockedContainerWidth = 720;
        const items = [
          { key: 1, text: 'one' },
          { key: 2, text: 'two' },
          { key: 3, text: 'three' },
        ];
        const wrapper = mount(<Masonry items={items} column={3} gap={{ 0: 8, 640: 12 }} renderItem={renderTextItem} />);
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 232, height: 100 },
          { index: 1, width: 232, height: 50 },
          { index: 2, width: 232, height: 50 },
        ]);
        await flush();

        const elements = wrapper.findAll('.t-masonry__item');
        expect(elements[0].attributes('style')).toContain('width: 232px');
        expect(elements[1].attributes('style')).toContain('translate3d(244px, 0px, 0');
        expect(elements[2].attributes('style')).toContain('translate3d(488px, 0px, 0');
      });
    });

    describe('strategy', () => {
      const items = [
        { key: 1, text: 'one' },
        { key: 2, text: 'two' },
        { key: 3, text: 'three' },
      ];
      const sizes = [
        { index: 0, width: 176, height: 100 },
        { index: 1, width: 176, height: 50 },
        { index: 2, width: 176, height: 50 },
      ];

      it('shortest places the next item into the shortest column by default', async () => {
        const wrapper = mount(<Masonry items={items} column={2} gap={7} renderItem={renderTextItem} />);
        await flush();
        triggerItemSizes(wrapper, sizes);
        await flush();

        const elements = wrapper.findAll('.t-masonry__item');
        expect(elements[2].attributes('style')).toContain('translate3d(183px, 57px, 0');
        expect(wrapper.attributes('style')).toContain('height: 107px');
      });

      it('sequential places items into columns in index order', async () => {
        const wrapper = mount(
          <Masonry items={items} column={2} gap={7} strategy="sequential" renderItem={renderTextItem} />,
        );
        await flush();
        triggerItemSizes(wrapper, sizes);
        await flush();

        const elements = wrapper.findAll('.t-masonry__item');
        expect(elements[2].attributes('style')).toContain('translate3d(0px, 107px, 0');
        expect(wrapper.attributes('style')).toContain('height: 157px');
      });
    });

    describe('type', () => {
      it('fixed-both uses declared item.height without measuring height', async () => {
        const wrapper = mount(
          <Masonry
            type="fixed-both"
            items={[
              { key: 1, text: 'one', height: 120 },
              { key: 2, text: 'two', height: 80 },
            ]}
            column={2}
            gap={7}
            renderItem={renderTextItem}
          />,
        );
        await flush();

        const items = wrapper.findAll('.t-masonry__item');
        expect(items).toHaveLength(2);
        expect(items[0].attributes('style')).toContain('width: 176px');
        expect(items[0].attributes('style')).toContain('height: 120px');
        expect(items[1].attributes('style')).toContain('height: 80px');
        expect(findItemObserver(wrapper)).toBeUndefined();
      });

      it('fixed-both falls back to measured height when item.height is absent', async () => {
        const onLayoutChange = vi.fn();
        const wrapper = mount(
          <Masonry
            type="fixed-both"
            items={[
              { key: 1, text: 'one' },
              { key: 2, text: 'two' },
            ]}
            column={2}
            gap={7}
            renderItem={renderTextItem}
            onLayoutChange={onLayoutChange}
          />,
        );
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 176, height: 90 },
          { index: 1, width: 176, height: 60 },
        ]);
        await flush();

        const layouts = onLayoutChange.mock.calls[onLayoutChange.mock.calls.length - 1][0];
        expect(layouts.map((rect: { height: number }) => rect.height)).toEqual([90, 60]);
        expect(wrapper.attributes('style')).toContain('height: 90px');
      });

      it('fixed-height wraps by measured natural width and uses declared height', async () => {
        mockedContainerWidth = 360;
        const wrapper = mount(
          <Masonry
            type="fixed-height"
            items={[
              { key: 1, text: 'one', height: 120 },
              { key: 2, text: 'two', height: 120 },
              { key: 3, text: 'three', height: 120 },
            ]}
            column={3}
            gap={8}
            renderItem={renderTextItem}
          />,
        );
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 200, height: 120 },
          { index: 1, width: 120, height: 120 },
          { index: 2, width: 100, height: 120 },
        ]);
        await flush();

        const items = wrapper.findAll('.t-masonry__item');
        expect(items[0].attributes('style')).toContain('height: 120px');
        expect(items[0].attributes('style')).toContain('max-width: 360px');
        expect(items[1].attributes('style')).toContain('translate3d(208px, 0px, 0');
        expect(items[2].attributes('style')).toContain('translate3d(0px, 128px, 0');
        expect(items[0].attributes('style')).not.toMatch(/(?:^|;\s*)width:/);
        expect(wrapper.attributes('style')).toContain('height: 248px');
      });

      it('free-size scales height by declared width/height ratio', async () => {
        mockedContainerWidth = 360;
        const wrapper = mount(
          <Masonry
            type="free-size"
            items={[
              { key: 1, text: 'one', width: 320, height: 480 },
              { key: 2, text: 'two', width: 320, height: 160 },
            ]}
            column={2}
            gap={8}
            renderItem={renderTextItem}
          />,
        );
        await flush();

        const items = wrapper.findAll('.t-masonry__item');
        expect(items[0].attributes('style')).toContain('width: 176px');
        expect(items[0].attributes('style')).toContain('height: 264px');
        expect(items[1].attributes('style')).toContain('height: 88px');
        expect(items[1].attributes('style')).toContain('translate3d(184px, 0px, 0');
        expect(wrapper.attributes('style')).toContain('height: 264px');
      });
    });
  });

  describe('events', () => {
    describe('layout-change', () => {
      it('waits until container width and all item sizes are ready', async () => {
        const onLayoutChange = vi.fn();
        const items = [
          { key: 1, text: 'one' },
          { key: 2, text: 'two' },
          { key: 3, text: 'three' },
        ];
        const wrapper = mount(
          <Masonry items={items} column={2} gap={7} renderItem={renderTextItem} onLayoutChange={onLayoutChange} />,
        );
        await flush();
        expect(onLayoutChange).not.toHaveBeenCalled();

        triggerItemSizes(wrapper, [
          { index: 0, width: 176, height: 100 },
          { index: 1, width: 176, height: 50 },
          { index: 2, width: 176, height: 50 },
        ]);
        await flush();

        expect(onLayoutChange).toHaveBeenCalledTimes(1);
        const layouts = onLayoutChange.mock.calls[0][0];
        expect(layouts).toHaveLength(3);
        expect(layouts[0]).toMatchObject({ key: 1, index: 0, column: 0, x: 0, y: 0, width: 176, height: 100 });
        expect(layouts[1]).toMatchObject({ key: 2, index: 1, column: 1, x: 183, y: 0, width: 176, height: 50 });
        expect(layouts[2]).toMatchObject({ key: 3, index: 2, column: 1, x: 183, y: 57, width: 176, height: 50 });
      });

      it('does not trigger when container width is unavailable', async () => {
        mockedContainerWidth = 0;
        const onLayoutChange = vi.fn();
        const wrapper = mount(
          <Masonry
            type="fixed-both"
            items={[{ key: 1, text: 'one', height: 120 }]}
            renderItem={renderTextItem}
            onLayoutChange={onLayoutChange}
          />,
        );
        await flush();
        expect(onLayoutChange).not.toHaveBeenCalled();
      });

      it('does not trigger again when measured sizes are unchanged', async () => {
        const onLayoutChange = vi.fn();
        const wrapper = mount(
          <Masonry
            items={[
              { key: 1, text: 'one' },
              { key: 2, text: 'two' },
            ]}
            column={2}
            gap={7}
            renderItem={renderTextItem}
            onLayoutChange={onLayoutChange}
          />,
        );
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 176, height: 100 },
          { index: 1, width: 176, height: 50 },
        ]);
        await flush();
        expect(onLayoutChange).toHaveBeenCalledTimes(1);

        triggerItemSizes(wrapper, [
          { index: 0, width: 176, height: 100 },
          { index: 1, width: 176, height: 50 },
        ]);
        await flush();
        expect(onLayoutChange).toHaveBeenCalledTimes(1);
      });

      it('triggers again after items update and new sizes are measured', async () => {
        const onLayoutChange = vi.fn();
        const initialItems = [
          { key: 1, text: 'one' },
          { key: 2, text: 'two' },
        ];
        const wrapper = mount(
          <Masonry
            items={initialItems}
            column={2}
            gap={7}
            renderItem={renderTextItem}
            onLayoutChange={onLayoutChange}
          />,
        );
        await flush();
        triggerItemSizes(wrapper, [
          { index: 0, width: 176, height: 100 },
          { index: 1, width: 176, height: 50 },
        ]);
        await flush();
        expect(onLayoutChange).toHaveBeenCalledTimes(1);

        await wrapper.setProps({ items: [...initialItems, { key: 3, text: 'three' }] });
        await flush();
        expect(onLayoutChange).toHaveBeenCalledTimes(1);

        const itemElements = wrapper.findAll('.t-masonry__item');
        findItemObserver(wrapper)!.trigger([{ target: itemElements[2].element, width: 176, height: 120 }]);
        await flush();

        expect(onLayoutChange).toHaveBeenCalledTimes(2);
        const layouts = onLayoutChange.mock.calls[1][0];
        expect(layouts).toHaveLength(3);
        expect(layouts[2]).toMatchObject({ key: 3, index: 2, column: 1, x: 183, y: 57, height: 120 });
      });
    });
  });

  describe('scenarios', () => {
    it('hides items before measurement and shows them after sizes are ready', async () => {
      const wrapper = mount(
        <Masonry
          items={[
            { key: 1, text: 'one' },
            { key: 2, text: 'two' },
          ]}
          column={2}
          gap={7}
          renderItem={renderTextItem}
        />,
      );
      await flush();

      const elements = wrapper.findAll('.t-masonry__item');
      expect(elements[0].attributes('style')).toContain('visibility: hidden');
      expect(elements[0].attributes('style')).toContain('width: 176px');

      triggerItemSizes(wrapper, [
        { index: 0, width: 176, height: 100 },
        { index: 1, width: 176, height: 50 },
      ]);
      await flush();

      expect(elements[0].attributes('style')).not.toContain('visibility: hidden');
      expect(elements[0].attributes('style')).toContain('width: 176px');
      expect(elements[1].attributes('style')).toContain('width: 176px');
    });

    it('recomputes layout when container width crosses a breakpoint', async () => {
      mockedContainerWidth = 500;
      const wrapper = mount(
        <Masonry
          type="fixed-both"
          items={[
            { key: 1, text: 'one', height: 100 },
            { key: 2, text: 'two', height: 100 },
            { key: 3, text: 'three', height: 100 },
          ]}
          column={{ 0: 2, 640: 3 }}
          gap={8}
          renderItem={renderTextItem}
        />,
      );
      await flush();

      let items = wrapper.findAll('.t-masonry__item');
      expect(items[0].attributes('style')).toContain('width: 246px');
      expect(items[2].attributes('style')).toContain('translate3d(0px, 108px, 0');

      const containerObserver = ResizeObserverMock.instances.find((instance) => instance.observed.has(wrapper.element));
      containerObserver!.trigger([{ target: wrapper.element, width: 724, height: 300 }]);
      await flush();

      items = wrapper.findAll('.t-masonry__item');
      expect(items[0].attributes('style')).toContain('width: 236px');
      expect(items[2].attributes('style')).toContain('translate3d(488px, 0px, 0');
    });

    it('cleans removed items and keeps remaining layout when items shrink', async () => {
      const onLayoutChange = vi.fn();
      const wrapper = mount(
        <Masonry
          items={[
            { key: 1, text: 'one' },
            { key: 2, text: 'two' },
          ]}
          column={2}
          gap={7}
          renderItem={renderTextItem}
          onLayoutChange={onLayoutChange}
        />,
      );
      await flush();
      triggerItemSizes(wrapper, [
        { index: 0, width: 176, height: 100 },
        { index: 1, width: 176, height: 50 },
      ]);
      await flush();

      await wrapper.setProps({ items: [{ key: 2, text: 'two' }] });
      await flush();

      const elements = wrapper.findAll('.t-masonry__item');
      expect(elements).toHaveLength(1);
      expect(elements[0].text()).toBe('two');
      expect(wrapper.attributes('style')).toContain('height: 50px');
      const layouts = onLayoutChange.mock.calls[onLayoutChange.mock.calls.length - 1][0];
      expect(layouts).toHaveLength(1);
      expect(layouts[0]).toMatchObject({ key: 2, x: 0, y: 0, width: 176, height: 50 });
    });

    it('falls back to getBoundingClientRect when ResizeObserver is unavailable', async () => {
      vi.stubGlobal('ResizeObserver', undefined);
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
        const heights: Record<string, number> = { one: 100, two: 50 };
        const height = heights[this.textContent || ''] || 0;
        return {
          width: 176,
          height,
          top: 0,
          left: 0,
          right: 176,
          bottom: height,
          x: 0,
          y: 0,
        } as DOMRect;
      });

      const wrapper = mount(
        <Masonry
          items={[
            { key: 1, text: 'one' },
            { key: 2, text: 'two' },
          ]}
          column={2}
          gap={7}
          renderItem={renderTextItem}
        />,
      );
      await flush();

      expect(wrapper.attributes('style')).toContain('height: 100px');
      const items = wrapper.findAll('.t-masonry__item');
      expect(items[1].attributes('style')).toContain('translate3d(183px, 0px, 0');
    });
  });
});
