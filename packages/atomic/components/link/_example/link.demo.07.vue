<script setup lang="ts">
import { JumpIcon } from 'tdesign-icons-vue-next';
import { Link } from '../index';
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center gap-4">
      <Link theme="default" size="small"> 跳转链接 </Link>
      <Link theme="primary" size="small"> 跳转链接 </Link>
      <Link theme="danger" size="small"> 跳转链接 </Link>
      <Link theme="warning" size="small" disabled> 跳转链接 </Link>
      <Link theme="success" size="small">
        跳转链接
        <template #suffixIcon>
          <JumpIcon />
        </template>
      </Link>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <Link theme="default" size="medium"> 跳转链接 </Link>
      <Link theme="primary" size="medium"> 跳转链接 </Link>
      <Link theme="danger" size="medium"> 跳转链接 </Link>
      <Link theme="warning" size="medium" disabled> 跳转链接 </Link>
      <Link theme="success" size="medium">
        跳转链接
        <template #suffixIcon>
          <JumpIcon />
        </template>
      </Link>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <Link theme="default" size="large"> 跳转链接 </Link>
      <Link theme="primary" size="large"> 跳转链接 </Link>
      <Link theme="danger" size="large"> 跳转链接 </Link>
      <Link theme="warning" size="large" disabled> 跳转链接 </Link>
      <Link theme="success" size="large">
        跳转链接
        <template #suffixIcon>
          <JumpIcon />
        </template>
      </Link>
    </div>
  </div>
</template>
