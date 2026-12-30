<script lang="ts">
import type { TdAvatarRootContextBase, TdAvatarRootPropsBase } from '@tdesign/atomic-shared';
import type { AvatarRootProps } from 'reka-ui';
import type { ToRefs } from 'vue';
import { isCustomAvatarSize } from '@tdesign/atomic-shared';
import { reactiveOmit } from '@vueuse/core';
import { AvatarRoot, createContext, useForwardProps } from 'reka-ui';
import { computed, ref, toRefs, watch } from 'vue';
import { injectTAvatarGroupContext } from './avatar-group.vue';
import { avatarVariants } from './avatar.variants';

export interface TdAvatarRootProps extends AvatarRootProps, TdAvatarRootPropsBase {}

export type TdAvatarRootContext = Required<ToRefs<TdAvatarRootContextBase>>;

export const [injectTAvatarRootContext, provideTAvatarRootContext] = createContext<TdAvatarRootContext>('TAvatarRoot');
</script>

<script setup lang="ts">
defineOptions({ name: 'TAvatarRoot' });

const props = withDefaults(defineProps<TdAvatarRootProps>(), {
  as: 'span',
  shape: 'circle',
  hideOnLoadFailed: false,
});
const forwarded = useForwardProps(reactiveOmit(props, 'size', 'shape', 'imageProps'));

const tdGroupContext = injectTAvatarGroupContext(null);

const hideOnFailed = ref(false);
watch(
  () => props.image,
  (val) => {
    if (!val) return;
    hideOnFailed.value = false;
  },
);

const avatarSize = computed(() => props.size || tdGroupContext?.size.value || 'medium');
const isCustomSize = computed(() => isCustomAvatarSize(avatarSize.value));
const size = computed(() => (isCustomSize.value ? 'custom' : (avatarSize.value as 'small' | 'medium' | 'large')));

const localStyle = computed(() =>
  isCustomSize.value
    ? {
        '--local-size': avatarSize.value,
        '--local-font-size': `${Number.parseInt(avatarSize.value, 10) / 2}px`,
      }
    : {},
);

const { alt, onError, hideOnLoadFailed, imageProps } = toRefs(props);
provideTAvatarRootContext({ alt, onError, hideOnFailed, hideOnLoadFailed, imageProps });
</script>

<template>
  <AvatarRoot data-slot="avatar-root" v-bind="forwarded" :class="avatarVariants({ size, shape })" :style="localStyle">
    <slot />
  </AvatarRoot>
</template>
