/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/cascader/_example/base.vue';
import checkStrictlyVue from '@/cascader/_example/check-strictly.vue';
import keysVue from '@/cascader/_example/keys.vue';
import lazyVue from '@/cascader/_example/lazy.vue';
import mobileVue from '@/cascader/_example/mobile.vue';
import themeTabVue from '@/cascader/_example/theme-tab.vue';
import withTitleVue from '@/cascader/_example/with-title.vue';
import withValueVue from '@/cascader/_example/with-value.vue';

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
