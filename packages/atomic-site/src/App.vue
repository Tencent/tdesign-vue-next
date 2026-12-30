<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import {
  CheckIcon,
  ChevronRightIcon,
  CloseIcon,
  JumpIcon,
  LogoGithubFilledIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunnyIcon,
} from 'tdesign-icons-vue-next';
import { Button } from '@tdesign/vue';
import { cli, components, config, guides, quickStart, version, type Manager } from './docs';
import CodeBlock from './CodeBlock.vue';
import Examples from './Examples.vue';
import Hero from './Hero.vue';

const pages = [...guides, ...components];
const current = ref('start');
const source = ref(true);
const manager = ref<Manager>('npm');
const menu = ref(false);
const selected = ref(['button', 'tag', 'avatar']);
const previewOnly = ref(false);
const addCommand = computed(() => {
  const names = selected.value.length === components.length ? '--all' : selected.value.join(' ');
  return 'add ' + names + (previewOnly.value ? ' --dry-run' : '');
});
const dark = ref(localStorage.getItem('atomic-theme') === 'dark');
const search = ref<HTMLDialogElement>();
const query = ref('');
const active = ref(-1);
const submitted = ref(false);
const component = computed(() => components.find((item) => item.id === current.value));
const page = computed(() => pages.find((item) => item.id === current.value) || guides[0]);
const sections = computed(() =>
  current.value === 'cli' ? cli : current.value === 'config' ? config : quickStart(source.value),
);
const toc = computed(() =>
  component.value ? ['安装', ...component.value.demos] : sections.value.map((section) => section.title),
);
const nextPage = computed(() => pages[pages.indexOf(page.value) + 1]);
const searchIndex = computed(() =>
  pages.flatMap((p) => {
    const item = components.find((it) => it.id === p.id);
    const titles = item
      ? ['安装', ...item.demos]
      : (p.id === 'cli' ? cli : p.id === 'config' ? config : quickStart(source.value)).map((s) => s.title);
    const title = item ? item.title + ' ' + item.label : p.title;
    return [{ id: p.id, title }, ...titles.map((text, i) => ({ id: p.id + '/' + i, title: title + ' / ' + text }))];
  }),
);
const searchResults = computed(() => {
  const needle = query.value.trim().toLowerCase();
  return searchIndex.value.filter((it) => (needle ? it.title.toLowerCase().includes(needle) : !it.id.includes('/')));
});
function openSearch() {
  menu.value = false;
  query.value = '';
  search.value?.showModal();
  search.value?.querySelector('input')?.focus();
}
function shortcut(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  } else if (event.key === 'Escape') menu.value = false;
}
function updateActive() {
  const headings = document.querySelectorAll('article section');
  let position = -1;
  headings.forEach((el, i) => {
    if (el.getBoundingClientRect().top <= 120) position = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) position = headings.length - 1;
  active.value = position;
}
async function navigate() {
  const [name, index] = location.hash.slice(1).split('/');
  current.value = pages.find((p) => p.id === name)?.id || 'start';
  document.title = page.value.title + ' · TDesign Atomic';
  menu.value = false;
  submitted.value = false;
  search.value?.close();
  await nextTick();
  const anchor = document.getElementById('section-' + index);
  if (anchor) anchor.scrollIntoView();
  else window.scrollTo(0, 0);
  updateActive();
}
function follow(id: string) {
  if (location.hash === '#' + id) navigate();
  else location.hash = id;
}
watch(
  dark,
  (value) => {
    document.documentElement.classList.toggle('dark', value);
    localStorage.setItem('atomic-theme', value ? 'dark' : 'light');
  },
  { immediate: true },
);
onMounted(() => {
  navigate();
  window.addEventListener('hashchange', navigate);
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('keydown', shortcut);
});
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate);
  window.removeEventListener('scroll', updateActive);
  window.removeEventListener('keydown', shortcut);
});
</script>

<template>
  <header class="bar">
    <div class="bar-inner">
      <button class="mobile icon" aria-label="切换菜单" :aria-expanded="menu" @click="menu = !menu">
        <CloseIcon v-if="menu" /><MenuIcon v-else />
      </button>
      <a class="brand" href="#start" @click.prevent="follow('start')"
        ><img src="/logo.svg" alt="" />TDesign <span>Atomic</span></a
      >
      <span class="version">v{{ version }}</span>
      <div class="tools">
        <button class="search" aria-label="搜索文档" @click="openSearch">
          <SearchIcon /><span>搜索文档</span><kbd>⌘ K</kbd>
        </button>
        <a
          class="icon"
          href="https://github.com/Tencent/tdesign-vue-next/tree/dev/atomic/packages/atomic"
          target="_blank"
          rel="noopener"
          aria-label="GitHub"
          ><LogoGithubFilledIcon
        /></a>
        <button class="icon" :aria-label="dark ? '切换到浅色模式' : '切换到深色模式'" @click="dark = !dark">
          <SunnyIcon v-if="dark" /><MoonIcon v-else />
        </button>
      </div>
    </div>
  </header>
  <div class="layout">
    <button v-if="menu" class="mask" aria-label="关闭菜单" @click="menu = false"></button>
    <nav :class="{ visible: menu }" aria-label="文档导航">
      <div
        v-for="group in [
          { title: '开发指南', items: guides },
          { title: '组件', items: components },
        ]"
        :key="group.title"
        class="nav-group"
      >
        <h2>
          {{ group.title }}<small v-if="group.items === components">{{ components.length }}</small>
        </h2>
        <a
          v-for="p in group.items"
          :key="p.id"
          :href="'#' + p.id"
          :aria-current="current === p.id ? 'page' : undefined"
          @click.prevent="follow(p.id)"
        >
          <component :is="p.icon" />{{ p.title }}<span v-if="'label' in p">{{ p.label }}</span>
        </a>
      </div>
      <div class="nav-group resources">
        <h2>相关资源</h2>
        <a href="https://www.npmjs.com/package/@tdesign/vue" target="_blank" rel="noopener">@tdesign/vue<JumpIcon /></a>
        <a href="https://www.npmjs.com/package/@tdesign/cli" target="_blank" rel="noopener">@tdesign/cli<JumpIcon /></a>
      </div>
    </nav>
    <main>
      <Hero v-if="current === 'start'" />
      <article :key="current">
        <div class="heading">
          <component :is="current === 'start' ? 'h2' : 'h1'"
            >{{ page.title }} <span v-if="component">{{ component.label }}</span></component
          >
          <div v-if="current === 'start' || component" class="modes">
            <button :aria-pressed="source" @click="source = true">CLI 源码</button>
            <button :aria-pressed="!source" @click="source = false">npm 包</button>
          </div>
        </div>
        <template v-if="!component">
          <p v-if="current === 'start'" class="intro">
            {{
              source
                ? '使用 @tdesign/cli 将组件源码添加到项目，按需修改。'
                : '安装 @tdesign/vue，直接从 npm 包导入组件。'
            }}
          </p>
          <p v-else-if="current === 'cli'" class="intro">
            使用 @tdesign/cli 查看和添加组件。下列命令在已有项目的根目录执行。
          </p>
          <p v-else class="intro">管理组件版本、存放目录和 Tailwind CSS 样式入口。</p>
          <div v-if="current === 'start'" class="requirements">
            <CheckIcon />Node.js 22+ <i /> Vue 3.5+ <i /> <a href="#config/2">Tailwind CSS v4 <ChevronRightIcon /></a>
          </div>
          <div :class="{ steps: current === 'start' }">
            <section v-for="(part, i) in sections" :id="'section-' + i" :key="part.title">
              <h2>
                <span v-if="current === 'start'" class="step">{{ i + 1 }}</span
                >{{ part.title }}
              </h2>
              <p>{{ part.text }}</p>
              <template v-if="part.picker">
                <fieldset class="picker" aria-label="生成安装命令">
                  <label v-for="item in components" :key="item.id">
                    <input v-model="selected" type="checkbox" :value="item.id" />
                    {{ item.title }}
                  </label>
                  <label><input v-model="previewOnly" type="checkbox" />仅预览</label>
                </fieldset>
                <CodeBlock v-if="selected.length" v-model="manager" :command="addCommand" />
                <p v-else>请选择至少一个组件。</p>
              </template>
              <CodeBlock v-else-if="part.command" v-model="manager" :command="part.command" :install="part.install" />
              <CodeBlock v-if="part.file" :file="part.file" :code="part.code" />
              <div v-if="current === 'start' && i === sections.length - 1" class="result">
                <Button theme="primary" @click="submitted = !submitted">{{ submitted ? '已提交' : '确认提交' }}</Button>
                <a href="#button">更多按钮示例<ChevronRightIcon /></a>
              </div>
            </section>
          </div>
        </template>
        <Examples v-else v-model="manager" :item="component" :source="source" />
        <footer>
          <a v-if="current !== 'start'" href="#start">返回快速开始</a>
          <a v-if="nextPage" :href="'#' + nextPage.id">下一页 · {{ nextPage.title }}<ChevronRightIcon /></a>
        </footer>
      </article>
    </main>
    <aside>
      <h2>本页目录</h2>
      <a
        v-for="(title, i) in toc"
        :key="title"
        :class="{ selected: active === i || (active < 0 && i === 0) }"
        :href="'#' + current + '/' + i"
        @click.prevent="follow(current + '/' + i)"
        >{{ title }}</a
      >
    </aside>
  </div>
  <dialog ref="search" aria-label="搜索文档" @click.self="search?.close()">
    <div class="search-field">
      <SearchIcon /><input
        v-model="query"
        placeholder="搜索文档或组件…"
        aria-label="关键词"
        @keydown.enter="searchResults.length && follow(searchResults[0].id)"
      />
      <button aria-label="关闭搜索" @click="search?.close()"><CloseIcon /></button>
    </div>
    <div class="results">
      <a v-for="r in searchResults" :key="r.id" :href="'#' + r.id" @click.prevent="follow(r.id)"
        >{{ r.title }}<ChevronRightIcon
      /></a>
      <p v-if="!searchResults.length">没有找到匹配的文档</p>
    </div>
  </dialog>
</template>
