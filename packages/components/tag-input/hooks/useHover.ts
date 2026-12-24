import { ref, unref, Ref } from 'vue';

export interface UseHoverParams {
  readonly: boolean | Ref<boolean>;
  disabled: boolean | Ref<boolean>;
  onMouseenter: (context: { e: MouseEvent }) => void;
  onMouseleave: (context: { e: MouseEvent }) => void;
}

export function useHover(props: UseHoverParams) {
  const { disabled, readonly, onMouseenter, onMouseleave } = props;
  const isHover = ref<boolean>(false);

  const addHover = (context: { e: MouseEvent }) => {
    if (unref(readonly) || unref(disabled)) return;
    isHover.value = true;
    onMouseenter?.(context);
  };

  const cancelHover = (context: { e: MouseEvent }) => {
    if (unref(readonly) || unref(disabled)) {
      isHover.value = false;
      return;
    }
    isHover.value = false;
    onMouseleave?.(context);
  };

  return { isHover, addHover, cancelHover };
}
