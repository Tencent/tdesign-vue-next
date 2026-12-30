<script setup lang="ts">
import { Button } from '../../button';
import { Space } from '../index';
</script>

<template>
  <Space break-line>
    <Button v-for="i in 10" :key="i">Button</Button>
  </Space>
</template>
