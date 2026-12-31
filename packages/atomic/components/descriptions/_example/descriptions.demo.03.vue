<script setup lang="ts">
import { ref } from 'vue';
import { Descriptions, DescriptionsItem } from '../index';

const checked = ref(true);
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <label class="flex items-center gap-2">
      <input v-model="checked" type="checkbox" />
      colon
    </label>
    <Descriptions title="Shipping address" bordered :colon="checked" :column="3">
      <DescriptionsItem label="Name">TDesign</DescriptionsItem>
      <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
      <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
      <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
    </Descriptions>
  </div>
</template>
