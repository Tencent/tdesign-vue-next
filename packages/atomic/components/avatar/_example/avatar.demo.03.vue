<script setup lang="ts">
import { Avatar } from '../index';
</script>

<template>
  <div class="flex flex-col gap-10">
    <div class="flex flex-wrap gap-10">
      <Avatar size="small"> W </Avatar>
      <Avatar size="medium"> W </Avatar>
      <Avatar size="large"> W </Avatar>
      <Avatar size="100px"> W </Avatar>
    </div>

    <div class="flex flex-wrap gap-10">
      <Avatar size="small" shape="round"> W </Avatar>
      <Avatar size="medium" shape="round"> W </Avatar>
      <Avatar size="large" shape="round"> W </Avatar>
      <Avatar size="100px" shape="round"> W </Avatar>
    </div>
  </div>
</template>
