<script setup lang="ts">
import { EllipsisIcon, UserIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Avatar, AvatarGroup } from '../index';

const image = 'https://tdesign.gtimg.com/site/avatar.jpg';
</script>

<template>
  <div class="flex flex-col gap-10">
    <div class="flex gap-10">
      <AvatarGroup size="large" :max="2">
        <Avatar :image="image" />
        <Avatar content="Avatar" />
        <Avatar :content="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>

    <div class="flex gap-10">
      <AvatarGroup size="large" :max="2">
        <Avatar :image="image" />
        <Avatar content="Avatar" />
        <Avatar v-for="i in 100" :key="i" :content="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>

    <div class="flex gap-10">
      <AvatarGroup size="large" :max="2" :collapse-avatar="h(EllipsisIcon)">
        <Avatar :image="image" />
        <Avatar content="Avatar" />
        <Avatar :icon="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>

    <div class="flex gap-10">
      <AvatarGroup size="large" :max="2" collapse-avatar="more">
        <Avatar :image="image" />
        <Avatar content="Avatar" />
        <Avatar :icon="h(UserIcon, { class: 'text-5' })" />
      </AvatarGroup>
    </div>
  </div>
</template>
