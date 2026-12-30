import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { build } from 'vite';
import { createRegistry, pkg } from './registry';

process.chdir(dirname(import.meta.dirname));
const { files, registry } = createRegistry();
const external = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies });
for (const dir of ['dist/source', 'dist/types']) rmSync(dir, { recursive: true, force: true });
for (const [name, code] of files) {
  const file = join('dist/source', name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, code);
}
writeFileSync('dist/registry.json', JSON.stringify(registry, null, 2) + '\n');

await build({
  configFile: false,
  plugins: [vue()],
  build: {
    emptyOutDir: false,
    lib: { entry: 'dist/source/index.ts', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: {
      external: (id) => external.some((dep) => id === dep || id.startsWith(dep + '/')),
    },
  },
});
