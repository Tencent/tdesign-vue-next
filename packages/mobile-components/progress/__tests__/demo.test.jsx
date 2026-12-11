/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import circleVue from '../_example/circle.vue';
import lineVue from '../_example/line.vue';
import mobileVue from '../_example/mobile.vue';
import plumpVue from '../_example/plump.vue';

const mapper = {
  baseVue,
  circleVue,
  lineVue,
  mobileVue,
  plumpVue,
};

describe('Progress', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Progress ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
