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
    :size="props.size"
    :shape="props.shape"
    :alt="props.alt"
    :on-error="props.onError"
    :hide-on-load-failed="props.hideOnLoadFailed"
  >
    <slot>
      <TAvatarImage v-if="props.image" :src="props.image" :alt="props.alt" />
      <RenderStringOrComponent
        v-else-if="contentOrDefault"
        ref="childRef"
        :content="contentOrDefault"
        :class="avatarClassMap.content"
      />
      <component :is="props.icon" v-else-if="props.icon" />
    </slot>
  </TAvatarRoot>
</template>
