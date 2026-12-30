<script lang="ts">
import type { TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { TooltipRootEmits, TooltipRootProps } from 'reka-ui';
import { useControllableOpen } from '../../shared';
import { reactiveOmit } from '@vueuse/core';
import { PopoverRoot, TooltipRoot, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';

export type TdTooltipRootEmits = TooltipRootEmits;

export interface TdTooltipRootProps extends TooltipRootProps {
  trigger?: TdTooltipTriggerType;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltipRoot' });

const props = withDefaults(defineProps<TdTooltipRootProps>(), {
  trigger: 'hover',
  open: undefined,
});
const emits = defineEmits<TdTooltipRootEmits>();

defineSlots<{
  default?: (props: {
    /** Current open state */
    open: boolean;
  }) => any;
}>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, 'trigger', 'open', 'defaultOpen'), emits);
const { isOpen, setOpen } = useControllableOpen(props, emits, 'open');
const forwardedRoot = computed(() => ({
  ...forwarded.value,
  open: isOpen.value,
  'onUpdate:open': setOpen,
}));
</script>

<template>
  <component
    :is="trigger === 'hover' ? TooltipRoot : PopoverRoot"
    v-slot="slotProps"
    data-slot="tooltip-root"
    v-bind="forwardedRoot"
  >
    <slot v-bind="slotProps" />
  </component>
</template>
