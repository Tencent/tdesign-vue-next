<script lang="ts">
import type {
  TdTagCheckGroupChangeContext,
  TdTagCheckGroupOption,
  TdTagCheckGroupPropsBase,
  TdTagCheckGroupValue,
} from '@tdesign/atomic-shared';
import type { ComputedRef, Ref, VNode } from 'vue';
import { useVModel } from '@vueuse/core';
import { createContext } from 'reka-ui';
import { computed } from 'vue';
import { RenderStringOrComponent } from '../../shared';
import TagCheck from './tag-check.vue';
import { tagClassMap } from './tag.variants';

type TagCheckGroupOption = Omit<TdTagCheckGroupOption<VNode>, 'label'> & {
  label?: string | VNode;
  content?: string | VNode | (() => string | VNode);
  default?: string | VNode | (() => string | VNode);
};

export interface TdTagCheckGroupProps extends Omit<TdTagCheckGroupPropsBase<VNode>, 'options'> {
  options?: TagCheckGroupOption[];
  /**
   * 选中的标签值列表（受控）
   * @default []
   */
  modelValue?: TdTagCheckGroupValue;
  /**
   * 选中的标签值列表（受控）
   * @default []
   */
  value?: TdTagCheckGroupValue;
  /**
   * 默认选中的标签值列表（非受控）
   * @default []
   */
  defaultValue?: TdTagCheckGroupValue;
  /** 选中状态变化时触发 */
  onChange?: (value: TdTagCheckGroupValue, context: TdTagCheckGroupChangeContext) => void;
}

export interface CheckTagGroupContext {
  checkedValues: ComputedRef<TdTagCheckGroupValue>;
  onChange: (tagValue: string, checked: boolean, ctx: TdTagCheckGroupChangeContext) => void;
}

export const [injectTagCheckGroupContext, provideCheckTagGroupContext] =
  createContext<CheckTagGroupContext>('TagCheckGroup');
</script>

<script setup lang="ts">
defineOptions({ name: 'TCheckTagGroup' });

const props = defineProps<TdTagCheckGroupProps>();

const emit = defineEmits<{
  'update:modelValue': [value: TdTagCheckGroupValue];
  change: [value: TdTagCheckGroupValue];
}>();

const modelValue = useVModel(props, 'modelValue', emit, {
  defaultValue: props.defaultValue ?? [],
  passive: (props.modelValue === undefined) as false,
}) as Ref<TdTagCheckGroupValue>;

const checkedValues = computed(() => {
  const source =
    props.modelValue !== undefined ? props.modelValue : props.value !== undefined ? props.value : modelValue.value;
  return (source ?? []).map(String);
});

function resolveOptionLabel(option: TagCheckGroupOption): string | number | VNode | undefined {
  const raw = option.label ?? option.content ?? option.default ?? option.value;
  return typeof raw === 'function' ? raw() : raw;
}

function handleCheckTagChange(tagValue: string, checked: boolean, ctx: TdTagCheckGroupChangeContext) {
  const current = checkedValues.value;
  const next = (() => {
    if (checked) {
      return props.multiple ? [...current, tagValue] : [tagValue];
    }
    return props.multiple ? current.filter((v) => v !== tagValue) : [];
  })().map(String);
  modelValue.value = next;
  emit('change', next);
  props.onChange?.(next, ctx);
}

provideCheckTagGroupContext({
  checkedValues,
  onChange: handleCheckTagChange,
});
</script>

<template>
  <div data-slot="tag-check-group" :class="tagClassMap.checkGroup">
    <TagCheck
      v-for="option in options"
      :key="option.value"
      :size="option.size"
      :value="option.value"
      :disabled="option.disabled"
      :data-value="option.value"
      :checked-props="checkedProps"
      :unchecked-props="uncheckedProps"
    >
      <slot name="option" v-bind="option">
        <slot name="label" v-bind="option">
          <RenderStringOrComponent :content="resolveOptionLabel(option)" />
        </slot>
      </slot>
    </TagCheck>
  </div>
</template>
