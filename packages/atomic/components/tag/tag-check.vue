<script lang="ts">
import type { TdTagCheckPropsBase, TdTagCheckChangeContext } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { useVModel } from '@vueuse/core';
import { computed, createTextVNode } from 'vue';
import { injectTagCheckGroupContext } from './tag-check-group.vue';
import TTag from './tag.vue';

export interface TdTagCheckProps extends Omit<TdTagCheckPropsBase<VNode>, 'onClick' | 'content'> {
  modelValue?: boolean;
  /** 标签唯一标识，一般用于标签组场景 */
  value?: string | number;
  /** 组件子元素 */
  content?: string | number | string[] | VNode | (() => string | number | VNode);
  /** 组件子元素，同 content */
  default?: string | number | string[] | VNode | (() => string | number | VNode);
  /** 选中状态变化时触发 */
  onChange?: (checked: boolean, context: TdTagCheckChangeContext) => void;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TTagCheck' });

const props = withDefaults(defineProps<TdTagCheckProps>(), {
  checked: undefined,
  defaultChecked: false,
  modelValue: undefined,
});

const emit = defineEmits<{
  click: [context: { e: MouseEvent }];
  change: [checked: boolean, context: TdTagCheckChangeContext];
  'update:modelValue': [checked: boolean];
}>();

const tagCheckGroupCtx = injectTagCheckGroupContext(null);

const innerChecked = useVModel(props, 'modelValue', emit, {
  defaultValue: props.defaultChecked,
  passive: true,
});

const checked = computed(() => {
  if (tagCheckGroupCtx && props.value !== undefined) {
    return tagCheckGroupCtx.checkedValues.value.includes(String(props.value));
  }
  return props.checked ?? innerChecked.value;
});

const checkTagProps = computed(() => {
  return checked.value ? { theme: 'primary' as const, ...props.checkedProps } : { ...props.uncheckedProps };
});

function handleClick(context: { e: MouseEvent }) {
  if (props.disabled) return;

  emit('click', context);
  const next = !checked.value;

  if (tagCheckGroupCtx && props.value !== undefined) {
    tagCheckGroupCtx.onChange(String(props.value), next, {
      type: next ? 'check' : 'uncheck',
      e: context.e,
      value: props.value,
    });
    return;
  }

  const changeCtx: TdTagCheckChangeContext = { e: context.e, value: props.value ?? '' };

  innerChecked.value = next;
  emit('change', next, changeCtx);
  props.onChange?.(next, changeCtx);
}

function handleKeydown(e: KeyboardEvent) {
  const key = e.code || e.key;
  const isCheckedCode = typeof key === 'string' && /^(Enter|Space|Spacebar|\s)$/.test(key);
  if (isCheckedCode && !props.disabled) {
    e.preventDefault();
    const next = !checked.value;
    const context: TdTagCheckChangeContext = { e, value: props.value ?? '' };
    innerChecked.value = next;
    emit('change', next, context);
    props.onChange?.(next, context);
  }
}

const contentValue = computed(() => {
  const raw = props.content ?? props.default;
  const resolved = typeof raw === 'function' ? (raw as () => unknown)() : raw;
  if (Array.isArray(resolved)) {
    return checked.value ? resolved[0] : resolved[1];
  }
  return resolved;
});

const ContentFallback = (renderProps: { value: unknown }) => {
  const value = renderProps.value;
  if (value === undefined || value === null || value === true || value === false) return null;
  if (typeof value === 'string' || typeof value === 'number') {
    return createTextVNode(String(value));
  }
  return value as VNode;
};
</script>

<template>
  <TTag
    data-slot="tag-check"
    :data-checked="checked ? '' : undefined"
    :tabindex="disabled ? undefined : 0"
    :disabled="disabled"
    :size="size"
    v-bind="checkTagProps"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <slot>
      <ContentFallback :value="contentValue" />
    </slot>
  </TTag>
</template>
