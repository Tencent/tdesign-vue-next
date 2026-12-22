<script lang="ts">
import type { AvatarImageProps } from 'reka-ui';
import { AvatarImage } from 'reka-ui';
import { injectTAvatarRootContext } from './avatar-root.vue';
import { avatarClassMap } from './avatar.variants';

export interface TdAvatarImageProps extends AvatarImageProps {
  alt?: string;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TAvatarImage' });

const props = defineProps<TdAvatarImageProps>();

const tdContext = injectTAvatarRootContext();

function onImageError(e: Event) {
  tdContext.hideOnFailed.value = tdContext.hideOnLoadFailed.value;
  tdContext.onError?.value?.({ e });
}
</script>

<template>
  <AvatarImage
    v-if="!tdContext.hideOnFailed.value"
    data-slot="avatar-image"
    v-bind="props"
    :alt="props.alt || tdContext.alt.value"
    :class="avatarClassMap.image"
    @error="onImageError"
  />
</template>
