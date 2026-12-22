<script lang="ts">
import type { TdAvatarGroupContextBase, TdAvatarGroupPropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import type { ToRefs, VNode } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { createContext, Primitive, useForwardProps } from 'reka-ui';
import { Fragment, h, toRefs } from 'vue';
import { avatarGroupVariants } from './avatar.variants';
import Avatar from './avatar.vue';

export type TdAvatarGroupContext = Required<ToRefs<TdAvatarGroupContextBase>>;

export interface TdAvatarGroupProps extends PrimitiveProps, TdAvatarGroupPropsBase<VNode> {}

export const [injectTAvatarGroupContext, provideTAvatarGroupContext] =
  createContext<TdAvatarGroupContext>('TAvatarGroup');

const rootProps = ['max', 'size', 'cascading', 'collapseAvatar'] as const;
</script>

<script setup lang="ts">
defineOptions({ name: 'TAvatarGroup' });

const props = withDefaults(defineProps<TdAvatarGroupProps>(), {
  size: 'medium',
  max: Infinity,
  cascading: 'right-up',
});

const slots = defineSlots<{
  default?: () => VNode[];
}>();

const forwarded = useForwardProps(reactiveOmit(props, ...rootProps));

const { size } = toRefs(props);
provideTAvatarGroupContext({ size });

function renderAvatars(children: VNode[]): VNode[] {
  const nodesToRender =
    children.length > props.max
      ? [
          ...children.slice(0, props.max),
          h(Avatar, {
            size: props.size,
            content: props.collapseAvatar ?? `+${children.length - props.max}`,
          }),
        ]
      : children;

  return nodesToRender.map((node, index) => ({
    ...node,
    props: {
      ...node.props,
      style: {
        ...node.props?.style,
        '--local-index': nodesToRender.length - index,
      },
    },
  }));
}

function getChildren(content: VNode[] | undefined): VNode[] {
  if (!content) return [];

  return content.reduce((acc: VNode[], item: VNode) => {
    if (Array.isArray(item)) return [...acc, ...getChildren(item as VNode[])];
    if (!item || typeof item !== 'object') return acc;

    const node = item as VNode;
    // 文本、注释等 symbol 类型节点不是头像子项；Fragment 与其它带 children 的 VNode 按源逻辑展开
    if (node.type !== Fragment && typeof node.type === 'symbol') return acc;
    if (Array.isArray(node.children)) {
      return [...acc, ...getChildren(node.children as VNode[])];
    }

    return [...acc, node];
  }, []);
}
</script>

<template>
  <Primitive data-slot="avatar-group" v-bind="forwarded" :class="avatarGroupVariants({ cascading })">
    <template v-if="props.max > 0">
      <component :is="node" v-for="(node, index) in renderAvatars(getChildren(slots.default?.()))" :key="index" />
    </template>
    <slot v-else />
  </Primitive>
</template>
