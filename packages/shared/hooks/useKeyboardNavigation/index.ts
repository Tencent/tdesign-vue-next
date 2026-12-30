import { Ref, watch } from 'vue';

export interface KeyboardNavigationState {
  column: number;
  index: number;
}

export type UseKeyboardNavigationParams<T> = {
  visible: Ref<boolean>;
  active: Ref<KeyboardNavigationState | null>;
  getNodes: (column: number) => T[];
  isDisabled?: (node: T) => boolean;
  /** 无高亮时按 ArrowUp 的落点 */
  initialUpIndex?: 'first' | 'last';
  onActivate: (node: T | undefined, state: KeyboardNavigationState | null, e: KeyboardEvent) => void;
  onExpand?: (node: T | undefined, state: KeyboardNavigationState | null, e: KeyboardEvent) => void;
  onCollapse?: (node: T | undefined, state: KeyboardNavigationState | null, e: KeyboardEvent) => void;
  onEscape: (e: KeyboardEvent) => void;
  scrollActive?: (state: KeyboardNavigationState) => void;
};

/**
 * 键盘导航骨架：负责方向键分发、高亮移动与滚动触发。
 * 选中、展开等副作用由调用方回调提供，避免耦合具体组件的数据模型。
 */
export function useKeyboardNavigation<T>({
  visible,
  active,
  getNodes,
  isDisabled,
  initialUpIndex = 'first',
  onActivate,
  onExpand,
  onCollapse,
  onEscape,
  scrollActive,
}: UseKeyboardNavigationParams<T>) {
  const getActiveNode = () => {
    const state = active.value;
    return state ? getNodes(state.column)[state.index] : undefined;
  };

  const moveActive = (delta: 1 | -1) => {
    const state = active.value;
    const column = state?.column ?? 0;
    const nodes = getNodes(column);
    if (!nodes.length) return;

    let index = state ? state.index + delta : delta === 1 ? 0 : initialUpIndex === 'last' ? nodes.length - 1 : 0;
    for (let i = 0; i < nodes.length; i++) {
      const next = (index + nodes.length * 2) % nodes.length;
      if (!isDisabled?.(nodes[next])) {
        active.value = { column, index: next };
        return;
      }
      index += delta;
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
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
        if (!onExpand) break;
        e.preventDefault();
        const state = active.value;
        if (!state) break;
        onExpand(getNodes(state.column)[state.index], state, e);
        break;
      }
      case 'ArrowLeft': {
        if (!onCollapse) break;
        e.preventDefault();
        const state = active.value;
        if (!state) break;
        onCollapse(getNodes(state.column)[state.index], state, e);
        break;
      }
      case 'Enter': {
        const state = active.value;
        const node = getActiveNode();
        if (!state || !node) break;
        // 是否可激活由调用方判定，例如 Select 的 finalOptions 可能与展示列表不同
        onActivate(node, state, e);
        break;
      }
      case 'Escape':
        if (visible.value) e.stopImmediatePropagation?.();
        onEscape(e);
        break;
    }
  };

  watch(visible, () => {
    active.value = null;
  });

  watch(active, (state) => {
    if (state) scrollActive?.(state);
  });

  return { handleKeyDown };
}
