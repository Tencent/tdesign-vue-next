import { ComponentPublicInstance, InjectionKey, Ref } from 'vue';
import type { TdSideBarProps } from '../type';

export type SideBarInjectionContext = TdSideBarProps & {
  children: Ref<ComponentPublicInstance[]>;
  currentValue: Ref<TdSideBarProps['value']>;
  relation: (child: ComponentPublicInstance) => void;
  removeRelation: (child: ComponentPublicInstance) => void;
  onClickItem: (cur: string | number, label: string) => void;
};

export const sideBarInjectionKey: InjectionKey<SideBarInjectionContext> = Symbol('SideBarProvide');
