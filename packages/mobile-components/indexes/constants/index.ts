import { ComponentPublicInstance, InjectionKey } from 'vue';

export interface IndexesInjectionContext {
  relation: (child: ComponentPublicInstance) => void;
  unRelation: (child: ComponentPublicInstance) => void;
}

export const indexesInjectionKey: InjectionKey<IndexesInjectionContext> = Symbol('IndexesProvide');
