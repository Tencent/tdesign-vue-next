/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import customVue from '../_example/custom.vue';
import customizationVue from '../_example/customization.vue';
import eventVue from '../_example/event.vue';
import iconDemoVue from '../_example/icon-demo.vue';
import mobileVue from '../_example/mobile.vue';
import scrollingVue from '../_example/scrolling.vue';
import suffixIconVue from '../_example/suffix-icon.vue';
import themeVue from '../_example/theme.vue';

const mapper = {
  baseVue,
  customVue,
  customizationVue,
  eventVue,
  iconDemoVue,
  mobileVue,
  scrollingVue,
  suffixIconVue,
  themeVue,
};

describe('NoticeBar', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`NoticeBar ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
