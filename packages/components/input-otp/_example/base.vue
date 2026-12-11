<template>
  <t-space direction="vertical">
    <t-input-otp v-model="value1" />

    <t-input-otp v-model="value2" :length="6">
      <template #separator="{ index }">
        <span v-if="index === 2" class="demo-separator">-</span>
      </template>
    </t-input-otp>

    <t-input-otp v-model="value3" mask />

    <t-input-otp v-model="value4" mask :length="6">
      <template #separator="{ index }">
        <span v-if="index === 2" class="demo-separator">-</span>
      </template>
    </t-input-otp>

    <t-input-otp v-model="value5" :gap="0" />
  </t-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const value1 = ref('825');
const value2 = ref('825');
const value3 = ref('825');
const value4 = ref('825');
const value5 = ref('825');
</script>

<style scoped>
.demo-separator {
  padding: 0 4px;
  color: var(--td-text-color-placeholder);
}
</style>
