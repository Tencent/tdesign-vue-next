import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: ['packages/*/test/vitest.config.ts', 'packages/atomic/vitest.config.ts'],
  },
});
