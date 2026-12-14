/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/link/_example/base.vue';
import linkSizeVue from '@/link/_example/link-size.vue';
import mobileVue from '@/link/_example/mobile.vue';
import prefixVue from '@/link/_example/prefix.vue';
import statusVue from '@/link/_example/status.vue';
import suffixVue from '@/link/_example/suffix.vue';
import themeVue from '@/link/_example/theme.vue';
import underlineVue from '@/link/_example/underline.vue';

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
