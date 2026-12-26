<script setup lang="ts">
import { Timeline, TimelineItem } from '../index';

const commonStyle = {
  fontSize: '12px',
  color: 'rgba(0,0,0,.6)',
};
</script>

<template>
  <Timeline mode="same">
    <TimelineItem label="2022-01-01">
      <div>事件一</div>
      <div :style="commonStyle">事件一自定义内容</div>
    </TimelineItem>
    <TimelineItem label="2022-02-01">
      <div>事件二</div>
      <div :style="commonStyle">事件二自定义内容</div>
    </TimelineItem>
    <TimelineItem label="2022-03-01">
      <div>事件三</div>
      <div :style="commonStyle">事件三自定义内容</div>
    </TimelineItem>
    <TimelineItem label="2022-04-01">
      <div>事件四</div>
      <div :style="commonStyle">事件四自定义内容</div>
    </TimelineItem>
  </Timeline>
</template>
