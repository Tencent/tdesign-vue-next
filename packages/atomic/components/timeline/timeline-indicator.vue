<script lang="ts">
import type { TdTimelineDotColor } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { defaultDotColors } from '@tdesign/atomic-shared';
import { computed, useSlots } from 'vue';
import TSpinner from '../spinner/spinner.vue';
import { timelineClassMap, timelineIndicatorVariants } from './timeline.variants';

export interface TdTimelineIndicatorProps {
  dot?: VNode;
  dotColor?: TdTimelineDotColor;
  loading?: boolean;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTimelineIndicator' });

const props = withDefaults(defineProps<TdTimelineIndicatorProps>(), {
  dotColor: 'primary',
  loading: false,
});

const slots = useSlots();

const isBuiltIn = computed(() => defaultDotColors.some((color) => color === props.dotColor));
const dotStyle = computed(() => (isBuiltIn.value ? {} : { borderColor: props.dotColor }));
const builtInColor = computed(() => defaultDotColors.find((color) => color === props.dotColor) ?? 'primary');

const hasCustomDot = computed(() => !!(slots.dot || props.dot));
const expandIndicator = computed(() => hasCustomDot.value || props.loading);
</script>

<template>
  <div
    data-slot="timeline-indicator"
    :data-dot-color="isBuiltIn ? dotColor : undefined"
    :class="
      timelineIndicatorVariants({
        dotColor: builtInColor,
        hasCustomDot: expandIndicator,
      })
    "
    :style="dotStyle"
  >
    <template v-if="hasCustomDot">
      <div data-slot="timeline-indicator-content" :class="timelineClassMap.indicatorContent">
        <slot name="dot">
          <component :is="dot" />
        </slot>
      </div>
    </template>
    <template v-else-if="loading">
      <div data-slot="timeline-indicator-content" :class="timelineClassMap.indicatorContent">
        <TSpinner :class="timelineClassMap.spinner" />
      </div>
    </template>
  </div>
</template>
