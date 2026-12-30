<script setup lang="ts">
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';
</script>

<template>
  <TooltipProvider>
    <Tooltip content="文字提示仅展示文本内容" :show-arrow="false">
      <Button variant="outline"> 不带箭头的文字提示 </Button>
    </Tooltip>
  </TooltipProvider>
</template>
