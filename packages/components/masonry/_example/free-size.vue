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
import MasonryCoverCard from './masonry-cover-card.vue';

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
  <MasonryCoverCard image={IMAGE} desc={item.desc} avatar={AVATAR} name={item.name} likes={item.likes} />
);
</script>

<style>
.masonry-demo__scroll {
  width: 100%;
}

.masonry-demo__inner {
  padding-right: var(--td-comp-paddingLR-s);
}
</style>
