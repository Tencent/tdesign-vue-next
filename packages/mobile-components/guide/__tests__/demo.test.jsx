/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/guide/_example/base.vue';
import customPopoverVue from '@/guide/_example/custom-popover.vue';
import dialogBodyVue from '@/guide/_example/dialog-body.vue';
import dialogVue from '@/guide/_example/dialog.vue';
import mobileVue from '@/guide/_example/mobile.vue';
import myPopoverVue from '@/guide/_example/my-popover.vue';
import noMaskVue from '@/guide/_example/no-mask.vue';
import popoverDialogVue from '@/guide/_example/popover-dialog.vue';

const mapper = {
  baseVue,
  customPopoverVue,
  dialogBodyVue,
  dialogVue,
  mobileVue,
  myPopoverVue,
  noMaskVue,
  popoverDialogVue,
};

describe('Guide', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Guide ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
