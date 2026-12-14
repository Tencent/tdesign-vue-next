/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgeVue from '../_example/badge.vue';
import baseVue from '../_example/base.vue';
import borderedVue from '../_example/bordered.vue';
import cardVue from '../_example/card.vue';
import descVue from '../_example/desc.vue';
import iconVue from '../_example/icon.vue';
import mobileVue from '../_example/mobile.vue';
import multipleVue from '../_example/multiple.vue';
import scrollVue from '../_example/scroll.vue';

const mapper = {
  badgeVue,
  baseVue,
  borderedVue,
  cardVue,
  descVue,
  iconVue,
  mobileVue,
  multipleVue,
  scrollVue,
};

describe('Grid', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Grid ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
