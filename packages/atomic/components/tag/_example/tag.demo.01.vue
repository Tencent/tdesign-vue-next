<script setup lang="ts">
import { Tag } from '../index';
</script>

<template>
  <div class="flex flex-col gap-4">
    <div>
      <a href="https://www.tencent.com/zh-cn" target="_blank">
        <Tag>超链接</Tag>
      </a>
    </div>
    <div class="flex flex-wrap gap-4">
      <Tag>灰标签</Tag>
      <Tag theme="primary">标签一</Tag>
      <Tag theme="success">标签二</Tag>
      <Tag theme="warning">标签三</Tag>
      <Tag theme="danger">标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-4">
      <Tag variant="light">灰标签</Tag>
      <Tag theme="primary" variant="light">标签一</Tag>
      <Tag theme="success" variant="light">标签二</Tag>
      <Tag theme="warning" variant="light">标签三</Tag>
      <Tag theme="danger" variant="light">标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-4">
      <Tag variant="outline">灰标签</Tag>
      <Tag theme="primary" variant="outline">标签一</Tag>
      <Tag theme="success" variant="outline">标签二</Tag>
      <Tag theme="warning" variant="outline">标签三</Tag>
      <Tag theme="danger" variant="outline">标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-4">
      <Tag variant="light-outline">灰标签</Tag>
      <Tag theme="primary" variant="light-outline">标签一</Tag>
      <Tag theme="success" variant="light-outline">标签二</Tag>
      <Tag theme="warning" variant="light-outline">标签三</Tag>
      <Tag theme="danger" variant="light-outline">标签四</Tag>
    </div>
  </div>
</template>
