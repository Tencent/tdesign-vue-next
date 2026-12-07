/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import areaVue from '@/picker/_example/area.vue';
import baseVue from '@/picker/_example/base.vue';
import customHeightVue from '@/picker/_example/custom-height.vue';
import mobileVue from '@/picker/_example/mobile.vue';
import withTitleVue from '@/picker/_example/with-title.vue';

const mapper = {
  areaVue,
  baseVue,
  customHeightVue,
  mobileVue,
  withTitleVue,
};

describe('Picker', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Picker ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
