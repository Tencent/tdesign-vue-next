import type { ImageInfo } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';

/** footer slot 作用域暴露的 transform 操作函数集合 */
export interface ImageViewerFooterSlotProps {
  /** 当前图片信息 */
  currentImage: ImageInfo;
  /** 当前缩放比例（0-1 之间的小数，展示时乘 100） */
  scale: number;
  /** 放大 */
  zoomIn: () => void;
  /** 缩小 */
  zoomOut: () => void;
  /** 旋转一步（-90 度） */
  rotateStep: () => void;
  /** 切换镜像 */
  toggleMirror: () => void;
  /** 重置缩放到默认值 */
  resetScale: () => void;
  /** 下载当前图片 */
  download: () => void;
}

/** Content 内部 slot 定义 */
export interface TdImageViewerContentSlots {
  /** 图片渲染区（双层 transform + 导航 + 缩略图） */
  body?: (props: { currentImage: ImageInfo }) => VNode[];
  /** 工具栏，作用域暴露 transform 操作函数 */
  footer?: (props: ImageViewerFooterSlotProps) => VNode[];
  /** 关闭按钮 */
  close?: () => VNode[];
  /** 工具栏末尾追加的自定义按钮 */
  extraActions?: (props: { currentImage: ImageInfo }) => VNode[];
}

/** Facade 层 slot 定义 */
export interface TdImageViewerSlots {
  /** 自定义触发器；点击触发器会打开预览（由 reka-ui DialogTrigger 处理） */
  trigger?: () => VNode[];
  /** 默认 slot，等价于 trigger */
  default?: () => VNode[];
}
