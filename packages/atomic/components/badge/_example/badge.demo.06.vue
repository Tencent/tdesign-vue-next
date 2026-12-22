<script setup lang="ts">
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <Badge :count="2">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>

    <Badge :count="2" :offset="[10, 10]">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>

    <Badge :count="2" :offset="[-10, 10]">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>

    <Badge :count="2" :offset="[-10, -10]">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>

    <Badge :count="2" :offset="[10, -10]">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
  </div>
</template>
