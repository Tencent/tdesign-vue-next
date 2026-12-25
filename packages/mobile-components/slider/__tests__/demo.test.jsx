/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/slider/_example/base.vue';
import capsuleVue from '@/slider/_example/capsule.vue';
import disabledVue from '@/slider/_example/disabled.vue';
import labelVue from '@/slider/_example/label.vue';
import mobileVue from '@/slider/_example/mobile.vue';
import rangeVue from '@/slider/_example/range.vue';
import stepVue from '@/slider/_example/step.vue';
import verticalVue from '@/slider/_example/vertical.vue';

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
