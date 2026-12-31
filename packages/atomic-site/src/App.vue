<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import {
  AppIcon,
  BugIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  GitBranchIcon,
  LayoutIcon,
  MenuFoldIcon,
  MenuUnfoldIcon,
  MoonIcon,
  NotificationIcon,
  RocketIcon,
  SearchIcon,
  SunnyIcon,
  ViewModuleIcon,
} from 'tdesign-icons-vue-next';
import { Button } from '@tdesign/vue';
import { cli, config, guides, quickStart, version, type Manager } from './docs';
import { components, tabs } from './components';
import CodeBlock from './code-block.vue';
import Examples from './examples.vue';
import Brand from './brand.vue';

const groups = [
  { title: '开始', english: 'Getting Started', icon: RocketIcon, items: guides },
  {
    title: '基础',
    english: 'Basic',
    icon: AppIcon,
    items: components.filter((c) => ['button', 'link'].includes(c.id)),
  },
  { title: '布局', english: 'Layout', icon: LayoutIcon, items: components.filter((c) => c.id === 'divider') },
  {
    title: '数据展示',
    english: 'Data Display',
    icon: ViewModuleIcon,
    items: components.filter((c) => ['avatar', 'badge', 'tag'].includes(c.id)),
  },
  { title: '反馈', english: 'Feedback', icon: NotificationIcon, items: components.filter((c) => c.id === 'spinner') },
];
const current = ref('button');
const tab = ref('demo');
const source = ref(true);
const manager = ref<Manager>('npm');
const menu = ref(false);
const collapsed = ref(false);
const folded = ref(new Set<string>());
const stack = ref<HTMLDetailsElement>();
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
const guide = computed(() => guides.find((item) => item.id === current.value) || guides[0]);
const sectionsFor = (id: string) => (id === 'cli' ? cli : id === 'config' ? config : quickStart(source.value));
const sections = computed(() => sectionsFor(current.value));
const toc = computed(() =>
  component.value ? component.value.demos.map(([title]) => title) : sections.value.map((s) => s.title),
);
const searchResults = computed(() => {
  const needle = query.value.trim().toLowerCase();
  return [...guides, ...components].flatMap((item) => {
    const isComponent = 'demos' in item;
    const title = isComponent ? item.title + ' ' + item.label : item.title + ' ' + item.english;
    const links = [{ id: item.id, title }];
    if (needle) {
      const titles = isComponent ? item.demos.map(([name]) => name) : sectionsFor(item.id).map((s) => s.title);
      titles.forEach((name, i) =>
        links.push({ id: item.id + '/' + (i + Number(isComponent)), title: title + ' / ' + name }),
      );
      if (isComponent)
        tabs.slice(1).forEach((t) => links.push({ id: item.id + '/' + t.id, title: title + ' / ' + t.title }));
    }
    return links.filter((link) => link.title.toLowerCase().includes(needle));
  });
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
  } else if (event.key === 'Escape') {
    menu.value = false;
    if (stack.value) stack.value.open = false;
  }
}
function updateActive() {
  let position = -1;
  const headings = document.querySelectorAll('.doc-section');
  if (!headings.length) return;
  const offset = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 1;
  headings.forEach((el, i) => {
    if (el.getBoundingClientRect().top <= offset) position = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) position = headings.length - 1;
  active.value = position;
}
async function navigate() {
  const [id, part] = location.hash.replace(/^#\/?/, '').split('/');
  current.value = [...components, ...guides].find((p) => p.id === id)?.id || 'button';
  tab.value = component.value && part === '0' ? 'cli' : tabs.find((t) => t.id === part)?.id || 'demo';
  document.title = (component.value?.title || guide.value.title) + ' · TDesign Atomic';
  menu.value = false;
  submitted.value = false;
  search.value?.close();
  if (stack.value) stack.value.open = false;
  for (const group of groups) if (group.items.some((p) => p.id === current.value)) folded.value.delete(group.title);
  await nextTick();
  const anchor = document.getElementById('section-' + part);
  if (anchor) anchor.scrollIntoView();
  else window.scrollTo(0, 0);
  updateActive();
}
function follow(id: string) {
  if (location.hash === '#' + id) navigate();
  else location.hash = id;
}
function outside(event: MouseEvent) {
  if (stack.value && !stack.value.contains(event.target as Node)) stack.value.open = false;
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
  document.addEventListener('click', outside);
});
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate);
  window.removeEventListener('scroll', updateActive);
  window.removeEventListener('keydown', shortcut);
  document.removeEventListener('click', outside);
});
</script>

<template>
  <header class="bar">
    <a class="brand" href="#start" aria-label="TDesign Atomic" @click.prevent="follow('start')"><Brand /></a>
    <details ref="stack" class="stack">
      <summary aria-label="版本与相关资源"><ChevronDownIcon /></summary>
      <div>
        <strong>Vue 3 · Tailwind CSS v4</strong>
        <a href="https://www.npmjs.com/package/@tdesign/vue" target="_blank" rel="noopener"
          >@tdesign/vue · v{{ version }}</a
        >
        <a href="https://www.npmjs.com/package/@tdesign/cli" target="_blank" rel="noopener">@tdesign/cli</a>
        <a href="#config" @click.prevent="follow('config')">项目配置</a>
      </div>
    </details>
    <nav class="top-nav" aria-label="主导航">
      <a
        href="#start"
        :aria-current="!component && current !== 'cli' ? 'page' : undefined"
        @click.prevent="follow('start')"
        >首页</a
      >
      <a href="#button" :aria-current="component ? 'page' : undefined" @click.prevent="follow('button')">组件</a>
      <a href="#cli" :aria-current="current === 'cli' ? 'page' : undefined" @click.prevent="follow('cli')">CLI</a>
    </nav>
    <div class="tools">
      <button class="search" aria-label="搜索文档" @click="openSearch">
        <SearchIcon /><span>Search</span><kbd>⌘K</kbd>
      </button>
      <a
        class="icon"
        href="https://github.com/Tencent/tdesign-vue-next/issues"
        target="_blank"
        rel="noopener"
        aria-label="反馈问题"
        ><BugIcon
      /></a>
      <a
        class="icon"
        href="https://github.com/Tencent/tdesign-vue-next/tree/dev/atomic/packages/atomic"
        target="_blank"
        rel="noopener"
        aria-label="GitHub"
        ><GitBranchIcon
      /></a>
      <div class="themes">
        <button aria-label="浅色模式" :aria-pressed="!dark" @click="dark = false"><SunnyIcon /></button>
        <button aria-label="深色模式" :aria-pressed="dark" @click="dark = true"><MoonIcon /></button>
      </div>
      <button class="mobile" aria-label="切换菜单" :aria-expanded="menu" @click="menu = !menu">
        <CloseIcon v-if="menu" /><svg
          v-else
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path d="M1 4h18M1 10h18M1 16h18" />
        </svg>
      </button>
    </div>
  </header>
  <div class="layout" :class="{ collapsed }">
    <button v-if="menu" class="mask" aria-label="关闭菜单" @click="menu = false"></button>
    <nav class="sidebar" :class="{ visible: menu }" aria-label="文档导航">
      <div class="groups">
        <div v-for="group in groups" :key="group.title" class="nav-group">
          <button
            :aria-expanded="!folded.has(group.title)"
            @click="folded.has(group.title) ? folded.delete(group.title) : folded.add(group.title)"
          >
            <component :is="group.icon" />{{ group.title }}<span>{{ group.english }}</span
            ><ChevronDownIcon />
          </button>
          <div v-show="!folded.has(group.title)">
            <a
              v-for="item in group.items"
              :key="item.id"
              :href="'#' + item.id"
              :aria-current="current === item.id ? 'page' : undefined"
              @click.prevent="follow(item.id)"
            >
              <template v-if="'label' in item"
                >{{ item.label }}<span>{{ item.title }}</span></template
              >
              <template v-else
                >{{ item.title }}<span>{{ item.english }}</span></template
              >
            </a>
          </div>
        </div>
      </div>
      <button class="fold" :aria-label="collapsed ? '展开导航' : '收起导航'" @click="collapsed = !collapsed">
        <MenuUnfoldIcon v-if="collapsed" /><template v-else><MenuFoldIcon />收起导航</template>
      </button>
      <button class="mobile switch-theme" @click="dark = !dark">
        <SunnyIcon v-if="dark" /><MoonIcon v-else />{{ dark ? '浅色模式' : '深色模式' }}
      </button>
    </nav>
    <main :key="current">
      <template v-if="component">
        <h1>{{ component.title }} {{ component.label }}</h1>
        <p class="summary">{{ component.summary }}</p>
        <nav class="tabs" aria-label="组件文档">
          <a
            v-for="t in tabs"
            :key="t.id"
            :href="'#' + current + '/' + t.id"
            :aria-current="tab === t.id ? 'page' : undefined"
            @click.prevent="follow(current + '/' + t.id)"
            ><component :is="t.icon" />{{ t.title }}</a
          >
        </nav>
      </template>
      <template v-else>
        <h1>{{ guide.english }} {{ guide.title }}</h1>
        <p class="summary">{{ guide.summary }}</p>
        <div v-if="current === 'start'" class="tabs">
          <button :aria-pressed="source" @click="source = true">CLI 源码</button>
          <button :aria-pressed="!source" @click="source = false">npm 包</button>
        </div>
      </template>
      <div class="article">
        <article v-if="!component">
          <p v-if="current === 'start'" class="requirements">
            准备好 Node.js 22+、Vue 3.5+ 和<a href="#config/2">Tailwind CSS v4 <ChevronRightIcon /></a>
          </p>
          <section v-for="(part, i) in sections" :id="'section-' + i" :key="part.title" class="doc-section">
            <h2>
              <span>{{ String(i + 1).padStart(2, '0') }}.</span>{{ part.title }}
            </h2>
            <p>{{ part.text }}</p>
            <template v-if="part.picker">
              <fieldset class="picker" aria-label="生成安装命令">
                <label v-for="item in components" :key="item.id"
                  ><input v-model="selected" type="checkbox" :value="item.id" />{{ item.title }}</label
                >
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
        </article>
        <Examples v-else v-model="manager" v-model:source="source" :tab="tab" :item="component" />
        <aside v-if="!component || tab === 'demo'" aria-label="本页目录">
          <a
            v-for="(title, i) in toc"
            :key="title"
            :class="{ selected: active === i }"
            :href="'#' + current + '/' + (i + Number(!!component))"
            @click.prevent="follow(current + '/' + (i + Number(!!component)))"
            >{{ title }}</a
          >
        </aside>
      </div>
    </main>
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
