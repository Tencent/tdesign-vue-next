<script setup lang="ts">
import { JumpIcon, LinkIcon } from 'tdesign-icons-vue-next';
import { Link } from '../index';
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Link theme="default">
      <template #prefixIcon>
        <LinkIcon />
      </template>
      跳转链接
    </Link>
    <Link theme="primary" underline href="https://tdesign.tencent.com/" target="_self">
      <template #prefixIcon>
        <LinkIcon />
      </template>
      跳转链接
    </Link>
    <Link theme="danger" hover="color" href="https://tdesign.tencent.com/" target="_blank">
      跳转链接
      <template #suffixIcon>
        <JumpIcon />
      </template>
    </Link>
    <Link theme="warning" disabled>
      跳转链接
      <template #suffixIcon>
        <JumpIcon />
      </template>
    </Link>
  </div>
</template>
