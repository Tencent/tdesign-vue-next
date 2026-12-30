import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export const collapseRootVariants = cva('layer-td:w-full layer-td:text-td-sm layer-td:bg-container', {
  variants: {
    borderless: {
      true: '',
      false: 'layer-td:border layer-td:border-b-0 layer-td:border-component-border',
    },
  },
  defaultVariants: {
    borderless: false,
  },
});

export const collapsePanelVariants = cva('', {
  variants: {
    borderless: {
      true: '',
      false: 'layer-td:border-b layer-td:border-component-border',
    },
  },
  defaultVariants: {
    borderless: false,
  },
});

export const collapseContentVariants = cva(
  [
    'layer-td:overflow-hidden layer-td:transition-colors layer-td:duration-200 layer-td:ease-out layer-td:pl-10 layer-td:pr-4 layer-td:text-text-secondary',
    'layer-td:data-[state=closed]:animate-collapse-up layer-td:data-[state=open]:animate-collapse-down',
    'layer-td:[&[data-disabled]]:cursor-not-allowed layer-td:[&[data-disabled]]:text-text-disabled',
  ],
  {
    variants: {
      borderless: {
        true: '',
        false: 'layer-td:bg-container-secondary',
      },
    },
    defaultVariants: {
      borderless: false,
    },
  },
);

export const collapseTriggerVariants = cva(
  [
    'layer-td:py-3 layer-td:px-4 layer-td:transition-colors layer-td:min-w-0',
    'layer-td:font-medium layer-td:text-text-primary layer-td:text-left',
    'layer-td:flex layer-td:flex-1 layer-td:items-center layer-td:gap-2',
    'layer-td:disabled:cursor-not-allowed layer-td:disabled:text-text-disabled',
    'layer-td:disabled:[&>svg]:cursor-not-allowed layer-td:[&:not(:disabled)>svg:hover]:bg-gray-1 layer-td:[&>svg]:text-[16px] layer-td:[&>svg]:shrink-0 layer-td:[&>svg]:transition-transform layer-td:[&>svg]:duration-200 layer-td:[&>svg]:rounded-sm layer-td:[&>svg]:pointer-events-auto',
    'layer-td:[&[data-state=open]>svg]:rotate-90',
  ],
  {
    variants: {
      expandIconPlacement: {
        left: '',
        right: 'layer-td:flex-row-reverse layer-td:justify-between',
      },
      expandOnRowClick: {
        true: '',
        false: 'layer-td:pointer-events-none',
      },
    },
    defaultVariants: {
      expandIconPlacement: 'left',
      expandOnRowClick: true,
    },
  },
);

export const collapseClassMap = {
  triggerHeader: 'layer-td:flex layer-td:flex-1 layer-td:min-w-0 layer-td:justify-between layer-td:items-center',
};

export type CollapseRootVariants = VariantProps<typeof collapseRootVariants>;
export type CollapsePanelVariants = VariantProps<typeof collapsePanelVariants>;
export type CollapseContentVariants = VariantProps<typeof collapseContentVariants>;
export type CollapseTriggerVariants = VariantProps<typeof collapseTriggerVariants>;
