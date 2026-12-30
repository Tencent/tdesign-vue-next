<script lang="ts">
import type { TdImageViewerDataProps, TdImageViewerDisplayProps } from '@tdesign/atomic-shared';
import type { DialogRootEmits, DialogRootProps } from 'reka-ui';
import { downloadImage, formatImages } from '@tdesign/atomic-shared';
import { useControllableOpen, useImageViewerController } from '../../shared';
import { DialogRoot, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import { provideImageViewer } from './context';

export interface TdImageViewerRootProps
  extends DialogRootProps,
    TdImageViewerDataProps<unknown>,
    TdImageViewerDisplayProps {
  /**
   * 自定义预览图片下载操作，url 为图片链接。未提供时使用默认下载行为。
   */
  onDownload?: (url: string | File) => void;
}

export type TdImageViewerRootEmits = DialogRootEmits;
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewerRoot' });

const emits = defineEmits<TdImageViewerRootEmits>();
const props = withDefaults(defineProps<TdImageViewerRootProps>(), {
  open: undefined,
  defaultOpen: false,
  mode: 'modal',
  // DialogOverlay only mounts when modal is true, so the default must stay true
  // (modeless still forces it off).
  modal: true,
  images: () => [],
  defaultIndex: 0,
  imageScale: () => ({ max: 2, min: 0.5, step: 0.2, defaultScale: 1 }),
});
const forwarded = useForwardPropsEmits(props, emits);
const resolvedModal = computed(() => (props.mode === 'modeless' ? false : props.modal));
const images = computed(() => formatImages(props.images));
const {
  currentIndex,
  isMultiple,
  scale,
  rotate,
  mirror,
  translate,
  onPrev,
  onNext,
  onIndexChange,
  onZoomIn,
  onZoomOut,
  resetScale,
  onRotate,
  resetRotate,
  onMirror,
  resetMirror,
  onDragStart,
  resetTranslate,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  resetTransform,
} = useImageViewerController(
  props,
  computed(() => images.value.length),
);

const currentImage = computed(() => images.value[currentIndex.value] ?? { mainImage: '' });
const onDownload = () => {
  const img = currentImage.value;
  if (!img?.mainImage) return;
  // legacy: a custom `onDownload` replaces the default download behavior.
  if (props.onDownload) {
    props.onDownload(img.mainImage);
    return;
  }
  downloadImage(img.mainImage);
};

const { isOpen, setOpen } = useControllableOpen(props, emits, 'open');

provideImageViewer({
  open: isOpen,
  images,
  currentIndex,
  currentImage,
  isMultiple,
  title: computed(() => props.title),
  onPrev,
  onNext,
  onIndexChange,
  scale,
  onZoomIn,
  onZoomOut,
  resetScale,
  rotate,
  onRotate,
  resetRotate,
  mirror,
  onMirror,
  resetMirror,
  translate,
  onDragStart,
  resetTranslate,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onDownload,
  resetTransform,
});

const openViewer = (index?: number) => {
  if (typeof index === 'number') onIndexChange(index);
  setOpen(true);
};
const closeViewer = () => {
  setOpen(false);
};
</script>

<template>
  <DialogRoot
    data-slot="image-viewer-root"
    v-bind="forwarded"
    :modal="resolvedModal"
    :open="isOpen"
    @update:open="setOpen"
  >
    <slot :open="isOpen" :open-viewer="openViewer" :close-viewer="closeViewer" />
  </DialogRoot>
</template>
