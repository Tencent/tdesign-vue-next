<script setup lang="ts">
import { Skeleton } from '../index';

const rowCol = [
  [1, 1, 1].map(() => ({ type: 'rect' as const, content: 'image', width: '33%', height: '180px' })),
  [
    { type: 'circle' as const, size: '50px' },
    { type: 'rect' as const, margin: '20px 0', width: '80%', height: '30px' },
    { type: 'rect' as const, marginLeft: '4px', width: '80px', height: '30px', content: '确定' },
  ],
  1,
  1,
  { type: 'text' as const, width: '70%', margin: '0 0 16px 0' },
];
</script>

<template>
  <div>组合成网页效果</div>
  <Skeleton :row-col="rowCol" />

  <div>组合成列表效果</div>
  <ul>
    <li v-for="i in 3" :key="i" class="flex items-center py-4">
      <Skeleton class="mr-4" theme="avatar" />
      <Skeleton class="w-[90%]" theme="paragraph" />
    </li>
  </ul>
</template>
