<script setup lang="ts">
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <div class="mb-2 text-sm text-gray-500">默认大小</div>
      <div class="flex gap-6">
        <Badge :count="2">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
        <Badge :count="99">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
        <Badge :count="999">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
      </div>
    </div>

    <div>
      <div class="mb-2 text-sm text-gray-500">小尺寸</div>
      <div class="flex gap-6">
        <Badge :count="2" size="small">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
        <Badge :count="99" size="small">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
        <Badge :count="999" size="small">
          <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
        </Badge>
      </div>
    </div>
  </div>
</template>
