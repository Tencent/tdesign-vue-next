import { mount } from '@vue/test-utils';
import { nextTick, ref, createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Grid from '../grid';
import GridItem from '../grid-item';

const wrappers: ReturnType<typeof mount>[] = [];
type ResizeCallback = (entries: ResizeObserverEntry[], observer: ResizeObserver) => void;
const callbacks: ResizeCallback[] = [];
function renderGrid(props = {}) {
  const wrapper = mount(Grid, {
    props,
    slots: { default: () => Array.from({ length: 12 }, (_, index) => <GridItem text={`Item ${index}`} />) },
  });
  wrappers.push(wrapper);
  return wrapper;
}
async function resize(width: number) {
  callbacks.forEach((callback) =>
    callback([{ contentRect: { width, height: 200 } } as ResizeObserverEntry], {} as ResizeObserver),
  );
  await new Promise(requestAnimationFrame);
  await nextTick();
}

beforeEach(() => {
  callbacks.length = 0;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ResizeCallback) {
        callbacks.push(callback);
      }

      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
});
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  vi.unstubAllGlobals();
});

describe('Grid', () => {
  describe('scenarios', () => {
    describe('fixed item width', () => {
      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('renders on the server and hydrates before measuring automatic columns', async () => {
        const component = {
          render: () => h(Grid, { itemWidth: 100, gutter: 10 }, () => [h(GridItem, { text: 'Entry' })]),
        };
        const html = await renderToString(createSSRApp(component));
        expect(html).toContain('repeat(1, 100px)');
        const host = document.createElement('div');
        host.innerHTML = html;
        document.body.appendChild(host);
        const warnings = vi.spyOn(console, 'warn');
        const errors = vi.spyOn(console, 'error');
        const app = createSSRApp(component);
        try {
          app.mount(host);
          await resize(500);
          expect(host.querySelector<HTMLElement>('.t-grid').style.gridTemplateColumns).toBe('repeat(4, 100px)');
          expect(warnings.mock.calls.flat().join(' ')).not.toMatch(/hydration/i);
          expect(errors.mock.calls.flat().join(' ')).not.toMatch(/hydration/i);
        } finally {
          app.unmount();
          host.remove();
          warnings.mockRestore();
          errors.mockRestore();
        }
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('measures on mount and on window resize without ResizeObserver', async () => {
        vi.stubGlobal('ResizeObserver', undefined);
        const getWidth = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(400);
        const wrapper = renderGrid({ itemWidth: 100, gutter: 10 });
        await nextTick();
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(3, 100px)');
        getWidth.mockReturnValue(800);
        window.dispatchEvent(new Event('resize'));
        await nextTick();
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(7, 100px)');
        getWidth.mockRestore();
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('automatically calculates columns from the content width and gutter', async () => {
        const wrapper = renderGrid({ itemWidth: 100, gutter: 10 });
        await resize(380);
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(3, 100px)');
        await resize(780);
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(7, 100px)');
        expect(wrapper.get('.t-grid-item__image').classes()).toContain('t-grid-item__image--middle');
        expect(wrapper.element.style.overflowX).toBe('auto');
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('honors an explicitly supplied column count, including the default count', async () => {
        const wrapper = renderGrid({ itemWidth: 100, column: 4, gutter: 10 });
        await resize(300);
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(4, 100px)');
        await resize(1000);
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(4, 100px)');
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('supports adding and removing an explicit default column without remounting', async () => {
        const explicit = ref(false);
        const wrapper = mount(() => (
          <Grid itemWidth={100} gutter={10} {...(explicit.value ? { column: 4 } : {})}>
            <GridItem />
          </Grid>
        ));
        wrappers.push(wrapper);
        await resize(780);
        expect(wrapper.get<HTMLElement>('.t-grid').element.style.gridTemplateColumns).toBe('repeat(7, 100px)');
        explicit.value = true;
        await nextTick();
        expect(wrapper.get<HTMLElement>('.t-grid').element.style.gridTemplateColumns).toBe('repeat(4, 100px)');
        explicit.value = false;
        await nextTick();
        expect(wrapper.get<HTMLElement>('.t-grid').element.style.gridTemplateColumns).toBe('repeat(7, 100px)');
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('treats column zero as automatic when a valid item width is present', async () => {
        const wrapper = renderGrid({ itemWidth: 100, column: 0 });
        await resize(400);
        expect(wrapper.classes()).not.toContain('t-grid--auto-size');
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(4, 100px)');
        await resize(60);
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(1, 100px)');
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it.each([0, -1, NaN, Infinity])('retains the old layout for invalid width %s', async (itemWidth) => {
        const wrapper = renderGrid({ itemWidth, column: 3, gutter: 8 });
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
        expect(wrapper.element.style.overflowX).toBe('');
        expect(wrapper.get('.t-grid-item__image').classes()).toContain('t-grid-item__image--large');
        await wrapper.setProps({ column: 0 });
        expect(wrapper.classes()).toContain('t-grid--auto-size');
      });

      // Issue: https://github.com/Tencent/tdesign-mobile-vue/issues/2328
      it('returns to the original layout when itemWidth is removed', async () => {
        const wrapper = renderGrid({ itemWidth: 100, column: 6 });
        await resize(800);
        expect(wrapper.get('.t-grid-item__image').classes()).toContain('t-grid-item__image--middle');
        await wrapper.setProps({ itemWidth: undefined });
        expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(6, 1fr)');
        expect(wrapper.get('.t-grid-item__image').classes()).toContain('t-grid-item__image--small');
      });
    });
  });
});
