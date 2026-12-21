<script lang="ts" setup>
import { ref } from 'vue';
import { TagCheck } from '../index';

const checked1 = ref(false);
const checked2 = ref(false);
const checked3 = ref(false);

const styleB = { theme: 'default', variant: 'outline' } as const;
const styleC = { theme: 'primary', variant: 'outline' } as const;
</script>

<template>
  <div class="flex flex-col space-y-4">
    <div class="flex items-center gap-2">
      <span>StyleA</span>
      <TagCheck v-model="checked1" class="mr-8">选中/未选态</TagCheck>
      <TagCheck :checked="true">选中态</TagCheck>
      <TagCheck :checked="false">未选态</TagCheck>
      <TagCheck :checked="true" disabled>选中禁用</TagCheck>
      <TagCheck :checked="false" disabled>未选禁用</TagCheck>
    </div>

    <div class="flex items-center gap-2">
      <span>StyleB</span>
      <TagCheck v-model="checked2" :unchecked-props="styleB" class="mr-8">选中/未选态</TagCheck>
      <TagCheck :checked="true">选中态</TagCheck>
      <TagCheck :checked="false" :unchecked-props="styleB">未选态</TagCheck>
      <TagCheck :checked="true" disabled>选中禁用</TagCheck>
      <TagCheck :checked="false" disabled :unchecked-props="styleB">未选禁用</TagCheck>
    </div>

    <div class="flex items-center gap-2">
      <span>StyleC</span>
      <TagCheck v-model="checked3" :checked-props="styleC" :unchecked-props="styleB" class="mr-8">Outline Tag</TagCheck>
      <TagCheck :checked="true" :checked-props="styleC">Checked</TagCheck>
      <TagCheck :checked="false" :unchecked-props="styleB">Unchecked</TagCheck>
      <TagCheck :checked="true" disabled :checked-props="styleC">Disabled</TagCheck>
      <TagCheck :checked="false" disabled :unchecked-props="styleB">Disabled</TagCheck>
    </div>
  </div>
</template>
