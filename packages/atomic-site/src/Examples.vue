<script setup lang="ts">
import { computed, ref, type Component } from 'vue';
import { CodeIcon, RefreshIcon } from 'tdesign-icons-vue-next';
import { components, installPackages, type Manager } from './docs';
import CodeBlock from './CodeBlock.vue';
import SpinnerDemo from './SpinnerDemo.vue';
import spinnerSource from './SpinnerDemo.vue?raw';

const props = defineProps<{ item: typeof components[number]; source: boolean }>();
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
  const entry = props.source ? './tdesign/components/' + id : '@tdesign/vue';
  return props.item.demos.map((title, i) => {
    const path = paths[i];
    const code = id === 'spinner' ? spinnerSource : snippets[path];
    return {
      title,
      component: id === 'spinner' ? SpinnerDemo : examples[path],
      code: code.replace(/from '(?:\.\.\/index|@tdesign\/vue)'/, "from '" + entry + "'").trim(),
    };
  });
});
</script>

<template>
  <section id="section-0">
    <h2>安装</h2>
    <CodeBlock v-model="manager" :install="!source" :command="source ? 'add ' + item.id : installPackages" />
    <p>首次使用请先完成<a href="#start">快速开始</a>中的样式配置。示例路径以 src/App.vue 为准。</p>
  </section>
  <section v-for="(demo, i) in demos" :id="'section-' + (i + 1)" :key="i">
    <h2>{{ demo.title }}</h2>
    <div class="example">
      <div class="preview"><component :is="demo.component" :key="keys[i]" /></div>
      <div class="example-actions">
        <button aria-label="重置示例" title="重置示例" @click="keys[i] = (keys[i] || 0) + 1"><RefreshIcon /></button>
        <button :aria-expanded="open.has(i)" @click="open.has(i) ? open.delete(i) : open.add(i)">
          <CodeIcon />{{ open.has(i) ? '收起代码' : '查看代码' }}
        </button>
      </div>
      <template v-if="open.has(i)">
        <p v-if="demo.code.includes('tdesign-icons-vue-next')">
          此示例还需安装 <code>tdesign-icons-vue-next</code> 图标包。
        </p>
        <CodeBlock file="src/App.vue" :code="demo.code" />
      </template>
    </div>
  </section>
</template>
