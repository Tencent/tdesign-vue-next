import { ref } from 'vue';

export interface UseHoverParams {
  readonly: boolean;
  disabled: boolean;
  onMouseenter: (context: { e: MouseEvent }) => void;
  onMouseleave: (context: { e: MouseEvent }) => void;
}

export function useHover(props: UseHoverParams) {
  const isHover = ref<boolean>(false);

  const addHover = (context: { e: MouseEvent }) => {
    if (props.readonly || props.disabled) return;
    isHover.value = true;
    props.onMouseenter?.(context);
  };

  const cancelHover = (context: { e: MouseEvent }) => {
    // Leaving must reset hover even when the input has become disabled or readonly.
    isHover.value = false;
    if (props.readonly || props.disabled) return;
    props.onMouseleave?.(context);
  };

  return { isHover, addHover, cancelHover };
}
