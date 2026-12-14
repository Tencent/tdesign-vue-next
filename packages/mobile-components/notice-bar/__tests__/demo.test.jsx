/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/notice-bar/_example/base.vue';
import customVue from '@/notice-bar/_example/custom.vue';
import customizationVue from '@/notice-bar/_example/customization.vue';
import eventVue from '@/notice-bar/_example/event.vue';
import iconDemoVue from '@/notice-bar/_example/icon-demo.vue';
import mobileVue from '@/notice-bar/_example/mobile.vue';
import scrollingVue from '@/notice-bar/_example/scrolling.vue';
import suffixIconVue from '@/notice-bar/_example/suffix-icon.vue';
import themeVue from '@/notice-bar/_example/theme.vue';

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
