<script setup lang="ts">
import { ref } from 'vue';
import { Descriptions, DescriptionsItem } from '../index';

const columnOptions = ['2', '3', '4'];
const column = ref('2');
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div class="flex gap-4">
      <label v-for="option in columnOptions" :key="option" class="flex items-center gap-1">
        <input v-model="column" type="radio" :value="option" />
        {{ option }}
      </label>
    </div>
    <Descriptions bordered :column="+column">
      <DescriptionsItem label="Name">TDesign</DescriptionsItem>
      <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
      <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
      <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
    </Descriptions>
  </div>
</template>
