import { cva } from 'class-variance-authority';

export const timelineClassMap = {
  facade: 'layer-td:w-full',
  indicatorContent:
    'layer-td:absolute layer-td:left-1/2 layer-td:top-1/2 layer-td:-translate-x-1/2 layer-td:-translate-y-1/2',
  // Spinner is `size-1em`; pin font-size so the loading dot matches the 8px track.
  spinner: 'layer-td:text-[12px]',
};

export const timelineRootVariants = cva(
  ['layer-td:flex layer-td:w-full layer-td:list-none layer-td:m-0 layer-td:p-0'],
  {
    variants: {
      layout: {
        vertical: 'layer-td:flex-col',
        horizontal: 'layer-td:flex-row layer-td:items-center layer-td:min-h-[200px]',
      },
      reverse: {
        true: 'layer-td:[&>[data-slot=timeline-item]:first-child_[data-slot=timeline-line]]:hidden',
        false: 'layer-td:[&>[data-slot=timeline-item]:last-child_[data-slot=timeline-line]]:hidden',
      },
    },
    compoundVariants: [
      {
        layout: 'vertical',
        reverse: true,
        class: 'layer-td:flex-col-reverse',
      },
      {
        layout: 'horizontal',
        reverse: true,
        class: 'layer-td:flex-row-reverse',
      },
    ],
    defaultVariants: {
      layout: 'vertical',
      reverse: false,
    },
  },
);

export const timelineItemVariants = cva(['layer-td:flex layer-td:relative layer-td:list-none layer-td:min-h-[72px]'], {
  variants: {
    layout: {
      vertical: '',
      // 160px of track per item plus the 8px gutter the trailing padding eats.
      horizontal: 'layer-td:flex-col layer-td:min-w-[168px] layer-td:pr-2',
    },
    position: {
      left: '',
      right: 'layer-td:flex-row-reverse',
      top: '',
      bottom: 'layer-td:flex-col-reverse',
    },
    alternate: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      layout: 'vertical',
      position: 'left',
      class: 'layer-td:flex-row',
    },
    {
      layout: 'vertical',
      position: 'right',
      class: 'layer-td:flex-row-reverse',
    },
    {
      layout: 'horizontal',
      position: 'top',
      class: 'layer-td:flex-col',
    },
    {
      layout: 'horizontal',
      position: 'bottom',
      class: 'layer-td:flex-col-reverse',
    },
    {
      // Lifts the below-axis item so its axis segment lines up with the
      // above-axis ones instead of stacking underneath them.
      layout: 'horizontal',
      position: 'bottom',
      alternate: true,
      class: 'layer-td:translate-y-[calc(-100%_+_8px)]',
    },
    {
      layout: 'vertical',
      position: 'left',
      alternate: true,
      class: 'layer-td:ml-[calc(50%-4px)]',
    },
    {
      layout: 'vertical',
      position: 'right',
      alternate: true,
      class: 'layer-td:mr-[calc(50%-4px)]',
    },
  ],
  defaultVariants: {
    layout: 'vertical',
    position: 'left',
    alternate: false,
  },
});

export const timelineWrapperVariants = cva(
  ['layer-td:flex layer-td:items-center layer-td:shrink-0 layer-td:relative'],
  {
    variants: {
      layout: {
        vertical: 'layer-td:flex-col layer-td:self-stretch layer-td:w-2 layer-td:pt-2',
        horizontal: 'layer-td:flex-row layer-td:w-full layer-td:h-2',
      },
      // Reserves the fixed gutter the absolutely positioned label occupies when
      // `mode='alternate'` pins every label to one side (`labelAlign` left/right).
      labelGutter: {
        none: '',
        left: 'layer-td:ml-[100px]',
        right: 'layer-td:mr-[100px]',
      },
    },
    defaultVariants: {
      layout: 'vertical',
      labelGutter: 'none',
    },
  },
);

export const timelineIndicatorVariants = cva(
  [
    'layer-td:box-border layer-td:shrink-0 layer-td:rounded-full layer-td:border-2 layer-td:w-2 layer-td:h-2 layer-td:flex layer-td:items-center layer-td:justify-center',
  ],
  {
    variants: {
      dotColor: {
        primary: 'layer-td:border-brand',
        warning: 'layer-td:border-warning',
        error: 'layer-td:border-error',
        default: 'layer-td:border-component-border',
        success: 'layer-td:border-success',
      },
      hasCustomDot: {
        true: 'layer-td:border-none layer-td:relative',
        false: '',
      },
    },
    defaultVariants: {
      dotColor: 'primary',
      hasCustomDot: false,
    },
  },
);

export const timelineLineVariants = cva(['layer-td:shrink-0 layer-td:flex-1 layer-td:border-component-border'], {
  variants: {
    layout: {
      vertical: 'layer-td:w-0 layer-td:mt-2 layer-td:border-l-2',
      horizontal: 'layer-td:h-0 layer-td:ml-2 layer-td:border-t-2',
    },
    theme: {
      default: 'layer-td:border-solid',
      dot: 'layer-td:border-dashed',
    },
  },
  defaultVariants: {
    layout: 'vertical',
    theme: 'default',
  },
});

export const timelineContentVariants = cva(['layer-td:flex layer-td:flex-col layer-td:text-td-md'], {
  variants: {
    layout: {
      vertical: 'layer-td:flex-1 layer-td:pb-4',
      horizontal: '',
    },
    position: {
      left: '',
      right: '',
      top: '',
      bottom: '',
    },
  },
  compoundVariants: [
    {
      layout: 'vertical',
      position: 'left',
      class: 'layer-td:pl-4',
    },
    {
      layout: 'vertical',
      position: 'right',
      class: 'layer-td:pr-4 layer-td:text-right',
    },
    {
      layout: 'horizontal',
      position: 'top',
      class: 'layer-td:pt-4',
    },
    {
      layout: 'horizontal',
      position: 'bottom',
      class: 'layer-td:pb-4',
    },
  ],
  defaultVariants: {
    layout: 'vertical',
    position: 'left',
  },
});

export const timelineLabelVariants = cva(['layer-td:text-td-sm layer-td:text-text-secondary'], {
  variants: {
    mode: {
      alternate: 'layer-td:absolute',
      same: '',
    },
    position: {
      left: '',
      right: '',
      top: '',
      bottom: '',
    },
    alternate: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      mode: 'alternate',
      alternate: false,
      position: 'left',
      class: 'layer-td:left-0 layer-td:text-right',
    },
    {
      mode: 'alternate',
      alternate: false,
      position: 'right',
      class: 'layer-td:right-0 layer-td:text-left',
    },
    {
      mode: 'alternate',
      alternate: false,
      position: 'top',
      class: 'layer-td:top-0 layer-td:w-full layer-td:-translate-y-full',
    },
    {
      mode: 'alternate',
      alternate: false,
      position: 'bottom',
      class: 'layer-td:bottom-0 layer-td:w-full layer-td:translate-y-full layer-td:pt-4',
    },
    {
      mode: 'alternate',
      alternate: true,
      position: 'left',
      class: 'layer-td:left-0 layer-td:w-full layer-td:-translate-x-full layer-td:pr-4 layer-td:text-right',
    },
    {
      mode: 'alternate',
      alternate: true,
      position: 'right',
      class: 'layer-td:right-0 layer-td:w-full layer-td:translate-x-full layer-td:pl-4 layer-td:text-left',
    },
    {
      mode: 'alternate',
      alternate: true,
      position: 'top',
      class: 'layer-td:top-0 layer-td:w-full layer-td:-translate-y-full layer-td:pb-4',
    },
    {
      mode: 'alternate',
      alternate: true,
      position: 'bottom',
      class: 'layer-td:bottom-0 layer-td:w-full layer-td:translate-y-full layer-td:pt-4',
    },
  ],
  defaultVariants: {
    mode: 'alternate',
    position: 'left',
    alternate: false,
  },
});
