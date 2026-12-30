import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { joinComponentsRoot, joinPackagesRoot, joinTdesignVueNextRoot } from '@tdesign/internal-utils';

const isSnapshotTest = process.env.TEST_TARGET === 'snap';

export default defineConfig({
  resolve: {
    alias: {
      'tdesign-vue-next/es': joinComponentsRoot(),
      'tdesign-vue-next': joinComponentsRoot(),
    },
  },
  plugins: [vue(), vueJsx()],
  test: {
    include: isSnapshotTest
      ? [await joinTdesignVueNextRoot('test/src/snap/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}')]
      : [
          await joinComponentsRoot('**/__tests__/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'),
          await joinTdesignVueNextRoot('site/src/components/codeSandbox/__tests__/*.test.tsx'),
        ],
    globals: true,
    environment: 'jsdom',
    testTimeout: 5000,
    setupFiles: isSnapshotTest ? './src/setup.ts' : '',
    css: {
      // 单测中 getComputedStyle 需要
      include: /menu\/_index\.less$/,
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      allowExternal: true,
      reportOnFailure: true,
      include: [await joinComponentsRoot(), await joinPackagesRoot('shared/hooks')],
    },
  },
});
