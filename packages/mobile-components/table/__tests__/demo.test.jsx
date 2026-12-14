/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '../_example/base.vue';
import borderedVue from '../_example/bordered.vue';
import customRowStyleVue from '../_example/custom-row-style.vue';
import mobileVue from '../_example/mobile.vue';
import rowspanColspanVue from '../_example/rowspan-colspan.vue';
import scrollVue from '../_example/scroll.vue';
import stripeVue from '../_example/stripe.vue';
import dragSortVue from '../_example/drag-sort.vue';
import loadingVue from '../_example/loading.vue';
import selectVue from '../_example/select.vue';
import filterSortVue from '../_example/filter-sort.vue';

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
