<p align="center">
  <a href="https://tdesign.tencent.com/" target="_blank">
    <img alt="TDesign Logo" width="200" src="./docs/images/tdesign-logo.png">
  </a>
</p>

<p align="center">
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/Tencent/tdesign-vue-next" alt="MIT License">
  </a>
  <a href="./packages/components/">
    <img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue 3">
  </a>
  <a href="./tsconfig.json">
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  </a>
  <a href="./pnpm-workspace.yaml">
    <img src="https://img.shields.io/badge/pnpm-workspace-F69220?logo=pnpm&logoColor=white" alt="pnpm workspace">
  </a>
  <a href="https://pkg.pr.new/~/Tencent/tdesign-vue-next">
    <img src="https://pkg.pr.new/badge/Tencent/tdesign-vue-next?style=flat&color=000&logoSize=auto" alt="Continuous Releases">
  </a>
  <a href="https://deepwiki.com/Tencent/tdesign-vue-next">
    <img src="https://img.shields.io/badge/Ask-DeepWiki-0052CC" alt="Ask DeepWiki">
  </a>
</p>

English | [简体中文](./README-zh_CN.md)

This repository brings together the Vue 3 component ecosystem of [TDesign](https://tdesign.tencent.com/): desktop and mobile component libraries, AI chat components, and integration packages for Nuxt and automatic imports. Component implementations, shared utilities, documentation sites, and build tooling are developed in one workspace.

## Packages

Choose a package for your application. The repository root is a private workspace; install the published packages below in your project.

| Package                                                                                                          | Description          | Documentation                                               |
| ---------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------- |
| [`tdesign-vue-next`](https://www.npmjs.com/package/tdesign-vue-next)                                             | Desktop components   | [Desktop](https://tdesign.tencent.com/vue-next/)            |
| [`tdesign-mobile-vue`](https://www.npmjs.com/package/tdesign-mobile-vue)                                         | Mobile components    | [Mobile](https://tdesign.tencent.com/mobile-vue/)           |
| [`@tdesign-vue-next/chat`](https://www.npmjs.com/package/@tdesign-vue-next/chat)                                 | AI chat components   | [Chat](https://tdesign.tencent.com/vue-next-chat/)          |
| [`@tdesign-vue-next/nuxt`](https://www.npmjs.com/package/@tdesign-vue-next/nuxt)                                 | Nuxt module          | [Module guide](./packages/tdesign-vue-next-nuxt/README.md)  |
| [`@tdesign-vue-next/auto-import-resolver`](https://www.npmjs.com/package/@tdesign-vue-next/auto-import-resolver) | Auto-import resolver | [Resolver guide](./packages/auto-import-resolver/README.md) |

## Built for Vue 3

- **Desktop and mobile interactions** — separate component libraries for each platform, built around the TDesign design language.
- **TypeScript APIs** — typed component props and exported declarations for application development.
- **Themes and dark mode** — shared design tokens and styles, with [theme customization](https://tdesign.tencent.com/vue-next/custom-theme) and [dark mode](https://tdesign.tencent.com/vue-next/dark-mode).
- **Internationalization and global configuration** — built-in locale resources and ConfigProvider support for component language, defaults, animations, and overlay mount targets.
- **Flexible imports** — named exports for tree-shaking, an automatic import resolver, and a dedicated Nuxt module.

## Quick start

### Desktop

In an existing Vue 3 project, install the desktop package:

```bash
npm install tdesign-vue-next
```

Import a component in your single-file component:

```vue
<script setup lang="ts">
import { Button as TButton } from 'tdesign-vue-next';
import 'tdesign-vue-next/es/style/index.css';
</script>

<template>
  <TButton theme="primary">Hello TDesign</TButton>
</template>
```

See the [getting started guide](https://tdesign.tencent.com/vue-next/getting-started) for global registration and on-demand imports. The package provides multiple build outputs; see the [bundle guide](https://github.com/Tencent/tdesign/blob/main/docs/develop-install.md) for their differences.

For a complete application scaffold, explore [TDesign Starter](https://tdesign.tencent.com/starter/vue-next/).

### Mobile and Chat

Install the package that matches your application:

```bash
# Mobile UI
npm install tdesign-mobile-vue

# AI chat UI, with its desktop component peer dependency
npm install @tdesign-vue-next/chat tdesign-vue-next
```

Follow the [Mobile guide](https://tdesign.tencent.com/mobile-vue/getting-started) or [Chat guide](https://tdesign.tencent.com/vue-next-chat/getting-started) for component usage and required styles.

### Nuxt and automatic imports

- **Nuxt:** use [`@tdesign-vue-next/nuxt`](./packages/tdesign-vue-next-nuxt/README.md) to configure component imports, optional icon imports, and global CSS variables.
- **Vite and other bundlers:** use [`@tdesign-vue-next/auto-import-resolver`](./packages/auto-import-resolver/README.md) with `unplugin-vue-components`. Set `library` to `'vue-next'`, `'mobile-vue'`, or `'chat'` for the corresponding package; the resolver defaults to `'vue'` (Vue 2).

## Repository architecture

The workspace separates component source from package entry points and documentation sites. Shared styles, design tokens, framework-independent logic, and documentation resources are maintained in the `tdesign-common` Git submodule.

```text
tdesign-vue-next/
├── packages/
│   ├── components/             # Desktop component source, examples, and tests
│   ├── mobile-components/      # Mobile component source, examples, and tests
│   ├── pro-components/         # Higher-level components, including Chat
│   ├── shared/                 # Shared Vue hooks and utilities
│   ├── common/                 # tdesign-common Git submodule
│   ├── tdesign-vue-next/       # Desktop package entry points and site
│   ├── tdesign-mobile-vue/     # Mobile package entry points and site
│   ├── tdesign-vue-next-chat/  # Chat package entry points and site
│   ├── tdesign-vue-next-nuxt/  # Nuxt module and playground
│   └── auto-import-resolver/   # Automatic import integration
├── internal/
│   ├── builds/                 # Component library build pipelines
│   ├── tests/                  # Shared test infrastructure
│   └── utils/                  # Internal development utilities
└── script/                     # Repository maintenance and code generation
```

The workspace uses **pnpm workspaces and catalogs** for package and dependency management, **Vite** for component documentation sites, **Rollup** for component library builds, and **Vitest + Vue Test Utils** for component testing.

For component fixes, start in `packages/components`, `packages/mobile-components`, or `packages/pro-components`. For shared styles and design tokens, see `packages/common`. Read [Contributing](./CONTRIBUTING.md) for the full workflow, including changes to the submodule.

## Local development

Use **Node.js 22** and **pnpm 10**, as specified in the [contribution guide](./CONTRIBUTING.md). The root `package.json` pins the pnpm version.

```bash
git clone https://github.com/Tencent/tdesign-vue-next.git
cd tdesign-vue-next

# Initialize the shared styles, logic, and documentation submodule
pnpm run init
pnpm install

# Start the desktop documentation site
pnpm run dev:web
```

Run the following commands from the repository root:

| Target               | Development           | Build                                 | Tests                  |
| -------------------- | --------------------- | ------------------------------------- | ---------------------- |
| Desktop              | `pnpm run dev:web`    | `pnpm run build:web`                  | `pnpm run test:web`    |
| Mobile               | `pnpm run dev:mobile` | `pnpm run build:mobile`               | `pnpm run test:mobile` |
| Chat                 | `pnpm run dev:chat`   | `pnpm run build:chat`                 | —                      |
| Nuxt module          | `pnpm run dev:nuxt`   | `pnpm run build:nuxt`                 | —                      |
| Auto-import resolver | —                     | `pnpm run build:auto-import-resolver` | —                      |

Run `pnpm run lint` for type and lint checks. See the [desktop testing guide](./packages/tdesign-vue-next/test/README.md) for focused test commands. The table lists root scripts; package-specific workflows are documented in the corresponding packages.

## TDesign ecosystem

Explore other TDesign implementations: [Vue 2](https://github.com/Tencent/tdesign-vue), [React](https://github.com/Tencent/tdesign-react), [WeChat Mini Program](https://github.com/Tencent/tdesign-miniprogram), and [Flutter](https://github.com/Tencent/tdesign-flutter).

## Contributing

Bug reports, documentation improvements, tests, and component contributions are welcome. Read [Contributing](./CONTRIBUTING.md) and the [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a [pull request](https://github.com/Tencent/tdesign-vue-next/pulls).

### Contributors

<a href="https://openomy.app/github/tencent/tdesign-vue-next" target="_blank" style="display: block; width: 100%;" align="center"> 
  <img src="https://openomy.app/svg?repo=tencent/tdesign-vue-next&chart=bubble&latestMonth=12" target="_blank" alt="Contribution Leaderboard" style="display: block; width: 100%;" />
</a>

## Feedback and community

Report bugs and feature requests through [GitHub Issues](https://github.com/Tencent/tdesign-vue-next/issues). Include the affected package, version, and a minimal reproduction to help us investigate.

Scan the QR code to join the TDesign Vue user group:

<img src="https://raw.githubusercontent.com/Tencent/tdesign/main/packages/site-components/src/images/groups/vue-group.png" width="200" alt="TDesign Vue user group QR code" />

## License

Released under the [MIT License](./LICENSE).
