<script setup lang="ts">
import { ref } from 'vue';
import { Collapse, CollapsePanel } from '../index';

const disabled = ref(false);
const borderless = ref(false);
const showArrow = ref(true);
</script>

<template>
  <div class="flex flex-col gap-4">
    <Collapse :expand-icon="showArrow" :disabled="disabled" :borderless="borderless">
      <CollapsePanel value="0" header="这是一个折叠标题">
        <div class="py-3">这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。</div>
      </CollapsePanel>
      <CollapsePanel value="1">
        <template #header>
          <span class="text-brand">这是一个自定义的折叠标题</span>
        </template>
        <div class="py-3">标题内容通过 header 插槽传入，状态栏的开关同时作用于整组面板。</div>
      </CollapsePanel>
    </Collapse>

    <div class="flex flex-wrap items-center gap-4">
      <label class="inline-flex items-center gap-1"> <input v-model="disabled" type="checkbox" /> 全部禁用 </label>
      <label class="inline-flex items-center gap-1"> <input v-model="borderless" type="checkbox" /> 无边框模式 </label>
      <label class="inline-flex items-center gap-1"> <input v-model="showArrow" type="checkbox" /> 显示箭头 </label>
    </div>
  </div>
</template>
