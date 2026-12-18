<template>
  <div class="masonry-demo-fixed-width">
    <t-masonry type="fixed-both" :items="items" :column="2" :gap="8" :render-item="renderItem" />
  </div>
</template>

<script lang="tsx" setup>
import { Avatar as TdAvatar, Image as TdImage } from 'tdesign-vue-next';
import { HeartIcon } from 'tdesign-icons-vue-next';

const AVATAR = 'https://tdesign.gtimg.com/site/avatar.jpg';
const DESC = '这是一段冗长的文字描述。';
const IMAGE = 'https://tdesign.gtimg.com/demo/demo-image-1.png';

const items = [
  { key: 1, height: 260, desc: DESC.repeat(2), name: 'SZ家 周边深圳', likes: 6 },
  { key: 2, height: 260, desc: DESC.repeat(2), name: '设计小助手', likes: 12 },
  { key: 3, height: 260, desc: DESC.repeat(2), name: 'TDesign', likes: 8 },
  { key: 4, height: 260, desc: DESC.repeat(2), name: '前端开发', likes: 3 },
];

const renderItem = (item: typeof items[number]) => (
  <div class="masonry-demo-card">
    <TdImage class="masonry-demo-card__image" src={IMAGE} fit="cover" style={{ height: '150px' }} />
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
.masonry-demo-fixed-width {
  width: 600px;
  max-width: 100%;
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
