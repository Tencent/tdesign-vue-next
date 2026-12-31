<script setup lang="ts">
import type { TdTimelineLabelAlign, TdTimelineLayout, TdTimelineMode } from '@tdesign/atomic-shared';
import { ref } from 'vue';
import { Timeline, TimelineItem } from '../index';

const layout = ref<TdTimelineLayout>('vertical');
const labelAlign = ref<TdTimelineLabelAlign>('left');
const mode = ref<TdTimelineMode>('same');

const layoutOptions: Array<{ label: string; value: TdTimelineLayout }> = [
  { label: '垂直时间轴', value: 'vertical' },
  { label: '水平时间轴', value: 'horizontal' },
];
const labelAlignOptions: Array<{ label: string; value: TdTimelineLabelAlign }> = [
  { label: '左对齐', value: 'left' },
  { label: '交错对齐', value: 'alternate' },
  { label: '右对齐', value: 'right' },
];
const modeOptions: Array<{ label: string; value: TdTimelineMode }> = [
  { label: '同侧', value: 'same' },
  { label: '交错', value: 'alternate' },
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
    <div class="flex items-center gap-4">
      <h3>对齐方式</h3>
      <label v-for="option in labelAlignOptions" :key="option.value" class="flex items-center gap-1">
        <input v-model="labelAlign" type="radio" :value="option.value" />
        {{ option.label }}
      </label>
    </div>
    <div class="flex items-center gap-4">
      <h3>label对齐方式</h3>
      <label v-for="option in modeOptions" :key="option.value" class="flex items-center gap-1">
        <input v-model="mode" type="radio" :value="option.value" />
        {{ option.label }}
      </label>
    </div>
    <Timeline :layout="layout" :label-align="labelAlign" :mode="mode">
      <TimelineItem v-for="(item, index) in options" :key="index" :label="item.label" dot-color="primary">
        {{ item.content }}
      </TimelineItem>
    </Timeline>
  </div>
</template>
