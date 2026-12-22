<script setup lang="ts">
import { UserIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Avatar } from '../index';

const image = 'https://tdesign.gtimg.com/site/avatar.jpg';
</script>

<template>
  <div class="flex flex-wrap gap-10">
    <Avatar :icon="h(UserIcon, { class: 'text-5' })" />
    <Avatar :image="image" />
    <Avatar>W</Avatar>
  </div>
</template>
