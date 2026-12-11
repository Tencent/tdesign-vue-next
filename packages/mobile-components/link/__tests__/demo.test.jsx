/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import linkSizeVue from '../_example/link-size.vue';
import mobileVue from '../_example/mobile.vue';
import prefixVue from '../_example/prefix.vue';
import statusVue from '../_example/status.vue';
import suffixVue from '../_example/suffix.vue';
import themeVue from '../_example/theme.vue';
import underlineVue from '../_example/underline.vue';

const mapper = {
  baseVue,
  linkSizeVue,
  mobileVue,
  prefixVue,
  statusVue,
  suffixVue,
  themeVue,
  underlineVue,
};

describe('Link', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Link ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
