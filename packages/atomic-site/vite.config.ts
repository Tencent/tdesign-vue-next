import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      '@tdesign/atomic-shared': fileURLToPath(new URL('../common/atomic-shared/src/index.ts', import.meta.url)),
    },
  },
  plugins: [tailwindcss(), vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
