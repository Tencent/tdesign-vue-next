import { RouteRecordRaw, createRouter, createWebHashHistory } from 'vue-router';
import Home from './components/home.vue';
import siteConfig from '../docs.config';

const { docs } = siteConfig;

// 引入所有views下.vue文件
// @ts-ignore
const demoModules = import.meta.glob('../../../mobile-components/**/_example/*.vue');

function getDocsRoutes(docs: any[]): RouteRecordRaw[] {
  let docsRoutes: Array<RouteRecordRaw> = [];
  docs.forEach((item) => {
    let { children } = item;
    if (item.type === 'component') {
      children = item.children.sort((a: any, b: any) => {
        const nameA = a.name.toUpperCase();
        const nameB = b.name.toUpperCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
      });
    }
    if (children) {
      docsRoutes = docsRoutes.concat(getDocsRoutes(children));
    } else {
      docsRoutes.push({
        path: `/${item.name}`,
        name: item.name,
        meta: { title: item.titleEn },
        component: demoModules[`../../../mobile-components/${item.name}/_example/mobile.vue`],
      });
    }
  });

  return docsRoutes;
}

const componentInnerRoutes: RouteRecordRaw[] = [];
const demoRouteGenerator = (compName: string, demos: string[], title: string) => {
  const ans = demos.map((demo: string) => ({
    path: `/${compName}/${demo}`,
    meta: { title },
    component: demoModules[`../../../mobile-components/${compName}/_example/${demo}.vue`],
  }));

  componentInnerRoutes.push(...ans);
};

// 组件需要多页面展示时，需要多个路由
demoRouteGenerator('side-bar', ['base', 'switch', 'with-icon', 'custom'], 'SideBar');
demoRouteGenerator('indexes', ['base', 'custom'], 'Indexes');

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: Home,
  },
  ...getDocsRoutes(docs),
  ...componentInnerRoutes,
];
const router = createRouter({
  history: createWebHashHistory('/mobile.html'),
  routes,
});

export default router;
