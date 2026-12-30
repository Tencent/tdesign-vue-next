<script lang="ts">
import { MirrorIcon, RotationIcon, ZoomOutIcon, ZoomInIcon, ImageIcon, DownloadIcon } from 'tdesign-icons-vue-next';
import { computed, ref } from 'vue';
import { Tooltip, TooltipProvider } from '../tooltip';
import { useImageViewer } from './context';
import { imageViewerClassMap } from './image-viewer.variants';

export interface TdImageViewerFooterProps {
  /** 是否显示下载按钮，默认 true */
  showDownload?: boolean;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewerFooter' });

const props = withDefaults(defineProps<TdImageViewerFooterProps>(), {
  showDownload: true,
});

const ctx = useImageViewer();

const scalePercent = computed(() => {
  if (!ctx) return 100;
  return Math.round(ctx.scale.value * 100);
});

const footerRef = ref<HTMLElement | null>(null);

// legacy: the download button is shown only when the current image allows it
// (`download !== false`, defaults to true via formatImages).
const canDownload = computed(() => props.showDownload && ctx?.currentImage.value?.download !== false);
</script>

<template>
  <div v-if="ctx" ref="footerRef" data-slot="image-viewer-footer" :class="imageViewerClassMap.footer">
    <TooltipProvider :delay-duration="300">
      <div :class="imageViewerClassMap.footerContent">
        <Tooltip content="镜像" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.onMirror">
            <MirrorIcon size="medium" />
          </button>
        </Tooltip>

        <Tooltip content="旋转" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.onRotate">
            <RotationIcon size="medium" />
          </button>
        </Tooltip>

        <Tooltip content="缩小" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.onZoomOut">
            <ZoomOutIcon size="medium" />
          </button>
        </Tooltip>

        <span :class="imageViewerClassMap.footerScaleText">{{ scalePercent }}%</span>

        <Tooltip content="放大" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.onZoomIn">
            <ZoomInIcon size="medium" />
          </button>
        </Tooltip>

        <Tooltip content="原始尺寸" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.resetScale">
            <ImageIcon size="medium" />
          </button>
        </Tooltip>

        <Tooltip v-if="canDownload" content="下载" :side-offset="10" :to="footerRef">
          <button type="button" :class="imageViewerClassMap.footerButton" @click="ctx.onDownload">
            <DownloadIcon size="medium" />
          </button>
        </Tooltip>
      </div>
    </TooltipProvider>
  </div>
</template>
