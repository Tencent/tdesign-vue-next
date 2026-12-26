import type { TdAlertTheme } from '@tdesign/atomic-shared';
import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const alertVariants = cva(
  'layer-td:flex layer-td:rounded-md layer-td:transition-opacity layer-td:duration-200 layer-td:py-4 layer-td:px-6 layer-td:text-td-sm layer-td:text-text-primary',
  {
    variants: {
      theme: {
        info: 'layer-td:bg-brand-focus',
        error: 'layer-td:bg-error-focus',
        success: 'layer-td:bg-success-focus',
        warning: 'layer-td:bg-warning-focus',
      },
    },
    defaultVariants: {
      theme: 'info',
    },
  },
);

export type TdAlertVariants = VariantProps<typeof alertVariants>;

export const alertIconClassMap: Record<TdAlertTheme, string> = {
  info: 'layer-td:text-brand',
  error: 'layer-td:text-error',
  success: 'layer-td:text-success',
  warning: 'layer-td:text-warning',
};

export const alertClassMap = {
  iconBase: 'layer-td:shrink-0 layer-td:text-[22px] layer-td:mr-2',
  content: 'layer-td:flex-1 layer-td:overflow-hidden',
  operation: 'layer-td:px-2 layer-td:text-brand layer-td:cursor-pointer layer-td:hover:text-brand-hover',
  actionsBottom: 'layer-td:block layer-td:pt-2',
  closeBtn:
    'layer-td:shrink-0 layer-td:text-text-secondary layer-td:text-[20px] layer-td:mt-px layer-td:ml-4 layer-td:cursor-pointer',
  collapseBtn: 'layer-td:mt-2 layer-td:text-brand layer-td:cursor-pointer layer-td:hover:text-brand-hover',
  collapsibleContent:
    'layer-td:overflow-hidden layer-td:data-[state=closed]:animate-collapse-up layer-td:data-[state=open]:animate-collapse-down',
  title: 'layer-td:font-medium layer-td:text-text-primary layer-td:mb-2',
  closing: 'layer-td:opacity-0',
  message: 'layer-td:text-text-secondary',
};
