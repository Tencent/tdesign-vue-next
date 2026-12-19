/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/back-top/_example/base.vue';
import halfRoundVue from '@/back-top/_example/half-round.vue';
import mobileVue from '@/back-top/_example/mobile.vue';

const mapper = {
  baseVue,
  halfRoundVue,
  mobileVue,
};

describe('BackTop', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`BackTop ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
