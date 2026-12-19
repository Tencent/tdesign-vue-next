<!-- 该脚本为自动生成，如有需要请在 /script/generate-usage/index.js 中调整 -->
<template>
  <base-usage :code="usageCode" :config-list="configList" :panel-list="panelList" @panel-change="onPanelChange">
    <template #masonry="{ configProps }">
      <div :style="{ width: '500px' }">
        <t-masonry v-bind="configProps" :gap="8" :items="items" :render-item="renderItem" />
      </div>
    </template>
  </base-usage>
</template>

<script setup lang="tsx">
/* eslint-disable */
import { ref } from 'vue';
import { Avatar, Image } from 'tdesign-vue-next';
import { HeartIcon } from 'tdesign-icons-vue-next';
import configJson from './props.json';

const configList = ref(configJson);
const panelList = [{ label: 'masonry', value: 'masonry' }];

const IMAGE = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const AVATAR = 'https://tdesign.gtimg.com/site/avatar.jpg';
const DESC = '这是一段冗长的文字描述。'.repeat(2);
const items = Array.from({ length: 4 }, (_, index) => ({ key: index }));

const renderItem = () => (
  <div class="masonry-usage-card">
    <Image class="masonry-usage-card__image" src={IMAGE} fit="cover" style={{ aspectRatio: '4 / 3' }} />
    <div class="masonry-usage-card__content">
      <p class="masonry-usage-card__desc">{DESC}</p>
      <div class="masonry-usage-card__footer">
        <div class="masonry-usage-card__user">
          <Avatar size="var(--td-size-8)" image={AVATAR} />
          <span class="masonry-usage-card__name">SZ家 周边深圳</span>
        </div>
        <div class="masonry-usage-card__like">
          <HeartIcon size="20px" />
          <span>6</span>
        </div>
      </div>
    </div>
  </div>
);

const usageCodeMap = {
  masonry:
    '\n        <div :style="{ width: \'375px\' }">\n          <t-masonry v-bind="configProps" :gap="8" :items="items" :render-item="renderItem" />\n        </div>\n      ',
};
const usageCode = ref(`<template>${usageCodeMap[panelList[0].value].trim()}</template>`);

function onPanelChange(panel) {
  usageCode.value = `<template>${usageCodeMap[panel].trim()}</template>`;
}
</script>

<style>
.masonry-usage-card {
  overflow: hidden;
  border: 1px solid var(--td-component-stroke);
  border-radius: var(--td-radius-large);
  background: var(--td-bg-color-container);
  box-sizing: border-box;
}

.masonry-usage-card__image {
  display: block;
  width: 100%;
}

.masonry-usage-card__content {
  display: flex;
  flex-direction: column;
  gap: var(--td-comp-margin-m);
  padding: var(--td-comp-paddingTB-m) var(--td-comp-paddingLR-m);
}

.masonry-usage-card__desc {
  margin: 0;
  color: var(--td-text-color-primary);
  font-size: var(--td-font-size-body-medium);
  line-height: var(--td-line-height-body-medium);
}

.masonry-usage-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--td-comp-margin-s);
  color: var(--td-text-color-placeholder);
  font-size: var(--td-font-size-body-small);
  line-height: var(--td-line-height-body-small);
}

.masonry-usage-card__user {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-s);
  min-width: 0;
}

.masonry-usage-card__name {
  overflow: hidden;
  color: var(--td-text-color-secondary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.masonry-usage-card__like {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-xxs);
  flex-shrink: 0;
}
</style>
