/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import capsuleVue from '../_example/capsule.vue';
import disabledVue from '../_example/disabled.vue';
import labelVue from '../_example/label.vue';
import mobileVue from '../_example/mobile.vue';
import rangeVue from '../_example/range.vue';
import stepVue from '../_example/step.vue';
import verticalVue from '../_example/vertical.vue';

const mapper = {
  baseVue,
  capsuleVue,
  disabledVue,
  labelVue,
  mobileVue,
  rangeVue,
  stepVue,
  verticalVue,
};

describe('Slider', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Slider ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
