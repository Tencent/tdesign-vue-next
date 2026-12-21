<script lang="ts">
import { spinnerClassMap, spinnerInnerStyle } from './spinner.variants';

export interface TdSpinnerProps {
  /** Accessible label read by screen readers */
  label?: string;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TSpinner' });

const props = withDefaults(defineProps<TdSpinnerProps>(), { label: 'Loading' });
</script>

<template>
  <span role="status" :aria-label="props.label" data-slot="spinner" :class="spinnerClassMap.root">
    <span :class="spinnerClassMap.inner" :style="spinnerInnerStyle" />
  </span>
</template>
