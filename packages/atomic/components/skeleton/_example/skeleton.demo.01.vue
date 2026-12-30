<script setup lang="ts">
import { ref } from 'vue';
import { Skeleton } from '../index';

const loading = ref(true);
</script>

<template>
  <label class="mb-4 inline-flex items-center gap-2">
    <input v-model="loading" type="checkbox" />
    <span>loading</span>
  </label>
  <Skeleton :loading="loading">
    <p class="text-text-primary leading-relaxed">
      骨架屏组件，是指当网络较慢时，在页面真实数据加载之前，给用户展示出页面的大致结构。
    </p>
  </Skeleton>
</template>
