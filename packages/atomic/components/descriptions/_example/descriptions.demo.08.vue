<script setup lang="ts">
import { Descriptions, DescriptionsItem } from '../index';
</script>

<template>
  <Descriptions title="Shipping address" bordered>
    <DescriptionsItem label="Name">TDesign</DescriptionsItem>
    <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
    <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
    <DescriptionsItem label="Address">
      <Descriptions :label-style="{ background: '#f4f4f4' }" colon>
        <DescriptionsItem label="City">Shenzhen</DescriptionsItem>
        <DescriptionsItem label="Detail">Penguin Island D1 4A Mail Center</DescriptionsItem>
      </Descriptions>
    </DescriptionsItem>
  </Descriptions>
</template>
