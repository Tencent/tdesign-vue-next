<script setup lang="ts">
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';
</script>

<template>
  <TooltipProvider>
    <div class="flex gap-4">
      <Tooltip content="文字提示仅展示文本内容">
        <Button variant="outline"> 悬浮时触发（默认） </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容" trigger="focus">
        <input
          class="w-40 rounded-md border border-component-border bg-transparent px-3 py-2 text-td-sm outline-none"
          placeholder="获得焦点时触发"
        />
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容" trigger="click">
        <Button variant="outline"> 点击时触发 </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容" trigger="context-menu">
        <Button variant="outline"> 右击时触发 </Button>
      </Tooltip>
    </div>
  </TooltipProvider>
</template>
