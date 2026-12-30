<script setup lang="ts">
import { BrowseIcon } from 'tdesign-icons-vue-next';
import { ref } from 'vue';
import { ImageViewer } from '../index';

const visible1 = ref(false);
const visible2 = ref(false);

const img = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const images = [
  {
    mainImage: 'https://tdesign.gtimg.com/demo/demo-image-2.png',
    thumbnail: 'https://tdesign.gtimg.com/demo/demo-image-1.png',
  },
];
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <div class="relative size-40 overflow-hidden rounded border-4 border-solid border-component-border">
      <ImageViewer v-model:visible="visible1" :images="images">
        <template #trigger>
          <div class="group relative flex size-full items-center justify-center">
            <img :src="img" alt="test" class="absolute max-h-full max-w-full cursor-pointer" />
            <div
              class="absolute inset-0 flex items-center justify-center bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
              @click="visible1 = true"
            >
              <span class="flex items-center gap-1"><BrowseIcon size="1.4em" /> 预览</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>

    <div class="relative size-40 overflow-hidden rounded border-4 border-solid border-component-border">
      <ImageViewer v-model:visible="visible2" :images="[images[0].mainImage]">
        <template #trigger>
          <div class="group relative flex size-full items-center justify-center">
            <img :src="img" alt="test" class="absolute max-h-full max-w-full cursor-pointer" />
            <div
              class="absolute inset-0 flex items-center justify-center bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
              @click="visible2 = true"
            >
              <span class="flex items-center gap-1"><BrowseIcon size="1.4em" /> 预览</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>
  </div>
</template>
