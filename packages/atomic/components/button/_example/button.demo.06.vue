<script setup lang="ts">
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button disabled> 填充按钮 </Button>
    <Button disabled theme="primary"> 填充按钮 </Button>
    <Button disabled theme="success"> 填充按钮 </Button>
    <Button disabled theme="warning"> 填充按钮 </Button>
    <Button disabled theme="danger"> 填充按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button disabled variant="outline"> 描边按钮 </Button>
    <Button disabled variant="outline" theme="primary"> 描边按钮 </Button>
    <Button disabled variant="outline" theme="success"> 描边按钮 </Button>
    <Button disabled variant="outline" theme="warning"> 描边按钮 </Button>
    <Button disabled variant="outline" theme="danger"> 描边按钮 </Button>
    <Button disabled variant="outline" theme="danger" class="border-dashed"> 虚框按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button disabled variant="text"> 文字按钮 </Button>
    <Button disabled variant="text" theme="primary"> 文字按钮 </Button>
    <Button disabled variant="text" theme="success"> 文字按钮 </Button>
    <Button disabled variant="text" theme="warning"> 文字按钮 </Button>
    <Button disabled variant="text" theme="danger"> 文字按钮 </Button>
  </div>

  <div class="mx--10 -my-3 space-y-6 bg-black px-10 py-3">
    <div class="flex flex-wrap gap-4">
      <Button disabled variant="outline" ghost> 幽灵按钮 </Button>
      <Button disabled variant="dashed" ghost> 幽灵虚框按钮 </Button>
      <Button disabled variant="text" ghost> 幽灵文字按钮 </Button>
    </div>
  </div>
</template>
