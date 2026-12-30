import { cva } from 'class-variance-authority';

export const spaceVariants = cva('layer-td:inline-flex', {
  variants: {
    direction: {
      horizontal: 'layer-td:flex-row',
      vertical: 'layer-td:flex-col layer-td:items-start',
    },
    size: {
      small: 'layer-td:gap-2',
      medium: 'layer-td:gap-4',
      large: 'layer-td:gap-6',
    },
    align: {
      start: 'layer-td:items-start',
      end: 'layer-td:items-end',
      center: 'layer-td:items-center',
      baseline: 'layer-td:items-baseline',
      stretch: 'layer-td:items-stretch',
    },
    breakLine: {
      true: 'layer-td:flex-wrap',
    },
  },
  defaultVariants: {
    direction: 'horizontal',
    size: 'medium',
  },
});
