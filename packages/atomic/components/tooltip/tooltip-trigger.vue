<script lang="ts">
import type { TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { TooltipTriggerProps } from 'reka-ui';
import { reactiveOmit } from '@vueuse/core';
import { PopoverAnchor, TooltipTrigger, useForwardProps } from 'reka-ui';

export interface TdTooltipTriggerProps extends TooltipTriggerProps {
  trigger?: TdTooltipTriggerType;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltipTrigger' });

const props = withDefaults(defineProps<TdTooltipTriggerProps>(), {
  trigger: 'hover',
});

const forwarded = useForwardProps(reactiveOmit(props, 'trigger'));
</script>

<template>
  <component :is="trigger === 'hover' ? TooltipTrigger : PopoverAnchor" data-slot="tooltip-trigger" v-bind="forwarded">
    <slot />
  </component>
</template>
