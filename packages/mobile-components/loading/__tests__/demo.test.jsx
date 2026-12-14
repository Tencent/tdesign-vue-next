/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import attachVue from '../_example/attach.vue';
import baseVue from '../_example/base.vue';
import delayVue from '../_example/delay.vue';
import fullscreenVue from '../_example/fullscreen.vue';
import horzVue from '../_example/horz.vue';
import mobileVue from '../_example/mobile.vue';
import pureTextVue from '../_example/pure-text.vue';
import serviceVue from '../_example/service.vue';
import sizeVue from '../_example/size.vue';
import speedVue from '../_example/speed.vue';
import vertVue from '../_example/vert.vue';

const mapper = {
  attachVue,
  baseVue,
  delayVue,
  fullscreenVue,
  horzVue,
  mobileVue,
  pureTextVue,
  serviceVue,
  sizeVue,
  speedVue,
  vertVue,
};

describe('Loading', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Loading ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
