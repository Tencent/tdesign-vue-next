import { computed, defineComponent, nextTick, onMounted, ref, toRefs, watch, type ComputedRef } from 'vue';
import { useVModel, useTNodeJSX, useDisabled, useReadonly, usePrefixClass } from '@tdesign/shared-hooks';
import { getValidAttrs } from '@tdesign/common-js/utils/helper';
import props from './props';

const DEFAULT_MASK = '•';

export default defineComponent({
  name: 'TInputOTP',

  props,

  setup(props, { expose }) {
    const renderTNodeJSX = useTNodeJSX();
    const COMPONENT_NAME = usePrefixClass('input-otp');

    const isDisabled = useDisabled() as ComputedRef<boolean>;
    const isReadonly = useReadonly() as ComputedRef<boolean>;

    const inputRef = ref<HTMLInputElement>();
    const focused = ref(false);
    const completedRef = ref(false);

    const { value: valueRef, modelValue, onChange: onChangeRef } = toRefs(props);
    const [innerValue, setInnerValue] = useVModel<string, any>(valueRef, modelValue, props.defaultValue, onChangeRef);

    const cellLength = computed(() => Math.max(1, Number(props.length) || 6));

    const getPlaceholder = (index: number): string => {
      const { placeholder } = props;
      if (Array.isArray(placeholder)) {
        return placeholder[index] ?? '';
      }
      return placeholder ?? '';
    };

    const getMaskChar = (): string => {
      if (props.mask === true) return DEFAULT_MASK;
      if (typeof props.mask === 'string' && props.mask.length > 0) return props.mask[0];
      return '';
    };

    const patternRegExp = computed(() => {
      if (!props.pattern) return null;
      try {
        return props.pattern instanceof RegExp ? props.pattern : new RegExp(props.pattern);
      } catch (e) {
        return null;
      }
    });

    const matchPattern = (char: string): boolean => {
      if (!patternRegExp.value) return true;
      return patternRegExp.value.test(char);
    };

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

      // 输入法组合输入过程中不处理
      if (e instanceof InputEvent && e.isComposing) return;

      const isAppend = newValue.length > oldValue.length && newValue.startsWith(oldValue);
      if (isAppend) {
        const appended = newValue.slice(oldValue.length);
        const validChars = appended.split('').filter((char) => matchPattern(char));
        updateValue(oldValue + validChars.join(''), e);
      } else {
        const nextValue = newValue
          .split('')
          .filter((char) => matchPattern(char))
          .join('');
        updateValue(nextValue, e);
      }
      nextTick(() => syncInputValue());
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isDisabled.value || isReadonly.value) return;
      if (e.key === 'Backspace') {
        const oldValue = innerValue.value || '';
        if (oldValue.length > 0) {
          e.preventDefault();
          updateValue(oldValue.slice(0, -1), e);
          nextTick(() => syncInputValue());
        }
        return;
      }

      if (e.key.length === 1 && !matchPattern(e.key)) {
        e.preventDefault();
      }
    };

    const handlePaste = (e: ClipboardEvent) => {
      if (isDisabled.value || isReadonly.value) return;
      e.preventDefault();
      const text = e.clipboardData?.getData('text') ?? '';
      const validChars = text
        .split('')
        .filter((char) => matchPattern(char))
        .join('');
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

    expose({
      focus,
      blur,
    });

    // 解析 gap 为数值，用于判断是否为无间距场景（0 时合并为整体容器样式）
    const parseGapValue = (gap: number | string): number | null => {
      if (typeof gap === 'number') return gap;
      const parsed = Number.parseFloat(gap);
      return Number.isNaN(parsed) ? null : parsed;
    };

    const gapStyle = computed(() => {
      const { gap } = props;
      if (gap === undefined || gap === null || gap === '') return null;
      const gapStr = typeof gap === 'number' ? `${gap}px` : gap;
      return { gap: gapStr };
    });

    const isGapZero = computed(() => {
      const { gap } = props;
      if (gap === undefined || gap === null || gap === '') return false;
      return parseGapValue(gap) === 0;
    });

    const rootClasses = computed(() => [
      COMPONENT_NAME.value,
      {
        [`${COMPONENT_NAME.value}--size-${props.size || 'medium'}`]: true,
        [`${COMPONENT_NAME.value}--gap-zero`]: isGapZero.value,
        [`${COMPONENT_NAME.value}--disabled`]: isDisabled.value,
        [`${COMPONENT_NAME.value}--readonly`]: isReadonly.value,
        [`${COMPONENT_NAME.value}--error`]: props.status === 'error',
        [`${COMPONENT_NAME.value}--focused`]: focused.value,
      },
    ]);

    const cellClasses = (index: number) => {
      const char = innerValue.value?.[index] ?? '';
      const activeIndex = Math.min((innerValue.value || '').length, cellLength.value - 1);
      return [
        `${COMPONENT_NAME.value}__item`,
        {
          [`${COMPONENT_NAME.value}__item--active`]: focused.value && index === activeIndex && !char,
          [`${COMPONENT_NAME.value}__item--filled`]: Boolean(char),
        },
      ];
    };

    const inputAttrs = computed(() => {
      const value = {
        value: innerValue.value || '',
        name: props.name || undefined,
        type: 'text',
        disabled: isDisabled.value,
        readonly: isReadonly.value,
        autofocus: props.autofocus,
        pattern: props.pattern ? String(props.pattern) : undefined,
        autocomplete: 'one-time-code',
        spellcheck: false,
      } as const;
      return getValidAttrs(value);
    });

    const inputEvents = {
      onInput: handleInput,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onKeydown: handleKeyDown,
      onPaste: handlePaste,
    };

    return () => {
      const renderCellContent = (index: number) => {
        const char = innerValue.value?.[index] ?? '';
        if (!char) {
          const placeholder = getPlaceholder(index);
          return placeholder ? <span class={`${COMPONENT_NAME.value}__placeholder`}>{placeholder}</span> : null;
        }
        return getMaskChar() || char;
      };

      const renderSeparator = (index: number) => {
        const separator = renderTNodeJSX('separator', { params: { index } });
        if (!separator || (Array.isArray(separator) && separator.length === 0)) return null;
        return <div class={`${COMPONENT_NAME.value}__separator`}>{separator}</div>;
      };

      const cells = Array.from({ length: Number(cellLength.value) }, (_, index) => index);

      return (
        <div class={rootClasses.value} style={gapStyle.value} onClick={handleRootClick}>
          {cells.map((index) => [
            <div key={`item-${index}`} class={cellClasses(index)}>
              {renderCellContent(index)}
            </div>,
            renderSeparator(index),
          ])}
          <input class={`${COMPONENT_NAME.value}__input`} {...inputAttrs.value} {...inputEvents} ref={inputRef} />
        </div>
      );
    };
  },
});
