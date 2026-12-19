/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import alignVue from '@/input/_example/align.vue';
import bannerVue from '@/input/_example/banner.vue';
import baseVue from '@/input/_example/base.vue';
import borderedVue from '@/input/_example/bordered.vue';
import customVue from '@/input/_example/custom.vue';
import labelVue from '@/input/_example/label.vue';
import layoutVue from '@/input/_example/layout.vue';
import maxLengthVue from '@/input/_example/maxlength.vue';
import mobileVue from '@/input/_example/mobile.vue';
import prefixVue from '@/input/_example/prefix.vue';
import specialVue from '@/input/_example/special.vue';
import statusVue from '@/input/_example/status.vue';
import suffixVue from '@/input/_example/suffix.vue';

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
