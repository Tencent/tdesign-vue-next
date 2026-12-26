<script lang="ts">
import type { TdDescriptionsPropsBase } from '@tdesign/atomic-shared';
import type { PrimitiveProps } from 'reka-ui';
import type { CSSProperties, FunctionalComponent, VNode, VNodeChild } from 'vue';
import { clamp, initial, last, sumBy } from '@tdesign/atomic-shared';
import { createReusableTemplate } from '@vueuse/core';
import { Primitive } from 'reka-ui';
import { computed, toRefs } from 'vue';
import { horizontalContentSpan, provideTDescriptionsContext } from './descriptions.context';
import {
  descriptionsBodyVariants,
  descriptionsBorderVariants,
  descriptionsCellVariants,
  descriptionsClassMap,
  descriptionsContentVariants,
  descriptionsLabelVariants,
} from './descriptions.variants';

export interface TdDescriptionsProps extends TdDescriptionsPropsBase<VNode>, PrimitiveProps {
  labelStyle?: CSSProperties;
  contentStyle?: CSSProperties;
}

const RenderVNode: FunctionalComponent<{ content?: VNodeChild }> = (props) => props.content ?? null;
RenderVNode.props = ['content'];

const isDescriptionsItemVNode = (vnode: VNode | null | undefined): vnode is VNode => {
  if (!vnode || typeof vnode !== 'object') return false;
  const type = vnode.type;
  return typeof type === 'object' && type !== null && (type as { name?: string }).name === 'TDescriptionsItem';
};

const extractContent = (vnode: VNode): VNodeChild => {
  const children = vnode.children;
  if (children == null) return null;
  if (typeof children === 'object' && !Array.isArray(children)) {
    const slotFn = (children as Record<string, unknown>).default;
    return typeof slotFn === 'function' ? (slotFn as () => VNodeChild)() : null;
  }
  return children as VNodeChild;
};
</script>

<script setup lang="ts">
defineOptions({ name: 'TDescriptions' });

const [DefineLabel, ReuseLabel] = createReusableTemplate<{
  text?: string;
  colon?: string;
  span?: number;
}>();
const [DefineContent, ReuseContent] = createReusableTemplate<{
  content?: VNodeChild;
  span?: number;
}>();

const props = withDefaults(defineProps<TdDescriptionsProps>(), {
  bordered: false,
  colon: false,
  colonText: '：',
  column: 2,
  itemLayout: 'horizontal',
  layout: 'horizontal',
  size: 'medium',
  tableLayout: 'fixed',
});

const slots = defineSlots<{
  default?(): unknown;
  title?(): unknown;
}>();

const { layout, itemLayout, bordered, size, colon, colonText, column, labelStyle, contentStyle } = toRefs(props);
provideTDescriptionsContext({
  layout,
  itemLayout,
  bordered,
  size,
  colon,
  colonText,
  column,
  labelStyle,
  contentStyle,
});

interface ResolvedItem {
  label: string;
  span: number;
  content: VNodeChild;
}

const clampSpan = (span: number) => clamp(span, 1, props.column);

const slotItems = computed<ResolvedItem[]>(() => {
  if (!slots.default) return [];
  const vnodes = slots.default() as VNode[];
  const items: ResolvedItem[] = [];
  for (const vnode of vnodes) {
    if (!isDescriptionsItemVNode(vnode)) continue;
    items.push({
      label: String(vnode.props?.label ?? ''),
      span: clampSpan(Number(vnode.props?.span ?? 1)),
      content: extractContent(vnode),
    });
  }
  return items;
});

const allItems = computed<ResolvedItem[]>(() => {
  if (props.items && props.items.length > 0) {
    return props.items.map((item) => ({
      label: String(item.label ?? ''),
      span: clampSpan(Number(item.span ?? 1)),
      content: item.content as VNodeChild,
    }));
  }
  return slotItems.value;
});

const groupRows = (items: ResolvedItem[], column: number): ResolvedItem[][] =>
  items.reduce<ResolvedItem[][]>((rows, item) => {
    const current = last(rows);
    if (!current) return [[item]];
    const remaining = column - sumBy(current, (it) => it.span);
    return remaining >= item.span ? [...initial(rows), [...current, item]] : [...rows, [item]];
  }, []);

const fillLastSpan = (rows: ResolvedItem[][], column: number): ResolvedItem[][] => {
  const lastRow = last(rows);
  if (!lastRow) return rows;
  const remaining = column - sumBy(lastRow, (it) => it.span);
  if (remaining <= 0) return rows;
  return [
    ...initial(rows),
    lastRow.map((it, j) => (j === lastRow.length - 1 ? { ...it, span: it.span + remaining } : it)),
  ];
};

const resolvedRows = computed<ResolvedItem[][]>(() => {
  const items = allItems.value;
  if (items.length === 0) return [];
  if (props.layout === 'vertical') return [items.map((item) => ({ ...item, span: 1 }))];
  return fillLastSpan(groupRows(items, props.column), props.column);
});

const resolvedItems = computed<ResolvedItem[]>(() => resolvedRows.value.flat());

const gridCols = computed(() => {
  if (props.layout === 'vertical') return 1;
  if (props.layout === 'horizontal' && props.itemLayout === 'horizontal') {
    return Math.max(2, props.column * 2);
  }
  return Math.max(1, props.column);
});

const gridStyle = computed<CSSProperties>(() => {
  if (props.layout === 'horizontal' && props.itemLayout === 'horizontal') {
    if (props.tableLayout === 'auto') {
      return { gridTemplateColumns: `repeat(${gridCols.value}, auto)` };
    }
    return { gridTemplateColumns: `repeat(${props.column}, auto 1fr)` };
  }
  return {
    gridTemplateColumns: `repeat(${gridCols.value}, ${props.tableLayout === 'auto' ? 'auto' : '1fr'})`,
  };
});

const contentColSpan = (span: number) => {
  if (props.layout === 'horizontal' && props.itemLayout === 'horizontal') {
    return horizontalContentSpan(span, props.column);
  }
  return span;
};

const isHv = computed(() => props.layout === 'horizontal' && props.itemLayout === 'vertical');
const isVh = computed(() => props.layout === 'vertical' && props.itemLayout === 'horizontal');

const borderClass = computed(() => descriptionsBorderVariants({ bordered: props.bordered }));
const labelClass = computed(() =>
  descriptionsLabelVariants({ bordered: props.bordered, size: props.size, equalWidth: isVh.value }),
);
const contentClass = computed(() =>
  descriptionsContentVariants({
    bordered: props.bordered,
    size: props.size,
    equalWidth: isVh.value,
  }),
);

const colonStr = computed(() => (props.colon ? props.colonText : ''));

const cellStyle = (span: number | undefined, extra?: CSSProperties): CSSProperties => ({
  ...(span ? { gridColumn: `span ${span}` } : {}),
  ...extra,
});
</script>

<template>
  <Primitive data-slot="descriptions" :as="as" :as-child="asChild" :class="descriptionsClassMap.root">
    <DefineLabel v-slot="{ text, colon, span }">
      <div data-slot="descriptions-label" :class="[labelClass, borderClass]" :style="cellStyle(span, labelStyle)">
        {{ text }}{{ colon }}
      </div>
    </DefineLabel>
    <DefineContent v-slot="{ content, span }">
      <div data-slot="descriptions-content" :class="[contentClass, borderClass]" :style="cellStyle(span, contentStyle)">
        <RenderVNode :content="content" />
      </div>
    </DefineContent>

    <div v-if="title || $slots.title" data-slot="descriptions-header" :class="descriptionsClassMap.header">
      <slot name="title">{{ title }}</slot>
    </div>
    <div data-slot="descriptions-body" :class="descriptionsBodyVariants({ bordered })" :style="gridStyle">
      <template v-if="!isHv && layout === 'horizontal' && itemLayout === 'horizontal'">
        <template v-for="(item, i) in resolvedItems" :key="`cell-${i}`">
          <ReuseLabel :text="item.label" :colon="colonStr" />
          <ReuseContent :content="item.content" :span="contentColSpan(item.span)" />
        </template>
      </template>
      <template v-else-if="isHv">
        <template v-for="(row, rowIdx) in resolvedRows" :key="`row-${rowIdx}`">
          <ReuseLabel
            v-for="(item, i) in row"
            :key="`l-${rowIdx}-${i}`"
            :text="item.label"
            :colon="colonStr"
            :span="item.span"
          />
          <ReuseContent v-for="(item, i) in row" :key="`c-${rowIdx}-${i}`" :content="item.content" :span="item.span" />
        </template>
      </template>
      <div
        v-for="(item, i) in resolvedItems"
        v-else
        :key="i"
        data-slot="descriptions-cell"
        :class="[descriptionsCellVariants({ itemLayout }), borderClass]"
        :style="{ gridColumn: `span ${item.span}` }"
      >
        <div data-slot="descriptions-label" :class="labelClass" :style="labelStyle">{{ item.label }}{{ colonStr }}</div>
        <div data-slot="descriptions-content" :class="contentClass" :style="contentStyle">
          <RenderVNode :content="item.content" />
        </div>
      </div>
    </div>
  </Primitive>
</template>
