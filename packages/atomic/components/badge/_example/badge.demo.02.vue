<script setup lang="ts">
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <Badge :count="2">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge :count="0" show-zero>
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge :count="100">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
  </div>
</template>
