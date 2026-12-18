<template>
  <div class="masonry-cover-card" :style="rootStyle">
    <img class="masonry-cover-card__image" :src="image" alt="" />
    <div class="masonry-cover-card__gradient" />
    <div class="masonry-cover-card__content">
      <p class="masonry-cover-card__desc">{{ desc }}</p>
      <div class="masonry-cover-card__footer">
        <div class="masonry-cover-card__user">
          <img class="masonry-cover-card__avatar" :src="avatar" alt="" />
          <span class="masonry-cover-card__name">{{ name }}</span>
        </div>
        <div class="masonry-cover-card__like">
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
  width?: string;
}>();

const rootStyle = computed(() => ({
  width: props.width || '100%',
  height: '100%',
}));
</script>

<style scoped>
.masonry-cover-card {
  position: relative;
  overflow: hidden;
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
