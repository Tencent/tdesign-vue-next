<script lang="ts">
import type { TdTooltipPropsBase, TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import type { TdTooltipContentProps } from './tooltip-content.vue';
import type { TdTooltipRootProps } from './tooltip-root.vue';
import type { TdTooltipTriggerProps } from './tooltip-trigger.vue';
import { popupPlacementMap } from '@tdesign/atomic-shared';
import { RenderStringOrComponent } from '../../shared';
import { reactiveOmit, reactivePick, useTimeoutFn } from '@vueuse/core';
import { computed, getCurrentInstance, ref, watch } from 'vue';
import TTooltipArrow from './tooltip-arrow.vue';
import TTooltipContent from './tooltip-content.vue';
import TTooltipRoot from './tooltip-root.vue';
import TTooltipTrigger from './tooltip-trigger.vue';

export interface TdTooltipProps
  extends TdTooltipRootProps,
    TdTooltipContentProps,
    Pick<TdTooltipTriggerProps, 'reference'>,
    TdTooltipPropsBase<VNode> {}

export interface TdTooltipEmits {
  'update:open': [value: boolean];
}

const rootPropsList = ['defaultOpen', 'delayDuration', 'disabled'] as const;
</script>

<script setup lang="ts">
defineOptions({ name: 'TTooltip', inheritAttrs: false });

const props = withDefaults(defineProps<TdTooltipProps>(), {
  trigger: 'hover',
  showArrow: true,
  placement: 'top',
  destroyOnClose: true,
});
const emits = defineEmits<TdTooltipEmits>();

const instance = getCurrentInstance();
const isControlled = (() => {
  const vnodeProps = instance?.vnode.props;
  return vnodeProps != null && ('open' in vnodeProps || 'Open' in vnodeProps);
})();

const innerOpen = ref(props.defaultOpen ?? false);

if (isControlled) {
  watch(
    () => props.open,
    (val) => {
      innerOpen.value = !!val;
    },
  );
}

const everOpened = ref(props.defaultOpen ?? false);
watch(
  innerOpen,
  (val) => {
    if (val) everOpened.value = true;
  },
  { immediate: true },
);
const keepMounted = computed(() => props.destroyOnClose === false && everOpened.value);

function onRootOpenChange(val: boolean) {
  // Always mirror the root's open change into innerOpen so the reka-ui root
  // (whose `open` prop is bound to innerOpen) sees the update in the same
  // tick. In controlled mode the consumer is still the source of truth via
  // the emitted `update:open` → props.open watch, but without this mirror
  // useVModel pulls the internal ref back to the stale props.open and hover
  // never opens (deadlock).
  innerOpen.value = val;
}

function handleOpenChange(val: boolean) {
  onRootOpenChange(val);
  emits('update:open', val);
}

const { start: startDurationTimer, stop: stopDurationTimer } = useTimeoutFn(
  () => handleOpenChange(false),
  () => props.duration ?? 0,
  { immediate: false },
);

watch(innerOpen, (val) => {
  if (val && props.duration && props.duration > 0) {
    startDurationTimer();
  } else {
    stopDurationTimer();
  }
});

const rootProps = computed(() => ({
  ...reactivePick(props, ...rootPropsList),
  trigger: props.trigger,
  delayDuration: props.delay ?? props.delayDuration,
  open: innerOpen.value,
  'onUpdate:open': onRootOpenChange,
}));

const contentProps = reactiveOmit(
  props,
  'arrowHeight',
  'arrowWidth',
  'content',
  'delay',
  'destroyOnClose',
  'duration',
  'open',
  'placement',
  'reference',
  'showArrow',
  ...rootPropsList,
);

// legacy `placement` (12-way) maps onto the reka `side` / `align` primitives.
// An explicitly passed `side` / `align` keeps precedence over the mapped value.
const placementSideAlign = computed(() => {
  const mapped = popupPlacementMap[props.placement ?? 'top'];
  return {
    side: props.side ?? mapped.side,
    align: props.align ?? mapped.align,
  };
});

function toggleOpen(trigger: TdTooltipTriggerType, value?: boolean) {
  if (props.trigger !== trigger) return;
  const newValue = value ?? !innerOpen.value;
  handleOpenChange(newValue);
}

function handleContextmenu(e: MouseEvent) {
  toggleOpen('context-menu');
  e.preventDefault();
}
</script>

<template>
  <TTooltipRoot v-bind="rootProps">
    <TTooltipTrigger
      as-child
      :trigger="trigger"
      :reference="reference"
      @click="toggleOpen('click')"
      @focusin="toggleOpen('focus', true)"
      @focusout="toggleOpen('focus', false)"
      @contextmenu="handleContextmenu"
    >
      <slot />
    </TTooltipTrigger>
    <TTooltipContent
      v-bind="{ ...contentProps, ...$attrs }"
      :side="placementSideAlign.side"
      :align="placementSideAlign.align"
      :force-mount="keepMounted ? true : undefined"
      :hidden="keepMounted && !innerOpen ? true : undefined"
    >
      <RenderStringOrComponent :content="content" />
      <TTooltipArrow v-if="showArrow" :trigger="trigger" :theme="theme" :width="arrowWidth" :height="arrowHeight" />
    </TTooltipContent>
  </TTooltipRoot>
</template>
