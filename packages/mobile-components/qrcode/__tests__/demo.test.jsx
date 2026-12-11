/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import baseVue from '../_example/base.vue';
import borderlessVue from '../_example/borderless.vue';
import colorVue from '../_example/color.vue';
import downloadVue from '../_example/download.vue';
import iconVue from '../_example/icon.vue';
import levelVue from '../_example/level.vue';
import mobileVue from '../_example/mobile.vue';
import sizeVue from '../_example/size.vue';
import statusRenderVue from '../_example/status-render.vue';
import statusVue from '../_example/status.vue';
import typeVue from '../_example/type.vue';

const mapper = {
  baseVue,
  borderlessVue,
  colorVue,
  downloadVue,
  iconVue,
  levelVue,
  mobileVue,
  sizeVue,
  statusRenderVue,
  statusVue,
  typeVue,
};

describe('Qrcode', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Qrcode ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
