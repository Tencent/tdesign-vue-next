import { InjectionKey, ToRefs } from 'vue';
import type { TdTabBarProps } from '../type';
import type { Ref } from 'vue';

export type TabBarInjectionContext = ToRefs<TdTabBarProps> & {
  defaultIndex: Ref<number>;
  activeValue: Ref<TdTabBarProps['value']>;
  itemCount: Ref<number>;
  updateChild: (currentValue: TdTabBarProps['value']) => void;
};
export const tabBarInjectionKey: InjectionKey<TabBarInjectionContext> = Symbol('TabBarProvide');
