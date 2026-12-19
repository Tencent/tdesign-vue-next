<template>
  <div class="masonry-demo">
    <t-space direction="vertical" style="margin-bottom: 16px">
      <t-button @click="addItem">新增一项</t-button>
      <t-space align="center">
        <span>strategy:</span>
        <t-radio-group v-model="strategy" variant="default-filled">
          <t-radio-button value="shortest">shortest</t-radio-button>
          <t-radio-button value="sequential">sequential</t-radio-button>
        </t-radio-group>
      </t-space>
    </t-space>
    <t-scrollbar :container="{ height: 680 }">
      <t-masonry :items="items" :column="4" :gap="8" :strategy="strategy" :render-item="renderItem" />
    </t-scrollbar>
  </div>
</template>

<script lang="tsx" setup>
import { ref } from 'vue';
import { Avatar as TdAvatar, Image as TdImage } from 'tdesign-vue-next';
import { HeartIcon } from 'tdesign-icons-vue-next';

const AVATAR = 'https://tdesign.gtimg.com/site/avatar.jpg';
const DESC = '这是一段冗长的文字描述。';
const IMAGE = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const RATIOS = ['4 / 3', '1 / 1', '3 / 4', '16 / 9'];
const DESCS = [DESC, DESC.repeat(2), DESC.repeat(3)];
const NAMES = ['SZ家 周边深圳', '设计小助手', 'TDesign', '前端开发', '产品体验', '视觉设计'];

interface DemoItem {
  key: number;
  ratio: string;
  desc: string;
  name: string;
  likes: number;
}

const strategy = ref<'shortest' | 'sequential'>('shortest');
const items = ref<DemoItem[]>([
  { key: 1, ratio: '4 / 3', desc: DESC.repeat(2), name: 'SZ家 周边深圳', likes: 6 },
  { key: 2, ratio: '1 / 1', desc: DESC, name: '设计小助手', likes: 12 },
  { key: 3, ratio: '3 / 4', desc: DESC.repeat(3), name: 'TDesign', likes: 8 },
  { key: 4, ratio: '16 / 9', desc: DESC.repeat(2), name: '前端开发', likes: 3 },
  { key: 5, ratio: '4 / 3', desc: DESC.repeat(4), name: '产品体验', likes: 15 },
  { key: 6, ratio: '1 / 1', desc: DESC, name: '视觉设计', likes: 9 },
]);

let nextKey = 7;

const addItem = () => {
  const index = nextKey - 1;
  items.value.push({
    key: nextKey,
    ratio: RATIOS[index % RATIOS.length],
    desc: DESCS[index % DESCS.length],
    name: NAMES[index % NAMES.length],
    likes: 6 + (index % 10),
  });
  nextKey += 1;
};

const renderItem = (item: DemoItem) => (
  <div class="masonry-demo-card">
    <TdImage class="masonry-demo-card__image" src={IMAGE} fit="cover" style={{ aspectRatio: item.ratio }} />
    <div class="masonry-demo-card__content">
      <p class="masonry-demo-card__desc">{item.desc}</p>
      <div class="masonry-demo-card__footer">
        <div class="masonry-demo-card__user">
          <TdAvatar size="var(--td-size-8)" image={AVATAR} />
          <span class="masonry-demo-card__name">{item.name}</span>
        </div>
        <div class="masonry-demo-card__like">
          <HeartIcon size="20px" />
          <span>{item.likes}</span>
        </div>
      </div>
    </div>
  </div>
);
</script>

<style>
.masonry-demo__toolbar {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-s);
  margin-bottom: var(--td-comp-margin-m);
}

.masonry-demo__inner {
  padding-right: var(--td-comp-paddingLR-s);
}

.masonry-demo-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--td-component-stroke);
  border-radius: var(--td-radius-large);
  background: var(--td-bg-color-container);
  box-sizing: border-box;
}

.masonry-demo-card__image {
  display: block;
  width: 100%;
  flex-shrink: 0;
}

.masonry-demo-card__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--td-comp-margin-m);
  padding: var(--td-comp-paddingTB-m) var(--td-comp-paddingLR-m);
  min-width: 0;
}

.masonry-demo-card__desc {
  margin: 0;
  color: var(--td-text-color-primary);
  font-size: var(--td-font-size-body-medium);
  line-height: var(--td-line-height-body-medium);
}

.masonry-demo-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--td-comp-margin-s);
  margin-top: auto;
  color: var(--td-text-color-placeholder);
  font-size: var(--td-font-size-body-small);
  line-height: var(--td-line-height-body-small);
}

.masonry-demo-card__user {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-s);
  min-width: 0;
}

.masonry-demo-card__name {
  overflow: hidden;
  color: var(--td-text-color-secondary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.masonry-demo-card__like {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-xxs);
  flex-shrink: 0;
}
</style>
