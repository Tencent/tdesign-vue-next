<script setup lang="ts">
import { alertClassMap } from './alert.variants';

defineOptions({ name: 'TAlertTitle' });
</script>

<template>
  <div data-slot="alert-title" :class="alertClassMap.title">
    <slot />
  </div>
</template>
