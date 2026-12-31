<script lang="ts">
import type { TdEmptyPropsBase } from '@tdesign/atomic-shared';
import type { VNode } from 'vue';
import { isString } from '@tdesign/atomic-shared';
import { CheckCircleIcon, InfoCircleIcon } from 'tdesign-icons-vue-next';
import { computed } from 'vue';
import { useConfig } from '../../shared';
import { emptyClassMap, emptySizeMap, emptyTitleVariants } from './empty.variants';

export type TdEmptyProps = TdEmptyPropsBase<VNode>;

const defaultTitles: Record<NonNullable<TdEmptyProps['type']>, string> = {
  fail: '失败',
  empty: '暂无数据',
  success: '成功',
  maintenance: '建设中',
  'network-error': '网络错误',
};
</script>

<script setup lang="ts">
defineOptions({ name: 'TEmpty' });

const props = withDefaults(defineProps<TdEmptyProps>(), {
  type: 'empty',
  size: 'medium',
  image: undefined,
});

const { config } = useConfig('empty');

const title = computed(() => props.title ?? config.value.titleText?.[props.type] ?? defaultTitles[props.type]);

const showImage = computed(() => props.image !== null && props.image !== false);
</script>

<template>
  <div data-slot="empty" :class="emptyClassMap.root">
    <slot>
      <slot v-if="showImage" name="image">
        <div :class="emptySizeMap[size]" :style="imageStyle">
          <img v-if="isString(image)" :src="image" alt="" role="presentation" :class="emptyClassMap.image" />
          <template v-else>
            <svg
              v-if="type === 'empty'"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              :class="emptyClassMap.iconFill"
            >
              <path d="M22 0H26V8H22V0Z" />
              <path d="M10.002 1.17157L7.17353 4L13.002 9.82843L15.8304 7L10.002 1.17157Z" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2 27.4689L10.8394 12H37.1606L46 27.4689V44H2V27.4689ZM13.1606 16L7.44636 26H17.8025L18.1889 27.5015C18.8551 30.0898 21.207 32 24 32C26.793 32 29.1449 30.0898 29.8111 27.5015L30.1975 26H40.5536L34.8394 16H13.1606Z"
              />
              <path d="M37.998 1.17157L32.1696 7L34.998 9.82843L40.8265 4L37.998 1.17157Z" />
            </svg>
            <InfoCircleIcon v-else-if="type === 'fail'" :class="emptyClassMap.iconFail" />
            <CheckCircleIcon v-else-if="type === 'success'" :class="emptyClassMap.iconSuccess" />
            <svg
              v-else-if="type === 'network-error'"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              :class="emptyClassMap.iconFill"
            >
              <path d="M26 17V2H22V17H26Z" />
              <path d="M26.0078 20H22V24.0078H26.0078V20Z" />
              <path
                d="M2.75751 13.45C7.29713 9.80916 12.553 7.50276 18 6.53088V28H30V6.53052C35.4475 7.50216 40.7038 9.80854 45.2438 13.4497L46.8021 14.6995L24.0006 43.2016L1.19922 14.6998L2.75751 13.45Z"
              />
            </svg>
            <svg
              v-else-if="type === 'maintenance'"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              :class="emptyClassMap.iconFill"
            >
              <path d="M29.5237 17L24 3.82812L18.4763 17H29.5237Z" />
              <path d="M31.2011 21H16.7989L13.6699 28.4615H34.3301L31.2011 21Z" />
              <path d="M36.0076 32.4615H11.9924L9.66997 37.9997H6V41.9997H42V37.9997H38.33L36.0076 32.4615Z" />
            </svg>
          </template>
        </div>
      </slot>
      <slot name="title">
        <div data-slot="empty-title" :class="emptyTitleVariants({ withImage: showImage })">
          {{ title }}
        </div>
      </slot>
      <slot v-if="$slots.description || description" name="description">
        <div data-slot="empty-description" :class="emptyClassMap.description">
          {{ description }}
        </div>
      </slot>
      <slot v-if="$slots.action || action" name="action">
        <div data-slot="empty-action" :class="emptyClassMap.action">
          {{ action }}
        </div>
      </slot>
    </slot>
  </div>
</template>
