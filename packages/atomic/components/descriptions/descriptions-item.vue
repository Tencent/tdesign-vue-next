<script lang="ts">
import { clamp } from '@tdesign/atomic-shared';
import { computed } from 'vue';
import { injectTDescriptionsContext } from './descriptions.context';
import {
  descriptionsCellVariants,
  descriptionsContentVariants,
  descriptionsLabelVariants,
} from './descriptions.variants';
import { horizontalContentSpan } from './descriptions.context';
</script>

<script setup lang="ts">
defineOptions({ name: 'TDescriptionsItem' });

const props = withDefaults(
  defineProps<{
    label?: string;
    span?: number;
  }>(),
  {
    span: 1,
  },
);

const ctx = injectTDescriptionsContext(null);

const itemSpan = computed(() => clamp(props.span, 1, ctx?.column.value ?? 1));
const colonStr = computed(() => (ctx?.colon.value ? ctx.colonText.value : ''));
const isHv = computed(() => ctx?.layout.value === 'horizontal' && ctx.itemLayout.value === 'vertical');
const isHh = computed(() => ctx?.layout.value === 'horizontal' && ctx.itemLayout.value === 'horizontal');
const contentColSpan = computed(() => horizontalContentSpan(itemSpan.value, ctx?.column.value ?? 1));

const labelClass = computed(() =>
  descriptionsLabelVariants({
    bordered: ctx?.bordered.value ?? false,
    size: ctx?.size.value ?? 'medium',
  }),
);
const contentClass = computed(() =>
  descriptionsContentVariants({
    bordered: ctx?.bordered.value ?? false,
    size: ctx?.size.value ?? 'medium',
  }),
);
const cellClass = computed(() => descriptionsCellVariants({ itemLayout: ctx?.itemLayout.value ?? 'horizontal' }));
</script>

<template>
  <template v-if="isHh">
    <div data-slot="descriptions-label" :class="labelClass" :style="ctx?.labelStyle.value">
      {{ label }}{{ colonStr }}
    </div>
    <div
      data-slot="descriptions-content"
      :class="contentClass"
      :style="{ gridColumn: `span ${contentColSpan}`, ...ctx?.contentStyle.value }"
    >
      <slot />
    </div>
  </template>
  <template v-else-if="isHv">
    <div
      data-slot="descriptions-label"
      :class="labelClass"
      :style="{ gridColumn: `span ${itemSpan}`, ...ctx?.labelStyle.value }"
    >
      {{ label }}{{ colonStr }}
    </div>
    <div
      data-slot="descriptions-content"
      :class="contentClass"
      :style="{ gridColumn: `span ${itemSpan}`, ...ctx?.contentStyle.value }"
    >
      <slot />
    </div>
  </template>
  <div v-else data-slot="descriptions-cell" :class="cellClass" :style="{ gridColumn: `span ${itemSpan}` }">
    <div data-slot="descriptions-label" :class="labelClass" :style="ctx?.labelStyle.value">
      {{ label }}{{ colonStr }}
    </div>
    <div data-slot="descriptions-content" :class="contentClass" :style="ctx?.contentStyle.value">
      <slot />
    </div>
  </div>
</template>
