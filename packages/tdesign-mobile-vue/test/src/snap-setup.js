import { config } from '@vue/test-utils';
import { createApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import TDesign from '../../../mobile-components/index';
import DemoBlock from '../../site/mobile/components/demo-block.vue';

// jsdom 未实现 Element.prototype.scrollTo，补充空实现避免组件调用时报错
if (!Element.prototype.scrollTo) {
  Element.prototype.scrollTo = function () {};
}

config.global.plugins = [TDesign];
config.global.components = {
  'tdesign-demo-block': DemoBlock,
};

config.global.stubs = {
  teleport: false,
};

config.global.createSSRApp = (comp) => {
  const app = createApp(comp);
  app.config.globalProperties.$route = {};
  app.use(TDesign).component('tdesign-demo-block', DemoBlock);
  const html = renderToString(app);
  return html;
};
