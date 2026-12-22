<script setup lang="ts">
import { UserIcon } from 'tdesign-icons-vue-next';
import { h } from 'vue';
import { Avatar, AvatarGroup, TAvatar } from '../index';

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
      <!-- 或者用命名空间版本 -->
      <TAvatar.Group size="large">
        <TAvatar.Root>
          <TAvatar.Image :src="image" />
        </TAvatar.Root>
        <TAvatar.Root>W</TAvatar.Root>
        <TAvatar.Root>
          <UserIcon class="text-5" />
        </TAvatar.Root>
      </TAvatar.Group>
    </div>
  </div>
</template>
