/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import customColorVue from '../_example/custom-color.vue';
import imgVue from '../_example/img.vue';
import leftTitleVue from '../_example/left-title.vue';
import mobileVue from '../_example/mobile.vue';
import searchVue from '../_example/search.vue';
import sizeVue from '../_example/size.vue';

const mapper = {
  baseVue,
  customColorVue,
  imgVue,
  leftTitleVue,
  mobileVue,
  searchVue,
  sizeVue,
};

describe('Navbar', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Navbar ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
