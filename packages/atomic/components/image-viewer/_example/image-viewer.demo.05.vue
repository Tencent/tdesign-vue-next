<script setup lang="ts">
import { BrowseIcon } from 'tdesign-icons-vue-next';
import { ImageViewer } from '../index';

const img1 = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const img2 = 'https://tdesign.gtimg.com/demo/demo-image-2.png';
const img3 = 'https://tdesign.gtimg.com/demo/demo-image-3.png';
const images = [img1, img2, img3];
const title = '相册封面标题';
</script>

<template>
  <div
    class="relative m-2.5 flex size-60 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-component-border"
  >
    <ImageViewer :images="images" :title="title">
      <template #trigger="{ open }">
        <div class="group relative flex size-full items-center justify-center cursor-pointer">
          <img :src="img1" alt="test" class="absolute max-h-full max-w-full cursor-pointer" />
          <div
            class="absolute inset-0 flex items-center justify-center bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
            @click="open()"
          >
            <span class="flex items-center gap-1"><BrowseIcon size="1.4em" /> 预览</span>
          </div>
          <div
            class="absolute inset-x-0 bottom-0 flex h-14 items-center bg-gradient-to-t from-black/40 to-transparent px-4 text-white"
          >
            <span class="flex-1">{{ title }}</span>
          </div>
        </div>
      </template>
    </ImageViewer>
  </div>
</template>
