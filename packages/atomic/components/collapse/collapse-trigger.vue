<script lang="ts">
import type { AccordionTriggerProps } from 'reka-ui';
import type { HTMLAttributes, VNode } from 'vue';
import { cx } from '@tdesign/atomic-shared';
import { AccordionHeader, AccordionTrigger, injectAccordionItemContext, injectAccordionRootContext } from 'reka-ui';
import { ChevronRightIcon } from 'tdesign-icons-vue-next';
import { computed } from 'vue';
import { injectTCollapseRootContext } from './collapse-root.vue';
import { collapseClassMap, collapseTriggerVariants } from './collapse.variants';

export interface TdCollapseTriggerProps extends AccordionTriggerProps {
  /**
   * CSS class to apply to the header element
   */
  headerClass?: HTMLAttributes['class'];
  /**
   * Panel-level expand icon override
   */
  expandIcon?: boolean | VNode;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapseTrigger', inheritAttrs: false });

const props = defineProps<TdCollapseTriggerProps>();

const rootContext = injectAccordionRootContext();
const itemContext = injectAccordionItemContext();
const tdRootContext = injectTCollapseRootContext();

// Note: Vue coerces absent `boolean | VNode` props to false, so we cannot use
// `!== undefined` to detect "not specified". Treat false as "not specified" and
// fall back to the root-level expandIcon.
const resolvedExpandIcon = computed(() => {
  if (props.expandIcon === true || props.expandIcon) {
    return props.expandIcon;
  }
  return tdRootContext.expandIcon.value;
});

// Exposed for custom icon slot consumers who want to toggle programmatically.
// Do NOT bind @click on the icon and call stopPropagation — that would swallow
// the click and prevent reka-ui's AccordionTrigger onClick handler from firing.
function togglePanel() {
  const triggerDisabled = rootContext.isSingle.value && itemContext.open.value && !rootContext.collapsible;
  if (itemContext.disabled.value || triggerDisabled) return;

  rootContext.changeModelValue(itemContext.value.value);
}
</script>

<template>
  <AccordionHeader data-slot="collapse-header" :class="cx(collapseClassMap.triggerHeader, headerClass)">
    <AccordionTrigger
      data-slot="collapse-trigger"
      :as-child="asChild"
      :as="as"
      v-bind="$attrs"
      :class="
        cx(
          collapseTriggerVariants({
            expandOnRowClick: tdRootContext.expandOnRowClick.value,
            expandIconPlacement: tdRootContext.expandIconPlacement.value,
          }),
          $attrs.class,
        )
      "
    >
      <slot v-if="resolvedExpandIcon !== false" name="icon" :toggle-panel="togglePanel">
        <ChevronRightIcon
          v-if="resolvedExpandIcon === true"
          role="presentation"
          :tabindex="-1"
          aria-label="Toggle collapse"
        />
        <component :is="resolvedExpandIcon" v-else role="presentation" :tabindex="-1" aria-label="Toggle collapse" />
      </slot>
      <slot />
    </AccordionTrigger>
    <slot name="header-right-content" />
  </AccordionHeader>
</template>
