<script setup lang="ts">
import { reactive } from 'vue';
import { Button } from '../../button';
import { Collapse, CollapsePanel } from '../index';

const checkMap = reactive({
  1: false,
  2: true,
  3: false,
  4: true,
});
</script>

<template>
  <Collapse>
    <CollapsePanel
      v-for="i in 4"
      :key="i"
      :value="`item-${i}`"
      :disabled="checkMap[i as keyof typeof checkMap]"
      header="这是一个折叠标题可以设置右侧操作区域"
    >
      <template #headerRightContent>
        <div class="flex items-center gap-2 px-4">
          <label class="inline-flex items-center gap-1">
            <input v-model="checkMap[i as keyof typeof checkMap]" type="checkbox" /> 禁用
          </label>
          <Button theme="primary" size="small"> 操作 </Button>
        </div>
      </template>
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>
  </Collapse>
</template>
