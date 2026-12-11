/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import alignVue from '../_example/align.vue';
import gridMultipleVue from '../_example/grid-multiple.vue';
import gridVue from '../_example/grid.vue';
import listVue from '../_example/list.vue';
import mobileVue from '../_example/mobile.vue';
import statusVue from '../_example/status.vue';

const mapper = {
  alignVue,
  gridMultipleVue,
  gridVue,
  listVue,
  mobileVue,
  statusVue,
};

describe('ActionSheet', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`ActionSheet ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
