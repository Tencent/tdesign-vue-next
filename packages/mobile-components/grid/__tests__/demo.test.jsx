/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgeVue from '@/grid/_example/badge.vue';
import baseVue from '@/grid/_example/base.vue';
import borderedVue from '@/grid/_example/bordered.vue';
import cardVue from '@/grid/_example/card.vue';
import descVue from '@/grid/_example/desc.vue';
import iconVue from '@/grid/_example/icon.vue';
import itemWidthVue from '@/grid/_example/item-width.vue';
import mobileVue from '@/grid/_example/mobile.vue';
import multipleVue from '@/grid/_example/multiple.vue';
import scrollVue from '@/grid/_example/scroll.vue';

const mapper = {
  badgeVue,
  baseVue,
  borderedVue,
  cardVue,
  descVue,
  iconVue,
  itemWidthVue,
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
