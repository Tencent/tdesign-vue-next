<script setup lang="ts">
import { DiscountIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Tag } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Tag :icon="h(DiscountIcon)">函数图标</Tag>

    <Tag>
      <template #icon>
        <DiscountIcon />
      </template>
      插槽图标
    </Tag>
  </div>
</template>
