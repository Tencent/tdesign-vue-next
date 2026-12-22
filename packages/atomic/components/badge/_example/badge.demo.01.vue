<script setup lang="ts">
import { UserIcon } from 'tdesign-icons-vue-next';
import { Badge } from '../index';
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <Badge dot :count="2">
      <div class="size-10 rounded border border-gray-300 bg-gray-200"></div>
    </Badge>
    <Badge dot :count="99"> 解锁新徽章 </Badge>
    <Badge dot :count="100">
      <UserIcon class="text-6" />
    </Badge>
  </div>
</template>
