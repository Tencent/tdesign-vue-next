import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import { Skeleton } from '../index';

const getRows = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('[data-slot="skeleton-row"]');
const getItems = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('[data-slot="skeleton-item"]');

describe('skeleton', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders skeleton rows and items with default animation and theme', () => {
    const wrapper = mount(Skeleton);
    expect(wrapper.attributes('data-slot')).toBe('skeleton');
    const rows = getRows(wrapper);
    expect(rows).toHaveLength(1);
    expect(rows[0].classes()).toContain('layer-td:flex');
    expect(rows[0].classes()).toContain('layer-td:mb-2');

    const items = getItems(wrapper);
    expect(items).toHaveLength(1);
    expect(items[0].classes()).toContain('layer-td:bg-container-secondary');
    expect(items[0].classes()).toContain('layer-td:h-4');
    expect(items[0].classes()).toContain('layer-td:after:animate-skeleton-shimmer');
  });

  it('hides skeleton and renders default slot when loading is false', async () => {
    const wrapper = mount(Skeleton, {
      props: { loading: false },
      slots: { default: () => h('p', 'loaded content') },
    });
    expect(getRows(wrapper)).toHaveLength(0);
    expect(wrapper.text()).toContain('loaded content');

    await wrapper.setProps({ loading: true });
    await nextTick();
    expect(getRows(wrapper)).toHaveLength(1);
    expect(wrapper.text()).not.toContain('loaded content');

    await wrapper.setProps({ loading: false });
    await nextTick();
    expect(getRows(wrapper)).toHaveLength(0);
    expect(wrapper.text()).toContain('loaded content');
  });

  it('renders content prop when loading is false without slot', () => {
    const wrapper = mount(Skeleton, {
      props: { loading: false, content: 'content from prop' },
    });
    expect(wrapper.text()).toContain('content from prop');
    expect(wrapper.find('[data-slot="skeleton-row"]').exists()).toBe(false);
  });

  it('does not render skeleton before delay passes and renders after delay', async () => {
    vi.useFakeTimers();
    const wrapper = mount(Skeleton, {
      props: { loading: true, delay: 500 },
      slots: { default: () => h('p', 'delayed content') },
    });
    expect(getRows(wrapper)).toHaveLength(0);

    await vi.advanceTimersByTimeAsync(499);
    await nextTick();
    expect(getRows(wrapper)).toHaveLength(0);
    expect(wrapper.text()).toContain('delayed content');

    await vi.advanceTimersByTimeAsync(1);
    await nextTick();
    expect(getRows(wrapper)).toHaveLength(1);
    expect(wrapper.text()).not.toContain('delayed content');
  });

  it('cancels pending delay timer when loading turns false', async () => {
    vi.useFakeTimers();
    const wrapper = mount(Skeleton, {
      props: { loading: true, delay: 1000 },
      slots: { default: () => h('p', 'cancelled content') },
    });
    expect(getRows(wrapper)).toHaveLength(0);

    await wrapper.setProps({ loading: false });
    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();
    expect(getRows(wrapper)).toHaveLength(0);
    expect(wrapper.text()).toContain('cancelled content');
  });

  it('renders all six theme presets with expected structure and styles', () => {
    const text = mount(Skeleton, { props: { theme: 'text' } });
    expect(getRows(text)).toHaveLength(1);
    expect(getItems(text)[0].classes()).toContain('layer-td:h-4');

    const avatar = mount(Skeleton, { props: { theme: 'avatar' } });
    expect(getRows(avatar)).toHaveLength(1);
    const avatarItem = getItems(avatar)[0];
    expect(avatarItem.classes()).toContain('layer-td:rounded-full');
    expect((avatarItem.element as HTMLElement).style.width).toBe('56px');
    expect((avatarItem.element as HTMLElement).style.height).toBe('56px');

    const paragraph = mount(Skeleton, { props: { theme: 'paragraph' } });
    expect(getRows(paragraph)).toHaveLength(3);
    expect((getItems(paragraph)[2].element as HTMLElement).style.width).toBe('70%');

    const avatarText = mount(Skeleton, { props: { theme: 'avatar-text' } });
    expect(getRows(avatarText)).toHaveLength(1);
    expect(getItems(avatarText)).toHaveLength(2);
    expect(getItems(avatarText)[0].classes()).toContain('layer-td:rounded-full');
    expect((getItems(avatarText)[1].element as HTMLElement).style.height).toBe('32px');

    const tab = mount(Skeleton, { props: { theme: 'tab' } });
    expect(getRows(tab)).toHaveLength(2);
    expect((getItems(tab)[0].element as HTMLElement).style.height).toBe('30px');
    expect((getItems(tab)[1].element as HTMLElement).style.height).toBe('200px');

    const article = mount(Skeleton, { props: { theme: 'article' } });
    expect(getRows(article)).toHaveLength(6);
    expect(getItems(article)).toHaveLength(11);
    expect(getItems(article)[0].classes()).toContain('layer-td:h-22');
    expect((getItems(article)[0].element as HTMLElement).style.width).toBe('100%');
  });

  it('supports custom rowCol with numbers, objects and nested arrays', () => {
    const wrapper = mount(Skeleton, {
      props: {
        rowCol: [
          1,
          2,
          [
            { type: 'circle', size: '50px' },
            { type: 'rect', width: '80%', height: '30px', margin: '20px 0', content: '确定' },
          ],
        ],
      },
    });
    const rows = getRows(wrapper);
    expect(rows).toHaveLength(3);
    expect(getItems(wrapper)).toHaveLength(5);

    const circle = getItems(wrapper)[3];
    expect(circle.classes()).toContain('layer-td:rounded-full');
    expect((circle.element as HTMLElement).style.width).toBe('50px');
    expect((circle.element as HTMLElement).style.height).toBe('50px');

    const rectWithContent = getItems(wrapper)[4];
    expect(rectWithContent.classes()).toContain('layer-td:w-32');
    expect((rectWithContent.element as HTMLElement).style.width).toBe('80%');
    expect((rectWithContent.element as HTMLElement).style.height).toBe('30px');
    expect((rectWithContent.element as HTMLElement).style.margin).toBe('20px 0px');
    expect(rectWithContent.text()).toBe('确定');
  });

  it('applies animation variant classes', () => {
    const gradient = mount(Skeleton, { props: { animation: 'gradient' } });
    expect(getItems(gradient)[0].classes()).toContain('layer-td:after:animate-skeleton-shimmer');

    const flashed = mount(Skeleton, { props: { animation: 'flashed' } });
    expect(getItems(flashed)[0].classes()).toContain('layer-td:animate-skeleton-flash');

    const none = mount(Skeleton, { props: { animation: 'none' } });
    const noneClasses = getItems(none)[0].classes();
    expect(noneClasses).not.toContain('layer-td:animate-skeleton-flash');
    expect(noneClasses).not.toContain('layer-td:after:animate-skeleton-shimmer');
  });
});
