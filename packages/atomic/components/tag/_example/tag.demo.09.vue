<script setup lang="ts">
import { ref } from 'vue';
import { Tag } from '../index';

const color = ref('#0052d9');
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-2">
      <label class="text-sm">调整颜色查看效果:</label>
      <input v-model="color" type="color" class="h-8 w-16 cursor-pointer rounded border" />
      <span class="text-xs text-gray-500">{{ color }}</span>
    </div>
    <div class="flex flex-wrap gap-4">
      <Tag theme="primary" :color="color">默认</Tag>
      <Tag :color="color" variant="light">浅色</Tag>
      <Tag :color="color" variant="outline">outline</Tag>
      <Tag :color="color" variant="light-outline">light-outline</Tag>
    </div>
  </div>
</template>
