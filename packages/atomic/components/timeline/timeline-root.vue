<script lang="ts">
import type { TdTimelineLabelAlign, TdTimelinePropsBase } from '@tdesign/atomic-shared';
import { resolveTimelineLabelAlign } from '@tdesign/atomic-shared';
import { computed, ref, toRefs } from 'vue';
import { provideTTimelineRootContext } from './timeline.context';
import { timelineRootVariants } from './timeline.variants';

export type TdTimelineRootProps = TdTimelinePropsBase;
</script>

<script setup lang="ts">
defineOptions({ name: 'TTimelineRoot' });

const props = withDefaults(defineProps<TdTimelineRootProps>(), {
  layout: 'vertical',
  mode: 'alternate',
  reverse: false,
  theme: 'default',
});

const itemIds = ref<string[]>([]);

const registerItem = (id: string) => {
  itemIds.value.push(id);
};

const unregisterItem = (id: string) => {
  const index = itemIds.value.indexOf(id);
  if (index !== -1) itemIds.value.splice(index, 1);
};

const labelAlign = computed<TdTimelineLabelAlign>(() => {
  const { layout } = props;
  const resolved = resolveTimelineLabelAlign(props.labelAlign, layout);
  if (props.labelAlign && resolved !== props.labelAlign) {
    console.warn(
      'Timeline',
      layout === 'vertical'
        ? 'If layout is vertical, align should be "left","alternate" or "right"'
        : 'If layout is horizontal, align should be "top","alternate" or "bottom"',
    );
  }
  return resolved;
});

const { layout, mode, reverse, theme } = toRefs(props);
provideTTimelineRootContext({
  layout,
  mode,
  reverse,
  theme,
  labelAlign,
  itemIds,
  registerItem,
  unregisterItem,
});
</script>

<template>
  <ul
    data-slot="timeline-root"
    :data-layout="layout"
    :data-mode="mode"
    :data-reverse="reverse"
    :data-theme="theme"
    :data-label-align="labelAlign"
    :class="timelineRootVariants({ layout, reverse })"
  >
    <slot />
  </ul>
</template>
