import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { defaultClientConditions, defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    // @tdesign/atomic-shared 以 link: 软链到 submodule 源码且不产出 dist，
    // 构建时也需命中 development 条件（指向 TS 源码）
    conditions: ['development', ...defaultClientConditions],
  },
  plugins: [tailwindcss(), vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
