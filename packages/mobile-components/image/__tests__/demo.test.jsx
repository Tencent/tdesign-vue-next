/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/image/_example/base.vue';
import mobileVue from '@/image/_example/mobile.vue';
import positionVue from '@/image/_example/position.vue';
import shapeVue from '@/image/_example/shape.vue';
import statusVue from '@/image/_example/status.vue';

const mapper = {
  baseVue,
  mobileVue,
  positionVue,
  shapeVue,
  statusVue,
};

describe('Image', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Image ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
