import { cva } from 'class-variance-authority';

export const descriptionsBodyVariants = cva(['layer-td:grid'], {
  variants: {
    bordered: {
      true: 'layer-td:border-l layer-td:border-t layer-td:border-component-border',
      false: '',
    },
  },
  defaultVariants: {
    bordered: false,
  },
});

export const descriptionsBorderVariants = cva([], {
  variants: {
    bordered: {
      true: 'layer-td:border-r layer-td:border-b layer-td:border-component-border',
      false: '',
    },
  },
  defaultVariants: {
    bordered: false,
  },
});

export const descriptionsLabelVariants = cva(
  ['layer-td:text-text-placeholder layer-td:flex layer-td:items-center layer-td:h-full layer-td:min-h-0'],
  {
    variants: {
      bordered: {
        true: 'layer-td:bg-container-secondary layer-td:px-4 layer-td:py-3',
        false: 'layer-td:pr-4 layer-td:py-2',
      },
      size: {
        small: 'layer-td:text-td-xs',
        medium: 'layer-td:text-td-sm',
        large: 'layer-td:text-td-md',
      },
      equalWidth: {
        true: 'layer-td:flex-1',
        false: '',
      },
    },
    defaultVariants: {
      bordered: false,
      size: 'medium',
      equalWidth: false,
    },
  },
);

export const descriptionsContentVariants = cva(
  ['layer-td:text-text-primary layer-td:min-w-0 layer-td:flex layer-td:items-center layer-td:h-full layer-td:min-h-0'],
  {
    variants: {
      bordered: {
        true: 'layer-td:bg-container layer-td:px-4 layer-td:py-3',
        false: 'layer-td:py-2',
      },
      size: {
        small: 'layer-td:text-td-xs',
        medium: 'layer-td:text-td-sm',
        large: 'layer-td:text-td-md',
      },
      equalWidth: {
        true: 'layer-td:flex-1',
        false: '',
      },
    },
    defaultVariants: {
      bordered: false,
      size: 'medium',
      equalWidth: false,
    },
  },
);

export const descriptionsCellVariants = cva(['layer-td:flex layer-td:min-w-0'], {
  variants: {
    itemLayout: {
      horizontal: 'layer-td:flex-row layer-td:items-stretch',
      vertical: 'layer-td:flex-col',
    },
  },
  defaultVariants: {
    itemLayout: 'horizontal',
  },
});

export const descriptionsClassMap = {
  root: 'layer-td:block layer-td:w-full',
  header: 'layer-td:text-text-primary layer-td:text-td-md layer-td:font-semibold layer-td:mb-3',
};
