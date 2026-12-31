import { cva } from 'class-variance-authority';

export const emptySizeMap = {
  small: 'layer-td:size-5',
  medium: 'layer-td:size-12',
  large: 'layer-td:size-16',
};

export const emptyTitleVariants = cva('layer-td:text-text-secondary', {
  variants: {
    withImage: {
      true: 'layer-td:mt-2 layer-td:mb-1',
      false: '',
    },
  },
  defaultVariants: {
    withImage: true,
  },
});

export const emptyClassMap = {
  root: 'layer-td:flex layer-td:flex-col layer-td:items-center layer-td:justify-center layer-td:text-td-sm',
  action: 'layer-td:mt-4',
  description: 'layer-td:text-text-placeholder',
  image: 'layer-td:size-full layer-td:object-cover',
  iconFill: 'layer-td:size-full layer-td:fill-text-placeholder',
  iconFail: 'layer-td:text-error',
  iconSuccess: 'layer-td:text-success',
};
