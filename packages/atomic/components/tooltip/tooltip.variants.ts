import type { TdTooltipTheme } from '@tdesign/atomic-shared';
import { cva } from 'class-variance-authority';

export const tooltipContentVariants = cva(
  [
    'layer-td:z-(--td-tooltip-z-index,50)',
    'group',
    'layer-td:rounded-md layer-td:shadow-2',
    'layer-td:before:content-[""] layer-td:before:absolute layer-td:before:inset-0 layer-td:before:rounded-[inherit] layer-td:before:pointer-events-none layer-td:before:shadow-[inset_0_0_0_0.5px]',
    'layer-td:before:shadow-component-border',
    'layer-td:text-td-sm layer-td:px-2 layer-td:py-1',
    'layer-td:animate-in layer-td:fade-in',
    'layer-td:data-[state=closed]:animate-out layer-td:data-[state=closed]:fade-out',
  ],
  {
    variants: {
      theme: {
        default: 'layer-td:bg-gray-13 layer-td:text-font-white-1',
        primary: 'layer-td:bg-brand-light layer-td:text-brand',
        success: 'layer-td:bg-success-light layer-td:text-success',
        danger: 'layer-td:bg-error-light layer-td:text-error',
        warning: 'layer-td:bg-warning-light layer-td:text-warning',
        light: 'layer-td:bg-container layer-td:text-text-primary',
      } satisfies Record<TdTooltipTheme, string>,
    },
    defaultVariants: {
      theme: 'default',
    },
  },
);

// Shift the SVG triangle 1px toward the panel so its base covers the 0.5px
// hairline at the seam without changing the legacy triangle geometry.
export const tooltipArrowVariants = cva(['layer-td:z-1', 'layer-td:[translate:0_-1px]'], {
  variants: {
    theme: {
      default: 'layer-td:fill-gray-13 layer-td:text-gray-13',
      primary: 'layer-td:fill-brand-light layer-td:text-brand-light',
      success: 'layer-td:fill-success-light layer-td:text-success-light',
      danger: 'layer-td:fill-error-light layer-td:text-error-light',
      warning: 'layer-td:fill-warning-light layer-td:text-warning-light',
      light: 'layer-td:fill-container layer-td:text-container',
    } satisfies Record<TdTooltipTheme, string>,
  },
  defaultVariants: {
    theme: 'default',
  },
});
