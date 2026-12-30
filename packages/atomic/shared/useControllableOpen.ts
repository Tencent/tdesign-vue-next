import type { ComputedRef, Ref } from 'vue';
import { computed, ref } from 'vue';

/**
 * Emit function shape accepted by `useControllableOpen`.
 *
 * Only the `update:open` channel is used. The trailing rest args exist for
 * primitives that carry extra payload on the same event (reka's `DrawerRoot`
 * emits `update:open(value, details)`); they are forwarded untouched. They are
 * typed `any[]` (not `unknown[]`) because Vue's `defineEmits` produces an
 * intersection of per-event signatures, which is not assignable to a
 * contravariant `unknown` parameter.
 */
export type ControllableOpenEmit = (
  event: 'update:open',
  value: boolean,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ...args: any[]
) => void;

export interface UseControllableOpenReturn {
  /** Whether the parent explicitly drives `open`. */
  isControlled: ComputedRef<boolean>;
  /** Resolved open state: the controlled prop, or the uncontrolled mirror. */
  isOpen: ComputedRef<boolean>;
  /** Request a new open state (mirrors internally when uncontrolled, always emits). */
  setOpen: (value: boolean, ...args: unknown[]) => void;
}

/**
 * Single source of truth for the family's open-state contract.
 *
 * - **Controlled detection** is `props.open !== undefined`. It reads `props`
 *   (not the VNode) on purpose: `useHasVNodeProp` snapshots `vnode.props`, so a
 *   `computed` built on it never re-evaluates and a Root could not switch from
 *   uncontrolled to controlled at runtime (combobox does exactly that via its
 *   takeover). For `open !== undefined` to stay accurate, every
 *   Root whose `open` is a `Boolean` prop must default it to `undefined` —
 *   otherwise Vue casts an absent value to `false` and "not passed" becomes
 *   indistinguishable from "controlled closed".
 * - **Uncontrolled mirror** starts from `defaultOpen` (missing ⇒ `false`).
 * - **`setOpen`** writes the mirror only when uncontrolled, and always emits
 *   `update:open`; when controlled it is a pure event, never a silent write.
 *
 * It deliberately does not touch `visible` aliases (resolved by the Facade
 * before the value reaches the Root) nor primitive prop filtering (each Root
 * keeps its own forwarding policy).
 */
export function useControllableOpen<P extends Record<string, unknown>>(
  props: P,
  emits: ControllableOpenEmit,
  key = 'open',
): UseControllableOpenReturn {
  const isControlled = computed(() => props[key] !== undefined);
  const uncontrolledOpen: Ref<boolean> = ref(Boolean(props.defaultOpen));
  const isOpen = computed(() => (isControlled.value ? Boolean(props[key]) : uncontrolledOpen.value));

  function setOpen(value: boolean, ...args: unknown[]) {
    if (!isControlled.value) uncontrolledOpen.value = value;
    emits('update:open', value, ...args);
  }

  return { isControlled, isOpen, setOpen };
}
