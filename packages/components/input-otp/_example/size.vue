<template>
  <t-space direction="vertical">
    <t-input-otp v-model="value1" size="small" />
    <t-input-otp v-model="value2" size="medium" />
    <t-input-otp v-model="value3" size="large" />
  </t-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const value1 = ref('825');
const value2 = ref('825');
const value3 = ref('825');
</script>
