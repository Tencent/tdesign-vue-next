import {
  cloneVNode,
  computed,
  onBeforeUnmount,
  onUpdated,
  shallowReactive,
  shallowRef,
  watch,
  type VNode,
  type VNodeRef,
} from 'vue';
import { debounce, uniqueId } from 'lodash-es';
import { isTextEllipsis } from '@tdesign/shared-utils';
import Tooltip, { TooltipProps } from '../../tooltip';
import type { TableBodyProps } from '../components/tbody';

// 浮层只展示副本，不能在挂载或卸载时改写单元格的 ref。
function cloneTag(tag: VNode) {
  const copy = cloneVNode(tag);
  copy.ref = null;
  return copy;
}

export default function useSharedEllipsis(props: TableBodyProps) {
  // 只有普通省略列需要委托事件。Popup 通过 document 查询触发器，Shadow DOM 保持内联浮层。
  const enabled = computed(() => {
    const table = props.tableElm as HTMLElement;
    return (
      props.virtualConfig.isVirtualScroll.value &&
      props.columns.some((col) => col.ellipsis === true) &&
      !!table &&
      table.getRootNode() === document
    );
  });

  // 每个表体独立保存 Tag，仅跟踪当前悬停单元格的 VNode 替换。
  const tagContents = shallowReactive(new WeakMap<HTMLElement, VNode>());
  const tagContentRef =
    (tag: VNode): VNodeRef =>
    (el) => {
      if (el instanceof HTMLElement) tagContents.set(el, tag);
    };

  // 仅由 SharedTooltip 读取，切换悬停目标不会刷新表体。
  const active = shallowRef<HTMLElement>();
  const text = shallowRef('');
  const selector = shallowRef('');
  let resize: ResizeObserver;
  let mutation: MutationObserver;

  const hide = () => {
    resize?.disconnect();
    mutation?.disconnect();
    active.value?.removeAttribute('data-ellipsis-trigger');
    active.value = undefined;
    text.value = '';
  };

  const refresh = () => {
    const cell = active.value;
    if (!cell) return;
    if (!cell.isConnected || !isTextEllipsis(cell)) return hide();
    text.value = cell.textContent;
  };

  const open = debounce((cell: HTMLElement) => {
    if (active.value === cell || !cell.isConnected || !isTextEllipsis(cell)) return;
    hide();
    const id = uniqueId('td-ellipsis-');
    cell.dataset.ellipsisTrigger = id;
    selector.value = `[data-ellipsis-trigger="${id}"]`;
    active.value = cell;
    text.value = cell.textContent;
    if (typeof ResizeObserver !== 'undefined') {
      resize = new ResizeObserver(refresh);
      resize.observe(cell);
    }
    if (typeof MutationObserver !== 'undefined') {
      mutation = new MutationObserver(refresh);
      mutation.observe(cell.parentElement, { childList: true, characterData: true, subtree: true });
    }
  }, 250);

  const getCell = (e: MouseEvent) => {
    // 事件可能来自 Tag 的图标或文本，忽略嵌套表格和同一单元格内的移动。
    if (!(e.target instanceof Element) || e.target.closest('tbody') !== e.currentTarget) return;
    const cell = e.target.closest<HTMLElement>('[data-ellipsis-placement]');
    if (!cell || cell.closest('tbody') !== e.currentTarget) return;
    if (e.relatedTarget instanceof Node && cell.contains(e.relatedTarget)) return;
    return cell;
  };

  const onMouseover = (e: MouseEvent) => {
    const cell = getCell(e);
    if (cell) open(cell);
  };

  const onMouseout = (e: MouseEvent) => {
    // 已显示的浮层由 Popup 处理移出延迟和浮层悬停。
    if (getCell(e)) open.cancel();
  };

  const reset = () => {
    open.cancel();
    hide();
    selector.value = '';
  };
  watch(
    () => enabled.value && props.tableContentElm,
    (el, _, cleanup) => {
      if (!el) return;
      el.addEventListener('scroll', reset);
      cleanup(() => {
        el.removeEventListener('scroll', reset);
        reset();
      });
    },
    { immediate: true },
  );
  onUpdated(() => {
    if (active.value && !active.value.isConnected) reset();
  });
  onBeforeUnmount(reset);

  const SharedTooltip = () => {
    if (!selector.value) return null;
    const tag = active.value && tagContents.get(active.value);
    return (
      <Tooltip
        triggerElement={selector.value}
        visible={!!active.value}
        content={tag ? () => cloneTag(tag) : text.value}
        placement={active.value?.dataset.ellipsisPlacement as TooltipProps['placement']}
        attach={() => props.tableElm}
        overlayClassName={[`${props.classPrefix}-table__ellipsis-content`, props.ellipsisOverlayClassName]}
        onVisibleChange={(visible) => !visible && hide()}
      />
    );
  };

  return { enabled, SharedTooltip, tagContentRef, onMouseover, onMouseout };
}
