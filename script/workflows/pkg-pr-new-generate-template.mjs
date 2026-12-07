import { execSync } from 'child_process';
import { join } from 'path';
import { rmSync, writeFileSync, readFileSync, existsSync } from 'fs';

// 各发布包对应的示例项目配置
const DEMOS = [
  { projectName: 'tdesign-vue-next-demo', packageName: 'tdesign-vue-next' },
  { projectName: 'tdesign-mobile-vue-demo', packageName: 'tdesign-mobile-vue' },
];

// 文件模板（跨项目共用）
const SHARED_TEMPLATES = {
  DEMO_VUE: `
<template>
  <t-button>按钮</t-button>
</template>
  `,
  VITE_CONFIG_TS: `
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

export default defineConfig({
  plugins: [vue(), vueJsx()],
});
  `,
};

// 各发布包对应的入口文件模板
function renderMainTs(packageName) {
  return `
import { createApp } from 'vue';
import TDesign from '${packageName}';
import App from './App.vue';
import '${packageName}/es/style/index.css';

const app = createApp(App);
app.use(TDesign).mount('#app');
  `;
}

function renderAppVue(packageName) {
  return `
<template>
  <t-config-provider :global-config="zh_CN">
    <Demo />
  </t-config-provider>
</template>

<script setup lang="ts">
import zh_CN from '${packageName}/es/locale/zh_CN';
import Demo from "./Demo.vue";
</script>
  `;
}

// 构建示例项目
function buildExample({ projectName, packageName }) {
  const projectPath = join(process.cwd(), projectName);

  // 清理可能残留的同名目录，保证重复执行时的幂等性（pnpm create vite 遇非空目录会要求交互确认）
  if (existsSync(projectPath)) {
    rmSync(projectPath, { recursive: true, force: true });
  }

  execSync(`pnpm create vite@7 ${projectName} --template vue-ts`, { stdio: 'inherit' });

  const paths = {
    main: join(projectPath, 'src/main.ts'),
    app: join(projectPath, 'src/App.vue'),
    demo: join(projectPath, 'src/Demo.vue'),
    packageJson: join(projectPath, 'package.json'),
    helloWorld: join(projectPath, 'src/components/HelloWorld.vue'),
    viteConfig: join(projectPath, 'vite.config.ts'),
  };

  // 更新 package.json
  const pkg = JSON.parse(readFileSync(paths.packageJson, 'utf8'));
  pkg.dependencies = {
    ...pkg.dependencies,
    [packageName]: 'latest',
    'tdesign-icons-vue-next': 'latest',
    '@vitejs/plugin-vue-jsx': 'latest',
  };

  writeFileSync(paths.packageJson, JSON.stringify(pkg, null, 2));

  // 删除默认组件
  if (existsSync(paths.helloWorld)) {
    rmSync(paths.helloWorld);
  }

  // 写入示例代码
  writeFileSync(paths.main, renderMainTs(packageName).trim());
  writeFileSync(paths.app, renderAppVue(packageName).trim());
  writeFileSync(paths.demo, SHARED_TEMPLATES.DEMO_VUE.trim());
  writeFileSync(paths.viteConfig, SHARED_TEMPLATES.VITE_CONFIG_TS.trim());
}

try {
  DEMOS.forEach((demo) => buildExample(demo));
} catch (error) {
  console.error('构建过程中发生错误:', error);
  process.exit(1);
}
