import { App } from 'vue';

import * as components from './components';

const install = function (app: App, option?: Record<string, unknown>): void {
  Object.keys(components).forEach((key) => {
    // @ts-ignore
    /plugin/i.test(key) ? app.use(components[key]) : app.use(components[key], option);
  });
};

const version = typeof PKG_VERSION === 'undefined' ? '' : PKG_VERSION; // eslint-disable-line

export { install, version };
export * from './plugins';
export * from './components';
export * from './common';
export default { install, version };
