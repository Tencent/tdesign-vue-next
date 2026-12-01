<template>
  <main class="hover-directions">
    <div class="hover-directions__instructions">
      <h1>四方向菜单展开</h1>
      <p>悬停「菜单 01」，斜移进入弹层，再移回触发项。直接移到「菜单 02」时，应正常切换。</p>
      <p>每组 3 个一级菜单，每个一级菜单可展开 6 项，每个二级菜单可再展开 9 项。</p>
    </div>

    <section
      v-for="{ direction, label, component, width } in scenarios"
      :key="direction"
      class="hover-directions__case"
      :class="`hover-directions__case--${direction}`"
      :data-direction="direction"
    >
      <h2>{{ label }}</h2>
      <component :is="component" :width="width" expand-type="popup">
        <t-submenu
          v-for="item in firstLevel"
          :key="item"
          :title="`菜单 ${item}`"
          :value="item"
          :popup-props="{
            overlayClassName: `hover-directions__popup--${direction}-${item}`,
            overlayInnerStyle: { minWidth: '220px' },
          }"
        >
          <t-submenu
            v-for="child in secondLevel"
            :key="child"
            :title="`二级 ${child}`"
            :value="`${item}-${child}`"
            :popup-props="{ overlayClassName: `hover-directions__nested--${direction}-${item}-${child}` }"
          >
            <t-menu-item v-for="leaf in thirdLevel" :key="leaf" :value="`${item}-${child}-${leaf}`">
              三级 {{ leaf }}
            </t-menu-item>
          </t-submenu>
        </t-submenu>
      </component>
    </section>
    <Teleport to="body">
      <div
        v-for="direction in directions"
        :key="direction"
        ref="layers"
        class="hover-directions__preview"
        :data-menu-path-preview="direction"
        aria-hidden="true"
        hidden
      />
    </Teleport>
  </main>
</template>

<script setup lang="ts">
import { provide, shallowRef } from 'vue';
import { HeadMenu, Menu } from 'tdesign-vue-next';
import { menuTrianglePreviewKey } from '../utils/safe-triangle';

const directions = ['back', 'forward'] as const;
const layers = shallowRef<HTMLElement[]>([]);
let previewOwner: HTMLElement;

provide(menuTrianglePreviewKey, (owner, areas) => {
  if (!areas && owner !== previewOwner) return;
  previewOwner = owner;
  for (const layer of layers.value) {
    const area = layer.dataset.menuPathPreview === 'back' ? areas?.back : areas?.forward;
    layer.hidden = !area;
    if (area) layer.style.clipPath = area.outline();
  }
});

const menuItems = (length: number) => Array.from({ length }, (_, index) => String(index + 1).padStart(2, '0'));
const firstLevel = menuItems(3);
const secondLevel = menuItems(6);
const thirdLevel = menuItems(9);

const scenarios = [
  { direction: 'down', label: '↓ 向下展开', component: HeadMenu },
  { direction: 'up', label: '↑ 向上展开', component: HeadMenu },
  { direction: 'right', label: '→ 向右展开', component: Menu, width: '144px' },
  { direction: 'left', label: '← 向左展开', component: Menu, width: '144px' },
];
</script>

<style scoped>
.hover-directions {
  color: var(--td-text-color-primary);
}

.hover-directions__instructions {
  position: fixed;
  top: 50%;
  left: 50%;
  width: min(320px, 42vw);
  transform: translate(-50%, -50%);
  text-align: center;
}

.hover-directions__instructions h1 {
  margin: 0 0 12px;
  font-size: 24px;
}

.hover-directions__instructions p {
  margin: 6px 0;
  color: var(--td-text-color-secondary);
  line-height: 1.6;
}

.hover-directions__preview {
  position: fixed;
  z-index: 10000;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hover-directions__case {
  position: fixed;
}

.hover-directions__case h2 {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 500;
}

.hover-directions__case--down,
.hover-directions__case--up {
  left: 50%;
  width: min(380px, calc(100vw - 24px));
  transform: translateX(-50%);
}

.hover-directions__case--down {
  top: 12px;
}

.hover-directions__case--up {
  bottom: 12px;
}

.hover-directions__case--right,
.hover-directions__case--left {
  top: 50%;
  width: 144px;
  transform: translateY(-50%);
}

.hover-directions__case--right {
  left: 12px;
}

.hover-directions__case--left {
  right: 12px;
}
</style>
