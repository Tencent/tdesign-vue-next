/**
 * 表格横向虚拟滚动（列虚拟滚动）
 * 仅渲染可视区域（含左右缓冲区）内的列，固定列始终渲染，不可见的连续列使用一个占位列撑开宽度
 */
import { computed, ref, watch, Ref, ComputedRef, nextTick } from 'vue';
import { useResizeObserver } from '@tdesign/shared-hooks';
import { BaseTableCol, TableRowData, TdBaseTableProps } from '../type';

export const DEFAULT_VIRTUAL_X_COLUMN_WIDTH = 100;
export const DEFAULT_VIRTUAL_X_COLUMN_BUFFER_SIZE = 5;
export const DEFAULT_VIRTUAL_X_COLUMN_THRESHOLD = 30;

/** 占位单元格不需要内边距，宽度完全由 colgroup 决定 */
export const VIRTUAL_X_PLACEHOLDER_STYLE = { padding: 0 };

export interface VirtualXColumnItem {
  type: 'column';
  col: BaseTableCol<TableRowData>;
  /** 列在全部叶子列中的真实下标 */
  colIndex: number;
  width: number;
}

export interface VirtualXPlaceholderItem {
  type: 'placeholder';
  key: string;
  width: number;
}

export type VirtualXRenderItem = VirtualXColumnItem | VirtualXPlaceholderItem;

export interface UseVirtualScrollXParams {
  scroll: TdBaseTableProps['scroll'];
  /** 叶子节点列 */
  columns: BaseTableCol<TableRowData>[];
  tableLayout: TdBaseTableProps['tableLayout'];
  /** 以下场景暂不支持横向虚拟滚动，会自动回退为渲染全部列 */
  isMultipleHeader?: boolean;
  hasRowspanAndColspan?: boolean;
  columnResizable?: boolean;
  thDraggable?: boolean;
}

/** 将列宽转换为数字，仅支持数字和 px 单位，其他单位（如百分比）返回 undefined */
export function getVirtualXColumnWidth(width?: string | number): number | undefined {
  if (typeof width === 'number') return Number.isFinite(width) ? width : undefined;
  if (typeof width === 'string' && /^\s*\d+(\.\d+)?(px)?\s*$/.test(width)) return parseFloat(width);
  return undefined;
}

// 二分查找：第一个右边界大于 position 的列
function findFirstColumn(offsets: number[], position: number) {
  let low = 0;
  let high = offsets.length - 2;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (offsets[mid + 1] > position) {
      high = mid;
    } else {
      low = mid + 1;
    }
  }
  return low;
}

// 二分查找：最后一个左边界小于 position 的列
function findLastColumn(offsets: number[], position: number) {
  let low = 0;
  let high = offsets.length - 2;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (offsets[mid] < position) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return low;
}

export default function useVirtualScrollX(
  container: Ref<HTMLElement | undefined>,
  params: ComputedRef<UseVirtualScrollXParams>,
) {
  const containerWidth = ref(0);
  // 当前渲染的列下标范围（包含缓冲区）
  const renderRange = ref<[number, number]>([0, -1]);

  const bufferSize = computed(() =>
    Math.max(0, params.value.scroll?.columnBufferSize ?? DEFAULT_VIRTUAL_X_COLUMN_BUFFER_SIZE),
  );

  const isVirtualScrollX = computed(() => {
    const { scroll, columns, tableLayout } = params.value;
    if (scroll?.type !== 'virtual' || !scroll.horizontal || !columns?.length) return false;
    const threshold = scroll.columnThreshold ?? DEFAULT_VIRTUAL_X_COLUMN_THRESHOLD;
    if (columns.length <= threshold) return false;
    // 列宽由内容决定、多级表头、合并单元格、列宽调整、列拖拽排序等场景，暂不支持横向虚拟滚动
    if (tableLayout === 'auto') return false;
    const { isMultipleHeader, hasRowspanAndColspan, columnResizable, thDraggable } = params.value;
    if (isMultipleHeader || hasRowspanAndColspan || columnResizable || thDraggable) return false;
    // 表头合并（column.colspan）的场景同样不支持
    return !columns.some((col) => col.colspan > 1);
  });

  // 每一列的宽度，未设置宽度（或宽度不是数字/px）的列使用默认宽度
  const columnWidthList = computed(() =>
    params.value.columns.map((col) => {
      const width = getVirtualXColumnWidth(col.width) ?? DEFAULT_VIRTUAL_X_COLUMN_WIDTH;
      const minWidth = getVirtualXColumnWidth(col.minWidth);
      return minWidth ? Math.max(width, minWidth) : width;
    }),
  );

  // 每一列左边界位置，长度为列数 + 1，最后一项为总宽度
  const columnOffsetList = computed(() => {
    const offsets = [0];
    columnWidthList.value.forEach((width, index) => {
      offsets.push(offsets[index] + width);
    });
    return offsets;
  });

  /**
   * 获取可视区域内的列下标范围
   * @param scrollLeft 指定横向滚动位置，默认为容器当前滚动位置
   */
  const getVisibleRange = (scrollLeft = container.value?.scrollLeft ?? 0): [number, number] => {
    const total = params.value.columns.length;
    const el = container.value;
    // 容器尚未渲染时，使用视口宽度兜底，避免首屏渲染列不足
    const viewWidth =
      containerWidth.value || el?.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 0) || 1000;
    const offsets = columnOffsetList.value;
    const first = findFirstColumn(offsets, scrollLeft);
    const last = Math.max(first, findLastColumn(offsets, scrollLeft + viewWidth));
    return [Math.min(first, total - 1), Math.min(last, total - 1)];
  };

  /**
   * 更新渲染列范围
   * @param force 是否强制按当前可视区域重新计算；否则仅在缓冲区即将耗尽时才更新，减少滚动过程中的重复渲染
   * @param scrollLeft 指定横向滚动位置，默认为容器当前滚动位置
   */
  const updateRenderRange = (force = false, scrollLeft?: number) => {
    if (!isVirtualScrollX.value) return;
    const total = params.value.columns.length;
    const [first, last] = getVisibleRange(scrollLeft);
    const [start, end] = renderRange.value;
    if (!force && end >= start) {
      const threshold = Math.min(bufferSize.value, Math.max(1, Math.floor(bufferSize.value / 2)));
      const leftEnough = start === 0 || first - start >= threshold;
      const rightEnough = end >= total - 1 || end - last >= threshold;
      if (first >= start && last <= end && leftEnough && rightEnough) return;
    }
    const newStart = Math.max(0, first - bufferSize.value);
    const newEnd = Math.min(total - 1, last + bufferSize.value);
    if (newStart !== start || newEnd !== end) {
      renderRange.value = [newStart, newEnd];
    }
  };

  const handleScroll = () => {
    updateRenderRange();
  };

  /**
   * 横向滚动到指定位置
   * 浏览器原生平滑滚动由合成线程驱动，滚动位置会先于列的渲染更新，跨越大量未渲染列时会出现大片空白，
   * 因此仅当目标位置的可视列均已渲染时才使用平滑滚动；否则先渲染目标位置的列，在同一帧内直接跳转过去
   */
  const scrollToLeft = (left: number) => {
    const el = container.value;
    if (!el) return;
    let target = Math.max(0, left);
    if (el.scrollWidth > el.clientWidth) {
      target = Math.min(target, el.scrollWidth - el.clientWidth);
    }
    const [first, last] = getVisibleRange(target);
    const [start, end] = renderRange.value;
    if (end >= start && first >= start && last <= end) {
      if (el.scrollTo) {
        el.scrollTo({ left: target, behavior: 'smooth' });
      } else {
        el.scrollLeft = target;
      }
      return;
    }
    updateRenderRange(true, target);
    // 等待目标列渲染完成后再滚动，DOM 更新与滚动在同一帧内完成，不会出现空白
    nextTick(() => {
      if (container.value) container.value.scrollLeft = target;
    });
  };

  /**
   * 横向虚拟滚动时，最终渲染的列信息：
   * 固定列始终渲染；可视范围内的列正常渲染；其余连续的不可见列合并为一个占位列
   */
  const renderColumns = computed<VirtualXRenderItem[] | null>(() => {
    if (!isVirtualScrollX.value) return null;
    const { columns } = params.value;
    const widthList = columnWidthList.value;
    const [start, end] = renderRange.value;
    const list: VirtualXRenderItem[] = [];
    let hiddenWidth = 0;
    let placeholderIndex = 0;
    const pushPlaceholder = () => {
      if (!hiddenWidth) return;
      list.push({ type: 'placeholder', key: `__virtual_x_placeholder_${placeholderIndex}`, width: hiddenWidth });
      placeholderIndex += 1;
      hiddenWidth = 0;
    };
    for (let i = 0, len = columns.length; i < len; i++) {
      const col = columns[i];
      const isFixed = col.fixed === 'left' || col.fixed === 'right';
      if (isFixed || (i >= start && i <= end)) {
        pushPlaceholder();
        list.push({ type: 'column', col, colIndex: i, width: widthList[i] });
      } else {
        hiddenWidth += widthList[i];
      }
    }
    pushPlaceholder();
    return list;
  });

  useResizeObserver(
    computed(() => (isVirtualScrollX.value ? container.value : undefined)),
    ([entry]: ResizeObserverEntry[]) => {
      const width = entry?.contentRect.width ?? 0;
      if (width === containerWidth.value) return;
      containerWidth.value = width;
      updateRenderRange(true);
    },
  );

  watch(
    [isVirtualScrollX, columnOffsetList, container, bufferSize],
    () => {
      if (!isVirtualScrollX.value) return;
      // 先同步计算一次，避免首次渲染只有占位列；DOM 更新后再按真实容器宽度校准
      updateRenderRange(true);
      nextTick(() => {
        if (container.value?.clientWidth) {
          containerWidth.value = container.value.clientWidth;
        }
        updateRenderRange(true);
      });
    },
    { immediate: true },
  );

  return {
    isVirtualScrollX,
    renderColumns,
    renderRange,
    columnWidthList,
    handleScroll,
    updateRenderRange,
    scrollToLeft,
  };
}

export type VirtualScrollXConfig = ReturnType<typeof useVirtualScrollX>;
