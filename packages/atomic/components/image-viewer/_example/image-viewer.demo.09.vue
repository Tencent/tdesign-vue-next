<script setup lang="ts">
import { BrowseIcon } from 'tdesign-icons-vue-next';
import { ImageViewer } from '../index';

const img = { mainImage: 'https://tdesign.gtimg.com/demo/tdesign-logo.svg', isSvg: true };
</script>

<template>
  <div>
    <div
      class="relative m-2.5 flex size-40 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-component-border"
    >
      <ImageViewer :images="[img]" :z-index="10000">
        <template #trigger="{ open }">
          <div class="group relative flex size-full items-center justify-center">
            <img :src="img.mainImage" alt="test" class="absolute max-h-full max-w-full cursor-pointer" />
            <div
              class="absolute inset-0 flex items-center justify-center bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
              @click="open()"
            >
              <span class="flex items-center gap-1"><BrowseIcon size="1.4em" /> 预览</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>
  </div>
</template>
