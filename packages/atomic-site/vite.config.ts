import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    conditions: ['development'],
  },
  plugins: [tailwindcss(), vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
