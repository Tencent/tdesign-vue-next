<script lang="ts">
import type { TdCollapseRootPropsBase } from '@tdesign/atomic-shared';
import type { AccordionRootEmits, AccordionRootProps } from 'reka-ui';
import type { ToRefs, VNode } from 'vue';
import { reactiveOmit, reactivePick } from '@vueuse/core';
import { AccordionRoot, createContext, useForwardProps } from 'reka-ui';
import { toRefs } from 'vue';
import { collapseRootVariants } from './collapse.variants';

export type TdCollapseRootContext = Required<ToRefs<Omit<TdCollapseRootPropsBase<VNode>, 'expandMutex'>>>;

export type TdCollapseRootEmits = AccordionRootEmits;

export interface TdCollapseRootProps extends AccordionRootProps, Omit<TdCollapseRootPropsBase<VNode>, 'expandMutex'> {}

export const [injectTCollapseRootContext, provideTCollapseRootContext] = createContext<TdCollapseRootContext>([
  'TCollapseRoot',
  'TAccordionRoot',
]);

const contextProps = [
  'borderless',
  'defaultExpandAll',
  'disabled',
  'destroyOnCollapse',
  'expandIcon',
  'expandIconPlacement',
  'expandOnRowClick',
] as const;
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapseRoot' });

const emits = defineEmits<TdCollapseRootEmits>();
const props = withDefaults(defineProps<TdCollapseRootProps>(), {
  collapsible: true,
  type: 'multiple',
  borderless: false,
  defaultExpandAll: false,
  disabled: false,
  destroyOnCollapse: false,
  expandIcon: true,
  expandIconPlacement: 'left',
  expandOnRowClick: true,
});

provideTCollapseRootContext(toRefs(reactivePick(props, ...contextProps)));
const forwardedProps = useForwardProps(reactiveOmit(props, ...contextProps));
</script>

<template>
  <AccordionRoot
    data-slot="collapse-root"
    :class="collapseRootVariants({ borderless })"
    v-bind="forwardedProps"
    @update:model-value="emits('update:modelValue', $event as string | string[] | undefined)"
  >
    <slot />
  </AccordionRoot>
</template>
