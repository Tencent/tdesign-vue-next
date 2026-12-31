<script setup lang="ts">
import { Descriptions, DescriptionsItem } from '../index';
</script>

<template>
  <Descriptions
    title="Shipping address"
    bordered
    :label-style="{ width: '100px', textAlign: 'left' }"
    :content-style="{ textAlign: 'right' }"
    :column="3"
  >
    <DescriptionsItem label="Name">TDesign</DescriptionsItem>
    <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
    <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
    <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
  </Descriptions>
</template>
