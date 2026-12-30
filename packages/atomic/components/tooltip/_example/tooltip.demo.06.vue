<script setup lang="ts">
import { ref } from 'vue';
import { Tooltip, TooltipProvider } from '../index';

interface VirtualElement {
  getBoundingClientRect: () =>
    | DOMRect
    | {
        width: number;
        height: number;
        x: number;
        y: number;
        top: number;
        left: number;
        right: number;
        bottom: number;
      };
}

const virtualRef = ref<VirtualElement>();

function onMouseMove(e: MouseEvent) {
  virtualRef.value = {
    getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: e.clientX,
        y: e.clientY,
        top: e.clientY,
        left: e.clientX,
        right: e.clientX,
        bottom: e.clientY,
      };
    },
  };
}
</script>

<template>
  <TooltipProvider>
    <Tooltip content="文案比较长长长确实很长" side="bottom" :reference="virtualRef">
      <a href="#" @mousemove="onMouseMove">文案比较长...</a>
    </Tooltip>
  </TooltipProvider>
</template>
