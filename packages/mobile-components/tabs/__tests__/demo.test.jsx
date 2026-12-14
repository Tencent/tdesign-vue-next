/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgeVue from '../_example/badge.vue';
import contentVue from '../_example/content.vue';
import evenlyVue from '../_example/evenly.vue';
import iconVue from '../_example/icon.vue';
import isometricVue from '../_example/isometric.vue';
import mobileVue from '../_example/mobile.vue';
import sizeVue from '../_example/size.vue';
import statusVue from '../_example/status.vue';
import themeVue from '../_example/theme.vue';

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
