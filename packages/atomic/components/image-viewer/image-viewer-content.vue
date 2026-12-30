<script lang="ts">
import type { ImageViewerScale, TdImageViewerDisplayProps } from '@tdesign/atomic-shared';
import type { DialogContentEmits, DialogContentProps, DialogPortalProps } from 'reka-ui';
import type { CSSProperties } from 'vue';
import { clamp, imageViewerConstMap } from '@tdesign/atomic-shared';
import { useHasVNodeProp } from '../../shared';
import { reactiveOmit, reactivePick } from '@vueuse/core';
import {
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  useForwardProps,
  useForwardPropsEmits,
  VisuallyHidden,
} from 'reka-ui';
import { computed, onScopeDispose, ref, useTemplateRef, watch } from 'vue';
import { useImageViewer } from './context';
import ImageViewerBody from './image-viewer-body.vue';
import ImageViewerClose from './image-viewer-close.vue';
import ImageViewerFooter from './image-viewer-footer.vue';
import { imageViewerClassMap } from './image-viewer.variants';

export interface TdImageViewerContentProps extends DialogContentProps, DialogPortalProps, TdImageViewerDisplayProps {
  /** 是否允许拖拽调整 modeless 窗口位置。`mode=modeless` 时默认允许；`mode=modal` 时不生效 */
  draggable?: boolean;
  /** 是否展示默认关闭按钮；false 时不渲染 ImageViewer.Close（自定义关闭按钮请使用 Close part 的 slot） */
  closeBtn?: boolean;
  /** modeless 模式下预览器的最小宽高限制 */
  viewerScale?: ImageViewerScale;
}

export type TdImageViewerContentEmits = DialogContentEmits;

const portalPropNames = ['to', 'disabled', 'defer'] as const;
const displayProps = ['mode', 'zIndex', 'showOverlay', 'closeOnEscKeydown', 'closeOnOverlay'] as const;

interface DragPosition {
  /** Horizontal position in the element's own coordinate space (px), already clamped. */
  left: number;
  /** Vertical position in the element's own coordinate space (px), already clamped. */
  top: number;
}

interface StartDragOptions {
  /** Called with the clamped left/top (ready to write into `style.left`/`style.top`) on each pointermove. */
  onDragMove: (position: DragPosition) => void;
  /** Called when the drag gesture ends (pointerup / pointercancel, or explicit cancel). */
  onDragEnd?: () => void;
}

/**
 * Dialog drag tracking core. Ported from legacy `initDragEvent`:
 * the element's position is not switched to absolute; clamping uses the containing
 * viewport (window for fixed elements, offsetParent box otherwise).
 */
function startDrag(el: HTMLElement, event: PointerEvent, options: StartDragOptions): () => void {
  const noop = () => {};
  if (event.button !== 0) return noop;
  if (event.pointerType !== undefined && event.pointerType !== '' && event.pointerType !== 'mouse') {
    return noop;
  }

  const rect = el.getBoundingClientRect();
  const isFixed = getComputedStyle(el).position === 'fixed';
  const offsetParent = isFixed ? null : el.offsetParent;
  const containerRect = offsetParent?.getBoundingClientRect();
  const boundsWidth = containerRect?.width ?? window.innerWidth;
  const boundsHeight = containerRect?.height ?? window.innerHeight;
  const originX = containerRect?.left ?? 0;
  const originY = containerRect?.top ?? 0;

  if (rect.width > boundsWidth || rect.height > boundsHeight) return noop;

  const disX = event.clientX - rect.left;
  const disY = event.clientY - rect.top;

  const onPointerMove = (e: PointerEvent) => {
    e.preventDefault();
    const left = clamp(e.clientX - disX, 0, boundsWidth - rect.width);
    const top = clamp(e.clientY - disY, 0, boundsHeight - rect.height);
    options.onDragMove({ left: left - originX, top: top - originY });
  };

  const detach = () => {
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerup', stop);
    document.removeEventListener('pointercancel', stop);
  };

  const stop = () => {
    detach();
    options.onDragEnd?.();
  };

  document.addEventListener('pointermove', onPointerMove);
  document.addEventListener('pointerup', stop);
  document.addEventListener('pointercancel', stop);

  return detach;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewerContent', inheritAttrs: false });

const emits = defineEmits<TdImageViewerContentEmits>();
const props = withDefaults(defineProps<TdImageViewerContentProps>(), {
  showOverlay: undefined,
  closeBtn: true,
  closeOnEscKeydown: true,
  closeOnOverlay: true,
  draggable: undefined,
});

const forwarded = useForwardPropsEmits(
  reactiveOmit(props, ...portalPropNames, ...displayProps, 'closeBtn', 'viewerScale', 'draggable'),
  emits,
);
const portalProps = useForwardProps(reactivePick(props, ...portalPropNames));
const ctx = useImageViewer();
const cardRef = useTemplateRef<HTMLElement>('cardRef');
const dragPosition = ref<DragPosition | null>(null);
let cancelDrag: (() => void) | undefined;

const resolvedMode = computed(() => props.mode ?? 'modal');
const showOverlayPassed = useHasVNodeProp('showOverlay');
const resolvedShowOverlay = computed(() =>
  showOverlayPassed.value ? props.showOverlay : resolvedMode.value === 'modal',
);
const resolvedDraggable = computed(() => props.draggable ?? resolvedMode.value === 'modeless');
const headerTitle = computed(() => {
  const title = ctx?.title.value;
  if (typeof title === 'string' && title.trim()) return title;
  const total = ctx?.images.value.length ?? 0;
  return total ? `${(ctx?.currentIndex.value ?? 0) + 1}/${total}` : '';
});

// legacy closeOnEscKeydown / closeOnOverlay：默认关闭，false 时阻止对应关闭行为
const onEscapeKeyDown = (e: KeyboardEvent) => {
  if (props.closeOnEscKeydown === false) e.preventDefault();
};
const onPointerDownOutside = (e: CustomEvent) => {
  if (resolvedMode.value === 'modeless' || props.closeOnOverlay === false) {
    e.preventDefault();
  }
};

// modeless 最小宽高（legacy viewerScale，最小为 1000x590 的 legacy 对话框）
const contentStyle = computed<CSSProperties | undefined>(() => {
  if (resolvedMode.value !== 'modeless') return undefined;
  const defaults = imageViewerConstMap.defaultViewerScale;
  const minWidth = Math.max(defaults.minWidth, props.viewerScale?.minWidth ?? 0);
  const minHeight = Math.max(defaults.minHeight, props.viewerScale?.minHeight ?? 0);
  return {
    width: `min(90vw, ${minWidth}px)`,
    height: `min(calc(100vh - 32px), ${minHeight}px)`,
  };
});
const dragStyle = computed<CSSProperties | undefined>(() => {
  if (!dragPosition.value) return undefined;
  return {
    position: 'absolute',
    left: `${dragPosition.value.left}px`,
    top: `${dragPosition.value.top}px`,
    right: 'auto',
    margin: '0px',
    transform: 'none',
    transition: 'none',
  };
});
const cardStyle = computed<CSSProperties>(() => ({
  ...contentStyle.value,
  ...dragStyle.value,
}));

const onDragStart = (event: PointerEvent) => {
  if (!resolvedDraggable.value || resolvedMode.value !== 'modeless') return;
  if (event.target instanceof Element && event.target.closest('button, [data-slot="image-viewer-close"]')) {
    return;
  }
  const element = cardRef.value;
  if (!element) return;
  cancelDrag = startDrag(element, event, {
    onDragMove: (position) => {
      dragPosition.value = position;
    },
  });
};

watch(
  () => ctx?.open.value ?? false,
  (open) => {
    if (open) dragPosition.value = null;
  },
);

onScopeDispose(() => cancelDrag?.());
</script>

<template>
  <DialogPortal v-bind="portalProps">
    <DialogOverlay v-if="resolvedShowOverlay" data-slot="image-viewer-overlay" :class="imageViewerClassMap.overlay" />
    <DialogContent
      data-slot="image-viewer-content"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="[imageViewerClassMap.content, resolvedMode === 'modeless' && imageViewerClassMap.contentModelessRoot]"
      :style="resolvedMode === 'modeless' ? undefined : [contentStyle, dragStyle]"
      @escape-key-down="onEscapeKeyDown"
      @pointer-down-outside="onPointerDownOutside"
    >
      <div
        v-if="resolvedMode === 'modeless'"
        ref="cardRef"
        data-slot="image-viewer-card"
        :class="imageViewerClassMap.contentModeless"
        :style="cardStyle"
      >
        <div data-slot="image-viewer-card-motion" :class="imageViewerClassMap.contentModelessMotion">
          <VisuallyHidden>
            <DialogTitle>Image preview</DialogTitle>
            <DialogDescription>Image preview content</DialogDescription>
          </VisuallyHidden>
          <div
            data-slot="image-viewer-drag-handle"
            role="presentation"
            :class="[imageViewerClassMap.dragHandle, !resolvedDraggable && imageViewerClassMap.dragHandleStatic]"
            @pointerdown="onDragStart"
          >
            <span>{{ headerTitle }}</span>
            <ImageViewerClose v-if="closeBtn !== false" :class="imageViewerClassMap.closeBtnModeless" />
          </div>
          <ImageViewerBody />
          <ImageViewerFooter :class="imageViewerClassMap.footerModeless" />
          <slot />
        </div>
      </div>
      <template v-else>
        <VisuallyHidden>
          <DialogTitle>Image preview</DialogTitle>
          <DialogDescription>Image preview content</DialogDescription>
        </VisuallyHidden>
        <ImageViewerBody />
        <ImageViewerClose v-if="closeBtn !== false" />
        <ImageViewerFooter />
        <slot />
      </template>
    </DialogContent>
  </DialogPortal>
</template>
