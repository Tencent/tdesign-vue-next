/* eslint-disable */

/**
 * 该文件为脚本自动生成文件，请勿随意修改。如需修改请联系 PMC
 * */

import type { BadgeProps } from '../badge';
import type { ImageProps } from '../image';
import type { TNode } from '../common';

export interface TdGridProps {
  /**
   * 内容对齐方式
   * @default center
   */
  align?: 'left' | 'center';
  /**
   * 是否显示边框
   * @default false
   */
  border?: boolean;
  /**
   * 每一行的列数量；为 0 时等于固定大小
   * @default 4
   */
  column?: number;
  /**
   * 间隔大小
   */
  gutter?: number;
  /**
   * 是否开启点击反馈
   * @default false
   */
  hover?: boolean;
  /**
   * 格子固定宽度，单位 px，须为有限正数。未传或为无效值时保持原布局；仅传 itemWidth 时根据容器可用宽度和 gutter 自动计算列数（至少一列）；显式传入正整数 column 时保持指定宽度和列数，放不下则横向滚动；column 为 0 时按 itemWidth 自动排列。剩余空间靠左留白，不拉伸格子。此模式不随列数改变图标和文字尺寸
   */
  itemWidth?: number;
  /**
   * 宫格的风格
   * @default default
   */
  theme?: 'default' | 'card';
}

export interface TdGridItemProps {
  /**
   * 透传至 Badge 属性
   * @default null
   */
  badge?: BadgeProps;
  /**
   * 文本以外的更多描述，辅助信息。可以通过 Props 传入文本，也可以自定义标题节点
   */
  description?: string | TNode;
  /**
   * 图标名称。
   */
  icon?: TNode;
  /**
   * 图片，可以是图片地址，也可以自定义图片节点，如果传入对象则透传至 image 组件
   */
  image?: string | TNode | ImageProps;
  /**
   * 内容布局方式
   * @default vertical
   */
  layout?: 'vertical' | 'horizontal';
  /**
   * 文本，可以通过 Props 传入文本，也可以自定义标题节点
   */
  text?: string | TNode;
}
