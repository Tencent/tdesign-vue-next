<script setup lang="ts">
import { computed, ref, type Component } from 'vue';
import { RefreshIcon } from 'tdesign-icons-vue-next';
import { buttonVariants, type ComponentDoc } from './components';
import { quickStart, installPackages, type Manager } from './docs';
import CodeBlock from './code-block.vue';
import SpinnerDemo from './spinner-demo.vue';
import spinnerSource from './spinner-demo.vue?raw';

const props = defineProps<{ item: ComponentDoc; tab: string }>();
const source = defineModel<boolean>('source', { required: true });
const files = import.meta.glob<string>('../../atomic/components/*/*.{ts,vue}', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const sources = computed(() =>
  Object.keys(files)
    .filter((path) => path.includes('/components/' + props.item.id + '/'))
    .sort((a, b) => Number(b.endsWith('/index.ts')) - Number(a.endsWith('/index.ts'))),
);
const fileIndex = ref(0);
const manager = defineModel<Manager>({ required: true });
const examples = import.meta.glob<Component>('../../atomic/components/*/_example/*.vue', {
  eager: true,
  import: 'default',
});
const snippets = import.meta.glob<string>('../../atomic/components/*/_example/*.vue', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const open = ref(new Set<number>());
const keys = ref<Record<number, number>>({});
const demos = computed(() => {
  const { id } = props.item;
  const paths = Object.keys(examples)
    .filter((path) => path.includes('/components/' + id + '/'))
    .sort()
    .filter((path, i, list) => list.findIndex((key) => snippets[key] === snippets[path]) === i);
  const entry = source.value ? './tdesign/components/' + id : '@tdesign/vue';
  return props.item.demos.map(([title, description], i) => {
    const path = paths[i];
    const code = id === 'spinner' ? spinnerSource : snippets[path];
    return {
      title,
      description,
      component: id === 'spinner' ? SpinnerDemo : examples[path],
      code: code.replace(/from '(?:\.\.\/index|@tdesign\/vue)'/, "from '" + entry + "'").trim(),
    };
  });
});
</script>
<template>
  <article>
    <template v-if="tab === 'demo'">
      <section v-for="(demo, i) in demos" :id="'section-' + (i + 1)" :key="i" class="doc-section">
        <h2>
          <span>{{ String(i + 1).padStart(2, '0') }}.</span>{{ demo.title }}
        </h2>
        <p>{{ demo.description }}</p>
        <template v-if="item.id === 'button' && i === 0">
          <template v-for="[title, text] in buttonVariants" :key="title">
            <h3>{{ title }}</h3>
            <p>{{ text }}</p>
          </template>
        </template>
        <div class="example">
          <div class="example-actions">
            <button :aria-pressed="!open.has(i)" @click="open.delete(i)">Preview</button>
            <button :aria-pressed="open.has(i)" @click="open.add(i)">Code</button>
            <button
              class="reset"
              aria-label="重置示例"
              title="重置示例"
              @click="
                keys[i] = (keys[i] || 0) + 1;
                open.delete(i);
              "
            >
              <RefreshIcon />
            </button>
          </div>
          <div v-show="!open.has(i)" class="preview" :class="{ ghost: item.id === 'button' && i === 2 }">
            <component :is="demo.component" :key="keys[i]" />
          </div>
          <template v-if="open.has(i)">
            <div class="example-actions">
              <button :aria-pressed="source" @click="source = true">CLI 源码</button>
              <button :aria-pressed="!source" @click="source = false">npm 包</button>
            </div>
            <p v-if="demo.code.includes('tdesign-icons-vue-next')">
              此示例还需安装 <code>tdesign-icons-vue-next</code> 图标包。
            </p>
            <CodeBlock file="src/App.vue" :code="demo.code" />
          </template>
        </div>
      </section>
    </template>
    <template v-else-if="tab === 'api'">
      <h2>常用属性</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Default</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[name, value, type, text] in item.props" :key="name">
              <td>
                <code>{{ name }}</code>
              </td>
              <td>{{ value }}</td>
              <td>
                <code>{{ type }}</code>
                <p>{{ text }}</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><a :href="'#' + item.id + '/code'">查看组件源码与完整类型定义</a></p>
    </template>
    <template v-else-if="tab === 'code'">
      <h2>组件源码</h2>
      <p>
        以下为仓库中的开发源码，包含对共享模块的引用。使用
        <a :href="'#' + item.id + '/cli'">CLI 安装</a>时会自动处理依赖和导入路径。
      </p>
      <CodeBlock :file="sources[fileIndex]" :code="files[sources[fileIndex]]">
        <button v-for="(path, i) in sources" :key="path" :aria-pressed="i === fileIndex" @click="fileIndex = i">
          {{ path.split('/').pop() }}
        </button>
      </CodeBlock>
    </template>
    <template v-else-if="tab === 'cli'">
      <h2>安装 {{ item.title }}</h2>
      <p>首次使用请先完成<a href="#start">快速开始</a>中的初始化与<a href="#config/2">样式配置</a>。</p>
      <div class="tabs">
        <button :aria-pressed="source" @click="source = true">CLI 源码</button>
        <button :aria-pressed="!source" @click="source = false">npm 包</button>
      </div>
      <CodeBlock v-model="manager" :install="!source" :command="source ? 'add ' + item.id : installPackages" />
      <CodeBlock file="src/App.vue" :code="demos[0].code" />
      <details class="setup">
        <summary>完整接入步骤（以 Button 为例）</summary>
        <section v-for="part in quickStart(source)" :key="part.title">
          <h3>{{ part.title }}</h3>
          <p>{{ part.text }}</p>
          <CodeBlock v-if="part.command" v-model="manager" :command="part.command" :install="part.install" />
          <CodeBlock v-if="part.file" :file="part.file" :code="part.code" />
        </section>
      </details>
    </template>
    <template v-else>
      <h2>无障碍使用建议</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[key, text] in item.a11y" :key="key">
              <td>{{ key }}</td>
              <td>{{ text }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </article>
</template>
