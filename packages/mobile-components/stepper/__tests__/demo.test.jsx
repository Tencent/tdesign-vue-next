/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import minMaxVue from '../_example/min-max.vue';
import mobileVue from '../_example/mobile.vue';
import sizeVue from '../_example/size.vue';
import statusVue from '../_example/status.vue';
import themeVue from '../_example/theme.vue';

const mapper = {
  baseVue,
  minMaxVue,
  mobileVue,
  sizeVue,
  statusVue,
  themeVue,
};

describe('Stepper', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Stepper ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
