import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { Empty, TEmpty } from '../index';

describe('empty', () => {
  it('renders default title and icon for type=empty', () => {
    const wrapper = mount(TEmpty);
    expect(wrapper.attributes('data-slot')).toBe('empty');
    expect(wrapper.find('[data-slot="empty-title"]').text().trim()).toBe('暂无数据');
    expect(wrapper.find('svg').exists()).toBe(true);
  });

  it('renders default titles for each type', () => {
    const cases = [
      ['success', '成功'],
      ['fail', '失败'],
      ['network-error', '网络错误'],
      ['maintenance', '建设中'],
    ] as const;
    for (const [type, title] of cases) {
      const wrapper = mount(Empty, { props: { type } });
      expect(wrapper.find('[data-slot="empty-title"]').text().trim()).toBe(title);
    }
  });

  it('renders custom title and description props', () => {
    const wrapper = mount(Empty, {
      props: { title: '自定义标题', description: '描述文字' },
    });
    expect(wrapper.find('[data-slot="empty-title"]').text().trim()).toBe('自定义标题');
    expect(wrapper.find('[data-slot="empty-description"]').text().trim()).toBe('描述文字');
  });

  it('omits description when neither prop nor slot is provided', () => {
    const wrapper = mount(Empty);
    expect(wrapper.find('[data-slot="empty-description"]').exists()).toBe(false);
  });

  it('renders description slot when description prop is empty', () => {
    const wrapper = mount(Empty, {
      slots: { description: () => h('p', { 'data-id': 'desc' }, '插槽描述') },
    });
    expect(wrapper.find('[data-id="desc"]').text()).toBe('插槽描述');
  });

  it('renders action slot and action prop', () => {
    const slotted = mount(Empty, {
      slots: { action: () => h('button', { 'data-id': 'retry' }, '重试') },
    });
    expect(slotted.find('[data-id="retry"]').exists()).toBe(true);

    const prop = mount(Empty, { props: { action: h('button', '返回首页') } });
    expect(prop.find('[data-slot="empty-action"]').text()).toContain('返回首页');
  });

  it('renders image url string', () => {
    const wrapper = mount(Empty, { props: { image: 'https://example.com/img.png' } });
    const img = wrapper.find('img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('https://example.com/img.png');
    expect(img.attributes('role')).toBe('presentation');
  });

  it('supports custom image slot overriding built-in icon', () => {
    const wrapper = mount(Empty, {
      slots: { image: () => h('span', { class: 'custom-image' }, 'IMG') },
    });
    expect(wrapper.find('.custom-image').exists()).toBe(true);
    expect(wrapper.find('svg').exists()).toBe(false);
  });

  it('hides image area when image is null or false', () => {
    const withNull = mount(Empty, { props: { image: null } });
    expect(withNull.find('svg').exists()).toBe(false);
    expect(withNull.find('[data-slot="empty-title"]').exists()).toBe(true);

    const withFalse = mount(Empty, { props: { image: false } });
    expect(withFalse.find('svg').exists()).toBe(false);
    expect(withFalse.find('[data-slot="empty-title"]').exists()).toBe(true);
  });

  it('applies size classes for small, medium and large', () => {
    const small = mount(Empty, { props: { size: 'small' } });
    expect(small.element.firstElementChild?.className).toContain('layer-td:size-5');

    const medium = mount(Empty, { props: { size: 'medium' } });
    expect(medium.element.firstElementChild?.className).toContain('layer-td:size-12');

    const large = mount(Empty, { props: { size: 'large' } });
    expect(large.element.firstElementChild?.className).toContain('layer-td:size-16');
  });

  it('applies imageStyle to image wrapper', () => {
    const wrapper = mount(Empty, { props: { imageStyle: { width: '100px' } } });
    expect((wrapper.element.firstElementChild as HTMLElement).style.width).toBe('100px');
  });

  it('drops title margins when image area is hidden', () => {
    const withImage = mount(Empty);
    expect(withImage.find('[data-slot="empty-title"]').classes()).toContain('layer-td:mt-2');

    const noImage = mount(Empty, { props: { image: null } });
    expect(noImage.find('[data-slot="empty-title"]').classes()).not.toContain('layer-td:mt-2');
  });
});
