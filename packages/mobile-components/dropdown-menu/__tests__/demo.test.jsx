/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import customizedVue from '@/dropdown-menu/_example/customized.vue';
import directionVue from '@/dropdown-menu/_example/direction.vue';
import disabledVue from '@/dropdown-menu/_example/disabled.vue';
import mobileVue from '@/dropdown-menu/_example/mobile.vue';
import multipleVue from '@/dropdown-menu/_example/multiple.vue';
import singleVue from '@/dropdown-menu/_example/single.vue';

const mapper = {
  customizedVue,
  directionVue,
  disabledVue,
  mobileVue,
  multipleVue,
  singleVue,
};

describe('DropdownMenu', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`DropdownMenu ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
