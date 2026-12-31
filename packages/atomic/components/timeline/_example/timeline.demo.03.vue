<script setup lang="ts">
import type { TdTimelineTheme } from '@tdesign/atomic-shared';
import { HeartIcon, HomeIcon, TipsIcon, UserIcon } from 'tdesign-icons-vue-next';
import { h, ref } from 'vue';
import { Timeline, TimelineItem } from '../index';

const color = '#0052d9';
const dot = ref<TdTimelineTheme>('default');
const themeOptions: Array<{ label: string; value: TdTimelineTheme }> = [
  { label: '默认样式', value: 'default' },
  { label: '点状样式', value: 'dot' },
];
const options = [
  { label: '2022-01-01', content: '事件一', Dot: TipsIcon },
  { label: '2022-02-01', content: '事件二', Dot: UserIcon },
  { label: '2022-03-01', content: '事件三', Dot: HeartIcon },
  { label: '2022-04-01', content: '事件四', Dot: HomeIcon },
];
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="flex items-center gap-4">
      <h3>时间轴样式</h3>
      <label v-for="option in themeOptions" :key="option.value" class="flex items-center gap-1">
        <input v-model="dot" type="radio" :value="option.value" />
        {{ option.label }}
      </label>
    </div>
    <Timeline mode="same" :theme="dot">
      <TimelineItem
        v-for="(item, index) in options"
        :key="index"
        :label="item.label"
        :dot="h(item.Dot, { size: 'medium', style: { color } })"
        dot-color="primary"
      >
        {{ item.content }}
      </TimelineItem>
    </Timeline>
  </div>
</template>
