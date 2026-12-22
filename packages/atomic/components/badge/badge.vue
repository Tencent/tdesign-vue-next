<script lang="ts">
import type { TdBadgePropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { RenderStringOrComponent } from '../../shared';
import { computed } from 'vue';
import { badgeClassMap, badgeVariants } from './badge.variants';

export type TdBadgeProps = TdBadgePropsBase<VNode>;
</script>

<script setup lang="ts">
defineOptions({ name: 'TBadge', inheritAttrs: false });

const props = withDefaults(defineProps<TdBadgeProps>(), {
  count: 0,
  maxCount: 99,
});

const displayCount = computed(() => {
  if (Number.isNaN(Number(props.count))) return props.count;
  const n = Number(props.count);
  return n > props.maxCount ? `${props.maxCount}+` : n;
});

const isHidden = computed(() => !props.dot && !props.showZero && [0, '0'].includes(String(displayCount.value)));

const supStyle = computed(() => {
  if (!props.offset) return;
  const [x, y] = props.offset;
  return {
    ['--td-badge-offset-x']: Number.isNaN(Number(x)) ? String(x) : `${x}px`,
    ['--td-badge-offset-y']: Number.isNaN(Number(y)) ? String(y) : `${y}px`,
  };
});
</script>

<template>
  <div data-slot="badge" :class="badgeClassMap.wrapper">
    <slot />
    <sup
      v-if="!isHidden"
      v-bind="$attrs"
      data-slot="badge-indicator"
      :class="badgeVariants({ shape, size, dot })"
      :style="supStyle"
    >
      <RenderStringOrComponent v-if="!dot" :content="displayCount" />
    </sup>
  </div>
</template>
