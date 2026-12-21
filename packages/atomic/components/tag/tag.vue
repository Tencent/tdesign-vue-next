<script lang="ts">
import type { TdTagPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { getTagColorStyle, normalizeUnit } from '@tdesign/atomic-shared';
import { CloseIcon } from 'tdesign-icons-vue-next';
import { computed, createTextVNode, getCurrentInstance, useSlots } from 'vue';
import { tagClassMap, tagCloseVariants, tagVariants } from './tag.variants';

export type TdTagProps = Omit<TdTagPropsBase<VNode>, 'onClick' | 'onClose' | 'title' | 'content' | 'default'> & {
  content?: string | VNode | (() => string | VNode);
  default?: string | VNode | (() => string | VNode);
  title?: string | boolean;
};
</script>

<script setup lang="ts">
defineOptions({ name: 'TTag' });

const emits = defineEmits<{
  /** 点击时触发 */
  click: [context: { e: MouseEvent }];
  /** 点击关闭按钮时触发 */
  close: [context: { e: MouseEvent }];
}>();
const props = defineProps<TdTagProps>();
const slots = useSlots();

const instance = getCurrentInstance();

function rawProps(): Record<string, unknown> | undefined {
  return instance?.vnode.props as Record<string, unknown> | undefined;
}

const textStyle = computed(() => (!props.maxWidth ? undefined : { maxWidth: normalizeUnit(props.maxWidth) }));

function resolveRenderable(value: unknown): unknown {
  const resolved = typeof value === 'function' ? (value as () => unknown)() : value;
  if (resolved === undefined || resolved === null || resolved === true || resolved === false) {
    return null;
  }
  return resolved;
}

function getTextFromVNode(input: unknown): string {
  if (input === undefined || input === null || typeof input === 'boolean') return '';
  if (typeof input === 'string' || typeof input === 'number') return String(input);
  if (Array.isArray(input)) {
    return input
      .map((node) => getTextFromVNode(node))
      .filter(Boolean)
      .join(' ');
  }
  if (typeof input === 'object') {
    return getTextFromVNode((input as { children?: unknown }).children);
  }
  return '';
}

const fallbackContent = computed(() => props.content ?? props.default);

const ContentFallback = (renderProps: { value: unknown }) => {
  const resolved = resolveRenderable(renderProps.value);
  if (resolved === null) return null;
  if (typeof resolved === 'string' || typeof resolved === 'number') {
    return createTextVNode(String(resolved));
  }
  return resolved as VNode;
};

const contentText = computed(() => {
  const slotContent = slots.default?.();
  if (slotContent?.length) return getTextFromVNode(slotContent);
  return getTextFromVNode(resolveRenderable(fallbackContent.value));
});

const titleText = computed<string | undefined>(() => {
  const raw = rawProps();
  if (!raw || !('title' in raw)) return contentText.value || undefined;
  if (raw.title === false) return undefined;
  if (raw.title === true) return contentText.value || undefined;
  return (raw.title as string) || undefined;
});

function handleClick(e: MouseEvent) {
  if (props.disabled) return;
  emits('click', { e });
}

function handleClose(raw: MouseEvent | { e?: MouseEvent }) {
  const e = raw instanceof Event ? raw : raw.e;
  if (!e) return;
  e.stopPropagation();
  emits('close', { e });
}
</script>

<template>
  <div
    data-slot="tag"
    :class="tagVariants({ theme, variant, shape, size, disabled })"
    :data-disabled="disabled ? '' : undefined"
    :style="getTagColorStyle(color, variant)"
    @click="handleClick"
  >
    <slot name="root">
      <slot name="icon">
        <component :is="icon" v-if="icon" data-slot="tag-icon" :class="tagClassMap.icon" />
      </slot>
      <slot name="content">
        <span
          data-slot="tag-content"
          :class="maxWidth ? tagClassMap.contentTruncate : tagClassMap.content"
          :style="textStyle"
          :title="titleText"
        >
          <slot>
            <ContentFallback :value="fallbackContent" />
          </slot>
        </span>
      </slot>
      <slot v-if="closable && !disabled" name="close" :on-close="handleClose">
        <CloseIcon
          data-slot="tag-close"
          :class="[tagClassMap.close, tagCloseVariants({ theme, variant })]"
          @pointerdown.stop
          @mousedown.stop
          @click="handleClose"
        />
      </slot>
    </slot>
  </div>
</template>
