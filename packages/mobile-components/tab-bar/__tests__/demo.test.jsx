/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import badgePropsVue from '@/tab-bar/_example/badge-props.vue';
import baseVue from '@/tab-bar/_example/base.vue';
import customVue from '@/tab-bar/_example/custom.vue';
import mobileVue from '@/tab-bar/_example/mobile.vue';
import pureIconVue from '@/tab-bar/_example/pure-icon.vue';
import roundVue from '@/tab-bar/_example/round.vue';
import textSpreadVue from '@/tab-bar/_example/text-spread.vue';
import textVue from '@/tab-bar/_example/text.vue';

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
