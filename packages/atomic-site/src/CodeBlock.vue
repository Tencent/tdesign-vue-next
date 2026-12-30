<script lang="ts">
import hljs from 'highlight.js/lib/core';
import xml from 'highlight.js/lib/languages/xml';
import typescript from 'highlight.js/lib/languages/typescript';
import css from 'highlight.js/lib/languages/css';
import json from 'highlight.js/lib/languages/json';

hljs.registerLanguage('xml', xml);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('css', css);
hljs.registerLanguage('json', json);
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { CheckIcon, CopyIcon } from 'tdesign-icons-vue-next';
import { managers, type Manager } from './docs';

const props = defineProps<{ command?: string; install?: boolean; file?: string; code?: string }>();
const manager = defineModel<Manager>({ default: 'npm' });
const prefix = computed(() =>
  props.install ? managers[manager.value][1] : managers[manager.value][0] + ' @tdesign/cli@latest',
);
const content = computed(() => (props.command ? prefix.value + ' ' + props.command : props.code || ''));
const runner = computed(() => prefix.value.split(' ')[0]);
const highlighted = computed(() => {
  const language = ({ vue: 'xml', ts: 'typescript', css: 'css', json: 'json' } as Record<string, string>)[
    props.file?.split('.').pop() || ''
  ];
  return language ? hljs.highlight(content.value, { language }).value : '';
});
const message = ref('');
let timer: ReturnType<typeof setTimeout>;
async function copy() {
  try {
    await navigator.clipboard.writeText(content.value);
    message.value = '已复制';
  } catch {
    message.value = '请手动复制';
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    message.value = '';
  }, 1800);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="snippet">
    <div class="snippet-head">
      <template v-if="command">
        <button v-for="(_, name) in managers" :key="name" :aria-pressed="name === manager" @click="manager = name">
          {{ name }}
        </button>
      </template>
      <slot v-else
        ><span>{{ file }}</span></slot
      >
      <button class="copy" aria-label="复制代码" title="复制代码" @click="copy">
        <span role="status">{{ message }}</span
        ><CheckIcon v-if="message === '已复制'" /><CopyIcon v-else />
      </button>
    </div>
    <pre
      v-if="command"
    ><code><span class="prompt">$ </span><span class="runner">{{ runner }}</span>{{ content.slice(runner.length) }}</code></pre>
    <!-- highlight.js escapes the static example source before adding token spans. -->
    <!-- eslint-disable-next-line vue/no-v-html -->
    <pre v-else-if="highlighted"><code v-html="highlighted"></code></pre>
    <pre v-else><code>{{ content }}</code></pre>
  </div>
</template>
