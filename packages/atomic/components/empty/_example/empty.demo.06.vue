<script setup lang="ts">
import { ErrorCircleIcon } from 'tdesign-icons-vue-next';
import { Empty } from '../index';
</script>

<template>
  <div class="flex gap-6">
    <Empty description="暂无数据">
      <template #image>
        <ErrorCircleIcon size="64" class="text-error" />
      </template>
    </Empty>

    <Empty size="large" image="https://tdesign.gtimg.com/demo/demo-image-1.png" description="暂无数据" />
  </div>
</template>
