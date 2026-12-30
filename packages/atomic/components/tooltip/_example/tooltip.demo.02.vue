<script setup lang="ts">
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';
</script>

<template>
  <TooltipProvider>
    <Tooltip content="文字提示仅展示文本内容" default-open side="bottom" trigger="click">
      <Button variant="outline"> 带箭头文字提示 </Button>
    </Tooltip>
  </TooltipProvider>
</template>
