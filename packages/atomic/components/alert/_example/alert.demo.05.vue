<script setup lang="ts">
import { h } from 'vue';
import { Alert } from '../index';

const handleClose = () => console.warn('开始关闭');
const handleClosed = () => console.warn('关闭动画完成');

const warningClose = () => h('span', { class: 'text-td-sm' }, 'FunctionPropClose');
</script>

<template>
  <div class="flex flex-col gap-4">
    <Alert theme="success" message="这是一条成功的消息提示" :close-btn="true" />
    <Alert
      theme="info"
      message="这是一条普通的消息提示"
      :close-btn="() => h('span', { class: 'text-td-sm' }, '知道了')"
      @close="handleClose"
    />
    <Alert
      theme="warning"
      message="这是一条警示信息"
      :close-btn="warningClose"
      @close="handleClose"
      @closed="handleClosed"
    />
    <Alert theme="error" message="高危操作/出错信息提示">
      <template #closeBtn="{ close }">
        <button class="border-error text-error text-td-sm rounded border px-2" @click="close">关闭</button>
      </template>
    </Alert>
  </div>
</template>
