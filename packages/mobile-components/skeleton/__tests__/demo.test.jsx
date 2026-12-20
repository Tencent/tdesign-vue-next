/**
 * 该文件为由脚本 `npm run test:demo` 自动生成，如需修改，执行脚本命令即可。请勿手写直接修改，否则会被覆盖
 */

import { mount } from '@vue/test-utils';
import animationVue from '@/skeleton/_example/animation.vue';
import cellGroupVue from '@/skeleton/_example/cell-group.vue';
import gridVue from '@/skeleton/_example/grid.vue';
import imageGroupVue from '@/skeleton/_example/image-group.vue';
import mobileVue from '@/skeleton/_example/mobile.vue';
import themeVue from '@/skeleton/_example/theme.vue';

const mapper = {
  animationVue,
  cellGroupVue,
  gridVue,
  imageGroupVue,
  mobileVue,
  themeVue,
};

describe('Skeleton', () => {
  Object.keys(mapper).forEach((demoName) => {
    it(`Skeleton ${demoName} demo works fine`, () => {
      const wrapper = mount(mapper[demoName]);
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
