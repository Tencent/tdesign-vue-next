/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import checkableVue from '@/tag/_example/checkable.vue';
import closableVue from '@/tag/_example/closable.vue';
import mobileVue from '@/tag/_example/mobile.vue';
import sizeVue from '@/tag/_example/size.vue';
import themeVue from '@/tag/_example/theme.vue';
import typeVue from '@/tag/_example/type.vue';

const mapper = {
  checkableVue,
  closableVue,
  mobileVue,
  sizeVue,
  themeVue,
  typeVue,
};

describe('Tag', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Tag ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
