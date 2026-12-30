<script lang="ts">
import type { TooltipProviderProps } from 'reka-ui';
import { TooltipProvider } from 'reka-ui';

export type TdTooltipProviderProps = TooltipProviderProps;
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltipProvider' });

const props = defineProps<TdTooltipProviderProps>();
</script>

<template>
  <TooltipProvider v-bind="props">
    <slot />
  </TooltipProvider>
</template>
