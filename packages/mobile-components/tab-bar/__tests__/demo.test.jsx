/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgePropsVue from '../_example/badge-props.vue';
import baseVue from '../_example/base.vue';
import customVue from '../_example/custom.vue';
import mobileVue from '../_example/mobile.vue';
import pureIconVue from '../_example/pure-icon.vue';
import roundVue from '../_example/round.vue';
import textSpreadVue from '../_example/text-spread.vue';
import textVue from '../_example/text.vue';

const mapper = {
  badgePropsVue,
  baseVue,
  customVue,
  mobileVue,
  pureIconVue,
  roundVue,
  textSpreadVue,
  textVue,
};

describe('TabBar', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`TabBar ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
