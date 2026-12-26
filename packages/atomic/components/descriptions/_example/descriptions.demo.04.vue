<script setup lang="ts">
import { ref } from 'vue';
import { Descriptions, DescriptionsItem } from '../index';

type Layout = 'horizontal' | 'vertical';

const layout = ref<Layout>('horizontal');
const itemLayout = ref<Layout>('horizontal');
const firstItemSpan = ref('1');

const layoutOptions: Layout[] = ['horizontal', 'vertical'];
const itemLayoutOptions: Layout[] = ['horizontal', 'vertical'];
const firstItemSpanOptions = ['1', '2', '3'];
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div class="flex gap-4">
      <span>layout：</span>
      <label v-for="option in layoutOptions" :key="option" class="flex items-center gap-1">
        <input v-model="layout" type="radio" :value="option" />
        {{ option }}
      </label>
    </div>

    <div class="flex gap-4">
      <span>itemLayout：</span>
      <label v-for="option in itemLayoutOptions" :key="option" class="flex items-center gap-1">
        <input v-model="itemLayout" type="radio" :value="option" />
        {{ option }}
      </label>
    </div>

    <div class="flex gap-4">
      <span>第一个 item 的 span：</span>
      <label v-for="option in firstItemSpanOptions" :key="option" class="flex items-center gap-1">
        <input v-model="firstItemSpan" type="radio" :value="option" :disabled="layout === 'vertical'" />
        {{ option }}
      </label>
      <span style="color: #333; font-size: 12px">
        {{ layout === 'vertical' ? '当 layout 为 vertical 时，span 设置将失效' : '' }}
        {{ layout !== 'vertical' && +firstItemSpan > 3 ? 'span 设置大于 column 时，span 将设置为 column' : '' }}
      </span>
    </div>

    <Descriptions title="Shipping address" bordered :layout="layout" :item-layout="itemLayout" :column="3">
      <DescriptionsItem label="Name" :span="+firstItemSpan">TDesign</DescriptionsItem>
      <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
      <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
      <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
    </Descriptions>
  </div>
</template>
