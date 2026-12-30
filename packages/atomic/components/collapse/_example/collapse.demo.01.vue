<script setup lang="ts">
import { ref } from 'vue';
import { Collapse, CollapsePanel } from '../index';

const currentItem = ref(['item-2']);
</script>

<template>
  <Collapse v-model="currentItem">
    <CollapsePanel value="item-1" header="这是一个折叠标题">
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>

    <CollapsePanel value="item-2" header="设置默认展开项" destroy-on-collapse>
      <div class="py-3">
        这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。
      </div>
    </CollapsePanel>

    <CollapsePanel value="item-3" header="自定义折叠面板内容">
      <div class="py-3">这是自定义的折叠面板内容，可以放入任意文字、图片或组件。</div>
    </CollapsePanel>

    <CollapsePanel value="item-4" header="嵌套折叠面板">
      <div class="py-3">
        <Collapse default-expand-all>
          <CollapsePanel value="item-41" header="子面板1">
            <div class="py-3">这是子面板1</div>
          </CollapsePanel>
          <CollapsePanel value="item-42" header="子面板2">
            <div class="py-3">这是子面板2</div>
          </CollapsePanel>
          <CollapsePanel value="item-43" header="子面板3">
            <div class="py-3">这是子面板3</div>
          </CollapsePanel>
          <CollapsePanel value="item-44" header="子面板4">
            <div class="py-3">这是子面板4</div>
          </CollapsePanel>
        </Collapse>
      </div>
    </CollapsePanel>
  </Collapse>

  <p>当前展开项:{{ currentItem }}</p>
</template>
