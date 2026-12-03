/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/radio/_example/base.vue';
import cardVue from '@/radio/_example/card.vue';
import customVue from '@/radio/_example/custom.vue';
import horizontalVue from '@/radio/_example/horizontal.vue';
import iconVue from '@/radio/_example/icon.vue';
import mobileVue from '@/radio/_example/mobile.vue';
import placementVue from '@/radio/_example/placement.vue';
import statusVue from '@/radio/_example/status.vue';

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
