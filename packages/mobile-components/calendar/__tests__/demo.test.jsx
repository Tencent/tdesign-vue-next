/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '@/calendar/_example/base.vue';
import customTextSingleVue from '@/calendar/_example/custom-text-single.vue';
import customTextVue from '@/calendar/_example/custom-text.vue';
import disabledVue from '@/calendar/_example/disabled.vue';
import localTextVue from '@/calendar/_example/local-text.vue';
import mobileVue from '@/calendar/_example/mobile.vue';
import multipleVue from '@/calendar/_example/multiple.vue';
import rangeVue from '@/calendar/_example/range.vue';
import switchModeVue from '@/calendar/_example/switch-mode.vue';
import withoutPopupVue from '@/calendar/_example/without-popup.vue';

MockDate.set('2020-12-28');

const mapper = {
  baseVue,
  customTextSingleVue,
  customTextVue,
  disabledVue,
  localTextVue,
  mobileVue,
  multipleVue,
  rangeVue,
  switchModeVue,
  withoutPopupVue,
};

describe('Calendar', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Calendar ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
