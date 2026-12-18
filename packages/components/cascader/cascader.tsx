import { defineComponent, computed, ref, ComputedRef } from 'vue';
import TCascaderSubPanel from './components/Panel';
import SelectInput from '../select-input';
import FakeArrow from '../common-components/fake-arrow';
import props from './props';

import { CascaderValue, TdSelectInputProps, TdCascaderProps } from './types';
import {
  closeIconClickEffect,
  handleRemoveTagEffect,
  getFakeArrowIconClass,
  getPanels,
  getSingleContent,
  getMultipleContent,
} from './utils';

import {
  useConfig,
  useTNodeJSX,
  useDisabled,
  useReadonly,
  usePrefixClass,
  useCommonClassName,
  useEventForward,
} from '@tdesign/shared-hooks';
import { useCascaderContext } from './hooks';

export default defineComponent({
  name: 'TCascader',
  props,
  setup(props, { slots }) {
    const COMPONENT_NAME = usePrefixClass('cascader');
    const classPrefix = usePrefixClass();
    const { STATUS } = useCommonClassName();
    const overlayClassName = usePrefixClass('cascader__popup');
    const { globalConfig } = useConfig('cascader');
    const isDisabled = useDisabled() as ComputedRef<boolean>;
    const isReadonly = useReadonly();
    const renderTNodeJSX = useTNodeJSX();

    const selectInputRef = ref();
    const popupContentRef = computed(() => selectInputRef.value?.popupRef?.getOverlay() as HTMLElement);

    // 拿到全局状态的上下文
    const { cascaderContext, innerValue, isFilterable, getCascaderItems, handleKeyDown } = useCascaderContext(
      props,
      popupContentRef,
    );

    const displayValue = computed(() =>
      props.multiple ? getMultipleContent(cascaderContext.value) : getSingleContent(cascaderContext.value),
    );

    const panels = computed(() => getPanels(cascaderContext.value.treeNodes));

    const inputPlaceholder = computed(
      () =>
        (cascaderContext.value.visible && !props.multiple && getSingleContent(cascaderContext.value)) ||
        (props.placeholder ?? globalConfig.value.placeholder),
    );

    const renderSuffixIcon = () => {
      if (props.suffixIcon || slots.suffixIcon) {
        return renderTNodeJSX('suffixIcon');
      }

      const { visible } = cascaderContext.value;
      return (
        <FakeArrow
          overlayClassName={getFakeArrowIconClass(classPrefix.value, STATUS.value, cascaderContext.value)}
          isActive={visible}
        />
      );
    };

    const valueDisplayParams = computed(() => {
      const arrayValue = innerValue.value instanceof Array ? innerValue.value : [innerValue.value];
      const displayValue =
        props.multiple && props.minCollapsedNum ? arrayValue.slice(0, props.minCollapsedNum) : innerValue.value;
      const options = getCascaderItems(arrayValue);
      return {
        value: innerValue.value,
        selectedOptions: options,
        onClose: (index: number) => {
          handleRemoveTagEffect(cascaderContext.value, index, props.onRemove);
        },
        displayValue,
      };
    });

    const renderValueDisplay = () => {
      return renderTNodeJSX('valueDisplay', {
        params: valueDisplayParams.value,
      });
    };

    const renderLabel = () => {
      const label = renderTNodeJSX('label');
      if (props.multiple) return label;
      if (!label) return null;
      return <div class={`${classPrefix.value}-tag-input__prefix`}>{label}</div>;
    };

    const cascaderClassNames = computed(() => [
      COMPONENT_NAME.value,
      props.multiple ? `${COMPONENT_NAME.value}--multiple` : `${COMPONENT_NAME.value}--single`,
    ]);

    return () => {
      const { setVisible, visible, inputVal, setInputVal } = cascaderContext.value;

      const selectInputEvents = useEventForward(props.selectInputProps as TdSelectInputProps, {
        onTagChange: (val: CascaderValue, ctx) => {
          // 按 enter 键不处理
          if (ctx.trigger === 'enter') return;
          handleRemoveTagEffect(cascaderContext.value, ctx.index, props.onRemove);
        },
        onInputChange: (value) => {
          if (!isFilterable.value) return;
          setInputVal(`${value}`);
        },
        onEnter: (_value, { e }) => {
          // Input 的回车只派发 onEnter，方向键走 inputProps.onKeydown
          if (!isDisabled.value && !isReadonly.value && cascaderContext.value.visible) {
            handleKeyDown(e as KeyboardEvent);
          }
        },
        onPopupVisibleChange: (val: boolean, context) => {
          if (isDisabled.value) return;
          setVisible(val, context);
        },
        onBlur: (val, context) => {
          props.onBlur?.({
            value: cascaderContext.value.value,
            inputValue: context.inputValue || '',
            e: context.e as FocusEvent,
          });
        },
        onFocus: (val, context) => {
          props.onFocus?.({
            value: cascaderContext.value.value,
            e: context.e,
          });
        },
        onClear: () => {
          closeIconClickEffect(cascaderContext.value);
        },
      });

      return (
        <SelectInput
          ref={selectInputRef}
          class={cascaderClassNames.value}
          value={displayValue.value}
          inputValue={visible ? inputVal : ''}
          popupVisible={visible}
          keys={props.keys}
          allowInput={isFilterable.value}
          min-collapsed-num={props.minCollapsedNum}
          collapsed-items={props.collapsedItems}
          readonly={isReadonly.value}
          disabled={isDisabled.value}
          clearable={props.clearable}
          placeholder={inputPlaceholder.value}
          multiple={props.multiple}
          loading={props.loading}
          status={props.status}
          tips={props.tips}
          borderless={props.borderless}
          label={renderLabel}
          valueDisplay={renderValueDisplay}
          prefixIcon={props.prefixIcon}
          suffix={props.suffix}
          suffixIcon={() => renderSuffixIcon()}
          popupProps={{
            ...(props.popupProps as TdCascaderProps['popupProps']),
            overlayInnerStyle: panels.value.length && !props.loading ? { width: 'auto' } : undefined,
            overlayClassName: [
              overlayClassName.value,
              (props.popupProps as TdCascaderProps['popupProps'])?.overlayClassName,
            ],
          }}
          inputProps={{
            size: props.size,
            ...(props.inputProps as TdCascaderProps['inputProps']),
            onKeydown: (_value, { e }) => handleKeyDown(e),
          }}
          tagInputProps={{
            size: props.size,
            ...(props.tagInputProps as TdCascaderProps['tagInputProps']),
          }}
          tagProps={{ ...(props.tagProps as TdCascaderProps['tagProps']) }}
          v-slots={{
            label: slots.label,
            suffix: slots.suffix,
            prefixIcon: slots.prefixIcon,
            panel: () => (
              <>
                {renderTNodeJSX('panelTopContent')}
                <TCascaderSubPanel
                  option={props.option}
                  options={props.options}
                  empty={props.empty}
                  trigger={props.trigger}
                  loading={props.loading}
                  loadingText={props.loadingText}
                  cascaderContext={cascaderContext.value}
                  v-slots={{
                    option: slots.option,
                    empty: slots.empty,
                    loadingText: slots.loadingText,
                    columnHeader: slots.columnHeader,
                    columnFooter: slots.columnFooter,
                  }}
                />
                {renderTNodeJSX('panelBottomContent')}
              </>
            ),
            collapsedItems: slots.collapsedItems,
          }}
          {...selectInputEvents.value}
        />
      );
    };
  },
});
