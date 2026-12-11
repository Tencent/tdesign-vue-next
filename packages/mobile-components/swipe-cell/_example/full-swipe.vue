<template>
  <tdesign-demo-block summary="滑动到底自动执行操作">
    <!-- 数组 · 单操作项 -->
    <t-swipe-cell full-swipe :left="singleAction" :right="singleAction">
      <t-cell title="左右滑到底删除" note="数组 · 单操作项"></t-cell>
    </t-swipe-cell>

    <!-- 数组 · 多操作项 -->
    <t-swipe-cell full-swipe :left="multiActions" :right="multiActions" style="margin-top: 16px">
      <t-cell title="左右滑到底删除（最外侧项）" note="数组 · 多操作项"></t-cell>
    </t-swipe-cell>

    <!-- 插槽 · 单操作项 -->
    <t-swipe-cell full-swipe style="margin-top: 16px">
      <t-cell title="左右滑到底删除" note="插槽 · 单操作项"></t-cell>
      <template #left>
        <div class="btn delete-btn" @click="handleClick('删除')">删除</div>
      </template>
      <template #right>
        <div class="btn delete-btn" @click="handleClick('删除')">删除</div>
      </template>
    </t-swipe-cell>

    <!-- 插槽 · 多操作项 -->
    <t-swipe-cell full-swipe style="margin-top: 16px">
      <t-cell title="左右滑到底删除（最外侧项）" note="插槽 · 多操作项"></t-cell>
      <template #left>
        <div class="btn favor-btn" @click="handleClick('收藏')">收藏</div>
        <div class="btn edit-btn" @click="handleClick('编辑')">编辑</div>
        <div class="btn delete-btn" @click="handleClick('删除')">删除</div>
      </template>
      <template #right>
        <div class="btn favor-btn" @click="handleClick('收藏')">收藏</div>
        <div class="btn edit-btn" @click="handleClick('编辑')">编辑</div>
        <div class="btn delete-btn" @click="handleClick('删除')">删除</div>
      </template>
    </t-swipe-cell>
  </tdesign-demo-block>
</template>

<script setup lang="ts">
import { Toast } from 'tdesign-mobile-vue';
import type { SwipeActionItem } from 'tdesign-mobile-vue';

const singleAction: SwipeActionItem[] = [{ text: '删除', className: 'btn delete-btn', onClick: () => Toast('删除') }];

const multiActions: SwipeActionItem[] = [
  { text: '收藏', className: 'btn favor-btn', onClick: () => Toast('收藏') },
  { text: '删除', className: 'btn delete-btn', onClick: () => Toast('删除') },
];

const handleClick = (value: string) => {
  Toast(value);
};
</script>

<style lang="less">
.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 16px;
  color: white;
}

.delete-btn {
  background-color: #e34d59;
}

.edit-btn {
  background-color: #ed7b2f;
}

.favor-btn {
  background-color: #0052d9;
}
</style>
