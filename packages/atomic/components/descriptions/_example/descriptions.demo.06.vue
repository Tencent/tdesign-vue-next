<script setup lang="ts">
import { ref } from 'vue';
import { Descriptions, DescriptionsItem } from '../index';

const tableLayout = ref<'fixed' | 'auto'>('fixed');

const tableLayoutOptions = ['fixed', 'auto'];
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div class="flex gap-4">
      <span>tableLayout: &nbsp;</span>
      <label v-for="option in tableLayoutOptions" :key="option" class="flex items-center gap-1">
        <input v-model="tableLayout" type="radio" :value="option" />
        {{ option }}
      </label>
    </div>
    <Descriptions title="Shipping address" bordered :table-layout="tableLayout">
      <DescriptionsItem label="Name">TDesign</DescriptionsItem>
      <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
      <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
      <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
    </Descriptions>
  </div>
</template>
