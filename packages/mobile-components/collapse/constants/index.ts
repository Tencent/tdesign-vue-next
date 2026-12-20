import { ComputedRef, InjectionKey, Ref } from 'vue';
import type { useTNodeJSX } from '../../hooks/tnode';
import type { CollapseValue, TdCollapseProps } from '../type';

export interface CollapseProvide {
  activeValue: Ref<CollapseValue | undefined>;
  disabled: ComputedRef<boolean>;
  expandIcon: ComputedRef<TdCollapseProps['expandIcon']>;
  onPanelChange: (name: string | number, args: any) => void;
  defaultExpandAll: boolean;
}

export type CollapseRenderTNode = ReturnType<typeof useTNodeJSX>;

export const collapseInjectionKey: InjectionKey<CollapseProvide> = Symbol('CollapseProvide');

export const collapseRenderTNodeInjectionKey: InjectionKey<CollapseRenderTNode> = Symbol('CollapseRenderTNodeProvide');
