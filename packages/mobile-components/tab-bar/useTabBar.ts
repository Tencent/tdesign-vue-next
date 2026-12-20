import { getCurrentInstance, Ref } from 'vue';
import type { TdTabBarItemProps } from './type';

export const initName = (defaultIndex: Ref<number>): number | string => {
  const index = defaultIndex;
  const instance = getCurrentInstance();
  if (typeof instance?.props?.value !== 'undefined') {
    return instance?.props?.value as TdTabBarItemProps['value'];
  }
  index.value += 1;
  return index.value;
};
