import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const commonThemeMap = {
  brand: [
    'layer-td:text-brand',
    /** active */
    'layer-td:[&:active:not([data-disabled])]:text-brand-active',
    /** disabled */
    'layer-td:data-[disabled]:text-brand-disabled',
    'layer-td:data-[disabled]:after:border-brand-disabled',
  ],
  error: [
    'layer-td:text-error',
    /** active */
    'layer-td:[&:active:not([data-disabled])]:text-error-active',
    /** disabled */
    'layer-td:data-[disabled]:text-error-disabled',
    'layer-td:data-[disabled]:after:border-error-disabled',
  ],
  warning: [
    'layer-td:text-warning',
    /** active */
    'layer-td:[&:active:not([data-disabled])]:text-warning-active',
    /** disabled */
    'layer-td:data-[disabled]:text-warning-disabled',
    'layer-td:data-[disabled]:after:border-warning-disabled',
  ],
  success: [
    'layer-td:text-success',
    /** active */
    'layer-td:[&:active:not([data-disabled])]:text-success-active',
    /** disabled */
    'layer-td:data-[disabled]:text-success-disabled',
    'layer-td:data-[disabled]:after:border-success-disabled',
  ],
};

const underlineBaseStyles = [
  'layer-td:relative',
  'layer-td:after:content-[""] layer-td:after:absolute layer-td:after:left-0 layer-td:after:right-0 layer-td:after:h-0 layer-td:after:bottom-0 layer-td:after:border-b layer-td:after:border-current layer-td:after:transition-opacity layer-td:after:duration-300',
];

export const linkVariants = cva(
  [
    /** flex */
    'layer-td:inline-flex layer-td:items-center layer-td:gap-2',
    /** others */
    'layer-td:transition-colors layer-td:duration-300 layer-td:outline-none layer-td:cursor-pointer',
    /** focus */
    'layer-td:focus-visible:outline-2 layer-td:focus-visible:outline-offset-2 layer-td:focus-visible:outline-brand',
    /** disabled */
    'layer-td:data-[disabled]:cursor-not-allowed',
  ],
  {
    variants: {
      theme: { default: '', primary: '', danger: '', warning: '', success: '' },
      size: {
        small: 'layer-td:text-td-xs',
        medium: 'layer-td:text-td-sm',
        large: 'layer-td:text-td-sm',
      },
      hover: { color: '', underline: '' },
      underline: { true: '', false: '' },
    },
    compoundVariants: [
      {
        theme: 'default',
        class: [
          'layer-td:text-text-primary',
          /** active */
          'layer-td:[&:active:not([data-disabled])]:text-text-primary',
          /** disabled */
          'layer-td:data-[disabled]:text-text-disabled',
          'layer-td:data-[disabled]:after:border-text-disabled',
        ],
      },
      {
        theme: 'primary',
        class: commonThemeMap.brand,
      },
      {
        theme: 'danger',
        class: commonThemeMap.error,
      },
      {
        theme: 'warning',
        class: commonThemeMap.warning,
      },
      {
        theme: 'success',
        class: commonThemeMap.success,
      },

      // underline: true → 始终显示下划线
      {
        underline: true,
        class: [...underlineBaseStyles, 'layer-td:after:opacity-100'],
      },

      // hover: underline + underline: false → 悬浮时显示下划线
      {
        hover: 'underline',
        underline: false,
        class: [
          ...underlineBaseStyles,
          'layer-td:after:opacity-0',
          /** hover */
          'layer-td:[&:hover:not([data-disabled])::after]:opacity-100',
          /** active */
          'layer-td:[&:active:not([data-disabled])::after]:opacity-100',
        ],
      },

      // hover: color → 悬浮时文字变色
      {
        hover: 'color',
        theme: 'default',
        class: ['layer-td:[&:hover:not([data-disabled]):not(:active)]:text-text-secondary'],
      },
      {
        hover: 'color',
        theme: 'primary',
        class: ['layer-td:[&:hover:not([data-disabled]):not(:active)]:text-brand-hover'],
      },
      {
        hover: 'color',
        theme: 'danger',
        class: ['layer-td:[&:hover:not([data-disabled]):not(:active)]:text-error-hover'],
      },
      {
        hover: 'color',
        theme: 'warning',
        class: ['layer-td:[&:hover:not([data-disabled]):not(:active)]:text-warning-hover'],
      },
      {
        hover: 'color',
        theme: 'success',
        class: ['layer-td:[&:hover:not([data-disabled]):not(:active)]:text-success-hover'],
      },

      // hover: color + underline: true → 下划线颜色也跟着变
      {
        hover: 'color',
        underline: true,
        theme: 'default',
        class: [
          'layer-td:[&:hover:not([data-disabled]):not(:active)::after]:border-text-secondary',
          'layer-td:[&:active:not([data-disabled])::after]:border-text-primary',
        ],
      },
      {
        hover: 'color',
        underline: true,
        theme: 'primary',
        class: [
          'layer-td:[&:hover:not([data-disabled]):not(:active)::after]:border-brand-hover',
          'layer-td:[&:active:not([data-disabled])::after]:border-brand-active',
        ],
      },
      {
        hover: 'color',
        underline: true,
        theme: 'danger',
        class: [
          'layer-td:[&:hover:not([data-disabled]):not(:active)::after]:border-error-hover',
          'layer-td:[&:active:not([data-disabled])::after]:border-error-active',
        ],
      },
      {
        hover: 'color',
        underline: true,
        theme: 'warning',
        class: [
          'layer-td:[&:hover:not([data-disabled]):not(:active)::after]:border-warning-hover',
          'layer-td:[&:active:not([data-disabled])::after]:border-warning-active',
        ],
      },
      {
        hover: 'color',
        underline: true,
        theme: 'success',
        class: [
          'layer-td:[&:hover:not([data-disabled]):not(:active)::after]:border-success-hover',
          'layer-td:[&:active:not([data-disabled])::after]:border-success-active',
        ],
      },
    ],
    defaultVariants: {
      theme: 'default',
      size: 'medium',
      hover: 'underline',
      underline: false,
    },
  },
);

export type LinkVariants = VariantProps<typeof linkVariants>;

export const linkClassMap = {
  iconWrapper: 'layer-td:inline-flex layer-td:items-center layer-td:shrink-0',
};
