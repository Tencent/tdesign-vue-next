<script setup lang="ts">
import { UserIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Avatar, AvatarGroup } from '../index';

const image = 'https://tdesign.gtimg.com/site/avatar.jpg';
</script>

<template>
  <div class="flex flex-col gap-10">
    <div class="flex gap-10">
      <AvatarGroup>
        <Avatar :image="image" />
        <Avatar>W</Avatar>
        <Avatar :icon="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>

    <div class="flex gap-10">
      <AvatarGroup cascading="left-up">
        <Avatar :image="image" />
        <Avatar>W</Avatar>
        <Avatar :icon="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>
  </div>
</template>
