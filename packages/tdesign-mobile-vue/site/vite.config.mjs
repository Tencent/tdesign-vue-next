import * as path from 'path';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

import changelog2Json from './web/plugins/changelog-to-json';
import tdocPlugin from './web/plugins/plugin-tdoc';
import generateLlms from './web/plugins/generate-llms';

// eslint-disable-next-line no-underscore-dangle
const __dirname = dirname(fileURLToPath(import.meta.url));
const resolvePath = (r) => path.resolve(__dirname, r);

const publicPathMap = {
  preview: '/',
  production: 'https://static.tdesign.tencent.com/mobile-vue/',
};

const isCustomElement = (tag) => tag.startsWith('td-');

// Rollup 4+ 的 tree-shaking 策略调整, 这里是为了让样式在站点构建正常
const disableTreeShakingPlugin = (paths) => ({
  name: 'disable-treeshake',
  transform(code, id) {
    for (const path of paths) {
      if (id.includes(path)) {
        return { code, map: null, moduleSideEffects: 'no-treeshake' };
      }
    }
  },
});

export default ({ mode }) => {
  return defineConfig({
    base: publicPathMap[mode],
    root: '.',
    resolve: {
      alias: {
        '@': resolvePath('../../mobile-components'),
        '@docs': resolvePath('./docs'),
        'tdesign-mobile-vue/es': resolvePath('../../mobile-components'),
        'tdesign-mobile-vue': resolvePath('../../mobile-components'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 18000,
      open: '/',
      https: false,
    },
    build: {
      outDir: '../_site',
      rollupOptions: {
        input: {
          sites: 'index.html',
          mobile: 'mobile.html',
        },
      },
    },
    plugins: [
      vue({
        template: {
          compilerOptions: {
            isCustomElement,
          },
        },
      }),
      vueJsx({
        isCustomElement,
      }),
      tdocPlugin(),
      changelog2Json(),
      generateLlms(),
      disableTreeShakingPlugin(['style/', 'toast/']),
    ],
  });
};
