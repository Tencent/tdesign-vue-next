/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import confirmVue from '@/dialog/_example/confirm.vue';
import feedbackVue from '@/dialog/_example/feedback.vue';
import imageDialogVue from '@/dialog/_example/image-dialog.vue';
import inputVue from '@/dialog/_example/input.vue';
import mobileVue from '@/dialog/_example/mobile.vue';
import multiStateVue from '@/dialog/_example/multi-state.vue';
import pluginVue from '@/dialog/_example/plugin.vue';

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
