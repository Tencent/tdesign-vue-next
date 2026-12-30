<script lang="ts">
import type { TdTooltipPropsBase, TdTooltipTriggerType } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import type { TdTooltipContentProps } from './tooltip-content.vue';
import type { TdTooltipRootProps } from './tooltip-root.vue';
import type { TdTooltipTriggerProps } from './tooltip-trigger.vue';
import { popupPlacementMap } from '@tdesign/atomic-shared';
import { RenderStringOrComponent } from '../../shared';
import { reactiveOmit, reactivePick, useTimeoutFn } from '@vueuse/core';
import { computed, getCurrentInstance, onBeforeUnmount, ref, watch } from 'vue';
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

// reka-ui broadcasts `tooltip.open` whenever a tooltip opens so sibling tooltips
// close. A force-mounted content (`destroyOnClose=false`) is already listening
// for that event, so the tooltip that is opening receives its own broadcast and
// closes itself. Track only the current opening window (cleared after the
// update commits) and ignore a re-entrant close while that dispatch is in
// flight, so defaultOpen/closed tooltips never leave stale state that could
// swallow another tooltip's close.
let openingWindow = false;
let openingWithMountedContent = false;
let ignoreSelfClose = false;

watch(
  innerOpen,
  (val, oldVal) => {
    if (val && oldVal === false) {
      openingWindow = true;
      // Only content mounted before this opening can receive the self-broadcast;
      // the first open mounts it after the event has already been dispatched.
      openingWithMountedContent = props.trigger === 'hover' && props.destroyOnClose === false && everOpened.value;
    }
  },
  { flush: 'sync' },
);

watch(
  innerOpen,
  () => {
    openingWindow = false;
  },
  { flush: 'post' },
);

function handleTooltipOpenEvent() {
  if (openingWindow && openingWithMountedContent) {
    ignoreSelfClose = true;
  }
}

if (typeof document !== 'undefined') {
  // Register during setup so this listener is in place before child content's
  // mounted listener; the target-phase order must not let content close first.
  document.addEventListener('tooltip.open', handleTooltipOpenEvent, true);
}

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('tooltip.open', handleTooltipOpenEvent, true);
  }
  openingWindow = false;
  openingWithMountedContent = false;
  ignoreSelfClose = false;
});

function onRootOpenChange(val: boolean) {
  if (!val && ignoreSelfClose) {
    ignoreSelfClose = false;
    return;
  }
  if (val) ignoreSelfClose = false;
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
