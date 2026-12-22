<script setup lang="ts">
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <Badge :count="2" dot>
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge count="new">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge :count="99" class="bg-green-500">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge :count="100" class="bg-blue-500" shape="round">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
  </div>
</template>
