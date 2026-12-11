/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import doubleVue from '../_example/double.vue';
import eventVue from '../_example/event.vue';
import iconVue from '../_example/icon.vue';
import leftVue from '../_example/left.vue';
import mobileVue from '../_example/mobile.vue';
import rightVue from '../_example/right.vue';

const mapper = {
  doubleVue,
  eventVue,
  iconVue,
  leftVue,
  mobileVue,
  rightVue,
};

describe('SwipeCell', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`SwipeCell ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
