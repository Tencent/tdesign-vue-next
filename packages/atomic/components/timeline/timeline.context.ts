import type { TdTimelineRootContextBase } from '@tdesign/atomic-shared';
import type { Ref, ToRefs } from 'vue';
import { createContext } from 'reka-ui';

export interface TdTimelineRootContext extends ToRefs<TdTimelineRootContextBase> {
  itemIds: Ref<string[]>;
  registerItem: (id: string) => void;
  unregisterItem: (id: string) => void;
}

export const [injectTTimelineRootContext, provideTTimelineRootContext] =
  createContext<TdTimelineRootContext>('TTimelineRoot');
