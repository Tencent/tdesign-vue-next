/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import cardVue from '../_example/card.vue';
import controlVue from '../_example/control.vue';
import currentVue from '../_example/current.vue';
import customVue from '../_example/custom.vue';
import fractionVue from '../_example/fraction.vue';
import mobileVue from '../_example/mobile.vue';
import outsideVue from '../_example/outside.vue';
import verticalVue from '../_example/vertical.vue';

const mapper = {
  baseVue,
  cardVue,
  controlVue,
  currentVue,
  customVue,
  fractionVue,
  mobileVue,
  outsideVue,
  verticalVue,
};

describe('Swiper', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Swiper ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
