# @tdesign/vue

TDesign 的原子化 Vue 组件包，样式基于 Tailwind v4 与
`@tdesign/preset-tailwind` 设计 token。

## 目录结构

```
packages/
├── atomic/                    @tdesign/vue 包
│   ├── components/
│   │   ├── button/            button.vue、button.variants.ts、index.ts
│   │   │   ├── _example/      10 个用法示例
│   │   │   └── __test__/      行为测试（含 spinner 用例）
│   │   ├── spinner/           spinner.vue、spinner.variants.ts、index.ts
│   │   └── index.ts           导出 Button / Spinner
│   ├── shared/                useRipple（Vue composable）
│   ├── index.ts               顶层导出
│   ├── env.d.ts               CSS 模块声明
│   ├── package.json           包声明（@tdesign/vue）
│   ├── tsconfig.json          独立类型检查 project（vue-tsc）
│   └── vitest.config.ts       vitest project（name: atomic）
└── atomic-site/               最小可运行站点（验证原子类与 preset token 生成）
```

## 样式用法

```css
@import 'tailwindcss';
@import '@tdesign/preset-tailwind/v4.css';

/* 组件源码目录不在当前 CSS 同级时，显式纳入扫描 */
@source '../../atomic/components';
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
