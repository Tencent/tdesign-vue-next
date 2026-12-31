import { nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import type { VueWrapper } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BaseTable, PrimaryTable, EnhancedTable } from '@tdesign/components/table';
import type { BaseTableInstanceFunctions } from '@tdesign/components/table';

const columns = [{ colKey: 'id', title: 'ID' }];

describe.each([
  ['BaseTable', BaseTable],
  ['PrimaryTable', PrimaryTable],
  ['EnhancedTable', EnhancedTable],
] as const)('%s', (name, component) => {
  const wrappers: VueWrapper[] = [];

  const renderTable = async (props: Record<string, unknown> = {}, headerHeight = 48) => {
    const wrapper = mount(component, {
      props: {
        rowKey: 'id',
        columns,
        data: Array.from({ length: 120 }, (_, id) => ({ id })),
        ...(name === 'EnhancedTable' ? { tree: { treeNodeColumnIndex: 0 } } : {}),
        ...props,
      },
    });
    wrappers.push(wrapper);
    await nextTick();

    const container = wrapper.find('.t-table__content').element as HTMLElement;
    const scrollTo = vi.fn();
    const scrollBy = vi.fn();
    container.scrollTo = scrollTo;
    container.scrollBy = scrollBy;
    const header = container.querySelector('thead');
    if (header) Object.defineProperty(header, 'offsetHeight', { configurable: true, value: headerHeight });
    container.querySelectorAll('tbody > tr').forEach((row, index) => {
      Object.defineProperty(row, 'offsetTop', { configurable: true, value: headerHeight + index * 48 });
    });

    return { wrapper, container, scrollTo, scrollBy, instance: wrapper.vm as unknown as BaseTableInstanceFunctions };
  };

  afterEach(() => {
    wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('instanceFunctions', () => {
    it.each([{ key: 0 }, { index: 0 }])(
      'scrollToElement(%j) reaches the first row in a normal table',
      async (target) => {
        vi.useFakeTimers();
        const { container, instance, scrollBy } = await renderTable();
        container.scrollTop = 200;

        instance.scrollToElement({ ...target, top: 48, behavior: 'smooth' });

        expect(scrollBy).toHaveBeenCalledWith({ top: -200, behavior: 'smooth' });
      },
    );

    it.each([
      [{ key: 0 }, 48, 0],
      [{ index: 0 }, 0, 48],
      [{ index: 3 }, 48, 144],
      [{ key: 110 }, 48, 5280],
    ])('scrollToElement(%j, top: %i) targets the correct virtual row', async (target, top, expectedTop) => {
      vi.useFakeTimers();
      const { instance, scrollTo } = await renderTable({
        height: 200,
        scroll: { type: 'virtual', rowHeight: 48, isFixedRowHeight: true },
      });

      instance.scrollToElement({ ...target, top, behavior: 'smooth' });

      expect(scrollTo).toHaveBeenCalledWith({ top: expectedTop, behavior: 'smooth' });
    });

    it('uses the actual header height for virtual scrolling', async () => {
      vi.useFakeTimers();
      const { instance, scrollTo } = await renderTable(
        { height: 200, scroll: { type: 'virtual', rowHeight: 48, isFixedRowHeight: true } },
        96,
      );

      instance.scrollToElement({ index: 3, top: 96 });

      expect(scrollTo).toHaveBeenCalledWith({ top: 144, behavior: 'auto' });
    });

    it('scrolls to the first virtual row when the header is hidden', async () => {
      vi.useFakeTimers();
      const { instance, scrollTo } = await renderTable({
        showHeader: false,
        height: 200,
        scroll: { type: 'virtual', rowHeight: 48, isFixedRowHeight: true },
      });

      instance.scrollToElement({ key: 0 });

      expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
    });

    it('uses measured row heights during the delayed virtual scroll correction', async () => {
      vi.useFakeTimers();
      const getRect = HTMLElement.prototype.getBoundingClientRect;
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
        const rect = getRect.call(this);
        const height =
          this.tagName === 'TR' && this.closest('tbody') ? [32, 40, 56][Number(this.textContent)] ?? 48 : 200;
        return { ...rect, height, width: 600 };
      });
      const { instance, scrollTo } = await renderTable({
        height: 200,
        scroll: { type: 'virtual', rowHeight: 48 },
      });

      instance.scrollToElement({ index: 3, top: 48, time: 60 });
      expect(scrollTo).toHaveBeenLastCalledWith({ top: 128, behavior: 'auto' });
      await vi.advanceTimersByTimeAsync(60);
      expect(scrollTo).toHaveBeenCalledTimes(2);
      expect(scrollTo).toHaveBeenLastCalledWith({ top: 128, behavior: 'auto' });
    });

    it.each([{}, { key: 999 }])('does not scroll for an unresolved row (%j)', async (target) => {
      vi.useFakeTimers();
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      const { instance, scrollTo, scrollBy } = await renderTable({
        height: 200,
        scroll: { type: 'virtual', rowHeight: 48, isFixedRowHeight: true },
      });

      instance.scrollToElement(target);

      expect(error).toHaveBeenCalled();
      expect(scrollTo).not.toHaveBeenCalled();
      expect(scrollBy).not.toHaveBeenCalled();
    });

    it('keeps the target row aligned after a distant virtual scroll with measured heights', async () => {
      vi.useFakeTimers();
      const getRect = HTMLElement.prototype.getBoundingClientRect;
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
        return { ...getRect.call(this), height: this.tagName === 'TR' ? 47 : 300, width: 600 };
      });
      const { instance, container, scrollTo } = await renderTable(
        {
          data: Array.from({ length: 400 }, (_, id) => ({ id })),
          height: 300,
          scroll: { type: 'virtual', rowHeight: 48 },
        },
        47,
      );
      scrollTo.mockImplementation(({ top }: ScrollToOptions) => {
        container.scrollTop = top;
        container.dispatchEvent(new Event('scroll'));
      });

      instance.scrollToElement({ index: 255, top: 47, time: 200 });
      await vi.advanceTimersByTimeAsync(350);

      const body = container.querySelector('tbody');
      const firstIndex = Number(body.querySelector('tr > td').textContent);
      const translateY = Number(body.style.transform.match(/translateY\(([-\d.]+)px\)/)[1]);
      const targetOffset = translateY + 47 + (255 - firstIndex) * 47 - container.scrollTop;
      expect(targetOffset).toBe(47);
    });
  });
});

describe('virtual row reuse', () => {
  let wrapper: VueWrapper;

  beforeEach(() => {
    vi.useFakeTimers();
    const getRect = HTMLElement.prototype.getBoundingClientRect;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { ...getRect.call(this), height: this.tagName === 'TR' ? 46 : 200, width: 600 };
    });
  });

  afterEach(() => {
    wrapper?.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const scrollTo = async (top: number) => {
    const content = wrapper.get('.t-table__content');
    content.element.scrollTop = top;
    await content.trigger('scroll');
    await vi.advanceTimersByTimeAsync(200);
  };

  it.each([5, 10])('flushes at 60% of a %i-row buffer and keeps trailing updates', async (bufferSize) => {
    const rowHeight = 46;
    wrapper = mount(BaseTable, {
      props: {
        rowKey: 'id',
        columns,
        data: Array.from({ length: 120 }, (_, id) => ({ id })),
        height: 200,
        scroll: { type: 'virtual', rowHeight, bufferSize, isFixedRowHeight: true },
      },
    });
    await vi.advanceTimersByTimeAsync(300);
    const content = wrapper.get('.t-table__content');
    const move = async (row: number) => {
      content.element.scrollTop = row * rowHeight;
      await content.trigger('scroll');
    };
    const firstRow = () => Number(wrapper.get('tbody tr').text());
    const distance = bufferSize === 5 ? 3 : 6;
    await move(40);
    await move(40 + distance - 1);
    expect(firstRow()).toBe(40 - bufferSize);
    await move(40 + distance);
    expect(firstRow()).toBe(40 + distance - bufferSize);
    await move(40);
    expect(firstRow()).toBe(40 - bufferSize);
    await move(41);
    await vi.advanceTimersByTimeAsync(99);
    expect(firstRow()).toBe(40 - bufferSize);
    await vi.advanceTimersByTimeAsync(1);
    expect(firstRow()).toBe(41 - bufferSize);
  });

  it('cancels pending virtual window updates on unmount', async () => {
    wrapper = mount(BaseTable, {
      props: {
        rowKey: 'id',
        columns,
        data: Array.from({ length: 120 }, (_, id) => ({ id })),
        height: 200,
        scroll: { type: 'virtual', rowHeight: 46, isFixedRowHeight: true },
      },
    });
    await vi.advanceTimersByTimeAsync(300);
    const content = wrapper.get('.t-table__content');
    for (const top of [460, 506]) {
      content.element.scrollTop = top;
      await content.trigger('scroll');
    }
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    wrapper.unmount();
    wrapper = undefined;
    expect(vi.getTimerCount()).toBe(0);
  });

  it('only renders incoming rows while correcting the estimated height', async () => {
    const data = ref(Array.from({ length: 120 }, (_, id) => ({ id, label: String(id) })));
    const label = vi.fn(({ row }) => row.label);
    wrapper = mount(BaseTable, {
      props: {
        rowKey: 'id',
        columns: [{ colKey: 'label' }],
        data: data.value,
        height: 200,
        scroll: { type: 'virtual', rowHeight: 47 },
      },
      slots: { label },
    });
    await vi.advanceTimersByTimeAsync(300);
    await scrollTo(2400);
    const rows = () => wrapper.findAll('tbody tr').map((row) => row.element);
    const cursor = () => wrapper.get('.t-table__virtual-scroll-cursor').attributes('style');
    const before = rows();
    const oldHeight = cursor();
    label.mockClear();
    await scrollTo(2446);
    const after = rows();
    expect(after[0]).toBe(before[1]);
    expect(label).toHaveBeenCalledTimes(1);
    expect(cursor()).not.toBe(oldHeight);

    data.value[Number(after[0].textContent)].label = 'updated';
    await nextTick();
    expect(after[0].textContent).toBe('updated');
  });

  it('restores a merged cell when a reused row becomes the first row of the window', async () => {
    wrapper = mount(BaseTable, {
      props: {
        rowKey: 'id',
        columns: [{ colKey: 'group' }, ...columns],
        data: Array.from({ length: 120 }, (_, id) => ({ id, group: `group-${id}` })),
        height: 200,
        scroll: { type: 'virtual', rowHeight: 46, isFixedRowHeight: true },
        rowspanAndColspan: ({ rowIndex, colIndex }) => (rowIndex === 40 && colIndex === 0 ? { rowspan: 3 } : {}),
      },
    });
    await vi.advanceTimersByTimeAsync(300);
    await scrollTo(2300);
    const body = wrapper.get('tbody').element as HTMLTableSectionElement;
    const second = body.rows[1];
    expect(second.textContent).toBe('41');
    await scrollTo(2346);
    expect(body.rows[0]).toBe(second);
    expect(second.cells[0].textContent).toBe('group-40');
    expect(second.cells[0].rowSpan).toBe(2);
    await scrollTo(2300);
    expect(second.textContent).toBe('41');
  });

  it('refreshes replaced slots and keeps fixed rows aligned when the window moves', async () => {
    const data = Array.from({ length: 120 }, (_, id) => ({ id }));
    const prefix = ref('a');
    wrapper = mount({
      setup: () => () => {
        const value = prefix.value;
        return (
          <BaseTable
            columns={columns}
            data={data}
            rowKey="id"
            height={200}
            fixedRows={[1, 1]}
            scroll={{ type: 'virtual', rowHeight: 46, isFixedRowHeight: true }}
            v-slots={{ id: ({ row }: { row: { id: number } }) => value + row.id }}
          />
        );
      },
    });
    await vi.advanceTimersByTimeAsync(300);
    await scrollTo(2300);
    const body = wrapper.get('tbody').element as HTMLTableSectionElement;
    const first = body.rows[0];
    const last = body.rows[body.rows.length - 1];
    const top = parseFloat(first.style.top);
    const bottom = parseFloat(last.style.bottom);
    await scrollTo(2346);
    expect(parseFloat(first.style.top)).toBe(top - 46);
    expect(parseFloat(last.style.bottom)).toBe(bottom + 46);
    expect(first.textContent).toBe('a0');
    prefix.value = 'b';
    await nextTick();
    expect(first.textContent).toBe('b0');
    expect(last.textContent).toBe('b119');
  });
});
