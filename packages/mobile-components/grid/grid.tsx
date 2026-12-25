import {
  defineComponent,
  provide,
  toRefs,
  computed,
  ref,
  getCurrentInstance,
  onBeforeUpdate,
  onMounted,
  onBeforeUnmount,
  watch,
} from 'vue';
import { useEventListener } from '@vueuse/core';

import props from './props';
import { usePrefixClass } from '../hooks/useClass';
import { useResizeObserver } from '../hooks/useResizeObserver';

export default defineComponent({
  name: 'TGrid',
  props,
  setup(props, { slots }) {
    const gridClass = usePrefixClass('grid');
    const { column, gutter, border, align, hover } = toRefs(props);
    const gridRef = ref<HTMLElement>();
    const instance = getCurrentInstance();
    const hasColumn = () => instance.vnode.props?.column != null;
    const explicitColumn = ref(hasColumn());
    onBeforeUpdate(() => {
      explicitColumn.value = hasColumn();
    });
    const contentWidth = ref(0);
    const hasItemWidth = computed(() => Number.isFinite(props.itemWidth) && props.itemWidth > 0);
    const measureWidth = () => {
      if (!hasItemWidth.value || !gridRef.value) return;
      const style = getComputedStyle(gridRef.value);
      contentWidth.value = Math.max(
        0,
        gridRef.value.clientWidth - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0'),
      );
    };
    onMounted(measureWidth);
    watch([hasItemWidth, gutter], measureWidth, { flush: 'post' });
    useEventListener('resize', measureWidth);
    let resizeFrame: number;
    useResizeObserver(gridRef, ({ width }) => {
      if (!hasItemWidth.value) return;
      // 改变列数也会改变容器高度，延后布局更新，避免 ResizeObserver 通知循环。
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        contentWidth.value = width;
      });
    });
    onBeforeUnmount(() => cancelAnimationFrame(resizeFrame));
    const widthColumn = computed(() => {
      if (explicitColumn.value && Number.isInteger(column.value) && column.value > 0) return column.value;
      const gap = gutter.value || 0;
      return Math.max(1, Math.floor((contentWidth.value + gap) / (props.itemWidth + gap)));
    });
    const rootStyle = computed(() => {
      if (hasItemWidth.value) {
        return {
          padding: `${gutter.value || 0}px`,
          gridTemplateColumns: `repeat(${widthColumn.value}, ${props.itemWidth}px)`,
          gap: `${gutter.value || 0}px`,
          overflowX: 'auto' as const,
        };
      }
      if (column.value === 0) return [];
      const ans = [
        `padding: ${gutter.value}px;`,
        `grid-template-columns: repeat(${column.value}, 1fr)`,
        `grid-gap: ${gutter.value}px`,
      ];

      return ans;
    });

    provide('grid', {
      // 固定宽度模式使用稳定的内容尺寸，不随自动计算出的列数切换图标和字体。
      column: computed(() => (hasItemWidth.value ? 0 : column.value)),
      border,
      align,
      gutter,
      hover,
    });

    const classes = computed(() => [
      `${gridClass.value}`,
      {
        [`${gridClass.value}--card`]: props.theme === 'card',
        [`${gridClass.value}--auto-size`]: props.column === 0 && !hasItemWidth.value,
        [`${gridClass.value}--bordered`]: props.border && !props.gutter,
      },
    ]);
    return () => (
      <div ref={gridRef} class={classes.value} style={rootStyle.value}>
        {slots.default?.()}
      </div>
    );
  },
});
