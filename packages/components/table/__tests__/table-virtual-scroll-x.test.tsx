import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import type { VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BaseTable, PrimaryTable } from '@tdesign/components/table';
import type { BaseTableCol, BaseTableInstanceFunctions, TdBaseTableProps } from '@tdesign/components/table';

const COLUMN_WIDTH = 100;
const COLUMN_COUNT = 200;

const createColumns = (count = COLUMN_COUNT, extra: Partial<BaseTableCol> = {}): BaseTableCol[] =>
  Array.from({ length: count }, (_, i) => ({
    colKey: `field${i}`,
    title: `Field ${i}`,
    width: COLUMN_WIDTH,
    ...extra,
  }));

const createData = (count = 5, columnCount = COLUMN_COUNT) =>
  Array.from({ length: count }, (_, id) => {
    const row: Record<string, unknown> = { id };
    for (let i = 0; i < columnCount; i++) row[`field${i}`] = `${id}-${i}`;
    return row;
  });

const VIEW_WIDTH = 1000;

describe('Table', () => {
  const wrappers: VueWrapper[] = [];

  const renderTable = async (
    props: Partial<TdBaseTableProps> & Record<string, unknown> = {},
    component = BaseTable,
  ) => {
    // 固定可视区域宽度，保证可视列计算结果稳定
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(VIEW_WIDTH);
    const wrapper = mount(component, {
      props: {
        rowKey: 'id',
        columns: createColumns(),
        data: createData(),
        scroll: { type: 'virtual', horizontal: true },
        ...props,
      },
    });
    wrappers.push(wrapper);
    await nextTick();
    await nextTick();
    const container = wrapper.find('.t-table__content').element as HTMLElement;
    return { wrapper, container, instance: wrapper.vm as unknown as BaseTableInstanceFunctions };
  };

  const getHeaderKeys = (wrapper: VueWrapper) =>
    wrapper.findAll('.t-table__content thead th[data-colkey]').map((th) => th.attributes('data-colkey'));
  const getPlaceholders = (wrapper: VueWrapper, selector: string) =>
    wrapper.findAll(`.t-table__content ${selector} [data-virtual-x-placeholder]`);
  const getColWidthSum = (wrapper: VueWrapper) =>
    wrapper
      .findAll('.t-table__content colgroup col')
      .reduce((total, col) => total + parseFloat((col.element as HTMLElement).style.width), 0);

  const scrollToLeft = async (container: HTMLElement, left: number) => {
    container.scrollLeft = left;
    container.dispatchEvent(new Event('scroll'));
    await nextTick();
    await nextTick();
  };

  afterEach(() => {
    wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
    vi.restoreAllMocks();
  });

  describe('props', () => {
    it('scroll.horizontal renders only visible columns and keeps the total width', async () => {
      const { wrapper } = await renderTable();
      const headerKeys = getHeaderKeys(wrapper);
      // 可视 10 列 + 右侧缓冲 5 列
      expect(headerKeys.length).toBeLessThan(20);
      expect(headerKeys[0]).toBe('field0');
      expect(headerKeys).not.toContain(`field${COLUMN_COUNT - 1}`);
      expect(getPlaceholders(wrapper, 'thead').length).toBe(1);
      // 每一行的单元格数量与表头一致
      const firstRowCells = wrapper.findAll('.t-table__content tbody tr')[0].findAll('td');
      expect(firstRowCells.length).toBe(headerKeys.length + 1);
      expect(getColWidthSum(wrapper)).toBe(COLUMN_COUNT * COLUMN_WIDTH);
    });

    it('scroll.horizontal=false renders all columns', async () => {
      const { wrapper } = await renderTable({ scroll: { type: 'virtual', horizontal: false } });
      expect(getHeaderKeys(wrapper).length).toBe(COLUMN_COUNT);
      expect(wrapper.findAll('[data-virtual-x-placeholder]').length).toBe(0);
    });

    it('scroll.columnBufferSize controls the number of extra rendered columns', async () => {
      const { wrapper } = await renderTable({ scroll: { type: 'virtual', horizontal: true, columnBufferSize: 0 } });
      // 可视宽度 1000px，列宽 100px，最多渲染 11 列（包含部分可见列）
      expect(getHeaderKeys(wrapper).length).toBeLessThanOrEqual(11);
    });

    it('scroll.columnThreshold disables horizontal virtual scroll when columns are not enough', async () => {
      const { wrapper } = await renderTable({
        scroll: { type: 'virtual', horizontal: true, columnThreshold: COLUMN_COUNT },
      });
      expect(getHeaderKeys(wrapper).length).toBe(COLUMN_COUNT);
    });
  });

  describe('instanceFunctions', () => {
    it('scrollColumnIntoView renders target columns before jumping to an unrendered column', async () => {
      const columns = createColumns();
      columns[0] = { ...columns[0], fixed: 'left' };
      const { wrapper, container, instance } = await renderTable({ columns });
      const scrollTo = vi.fn();
      container.scrollTo = scrollTo;
      instance.scrollColumnIntoView('field150');
      await nextTick();
      await nextTick();
      // 目标列不在已渲染范围内，不使用平滑滚动，避免滚动过程中出现空白
      expect(scrollTo).not.toHaveBeenCalled();
      // 需要减去左侧固定列宽度
      expect(container.scrollLeft).toBe(150 * COLUMN_WIDTH - COLUMN_WIDTH);
      // 滚动事件触发前，目标列已经渲染
      const headerKeys = getHeaderKeys(wrapper);
      expect(headerKeys).toContain('field150');
      expect(headerKeys).not.toContain('field10');
    });

    it('scrollColumnIntoView scrolls smoothly when target columns are already rendered', async () => {
      const { container, instance } = await renderTable();
      const scrollTo = vi.fn();
      container.scrollTo = scrollTo;
      instance.scrollColumnIntoView('field5');
      expect(scrollTo).toHaveBeenCalledWith({ left: 5 * COLUMN_WIDTH, behavior: 'smooth' });
    });
  });

  describe('scenarios', () => {
    describe('horizontal virtual scroll', () => {
      it('updates rendered columns after scrolling horizontally', async () => {
        const { wrapper, container } = await renderTable();
        await scrollToLeft(container, 100 * COLUMN_WIDTH);
        const headerKeys = getHeaderKeys(wrapper);
        expect(headerKeys).toContain('field100');
        expect(headerKeys).toContain('field109');
        expect(headerKeys).not.toContain('field0');
        // 左右两侧都存在占位列
        expect(getPlaceholders(wrapper, 'thead').length).toBe(2);
        expect(getPlaceholders(wrapper, 'tbody tr:first-child').length).toBe(2);
        expect(getColWidthSum(wrapper)).toBe(COLUMN_COUNT * COLUMN_WIDTH);
        // 单元格内容与列对应
        const cell = wrapper.findAll('.t-table__content tbody tr')[1].findAll('td')[headerKeys.indexOf('field100') + 1];
        expect(cell.text()).toBe('1-100');
      });

      it('always renders fixed columns', async () => {
        const columns = createColumns();
        columns[0] = { ...columns[0], fixed: 'left' };
        columns[COLUMN_COUNT - 1] = { ...columns[COLUMN_COUNT - 1], fixed: 'right' };
        const { wrapper, container } = await renderTable({ columns });
        expect(getHeaderKeys(wrapper)).toContain(`field${COLUMN_COUNT - 1}`);
        await scrollToLeft(container, 100 * COLUMN_WIDTH);
        const headerKeys = getHeaderKeys(wrapper);
        expect(headerKeys[0]).toBe('field0');
        expect(headerKeys[headerKeys.length - 1]).toBe(`field${COLUMN_COUNT - 1}`);
        expect(getColWidthSum(wrapper)).toBe(COLUMN_COUNT * COLUMN_WIDTH);
      });

      it('uses default width for columns without numeric width', async () => {
        const columns = createColumns(COLUMN_COUNT, { width: undefined });
        const { wrapper } = await renderTable({ columns });
        expect(getHeaderKeys(wrapper).length).toBeLessThan(COLUMN_COUNT);
        expect(getColWidthSum(wrapper)).toBe(COLUMN_COUNT * 100);
      });

      it('works together with vertical virtual scroll', async () => {
        const { wrapper } = await renderTable({ data: createData(300) });
        const rows = wrapper.findAll('.t-table__content tbody tr');
        expect(rows.length).toBeLessThan(300);
        expect(getHeaderKeys(wrapper).length).toBeLessThan(COLUMN_COUNT);
        expect(rows[0].findAll('td').length).toBe(getHeaderKeys(wrapper).length + 1);
      });

      it('syncs affixed header scroll position after programmatic scrolling', async () => {
        // 模拟出现纵向滚动的表格尺寸，使虚拟滚动的吸顶表头渲染
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
          width: VIEW_WIDTH,
          height: 400,
          top: 0,
          left: 0,
          right: VIEW_WIDTH,
          bottom: 400,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        } as DOMRect);
        vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(10000);
        vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(400);
        const { wrapper, container, instance } = await renderTable({ data: createData(300), height: 400 });
        await new Promise((resolve) => setTimeout(resolve));
        await nextTick();
        const affixHeaderWrapper = wrapper.find('.t-table__affixed-header-elm');
        expect(affixHeaderWrapper.exists()).toBe(true);
        const affixHeader = affixHeaderWrapper.element as HTMLElement;
        instance.scrollColumnIntoView('field150');
        await nextTick();
        await nextTick();
        // 鼠标未进入表格内容区时，滚动事件同样需要同步吸顶表头的横向位置
        container.dispatchEvent(new Event('scroll'));
        expect(affixHeader.scrollLeft).toBe(150 * COLUMN_WIDTH);
        const affixHeaderKeys = wrapper
          .findAll('.t-table__affixed-header-elm th[data-colkey]')
          .map((th) => th.attributes('data-colkey'));
        expect(affixHeaderKeys).toContain('field150');
      });

      it('renders footer cells and full-width rows with correct colspan', async () => {
        const { wrapper } = await renderTable({
          footData: [{ id: 'foot', field0: 'foot-0' }],
          footerSummary: () => 'summary',
          firstFullRow: () => 'first full row',
        });
        const renderCount = getHeaderKeys(wrapper).length + getPlaceholders(wrapper, 'thead').length;
        const footRows = wrapper.findAll('.t-table__content tfoot tr');
        expect(footRows[0].find('td').attributes('colspan')).toBe(String(renderCount));
        expect(footRows[1].findAll('td').length).toBe(renderCount);
        expect(footRows[1].find('td').text()).toBe('foot-0');
        const firstFullRow = wrapper.find('.t-table__content tbody .t-table__row--full');
        expect(firstFullRow.find('td').attributes('colspan')).toBe(String(renderCount));
      });

      it('renders expanded row with correct colspan in PrimaryTable', async () => {
        const { wrapper } = await renderTable(
          { expandedRow: () => 'expanded content', expandedRowKeys: [0] },
          PrimaryTable as unknown as typeof BaseTable,
        );
        const renderCount = wrapper.findAll('.t-table__content thead th').length;
        const expandedRow = wrapper.find('.t-table__content .t-table__expanded-row');
        expect(expandedRow.find('td').attributes('colspan')).toBe(String(renderCount));
        expect(renderCount).toBeLessThan(COLUMN_COUNT);
      });

      it.each([
        ['tableLayout is auto', { tableLayout: 'auto' }],
        ['rowspanAndColspan exists', { rowspanAndColspan: () => ({}) }],
        ['resizable is true', { resizable: true }],
      ])('falls back to render all columns when %s', async (_, props) => {
        const { wrapper } = await renderTable(props as Partial<TdBaseTableProps>);
        expect(getHeaderKeys(wrapper).length).toBe(COLUMN_COUNT);
        expect(wrapper.findAll('[data-virtual-x-placeholder]').length).toBe(0);
      });

      it('falls back to render all columns with multiple header', async () => {
        const columns = [{ colKey: 'group', title: 'Group', children: createColumns() }];
        const { wrapper } = await renderTable({ columns });
        expect(wrapper.findAll('.t-table__content thead th').length).toBe(COLUMN_COUNT + 1);
        expect(wrapper.findAll('[data-virtual-x-placeholder]').length).toBe(0);
      });
    });
  });
});
