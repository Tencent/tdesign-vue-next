<template>
  <div class="masonry-demo-card">
    <t-image class="masonry-demo-card__image" :src="image" fit="cover" :style="imageStyle" />
    <div class="masonry-demo-card__content">
      <p class="masonry-demo-card__desc">{{ desc }}</p>
      <div class="masonry-demo-card__footer">
        <div class="masonry-demo-card__user">
          <t-avatar size="var(--td-size-8)" :image="avatar" />
          <span class="masonry-demo-card__name">{{ name }}</span>
        </div>
        <div class="masonry-demo-card__like">
          <heart-icon size="20px" />
          <span>{{ likes }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { HeartIcon } from 'tdesign-icons-vue-next';

const props = defineProps<{
  image: string;
  desc?: string;
  avatar?: string;
  name?: string;
  likes?: number | string;
  ratio?: string;
  imageHeight?: string;
}>();

const imageStyle = computed(() =>
  props.imageHeight ? { height: props.imageHeight } : { aspectRatio: props.ratio || '4 / 3' },
);
</script>

<style scoped>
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
