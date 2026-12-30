<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '../../button';
import { ImageViewer } from '../index';

const visible = ref(false);
const img = 'https://tdesign.gtimg.com/demo/demo-image-1.png';

function open() {
  visible.value = true;
}
</script>

<template>
  <div>
    <!-- 对齐原版：v-model:visible 受控 + 自定义 trigger（原版为函数式 trigger，这里用 #trigger slot 等价实现） -->
    <ImageViewer v-model:visible="visible" :images="[img]" :z-index="10000">
      <template #trigger>
        <Button @click="open()">预览单张图片</Button>
      </template>
    </ImageViewer>
  </div>
</template>
