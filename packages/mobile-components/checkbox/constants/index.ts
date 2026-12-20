import { ComputedRef, InjectionKey, Ref, ToRefs } from 'vue';
import type { CheckboxGroupValue, TdCheckboxGroupProps, TdCheckboxProps } from '../type';

export type CheckboxGroupInjectionContext = ToRefs<TdCheckboxGroupProps> & {
  innerValue: Ref<CheckboxGroupValue>;
  checkAllStatus: ComputedRef<string>;
  checkedSet: ComputedRef<Set<any>>;
  maxExceeded: ComputedRef<boolean>;
  onCheckedChange: (p: { checked: boolean; checkAll: boolean; e: Event; option: TdCheckboxProps }) => void;
};

export const checkboxGroupInjectionKey: InjectionKey<CheckboxGroupInjectionContext> = Symbol('CheckboxGroupProvide');
