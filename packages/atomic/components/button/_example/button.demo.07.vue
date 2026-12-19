<script setup lang="ts">
import { AddIcon } from 'tdesign-icons-vue-next';
import { Button } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Button>
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button variant="outline">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button variant="dashed">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="primary">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="primary" variant="outline">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="primary" variant="dashed">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="danger">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="danger" variant="outline">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="danger" variant="dashed">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="success">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="success" variant="outline">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
    <Button theme="success" variant="dashed">
      <template #icon>
        <AddIcon class="text-4" />
      </template>
    </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button size="small" theme="primary" variant="base"> 填充按钮 </Button>
    <Button size="small" variant="outline"> 描边按钮 </Button>
    <Button size="small" variant="dashed"> 虚框按钮 </Button>
    <Button size="small" variant="text"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="primary" size="medium" variant="base"> 填充按钮 </Button>
    <Button size="medium" variant="outline"> 描边按钮 </Button>
    <Button size="medium" variant="dashed"> 虚框按钮 </Button>
    <Button size="medium" variant="text"> 文字按钮 </Button>
  </div>

  <div class="flex flex-wrap gap-4">
    <Button theme="primary" size="large" variant="base"> 填充按钮 </Button>
    <Button size="large" variant="outline"> 描边按钮 </Button>
    <Button size="large" variant="dashed"> 虚框按钮 </Button>
    <Button size="large" variant="text"> 文字按钮 </Button>
  </div>
</template>
