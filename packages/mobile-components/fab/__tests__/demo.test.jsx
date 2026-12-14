/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import advanceVue from '../_example/advance.vue';
import baseVue from '../_example/base.vue';
import collapsibleVue from '../_example/collapsible.vue';
import draggableVue from '../_example/draggable.vue';
import mobileVue from '../_example/mobile.vue';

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
