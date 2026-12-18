<template>
  <div class="masonry-demo-fixed-width">
    <t-masonry type="fixed-both" :items="items" :column="2" :gap="8" :render-item="renderItem" />
  </div>
</template>

<script lang="tsx" setup>
import MasonryCard from './masonry-card.vue';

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
  <MasonryCard image={IMAGE} imageHeight="150px" desc={item.desc} avatar={AVATAR} name={item.name} likes={item.likes} />
);
</script>

<style>
.masonry-demo-fixed-width {
  width: 600px;
  max-width: 100%;
}
</style>
