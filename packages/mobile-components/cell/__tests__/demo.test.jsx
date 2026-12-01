/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import groupVue from '@/cell/_example/group.vue';
import mobileVue from '@/cell/_example/mobile.vue';
import multipleVue from '@/cell/_example/multiple.vue';
import singleVue from '@/cell/_example/single.vue';

const mapper = {
  groupVue,
  mobileVue,
  multipleVue,
  singleVue,
};

describe('Cell', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Cell ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
