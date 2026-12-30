<script lang="ts">
import type { AvatarImageProps } from 'reka-ui';
import type { CSSProperties } from 'vue';
import { AvatarImage } from 'reka-ui';
import { computed } from 'vue';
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

const resolvedAlt = computed(() => props.alt || tdContext.imageProps.value?.alt || tdContext.alt.value);
const resolvedReferrerPolicy = computed(() => props.referrerPolicy ?? tdContext.imageProps.value?.referrerpolicy);
const resolvedStyle = computed<CSSProperties | undefined>(() => {
  const fit = tdContext.imageProps.value?.fit;
  const position = tdContext.imageProps.value?.position;
  if (!fit && !position) return undefined;
  return {
    ...(fit ? { objectFit: fit as CSSProperties['objectFit'] } : {}),
    ...(position ? { objectPosition: position } : {}),
  };
});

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
    :alt="resolvedAlt"
    :referrer-policy="resolvedReferrerPolicy"
    :style="resolvedStyle"
    :class="avatarClassMap.image"
    @error="onImageError"
  />
</template>
