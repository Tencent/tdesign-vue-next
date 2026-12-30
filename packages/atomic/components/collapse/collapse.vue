<script lang="ts">
import type { TdCollapseRootProps } from './collapse-root.vue';
import { toLegacyValue, toPrimitiveValue } from '@tdesign/atomic-shared';
import { reactiveOmit } from '@vueuse/core';
import { computed, ref, watch } from 'vue';
import TCollapseRoot from './collapse-root.vue';

export interface TdCollapseEmits {
  'update:modelValue': [value: string[]];
  'update:value': [value: string[]];
  onChange: [value: string[]];
}

export interface TdCollapseProps
  extends Omit<TdCollapseRootProps, 'type' | 'collapsible' | 'modelValue' | 'defaultValue'> {
  modelValue?: string[];
  value?: string[];
  defaultValue?: string[];
  expandMutex?: boolean;
  onChange?: (value: string[]) => void;
}

const facadeKeys = ['modelValue', 'value', 'defaultValue', 'expandMutex', 'onChange', 'expandIcon'] as const;
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapse' });

const emits = defineEmits<TdCollapseEmits>();
const props = withDefaults(defineProps<TdCollapseProps>(), {
  expandMutex: false,
  defaultValue: () => [],
  expandOnRowClick: true,
  expandIconPlacement: 'left',
});

const type = computed(() => (props.expandMutex ? 'single' : 'multiple'));

// Vue coerces absent `boolean | VNode` props to false, so withDefaults cannot
// distinguish "not passed" from `:expand-icon="false"`. Pass expandIcon to
// collapse-root only when it is a non-boolean (custom icon) or explicitly true;
// when it is false, let collapse-root's own withDefaults(expandIcon: true) apply
// so the default chevron shows.
const expandIconProp = computed(() => {
  if (props.expandIcon !== undefined && props.expandIcon !== false && props.expandIcon !== true) {
    return { expandIcon: props.expandIcon };
  }
  if (props.expandIcon === true) {
    return { expandIcon: true };
  }
  return {};
});

const isControlled = computed(() => props.modelValue !== undefined || props.value !== undefined);
const controlledValue = computed(() => props.modelValue ?? props.value ?? []);

const internalLegacyValue = ref<string[]>(props.defaultValue ?? []);

const displayLegacyValue = computed<string[]>(() => {
  return isControlled.value ? controlledValue.value : internalLegacyValue.value;
});

const primitiveModelValue = computed(() => toPrimitiveValue(displayLegacyValue.value, type.value));

watch(
  () => controlledValue.value,
  (val) => {
    if (isControlled.value) {
      internalLegacyValue.value = val;
    }
  },
  { deep: true },
);

function setLegacyValue(newLegacyValue: string[]) {
  if (props.modelValue !== undefined) {
    emits('update:modelValue', newLegacyValue);
  }
  if (props.value !== undefined) {
    emits('update:value', newLegacyValue);
  }
  props.onChange?.(newLegacyValue);

  if (!isControlled.value) {
    internalLegacyValue.value = newLegacyValue;
  }
}

function handleUpdateModelValue(primitiveVal: string | string[] | undefined) {
  const legacyVal = toLegacyValue(primitiveVal, type.value);
  setLegacyValue(legacyVal);
}

const rootProps = reactiveOmit(props, ...facadeKeys);
</script>

<template>
  <TCollapseRoot
    v-bind="{ ...rootProps, ...expandIconProp }"
    :type="type"
    collapsible
    :model-value="primitiveModelValue"
    @update:model-value="handleUpdateModelValue"
  >
    <slot />
  </TCollapseRoot>
</template>
