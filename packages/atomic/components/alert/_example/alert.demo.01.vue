<script setup lang="ts">
import { Alert } from '../index';
</script>

<template>
  <div class="flex flex-col gap-4">
    <Alert theme="success" message="这是一条成功的消息提示" />
    <Alert theme="info" message="这是一条普通的消息提示" />
    <Alert theme="warning" message="这是一条警示信息" />
    <Alert theme="error" message="高危操作/出错信息提示" />
  </div>
</template>
