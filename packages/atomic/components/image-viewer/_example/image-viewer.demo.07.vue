<script setup lang="ts">
import { BrowseIcon, ImageErrorIcon } from 'tdesign-icons-vue-next';
import { reactive } from 'vue';
import { ImageViewer } from '../index';

const img = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const images: string[] = [
  img,
  'https://tdesign.gtimg.com/demo/demo-image-error1.png',
  'https://tdesign.gtimg.com/demo/demo-image-error2.png',
  'https://tdesign.gtimg.com/demo/demo-image-error3.png',
];

const isError = reactive([false, false, false, false]);
const onError = (index: number) => {
  isError[index] = true;
};
</script>

<template>
  <div class="flex flex-wrap">
    <template v-for="(image, index) in images" :key="index">
      <!-- 加载失败占位（无边框，仅背景色） -->
      <div
        v-if="isError[index]"
        class="relative m-2.5 flex size-40 flex-col items-center justify-center gap-2 rounded-md bg-component-disabled text-text-disabled"
      >
        <ImageErrorIcon size="2em" />
        <span class="text-sm">图片无法显示</span>
      </div>
      <!-- 正常缩略图 -->
      <div
        v-else
        class="relative m-2.5 flex size-40 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-component-border cursor-pointer"
      >
        <ImageViewer :images="images" :default-index="index" :z-index="10000">
          <template #trigger="{ open }">
            <div class="group relative flex size-full items-center justify-center">
              <img
                :src="image"
                alt="test"
                class="absolute max-h-full max-w-full cursor-pointer"
                @error="onError(index)"
              />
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
    </template>
  </div>
</template>
