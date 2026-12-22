import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  [
    'layer-td:top-(--td-badge-offset-y,1px) layer-td:right-(--td-badge-offset-x,1px)',
    'layer-td:inline-flex layer-td:items-center layer-td:justify-center',
    'layer-td:absolute layer-td:bg-error layer-td:text-font-white-1 layer-td:text-td-xs',
    'layer-td:translate-x-1/2 layer-td:-translate-y-1/2',
  ],
  {
    variants: {
      shape: {
        round: 'layer-td:rounded-sm',
        circle: 'layer-td:rounded-full',
      },
      size: {
        small: '',
        medium: '',
      },
      dot: {
        true: 'layer-td:rounded-full layer-td:size-1.5',
        false: '',
      },
    },
    compoundVariants: [
      {
        dot: false,
        size: 'medium',
        className: 'layer-td:min-w-5 layer-td:h-5 layer-td:px-1.5',
      },
      {
        dot: false,
        size: 'small',
        className: 'layer-td:min-w-4 layer-td:h-4 layer-td:px-1',
      },
    ],
    defaultVariants: {
      shape: 'circle',
      size: 'medium',
      dot: false,
    },
  },
);

export const badgeClassMap = {
  wrapper: 'layer-td:relative layer-td:inline-block',
};
