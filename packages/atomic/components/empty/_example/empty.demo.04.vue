<script setup lang="ts">
import { Empty } from '../index';
</script>

<template>
  <div class="flex flex-wrap justify-center gap-8">
    <Empty type="empty" />
    <Empty type="maintenance" />
    <Empty type="network-error" />
    <Empty type="success" />
    <Empty type="fail" />
  </div>
</template>
