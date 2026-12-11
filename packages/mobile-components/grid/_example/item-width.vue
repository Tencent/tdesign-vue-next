<template>
  <div class="grid-width-demo">
    <p>只指定宽度，列数随容器变化</p>
    <div class="grid-width-demo__resize">
      <t-grid :item-width="100" :gutter="12">
        <t-grid-item v-for="item in items" :key="item" :text="item">
          <template #icon><app-icon /></template>
        </t-grid-item>
      </t-grid>
    </div>
    <p>同时指定宽度和列数，放不下时横向滚动</p>
    <t-grid :item-width="100" :column="4" :gutter="12">
      <t-grid-item v-for="item in items" :key="item" :text="item">
        <template #icon><app-icon /></template>
      </t-grid-item>
    </t-grid>
  </div>
</template>

<script lang="ts" setup>
import { AppIcon } from 'tdesign-icons-vue-next';

const items = ['日程', '文件', '消息', '待办', '报表', '费用', '通讯录', '设置'];
</script>

<style scoped>
.grid-width-demo p {
  padding: 0 16px;
}

.grid-width-demo__resize {
  width: 100%;
  min-width: 160px;
  max-width: 100%;
  overflow: auto;
  resize: horizontal;
}
</style>
