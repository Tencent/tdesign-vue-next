/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/layout/_example/base.vue';
import mobileVue from '@/layout/_example/mobile.vue';
import offsetVue from '@/layout/_example/offset.vue';

const mapper = {
  baseVue,
  mobileVue,
  offsetVue,
};

describe('Layout', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Layout ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
