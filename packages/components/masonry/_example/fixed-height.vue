<template>
  <div class="masonry-demo-fixed-width">
    <t-masonry type="fixed-height" :items="items" :gap="8" :render-item="renderItem" />
  </div>
</template>

<script lang="tsx" setup>
import MasonryCoverCard from './masonry-cover-card.vue';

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
  <MasonryCoverCard
    image={IMAGE}
    desc={item.desc}
    width={`${widths[index]}px`}
    avatar={AVATAR}
    name={item.name}
    likes={item.likes}
  />
);
</script>

<style>
.masonry-demo-fixed-width {
  width: 600px;
  max-width: 100%;
}
</style>
