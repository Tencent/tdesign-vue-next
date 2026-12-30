<script lang="ts">
import type { AccordionContentProps } from 'reka-ui';
import { AccordionContent } from 'reka-ui';
import { injectTCollapseRootContext } from './collapse-root.vue';
import { collapseContentVariants } from './collapse.variants';

export type TdCollapseContentProps = AccordionContentProps;
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapseContent' });

const props = defineProps<TdCollapseContentProps>();
const tdRootContext = injectTCollapseRootContext();
</script>

<template>
  <AccordionContent
    data-slot="collapse-content"
    v-bind="props"
    :class="collapseContentVariants({ borderless: tdRootContext.borderless.value })"
    :style="{ '--td-collapsible-content-height': 'var(--reka-collapsible-content-height)' }"
  >
    <slot />
  </AccordionContent>
</template>
