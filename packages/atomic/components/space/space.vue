<script lang="ts">
import type { TdSizeEnum, TdSpacePropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import type { VNode } from 'vue';
import { isTdSpaceCustomSize, resolveTdSpaceSize } from '@tdesign/atomic-shared';
import { Primitive } from 'reka-ui';
import { computed, useSlots } from 'vue';
import { RenderStringOrComponent } from '../../shared';
import { spaceVariants } from './space.variants';

export interface TdSpaceProps extends TdSpacePropsBase<VNode>, PrimitiveProps {}
</script>

<script setup lang="ts">
defineOptions({ name: 'TSpace' });

const props = withDefaults(defineProps<TdSpaceProps>(), {
  as: 'div',
  direction: 'horizontal',
  size: 'medium',
});

const slots = useSlots();

const resolvedSize = computed(() => resolveTdSpaceSize(props.size));
const separatorStyle = computed(() => (props.direction === 'vertical' ? { width: '100%' } : undefined));
const withSeparator = computed(() => Boolean(slots.separator || props.separator));
const primitiveProps = computed(() => {
  const [rowGap, columnGap] = resolvedSize.value;
  return {
    'data-slot': 'space',
    as: props.as,
    asChild: props.asChild,
    style: isTdSpaceCustomSize(props.size) ? { rowGap: `${rowGap}px`, columnGap: `${columnGap}px` } : undefined,
  };
});
</script>

<template>
  <Primitive
    v-bind="primitiveProps"
    :class="
      spaceVariants({
        align,
        direction,
        breakLine,
        size: isTdSpaceCustomSize(size) ? undefined : (size as TdSizeEnum),
      })
    "
  >
    <template v-if="withSeparator">
      <template v-for="(child, index) in slots.default?.() ?? []" :key="index">
        <div v-if="index > 0" data-slot="space-separator" :style="separatorStyle">
          <slot v-if="slots.separator" name="separator" />
          <RenderStringOrComponent v-else :content="separator" />
        </div>
        <component :is="child" />
      </template>
    </template>
    <slot v-else />
  </Primitive>
</template>
