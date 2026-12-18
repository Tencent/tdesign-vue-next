import { ComputedRef, Ref, nextTick, watch } from 'vue';
import { usePrefixClass } from '@tdesign/shared-hooks';

import { getPanels, filterOptions, isFilterActive, expandClickEffect, valueChangeEffect } from '../utils';

import type { CascaderContextType, CascaderActiveState, FilterState, TreeNode, TreeNodeValue } from '../types';

type UseKeyboardControlParams = {
  cascaderContext: ComputedRef<CascaderContextType>;
  statusContext: { keyboardActive: CascaderActiveState | null };
  filterState: Ref<FilterState | null>;
  innerPopupVisible: Ref<boolean>;
  popupContentRef: ComputedRef<HTMLElement>;
};

export function useKeyboardControl({
  cascaderContext,
  statusContext,
  filterState,
  innerPopupVisible,
  popupContentRef,
}: UseKeyboardControlParams) {
  const classPrefix = usePrefixClass();

  // 面板列头筛选与键盘导航共用同一份状态，确保高亮只落在可见节点上
  const getDisplayNodes = (column: number): TreeNode[] => {
    const { treeNodes, inputVal } = cascaderContext.value;
    // 搜索态下所有结果渲染在同一列，非搜索态按层级分列
    const nodes = inputVal ? treeNodes : getPanels(treeNodes)[column] || [];
    const filter = !inputVal && filterState.value?.filters?.[column];
    return filter && isFilterActive(filter) ? filterOptions(nodes, filter, column) : nodes;
  };

  const isDisabledNode = (node: TreeNode) => {
    const { multiple, value, max } = cascaderContext.value;
    return Boolean(node.disabled) || (multiple && (value as TreeNodeValue[]).length >= max && max !== 0);
  };

  const setActive = (state: CascaderActiveState | null) => {
    statusContext.keyboardActive = state;
  };

  const getActiveNode = () => {
    const active = statusContext.keyboardActive;
    return active ? getDisplayNodes(active.column)[active.index] : undefined;
  };

  const moveActive = (delta: 1 | -1) => {
    const active = statusContext.keyboardActive;
    const column = active?.column ?? 0;
    const nodes = getDisplayNodes(column);
    if (!nodes.length) return;

    let index = active ? active.index + delta : delta === 1 ? 0 : nodes.length - 1;
    for (let i = 0; i < nodes.length; i++) {
      const wrapped = (index + nodes.length * 2) % nodes.length;
      if (!isDisabledNode(nodes[wrapped])) {
        setActive({ column, index: wrapped });
        return;
      }
      index += delta;
    }
  };

  // 只展开，不在键盘导航中触发选中（与 click 的选中副作用解耦）
  const expandNode = (node: TreeNode) => {
    const ctx = cascaderContext.value;
    const expanded = node.setExpanded(true);
    if (!ctx.inputVal) {
      ctx.treeStore.replaceExpanded(expanded);
      ctx.setTreeNodes(ctx.treeStore.getNodes().filter((item: TreeNode) => item.visible));
    } else {
      ctx.treeStore.refreshNodes();
    }
    if (ctx.multiple && !ctx.isParentFilterable) ctx.setExpand(expanded);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!innerPopupVisible.value) return;

    switch (e.code) {
      case 'ArrowUp':
        e.preventDefault();
        moveActive(-1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        moveActive(1);
        break;
      case 'ArrowRight': {
        e.preventDefault();
        const active = statusContext.keyboardActive;
        const node = getActiveNode();
        const ctx = cascaderContext.value;
        if (!active || !node || ctx.inputVal || node.isLeaf() || ctx.isParentFilterable) break;
        expandNode(node);
        const children = getDisplayNodes(active.column + 1);
        const index = children.findIndex((child) => !isDisabledNode(child));
        if (index >= 0) setActive({ column: active.column + 1, index });
        break;
      }
      case 'ArrowLeft': {
        e.preventDefault();
        const active = statusContext.keyboardActive;
        if (!active || active.column === 0 || cascaderContext.value.inputVal) break;
        const parentNodes = getDisplayNodes(active.column - 1);
        if (!parentNodes.length) break;
        const parent = getActiveNode()?.getParent();
        const parentIndex = parent ? parentNodes.findIndex((item) => item.value === parent.value) : -1;
        setActive({ column: active.column - 1, index: parentIndex >= 0 ? parentIndex : 0 });
        break;
      }
      case 'Enter': {
        const node = getActiveNode();
        if (!node || isDisabledNode(node)) break;
        const ctx = cascaderContext.value;
        if (ctx.multiple) {
          valueChangeEffect(node, ctx);
        } else if (!node.isLeaf() && !ctx.checkStrictly) {
          expandNode(node);
        } else {
          expandClickEffect('click', 'click', node, ctx);
          setActive(null);
        }
        break;
      }
      case 'Escape':
        if (innerPopupVisible.value) e.stopImmediatePropagation?.();
        cascaderContext.value.setVisible(false, { e });
        setActive(null);
        break;
    }
  };

  watch(innerPopupVisible, () => setActive(null));

  // 高亮项超出面板可视区时滚动到视野内
  watch(
    () => statusContext.keyboardActive,
    async (active) => {
      if (!active) return;
      await nextTick();
      const overlay = popupContentRef.value;
      if (!overlay) return;
      const menu = overlay.querySelectorAll(`.${classPrefix.value}-cascader__menu`)[active.column] as HTMLElement;
      const item = menu?.querySelectorAll(`.${classPrefix.value}-cascader__item`)[active.index] as HTMLElement;
      if (!menu || !item || !menu.scrollBy) return;
      const menuRect = menu.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      if (itemRect.top < menuRect.top) {
        menu.scrollBy({ top: itemRect.top - menuRect.top, behavior: 'smooth' });
      } else if (itemRect.bottom > menuRect.bottom) {
        menu.scrollBy({ top: itemRect.bottom - menuRect.bottom, behavior: 'smooth' });
      }
    },
  );

  return { handleKeyDown };
}
