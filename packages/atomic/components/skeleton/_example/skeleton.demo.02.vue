<script setup lang="ts">
import { Skeleton } from '../index';
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <p class="text-td-sm text-text-secondary mb-2">渐变加载动画（gradient）</p>
      <Skeleton animation="gradient" />
    </div>
    <div>
      <p class="text-td-sm text-text-secondary mb-2">闪烁加载动画（flashed）</p>
      <Skeleton animation="flashed" />
    </div>
    <div>
      <p class="text-td-sm text-text-secondary mb-2">无动画（none）</p>
      <Skeleton animation="none" />
    </div>
  </div>
</template>
