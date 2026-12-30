<script setup lang="ts">
import { BrowseIcon } from 'tdesign-icons-vue-next';
import { ref } from 'vue';
import { ImageViewer } from '../index';

const img1 = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const img2 = 'https://tdesign.gtimg.com/demo/demo-image-2.png';
const img3 = 'https://tdesign.gtimg.com/demo/demo-image-3.png';

const images = ref([img1, img2, img3]);
</script>

<template>
  <div class="flex flex-wrap">
    <ImageViewer v-for="(img, index) in images" :key="img" :default-index="index" :images="images" :z-index="10000">
      <template #trigger="{ open }">
        <div
          class="group relative m-2.5 flex size-40 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-component-border"
        >
          <img :src="img" alt="test" class="absolute max-h-full max-w-full cursor-pointer" />
          <div
            class="absolute inset-0 flex items-center justify-center bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
            @click="open(index)"
          >
            <span class="flex items-center gap-1"><BrowseIcon size="1.4em" /> 预览</span>
          </div>
        </div>
      </template>
    </ImageViewer>
  </div>
</template>
