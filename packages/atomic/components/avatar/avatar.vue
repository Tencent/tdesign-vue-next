<script lang="ts">
import type { TdAvatarPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { RenderStringOrComponent } from '../../shared';
import { useElementSize, watchImmediate } from '@vueuse/core';
import { computed, nextTick, onMounted, ref } from 'vue';
import TAvatarImage from './avatar-image.vue';
import TAvatarRoot from './avatar-root.vue';
import { avatarClassMap } from './avatar.variants';

export type TdAvatarProps = TdAvatarPropsBase<VNode>;
</script>

<script setup lang="ts">
defineOptions({ name: 'TAvatar' });

const props = defineProps<TdAvatarProps>();

const doubleGap = 8;
const scale = ref(1);
const rootRef = ref<HTMLElement>();
const childRef = ref<HTMLElement>();

const { width: avatarWidth } = useElementSize(rootRef);
const { width: avatarChildWidth } = useElementSize(childRef);

function setScaleParams() {
  if (!avatarWidth.value || !avatarChildWidth.value) return;
  scale.value =
    avatarChildWidth.value > avatarWidth.value - doubleGap
      ? (avatarWidth.value - doubleGap) / avatarChildWidth.value
      : 1;
}

onMounted(() => {
  nextTick(setScaleParams);
});

watchImmediate([avatarWidth, avatarChildWidth], () => {
  nextTick(setScaleParams);
});

const contentOrDefault = computed(() => props.content || props.default);
</script>

<template>
  <TAvatarRoot
    ref="rootRef"
    :style="{ '--local-scale': scale }"
    :size="size"
    :shape="shape"
    :alt="alt"
    :on-error="onError"
    :hide-on-load-failed="hideOnLoadFailed"
    :image-props="imageProps"
  >
    <slot>
      <TAvatarImage v-if="image" :src="image" :alt="alt" />
      <RenderStringOrComponent
        v-else-if="contentOrDefault"
        ref="childRef"
        :content="contentOrDefault"
        :class="avatarClassMap.content"
      />
      <component :is="icon" v-else-if="icon" />
    </slot>
  </TAvatarRoot>
</template>
