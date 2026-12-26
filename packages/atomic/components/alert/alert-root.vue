<script lang="ts">
import type { TdAlertTheme } from '@tdesign/atomic-shared';
import type { TdAlertVariants } from './alert.variants';
import { alertVariants } from './alert.variants';

export type { TdAlertVariants };

export interface TdAlertRootProps {
  theme?: TdAlertTheme;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TAlertRoot' });

defineProps<TdAlertRootProps>();
</script>

<template>
  <div data-slot="alert-root" :class="alertVariants({ theme })" role="alert">
    <slot />
  </div>
</template>
