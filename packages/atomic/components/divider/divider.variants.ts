import { cva } from 'class-variance-authority';

export const dividerVariants = cva('layer-td:whitespace-nowrap', {
  variants: {
    align: {
      /** --td-divider-left: 5% */
      left: ['layer-td:after:w-[calc(100%-var(--td-divider-left,5%))]', 'layer-td:before:w-(--td-divider-left,5%)'],
      center: ['layer-td:after:w-1/2 layer-td:before:w-1/2'],
      /** --td-divider-right: 5% */
      right: ['layer-td:after:w-(--td-divider-right,5%)', 'layer-td:before:w-[calc(100%-var(--td-divider-right,5%))]'],
    },
    dashed: {
      true: ['layer-td:border-dashed', 'layer-td:after:border-dashed layer-td:before:border-dashed'],
    },
    layout: {
      vertical: [
        'layer-td:inline-block layer-td:mx-3 layer-td:w-0 layer-td:h-[.9em] layer-td:align-middle',
        /** border-left */
        'layer-td:border-l layer-td:border-component-stroke',
      ],
      horizontal: [
        'layer-td:w-full layer-td:my-6 layer-td:flex layer-td:items-center',
        /** after */
        'layer-td:after:content-[""] layer-td:after:border-t layer-td:after:border-component-stroke',
        /** before */
        'layer-td:before:content-[""] layer-td:before:border-t layer-td:before:border-component-stroke',
      ],
    },
  },
  defaultVariants: {
    align: 'center',
    dashed: false,
    layout: 'horizontal',
  },
});

export const dividerClassMap = {
  content: 'layer-td:not-empty:px-[1em]',
};
