import { Ref } from 'vue';
import { TdCascaderProps, CascaderValue, CascaderChangeSource } from './type';
import { TdSelectInputProps } from '../select-input/type';
import TreeStore from '@tdesign/common-js/tree/tree-store';
import TreeNode from '@tdesign/common-js/tree/tree-node';
import { TreeNodeModel, TreeNodeValue, TypeTreeNodeData } from '@tdesign/common-js/tree/types';

export * from './type';
export interface CascaderContextType
  extends Pick<
    TdCascaderProps,
    | 'size'
    | 'disabled'
    | 'checkStrictly'
    | 'lazy'
    | 'multiple'
    | 'filterable'
    | 'filter'
    | 'clearable'
    | 'checkProps'
    | 'showAllLevels'
    | 'max'
    | 'value'
    | 'minCollapsedNum'
    | 'valueType'
    | 'valueMode'
    | 'reserveKeyword'
  > {
  treeStore: TreeStore;
  setValue: (val: CascaderValue, source: CascaderChangeSource, node?: TreeNodeModel) => void;
  visible: boolean;
  setVisible: TdSelectInputProps['onPopupVisibleChange'];
  treeNodes: TreeNode[];
  setTreeNodes: (val: CascaderValue) => void;
  inputVal: TdSelectInputProps['inputValue'];
  setInputVal: (val: TdSelectInputProps['inputValue']) => void;
  setExpand: (val: TreeNodeValue[]) => void;
  isParentFilterable: boolean;
  keyboardActive: CascaderActiveState | null;
  filterState: Ref<FilterState | null>;
}

export { TreeNode } from '@tdesign/common-js/tree/tree-node';
export type { TreeNodeValue } from '@tdesign/common-js/tree/types';
export type { TreeOptionData } from '@tdesign/common-js/common';
export type { TreeNodeModel } from '../tree';
export type { TdSelectInputProps } from '../select-input/type';

export type CascaderOption = TreeOptionData | TypeTreeNodeData;

export const EVENT_NAME_WITH_KEBAB = ['remove', 'blur', 'focus'];

export interface FilterState {
  filters: Record<number, string | ((node: CascaderOption, panelIndex: number) => boolean)>;
  maxLevel: number;
}

export interface CascaderActiveState {
  column: number;
  index: number;
}

export type FilterValue = string | ((node: CascaderOption, panelIndex: number) => boolean);
