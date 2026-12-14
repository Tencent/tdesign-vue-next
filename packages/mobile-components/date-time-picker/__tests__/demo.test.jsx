/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import dateAllVue from '@/date-time-picker/_example/date-all.vue';
import hourMinuteSecondVue from '@/date-time-picker/_example/hour-minute-second.vue';
import hourMinuteVue from '@/date-time-picker/_example/hour-minute.vue';
import mobileVue from '@/date-time-picker/_example/mobile.vue';
import showWeekVue from '@/date-time-picker/_example/show-week.vue';
import stepsVue from '@/date-time-picker/_example/steps.vue';
import withTitleVue from '@/date-time-picker/_example/with-title.vue';
import withoutTitleVue from '@/date-time-picker/_example/without-title.vue';
import yearMonthDateVue from '@/date-time-picker/_example/year-month-date.vue';
import yearMonthVue from '@/date-time-picker/_example/year-month.vue';

MockDate.set('2020-12-28');

const mapper = {
  dateAllVue,
  hourMinuteSecondVue,
  hourMinuteVue,
  mobileVue,
  showWeekVue,
  stepsVue,
  withTitleVue,
  withoutTitleVue,
  yearMonthDateVue,
  yearMonthVue,
};

describe('DateTimePicker', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`DateTimePicker ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
