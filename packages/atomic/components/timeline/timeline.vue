<script lang="ts">
import type { TdTimelinePropsBase } from '@tdesign/atomic-shared';
import { useForwardProps } from 'reka-ui';
import TTimelineRoot from './timeline-root.vue';
import { timelineClassMap } from './timeline.variants';

export type TdTimelineProps = TdTimelinePropsBase;
</script>

<script setup lang="ts">
defineOptions({ name: 'TTimeline' });

const props = defineProps<TdTimelineProps>();
const forwarded = useForwardProps(props);
</script>

<template>
  <div data-slot="timeline" :class="timelineClassMap.facade">
    <TTimelineRoot v-bind="forwarded">
      <slot />
    </TTimelineRoot>
  </div>
</template>
