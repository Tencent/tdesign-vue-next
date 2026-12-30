<script setup lang="ts">
import { DialogClose } from 'reka-ui';
import { CloseIcon } from 'tdesign-icons-vue-next';
import { imageViewerClassMap } from './image-viewer.variants';

defineOptions({ name: 'TImageViewerClose' });
</script>

<template>
  <DialogClose data-slot="image-viewer-close" :class="imageViewerClassMap.closeBtn">
    <slot>
      <CloseIcon />
    </slot>
  </DialogClose>
</template>
