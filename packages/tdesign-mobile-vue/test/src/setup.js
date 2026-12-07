import { config } from '@vue/test-utils';

// jsdom 未实现 Element.prototype.scrollTo，补充空实现避免组件调用时报错
if (!Element.prototype.scrollTo) {
  Element.prototype.scrollTo = function () {};
}

config.global.stubs = {
  teleport: false,
  transition: true,
};
