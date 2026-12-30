<script setup lang="ts">
import { Space } from '../index';

const infoMessage = `仅有内容区域的卡片形式。卡片内容区域可以是文字、图片、表单、表格等形式信息内容。可使用大中小不同的卡片尺寸，按业务需求进行呈现。`;
</script>

<template>
  <Space direction="vertical">
    <div v-for="i in 3" :key="i" class="border-component-stroke flex w-80 flex-col gap-2 rounded border p-4">
      <div class="text-text-primary font-medium">标题</div>
      <div class="text-text-secondary text-td-sm">{{ infoMessage }}</div>
      <div class="flex justify-end">
        <span class="text-brand cursor-pointer text-sm">操作</span>
      </div>
    </div>
  </Space>
</template>
