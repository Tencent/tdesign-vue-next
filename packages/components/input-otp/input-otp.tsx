import { computed, defineComponent } from 'vue';
import { useTNodeJSX, usePrefixClass } from '@tdesign/shared-hooks';
import { getValidAttrs } from '@tdesign/common-js/utils/helper';
import props from './props';
import useInputOTP from './hooks/useInputOTP';

const DEFAULT_MASK = '•';

export default defineComponent({
  name: 'TInputOTP',

  props,

  // 保持纯净（逻辑和节点渲染分开）
  setup(props, { expose }) {
    const renderTNodeJSX = useTNodeJSX();
    const COMPONENT_NAME = usePrefixClass('input-otp');

    const p = useInputOTP(props);
    const { inputRef } = p;
    expose({ ...p });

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
        [`${COMPONENT_NAME.value}--disabled`]: p.isDisabled.value,
        [`${COMPONENT_NAME.value}--readonly`]: p.isReadonly.value,
        [`${COMPONENT_NAME.value}--error`]: props.status === 'error',
        [`${COMPONENT_NAME.value}--focused`]: p.focused.value,
      },
    ]);

    const cellClasses = (index: number) => {
      const char = p.innerValue.value?.[index] ?? '';
      const activeIndex = Math.min((p.innerValue.value || '').length, p.cellLength.value - 1);
      return [
        `${COMPONENT_NAME.value}__item`,
        {
          [`${COMPONENT_NAME.value}__item--active`]: p.focused.value && index === activeIndex && !char,
          [`${COMPONENT_NAME.value}__item--filled`]: Boolean(char),
        },
      ];
    };

    const inputAttrs = computed(() => {
      const value = {
        value: p.innerValue.value || '',
        name: props.name || undefined,
        type: 'text',
        disabled: p.isDisabled.value,
        readonly: p.isReadonly.value,
        autofocus: props.autofocus,
        pattern: props.pattern ? String(props.pattern) : undefined,
        autocomplete: 'one-time-code',
        spellcheck: false,
      } as const;
      return getValidAttrs(value);
    });

    const inputEvents = {
      onInput: p.handleInput,
      onCompositionstart: p.handleCompositionStart,
      onCompositionend: p.handleCompositionEnd,
      onFocus: p.handleFocus,
      onBlur: p.handleBlur,
      onKeydown: p.handleKeyDown,
      onPaste: p.handlePaste,
    };

    return () => {
      const renderCellContent = (index: number) => {
        const char = p.innerValue.value?.[index] ?? '';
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

      const cells = Array.from({ length: Number(p.cellLength.value) }, (_, index) => index);

      return (
        <div class={rootClasses.value} style={gapStyle.value} onClick={p.handleRootClick}>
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
