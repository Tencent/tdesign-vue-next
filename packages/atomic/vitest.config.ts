import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  resolve: {
    // @tdesign/atomic-shared 的 development 条件指向 TS 源码，
    // 让 @vue/compiler-sfc 能解析 defineProps 泛型的 extends 基类类型
    conditions: ['development'],
  },
  ssr: {
    resolve: {
      conditions: ['development'],
    },
  },
  test: {
    name: 'atomic',
    environment: 'jsdom',
    setupFiles: [fileURLToPath(new URL('./vitest.setup.ts', import.meta.url))],
    include: [fileURLToPath(new URL('./components/**/__test__/*.test.ts', import.meta.url))],
  },
  plugins: [vue()],
});
