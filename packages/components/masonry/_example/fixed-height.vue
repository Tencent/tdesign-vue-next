<template>
  <div class="masonry-demo-fixed-width">
    <t-masonry type="fixed-height" :items="items" :gap="8" :render-item="renderItem" />
  </div>
</template>

<script lang="tsx" setup>
import { HeartIcon } from 'tdesign-icons-vue-next';

const AVATAR = 'https://tdesign.gtimg.com/site/avatar.jpg';
const DESC = '这是一段冗长的文字描述。';
const IMAGE = 'https://tdesign.gtimg.com/demo/demo-image-1.png';
const widths = [200, 196, 188, 180, 204, 200];

const items = [
  { key: 1, height: 160, desc: DESC, name: 'SZ家 周边深圳', likes: 6 },
  { key: 2, height: 160, desc: DESC.repeat(2), name: '设计小助手', likes: 12 },
  { key: 3, height: 160, desc: DESC, name: 'TDesign', likes: 8 },
  { key: 4, height: 160, desc: DESC.repeat(2), name: '前端开发', likes: 3 },
  { key: 5, height: 160, desc: DESC, name: '产品体验', likes: 15 },
  { key: 6, height: 160, desc: DESC, name: '视觉设计', likes: 9 },
];

const renderItem = (item: typeof items[number], index: number) => (
  <div class="masonry-cover-card" style={{ width: `${widths[index]}px` }}>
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
.masonry-demo-fixed-width {
  width: 600px;
  max-width: 100%;
}

.masonry-cover-card {
  position: relative;
  overflow: hidden;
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
