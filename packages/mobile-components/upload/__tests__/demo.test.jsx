/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import customVue from '../_example/custom.vue';
import mobileVue from '../_example/mobile.vue';
import multipleVue from '../_example/multiple.vue';
import statusVue from '../_example/status.vue';
import themeVue from '../_example/theme.vue';

const mapper = {
  baseVue,
  customVue,
  mobileVue,
  multipleVue,
  statusVue,
  themeVue,
};

describe('Upload', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Upload ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
