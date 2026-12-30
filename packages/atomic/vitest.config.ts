import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  resolve: {
    alias: {
      '@tdesign/atomic-shared': fileURLToPath(new URL('../common/atomic-shared/src/index.ts', import.meta.url)),
    },
  },
  test: {
    name: 'atomic',
    environment: 'jsdom',
    include: [fileURLToPath(new URL('./components/**/__test__/*.test.ts', import.meta.url))],
  },
  plugins: [vue()],
});
