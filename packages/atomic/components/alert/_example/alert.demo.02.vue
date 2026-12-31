<script setup lang="ts">
import { h } from 'vue';
import { Alert } from '../index';

const handleOperation = () => {
  console.warn('operation clicked');
};
</script>

<template>
  <div class="flex flex-col gap-4">
    <Alert
      theme="info"
      message="这是一条普通的消息提示"
      :operation="h('span', { onClick: handleOperation }, '相关操作')"
      close-btn
    />

    <Alert theme="error" message="这是一条普通的消息提示" close-btn>
      <template #operation="{ className }">
        <button :class="className" @click="handleOperation">相关操作</button>
      </template>
    </Alert>
  </div>
</template>
