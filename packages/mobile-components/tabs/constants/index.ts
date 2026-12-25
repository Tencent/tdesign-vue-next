import { InjectionKey, Ref } from 'vue';
import type { TabValue } from '../type';

export type TabsCurrentValue = Readonly<Ref<TabValue>>;

export const tabsCurrentValueInjectionKey: InjectionKey<TabsCurrentValue> = Symbol('TabsCurrentValueProvide');
