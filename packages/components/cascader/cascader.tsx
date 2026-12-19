import { defineComponent, computed, ref, nextTick, ComputedRef } from 'vue';
import TCascaderSubPanel from './components/Panel';
import SelectInput from '../select-input';
import FakeArrow from '../common-components/fake-arrow';
import props from './props';

import { CascaderValue, TdSelectInputProps, TdCascaderProps, TreeNode, TreeNodeValue } from './types';
import {
  closeIconClickEffect,
  handleRemoveTagEffect,
  getFakeArrowIconClass,
  getPanels,
  getSingleContent,
  getMultipleContent,
  filterOptions,
  isFilterActive,
  expandClickEffect,
  valueChangeEffect,
} from './utils';

import {
  useConfig,
  useTNodeJSX,
  useDisabled,
  useReadonly,
  usePrefixClass,
  useCommonClassName,
  useEventForward,
  useKeyboardNavigation,
  KeyboardNavigationState,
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
    const {
      cascaderContext,
      statusContext,
      filterState,
      innerPopupVisible,
      innerValue,
      isFilterable,
      getCascaderItems,
    } = useCascaderContext(props);

    // 面板列头筛选与键盘导航共用同一份状态，确保高亮只落在可见节点上
    const getDisplayNodes = (column: number): TreeNode[] => {
      const { treeNodes, inputVal } = cascaderContext.value;
      // 搜索态下所有结果渲染在同一列，非搜索态按层级分列
      const nodes = inputVal ? treeNodes : getPanels(treeNodes)[column] || [];
      const filter = !inputVal && filterState.value?.filters?.[column];
      return filter && isFilterActive(filter) ? filterOptions(nodes, filter, column) : nodes;
    };

    const isDisabledNode = (node: TreeNode) => {
      const { multiple, value, max } = cascaderContext.value;
      return Boolean(node.disabled) || (multiple && (value as TreeNodeValue[]).length >= max && max !== 0);
    };

    const active = computed<KeyboardNavigationState | null>({
      get: () => statusContext.keyboardActive,
      set: (state) => {
        statusContext.keyboardActive = state;
      },
    });

    // 只展开，不在键盘导航中触发选中（与 click 的选中副作用解耦）
    const expandNode = (node: TreeNode) => {
      const ctx = cascaderContext.value;
      const expanded = node.setExpanded(true);
      if (!ctx.inputVal) {
        ctx.treeStore.replaceExpanded(expanded);
        ctx.setTreeNodes(ctx.treeStore.getNodes().filter((item: TreeNode) => item.visible));
      } else {
        ctx.treeStore.refreshNodes();
      }
      if (ctx.multiple && !ctx.isParentFilterable) ctx.setExpand(expanded);
    };

    const { handleKeyDown: navigate } = useKeyboardNavigation<TreeNode>({
      visible: innerPopupVisible,
      active,
      getNodes: (column) => getDisplayNodes(column),
      isDisabled: isDisabledNode,
      initialUpIndex: 'last',
      onActivate: (node) => {
        if (!node || isDisabledNode(node)) return;
        const ctx = cascaderContext.value;
        if (ctx.multiple) {
          valueChangeEffect(node, ctx);
        } else if (!node.isLeaf() && !ctx.checkStrictly) {
          expandNode(node);
        } else {
          expandClickEffect('click', 'click', node, ctx);
          active.value = null;
        }
      },
      onExpand: (node, state) => {
        if (
          !node ||
          !state ||
          cascaderContext.value.inputVal ||
          node.isLeaf() ||
          cascaderContext.value.isParentFilterable
        ) {
          return;
        }
        expandNode(node);
        const children = getDisplayNodes(state.column + 1);
        const index = children.findIndex((child) => !isDisabledNode(child));
        if (index >= 0) active.value = { column: state.column + 1, index };
      },
      onCollapse: (node, state) => {
        if (!state || state.column === 0 || cascaderContext.value.inputVal) return;
        const parentNodes = getDisplayNodes(state.column - 1);
        if (!parentNodes.length) return;
        const parent = node?.getParent();
        const parentIndex = parent ? parentNodes.findIndex((item) => item.value === parent.value) : -1;
        active.value = { column: state.column - 1, index: parentIndex >= 0 ? parentIndex : 0 };
      },
      onEscape: (e) => {
        cascaderContext.value.setVisible(false, { e });
        active.value = null;
      },
      scrollActive: async (state) => {
        await nextTick();
        const overlay = popupContentRef.value;
        if (!overlay) return;
        const menu = overlay.querySelectorAll(`.${classPrefix.value}-cascader__menu`)[state.column] as HTMLElement;
        const item = menu?.querySelectorAll(`.${classPrefix.value}-cascader__item`)[state.index] as HTMLElement;
        if (!menu || !item || !menu.scrollBy) return;
        const menuRect = menu.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top < menuRect.top) {
          menu.scrollBy({ top: itemRect.top - menuRect.top, behavior: 'smooth' });
        } else if (itemRect.bottom > menuRect.bottom) {
          menu.scrollBy({ top: itemRect.bottom - menuRect.bottom, behavior: 'smooth' });
        }
      },
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      // 面板未展开时回车只负责打开，不进入选中逻辑（此时也没有高亮项）
      if (!innerPopupVisible.value) {
        if (e.code === 'Enter' || e.key === 'Enter') cascaderContext.value.setVisible(true, { e });
        return;
      }
      navigate(e);
    };

    const handleKeyboardNavigation = (e: KeyboardEvent) => {
      if (isDisabled.value || (isReadonly.value && (e.code === 'Enter' || e.key === 'Enter'))) return;
      handleKeyDown(e);
    };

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
          onKeyboardNavigation={handleKeyboardNavigation}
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
          inputProps={{ size: props.size, ...(props.inputProps as TdCascaderProps['inputProps']) }}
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
