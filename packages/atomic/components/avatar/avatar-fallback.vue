<script lang="ts">
import type { AvatarFallbackProps } from 'reka-ui';
import { AvatarFallback } from 'reka-ui';
import { avatarClassMap } from './avatar.variants';

export type TdAvatarFallbackProps = AvatarFallbackProps;
</script>

<script setup lang="ts">
defineOptions({ name: 'TAvatarFallback' });

const props = withDefaults(defineProps<TdAvatarFallbackProps>(), { as: 'span', delayMs: 600 });
</script>

<template>
  <AvatarFallback data-slot="avatar-fallback" v-bind="props" :class="avatarClassMap.fallback">
    <slot />
  </AvatarFallback>
</template>
