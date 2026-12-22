import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, reactive } from 'vue';
import { Link, TLink } from '../index';

describe('link', () => {
  it('renders href, target and content', () => {
    const wrapper = mount(TLink, {
      props: { href: 'https://example.com', target: '_self' },
      slots: { default: () => 'Go' },
    });
    expect(wrapper.attributes('data-slot')).toBe('link');
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.attributes('target')).toBe('_self');
    expect(wrapper.text()).toBe('Go');
  });

  it('adds noopener noreferrer automatically for target _blank', () => {
    const wrapper = mount(Link, {
      props: { href: 'https://example.com', target: '_blank' },
      slots: { default: () => 'External' },
    });
    const rel = wrapper.attributes('rel');
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  });

  it('merges user rel with blank target defaults', () => {
    const wrapper = mount(Link, {
      props: { href: 'https://example.com', target: '_blank', rel: 'nofollow' },
    });
    const rel = wrapper.attributes('rel');
    expect(rel).toContain('nofollow');
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  });

  it('does not add rel for default target', () => {
    const wrapper = mount(Link, { props: { href: 'https://example.com' } });
    expect(wrapper.attributes('rel')).toBeUndefined();
  });

  it('disabled link drops href and blocks click', async () => {
    const onClick = vi.fn();
    const wrapper = mount(Link, {
      props: { href: 'https://example.com', disabled: true },
      attrs: { onClick },
      slots: { default: () => 'Disabled' },
    });
    expect(wrapper.attributes('href')).toBeUndefined();
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.attributes('data-disabled')).toBeDefined();
    await wrapper.trigger('click');
    expect(wrapper.attributes('href')).toBeUndefined();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('disabled link blocks external click capture listener', async () => {
    const onClickCapture = vi.fn();
    const wrapper = mount(Link, {
      props: { href: 'https://example.com', disabled: true },
      attrs: { onClickCapture },
      slots: { default: () => 'Disabled' },
    });
    await wrapper.trigger('click');
    expect(onClickCapture).not.toHaveBeenCalled();
  });

  it('forwards click handlers when not disabled', async () => {
    const onClick = vi.fn();
    const wrapper = mount(Link, {
      props: { href: '#local' },
      attrs: { onClick },
      slots: { default: () => 'Enabled' },
    });
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards dynamically updated attrs to the root element', async () => {
    const attrsState = reactive<Record<string, string>>({});
    const Host = defineComponent({
      setup() {
        return () => h(Link, { href: '#local', ...attrsState }, { default: () => 'x' });
      },
    });
    const wrapper = mount(Host);
    const link = wrapper.find('[data-slot="link"]');
    expect(link.attributes('title')).toBeUndefined();
    expect(link.attributes('data-x')).toBeUndefined();
    attrsState.title = 'hello';
    attrsState['data-x'] = '1';
    await nextTick();
    expect(link.attributes('title')).toBe('hello');
    expect(link.attributes('data-x')).toBe('1');
  });

  it('applies theme, size and underline variant classes', () => {
    const primary = mount(Link, { props: { theme: 'primary', size: 'large', underline: true } });
    expect(primary.classes()).toContain('layer-td:text-brand');
    expect(primary.classes()).toContain('layer-td:text-td-sm');
    expect(primary.classes()).toContain('layer-td:after:opacity-100');

    const danger = mount(Link, { props: { theme: 'danger', size: 'small', hover: 'color' } });
    expect(danger.classes()).toContain('layer-td:text-error');
    expect(danger.classes()).toContain('layer-td:text-td-xs');
  });

  it('renders prefix/suffix icon slots and default slot over content', () => {
    const wrapper = mount(Link, {
      props: { content: h('span', 'fallback') },
      slots: {
        prefixIcon: () => h('i', { class: 'prefix' }),
        suffixIcon: () => h('i', { class: 'suffix' }),
        default: () => 'Slot Content',
      },
    });
    expect(wrapper.find('.prefix').exists()).toBe(true);
    expect(wrapper.find('.suffix').exists()).toBe(true);
    expect(wrapper.text()).toContain('Slot Content');
    expect(wrapper.text()).not.toContain('fallback');
  });

  it('renders content prop when default slot is absent', () => {
    const wrapper = mount(Link, { props: { content: 'Only Content' as never } });
    expect(wrapper.text()).toContain('Only Content');
    expect(wrapper.find('[data-slot="link"]').text()).toBe('Only Content');
  });
});
