<script setup lang="ts">
import { Tag } from '../index';
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap gap-2">
      <Tag>标签一</Tag>
      <Tag theme="primary">标签一</Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag shape="round">标签一</Tag>
      <Tag shape="round" theme="primary">标签一</Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag shape="mark">标签一</Tag>
      <Tag shape="mark" theme="primary">标签一</Tag>
    </div>
  </div>
</template>
