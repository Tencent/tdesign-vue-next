import { InjectionKey, Ref } from 'vue';
import type { RadioValue, TdRadioGroupProps } from '../type';

export type RadioGroupChangeHandler = (val: RadioValue, context: { e: Event; name?: string }) => void;

export const radioGroupPropsInjectionKey: InjectionKey<TdRadioGroupProps> = Symbol('RadioGroupPropsProvide');

export const radioGroupValueInjectionKey: InjectionKey<Ref<RadioValue>> = Symbol('RadioGroupValueProvide');

export const radioGroupChangeInjectionKey: InjectionKey<RadioGroupChangeHandler> = Symbol('RadioGroupChangeProvide');
