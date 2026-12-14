/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import errTipVue from '../_example/err-tip.vue';
import mobileVue from '../_example/mobile.vue';
import pullRefreshVue from '../_example/pull-refresh.vue';

const mapper = {
  baseVue,
  errTipVue,
  mobileVue,
  pullRefreshVue,
};

describe('List', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`List ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
