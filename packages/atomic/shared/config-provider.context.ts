import type { GlobalConfigProvider, ResolvedConfigProvider } from '@tdesign/atomic-shared';
import type { ComputedRef, Ref } from 'vue';
import { defaultGlobalConfig, resolveConfigEntry, t } from '@tdesign/atomic-shared';
import { createContext } from 'reka-ui';
import { computed, getCurrentInstance, ref } from 'vue';

export interface TConfigProviderContext {
  globalConfig: ComputedRef<GlobalConfigProvider>;
}

export const [injectTConfigProviderContext, provideTConfigProviderContext] =
  createContext<TConfigProviderContext>('TConfigProvider');

export const globalConfigStore: Ref<GlobalConfigProvider> = ref(defaultGlobalConfig);

export function useConfig<K extends keyof ResolvedConfigProvider>(
  name: K,
): {
  config: ComputedRef<ResolvedConfigProvider[K]>;
  globalConfig: ComputedRef<GlobalConfigProvider>;
  t: typeof t;
} {
  const ctx = getCurrentInstance() ? injectTConfigProviderContext(null) : null;
  const resolved = computed<GlobalConfigProvider>(() => ctx?.globalConfig.value ?? globalConfigStore.value);
  const config = computed(() => resolveConfigEntry(resolved.value, name));
  return {
    config,
    globalConfig: resolved,
    t,
  };
}
