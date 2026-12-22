<script lang="ts">
import type { TdLinkPropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import type { VNode } from 'vue';
import { mergeRelForTargetBlank } from '@tdesign/atomic-shared';
import { Primitive } from 'reka-ui';
import { computed, useAttrs } from 'vue';
import { linkClassMap, linkVariants } from './link.variants';

export interface TdLinkProps extends TdLinkPropsBase<VNode>, PrimitiveProps {}
</script>

<script setup lang="ts">
defineOptions({ name: 'TLink', inheritAttrs: false });

const props = withDefaults(defineProps<TdLinkProps>(), {
  as: 'a',
  theme: 'default',
  size: 'medium',
  hover: 'underline',
  target: undefined,
  download: undefined,
});

const attrs = useAttrs();

const rel = computed(() => mergeRelForTargetBlank(props.target, props.rel));

function getForwardedAttrs() {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') continue;
    if (props.disabled && key.startsWith('onClick')) continue;
    rest[key] = value;
  }
  return rest;
}

function handleClick(e: MouseEvent) {
  if (props.disabled) {
    e.preventDefault();
    e.stopPropagation();
  }
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :href="(!disabled && href) || undefined"
    :target="target"
    :rel="rel"
    :download="download"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? -1 : undefined"
    data-slot="link"
    :data-disabled="disabled || undefined"
    :class="[linkVariants({ theme, size, hover, underline }), $attrs.class]"
    v-bind="getForwardedAttrs()"
    @click="handleClick"
  >
    <span v-if="$slots.prefixIcon || prefixIcon" :class="linkClassMap.iconWrapper">
      <slot name="prefixIcon">
        <component :is="prefixIcon" />
      </slot>
    </span>
    <slot>{{ content }}</slot>
    <span v-if="$slots.suffixIcon || suffixIcon" :class="linkClassMap.iconWrapper">
      <slot name="suffixIcon">
        <component :is="suffixIcon" />
      </slot>
    </span>
  </Primitive>
</template>
