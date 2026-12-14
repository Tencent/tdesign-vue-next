/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import checkStrictlyVue from '../_example/check-strictly.vue';
import keysVue from '../_example/keys.vue';
import lazyVue from '../_example/lazy.vue';
import mobileVue from '../_example/mobile.vue';
import themeTabVue from '../_example/theme-tab.vue';
import withTitleVue from '../_example/with-title.vue';
import withValueVue from '../_example/with-value.vue';

const mapper = {
  baseVue,
  checkStrictlyVue,
  keysVue,
  lazyVue,
  mobileVue,
  themeTabVue,
  withTitleVue,
  withValueVue,
};

describe('Cascader', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Cascader ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
