import {
  ButtonIcon,
  LinkIcon,
  LoadingIcon,
  MinusIcon,
  NotificationIcon,
  RocketIcon,
  SettingIcon,
  TagIcon,
  TerminalIcon,
  UserIcon,
} from 'tdesign-icons-vue-next';
import { version } from '@tdesign/vue/package.json';
import { version as presetVersion } from '@tdesign/preset-tailwind/package.json';

export const installPackages = `@tdesign/vue@alpha @tdesign/preset-tailwind@${presetVersion}`;

export { version };
export const guides = [
  { id: 'start', title: '快速开始', icon: RocketIcon },
  { id: 'cli', title: 'CLI 命令', icon: TerminalIcon },
  { id: 'config', title: '项目配置', icon: SettingIcon },
];

export const components = [
  {
    id: 'avatar',
    title: 'Avatar',
    label: '头像',
    icon: UserIcon,
    demos: ['基础用法', '形状', '尺寸', '文字头像', '头像组', '堆叠方向', '显示数量'],
  },
  {
    id: 'badge',
    title: 'Badge',
    label: '徽标',
    icon: NotificationIcon,
    demos: ['小红点', '数字徽标', '自定义内容', '尺寸', '形状', '位置偏移'],
  },
  {
    id: 'button',
    title: 'Button',
    label: '按钮',
    icon: ButtonIcon,
    demos: [
      '基础用法',
      '带图标的按钮',
      '幽灵按钮',
      '块级按钮',
      '主题色',
      '禁用状态',
      '图标按钮',
      '形状',
      '加载状态',
      '自定义元素',
    ],
  },
  {
    id: 'divider',
    title: 'Divider',
    label: '分割线',
    icon: MinusIcon,
    demos: ['水平分割线', '垂直分割线', '带文字的分割线'],
  },
  {
    id: 'link',
    title: 'Link',
    label: '链接',
    icon: LinkIcon,
    demos: ['基础用法', '下划线', '图标', '悬停效果', '禁用状态', '尺寸'],
  },
  { id: 'spinner', title: 'Spinner', label: '加载指示器', icon: LoadingIcon, demos: ['基础用法'] },
  {
    id: 'tag',
    title: 'Tag',
    label: '标签',
    icon: TagIcon,
    demos: ['基础用法', '图标', '可关闭标签', '可选标签', '标签组', '文字省略', '尺寸', '形状', '自定义颜色'],
  },
];

export const managers = {
  npm: ['npx', 'npm install'],
  pnpm: ['pnpm dlx', 'pnpm add'],
  yarn: ['yarn dlx', 'yarn add'],
  bun: ['bunx', 'bun add'],
};
export type Manager = keyof typeof managers;

export interface Section {
  title: string;
  text: string;
  command?: string;
  install?: boolean;
  picker?: boolean;
  file?: string;
  code?: string;
}

const appCode = (source: boolean) => `<script setup lang="ts">
import { Button } from '${source ? './tdesign/components/button' : '@tdesign/vue'}';
</script>

<template>
  <Button theme="primary">确认提交</Button>
</template>`;

export const quickStart = (source: boolean): Section[] =>
  source
    ? [
        {
          title: '初始化项目',
          text: '在 Vue 项目根目录运行初始化命令，生成 tdesign.json 和 Tailwind 样式入口。',
          command: 'init',
        },
        {
          title: '添加组件',
          text: '以 Button 为例。CLI 会同时复制 Spinner 和共享代码，并安装缺少的依赖。',
          command: 'add button',
        },
        {
          title: '引入样式',
          text: '在应用入口引入生成的样式文件。已有 Tailwind 入口时，请合并其中的 preset 和 @source 规则，避免重复引入。',
          file: 'src/main.ts',
          code: "import './tdesign/style.css';",
        },
        {
          title: '使用组件',
          text: '从本地目录导入 Button。你可以直接修改 src/tdesign/components 里的源码。',
          file: 'src/App.vue',
          code: appCode(true),
        },
      ]
    : [
        {
          title: '安装依赖',
          text: '在项目根目录安装 Vue 组件包和 TDesign 的 Tailwind CSS 预设。',
          command: installPackages,
          install: true,
        },
        {
          title: '配置样式',
          text: '在全局 CSS 中导入预设，并让 Tailwind 扫描包内源码。以下路径以 src/style.css 为基准。',
          file: 'src/style.css',
          code: "@import 'tailwindcss';\n@import '@tdesign/preset-tailwind/v4.css';\n@source '../node_modules/@tdesign/vue/dist/source';",
        },
        { title: '引入样式', text: '确保应用入口已引入全局 CSS。', file: 'src/main.ts', code: "import './style.css';" },
        { title: '使用组件', text: '从 @tdesign/vue 导入需要的组件。', file: 'src/App.vue', code: appCode(false) },
      ];

export const cli: Section[] = [
  {
    title: '初始化 init',
    text: 'CLI 会从 package.json 识别框架。可用 --framework 显式选择 Vue，用 --path 指定首次安装的源码目录。init 不会创建 Vue 工程。',
    command: 'init --framework vue --path src/tdesign',
  },
  {
    title: '查看列表 list',
    text: '列出当前版本提供的全部组件。--tag 接受 npm 标签或完整版本号。',
    command: 'list --tag alpha',
  },
  {
    title: '添加组件 add',
    text: '用空格分隔多个组件名。首次执行 add 会自动初始化。点选下方组件生成命令，选中全部组件时使用 --all。',
    picker: true,
  },
  {
    title: '预览变更',
    text: '--dry-run 会读取组件包，列出需要写入的文件和安装命令，不修改项目。--no-install 则写入源码，跳过安装依赖。',
    command: 'add button --dry-run',
  },
  {
    title: '更新与覆盖',
    text: 'CLI 默认保留本地修改，发现冲突后会停止。先预览并备份改动，再移除 --dry-run。--overwrite 会覆盖所选组件和传递依赖中有差异的文件。',
    command: 'add button --tag alpha --overwrite --dry-run',
  },
  {
    title: '其他选项',
    text: '用 --cwd 指向项目根目录，--source 指向本地 dist 目录，--no-telemetry 可关闭当次可选统计。运行以下命令查看完整参数。',
    command: '--help',
  },
];

export const config: Section[] = [
  {
    title: '配置文件',
    text: 'CLI 在项目根目录写入 tdesign.json。framework 选择组件库，version 锁定组件包版本，path 是相对于项目根目录的源码路径。',
    file: 'tdesign.json',
    code: JSON.stringify({ framework: 'vue', version, path: 'src/tdesign' }, null, 2),
  },
  {
    title: '目录结构',
    text: '以下是添加 Button 后生成的目录。更改 path 时请同步迁移文件，并更新应用中的导入路径。',
    file: 'src/tdesign',
    code: 'src/tdesign/\n├── components/\n│   ├── button/\n│   └── spinner/\n├── shared/\n├── atomic-shared/\n└── style.css',
  },
  {
    title: 'Tailwind CSS',
    text: '使用 Vite 时，先安装 Tailwind CSS v4 和 Vite 插件，再将 tailwindcss() 添加到现有插件列表。',
    install: true,
    command: 'tailwindcss@4 @tailwindcss/vite@4',
    file: 'vite.config.ts',
    code: "import { defineConfig } from 'vite';\nimport vue from '@vitejs/plugin-vue';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [vue(), tailwindcss()],\n});",
  },
  {
    title: '样式入口',
    text: 'CLI 会保留已有的 style.css。若合并到其他 CSS 文件，请按新位置调整 @source 的相对路径，并在应用入口引入一次。',
    file: 'src/tdesign/style.css',
    code: "@import 'tailwindcss';\n@import '@tdesign/preset-tailwind/v4.css';\n@source './components';",
  },
];
