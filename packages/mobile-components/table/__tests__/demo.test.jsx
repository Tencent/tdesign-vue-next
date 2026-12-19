/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '@/table/_example/base.vue';
import borderedVue from '@/table/_example/bordered.vue';
import customRowStyleVue from '@/table/_example/custom-row-style.vue';
import mobileVue from '@/table/_example/mobile.vue';
import rowspanColspanVue from '@/table/_example/rowspan-colspan.vue';
import scrollVue from '@/table/_example/scroll.vue';
import stripeVue from '@/table/_example/stripe.vue';
import dragSortVue from '@/table/_example/drag-sort.vue';
import loadingVue from '@/table/_example/loading.vue';
import selectVue from '@/table/_example/select.vue';
import filterSortVue from '@/table/_example/filter-sort.vue';

MockDate.set('2020-12-28');

const mapper = {
  baseVue,
  borderedVue,
  customRowStyleVue,
  mobileVue,
  rowspanColspanVue,
  scrollVue,
  stripeVue,
  dragSortVue,
  loadingVue,
  selectVue,
  filterSortVue,
};

describe('Table', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Table ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
