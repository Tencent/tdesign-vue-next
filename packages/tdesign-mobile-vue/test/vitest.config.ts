import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { joinMobileComponentsRoot, joinPackagesRoot } from '@tdesign/internal-utils';

export default defineConfig({
  resolve: {
    alias: {
      'tdesign-mobile-vue/es': joinMobileComponentsRoot(),
      'tdesign-mobile-vue': joinMobileComponentsRoot(),
      '@': joinMobileComponentsRoot(),
    },
  },
  plugins: [vue(), vueJsx()],
  test: {
    include:
      process.env.TEST_TARGET === 'snap'
        ? [joinMobileComponentsRoot('**/__tests__/demo.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}')]
        : [joinMobileComponentsRoot('**/__tests__/!(demo).{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}')],
    globals: true,
    environment: 'jsdom',
    testTimeout: 5000,
    setupFiles: process.env.TEST_TARGET === 'snap' ? './src/snap-setup.js' : './src/setup.js',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      allowExternal: true,
      reportOnFailure: true,
      include: [joinMobileComponentsRoot()],
      exclude: ['**/{__tests__,_example,style}/**', '**/_util/**', '**/shared/**'],
    },
  },
});
