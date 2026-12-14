/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import accordionVue from '../_example/accordion.vue';
import actionVue from '../_example/action.vue';
import baseVue from '../_example/base.vue';
import cardVue from '../_example/card.vue';
import mobileVue from '../_example/mobile.vue';
import placementVue from '../_example/placement.vue';

const mapper = {
  accordionVue,
  actionVue,
  baseVue,
  cardVue,
  mobileVue,
  placementVue,
};

describe('Collapse', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Collapse ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
