<script setup lang="ts">
import { ImageViewer } from '../index';

const images = ['https://tdesign.gtimg.com/demo/demo-image-1.png'];
</script>

<template>
  <div
    class="m-2.5 flex size-40 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-component-border"
  >
    <ImageViewer :images="images" :z-index="10000" />
  </div>
</template>
