<script lang="ts">
import type { TdImageViewerBodyPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ImageErrorIcon } from 'tdesign-icons-vue-next';
import { computed, reactive, ref, watch } from 'vue';
import { useImageViewer } from './context';
import { thumbGeometry, thumbStripWidth, thumbCenterOffset, imageViewerClassMap } from './image-viewer.variants';

export type TdImageViewerBodyProps = TdImageViewerBodyPropsBase<VNode>;
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewerBody' });

const props = withDefaults(defineProps<TdImageViewerBodyProps>(), {
  navigationArrow: undefined,
  imageReferrerpolicy: undefined,
});

const errorText = '图片加载失败，可尝试重新加载';

const ctx = useImageViewer();

const modalBoxStyle = computed(() => {
  if (!ctx) return {};
  const { translateX, translateY } = ctx.translate.value;
  const m = ctx.mirror.value;
  return {
    transform: `translate(${translateX}px, ${translateY}px) scaleX(${m})`,
  };
});

const modalImageStyle = computed(() => {
  if (!ctx) return {};
  return {
    transform: `rotate(${ctx.rotate.value}deg) scale(${ctx.scale.value})`,
  };
});

// Zoom via mouse wheel
const onWheel = (e: WheelEvent) => {
  e.preventDefault();
  if (!ctx) return;
  if (e.deltaY < 0) {
    ctx.onZoomIn();
  } else {
    ctx.onZoomOut();
  }
};

// Thumbnail strip scroll positioning: offset by current index (16:9 thumbs, 40px height + 4px gap, aligned with legacy)
const headerTransStyle = computed(() => {
  if (!ctx) return {};
  const step = thumbGeometry.width + thumbGeometry.gap;
  return {
    marginLeft: `${thumbCenterOffset}px`,
    transform: `translateX(calc(-${ctx.currentIndex.value} * ${step}px))`,
  };
});

const showNav = computed(() => props.navigationArrow ?? ctx?.isMultiple.value ?? false);

// Thumbnail strip collapse state (legacy header collapse button)
const expanded = ref(true);
const toggleExpand = () => {
  expanded.value = !expanded.value;
};

// Load error state (aligned with legacy ImageItem: onError sets error, reset on image switch)
const error = ref(false);
// Thumbnail load error indices (aligned with legacy TImage error state in header)
const thumbErrors = reactive(new Set<number>());
watch(
  () => ctx?.currentImage.value.mainImage,
  () => {
    error.value = false;
  },
);
</script>

<template>
  <div
    v-if="ctx"
    data-slot="image-viewer-body"
    :class="imageViewerClassMap.body"
    @wheel="onWheel"
    @touchstart="ctx.onTouchStart?.($event)"
    @touchmove="ctx.onTouchMove?.($event)"
    @touchend="ctx.onTouchEnd?.()"
  >
    <template v-if="ctx.isMultiple.value">
      <div :class="[imageViewerClassMap.header, { [imageViewerClassMap.headerCollapsed]: !expanded }]">
        <div v-if="expanded" :class="imageViewerClassMap.headerPrev" :style="{ width: `${thumbStripWidth}px` }">
          <div :class="imageViewerClassMap.headerTrans" :style="headerTransStyle">
            <template v-for="(img, i) in ctx.images.value" :key="i">
              <div
                :class="imageViewerClassMap.headerBox"
                :data-active="i === ctx.currentIndex.value || undefined"
                @click="ctx.onIndexChange(i)"
              >
                <ImageErrorIcon
                  v-if="thumbErrors.has(i) || !(img.thumbnail ?? img.mainImage)"
                  :class="imageViewerClassMap.headerBoxError"
                />
                <img
                  v-else
                  :class="imageViewerClassMap.headerBoxImg"
                  :src="(img.thumbnail ?? img.mainImage) as string"
                  :alt="''"
                  @error="thumbErrors.add(i)"
                />
              </div>
            </template>
          </div>
        </div>
        <button
          type="button"
          :class="imageViewerClassMap.headerCollapseBtn"
          :data-expanded="expanded || undefined"
          @click="toggleExpand"
        >
          <ChevronDownIcon />
        </button>
      </div>

      <div :class="imageViewerClassMap.headerTitle">
        <span v-if="ctx.title.value">{{ ctx.title.value }}</span>
        {{ ctx.currentIndex.value + 1 }}/{{ ctx.images.value.length }}
      </div>
    </template>

    <button
      v-if="showNav"
      type="button"
      :class="[imageViewerClassMap.navArrow, imageViewerClassMap.navArrowPrev]"
      @click="ctx.onPrev"
    >
      <ChevronLeftIcon />
    </button>

    <div :class="imageViewerClassMap.modalBox" :style="modalBoxStyle">
      <div v-if="error" :class="imageViewerClassMap.imgError">
        <div :class="imageViewerClassMap.imgErrorContent">
          <ImageErrorIcon :class="imageViewerClassMap.imgErrorIcon" />
          <div :class="imageViewerClassMap.imgErrorText">{{ errorText }}</div>
        </div>
      </div>
      <img
        v-else-if="ctx.currentImage.value.mainImage"
        :class="imageViewerClassMap.modalImage"
        :style="modalImageStyle"
        :src="ctx.currentImage.value.mainImage as string"
        :alt="''"
        :referrerpolicy="imageReferrerpolicy"
        draggable="false"
        @error="error = true"
        @mousedown="ctx.onDragStart"
        @touchstart="ctx.onDragStart"
      />
    </div>

    <button
      v-if="showNav"
      type="button"
      :class="[imageViewerClassMap.navArrow, imageViewerClassMap.navArrowNext]"
      @click="ctx.onNext"
    >
      <ChevronRightIcon />
    </button>
  </div>
</template>
