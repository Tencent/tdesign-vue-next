import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

const commonThemeMap = {
  brand: [
    'layer-td:text-brand',
    'layer-td:hover:not-disabled:not-active:text-brand-hover',
    'layer-td:active:not-disabled:text-brand-active',
  ],
  error: [
    'layer-td:text-error',
    'layer-td:hover:not-disabled:not-active:text-error-hover',
    'layer-td:active:not-disabled:text-error-active',
  ],
  warning: [
    'layer-td:text-warning',
    'layer-td:hover:not-disabled:not-active:text-warning-hover',
    'layer-td:active:not-disabled:text-warning-active',
  ],
  success: [
    'layer-td:text-success',
    'layer-td:hover:not-disabled:not-active:text-success-hover',
    'layer-td:active:not-disabled:text-success-active',
  ],
} as const;

const baseVariantMap = {
  brand: [
    'layer-td:bg-brand layer-td:text-font-white-1',
    'layer-td:hover:not-disabled:not-active:bg-brand-hover',
    'layer-td:active:not-disabled:bg-brand-active',
    'layer-td:disabled:bg-brand-disabled',
  ],
  error: [
    'layer-td:bg-error layer-td:text-font-white-1',
    'layer-td:hover:not-disabled:not-active:bg-error-hover',
    'layer-td:active:not-disabled:bg-error-active',
    'layer-td:disabled:bg-error-disabled',
  ],
  warning: [
    'layer-td:bg-warning layer-td:text-font-white-1',
    'layer-td:hover:not-disabled:not-active:bg-warning-hover',
    'layer-td:active:not-disabled:bg-warning-active',
    'layer-td:disabled:bg-warning-disabled',
  ],
  success: [
    'layer-td:bg-success layer-td:text-font-white-1',
    'layer-td:hover:not-disabled:not-active:bg-success-hover',
    'layer-td:active:not-disabled:bg-success-active',
    'layer-td:disabled:bg-success-disabled',
  ],
} as const;

const themeColorMap = {
  primary: 'brand',
  danger: 'error',
  warning: 'warning',
  success: 'success',
} as const;

type ThemeColor = typeof themeColorMap[keyof typeof themeColorMap];

const outlineDashedInteractive = [
  'layer-td:border layer-td:border-current',
  'layer-td:hover:not-disabled:not-active:bg-container-hover',
  'layer-td:active:not-disabled:bg-component-stroke',
] as const;

const disabledTextClassMap = {
  brand: 'layer-td:disabled:text-brand-disabled',
  error: 'layer-td:disabled:text-error-disabled',
  warning: 'layer-td:disabled:text-warning-disabled',
  success: 'layer-td:disabled:text-success-disabled',
} as const;

const makeColoredThemeCompounds = <T extends string>(theme: T, color: ThemeColor) => {
  return [
    { theme, variant: 'base' as const, ghost: false, class: baseVariantMap[color] },
    { theme, ghost: true, class: commonThemeMap[color] },
    {
      theme,
      ghost: false,
      variant: ['outline' as const, 'dashed' as const, 'text' as const],
      class: [...commonThemeMap[color], disabledTextClassMap[color]],
    },
  ];
};

const coloredThemeCompoundVariants = [
  ...makeColoredThemeCompounds('primary', 'brand'),
  ...makeColoredThemeCompounds('danger', 'error'),
  ...makeColoredThemeCompounds('warning', 'warning'),
  ...makeColoredThemeCompounds('success', 'success'),
];

export const buttonVariants = cva(
  [
    'layer-td:inline-flex layer-td:items-center layer-td:justify-center layer-td:gap-2',
    'layer-td:whitespace-nowrap layer-td:text-center layer-td:transition-colors layer-td:duration-200 layer-td:outline-none layer-td:cursor-pointer layer-td:select-none',
    'layer-td:focus-visible:outline-none layer-td:focus-visible:ring-2 layer-td:focus-visible:ring-ring layer-td:focus-visible:ring-offset-2 layer-td:focus-visible:ring-offset-container',
    'layer-td:[touch-action:manipulation] layer-td:[appearance:none]',
    'layer-td:disabled:cursor-not-allowed',
  ],
  {
    variants: {
      theme: { default: '', primary: '', danger: '', warning: '', success: '' },
      variant: {
        base: 'layer-td:border-0',
        text: [
          'layer-td:border-0',
          'layer-td:hover:not-disabled:not-active:bg-container-hover',
          'layer-td:active:not-disabled:bg-component-stroke',
        ],
        outline: '',
        dashed: 'layer-td:border-dashed',
      },
      ghost: {
        false: '',
        true: ['dark', 'layer-td:disabled:text-font-white-4'],
      },
      size: {
        small: 'layer-td:text-td-xs layer-td:h-6 layer-td:px-2',
        medium: 'layer-td:text-td-sm layer-td:h-8 layer-td:px-4',
        large: 'layer-td:text-td-md layer-td:h-10 layer-td:px-6',
      },
      shape: {
        circle: 'layer-td:rounded-full',
        rectangle: 'layer-td:rounded-sm',
        round: 'layer-td:rounded-full',
        square: 'layer-td:rounded-sm',
      },
      block: {
        true: 'layer-td:flex layer-td:w-full',
        false: '',
      },
    },
    compoundVariants: [
      {
        ghost: true,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-gray)]',
      },
      {
        ghost: true,
        variant: ['outline', 'dashed'],
        class: 'layer-td:border layer-td:border-current',
      },
      {
        ghost: true,
        theme: 'default',
        class: [
          'layer-td:text-font-white-1',
          'layer-td:hover:not-disabled:not-active:text-brand-hover',
          'layer-td:active:not-disabled:text-brand-active',
        ],
      },
      {
        theme: 'default',
        variant: 'base',
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-component)]',
      },
      {
        // all non-ghost, non-base buttons share the container ripple color
        variant: ['outline', 'dashed', 'text'],
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-container)]',
      },
      {
        theme: 'primary',
        variant: 'base',
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-brand)]',
      },
      {
        theme: 'success',
        variant: 'base',
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-success)]',
      },
      {
        theme: 'warning',
        variant: 'base',
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-warning)]',
      },
      {
        theme: 'danger',
        variant: 'base',
        ghost: false,
        class: 'layer-td:[--td-ripple-color:var(--td-ripple-color-error)]',
      },

      {
        variant: ['outline', 'dashed'],
        theme: ['danger', 'warning', 'success', 'primary'],
        ghost: false,
        class: outlineDashedInteractive,
      },

      {
        theme: 'default',
        variant: 'base',
        ghost: false,
        class: [
          'layer-td:bg-component layer-td:text-text-primary',
          'layer-td:hover:not-disabled:not-active:bg-component-hover',
          'layer-td:active:not-disabled:bg-component-active',
          'layer-td:disabled:bg-component-disabled layer-td:disabled:text-text-disabled',
        ],
      },
      {
        theme: 'default',
        variant: ['outline', 'dashed'],
        ghost: false,
        class: [
          'layer-td:text-text-primary layer-td:border layer-td:border-component-border',
          'layer-td:hover:not-disabled:not-active:text-brand-hover layer-td:hover:not-disabled:not-active:border-brand-hover',
          'layer-td:active:not-disabled:text-brand-active layer-td:active:not-disabled:bg-component-stroke layer-td:active:not-disabled:border-brand-active',
          'layer-td:disabled:bg-component-disabled layer-td:disabled:text-text-disabled',
        ],
      },
      {
        theme: 'default',
        variant: 'text',
        ghost: false,
        class: [
          'layer-td:text-text-primary',
          'layer-td:active:not-disabled:text-text-primary',
          'layer-td:disabled:text-text-disabled',
        ],
      },

      ...coloredThemeCompoundVariants,

      { shape: ['square', 'circle'], size: 'small', class: 'layer-td1:size-6 layer-td1:px-0' },
      { shape: ['square', 'circle'], size: 'medium', class: 'layer-td1:size-8 layer-td1:px-0' },
      { shape: ['square', 'circle'], size: 'large', class: 'layer-td1:size-10 layer-td1:px-0' },
    ],
    defaultVariants: {
      size: 'medium',
      variant: 'base',
      shape: 'rectangle',
      ghost: false,
    },
  },
);

export const iconOnlySizeMap = {
  small: 'layer-td1:size-6 layer-td1:px-0',
  medium: 'layer-td1:size-8 layer-td1:px-0',
  large: 'layer-td1:size-10 layer-td1:px-0',
} as const;

export type ButtonVariants = VariantProps<typeof buttonVariants>;
