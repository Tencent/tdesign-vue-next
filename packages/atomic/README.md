# @tdesign/vue

TDesign 的原子化 Vue 组件包，样式基于 Tailwind v4 与
`@tdesign/preset-tailwind` 设计 token。

## 目录结构

```
packages/
├── atomic/                    @tdesign/vue 包
│   ├── components/            每个组件一个目录
│   │   ├── <name>/            <name>.vue、<name>.variants.ts、index.ts
│   │   │   ├── _example/      用法示例
│   │   │   └── __test__/      行为测试
│   │   └── index.ts           汇总导出全部组件
│   ├── shared/                跨组件共享的 composable 与渲染工具
│   ├── index.ts               顶层导出
│   ├── env.d.ts               CSS 模块声明
│   ├── package.json           包声明（@tdesign/vue）
│   ├── tsconfig.json          独立类型检查 project（vue-tsc）
│   └── vitest.config.ts       vitest project（name: atomic）
└── atomic-site/               最小可运行站点（验证原子类与 preset token 生成）
```

## 构建与分发

在仓库根目录执行，需先初始化 common 子模块并安装工作区依赖。

```bash
pnpm build:atomic
pnpm -C packages/atomic pack
```

`pack` 会通过 `prepack` 自动构建。请用 pnpm 打包和发布，以便将 catalog 版本和
`publishConfig` 中的入口写入发布包。工作区和 atomic-site 仍直接使用源码。
开发和测试通过 TypeScript 和 Vite 的别名读取 common 子模块中的 atomic-shared，
发布时将其内置到产物中。站点和 CLI 清单共用 pnpm-workspace.yaml 的 atomic catalog 中
指定的 preset 版本。

### npm 安装

在已配置 Tailwind CSS v4 的 Vue 3.5+ 项目中安装预发布版：

```bash
npm install @tdesign/vue@alpha @tdesign/preset-tailwind@0.0.1-alpha.1
```

本地验证时可用生成的 tgz 路径代替包名。默认入口为 ESM，类型声明在 `dist/types`。

```ts
import { Button } from '@tdesign/vue';
```

### CLI 按需安装

使用 [@tdesign/cli](https://www.npmjs.com/package/@tdesign/cli) 可以只复制需要的组件及其依赖。

```bash
npx @tdesign/cli@latest add button --framework vue --tag alpha
```

本地联调时，在本仓库根目录执行 `pnpm build:atomic`，然后运行已构建的
`tdesign add button --framework vue --source packages/atomic/dist -c /path/to/app --no-install`。

构建时，`scripts/registry.ts` 从 Vue SFC 的两个脚本块及 TS 文件的静态 import/export
提取依赖，生成 `@tdesign/vue/registry.json`。清单的文件路径相对于 `dist/source`。
新增组件需提供 `components/<name>/index.ts`，并在 `components/index.ts` 导出。
共享模块按目录分发，动态导入和非 TS/Vue 资源暂未纳入清单。

### 完整源码分发

将 `dist/source` 整个目录复制到项目的 `src/tdesign`，从 `./tdesign` 导入组件。
保留其中的 shared 和 atomic-shared 目录。项目需配置 Vue SFC 编译、TypeScript 和
Tailwind v4，并安装以下依赖。

```bash
npm install @vueuse/core@10.7.0 class-variance-authority reka-ui@^2.11.0 tdesign-icons-vue-next @tdesign/preset-tailwind@0.0.1-alpha.1
```

也可直接从已安装包的 `@tdesign/vue/source` 导入，需支持编译依赖中的 Vue 和 TS 文件。

## 样式用法

组件包不包含预编译 CSS。在 Tailwind v4 入口中按 CSS 文件位置调整扫描路径。
以下示例假设入口为 `src/style.css`。

```css
@import 'tailwindcss';
@import '@tdesign/preset-tailwind/v4.css';

/* npm 安装时扫描包内源码，复制源码时改为 @source './tdesign'; */
@source '../node_modules/@tdesign/vue/dist/source';
```

`layer-td` / `layer-td1` custom variant 由 preset 提供，组件类名（如
`layer-td:bg-brand`）依赖它们。

## 命令

```bash
# 单测（vitest project "atomic"，jsdom）
pnpm exec vitest run packages/atomic

# site 构建（产物 CSS 可 grep 到 .layer-td\:bg-brand 等原子类与 --color-brand-* token）
pnpm -C packages/atomic-site build

# 类型检查（独立 project，vue-tsc）
pnpm exec vue-tsc -p packages/atomic/tsconfig.json --noEmit

# 根类型检查
pnpm exec tsc --noEmit
```
