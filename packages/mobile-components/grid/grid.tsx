import { defineComponent, provide, toRefs, computed } from 'vue';

import props from './props';
import { gridInjectionKey } from './constants';
import { usePrefixClass } from '../hooks/useClass';

export default defineComponent({
  name: 'TGrid',
  props,
  setup(props, { slots }) {
    const gridClass = usePrefixClass('grid');
    const { column, gutter, border, align, hover } = toRefs(props);
    const rootStyle = computed(() => {
      if (column.value === 0) return [];
      const ans = [
        `padding: ${gutter.value}px;`,
        `grid-template-columns: repeat(${column.value}, 1fr)`,
        `grid-gap: ${gutter.value}px`,
      ];

      return ans;
    });

    provide(gridInjectionKey, {
      column,
      border,
      align,
      gutter,
      hover,
    });

    const classes = computed(() => [
      `${gridClass.value}`,
      {
        [`${gridClass.value}--card`]: props.theme === 'card',
        [`${gridClass.value}--auto-size`]: props.column === 0,
        [`${gridClass.value}--bordered`]: props.border && !props.gutter,
      },
    ]);
    return () => (
      <div class={classes.value} style={rootStyle.value}>
        {slots.default?.()}
      </div>
    );
  },
});
