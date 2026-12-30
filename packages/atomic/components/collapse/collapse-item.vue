<script lang="ts">
import type { TdCollapseItemPropsBase } from '@tdesign/atomic-shared';
import type { AccordionItemProps } from 'reka-ui';
import { AccordionItem, injectAccordionRootContext, useForwardProps } from 'reka-ui';
import { computed, nextTick } from 'vue';
import { injectTCollapseRootContext } from './collapse-root.vue';
import { collapsePanelVariants } from './collapse.variants';

export interface TdCollapseItemProps extends Omit<AccordionItemProps, 'unmountOnHide'>, TdCollapseItemPropsBase {}

// reka-ui's AccordionItem has no `defaultOpen`: an item's open state derives from
// the root `modelValue` only, and items mounting in the same tick all read the
// pre-mount value (each update:modelValue re-renders the root asynchronously).
// Keep the accumulated list per root for that tick, then hand the root a new
// array — the caller's own `modelValue` array is never mutated in place.
const pendingDefaultExpands = new WeakMap<object, string[]>();
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapseItem' });

const props = defineProps<TdCollapseItemProps>();
const forwardedProps = useForwardProps(props);

const rootContext = injectAccordionRootContext();
const tdRootContext = injectTCollapseRootContext();

if (tdRootContext.defaultExpandAll.value) {
  const currentValue = rootContext.modelValue.value;
  if (Array.isArray(currentValue)) {
    let pendingValue = pendingDefaultExpands.get(rootContext);
    if (!pendingValue) {
      pendingValue = [...currentValue];
      pendingDefaultExpands.set(rootContext, pendingValue);
      void nextTick(() => pendingDefaultExpands.delete(rootContext));
    }
    if (!pendingValue.includes(props.value)) {
      pendingValue.push(props.value);
      rootContext.modelValue.value = [...pendingValue];
    }
  }
}

const isDisabled = computed(() => props.disabled || tdRootContext.disabled.value);
</script>

<template>
  <AccordionItem
    data-slot="collapse-item"
    :default-open="tdRootContext.defaultExpandAll.value"
    v-bind="forwardedProps"
    :disabled="isDisabled"
    :unmount-on-hide="destroyOnCollapse ?? tdRootContext.destroyOnCollapse.value"
    :class="collapsePanelVariants({ borderless: tdRootContext.borderless.value })"
  >
    <slot />
  </AccordionItem>
</template>
