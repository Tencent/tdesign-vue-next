/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import advanceVue from '@/fab/_example/advance.vue';
import baseVue from '@/fab/_example/base.vue';
import collapsibleVue from '@/fab/_example/collapsible.vue';
import draggableVue from '@/fab/_example/draggable.vue';
import mobileVue from '@/fab/_example/mobile.vue';

const mapper = {
  advanceVue,
  baseVue,
  collapsibleVue,
  draggableVue,
  mobileVue,
};

describe('Fab', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Fab ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
