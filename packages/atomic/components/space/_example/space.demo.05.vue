<script setup lang="ts">
import { Button } from '../../button';
import { Space } from '../index';
</script>

<template>
  <Space break-line>
    <Space align="start" class="border-component-stroke border border-dashed p-3">
      <div>start</div>
      <Button>Button</Button>
      <div class="bg-component h-[60px] w-[60px]" />
    </Space>
    <Space align="center" class="border-component-stroke border border-dashed p-3">
      <div>center</div>
      <Button>Button</Button>
      <div class="bg-component h-[60px] w-[60px]" />
    </Space>
    <Space align="end" class="border-component-stroke border border-dashed p-3">
      <div>end</div>
      <Button>Button</Button>
      <div class="bg-component h-[60px] w-[60px]" />
    </Space>
    <Space align="baseline" class="border-component-stroke border border-dashed p-3">
      <div>baseline</div>
      <Button>Button</Button>
      <div class="bg-component h-[60px] w-[60px]" />
    </Space>
  </Space>
</template>
