/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import grayVue from '../_example/gray.vue';
import imageVue from '../_example/image.vue';
import layoutVue from '../_example/layout.vue';
import mobileVue from '../_example/mobile.vue';
import movingImageVue from '../_example/moving-image.vue';
import movingTextVue from '../_example/moving-text.vue';
import multiLineVue from '../_example/multi-line.vue';
import multiLineGrayVue from '../_example/multi-line-gray.vue';

const mapper = {
  baseVue,
  grayVue,
  imageVue,
  layoutVue,
  mobileVue,
  movingImageVue,
  movingTextVue,
  multiLineVue,
  multiLineGrayVue,
};

describe('Watermark', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Watermark ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
