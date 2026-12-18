<template>
  <div class="masonry-demo">
    <t-scrollbar class="masonry-demo__scroll" :container="{ height: 420 }">
      <div class="masonry-demo__inner">
        <t-masonry type="free-size" :items="items" :column="3" :gap="8" :render-item="renderItem" />
      </div>
    </t-scrollbar>
  </div>
</template>

<script lang="tsx" setup>
import { HeartIcon } from 'tdesign-icons-vue-next';

const AVATAR = 'https://tdesign.gtimg.com/site/avatar.jpg';
const DESC = '这是一段冗长的文字描述。';
const IMAGE = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const NAMES = ['SZ家 周边深圳', '设计小助手', 'TDesign', '前端开发', '产品体验', '视觉设计'];
const SIZES = [
  [320, 420],
  [320, 240],
  [320, 400],
  [320, 260],
  [320, 360],
  [320, 300],
  [320, 380],
  [320, 220],
  [320, 440],
  [320, 280],
  [320, 340],
  [320, 320],
];

interface DemoItem {
  key: number;
  width: number;
  height: number;
  desc: string;
  name: string;
  likes: number;
}

const items: DemoItem[] = SIZES.map(([width, height], index) => ({
  key: index + 1,
  width,
  height,
  desc: index % 2 === 0 ? DESC.repeat(2) : DESC,
  name: NAMES[index % NAMES.length],
  likes: 6 + (index % 10),
}));

const renderItem = (item: DemoItem) => (
  <div class="masonry-cover-card">
    <img class="masonry-cover-card__image" src={IMAGE} alt="" />
    <div class="masonry-cover-card__gradient" />
    <div class="masonry-cover-card__content">
      <p class="masonry-cover-card__desc">{item.desc}</p>
      <div class="masonry-cover-card__footer">
        <div class="masonry-cover-card__user">
          <img class="masonry-cover-card__avatar" src={AVATAR} alt="" />
          <span class="masonry-cover-card__name">{item.name}</span>
        </div>
        <div class="masonry-cover-card__like">
          <HeartIcon size="20px" />
          <span>{item.likes}</span>
        </div>
      </div>
    </div>
  </div>
);
</script>

<style>
.masonry-demo__scroll {
  width: 100%;
}

.masonry-demo__inner {
  padding-right: var(--td-comp-paddingLR-s);
}

.masonry-cover-card {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: var(--td-radius-large);
  background: var(--td-bg-color-component);
  color: #fff;
}

.masonry-cover-card__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.masonry-cover-card__gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0.65) 100%);
}

.masonry-cover-card__content {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: var(--td-comp-margin-s);
  padding: var(--td-comp-paddingTB-m) var(--td-comp-paddingLR-m);
}

.masonry-cover-card__desc {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font-size: var(--td-font-size-body-medium);
  line-height: var(--td-line-height-body-medium);
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.masonry-cover-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--td-comp-margin-s);
  font-size: var(--td-font-size-body-small);
  line-height: var(--td-line-height-body-small);
}

.masonry-cover-card__user {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-s);
  min-width: 0;
}

.masonry-cover-card__avatar {
  width: var(--td-size-8);
  height: var(--td-size-8);
  border-radius: var(--td-radius-circle);
  object-fit: cover;
  flex-shrink: 0;
}

.masonry-cover-card__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.masonry-cover-card__like {
  display: flex;
  align-items: center;
  gap: var(--td-comp-margin-xxs);
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.85);
}
</style>
