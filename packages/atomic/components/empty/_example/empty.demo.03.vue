<script setup lang="ts">
import { Button } from '../../button';
import { Empty } from '../index';
</script>

<template>
  <Empty>
    <template #action>
      <Button theme="primary" size="small" class="mt-5">返回首页</Button>
    </template>
  </Empty>
</template>
