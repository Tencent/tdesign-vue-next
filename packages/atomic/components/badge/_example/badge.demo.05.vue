<script setup lang="ts">
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <Badge shape="circle" :count="2">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge shape="round" :count="99">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
  </div>
</template>
