import { ComputedRef, InjectionKey, Ref } from 'vue';

export interface SwiperItemInstance {
  uid: number;
  proxy: any;
  calcTranslateStyle: (index: number, activeIndex: number) => void;
}

export interface SwiperInjectionContext {
  loop: boolean;
  root: Ref<any>;
  items: Ref<SwiperItemInstance[]>;
  isVertical: ComputedRef<boolean>;
  addChild: (item: SwiperItemInstance) => void;
  removeChild: (uid: number) => void;
  setContainerHeight: (height: number | string) => void;
  moveDirection: Ref<number>;
}

export const swiperInjectionKey: InjectionKey<SwiperInjectionContext> = Symbol('SwiperProvide');
