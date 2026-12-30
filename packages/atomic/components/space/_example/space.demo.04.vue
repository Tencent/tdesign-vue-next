<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '../../button';
import { Space } from '../index';

const size = ref(16);
</script>

<template>
  <div class="flex flex-col gap-4">
    <input v-model.number="size" type="range" :min="8" :max="48" />
    <Space :size="size">
      <Button>Button</Button>
      <Button>Button</Button>
      <Button>Button</Button>
      <Button>Button</Button>
    </Space>
  </div>
</template>
