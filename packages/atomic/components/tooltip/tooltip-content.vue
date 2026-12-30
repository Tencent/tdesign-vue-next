<script lang="ts">
import type { TdTooltipTheme, TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { TooltipContentEmits, TooltipContentProps } from 'reka-ui';
import { reactiveOmit } from '@vueuse/core';
import { PopoverContent, PopoverPortal, TooltipContent, TooltipPortal, useForwardPropsEmits } from 'reka-ui';
import { tooltipContentVariants } from './tooltip.variants';

export type TdTooltipContentEmits = TooltipContentEmits;

export interface TdTooltipContentProps extends TooltipContentProps {
  theme?: TdTooltipTheme;
  trigger?: TdTooltipTriggerType;
  /** Portal 挂载目标，默认 body */
  to?: string | HTMLElement | null;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltipContent', inheritAttrs: false });

const emits = defineEmits<TdTooltipContentEmits>();
const props = withDefaults(defineProps<TdTooltipContentProps>(), {
  side: 'top',
  sideOffset: 4,
  trigger: 'hover',
  theme: 'default',
});

const forwarded = useForwardPropsEmits(reactiveOmit(props, 'trigger', 'theme'), emits);
</script>

<template>
  <component :is="trigger === 'hover' ? TooltipPortal : PopoverPortal" :to="to ?? undefined">
    <component
      :is="trigger === 'hover' ? TooltipContent : PopoverContent"
      data-slot="tooltip-content"
      :class="tooltipContentVariants({ theme })"
      v-bind="{ ...forwarded, ...$attrs }"
      @focus-outside.prevent
      @open-auto-focus.prevent
      @close-auto-focus.prevent
    >
      <slot />
    </component>
  </component>
</template>
