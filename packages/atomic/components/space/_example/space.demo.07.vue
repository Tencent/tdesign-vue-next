<script setup lang="ts">
import { h } from 'vue';
import { Button } from '../../button';
import { Divider } from '../../divider';
import { Space } from '../index';
</script>

<template>
  <div class="flex flex-col gap-4">
    <Space align="center">
      <template #separator>
        <Divider layout="vertical" />
      </template>
      <Button variant="text">Text</Button>
      <Button variant="text">Text</Button>
      <Button variant="text">Text</Button>
    </Space>
    <Space align="center" :separator="h(Divider, { layout: 'vertical' })">
      <Button variant="text">Text</Button>
      <Button variant="text">Text</Button>
      <Button variant="text">Text</Button>
    </Space>
  </div>
</template>
