<script setup lang="ts">
import { ConfigProvider } from '../index';
import { Empty } from '../../empty';
</script>

<template>
  <ConfigProvider :global-config="{ empty: { titleText: { empty: '这里空空如也' } } }">
    <Empty />
  </ConfigProvider>
</template>
