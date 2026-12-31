<script setup lang="ts">
import { ref } from 'vue';
import { Skeleton } from '../index';

const loading = ref(false);
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <input id="skeleton-delay-switch" v-model="loading" type="checkbox" />
      <label for="skeleton-delay-switch" class="text-td-sm text-text-secondary"> 开启后将延迟 2s 显示骨架屏 </label>
    </div>
    <Skeleton :loading="loading" :delay="2000">
      <p class="text-text-primary leading-relaxed">
        骨架屏组件，是指当网络较慢时，在页面真实数据加载之前，给用户展示出页面的大致结构。
        一方面让用户对页面有一定的心理预期，另一方面可以改善长期停留在空白屏给用户带来的枯燥和不适感。它可以为用户提供更好视觉效果和使用体验。
      </p>
    </Skeleton>
  </div>
</template>
