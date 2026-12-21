import { cva } from 'class-variance-authority';

export const tagClassMap = {
  /** Legacy `.t-icon { font-size: @font-size-base }` / close `font: @tag-large-font` → 14px. */
  close: 'layer-td:shrink-0 layer-td:cursor-pointer layer-td:text-td-sm',
  icon: 'layer-td:shrink-0',
  content: 'layer-td:inline-flex layer-td:items-center',
  contentTruncate: 'layer-td:block layer-td:min-w-0 layer-td:truncate',
  checkGroup: 'layer-td:flex layer-td:flex-wrap layer-td:gap-2',
};

export const tagVariants = cva(
  [
    'layer-td:inline-flex layer-td:items-center layer-td:gap-2 layer-td:whitespace-nowrap',
    'layer-td:[&>svg]:text-td-sm',
    'layer-td:border layer-td:cursor-pointer layer-td:select-none',
    'layer-td:transition-colors layer-td:duration-200',
    'layer-td:data-[disabled]:cursor-not-allowed',
  ],
  {
    variants: {
      theme: {
        default: '',
        primary: '',
        warning: '',
        danger: '',
        success: '',
      },
      variant: {
        dark: '',
        light: '',
        outline: 'layer-td:bg-transparent',
        'light-outline': '',
      },
      shape: {
        square: 'layer-td:rounded-sm',
        round: 'layer-td:rounded-full',
        mark: 'layer-td:rounded-l-none layer-td:rounded-r-full',
      },
      size: {
        small: 'layer-td:text-td-xs layer-td:px-1 layer-td:h-5',
        medium: 'layer-td:text-td-xs layer-td:px-2 layer-td:h-6',
        large: 'layer-td:text-td-sm layer-td:px-3 layer-td:h-8',
      },
      disabled: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      // default theme
      {
        theme: 'default',
        variant: 'dark',
        className: 'layer-td:bg-component layer-td:text-text-primary layer-td:border-component',
      },
      {
        theme: 'default',
        variant: 'light',
        className: 'layer-td:bg-container-secondary layer-td:text-text-primary layer-td:border-transparent',
      },
      {
        theme: 'default',
        variant: 'outline',
        className: 'layer-td:text-text-primary layer-td:border-component',
      },
      {
        theme: 'default',
        variant: 'light-outline',
        className: 'layer-td:bg-container-secondary layer-td:text-text-primary layer-td:border-component',
      },
      // primary theme
      {
        theme: 'primary',
        variant: 'dark',
        className: 'layer-td:bg-brand layer-td:text-font-white-1',
      },
      {
        theme: 'primary',
        variant: 'light',
        className: 'layer-td:bg-brand-light layer-td:text-brand',
      },
      {
        theme: 'primary',
        variant: 'outline',
        className: 'layer-td:text-brand layer-td:border-brand',
      },
      {
        theme: 'primary',
        variant: 'light-outline',
        className: 'layer-td:bg-brand-light layer-td:text-brand layer-td:border-brand',
      },
      // warning theme
      {
        theme: 'warning',
        variant: 'dark',
        className: 'layer-td:bg-warning layer-td:text-font-white-1',
      },
      {
        theme: 'warning',
        variant: 'light',
        className: 'layer-td:bg-warning-light layer-td:text-warning',
      },
      {
        theme: 'warning',
        variant: 'outline',
        className: 'layer-td:text-warning layer-td:border-warning',
      },
      {
        theme: 'warning',
        variant: 'light-outline',
        className: 'layer-td:bg-warning-light layer-td:text-warning layer-td:border-warning',
      },
      // danger theme
      {
        theme: 'danger',
        variant: 'dark',
        className: 'layer-td:bg-error layer-td:text-font-white-1',
      },
      {
        theme: 'danger',
        variant: 'light',
        className: 'layer-td:bg-error-light layer-td:text-error',
      },
      {
        theme: 'danger',
        variant: 'outline',
        className: 'layer-td:text-error layer-td:border-error',
      },
      {
        theme: 'danger',
        variant: 'light-outline',
        className: 'layer-td:bg-error-light layer-td:text-error layer-td:border-error',
      },
      // success theme
      {
        theme: 'success',
        variant: 'dark',
        className: 'layer-td:bg-success layer-td:text-font-white-1',
      },
      {
        theme: 'success',
        variant: 'light',
        className: 'layer-td:bg-success-light layer-td:text-success',
      },
      {
        theme: 'success',
        variant: 'outline',
        className: 'layer-td:text-success layer-td:border-success',
      },
      {
        theme: 'success',
        variant: 'light-outline',
        className: 'layer-td:bg-success-light layer-td:text-success layer-td:border-success',
      },
      // disabled
      {
        theme: 'default',
        variant: ['dark', 'light', 'light-outline'],
        disabled: true,
        className: [
          // One utility each: a variant group after `data-[disabled]` contains
          // nested brackets, and the build-time expander splits the string.
          'layer-td:data-[disabled]:bg-component-disabled',
          'layer-td:data-[disabled]:text-text-disabled',
          // Legacy `.t-tag--disabled` strokes with component-border (#ddd). The
          // dark/light variants paint `border-component` (#e8), which reads as
          // no edge on the disabled fill.
          'layer-td1:data-[disabled]:border-component-border',
        ],
      },
      {
        theme: 'default',
        variant: 'outline',
        disabled: true,
        className: 'layer-td:data-[disabled]:text-text-disabled',
      },
      {
        theme: 'primary',
        variant: 'dark',
        disabled: true,
        className: 'layer-td:data-[disabled]:bg-brand-disabled',
      },
      {
        theme: 'primary',
        variant: 'outline',
        disabled: true,
        className:
          'layer-td:data-[disabled]:bg-component-disabled layer-td:data-[disabled]:text-text-disabled layer-td:data-[disabled]:border-text-disabled',
      },
    ],
    defaultVariants: {
      theme: 'default',
      variant: 'dark',
      shape: 'square',
      size: 'medium',
    },
  },
);

/**
 * Close icon color variants.
 *
 * Legacy logic (`_index.less` + `_var.less`):
 * - default theme: icon default `text-placeholder`, hover `text-primary`
 * - non-default + light/outline/light-outline: icon inherits theme text color,
 *   hover changes to theme `-hover` color
 * - non-default + dark: icon default `font-white-2`, hover `font-white-1`
 *   (danger dark also uses error-hover)
 */
export const tagCloseVariants = cva(['layer-td:transition-colors'], {
  variants: {
    theme: {
      default: '',
      primary: '',
      warning: '',
      danger: '',
      success: '',
    },
    variant: {
      dark: '',
      light: '',
      outline: '',
      'light-outline': '',
    },
  },
  compoundVariants: [
    // default theme — all variants use the same close icon colors
    {
      theme: 'default',
      variant: ['dark', 'light', 'outline', 'light-outline'],
      className: 'layer-td:text-text-placeholder layer-td:hover:text-text-primary',
    },
    // primary theme — light variants
    {
      theme: 'primary',
      variant: ['light', 'outline', 'light-outline'],
      className: 'layer-td:hover:text-brand-hover',
    },
    // primary theme — dark variant
    {
      theme: 'primary',
      variant: 'dark',
      className: 'layer-td:text-font-white-2 layer-td:hover:text-font-white-1',
    },
    // warning theme — light variants
    {
      theme: 'warning',
      variant: ['light', 'outline', 'light-outline'],
      className: 'layer-td:hover:text-warning-hover',
    },
    // warning theme — dark variant
    {
      theme: 'warning',
      variant: 'dark',
      className: 'layer-td:text-font-white-2 layer-td:hover:text-font-white-1',
    },
    // danger theme — light variants
    {
      theme: 'danger',
      variant: ['light', 'outline', 'light-outline'],
      className: 'layer-td:hover:text-error-hover',
    },
    // danger theme — dark variant (legacy uses error-hover even on dark)
    {
      theme: 'danger',
      variant: 'dark',
      className: 'layer-td:text-font-white-2 layer-td:hover:text-font-white-1',
    },
    // success theme — light variants
    {
      theme: 'success',
      variant: ['light', 'outline', 'light-outline'],
      className: 'layer-td:hover:text-success-hover',
    },
    // success theme — dark variant
    {
      theme: 'success',
      variant: 'dark',
      className: 'layer-td:text-font-white-2 layer-td:hover:text-font-white-1',
    },
  ],
  defaultVariants: {
    theme: 'default',
    variant: 'dark',
  },
});
