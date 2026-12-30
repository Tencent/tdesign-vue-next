<script setup lang="ts">
import { ref } from 'vue';
import { Collapse, CollapsePanel } from '../index';

const currentItem = ref<string[]>([]);
</script>

<template>
  <Collapse v-model="currentItem" expand-mutex>
    <CollapsePanel v-for="i in 4" :key="i" :value="`item-${i}`" header="这是一个折叠标题">
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>
  </Collapse>

  <p>当前展开项:{{ currentItem }}</p>
</template>
