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

简体中文 | [English](./README.md)

本仓库采用 Monorepo 结构，统一维护 [TDesign](https://tdesign.tencent.com/) 的 Vue 3 桌面端组件、移动端组件、AI Chat 组件，以及 Nuxt 模块和自动导入解析器。仓库同时包含各组件库的文档站点，以及共用的工具函数、构建脚本和测试工具。

## 组件库与工具

以下包均独立发布到 npm，可根据项目需要安装使用。

| 包                                                                                                               | 简介           | 使用文档                                                |
| ---------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------- |
| [`tdesign-vue-next`](https://www.npmjs.com/package/tdesign-vue-next)                                             | 桌面端组件     | [桌面端文档](https://tdesign.tencent.com/vue-next/)     |
| [`tdesign-mobile-vue`](https://www.npmjs.com/package/tdesign-mobile-vue)                                         | 移动端组件     | [移动端文档](https://tdesign.tencent.com/mobile-vue/)   |
| [`@tdesign-vue-next/chat`](https://www.npmjs.com/package/@tdesign-vue-next/chat)                                 | AI 对话组件    | [Chat 文档](https://tdesign.tencent.com/vue-next-chat/) |
| [`@tdesign-vue-next/nuxt`](https://www.npmjs.com/package/@tdesign-vue-next/nuxt)                                 | Nuxt 模块      | [模块指南](./packages/tdesign-vue-next-nuxt/README.md)  |
| [`@tdesign-vue-next/auto-import-resolver`](https://www.npmjs.com/package/@tdesign-vue-next/auto-import-resolver) | 自动导入解析器 | [解析器指南](./packages/auto-import-resolver/README.md) |

## 技术特性

- **桌面端与移动端支持**：分别提供适用于桌面端和移动端的组件库，遵循统一的 TDesign 设计规范。
- **TypeScript API**：提供组件 API 的类型声明，支持 TypeScript 类型检查和编辑器提示。
- **主题与深色模式**：基于统一的设计变量和基础样式，支持[主题定制](https://tdesign.tencent.com/vue-next/custom-theme)与[深色模式](https://tdesign.tencent.com/vue-next/dark-mode)。
- **国际化与全局配置**：内置多语言资源，支持通过 ConfigProvider 设置组件语言、默认选项、动画效果和浮层挂载节点。
- **按需引入与框架集成**：支持 Tree Shaking，提供组件自动导入解析器和 Nuxt 模块。

## 快速开始

### 桌面端

在已有 Vue 3 项目中安装桌面端组件库：

```bash
npm install tdesign-vue-next
```

在 Vue 单文件组件中使用：

```vue
<script setup lang="ts">
import { Button as TButton } from 'tdesign-vue-next';
import 'tdesign-vue-next/es/style/index.css';
</script>

<template>
  <TButton theme="primary">Hello TDesign</TButton>
</template>
```

全量注册和按需引入方式见[快速开始指南](https://tdesign.tencent.com/vue-next/getting-started)。npm 包包含多种格式的构建产物，各目录的用途见[构建产物说明](https://github.com/Tencent/tdesign/blob/main/docs/develop-install.md)。

可通过 [TDesign Starter](https://tdesign.tencent.com/starter/vue-next/) 快速创建基于 TDesign 的业务项目。

### 移动端与 Chat

按应用场景安装对应组件库：

```bash
# 移动端 UI
npm install tdesign-mobile-vue

# Chat 组件依赖桌面端组件库，需一并安装
npm install @tdesign-vue-next/chat tdesign-vue-next
```

组件用法和样式引入方式，请分别参考[移动端指南](https://tdesign.tencent.com/mobile-vue/getting-started)和 [Chat 指南](https://tdesign.tencent.com/vue-next-chat/getting-started)。

### Nuxt 与自动导入

- **Nuxt 项目**：通过 [`@tdesign-vue-next/nuxt`](./packages/tdesign-vue-next-nuxt/README.md) 支持自动导入组件、按需开启图标导入，并引入全局 CSS 变量。
- **Vite 等构建工具**：通过 [`@tdesign-vue-next/auto-import-resolver`](./packages/auto-import-resolver/README.md) 配合 `unplugin-vue-components` 自动导入组件。请将 `library` 配置为 `'vue-next'`、`'mobile-vue'` 或 `'chat'`，分别对应上述组件库；解析器默认值为 `'vue'`（Vue 2）。

## 仓库架构

组件源码、npm 包入口和文档站点分别位于不同目录。共享样式、设计变量（Design Token）、框架无关的逻辑和文档资源统一维护在 `tdesign-common` Git 子模块中。

```text
tdesign-vue-next/
├── packages/
│   ├── components/             # 桌面端组件源码、示例与测试
│   ├── mobile-components/      # 移动端组件源码、示例与测试
│   ├── pro-components/         # 高阶组件，包含 Chat
│   ├── shared/                 # 共享 Vue hooks 与工具函数
│   ├── common/                 # tdesign-common Git 子模块
│   ├── tdesign-vue-next/       # 桌面端组件库入口与文档站点
│   ├── tdesign-mobile-vue/     # 移动端组件库入口与文档站点
│   ├── tdesign-vue-next-chat/  # Chat 组件库入口与文档站点
│   ├── tdesign-vue-next-nuxt/  # Nuxt 模块与示例项目
│   └── auto-import-resolver/   # 自动导入解析器
├── internal/
│   ├── builds/                 # 组件库构建流程
│   ├── tests/                  # 公共测试配置与工具
│   └── utils/                  # 内部开发工具
└── script/                     # 仓库维护与代码生成脚本
```

仓库通过 **pnpm workspaces 和 catalogs** 管理工作空间中的包和依赖，使用 **Vite** 运行和构建文档站点、**Rollup** 构建组件库，并使用 **Vitest 和 Vue Test Utils** 编写和运行组件测试。

组件开发与问题修复主要涉及 `packages/components`、`packages/mobile-components` 和 `packages/pro-components` 目录；共享样式与设计变量位于 `packages/common`。完整开发流程及子模块协作方式见[贡献指南](./CONTRIBUTING.md)。

## 本地开发

本地开发请使用 **Node.js 22** 和 **pnpm 10**；pnpm 的具体版本以根目录 `package.json` 中的 `packageManager` 字段为准。

```bash
git clone https://github.com/Tencent/tdesign-vue-next.git
cd tdesign-vue-next

# 初始化共享样式、逻辑与文档子模块
pnpm run init
pnpm install

# 启动桌面端文档站点
pnpm run dev:web
```

以下命令均在仓库根目录执行：

| 目标           | 本地开发              | 构建                                  | 测试                   |
| -------------- | --------------------- | ------------------------------------- | ---------------------- |
| 桌面端         | `pnpm run dev:web`    | `pnpm run build:web`                  | `pnpm run test:web`    |
| 移动端         | `pnpm run dev:mobile` | `pnpm run build:mobile`               | `pnpm run test:mobile` |
| Chat           | `pnpm run dev:chat`   | `pnpm run build:chat`                 | —                      |
| Nuxt 模块      | `pnpm run dev:nuxt`   | `pnpm run build:nuxt`                 | —                      |
| 自动导入解析器 | —                     | `pnpm run build:auto-import-resolver` | —                      |

执行 `pnpm run lint` 进行类型与代码规范检查。运行指定组件测试的方法见[桌面端测试指南](./packages/tdesign-vue-next/test/README.md)。上表列出根目录脚本，其他开发和测试命令请查阅各包文档。

## TDesign 生态

TDesign 还提供其他技术栈实现：[Vue 2](https://github.com/Tencent/tdesign-vue)、[React](https://github.com/Tencent/tdesign-react)、[微信小程序](https://github.com/Tencent/tdesign-miniprogram) 与 [Flutter](https://github.com/Tencent/tdesign-flutter)。

## 参与贡献

欢迎反馈问题、完善文档、补充测试和贡献代码。提交 [Pull Request](https://github.com/Tencent/tdesign-vue-next/pulls) 前，请阅读[贡献指南](./CONTRIBUTING.md)与[行为准则](./CODE_OF_CONDUCT.md)。

### 贡献成员

<a href="https://openomy.app/github/tencent/tdesign-vue-next" target="_blank" style="display: block; width: 100%;" align="center"> 
  <img src="https://openomy.app/svg?repo=tencent/tdesign-vue-next&chart=bubble&latestMonth=12" target="_blank" alt="Contribution Leaderboard" style="display: block; width: 100%;" />
</a>

## 反馈与社区

请通过 [GitHub Issues](https://github.com/Tencent/tdesign-vue-next/issues) 反馈问题与功能建议。反馈问题时，请提供相关包名、版本号和最小复现示例，以便排查。

扫描二维码加入 TDesign Vue 用户交流群：

<img src="https://raw.githubusercontent.com/Tencent/tdesign/main/packages/site-components/src/images/groups/vue-group.png" width="200" alt="TDesign Vue 用户交流群二维码" />

## 开源协议

遵循 [MIT 协议](./LICENSE)。
