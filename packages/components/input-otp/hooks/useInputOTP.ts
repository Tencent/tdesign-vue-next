import { computed, nextTick, onMounted, ref, toRefs, watch, type ComputedRef } from 'vue';
import { useVModel, useDisabled, useReadonly } from '@tdesign/shared-hooks';
import type { TdInputOTPProps } from '../type';

const DEFAULT_CHAR_REGEXP = /[a-zA-Z0-9]/;

/**
 * 独立一个组件 Hook 方便用户直接使用相关逻辑 自定义任何样式的验证码输入框
 */
export default function useInputOTP(props: TdInputOTPProps) {
  const isDisabled = useDisabled() as ComputedRef<boolean>;
  const isReadonly = useReadonly() as ComputedRef<boolean>;

  const inputRef = ref<HTMLInputElement>();
  const focused = ref(false);
  const completedRef = ref(false);
  const isComposition = ref(false);

  const { value: valueRef, modelValue, onChange: onChangeRef } = toRefs(props);
  const [innerValue, setInnerValue] = useVModel<string, any>(valueRef, modelValue, props.defaultValue, onChangeRef);

  const cellLength = computed(() => Math.max(1, Number(props.length) || 6));

  const patternRegExp = computed(() => {
    if (!props.pattern) return null;
    try {
      return props.pattern instanceof RegExp ? props.pattern : new RegExp(props.pattern);
    } catch (e) {
      return null;
    }
  });

  const isValidChar = (char: string): boolean => {
    if (patternRegExp.value) return patternRegExp.value.test(char);
    return DEFAULT_CHAR_REGEXP.test(char);
  };

  const filterValidChars = (text: string): string =>
    text
      .split('')
      .filter((char) => isValidChar(char))
      .join('');

  const updateValue = (nextValue: string, e?: Event) => {
    const trimmed = nextValue.slice(0, cellLength.value);
    if (trimmed === innerValue.value) return;
    setInnerValue(trimmed, { e });
  };

  const syncInputValue = () => {
    const input = inputRef.value;
    if (input && input.value !== innerValue.value) {
      input.value = innerValue.value || '';
    }
  };

  const handleInput = (e: Event) => {
    if (isDisabled.value || isReadonly.value) return;
    const target = e.target as HTMLInputElement;
    const oldValue = innerValue.value || '';
    const newValue = target.value;

    // 输入法组合过程中不处理，等 compositionend 后统一提交
    if (isComposition.value || (e instanceof InputEvent && e.isComposing)) return;

    const isAppend = newValue.length > oldValue.length && newValue.startsWith(oldValue);
    if (isAppend) {
      const appended = newValue.slice(oldValue.length);
      updateValue(oldValue + filterValidChars(appended), e);
    } else {
      updateValue(filterValidChars(newValue), e);
    }
    nextTick(() => syncInputValue());
  };

  const handleCompositionStart = () => {
    if (isDisabled.value || isReadonly.value) return;
    isComposition.value = true;
  };

  const handleCompositionEnd = (e: CompositionEvent) => {
    isComposition.value = false;
    if (isDisabled.value || isReadonly.value) return;
    const target = e.target as HTMLInputElement;
    // Safari 会在 compositionend 后补发 input 事件，由 updateValue 等值判断去重
    updateValue(filterValidChars(target.value), e);
    nextTick(() => syncInputValue());
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (isDisabled.value || isReadonly.value) return;
    // 组合过程中不拦截按键，避免破坏输入法选词
    if (isComposition.value || e.isComposing) return;

    if (e.key === 'Backspace') {
      const oldValue = innerValue.value || '';
      if (oldValue.length > 0) {
        e.preventDefault();
        updateValue(oldValue.slice(0, -1), e);
        nextTick(() => syncInputValue());
      }
      return;
    }

    if (e.key.length === 1 && !isValidChar(e.key)) {
      e.preventDefault();
    }
  };

  const handlePaste = (e: ClipboardEvent) => {
    if (isDisabled.value || isReadonly.value) return;
    e.preventDefault();
    const text = e.clipboardData?.getData('text') ?? '';
    const validChars = filterValidChars(text);
    if (!validChars) return;
    // 粘贴整体替换当前值
    updateValue(validChars, e);
    nextTick(() => syncInputValue());
  };

  const handleFocus = () => {
    if (isDisabled.value || isReadonly.value) return;
    focused.value = true;
  };

  const handleBlur = () => {
    focused.value = false;
  };

  const focus = () => {
    inputRef.value?.focus();
  };

  const blur = () => {
    inputRef.value?.blur();
  };

  const handleRootClick = () => {
    if (isDisabled.value || isReadonly.value) return;
    focus();
  };

  // 完成回调：用户输入填满时触发
  watch(innerValue, (val) => {
    const filled = (val || '').length >= cellLength.value;
    if (filled && !completedRef.value) {
      completedRef.value = true;
      props.onComplete?.(val);
    } else if (!filled && completedRef.value) {
      completedRef.value = false;
    }
  });

  // 自动聚焦：nextTick 确保组件挂载完成且 DOM 已连接后再聚焦
  watch(
    () => props.autofocus,
    (value) => {
      if (value === true) {
        nextTick(() => {
          if (!isDisabled.value && !isReadonly.value) {
            focus();
          }
        });
      }
    },
    { immediate: true },
  );

  onMounted(() => {
    syncInputValue();
  });

  return {
    isDisabled,
    isReadonly,
    inputRef,
    focused,
    isComposition,
    innerValue,
    cellLength,
    handleInput,
    handleCompositionStart,
    handleCompositionEnd,
    handleKeyDown,
    handlePaste,
    handleFocus,
    handleBlur,
    handleRootClick,
    focus,
    blur,
  };
}
