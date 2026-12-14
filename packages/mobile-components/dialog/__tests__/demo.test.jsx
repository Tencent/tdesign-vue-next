/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import confirmVue from '../_example/confirm.vue';
import feedbackVue from '../_example/feedback.vue';
import imageDialogVue from '../_example/image-dialog.vue';
import inputVue from '../_example/input.vue';
import mobileVue from '../_example/mobile.vue';
import multiStateVue from '../_example/multi-state.vue';
import pluginVue from '../_example/plugin.vue';

const mapper = {
  confirmVue,
  feedbackVue,
  imageDialogVue,
  inputVue,
  mobileVue,
  multiStateVue,
  pluginVue,
};

describe('Dialog', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Dialog ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
