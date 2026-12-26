import type { CSSProperties, Ref } from 'vue';
import { createContext } from 'reka-ui';

export interface TdDescriptionsContext {
  layout: Ref<'horizontal' | 'vertical'>;
  itemLayout: Ref<'horizontal' | 'vertical'>;
  bordered: Ref<boolean>;
  size: Ref<'small' | 'medium' | 'large'>;
  colon: Ref<boolean>;
  colonText: Ref<string>;
  column: Ref<number>;
  labelStyle: Ref<CSSProperties | undefined>;
  contentStyle: Ref<CSSProperties | undefined>;
}

export const [injectTDescriptionsContext, provideTDescriptionsContext] =
  createContext<TdDescriptionsContext>('TDescriptions');

const TRACKS_PER_ITEM = 2;
const LABEL_TRACKS_PER_ITEM = 1;

export function horizontalContentSpan(span: number, column: number): number {
  return Math.min(span * TRACKS_PER_ITEM - LABEL_TRACKS_PER_ITEM, column * TRACKS_PER_ITEM - LABEL_TRACKS_PER_ITEM);
}
