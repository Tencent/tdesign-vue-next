/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import attachVue from '@/loading/_example/attach.vue';
import baseVue from '@/loading/_example/base.vue';
import delayVue from '@/loading/_example/delay.vue';
import fullscreenVue from '@/loading/_example/fullscreen.vue';
import horzVue from '@/loading/_example/horz.vue';
import mobileVue from '@/loading/_example/mobile.vue';
import pureTextVue from '@/loading/_example/pure-text.vue';
import serviceVue from '@/loading/_example/service.vue';
import sizeVue from '@/loading/_example/size.vue';
import speedVue from '@/loading/_example/speed.vue';
import vertVue from '@/loading/_example/vert.vue';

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
