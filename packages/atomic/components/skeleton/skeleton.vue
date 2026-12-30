<script lang="ts">
import type { VNode } from 'vue';
import type { TdSkeletonPropsBase } from '@tdesign/atomic-shared';
import { getSkeletonItemStyle, parseSkeletonCols, skeletonConstMap } from '@tdesign/atomic-shared';
import { computed, ref, watch } from 'vue';
import { RenderStringOrComponent } from '../../shared';
import { skeletonClassMap, skeletonItemVariants } from './skeleton.variants';

export type TdSkeletonProps = TdSkeletonPropsBase<VNode>;
</script>

<script setup lang="ts">
defineOptions({ name: 'TSkeleton' });

const props = withDefaults(defineProps<TdSkeletonProps>(), {
  loading: true,
  animation: 'gradient',
  delay: 0,
  theme: 'text',
});

const visible = ref(false);

let timer = 0;

watch(
  () => props.loading,
  (bool) => {
    if (!bool) {
      if (timer) clearTimeout(timer);
      visible.value = false;
      return;
    }
    if (props.delay > 0) {
      timer = window.setTimeout(() => {
        if (timer) clearTimeout(timer);
        visible.value = true;
      }, props.delay);
    } else {
      visible.value = true;
    }
  },
  { immediate: true },
);

const rows = computed(() => {
  const rowCol = props.rowCol || skeletonConstMap.themeMap[props.theme ?? 'text'];
  return rowCol.map((item) => parseSkeletonCols(item));
});
</script>

<template>
  <div data-slot="skeleton">
    <template v-if="loading && visible">
      <div v-for="(row, index) in rows" :key="index" data-slot="skeleton-row" :class="skeletonClassMap.row">
        <div
          v-for="(item, ci) in row"
          :key="ci"
          data-slot="skeleton-item"
          :class="skeletonItemVariants({ animation, type: item.type })"
          :style="getSkeletonItemStyle(item)"
        >
          <RenderStringOrComponent v-if="item.content" :content="item.content" />
        </div>
      </div>
    </template>
    <slot v-else>
      <RenderStringOrComponent v-if="content" :content="content" />
    </slot>
  </div>
</template>
