import { ComponentPublicInstance, InjectionKey, Ref } from 'vue';
import type { TdStepsProps } from '../type';

export interface StepsState {
  children: ComponentPublicInstance[];
}

export type StepsInjectionContext = Omit<TdStepsProps, 'current'> & {
  state: StepsState;
  current: Ref<TdStepsProps['current']>;
  relation: (child: ComponentPublicInstance) => void;
  removeRelation: (child: ComponentPublicInstance) => void;
  onClickItem: (cur: TdStepsProps['current'], prev: TdStepsProps['current'], e: MouseEvent) => void;
};

export const stepsInjectionKey: InjectionKey<StepsInjectionContext> = Symbol('StepsProvide');
