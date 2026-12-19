<script setup lang="ts">
import { AddIcon, CloudDownloadIcon, CloudUploadIcon, DiscountIcon, SearchIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button theme="primary">
      <AddIcon class="text-4" />
      新建
    </Button>
    <Button variant="outline">
      <CloudUploadIcon class="text-4" />
      上传文件
    </Button>
    <Button theme="primary" class="rounded-full">
      <template #icon>
        <DiscountIcon />
      </template>
    </Button>
    <Button theme="primary" class="rounded-full" :icon="h(CloudDownloadIcon)" />
    <Button variant="outline" :icon="h(SearchIcon, { class: 'text-4' })"> 搜索 </Button>
  </div>
</template>
