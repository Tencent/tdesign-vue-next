<script setup lang="ts">
import { JumpIcon } from 'tdesign-icons-vue-next';
import { Link } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Link theme="default" disabled> 跳转链接 </Link>
    <Link theme="primary" underline disabled> 跳转链接 </Link>
    <Link theme="danger" hover="color" disabled> 跳转链接 </Link>
    <Link theme="warning" hover="underline" disabled> 跳转链接 </Link>
    <Link theme="success" disabled>
      跳转链接
      <template #suffixIcon>
        <JumpIcon />
      </template>
    </Link>
  </div>
</template>
