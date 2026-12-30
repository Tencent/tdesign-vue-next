<script lang="ts">
import type { DialogTriggerProps } from 'reka-ui';
import { DialogTrigger } from 'reka-ui';
import { BrowseIcon } from 'tdesign-icons-vue-next';
import { computed, onScopeDispose, ref, watch } from 'vue';
import { useImageViewer } from './context';
import { imageViewerClassMap } from './image-viewer.variants';

export type TdImageViewerTriggerProps = DialogTriggerProps;
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewerTrigger' });

const props = withDefaults(defineProps<TdImageViewerTriggerProps>(), { asChild: true });
const ctx = useImageViewer();
const currentImage = computed(() => ctx?.currentImage.value);

// Manage object URL lifecycle for File inputs in a watch (no side effects in computed)
let objectUrl = '';
const objectUrlRef = ref<string | undefined>(undefined);
watch(
  () => {
    const img = currentImage.value;
    return img?.thumbnail || img?.mainImage;
  },
  (raw) => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = '';
    if (raw instanceof File) {
      // SSR or environments without createObjectURL: degrade to no preview image
      if (typeof URL === 'undefined' || !('createObjectURL' in URL)) {
        objectUrlRef.value = undefined;
        return;
      }
      objectUrl = URL.createObjectURL(raw);
      objectUrlRef.value = objectUrl;
    } else {
      objectUrlRef.value = undefined;
    }
  },
  { immediate: true },
);
const triggerSrc = computed<string | undefined>(() => {
  const img = currentImage.value;
  const raw = img?.thumbnail || img?.mainImage;
  if (raw instanceof File) return objectUrlRef.value;
  return raw;
});
onScopeDispose(() => {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});
</script>

<template>
  <DialogTrigger data-slot="image-viewer-trigger" v-bind="props">
    <slot>
      <span :class="imageViewerClassMap.trigger">
        <img :src="triggerSrc" :alt="String(currentImage?.mainImage ?? '')" :class="imageViewerClassMap.triggerImg" />
        <span :class="imageViewerClassMap.triggerMask">
          <BrowseIcon size="16px" />
          <span>预览</span>
        </span>
      </span>
    </slot>
  </DialogTrigger>
</template>
