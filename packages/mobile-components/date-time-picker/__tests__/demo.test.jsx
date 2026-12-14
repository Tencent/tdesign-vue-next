/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import dateAllVue from '../_example/date-all.vue';
import hourMinuteSecondVue from '../_example/hour-minute-second.vue';
import hourMinuteVue from '../_example/hour-minute.vue';
import mobileVue from '../_example/mobile.vue';
import showWeekVue from '../_example/show-week.vue';
import stepsVue from '../_example/steps.vue';
import withTitleVue from '../_example/with-title.vue';
import withoutTitleVue from '../_example/without-title.vue';
import yearMonthDateVue from '../_example/year-month-date.vue';
import yearMonthVue from '../_example/year-month.vue';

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
