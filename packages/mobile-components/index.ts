import { App } from 'vue';

import * as components from './components';

const install = function (app: App, option?: Record<string, unknown>): void {
  const installed = new Set<unknown>();
  Object.keys(components).forEach((key) => {
    const component = (components as Record<string, any>)[key];
    // Only install valid Vue plugins, and install each plugin once. Some exports are not
    // plugins (e.g. the `tableInternalKey` injection symbol) and some are aliases of the same
    // plugin (e.g. `Table` === `PrimaryTable`); passing those to `app.use` raises Vue warnings.
    const isPlugin = typeof component === 'function' || (component && typeof component.install === 'function');
    if (!isPlugin || installed.has(component)) return;
    installed.add(component);
    /plugin/i.test(key) ? app.use(component) : app.use(component, option);
  });
};

const version = typeof PKG_VERSION === 'undefined' ? '' : PKG_VERSION; // eslint-disable-line

export { install, version };
export * from './plugins';
export * from './components';
export * from './common';
export default { install, version };
