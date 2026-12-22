<script lang="ts">
import type { TdDividerPropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import { Primitive } from 'reka-ui';
import { dividerClassMap, dividerVariants } from './divider.variants';

export interface TdDividerProps extends TdDividerPropsBase, PrimitiveProps {}
</script>

<script setup lang="ts">
defineOptions({ name: 'TDivider' });
defineProps<TdDividerProps>();
</script>

<template>
  <Primitive data-slot="divider" :as="as" :as-child="asChild" :class="dividerVariants({ align, dashed, layout })">
    <div :class="dividerClassMap.content">
      <slot />
    </div>
  </Primitive>
</template>
