/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import cardVue from '../_example/card.vue';
import customVue from '../_example/custom.vue';
import horizontalVue from '../_example/horizontal.vue';
import iconVue from '../_example/icon.vue';
import mobileVue from '../_example/mobile.vue';
import placementVue from '../_example/placement.vue';
import statusVue from '../_example/status.vue';

const mapper = {
  baseVue,
  cardVue,
  customVue,
  horizontalVue,
  iconVue,
  mobileVue,
  placementVue,
  statusVue,
};

describe('Radio', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Radio ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
