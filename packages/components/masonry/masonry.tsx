import { CSSProperties, computed, defineComponent, ref, watch } from 'vue';
import { isEqual } from 'lodash-es';
import { usePrefixClass } from '@tdesign/shared-hooks';
import {
  computeMasonryLayout,
  needMeasure,
  MasonryKey,
  MasonryRect,
  MasonrySizeItem,
} from '@tdesign/common-js/masonry/utils';
import props from './props';
import type { MasonryItem } from './type';
import useContainerObserver from './hooks/useContainerObserver';
import useItemSizes from './hooks/useItemSizes';

interface NormalizedItem extends MasonrySizeItem {
  index: number;
  source: MasonryItem;
}

const toPositiveNumber = (value: unknown): number | undefined => {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : undefined;
};

export default defineComponent({
  name: 'TMasonry',
  props,
  setup(props) {
    const classPrefix = usePrefixClass('masonry');
    const rootRef = ref<HTMLElement>();
    const isRowLayout = computed(() => props.type === 'fixed-height');

    const {
      column: resolvedColumn,
      gap: resolvedGap,
      containerWidth,
    } = useContainerObserver(
      rootRef,
      () => props.column,
      () => props.gap,
      2,
      0,
    );

    const normalizedItems = computed<NormalizedItem[]>(() => {
      if (!props.items?.length || !props.renderItem) return [];
      return props.items.map((item, index) => ({
        key: item.key,
        width: toPositiveNumber(item.width),
        height: toPositiveNumber(item.height),
        index,
        source: item,
      }));
    });

    const keys = computed<MasonryKey[]>(() => normalizedItems.value.map((item) => item.key));
    const { sizes, getItemRef } = useItemSizes(keys);

    const layout = computed(() =>
      computeMasonryLayout(
        normalizedItems.value.map(({ key, width, height }) => ({
          key,
          width,
          height,
          measuredWidth: sizes.value.get(key)?.width,
          measuredHeight: sizes.value.get(key)?.height,
        })),
        {
          type: props.type,
          strategy: props.strategy,
          containerWidth: containerWidth.value,
          column: resolvedColumn.value,
          gap: resolvedGap.value,
        },
      ),
    );

    // 容器宽度已知、所有项尺寸确定且布局结果变化时才触发回调
    let lastLayout: MasonryRect[] | null = null;
    watch(
      [layout, containerWidth],
      ([nextLayout, width]) => {
        if (!width || nextLayout.pending) return;
        if (isEqual(nextLayout.items, lastLayout)) return;
        lastLayout = nextLayout.items;
        props.onLayoutChange?.(nextLayout.items);
      },
      { immediate: true, flush: 'post' },
    );

    const getItemStyle = (item: NormalizedItem, rect: MasonryRect, measure: boolean): CSSProperties => {
      const visible = containerWidth.value > 0 && (!measure || sizes.value.has(item.key));
      const baseStyle: CSSProperties = {
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `translate3d(${rect.x}px, ${rect.y}px, 0)`,
        visibility: visible ? undefined : 'hidden',
      };

      // 行布局：高度取声明的 height（未声明时由内容决定），宽度由内容决定并测量
      if (isRowLayout.value) {
        return {
          ...baseStyle,
          height: item.height ? `${item.height}px` : undefined,
          maxWidth: containerWidth.value ? `${containerWidth.value}px` : undefined,
        };
      }

      // 列布局：宽度为单列宽，需要测量的项高度由内容决定
      return {
        ...baseStyle,
        width: `${rect.width}px`,
        height: measure ? undefined : `${rect.height}px`,
      };
    };

    return () => (
      <div ref={rootRef} class={classPrefix.value} style={{ position: 'relative', height: `${layout.value.height}px` }}>
        {normalizedItems.value.map((item, index) => {
          const rect = layout.value.items[index];
          if (!rect) return null;
          const measure = needMeasure(props.type, item);
          return (
            <div
              key={item.key}
              ref={measure ? getItemRef(item.key) : undefined}
              class={`${classPrefix.value}__item`}
              style={getItemStyle(item, rect, measure)}
            >
              {props.renderItem?.(item.source, item.index)}
            </div>
          );
        })}
      </div>
    );
  },
});
