<script setup lang="ts">
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button theme="default"> 填充按钮 </Button>
    <Button variant="outline" theme="default"> 描边按钮 </Button>
    <Button variant="dashed" theme="default"> 虚框按钮 </Button>
    <Button variant="text" theme="default"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="primary"> 填充按钮 </Button>
    <Button variant="outline" theme="primary"> 描边按钮 </Button>
    <Button variant="dashed" theme="primary"> 虚框按钮 </Button>
    <Button variant="text" theme="primary"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="danger"> 填充按钮 </Button>
    <Button variant="outline" theme="danger"> 描边按钮 </Button>
    <Button variant="dashed" theme="danger"> 虚框按钮 </Button>
    <Button variant="text" theme="danger"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="warning"> 填充按钮 </Button>
    <Button variant="outline" theme="warning"> 描边按钮 </Button>
    <Button variant="dashed" theme="warning"> 虚框按钮 </Button>
    <Button variant="text" theme="warning"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="success"> 填充按钮 </Button>
    <Button variant="outline" theme="success"> 描边按钮 </Button>
    <Button variant="dashed" theme="success"> 虚框按钮 </Button>
    <Button variant="text" theme="success"> 文字按钮 </Button>
  </div>
</template>
