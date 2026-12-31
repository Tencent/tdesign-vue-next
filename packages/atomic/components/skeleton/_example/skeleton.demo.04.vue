<script setup lang="ts">
import { Skeleton } from '../index';

const themes = [
  { label: '文本 (text)', value: 'text' },
  { label: '头像 (avatar)', value: 'avatar' },
  { label: '段落 (paragraph)', value: 'paragraph' },
  { label: '头像描述 (avatar-text)', value: 'avatar-text' },
  { label: '选项卡 (tab)', value: 'tab' },
  { label: '文章 (article)', value: 'article' },
] as const;
</script>

<template>
  <div class="flex flex-col gap-6">
    <div v-for="t in themes" :key="t.value">
      <p class="text-td-sm text-text-secondary mb-2">{{ t.label }}</p>
      <Skeleton :theme="t.value" />
    </div>
  </div>
</template>
