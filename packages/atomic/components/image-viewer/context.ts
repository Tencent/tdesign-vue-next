import type { ImageInfo } from '@tdesign/atomic-shared';
import type { ComputedRef, InjectionKey, Ref } from 'vue';
import { inject, provide } from 'vue';

export interface ImageViewerContext {
  /** 当前是否打开 */
  open: ComputedRef<boolean>;
  /** 规范化后的图片列表 */
  images: ComputedRef<ImageInfo[]>;
  /** 当前图片下标 */
  currentIndex: Ref<number>;
  /** 当前图片信息 */
  currentImage: ComputedRef<ImageInfo>;
  /** 是否多图 */
  isMultiple: ComputedRef<boolean>;
  /** 预览标题（string 或 VNode） */
  title: ComputedRef<unknown>;
  /** 上一张 */
  onPrev: () => void;
  /** 下一张 */
  onNext: () => void;
  /** 跳转 */
  onIndexChange: (index: number) => void;

  /** 缩放比例 */
  scale: Ref<number>;
  /** 放大 */
  onZoomIn: () => void;
  /** 缩小 */
  onZoomOut: () => void;
  /** 重置缩放 */
  resetScale: () => void;

  /** 旋转角度 */
  rotate: Ref<number>;
  /** 旋转一步 */
  onRotate: () => void;
  /** 重置旋转 */
  resetRotate: () => void;

  /** 镜像值（1 / -1） */
  mirror: Ref<number>;
  /** 切换镜像 */
  onMirror: () => void;
  /** 重置镜像 */
  resetMirror: () => void;

  /** 拖拽位移 */
  translate: Ref<{ translateX: number; translateY: number }>;
  /** 拖拽事件处理（mousedown / touchstart） */
  onDragStart: (e: MouseEvent | TouchEvent) => void;
  /** 重置位移 */
  resetTranslate: () => void;

  /** 双指缩放开始 */
  onTouchStart: (e: TouchEvent) => void;
  /** 双指缩放移动 */
  onTouchMove: (e: TouchEvent) => void;
  /** 双指缩放结束 */
  onTouchEnd: () => void;

  /** 下载当前图片 */
  onDownload: () => void;

  /** 重置所有 transform 状态（切图、关闭时调用） */
  resetTransform: () => void;
}

export const imageViewerKey: InjectionKey<ImageViewerContext> = Symbol('image-viewer');

export const provideImageViewer = (ctx: ImageViewerContext) => {
  provide(imageViewerKey, ctx);
};

export const useImageViewer = (): ImageViewerContext | undefined => {
  return inject(imageViewerKey, undefined);
};
