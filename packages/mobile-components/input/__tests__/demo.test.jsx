/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import alignVue from '../_example/align.vue';
import bannerVue from '../_example/banner.vue';
import baseVue from '../_example/base.vue';
import borderedVue from '../_example/bordered.vue';
import customVue from '../_example/custom.vue';
import labelVue from '../_example/label.vue';
import layoutVue from '../_example/layout.vue';
import maxLengthVue from '../_example/maxlength.vue';
import mobileVue from '../_example/mobile.vue';
import prefixVue from '../_example/prefix.vue';
import specialVue from '../_example/special.vue';
import statusVue from '../_example/status.vue';
import suffixVue from '../_example/suffix.vue';

const mapper = {
  alignVue,
  bannerVue,
  baseVue,
  borderedVue,
  customVue,
  labelVue,
  layoutVue,
  maxLengthVue,
  mobileVue,
  prefixVue,
  specialVue,
  statusVue,
  suffixVue,
};

describe('Input', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Input ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
