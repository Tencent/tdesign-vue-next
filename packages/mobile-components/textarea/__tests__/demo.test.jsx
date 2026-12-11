/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import autosizeVue from '../_example/autosize.vue';
import baseVue from '../_example/base.vue';
import cardVue from '../_example/card.vue';
import customVue from '../_example/custom.vue';
import disabledVue from '../_example/disabled.vue';
import labelVue from '../_example/label.vue';
import maxcharacterVue from '../_example/maxcharacter.vue';
import maxlengthVue from '../_example/maxlength.vue';
import mobileVue from '../_example/mobile.vue';

const mapper = {
  autosizeVue,
  baseVue,
  cardVue,
  customVue,
  disabledVue,
  labelVue,
  maxcharacterVue,
  maxlengthVue,
  mobileVue,
};

describe('Textarea', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Textarea ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
