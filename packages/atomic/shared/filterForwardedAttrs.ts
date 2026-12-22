export interface FilterForwardedAttrsOptions {
  /** 禁用时过滤透传的点击类事件属性（onClick / onClickCapture 等） */
  disabled?: boolean;
  /** 跳过 class，交由调用方显式与组件自身 class 合并 */
  omitClass?: boolean;
}

export function filterForwardedAttrs(
  attrs: Record<string, unknown>,
  options: FilterForwardedAttrsOptions = {},
): Record<string, unknown> {
  const { disabled = false, omitClass = false } = options;
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (omitClass && key === 'class') continue;
    if (disabled && key.startsWith('onClick')) continue;
    rest[key] = value;
  }
  return rest;
}
