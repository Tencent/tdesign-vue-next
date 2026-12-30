<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue';
import { Button } from '../../button';
import { Tooltip, TooltipProvider } from '../index';

let timer: ReturnType<typeof setInterval> | undefined;
const timeout = ref(0);
const renderId = ref(0);

watch(renderId, () => {
  timeout.value = 5;
  timer = setInterval(() => {
    timeout.value -= 1;
    if (timeout.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<template>
  <TooltipProvider>
    <Tooltip trigger="click" :duration="5000" :content="`提示在 ${timeout} 秒后消失`">
      <Button variant="outline" :disabled="Boolean(timeout)" @click="renderId += 1"> 定时消失 </Button>
    </Tooltip>
  </TooltipProvider>
</template>
