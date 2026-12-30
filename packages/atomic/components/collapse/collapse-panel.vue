<script lang="ts">
import type { TdCollapsePanelPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import type { TdCollapseItemProps } from './collapse-item.vue';
import { reactiveOmit } from '@vueuse/core';
import { useId } from 'vue';
import TCollapseContent from './collapse-content.vue';
import TCollapseItem from './collapse-item.vue';
import TCollapseTrigger from './collapse-trigger.vue';

export interface TdCollapsePanelProps extends TdCollapseItemProps, TdCollapsePanelPropsBase<VNode> {}
</script>

<script setup lang="ts">
defineOptions({ name: 'TCollapsePanel' });

const props = defineProps<TdCollapsePanelProps>();

defineSlots<{
  /** 折叠面板内容，同 `content` / `default` */
  default?: () => VNode[];
  /** 面板头内容，优先级高于 `header` 属性（对齐 legacy `#header` 插槽） */
  header?: () => VNode[];
  /** 整个触发区内容，优先级高于 `header` 插槽 */
  trigger?: () => VNode[];
  /** 面板头右侧区域，一般用于呈现面板操作 */
  headerRightContent?: () => VNode[];
  /** 展开图标 */
  icon?: (p: { togglePanel: () => void }) => VNode[];
}>();

const uid = useId();

const itemProps = reactiveOmit(props, 'expandIcon', 'header', 'headerRightContent', 'content', 'default');
</script>

<template>
  <TCollapseItem v-bind="itemProps" :value="value ?? uid">
    <TCollapseTrigger :expand-icon="expandIcon">
      <slot name="trigger">
        <slot name="header">
          <template v-if="header">
            <component :is="() => header" v-if="typeof header !== 'string'" />
            <template v-else>{{ header }}</template>
          </template>
        </slot>
      </slot>
      <template #header-right-content>
        <slot name="headerRightContent">
          <template v-if="headerRightContent">
            <div @click.stop>
              <component :is="() => headerRightContent" v-if="typeof headerRightContent !== 'string'" />
              <template v-else>{{ headerRightContent }}</template>
            </div>
          </template>
        </slot>
      </template>
      <template #icon="iconProps">
        <slot name="icon" v-bind="iconProps" />
      </template>
    </TCollapseTrigger>
    <TCollapseContent>
      <slot>
        <component :is="() => content" v-if="content && typeof content !== 'string'" />
        <template v-else-if="content">{{ content }}</template>
        <component :is="() => props.default" v-else-if="props.default && typeof props.default !== 'string'" />
        <template v-else-if="props.default">{{ props.default }}</template>
      </slot>
    </TCollapseContent>
  </TCollapseItem>
</template>
