/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '../_example/base.vue';
import colonVue from '../_example/colon.vue';
import contentAlignVue from '../_example/content-align.vue';
import helpVue from '../_example/help.vue';
import labelAlignVue from '../_example/label-align.vue';
import labelWidthVue from '../_example/label-width.vue';
import mobileVue from '../_example/mobile.vue';
import requiredMarkVue from '../_example/required-mark.vue';
import rulesVue from '../_example/rules.vue';

MockDate.set('2020-12-28');

const mapper = {
  baseVue,
  colonVue,
  contentAlignVue,
  helpVue,
  labelAlignVue,
  labelWidthVue,
  mobileVue,
  requiredMarkVue,
  rulesVue,
};

describe('Form', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Form ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
