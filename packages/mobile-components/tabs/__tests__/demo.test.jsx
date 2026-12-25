/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgeVue from '@/tabs/_example/badge.vue';
import contentVue from '@/tabs/_example/content.vue';
import evenlyVue from '@/tabs/_example/evenly.vue';
import iconVue from '@/tabs/_example/icon.vue';
import isometricVue from '@/tabs/_example/isometric.vue';
import mobileVue from '@/tabs/_example/mobile.vue';
import sizeVue from '@/tabs/_example/size.vue';
import statusVue from '@/tabs/_example/status.vue';
import themeVue from '@/tabs/_example/theme.vue';

// scrollTo isn't implemented in JSDOM，see: https://github.com/vuejs/vue-test-utils/issues/319
Element.prototype.scrollTo = () => {};

const mapper = {
  badgeVue,
  contentVue,
  evenlyVue,
  iconVue,
  isometricVue,
  mobileVue,
  sizeVue,
  statusVue,
  themeVue,
};

describe('Tabs', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Tabs ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
