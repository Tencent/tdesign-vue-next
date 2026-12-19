<script setup lang="ts">
import { CalendarIcon } from 'tdesign-icons-vue-next';
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button theme="primary"> 填充按钮 </Button>
    <Button theme="primary">
      <template #icon>
        <CalendarIcon />
      </template>
    </Button>
    <Button theme="primary" shape="round"> 填充按钮 </Button>
    <Button theme="primary" shape="circle">
      <CalendarIcon />
    </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="outline"> 描边按钮 </Button>
    <Button variant="outline">
      <template #icon>
        <CalendarIcon />
      </template>
    </Button>
    <Button shape="round" variant="outline"> 描边按钮 </Button>
    <Button shape="circle" variant="outline">
      <CalendarIcon />
    </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="dashed"> 虚框按钮 </Button>
    <Button variant="dashed">
      <template #icon>
        <CalendarIcon />
      </template>
    </Button>
    <Button shape="round" variant="dashed"> 虚框按钮 </Button>
    <Button shape="circle" variant="dashed">
      <CalendarIcon />
    </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button variant="text"> 文字按钮 </Button>
    <Button variant="text">
      <template #icon>
        <CalendarIcon />
      </template>
    </Button>
    <Button shape="round" variant="text"> 文字按钮 </Button>
    <Button shape="circle" variant="text">
      <CalendarIcon />
    </Button>
  </div>
</template>
