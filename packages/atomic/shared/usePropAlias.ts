import { computed } from 'vue';
import { useHasVNodeProp } from './useHasVNodeProp';

/**
 * 按优先级从多个别名 prop 中选出实际传入的值
 * @param props 组件 props 对象
 * @param keys 别名 key 列表，按优先级排序（靠前优先）
 * @returns isControlled: 是否为受控模式；resolved: 解析后的值
 */
export function usePropAlias<P extends Record<string, unknown>, K extends keyof P>(props: P, keys: K[]) {
  const hasPropFlags = keys.map((key) => useHasVNodeProp(key as string));

  const activeIndex = computed(() => hasPropFlags.findIndex((flag) => flag.value));
  const isControlled = computed(() => activeIndex.value !== -1);
  const resolved = computed(() => (activeIndex.value !== -1 ? props[keys[activeIndex.value]] : undefined));

  return { isControlled, resolved };
}
