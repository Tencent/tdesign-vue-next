<script lang="ts">
import type { DeepPartial, GlobalConfigProvider } from '@tdesign/atomic-shared';
import { defaultGlobalConfig, mergeGlobalConfig } from '@tdesign/atomic-shared';
import { globalConfigStore, injectTConfigProviderContext, provideTConfigProviderContext } from '../../shared';
import { computed, watchEffect } from 'vue';

export interface TdConfigProviderProps {
  /**
   * Global config (component default props + locale texts), merged with the nearest ancestor on nesting.
   */
  globalConfig?: DeepPartial<GlobalConfigProvider>;
}
</script>

<script setup lang="ts">
defineOptions({ name: 'TConfigProvider' });

const props = defineProps<TdConfigProviderProps>();

const parent = injectTConfigProviderContext(null);
const merged = computed(() => mergeGlobalConfig(parent?.globalConfig.value ?? defaultGlobalConfig, props.globalConfig));

provideTConfigProviderContext({ globalConfig: merged });

function syncRootConfigToGlobalStore() {
  watchEffect(() => {
    globalConfigStore.value = merged.value;
  });
}

if (!parent) {
  syncRootConfigToGlobalStore();
}
</script>

<template>
  <slot />
</template>
