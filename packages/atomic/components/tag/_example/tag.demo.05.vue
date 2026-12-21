<script lang="ts" setup>
import { h, ref } from 'vue';
import { TagCheckGroup } from '../index';

const styleB = { theme: 'default', variant: 'outline' } as const;
const styleC = { theme: 'primary', variant: 'outline' } as const;

const checkTagValue1 = ref([1]);
const checkTagValue2 = ref([2]);
const checkTagValue3 = ref([3]);
const checkTagValue4 = ref([4, 6]);
const options = [
  { label: '标签1', value: 1 },
  { label: '标签2', value: 2 },
  { label: h('span', { class: 'bg-yellow-500' }, '标签3'), value: 3 },
  { label: '标签4', value: 4 },
  { label: '标签5', value: '5' },
  { label: '标签6', value: 6 },
];

const avatar = 'https://tdesign.gtimg.com/site/avatar.jpg';
const options2 = [
  { label: 'TAG_A', value: 1, avatar },
  { label: 'TAG_B', value: 2, avatar },
  { label: 'TAG_C', value: 3, avatar },
  { label: 'TAG_D', value: 4, avatar },
  { label: 'TAG_E', value: '5', avatar },
  { label: 'TAG_F', value: 6, avatar },
];
</script>

<template>
  <div class="flex flex-col space-y-4">
    <div class="flex items-center gap-2">
      <label>StyleA</label>
      <TagCheckGroup v-model="checkTagValue1" :options="options" />
    </div>

    <div class="flex items-center gap-2">
      <label>StyleB</label>
      <TagCheckGroup v-model="checkTagValue2" :options="options" :unchecked-props="styleB" multiple />
    </div>

    <div class="flex items-center gap-2">
      <label>StyleC</label>
      <TagCheckGroup
        v-model="checkTagValue3"
        :options="options"
        :checked-props="styleC"
        :unchecked-props="styleB"
        multiple
      />
    </div>

    <div class="flex items-center gap-2">
      <label>CustomContent</label>
      <TagCheckGroup
        v-model="checkTagValue4"
        :options="options2"
        :checked-props="styleC"
        :unchecked-props="styleB"
        multiple
      >
        <template #option="{ label, value, avatar }">
          <div class="flex items-center">
            <img :src="avatar" class="mr-1 size-4 rounded-sm align-[-4px]" />
            <span>{{ label }}({{ value }})</span>
          </div>
        </template>
      </TagCheckGroup>
    </div>
  </div>
</template>
