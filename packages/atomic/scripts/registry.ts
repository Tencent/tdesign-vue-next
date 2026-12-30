import { readFileSync, readdirSync } from 'node:fs';
import { posix as path } from 'node:path';
import ts from 'typescript';
import { parse } from 'vue/compiler-sfc';
import { parse as parseYaml } from 'yaml';

const root = new URL('../', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, root), 'utf8');
interface RegistryEntry {
  name: string;
  type: 'component' | 'shared';
  files: string[];
  dependencies: Set<string>;
  registryDependencies: Set<string>;
}

export const pkg: {
  version: string;
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
} = JSON.parse(read('package.json'));
const { catalogs }: { catalogs: Record<string, Record<string, string>> } = parseYaml(read('../../pnpm-workspace.yaml'));

function dependency(name: string) {
  const spec = pkg.dependencies[name];
  const version = spec?.startsWith('catalog:') ? catalogs[spec.slice(8)]?.[name] : spec;
  if (!version) throw new Error(`Missing dependency version for ${name}`);
  return `${name}@${version}`;
}

// Read both script blocks, including type imports and re-exports. Keep comments and literals intact.
function transform(file: string, code: string, visit: (id: string) => string | undefined) {
  let blocks = [{ content: code, offset: 0 }];
  if (file.endsWith('.vue')) {
    const { descriptor, errors } = parse(code, { filename: file });
    if (errors.length) throw errors[0];
    blocks = [descriptor.script, descriptor.scriptSetup]
      .filter((block) => block !== null)
      .map(({ content, loc }) => ({ content, offset: loc.start.offset }));
  }
  const edits: [start: number, end: number, text: string][] = [];
  for (const { content, offset } of blocks) {
    const ast = ts.createSourceFile('module.ts', content, ts.ScriptTarget.Latest);
    for (const node of ast.statements) {
      if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) continue;
      const spec = node.moduleSpecifier;
      if (!spec || !ts.isStringLiteral(spec)) continue;
      const replacement = visit(spec.text);
      if (replacement) edits.push([offset + spec.getStart(ast) + 1, offset + spec.end - 1, replacement]);
    }
  }
  for (const [start, end, replacement] of edits.sort((a, b) => b[0] - a[0])) {
    code = code.slice(0, start) + replacement + code.slice(end);
  }
  return code;
}

export function createRegistry() {
  const files = new Map<string, string>();
  const items = new Map<string, RegistryEntry>();
  const folders = { components: 'components', shared: 'shared', 'atomic-shared': '../common/atomic-shared/src' };
  for (const [target, dir] of Object.entries(folders)) {
    for (const entry of readdirSync(new URL(dir, root), { recursive: true, encoding: 'utf8' }).sort()) {
      const name = entry.replaceAll('\\', '/');
      if (!/\.(ts|vue)$/.test(name) || /(^|\/)[_.]|\.(test|spec)\./.test(name)) continue;
      files.set(`${target}/${name}`, read(`${dir}/${name}`));
    }
  }
  files.set('index.ts', read('index.ts'));

  for (const [file, code] of files) {
    const owner = group(file);
    if (owner && !items.has(owner)) {
      const type = file.startsWith('components/') ? 'component' : 'shared';
      items.set(owner, { name: owner, type, files: [], dependencies: new Set(), registryDependencies: new Set() });
    }
    const item = owner ? items.get(owner) : undefined;
    item?.files.push(file);
    const output = transform(file, code, (id) => {
      const common = id === '@tdesign/atomic-shared';
      if (!common && !id.startsWith('.')) {
        const name = id
          .split('/')
          .slice(0, id.startsWith('@') ? 2 : 1)
          .join('/');
        if (!Object.hasOwn(pkg.peerDependencies, name)) item?.dependencies.add(dependency(name));
        return;
      }
      const target = common ? 'atomic-shared' : path.join(path.dirname(file), id);
      const resolved = [target, target.replace(/\.js$/, '.ts'), target + '.ts', target + '/index.ts'].find(
        (candidate) => files.has(candidate),
      );
      if (!resolved) throw new Error(`Unresolved import ${id} in ${file}`);
      const other = group(resolved);
      if (item && other !== owner) {
        if (!other) throw new Error(`Import a component directly in ${file}`);
        item.registryDependencies.add(other);
      }
      if (common) return file === 'index.ts' ? './atomic-shared' : path.relative(path.dirname(file), target);
    });
    files.set(file, output);
  }
  for (const item of items.values()) {
    if (item.type === 'component' && !files.has(`components/${item.name}/index.ts`)) {
      throw new Error(`Missing component entry for ${item.name}`);
    }
  }
  const styles = ['@tdesign/preset-tailwind', 'tailwindcss'].map((name) => {
    const version = catalogs.atomic[name];
    if (!version) throw new Error(`Missing style dependency version for ${name}`);
    return `${name}@${version}`;
  });
  const registry = {
    version: pkg.version,
    styles,
    items: Array.from(items.values(), (item) => ({
      ...item,
      dependencies: [...item.dependencies].sort(),
      registryDependencies: [...item.registryDependencies].sort(),
    })),
  };
  return { files, registry };
}

function group(file: string) {
  const [dir, name, child] = file.split('/');
  if (dir === 'components') return child ? name : undefined;
  return name ? dir : undefined;
}
