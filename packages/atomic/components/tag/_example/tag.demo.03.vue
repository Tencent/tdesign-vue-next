<script setup lang="ts">
import { AddIcon, DiscountIcon } from 'tdesign-icons-vue-next';
import type { VNode } from 'vue';
import { h, nextTick, ref } from 'vue';
import { Tag } from '../index';

interface DemoTodo {
  name: string;
  type: 'default';
  showClose: boolean;
  icon?: VNode;
  maxWidth?: number;
  disabled?: boolean;
}

const inputVisible = ref(false);
const inputValue = ref('');
const inputRef = ref<HTMLInputElement>();
const tags = ref<DemoTodo[]>([
  {
    name: '可删除标签可删除标签',
    type: 'default' as const,
    showClose: true,
    maxWidth: 100,
  },
  {
    name: '可删除标签可删除标签',
    type: 'default' as const,
    icon: h(DiscountIcon),
    showClose: true,
    maxWidth: 100,
  },
  {
    name: '可删除标签',
    type: 'default' as const,
    showClose: true,
    disabled: true,
  },
]);

function handleClose(index: number) {
  tags.value.splice(index, 1);
}

function handleInputEnter() {
  const val = inputValue.value.trim();
  if (val && !tags.value.some((item) => item.name === val)) {
    tags.value.push({ name: val, type: 'default', showClose: true, maxWidth: 100 });
  }
  inputVisible.value = false;
  inputValue.value = '';
}

function handleClickAdd() {
  inputVisible.value = true;
  nextTick(() => {
    inputRef.value?.focus();
  });
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap gap-2">
      <Tag theme="primary" closable>标签一</Tag>
      <Tag theme="success" closable>标签二</Tag>
      <Tag theme="warning" closable>标签三</Tag>
      <Tag theme="danger" closable>标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag theme="primary" variant="light" closable>标签一</Tag>
      <Tag theme="success" variant="light" closable>标签二</Tag>
      <Tag theme="warning" variant="light" closable>标签三</Tag>
      <Tag theme="danger" variant="light" closable>标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag variant="outline" theme="primary" closable>标签一</Tag>
      <Tag variant="outline" theme="success" closable>标签二</Tag>
      <Tag variant="outline" theme="warning" closable>标签三</Tag>
      <Tag variant="outline" theme="danger" closable>标签四</Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag
        v-for="(tag, index) in tags"
        :key="index"
        :theme="tag.type"
        :closable="tag.showClose"
        :icon="tag.icon"
        :disabled="tag.disabled"
        :max-width="tag.maxWidth"
        @close="handleClose(index)"
      >
        {{ tag.name }}
      </Tag>
    </div>
    <div class="flex flex-wrap gap-2">
      <Tag v-if="!inputVisible" @click="handleClickAdd">
        <template #icon>
          <AddIcon />
        </template>
        添加标签
      </Tag>
      <input
        v-else
        ref="inputRef"
        v-model="inputValue"
        class="h-6 w-24 rounded border border-gray-300 px-2 text-sm outline-none focus:border-blue-500"
        @blur="handleInputEnter"
        @keyup.enter="handleInputEnter"
      />
    </div>
  </div>
</template>
