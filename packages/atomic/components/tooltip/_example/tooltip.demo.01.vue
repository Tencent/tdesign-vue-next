<script setup lang="ts">
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';
</script>

<template>
  <TooltipProvider>
    <div class="relative mx-auto h-[260px] w-[500px]">
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" side="top" class="w-52">
        <Button variant="outline" class="absolute top-0 left-[42%]"> top </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" side="top" align="start" class="w-52">
        <Button variant="outline" class="absolute top-0 left-[70px]"> top-left </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="top" align="end">
        <Button variant="outline" class="absolute top-0 right-[70px]"> top-right </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="bottom">
        <Button variant="outline" class="absolute bottom-0 left-[42%]"> bottom </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" side="bottom" align="start" class="w-52">
        <Button variant="outline" class="absolute bottom-0 left-[70px]"> bottom-left </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="bottom" align="end">
        <Button variant="outline" class="absolute right-[70px] bottom-0"> bottom-right </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="left">
        <Button variant="outline" class="absolute top-[42%]"> left </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="left" align="start">
        <Button variant="outline" class="absolute top-[50px]"> left-top </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="left" align="end">
        <Button variant="outline" class="absolute bottom-[50px]"> left-bottom </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="right">
        <Button variant="outline" class="absolute top-[42%] right-0"> right </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="right" align="start">
        <Button variant="outline" class="absolute top-[50px] right-0"> right-top </Button>
      </Tooltip>
      <Tooltip content="文字提示仅展示文本内容文字提示仅展示文本内容" class="w-52" side="right" align="end">
        <Button variant="outline" class="absolute right-0 bottom-[50px]"> right-bottom </Button>
      </Tooltip>
    </div>
  </TooltipProvider>
</template>
