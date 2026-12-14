/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/button/_example/base.vue';
import blockVue from '@/button/_example/block.vue';
import ghostVue from '@/button/_example/ghost.vue';
import groupVue from '@/button/_example/group.vue';
import iconVue from '@/button/_example/icon.vue';
import mobileVue from '@/button/_example/mobile.vue';
import shapeVue from '@/button/_example/shape.vue';
import sizeVue from '@/button/_example/size.vue';
import statusVue from '@/button/_example/status.vue';
import themeVue from '@/button/_example/theme.vue';

const mapper = {
  baseVue,
  blockVue,
  ghostVue,
  groupVue,
  iconVue,
  mobileVue,
  shapeVue,
  sizeVue,
  statusVue,
  themeVue,
};

describe('Button', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Button ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
