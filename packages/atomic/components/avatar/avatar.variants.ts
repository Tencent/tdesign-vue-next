import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const avatarVariants = cva(
  [
    'layer-td:relative layer-td:bg-brand-focus layer-td:overflow-hidden layer-td:text-brand layer-td:whitespace-nowrap',
    'layer-td:inline-flex layer-td:items-center layer-td:justify-center layer-td:shrink-0',
  ],
  {
    variants: {
      size: {
        small: 'layer-td:size-6 layer-td:text-td-sm',
        medium: 'layer-td:size-8 layer-td:text-td-md',
        large: 'layer-td:size-10 layer-td:text-td-lg',
        custom: 'layer-td:size-(--local-size) layer-td:text-(length:--local-font-size)',
      },
      shape: {
        circle: 'layer-td:rounded-full',
        round: 'layer-td:rounded-md',
      },
    },
    defaultVariants: {
      size: 'medium',
      shape: 'circle',
    },
  },
);

export type AvatarVariants = VariantProps<typeof avatarVariants>;

export const avatarGroupVariants = cva(
  ['layer-td:inline-flex layer-td:-space-x-2', 'layer-td:[&>*]:border layer-td:[&>*]:border-container'],
  {
    variants: {
      cascading: {
        'left-up': 'layer-td:[&>*]:z-(--local-index)',
        'right-up': '',
      },
    },
    defaultVariants: {
      cascading: 'right-up',
    },
  },
);

export type AvatarGroupVariants = VariantProps<typeof avatarGroupVariants>;

export const avatarClassMap = {
  image: 'layer-td:size-full layer-td:object-cover',
  fallback: 'layer-td:size-full layer-td:flex layer-td:justify-center layer-td:items-center',
  content: 'layer-td:scale-(--local-scale)',
};
