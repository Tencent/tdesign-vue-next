<script lang="ts">
import type { TdButtonPropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import type { VNode } from 'vue';
import { useRipple } from '../../shared';
import { Primitive } from 'reka-ui';
import { computed, createTextVNode, ref, useAttrs, useSlots } from 'vue';
import { Spinner } from '../spinner';
import { buttonVariants, iconOnlySizeMap } from './button.variants';

export interface TdButtonProps extends TdButtonPropsBase<VNode | string, VNode>, PrimitiveProps {}
</script>

<script setup lang="ts">
defineOptions({ name: 'TButton', inheritAttrs: false });

const props = withDefaults(defineProps<TdButtonProps>(), {
  // Tag resolution happens in resolvedAs; keep the documented default blank.
  as: undefined,
  size: 'medium',
  variant: 'base',
  ghost: false,
  shape: 'rectangle',
  type: 'button',
});

const slots = useSlots();
const attrs = useAttrs();

const btnRef = ref<HTMLElement>();

useRipple(btnRef);

const hasContentProp = computed(() => props.content !== undefined && props.content !== null && props.content !== '');

const hasContent = computed(() => Boolean(slots.default) || hasContentProp.value);

const contentFallback = computed(() => {
  if (slots.default || !hasContentProp.value) return null;
  const content = props.content;
  return typeof content === 'string' ? createTextVNode(content) : content;
});

const ContentFallback = () => contentFallback.value;

const iconOnly = computed(() => !hasContent.value && !!(slots.icon || props.icon));
const iconOnlyClass = computed(() => iconOnly.value && iconOnlySizeMap[props.size]);

const mergedTheme = computed(() => props.theme ?? (props.variant === 'base' ? 'primary' : 'default'));

const resolvedAs = computed(() => props.as ?? props.tag ?? (props.href ? 'a' : 'button'));
const isNativeButton = computed(() => !props.asChild && resolvedAs.value === 'button');
const isDisabledLike = computed(() => Boolean(props.disabled || props.loading));
const shouldInterceptClick = computed(() => !isNativeButton.value && isDisabledLike.value);

function handleDisabledClick(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

const forwardedAttrs = computed(() => {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') continue;
    if (shouldInterceptClick.value && key === 'onClick') continue;
    rest[key] = value;
  }
  if (shouldInterceptClick.value) rest.onClick = handleDisabledClick;
  return rest;
});
</script>

<template>
  <Primitive
    ref="btnRef"
    :type="isNativeButton ? type : undefined"
    data-slot="button"
    :as="resolvedAs"
    :as-child="asChild"
    :href="isNativeButton ? undefined : href"
    :form="form"
    :disabled="isNativeButton ? isDisabledLike : undefined"
    :aria-disabled="!isNativeButton && isDisabledLike ? 'true' : undefined"
    :tabindex="!isNativeButton && isDisabledLike ? -1 : undefined"
    :class="[buttonVariants({ size, variant, ghost, theme: mergedTheme, shape, block }), iconOnlyClass, $attrs.class]"
    v-bind="forwardedAttrs"
  >
    <Spinner v-if="loading" class="text-current" />
    <slot v-else name="icon">
      <component :is="icon" />
    </slot>
    <ContentFallback v-if="contentFallback" />
    <slot v-else />
    <slot name="suffix">
      <component :is="suffix" />
    </slot>
  </Primitive>
</template>
