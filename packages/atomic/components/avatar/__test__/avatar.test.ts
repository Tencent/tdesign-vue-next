import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { createCommentVNode, createTextVNode, h } from 'vue';
import { Avatar, AvatarGroup, TAvatar } from '../index';

describe('avatar', () => {
  it('renders default medium circle avatar', () => {
    const wrapper = mount(Avatar, { slots: { default: () => 'W' } });
    const root = wrapper.find('[data-slot="avatar-root"]');
    expect(root.exists()).toBe(true);
    expect(root.classes()).toContain('layer-td:size-8');
    expect(root.classes()).toContain('layer-td:rounded-full');
    expect(wrapper.text()).toContain('W');
  });

  it('applies preset sizes and shape', () => {
    const sizes: Array<['small' | 'medium' | 'large', string]> = [
      ['small', 'layer-td:size-6'],
      ['medium', 'layer-td:size-8'],
      ['large', 'layer-td:size-10'],
    ];
    for (const [size, cls] of sizes) {
      const wrapper = mount(Avatar, { props: { size, content: 'W' } });
      expect(wrapper.find('[data-slot="avatar-root"]').classes()).toContain(cls);
    }
    const round = mount(Avatar, { props: { shape: 'round', content: 'W' } });
    expect(round.find('[data-slot="avatar-root"]').classes()).toContain('layer-td:rounded-md');
  });

  it('supports custom pixel size via css variables', () => {
    const wrapper = mount(Avatar, { props: { size: '100px', content: 'W' } });
    const root = wrapper.find('[data-slot="avatar-root"]');
    expect(root.classes()).toContain('layer-td:size-(--local-size)');
    expect(root.attributes('style')).toContain('--local-size: 100px');
    expect(root.attributes('style')).toContain('--local-font-size: 50px');
  });

  it('renders content prop, default prop and default slot', () => {
    expect(mount(Avatar, { props: { content: 'AB' } }).text()).toContain('AB');
    expect(mount(Avatar, { props: { default: 'CD' } }).text()).toContain('CD');
    expect(mount(Avatar, { slots: { default: () => 'EF' } }).text()).toContain('EF');
  });

  it('renders image and calls onError when image fails', () => {
    const onError = vi.fn();
    const wrapper = mount(Avatar, {
      props: { image: 'https://example.com/a.jpg', alt: 'avatar', onError },
    });
    const img = wrapper.find('img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('https://example.com/a.jpg');
    expect(img.attributes('alt')).toBe('avatar');
    img.element.dispatchEvent(new Event('error'));
    expect(onError).toHaveBeenCalled();
  });

  it('hides failed image when hideOnLoadFailed is true', async () => {
    const onError = vi.fn();
    const wrapper = mount(Avatar, {
      props: {
        image: 'https://example.com/b.jpg',
        hideOnLoadFailed: true,
        onError,
      },
    });
    expect(wrapper.find('img').exists()).toBe(true);
    await wrapper.find('img').trigger('error');
    expect(onError).toHaveBeenCalled();
    expect(wrapper.find('img').exists()).toBe(false);
  });

  it('renders fallback slot via TAvatar parts', async () => {
    const wrapper = mount(TAvatar.Root, {
      slots: {
        default: () => [
          h(TAvatar.Image, { src: 'https://example.com/c.jpg' }),
          h(TAvatar.Fallback, { delayMs: 1 }, () => 'FB'),
        ],
      },
    });
    await wrapper.find('img').trigger('error');
    await vi.waitFor(() => {
      expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(true);
    });
    expect(wrapper.text()).toContain('FB');
  });

  it('collapses extra avatars into +N in AvatarGroup', () => {
    const wrapper = mount(AvatarGroup, {
      props: { max: 2 },
      slots: {
        default: () => [h(Avatar, { content: 'A' }), h(Avatar, { content: 'B' }), h(Avatar, { content: 'C' })],
      },
    });
    const avatars = wrapper.findAll('[data-slot="avatar-root"]');
    expect(avatars).toHaveLength(3);
    expect(avatars[2].text()).toBe('+1');
  });

  it('ignores text and comment nodes between avatars in AvatarGroup', () => {
    const wrapper = mount(AvatarGroup, {
      props: { max: 2 },
      slots: {
        default: () => [
          h(Avatar, { content: 'A' }),
          createTextVNode(' '),
          h(Avatar, { content: 'B' }),
          createCommentVNode('ignored'),
          h(Avatar, { content: 'C' }),
        ],
      },
    });
    const avatars = wrapper.findAll('[data-slot="avatar-root"]');
    expect(avatars).toHaveLength(3);
    expect(avatars.map((item) => item.text())).toEqual(['A', 'B', '+1']);
  });

  it('expands children of non-symbol element VNodes in AvatarGroup', () => {
    const wrapper = mount(AvatarGroup, {
      props: { max: 2 },
      slots: {
        default: () => [
          h('div', [h(Avatar, { content: 'A' }), h(Avatar, { content: 'B' })]),
          h(Avatar, { content: 'C' }),
        ],
      },
    });
    const avatars = wrapper.findAll('[data-slot="avatar-root"]');
    expect(avatars).toHaveLength(3);
    expect(avatars.map((item) => item.text())).toEqual(['A', 'B', '+1']);
  });

  it('supports custom collapseAvatar and cascading class', () => {
    const collapsed = mount(AvatarGroup, {
      props: { max: 1, collapseAvatar: 'more' },
      slots: {
        default: () => [h(Avatar, { content: 'A' }), h(Avatar, { content: 'B' })],
      },
    });
    expect(collapsed.findAll('[data-slot="avatar-root"]')[1].text()).toBe('more');

    const group = mount(AvatarGroup, {
      props: { cascading: 'left-up' },
      slots: { default: () => [h(Avatar, { content: 'A' })] },
    });
    expect(group.find('[data-slot="avatar-group"]').classes()).toContain('layer-td:[&>*]:z-(--local-index)');
  });
});
