<script setup lang="ts">
import { LogoGithubIcon, StarIcon } from 'tdesign-icons-vue-next';
import { h, ref } from 'vue';
import { Collapse, CollapsePanel } from '../index';

const expandOnIconClick = ref(false);
const list = ['left', 'right'] as const;
const placement = ref<typeof list[number]>('left');
</script>

<template>
  <Collapse
    expand-mutex
    :expand-icon="h(StarIcon)"
    :expand-on-row-click="!expandOnIconClick"
    :expand-icon-placement="placement"
  >
    <CollapsePanel value="item-1" header="这是一个折叠标题">
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>

    <CollapsePanel
      value="item-2"
      header="超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行"
    >
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>

    <CollapsePanel value="item-3" header="自定义icon1">
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>

    <CollapsePanel
      value="item-4"
      header="超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行超长文案时换行"
      :expand-icon="h(LogoGithubIcon)"
    >
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>
  </Collapse>

  <div class="space-x-4">
    <label v-for="item in list" :key="item" class="inline-flex items-center gap-1">
      <input v-model="placement" type="radio" :value="item" /> {{ item }}
    </label>
  </div>

  <label class="mt-2 inline-flex items-center gap-1">
    <input v-model="expandOnIconClick" type="checkbox" /> 仅图标响应点击
  </label>
</template>
