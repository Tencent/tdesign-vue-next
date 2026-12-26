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
      title="这是一条普通的消息提示"
      message="这是与普通的消息提示相关的文字辅助说明"
      :operation="h('button', { onClick: handleOperation }, '相关操作')"
      close-btn
    />
  </div>
</template>
