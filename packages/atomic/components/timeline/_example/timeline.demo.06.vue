<script setup lang="ts">
import { ref } from 'vue';
import { Timeline, TimelineItem } from '../index';

const loading = ref(false);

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
      <h3>加载中</h3>
      <input v-model="loading" type="checkbox" />
    </div>
    <Timeline mode="same">
      <TimelineItem
        v-for="(item, index) in options"
        :key="index"
        :loading="loading"
        :label="item.label"
        dot-color="primary"
      >
        {{ item.content }}
      </TimelineItem>
    </Timeline>
  </div>
</template>
