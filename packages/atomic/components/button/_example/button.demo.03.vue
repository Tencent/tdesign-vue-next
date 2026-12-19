<script setup lang="ts">
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button variant="outline" ghost> 幽灵按钮 </Button>
    <Button variant="dashed" ghost> 幽灵虚框按钮 </Button>
    <Button variant="text" ghost> 幽灵文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="outline" ghost theme="primary"> 幽灵按钮 </Button>
    <Button variant="dashed" ghost theme="primary"> 幽灵虚框按钮 </Button>
    <Button variant="text" ghost theme="primary"> 幽灵文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="outline" ghost theme="success"> 幽灵按钮 </Button>
    <Button variant="dashed" ghost theme="success"> 幽灵虚框按钮 </Button>
    <Button variant="text" ghost theme="success"> 幽灵文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="outline" ghost theme="warning"> 幽灵按钮 </Button>
    <Button variant="dashed" ghost theme="warning"> 幽灵虚框按钮 </Button>
    <Button variant="text" ghost theme="warning"> 幽灵文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="outline" ghost theme="danger"> 幽灵按钮 </Button>
    <Button variant="dashed" ghost theme="danger"> 幽灵虚框按钮 </Button>
    <Button variant="text" ghost theme="danger"> 幽灵文字按钮 </Button>
  </div>
</template>
