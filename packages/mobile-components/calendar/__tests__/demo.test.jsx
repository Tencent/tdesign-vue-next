/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '../_example/base.vue';
import customTextSingleVue from '../_example/custom-text-single.vue';
import customTextVue from '../_example/custom-text.vue';
import disabledVue from '../_example/disabled.vue';
import localTextVue from '../_example/local-text.vue';
import mobileVue from '../_example/mobile.vue';
import multipleVue from '../_example/multiple.vue';
import rangeVue from '../_example/range.vue';
import switchModeVue from '../_example/switch-mode.vue';
import withoutPopupVue from '../_example/without-popup.vue';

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
