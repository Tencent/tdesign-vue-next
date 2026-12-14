/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import footerVue from '../_example/footer.vue';
import iconVue from '../_example/icon.vue';
import mobileVue from '../_example/mobile.vue';
import pluginVue from '../_example/plugin.vue';
import titleVue from '../_example/title.vue';

const mapper = {
  baseVue,
  footerVue,
  iconVue,
  mobileVue,
  pluginVue,
  titleVue,
};

describe('Drawer', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Drawer ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
