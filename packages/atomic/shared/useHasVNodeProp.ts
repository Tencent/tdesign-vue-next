import { computed, getCurrentInstance } from 'vue';

/**
 * Hyphenate a camelCase prop name to its kebab-case form,
 * matching Vue runtime's `hyphenate` used for in-DOM attribute keys.
 */
const hyphenate = (str: string) => str.replace(/\B([A-Z])/g, '-$1').toLowerCase();

/**
 * Check whether a prop key is explicitly passed from parent vnode.
 *
 * Vue keeps the original key on `vnode.props` — templates may pass either
 * camelCase (`cancelBtn`) or kebab-case (`cancel-btn`), both normalized into
 * the same component prop. Both forms are checked so multi-word props passed
 * via in-DOM templates (kebab-case) are detected as well.
 *
 * Useful for controlled/uncontrolled mode detection.
 */
export function useHasVNodeProp(propName: string) {
  const instance = getCurrentInstance();

  return computed(() => {
    const vnodeProps = instance?.vnode.props;
    if (!vnodeProps) return false;
    return propName in vnodeProps || hyphenate(propName) in vnodeProps;
  });
}
