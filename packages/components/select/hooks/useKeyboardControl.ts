import { ref, watch, computed, ComputedRef, Ref } from 'vue';
import { useKeyboardNavigation, usePrefixClass, KeyboardNavigationState } from '@tdesign/shared-hooks';

import { getNewMultipleValue } from '../utils';

import type { SelectOption, TdOptionProps, SelectValue } from '../type';
import type { ChangeHandler } from '@tdesign/shared-hooks';
import type { PopupVisibleChangeContext } from '../../popup';

export type useKeyboardControlType = {
  displayOptions: ComputedRef<SelectOption[]>;
  optionsList: ComputedRef<TdOptionProps[]>;
  innerPopupVisible: Ref<boolean>;
  setInnerPopupVisible: ChangeHandler<boolean, [context: PopupVisibleChangeContext]>;
  selectPanelRef: Ref<{ isVirtual: boolean; innerRef: HTMLDivElement }>;
  isFilterable: ComputedRef<boolean>;
  isRemoteSearch: ComputedRef<boolean>;
  getSelectedOptions: (selectValue?: SelectValue[] | SelectValue) => TdOptionProps[];
  setInnerValue: Function;
  onCheckAllChange: Function;
  isCheckAll: ComputedRef<boolean>;
  innerValue: Ref<SelectValue[]>;
  popupContentRef: ComputedRef<HTMLElement>;
  multiple: boolean;
  max: number;
};

// 统一处理键盘控制的hooks
export function useKeyboardControl({
  displayOptions,
  optionsList,
  innerPopupVisible,
  setInnerPopupVisible,
  selectPanelRef,
  isFilterable,
  isRemoteSearch,
  getSelectedOptions,
  setInnerValue,
  onCheckAllChange,
  innerValue,
  popupContentRef,
  multiple,
  max,
  isCheckAll,
}: useKeyboardControlType) {
  const hoverIndex = ref(-1);
  const filteredOptions = ref([]); // 处理普通场景选项过滤键盘选中的问题
  const virtualFilteredOptions = ref([]); // 处理虚拟滚动下选项过滤通过键盘选择的问题
  const classPrefix = usePrefixClass();

  const active = computed<KeyboardNavigationState | null>({
    get: () => (hoverIndex.value >= 0 ? { column: 0, index: hoverIndex.value } : null),
    set: (state) => {
      hoverIndex.value = state?.index ?? -1;
    },
  });

  const { handleKeyDown } = useKeyboardNavigation<SelectOption>({
    visible: innerPopupVisible,
    active,
    getNodes: () => displayOptions.value,
    isDisabled: (node) => Boolean((node as TdOptionProps).disabled),
    onActivate: (_node, state, e) => {
      if (!state) return;
      const index = state.index;

      let finalOptions =
        selectPanelRef.value.isVirtual && isFilterable.value && virtualFilteredOptions.value.length
          ? virtualFilteredOptions.value
          : isRemoteSearch.value
          ? optionsList.value
          : filteredOptions.value;

      if (!finalOptions.length) finalOptions = optionsList.value;
      if (!innerPopupVisible.value) {
        setInnerPopupVisible(true, { e });
        return;
      }

      const highlighted = finalOptions[index];
      if (!highlighted || highlighted.disabled) return;

      if (!multiple) {
        const selectedOptions = getSelectedOptions(highlighted.value);
        setInnerValue(highlighted.value, {
          option: selectedOptions?.[0],
          selectedOptions: getSelectedOptions(highlighted.value),
          trigger: 'check',
          e,
        });
        setInnerPopupVisible(false, { e });
      } else {
        if (highlighted.checkAll) {
          onCheckAllChange(!isCheckAll.value);
          return;
        }

        const optionValue = highlighted.value;

        if (!optionValue) return;
        const newValue = getNewMultipleValue(innerValue.value, optionValue);

        if (max > 0 && newValue.value.length > max) return; // 如果已选达到最大值 则不处理
        const selectedOptions = getSelectedOptions(newValue.value);
        setInnerValue(newValue.value, {
          option: selectedOptions.find((v) => v.value == optionValue),
          selectedOptions,
          trigger: newValue.isCheck ? 'check' : 'uncheck',
          e,
        });
        filteredOptions.value = [];
      }
    },
    onEscape: (e) => {
      setInnerPopupVisible(false, { e });
    },
    scrollActive: (state) => {
      const optionHeight = selectPanelRef.value?.innerRef?.querySelector(
        `.${classPrefix.value}-select-option`,
      )?.clientHeight;

      // popup 内容可能尚未渲染（如首次通过键盘打开下拉列表），此时无需滚动，避免访问 undefined 报错
      if (!popupContentRef.value || !optionHeight) return;

      popupContentRef.value.scrollTo({
        top: optionHeight * state.index,
        behavior: 'smooth',
      });
    },
  });

  watch(innerPopupVisible, (value) => {
    if (value) {
      // 展开重新恢复初始值，hoverIndex 由共用 hook 重置
      virtualFilteredOptions.value = [];
      filteredOptions.value = [];
    }
  });

  return {
    hoverIndex,
    handleKeyDown,
    virtualFilteredOptions,
    filteredOptions,
  };
}
