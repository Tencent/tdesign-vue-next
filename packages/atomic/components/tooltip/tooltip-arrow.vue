<script lang="ts">
import type { TdTooltipTheme, TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { TooltipArrowProps } from 'reka-ui';
import { reactiveOmit } from '@vueuse/core';
import { PopoverArrow, TooltipArrow, useForwardProps } from 'reka-ui';
import { tooltipArrowVariants } from './tooltip.variants';

export interface TdTooltipArrowProps extends TooltipArrowProps {
  trigger?: TdTooltipTriggerType;
  theme?: TdTooltipTheme;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltipArrow' });

const props = withDefaults(defineProps<TdTooltipArrowProps>(), {
  width: 10,
  height: 5,
  trigger: 'hover',
  theme: 'default',
});

const forwarded = useForwardProps(reactiveOmit(props, 'trigger', 'theme'));
</script>

<template>
  <component
    :is="trigger === 'hover' ? TooltipArrow : PopoverArrow"
    data-slot="tooltip-arrow"
    v-bind="forwarded"
    :class="tooltipArrowVariants({ theme })"
  >
    <slot />
  </component>
</template>
