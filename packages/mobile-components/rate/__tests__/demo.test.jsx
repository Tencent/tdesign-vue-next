/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import actionVue from '@/rate/_example/action.vue';
import baseVue from '@/rate/_example/base.vue';
import colorVue from '@/rate/_example/color.vue';
import countVue from '@/rate/_example/count.vue';
import customVue from '@/rate/_example/custom.vue';
import mobileVue from '@/rate/_example/mobile.vue';
import placementVue from '@/rate/_example/placement.vue';
import showTextVue from '@/rate/_example/show-text.vue';
import sizeVue from '@/rate/_example/size.vue';
import specialVue from '@/rate/_example/special.vue';

const mapper = {
  actionVue,
  baseVue,
  colorVue,
  countVue,
  customVue,
  mobileVue,
  placementVue,
  showTextVue,
  sizeVue,
  specialVue,
};

describe('Rate', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Rate ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
