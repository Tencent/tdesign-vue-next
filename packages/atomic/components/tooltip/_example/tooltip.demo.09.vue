<script setup lang="ts">
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';
</script>

<template>
  <TooltipProvider>
    <div class="flex flex-wrap items-center gap-4">
      <Tooltip content="延迟 600ms 显示" :delay="600">
        <Button variant="outline"> 延迟显示 </Button>
      </Tooltip>
      <Tooltip content="关闭后保留浮层内容" :destroy-on-close="false">
        <Button variant="outline"> 关闭保留浮层 </Button>
      </Tooltip>
    </div>
  </TooltipProvider>
</template>
