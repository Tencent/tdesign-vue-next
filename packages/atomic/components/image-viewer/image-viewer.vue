<script lang="ts">
import type { AttachNode } from '@tdesign/atomic-shared';
import type { TdImageViewerContentEmits, TdImageViewerContentProps } from './image-viewer-content.vue';
import type { TdImageViewerRootEmits, TdImageViewerRootProps } from './image-viewer-root.vue';
import { useHasVNodeProp, usePropAlias } from '../../shared';
import { reactiveOmit, reactivePick } from '@vueuse/core';
import { useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import TImageViewerContent from './image-viewer-content.vue';
import TImageViewerRoot from './image-viewer-root.vue';
import TImageViewerTrigger from './image-viewer-trigger.vue';

export interface TdImageViewerEmits extends TdImageViewerRootEmits, TdImageViewerContentEmits {
  'update:visible': [value: boolean];
}

export interface TdImageViewerProps extends TdImageViewerRootProps, TdImageViewerContentProps {
  /** legacy 兼容：等价于 open */
  visible?: boolean;
  /** legacy 兼容：等价于 defaultOpen（两者同时传入时显式 defaultOpen 优先） */
  defaultVisible?: boolean;
  /** legacy 兼容：挂载节点，映射到 Portal 的 to */
  attach?: AttachNode;
}

const rootKeys = [
  'open',
  'defaultOpen',
  'images',
  'defaultIndex',
  'imageScale',
  'title',
  'mode',
  'onDownload',
] as const;
</script>

<script setup lang="ts">
defineOptions({ name: 'TImageViewer', inheritAttrs: false });

const emits = defineEmits<TdImageViewerEmits>();
const props = withDefaults(defineProps<TdImageViewerProps>(), {
  showOverlay: undefined,
  closeBtn: true,
  closeOnEscKeydown: true,
  closeOnOverlay: true,
  open: undefined,
  defaultOpen: undefined,
  defaultVisible: undefined,
});

const forwardedRoot = useForwardPropsEmits(reactivePick(props, ...rootKeys), emits);
const forwardedContent = useForwardPropsEmits(
  reactiveOmit(props, ...rootKeys, 'visible', 'defaultVisible', 'attach'),
  emits,
);

const resolvedTo = computed(() => {
  if (props.attach === undefined) return forwardedContent.value.to;
  const resolved = typeof props.attach === 'function' ? props.attach() : props.attach;
  if (resolved === null) return undefined;
  return typeof resolved === 'string' ? resolved : (resolved as HTMLElement);
});

const hasShowOverlay = useHasVNodeProp('showOverlay');
const contentBind = computed(() => {
  const next = { ...forwardedContent.value };
  if (!hasShowOverlay.value) delete next.showOverlay;
  return next;
});

const { isControlled, resolved } = usePropAlias(props, ['open', 'visible']);

const rootProps = computed(() => ({
  ...forwardedRoot.value,
  defaultOpen: props.defaultOpen ?? props.defaultVisible ?? false,
  ...(isControlled.value && { open: resolved.value }),
  'onUpdate:open': (value: boolean) => {
    emits('update:open', value);
    emits('update:visible', value);
  },
}));
</script>

<template>
  <TImageViewerRoot v-bind="rootProps">
    <template #default="{ openViewer }">
      <slot name="trigger" :open="openViewer" />
      <TImageViewerTrigger v-if="!$slots.trigger && $slots.default">
        <slot :open="openViewer" />
      </TImageViewerTrigger>
      <TImageViewerContent v-bind="{ ...contentBind, ...$attrs }" :mode="mode" :to="resolvedTo">
        <slot name="content" />
      </TImageViewerContent>
    </template>
  </TImageViewerRoot>
</template>
