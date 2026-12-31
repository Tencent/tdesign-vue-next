<script lang="ts">
import type { TdTimelineItemPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { resolveTimelineLabelAlign } from '@tdesign/atomic-shared';
import { computed, onBeforeUnmount, useSlots } from 'vue';
import { useId } from 'reka-ui';
import TTimelineIndicator from './timeline-indicator.vue';
import { injectTTimelineRootContext } from './timeline.context';
import {
  timelineContentVariants,
  timelineItemVariants,
  timelineLabelVariants,
  timelineLineVariants,
  timelineWrapperVariants,
} from './timeline.variants';

export type TdTimelineItemProps = TdTimelineItemPropsBase<VNode>;
</script>

<script setup lang="ts">
defineOptions({ name: 'TTimelineItem' });

const props = withDefaults(defineProps<TdTimelineItemProps>(), {
  dotColor: 'primary',
  loading: false,
});

const slots = useSlots();

const rootCtx = injectTTimelineRootContext();
const { layout, mode, reverse, theme, labelAlign: rootLabelAlign, itemIds } = rootCtx;

const itemId = useId();
rootCtx.registerItem(itemId);
onBeforeUnmount(() => rootCtx.unregisterItem(itemId));

const renderAlign = computed(() =>
  props.labelAlign ? resolveTimelineLabelAlign(props.labelAlign, layout.value) : rootLabelAlign.value,
);

const TIMELINE_POSITIONS = {
  horizontal: ['top', 'bottom'],
  vertical: ['left', 'right'],
} as const;

const position = computed(() => {
  const align = renderAlign.value;
  if (align !== 'alternate') return align;

  let index = itemIds.value.indexOf(itemId);
  if (index < 0) {
    index = 0;
  } else if (reverse.value) {
    index = itemIds.value.length - 1 - index;
  }
  return TIMELINE_POSITIONS[layout.value][index % 2];
});

const alternate = computed(() => renderAlign.value === 'alternate');

const labelGutter = computed<'none' | 'left' | 'right'>(() => {
  if (layout.value !== 'vertical' || mode.value !== 'alternate' || alternate.value) {
    return 'none';
  }
  return position.value === 'right' ? 'right' : 'left';
});

const hasLabel = computed(() => !!(slots.label || props.label));
</script>

<template>
  <li
    data-slot="timeline-item"
    :data-position="position"
    :class="timelineItemVariants({ layout, position, alternate })"
    @click="onClick?.({ e: $event, item: { ...props } })"
  >
    <div
      v-if="mode === 'alternate' && hasLabel"
      data-slot="timeline-label"
      :class="timelineLabelVariants({ mode, position, alternate })"
    >
      <slot name="label">{{ label }}</slot>
    </div>

    <div data-slot="timeline-wrapper" :class="timelineWrapperVariants({ layout, labelGutter })">
      <TTimelineIndicator :dot="dot" :dot-color="dotColor" :loading="loading">
        <template v-if="$slots.dot" #dot>
          <slot name="dot" />
        </template>
      </TTimelineIndicator>
      <div data-slot="timeline-line" :class="timelineLineVariants({ layout, theme })" aria-hidden="true" />
    </div>

    <div data-slot="timeline-content" :class="timelineContentVariants({ layout, position })">
      <slot>{{ content }}</slot>

      <div
        v-if="mode === 'same' && hasLabel"
        data-slot="timeline-label"
        :class="timelineLabelVariants({ mode, position, alternate })"
      >
        <slot name="label">{{ label }}</slot>
      </div>
    </div>
  </li>
</template>
