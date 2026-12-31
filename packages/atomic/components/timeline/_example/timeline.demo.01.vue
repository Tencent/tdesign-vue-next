<script setup lang="ts">
import type { TdTimelineLayout } from '@tdesign/atomic-shared';
import { ref } from 'vue';
import { Timeline, TimelineItem } from '../index';

const layout = ref<TdTimelineLayout>('vertical');

const layoutOptions: Array<{ label: string; value: TdTimelineLayout }> = [
  { label: '垂直时间轴', value: 'vertical' },
  { label: '水平时间轴', value: 'horizontal' },
];

const options = [
  { label: '2022-01-01', content: '事件一' },
  { label: '2022-02-01', content: '事件二' },
  { label: '2022-03-01', content: '事件三' },
  { label: '2022-04-01', content: '事件四' },
];
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="flex items-center gap-4">
      <h3>时间轴方向</h3>
      <label v-for="option in layoutOptions" :key="option.value" class="flex items-center gap-1">
        <input v-model="layout" type="radio" :value="option.value" />
        {{ option.label }}
      </label>
    </div>
    <Timeline :layout="layout" mode="same">
      <TimelineItem v-for="(item, index) in options" :key="index" :label="item.label" dot-color="primary">
        {{ item.content }}
      </TimelineItem>
    </Timeline>
  </div>
</template>
