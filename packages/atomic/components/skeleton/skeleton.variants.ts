import { cva } from 'class-variance-authority';

export const skeletonItemVariants = cva(
  [
    'layer-td:bg-container-secondary layer-td:text-text-disabled layer-td:text-td-sm',
    'layer-td:flex layer-td:justify-center layer-td:items-center',
  ],
  {
    variants: {
      animation: {
        none: '',
        flashed: 'layer-td:animate-skeleton-flash',
        gradient: [
          'layer-td:relative layer-td:overflow-x-hidden',
          'layer-td:after:content-[""] layer-td:after:absolute layer-td:after:inset-0',
          'layer-td:after:bg-gradient-to-r layer-td:after:from-transparent layer-td:after:via-white/40 layer-td:after:to-transparent layer-td:after:animate-skeleton-shimmer',
        ],
      },
      type: {
        rect: 'layer-td:w-32 layer-td:h-22 layer-td:rounded-sm',
        text: 'layer-td:w-full layer-td:h-4 layer-td:rounded-sm',
        circle: 'layer-td:shrink-0 layer-td:size-8 layer-td:rounded-full',
      },
    },
    defaultVariants: {
      animation: 'gradient',
      type: 'text',
    },
  },
);

export const skeletonClassMap = {
  row: 'layer-td:flex layer-td:mb-2 layer-td:items-center layer-td:justify-between layer-td:gap-4',
};
