import { ExtractPropTypes, InjectionKey } from 'vue';
import type calendarProps from '../props';

export type CalendarTemplateProps = ExtractPropTypes<typeof calendarProps>;

export const calendarTemplatePropsInjectionKey: InjectionKey<CalendarTemplateProps> = Symbol('CalendarTemplateProps');
