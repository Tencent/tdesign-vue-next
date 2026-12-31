<script setup lang="ts">
import { Spinner } from '@tdesign/vue';
</script>

<template>
  <div class="flex items-center gap-6">
    <Spinner />
    <Spinner class="text-2xl" label="正在加载" />
    <Spinner class="text-4xl" label="正在上传" />
  </div>
</template>
