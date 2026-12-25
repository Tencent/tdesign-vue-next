/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import MockDate from 'mockdate';

import baseVue from '@/form/_example/base.vue';
import colonVue from '@/form/_example/colon.vue';
import contentAlignVue from '@/form/_example/content-align.vue';
import helpVue from '@/form/_example/help.vue';
import labelAlignVue from '@/form/_example/label-align.vue';
import labelWidthVue from '@/form/_example/label-width.vue';
import mobileVue from '@/form/_example/mobile.vue';
import requiredMarkVue from '@/form/_example/required-mark.vue';
import rulesVue from '@/form/_example/rules.vue';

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
