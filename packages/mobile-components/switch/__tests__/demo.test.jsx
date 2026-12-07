/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '@/switch/_example/base.vue';
import colorVue from '@/switch/_example/color.vue';
import labelVue from '@/switch/_example/label.vue';
import mobileVue from '@/switch/_example/mobile.vue';
import sizeVue from '@/switch/_example/size.vue';
import statusVue from '@/switch/_example/status.vue';

const mapper = {
  baseVue,
  colorVue,
  labelVue,
  mobileVue,
  sizeVue,
  statusVue,
};

describe('Switch', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Switch ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
