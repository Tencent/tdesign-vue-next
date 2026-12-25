import { onBeforeUnmount, ref, type Ref } from 'vue';
import { createSafeTriangle } from '@tdesign/shared-utils';

const SUBMENU_VERTICAL_TOLERANCE = 8;

interface HoverItem {
  trigger: Ref<HTMLElement>;
  content: Ref<HTMLElement>;
  panel: Ref<HTMLElement>;
  opened: Ref<boolean>;
  parent?: HoverItem;
  close: () => void;
  enter: (event: MouseEvent) => void;
  move: (event: MouseEvent) => void;
  leave: (event: MouseEvent) => void;
  enterPanel: (event: MouseEvent) => void;
  movePanel: (event: MouseEvent) => void;
  leavePanel: (event: MouseEvent) => void;
  leaveLeaf: (event: MouseEvent) => void;
}

/** Keep native pointer events while protecting diagonal paths between dropdown columns. */
export default function useDropdownHover(
  root: Ref<HTMLElement>,
  direction: () => string,
  onProtectionChange?: (active: boolean, event?: MouseEvent) => void,
) {
  const scope = {};
  const items = new Map<string, HoverItem>();
  const branches = new Map<HTMLElement, HoverItem>();
  const getLevel = (item?: HTMLElement) => item?.closest('ul') ?? root.value;

  const reset = () => {
    items.forEach((item) => item.close());
    items.clear();
    branches.clear();
  };
  onBeforeUnmount(reset);

  function getItem(key: string, parentKey?: string, disabled = false): HoverItem {
    const existing = items.get(key);
    if (existing) return existing;
    const trigger = ref<HTMLElement>();
    const content = ref<HTMLElement>();
    const panel = ref<HTMLElement>();
    const opened = ref(false);
    const parent = items.get(parentKey);
    const path = createSafeTriangle(scope, trigger, {
      getLevel,
      onProtectionChange,
      getPlacement: direction,
      getBounds: (element) => {
        // Use the visible viewport, allowing a small detour when the last item's panel shifts upward.
        const { left, right, top, bottom } = element.parentElement.getBoundingClientRect();
        return {
          left,
          right,
          top: top - SUBMENU_VERTICAL_TOLERANCE,
          bottom: bottom + SUBMENU_VERTICAL_TOLERANCE,
        };
      },
    });
    let triggerPoint: MouseEvent;
    let panelPoint: MouseEvent;

    const close = () => {
      if (panel.value) branches.get(panel.value)?.close();
      path.cancel();
      const level = getLevel(trigger.value);
      if (branches.get(level) === item) branches.delete(level);
      opened.value = false;
    };
    const closeOutside = (event: MouseEvent) => {
      const target = (
        event.type === 'mouseleave' || event.type === 'mouseout' ? event.relatedTarget : event.target
      ) as Node;
      if (panel.value?.contains(target) || trigger.value?.contains(target)) return;
      close();
      parent?.leavePanel(event);
    };
    const enter = (event: MouseEvent) => {
      if (disabled) return;
      const current = event.currentTarget as HTMLElement | null;
      // A replayed event has the document (from a document listener) or nothing (from a timer) as its
      // currentTarget, so the item is found from the event target instead. `nodeType` also accepts
      // elements from another window, such as an iframe.
      trigger.value = current?.nodeType === Node.ELEMENT_NODE ? current : (event.target as Element).closest('li');
      triggerPoint = event;
      if (path.defer(event, enter)) return;
      const level = getLevel(trigger.value);
      const previous = branches.get(level);
      if (previous !== item) previous?.close();
      if (panel.value) {
        opened.value = true;
        branches.set(level, item);
      }
    };
    const item: HoverItem = {
      trigger,
      content,
      panel,
      opened,
      parent,
      close,
      enter,
      move(event) {
        if ((event.target as Element).closest('li') === trigger.value) triggerPoint = event;
      },
      leave(event) {
        if (
          !opened.value ||
          panel.value?.contains(event.relatedTarget as Node) ||
          path.protectsChild(panel.value, event)
        )
          return;
        if (
          !path.protectOnLeave(
            getLevel(trigger.value),
            { back: parent?.content.value, forward: panel.value },
            triggerPoint,
            event,
            closeOutside,
          )
        ) {
          closeOutside(event);
        }
      },
      enterPanel(event) {
        panelPoint = event;
        path.cancel(event);
      },
      movePanel(event) {
        const leaf = (event.target as Element).closest('li');
        if (!leaf || !panel.value?.contains(leaf) || getLevel(leaf) === panel.value) panelPoint = event;
      },
      leavePanel(event) {
        if (!opened.value || panel.value?.contains(event.relatedTarget as Node)) return;
        const child = branches.get(panel.value);
        if (child?.panel.value?.contains(event.relatedTarget as Node) || path.protectsChild(panel.value, event)) return;
        if (
          !path.protectOnLeave(
            panel.value,
            { back: content.value, forward: child?.panel.value },
            panelPoint,
            event,
            closeOutside,
          )
        ) {
          closeOutside(event);
        }
      },
      leaveLeaf(event) {
        const leaf = (event.target as Element).closest('li');
        const next = event.relatedTarget as Node;
        if (
          !leaf ||
          !panel.value?.contains(next) ||
          getLevel(leaf) !== panel.value ||
          leaf.contains(next) ||
          branches.get(panel.value)?.trigger.value === leaf ||
          path.isActive()
        )
          return;
        path.protectOnLeave(panel.value, { back: content.value }, panelPoint, event, closeOutside, leaf);
      },
    };
    items.set(key, item);
    return item;
  }

  return { getItem, reset };
}
