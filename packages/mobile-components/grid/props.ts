/* eslint-disable */

/**
 * 该文件为脚本自动生成文件，请勿随意修改。如需修改请联系 PMC
 * */

import type { PropType } from 'vue';
import type { TdGridProps } from './type';
export default {
  /** 内容对齐方式 */
  align: {
    type: String as PropType<TdGridProps['align']>,
    default: 'center' as TdGridProps['align'],
    validator(val: TdGridProps['align']): boolean {
      if (!val) return true;
      return ['left', 'center'].includes(val);
    },
  },
  /** 是否显示边框 */
  border: Boolean,
  /** 每一行的列数量；为 0 时等于固定大小 */
  column: {
    type: Number,
    default: 4,
  },
  /** 间隔大小 */
  gutter: {
    type: Number,
  },
  /** 是否开启点击反馈 */
  hover: Boolean,
  /** 格子固定宽度，单位 px，须为有限正数。未传或为无效值时保持原布局；仅传 itemWidth 时根据容器可用宽度和 gutter 自动计算列数（至少一列）；显式传入正整数 column 时保持指定宽度和列数，放不下则横向滚动；column 为 0 时按 itemWidth 自动排列。剩余空间靠左留白，不拉伸格子。此模式不随列数改变图标和文字尺寸 */
  itemWidth: {
    type: Number,
  },
  /** 宫格的风格 */
  theme: {
    type: String as PropType<TdGridProps['theme']>,
    default: 'default' as TdGridProps['theme'],
    validator(val: TdGridProps['theme']): boolean {
      if (!val) return true;
      return ['default', 'card'].includes(val);
    },
  },
};
