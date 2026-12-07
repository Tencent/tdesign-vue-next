/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/watermark/_example/base.vue';
import grayVue from '@/watermark/_example/gray.vue';
import imageVue from '@/watermark/_example/image.vue';
import layoutVue from '@/watermark/_example/layout.vue';
import mobileVue from '@/watermark/_example/mobile.vue';
import movingImageVue from '@/watermark/_example/moving-image.vue';
import movingTextVue from '@/watermark/_example/moving-text.vue';
import multiLineVue from '@/watermark/_example/multi-line.vue';
import multiLineGrayVue from '@/watermark/_example/multi-line-gray.vue';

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
