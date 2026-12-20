import { InjectionKey, Ref } from 'vue';
import type { TdGridProps } from '../type';

export interface GridInjectionContext {
  column: Ref<TdGridProps['column']>;
  border: Ref<TdGridProps['border']>;
  align: Ref<TdGridProps['align']>;
  gutter: Ref<TdGridProps['gutter']>;
  hover: Ref<TdGridProps['hover']>;
}

export const gridInjectionKey: InjectionKey<GridInjectionContext> = Symbol('GridProvide');
