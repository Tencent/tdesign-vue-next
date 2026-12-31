<script lang="ts">
import type { TdAlertActionsPlacement, TdAlertPropsBase, TdAlertTheme } from '@tdesign/atomic-shared';
import type { ClassValue, VNode } from 'vue';
import { isString, resolveAlertActionsPlacement } from '@tdesign/atomic-shared';
import { RenderStringOrComponent } from '../../shared';
import { useResizeObserver } from '@vueuse/core';
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui';
import { CheckCircleFilledIcon, CloseIcon, ErrorCircleFilledIcon, InfoCircleFilledIcon } from 'tdesign-icons-vue-next';
import { computed, h, ref, useSlots } from 'vue';
import TAlertRoot from './alert-root.vue';
import TAlertTitle from './alert-title.vue';
import { alertClassMap, alertIconClassMap } from './alert.variants';

export type TdAlertProps = TdAlertPropsBase<VNode>;

const iconMap: Record<TdAlertTheme, typeof InfoCircleFilledIcon> = {
  info: InfoCircleFilledIcon,
  error: ErrorCircleFilledIcon,
  success: CheckCircleFilledIcon,
  warning: ErrorCircleFilledIcon,
};
</script>

<script setup lang="ts">
defineOptions({ name: 'TAlert' });

const props = withDefaults(defineProps<TdAlertProps>(), {
  icon: undefined,
  theme: 'info',
  maxLine: 0,
});

defineSlots<{
  default?: () => VNode[];
  icon?: (p: { className: ClassValue }) => VNode[];
  title?: () => VNode[];
  closeBtn?: (p: { close: (e: MouseEvent) => void }) => VNode[];
  operation?: (p: { className: ClassValue }) => VNode[];
}>();

const visible = ref(true);
const closing = ref(false);
const expanded = ref(false);

const slots = useSlots();
const contentRef = ref<HTMLElement>();
const actionsRef = ref<HTMLElement>();
// Unknown width (SSR, first frame) keeps the historical inline placement; only
// a measurement that says the actions crowd the message folds them.
const actionsPlacement = ref<TdAlertActionsPlacement>('end');

const hasActions = computed(() => props.operation != null || Boolean(slots.operation));

function measureActions() {
  const content = contentRef.value;
  const actions = actionsRef.value;
  if (!content || !actions) {
    actionsPlacement.value = 'end';
    return;
  }

  actionsPlacement.value = resolveAlertActionsPlacement({
    actionsWidth: actions.getBoundingClientRect().width,
    containerWidth: content.getBoundingClientRect().width,
  });
}

useResizeObserver([contentRef, actionsRef], measureActions);

const hasCollapse = computed(
  () => Array.isArray(props.message) && props.maxLine > 0 && props.message.length > props.maxLine,
);

const displayedMessage = computed<[VNode[], VNode[]]>(() => {
  if (!Array.isArray(props.message)) return [[], []];
  const list = props.message.map((item) => (isString(item) ? h('div', item) : item));
  return [hasCollapse.value ? list.slice(0, props.maxLine) : list, list.slice(props.maxLine)];
});

const iconClass = computed(() => [alertIconClassMap[props.theme], alertClassMap.iconBase]);

function handleClose(e: MouseEvent) {
  props.onClose?.({ e });
  closing.value = true;
}

function handleTransitionEnd(e: TransitionEvent) {
  if (e.propertyName === 'opacity' && e.target === e.currentTarget) {
    visible.value = false;
    closing.value = false;
    props.onClosed?.({ e });
  }
}
</script>

<template>
  <TAlertRoot
    v-if="visible"
    :theme="theme"
    :class="closing && alertClassMap.closing"
    @transitionend="handleTransitionEnd"
  >
    <slot v-if="icon !== false" name="icon" :class-name="iconClass">
      <component :is="icon ?? iconMap[theme]" :class="iconClass" />
    </slot>

    <div ref="contentRef" :class="alertClassMap.content">
      <slot v-if="title" name="title">
        <TAlertTitle>
          <RenderStringOrComponent :content="title" />
        </TAlertTitle>
      </slot>

      <slot>
        <div :class="alertClassMap.message">
          <template v-if="hasCollapse">
            <RenderStringOrComponent v-for="(item, index) in displayedMessage[0]" :key="index" :content="item" />

            <CollapsibleRoot v-model:open="expanded">
              <CollapsibleContent :class="alertClassMap.collapsibleContent">
                <RenderStringOrComponent v-for="(item, index) in displayedMessage[1]" :key="index" :content="item" />
              </CollapsibleContent>

              <CollapsibleTrigger as-child>
                <button :class="alertClassMap.collapseBtn">
                  {{ !expanded ? '展开更多' : '收起' }}
                </button>
              </CollapsibleTrigger>
            </CollapsibleRoot>
          </template>

          <template v-else-if="Array.isArray(message)">
            <RenderStringOrComponent v-for="(item, index) in displayedMessage[0]" :key="index" :content="item" />
          </template>
          <RenderStringOrComponent v-else :content="message" />

          <span
            v-if="hasActions"
            data-slot="alert-actions"
            :data-placement="actionsPlacement"
            :class="actionsPlacement === 'bottom' && alertClassMap.actionsBottom"
          >
            <span ref="actionsRef" data-td-alert-actions-content>
              <slot name="operation" :class-name="alertClassMap.operation">
                <RenderStringOrComponent :content="operation" :class="alertClassMap.operation" />
              </slot>
            </span>
          </span>
        </div>
      </slot>
    </div>

    <slot v-if="closeBtn || $slots.closeBtn" name="closeBtn" :close="handleClose">
      <CloseIcon v-if="closeBtn === true" :class="alertClassMap.closeBtn" @click="handleClose($event.e)" />
      <RenderStringOrComponent
        v-else-if="closeBtn"
        :class="alertClassMap.closeBtn"
        :content="closeBtn?.()"
        @click="handleClose"
      />
    </slot>
  </TAlertRoot>
</template>
