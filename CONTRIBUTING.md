# CONTRIBUTING

`tdesign-vue-next` 是一个 Monorepo，承载 TDesign Vue 3 桌面端、移动端相关基础组件和高阶组件、插件的源码。

> `packages/components` 是桌面端基础组件源码，承载基础组件框架相关的代码逻辑、示例代码和测试用例。

> `packages/mobile-components` 是移动端基础组件源码，承载移动端组件框架相关的代码逻辑、示例代码和测试用例。

> `packages/pro-components` 是所有高阶组件源码，承载高阶组件框架相关的代码逻辑、示例代码和测试用例。

> `packages/shared` 是框架无关的共享 hooks 与工具函数源码。

> `packages/common` 是子仓库，承载大部分组件样式、Design Token、框架无关的逻辑、文档内容结构等。

> `packages/tdesign-vue-next` 是 Vue 3 桌面端基础组件的站点、打包入口。

> `packages/tdesign-mobile-vue` 是 Vue 3 移动端基础组件的站点、打包入口。

> `packages/tdesign-vue-next-chat` 是 Vue Chat 高阶组件的站点、打包入口。

> `packages/tdesign-vue-next-nuxt` 是 Vue Nuxt 模块的源码和打包入口。

> `packages/auto-import-resolver` 是 unplugin-vue-components 源码和打包入口。


大部分情况下，您参与贡献的开发过程，都只需要关注 `packages/components`、`packages/mobile-components`、`packages/pro-components`、`packages/shared` 和 `packages/common` 的相关代码。

## 进行开发

请使用 `node 22` 与 `pnpm 10` 版本进行开发。

### 1.初始化子仓库

```bash
pnpm run init
```

### 2.安装依赖

```bash
pnpm install
```

### 3.本地运行项目

按需启动对应站点的开发服务：

```bash
# 桌面端基础组件站点
pnpm run dev:vue

# 移动端基础组件站点
pnpm run dev:mobile

# Chat 高阶组件站点
pnpm run dev:chat

# Nuxt 模块
pnpm run dev:nuxt
```

以桌面端为例，完成以上 3 个步骤后，浏览器访问 <http://127.0.0.1:17000> 即可调试该框架的任何内容。

## 目录结构

```text
.
├── internal                  // 仅供仓库内使用的包
│   ├── builds                // 各包的构建逻辑
│   ├── tests                 // 测试公共逻辑
│   └── utils                 // 基础 util
├── script                    // 构建与脚本代码
└── packages                  // 子应用
    ├── auto-import-resolver  // unplugin-vue-components 解析器
    ├── common                // 子仓库（tdesign-common）
    │   ├── docs
    │   ├── js
    │   ├── scripts
    │   ├── style
    │   │   ├── mobile
    │   │   └── web
    │   └── test
    ├── components            // 桌面端基础组件
    │   ├── componentA
    │   │   ├── __tests__     // 组件测试用例
    │   │   ├── _example      // 组件示例文档
    │   │   ├── _example-ts   // 组件示例文档
    │   │   ├── _usage        // 组件 live demo
    │   │   └── style         // 组件样式
    │   ├── style
    │   └── utils
    ├── mobile-components     // 移动端基础组件
    ├── pro-components        // 高阶组件
    ├── shared                // 共享 hooks 与工具函数
    ├── tdesign-mobile-vue    // 移动端组件站点、打包出口
    ├── tdesign-vue-next      // 桌面端组件站点、打包出口
    │   ├── helper            // 供 vscode 等 IDE 使用
    │   ├── site              // 站点
    │   └── test              // 测试配置
    ├── tdesign-vue-next-chat // Chat 高阶组件站点、打包出口
    └── tdesign-vue-next-nuxt // Nuxt 模块
```

### 组件页路由配置

每一个组件都有自己的路由，页面配置都是一个 `Markdown` 文件，如`button.md`，具体路径可参考 `packages/tdesign-vue-next/site/src/router/site.config.ts`。如果有新增组件，直接按照模板添加即可

```js
{
  title: '基础组件',
  type: 'component', // 组件文档
  children: [
    {
      title: 'Button 按钮',
      name: 'button',
      path: '/vue-next/button',
      component: () => import('@tdesign/components/button/button.md'),
      componentEn: () => import('@tdesign/components/button/button.en-US.md'),
    },
    {
      title: 'Icon 图标',
      name: 'icon',
      path: '/vue-next/icon',
      component: () => import('@tdesign/components/icon/icon.md'),
      componentEn: () => import('@tdesign/components/icon/icon.en-US.md'),
    },
    ...
  ],
},
```

### Markdown 文件的 demo 引用

文档 `demo` 排列与 `common` 子仓库中的 `UI demo` 展示一致，如 `button` 组件页面的展示顺序，由子仓库的 `docs/web/api/button.md` 内的顺序决定。

```markdown
{{ base }}
[demo 描述（可不填）]
```

### Demo 调试

我们可以通过打开组件的路由页进行开发调试。

如 `button`，则打开<http://127.0.0.1:17000/vue-next/components/button> 进行开发调试。

但当组件的 `Markdown` 文件插入了很多个 `demo` 之后，一些组件生命周期方法调试起来会变得困难，若想对某个 `demo` 单独调试，可以访问路由：`/demos/组件名/demo` 名。

如：<http://127.0.0.1:17000/vue-next/demos/button/base>

### 单元测试

桌面端与移动端分别维护测试配置，可在仓库根目录运行：

```bash
# 桌面端组件测试
pnpm run test:vue
# 桌面端快照更新
pnpm run test:vue:update

# 移动端组件测试
pnpm run test:mobile
# 移动端快照更新
pnpm run test:mobile:update
```

[桌面端组件测试文档](./packages/tdesign-vue-next/test/README.md)

## 子仓库相关

TDesign 的项目都会以子仓库的形式引入 `tdesign-common` 公共仓库。

公共仓库中包含：

- 部分组件的一些框架无关的公共的工具函数
- `组件库UI`，即 `HTML` 结构和 `CSS` 样式（多框架共用）
- 每个组件的文档页面的内容结构

大部分的功能和改动都只需要调整基础组件的代码（即`packages/components`中的代码）即可，但涉及部分公共函数、样式或者部分文档的调整，需要改动子仓库的代码。

### 涉及子仓库的开发

1. Fork 并克隆子仓库 https://github.com/Tencent/tdesign-common
2. 新建分支，并进行开发
3. 提交子仓库的 PR，等待代码合入
4. 如果仅涉及子仓库改动，项目维护方会通过评论触发 CI，自动更新主仓库的子仓库指向；

   如果需要配合子仓库改动，需要在步骤 3 完成后，在主仓库的开发过程中，将子仓库的指向改为合并后的主干的 commit id

   ```bash
   git submodule update --init --remote
   ```

### 组件库 UI

`UI` 是多个框架共用的，比如 `PC` 端的 `react、vue、vue-next` 都是复用子仓库的 `UI` 代码。
各个框架组件实现应该要复用 `UI` 开发的 `html` 结构，引用其组件 `CSS` 与 `Demo CSS`（本仓库已在入口处引用了），`UI` 开发一般可由单独的 UI 开发同学认领完成或各框架组件开发同学的其中一名同学完成

- 如果开发前已有某个组件的 `UI` 开发内容，直接在主仓库使用即可
- 如果没有，且你也负责 `UI` 开发：参考 `UI` 开发规范完成 `UI` 开发内容、然后再开发主仓库组件
- 如果没有，且 `UI` 开发工作已有其他同学负责或认领：可以先在主仓库开发组件功能，待 `UI` 开发输出之后对齐即可

如果 `UI` 内容和样式（其他同学负责开发）还未完成，而你开发组件功能时需要写一些样式，可以直接在组件文件夹先写一个临时的 `less` 文件，在 `js` 中引入即可，如：

```bash
├── button.less
├── button.tsx
```

```js
// button.tsx

// 先引入临时的样式文件用于开发功能，待 UI 开发完成之后需要与 UI 样式对齐并删除 less 文件
import './button.less';
```

## 分支规范

### 分支

遵循使用 `git flow` 规范，新组件分支从 `develop checkout`：[https://nvie.com/posts/a-successful-git-branching-model/](https://nvie.com/posts/a-successful-git-branching-model/)。

如果是贡献组件，则从 `develop checkout` 分支如：`feature/button`，记得如果同时要在子仓库开发 `UI`，子仓库也要 `checkout` 同名分支。

> 关于 fork

以下内容处理 `fork` 仓库后，远端仓库的更新如何同步到 `fork` 仓库。

```bash
# 建立 upstream remote
git remote add upstream git@github.com:Tencent/tdesign-vue-next.git

# 更新 upstream
git fetch upstream develop

# 合并 upstream develop 到本地
git checkout develop

git merge upstream/develop
```

### 提交说明

项目使用基于 angular 提交规范：[https://github.com/conventional-changelog/commitlint/tree/master/@commitlint/config-conventional](https://github.com/conventional-changelog/commitlint/tree/master/@commitlint/config-conventional)

每次提交会自动触发提交验证：

- 使用工具 `commitizen` 协助规范 `git commit` 信息
- `fix` & `feat` 的提交会被用来生成 `changelog`
- 提交会触发 `git pre-commit` 检查，修复提示的 `eslint` 错误

## 开发规范

### API 规范

`API` 由 `API` 平台统一管理生成，如果涉及组件文档的改动（如`packages/components/button/type.ts`的内容），都需要同时在 `API` 平台提交 `PR`，进行统一维护管理 https://github.com/tdesignoteam/tdesign-api

### 前缀规范

组件和 `CSS` 前缀以 `t-` 开头，无论 `js` 还是 `css` 都使用变量定义前缀，方便后续替换

### CSS 规范

组件样式在 `common` 子仓库开发，遵循 [tdesign-common 仓库 UI 开发规范](https://github.com/Tencent/tdesign-common/blob/main/style/web/README.md)。
