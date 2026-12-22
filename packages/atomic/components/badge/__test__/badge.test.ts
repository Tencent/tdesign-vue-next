import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { Badge, TBadge } from '../index';

describe('badge', () => {
  it('renders default slot content', () => {
    const wrapper = mount(TBadge, {
      props: { count: 3 },
      slots: { default: () => 'Avatar' },
    });
    expect(wrapper.text()).toContain('Avatar');
    expect(wrapper.attributes('data-slot')).toBe('badge');
  });

  it('displays numeric and string counts', () => {
    const numeric = mount(Badge, { props: { count: 7 } });
    expect(numeric.find('[data-slot="badge-indicator"]').text()).toBe('7');
    const text = mount(Badge, { props: { count: 'new' } });
    expect(text.find('[data-slot="badge-indicator"]').text()).toBe('new');
  });

  it('caps count at maxCount with plus suffix', () => {
    const wrapper = mount(Badge, { props: { count: 150, maxCount: 99 } });
    expect(wrapper.find('[data-slot="badge-indicator"]').text()).toBe('99+');
    const custom = mount(Badge, { props: { count: 50, maxCount: 9 } });
    expect(custom.find('[data-slot="badge-indicator"]').text()).toBe('9+');
  });

  it('hides count 0 by default and shows it with showZero', () => {
    const hidden = mount(Badge, { props: { count: 0 } });
    expect(hidden.find('[data-slot="badge-indicator"]').exists()).toBe(false);
    const shown = mount(Badge, { props: { count: 0, showZero: true } });
    expect(shown.find('[data-slot="badge-indicator"]').text()).toBe('0');
  });

  it('renders dot mode without text', () => {
    const wrapper = mount(Badge, { props: { dot: true, count: 10 } });
    const indicator = wrapper.find('[data-slot="badge-indicator"]');
    expect(indicator.exists()).toBe(true);
    expect(indicator.text()).toBe('');
    expect(indicator.classes()).toContain('layer-td:size-1.5');
  });

  it('applies numeric offset as px and string offset as-is', () => {
    const numeric = mount(Badge, { props: { count: 1, offset: [10, 5] } });
    const numericEl = numeric.find('[data-slot="badge-indicator"]').element as HTMLElement;
    expect(numericEl.style.getPropertyValue('--td-badge-offset-x')).toBe('10px');
    expect(numericEl.style.getPropertyValue('--td-badge-offset-y')).toBe('5px');

    const unit = mount(Badge, { props: { count: 1, offset: ['1rem', '2rem'] } });
    const unitEl = unit.find('[data-slot="badge-indicator"]').element as HTMLElement;
    expect(unitEl.style.getPropertyValue('--td-badge-offset-x')).toBe('1rem');
    expect(unitEl.style.getPropertyValue('--td-badge-offset-y')).toBe('2rem');
  });

  it('applies shape and size variant classes', () => {
    const wrapper = mount(Badge, {
      props: { count: 2, shape: 'round', size: 'small' },
      attrs: { class: 'custom-class' },
    });
    const indicator = wrapper.find('[data-slot="badge-indicator"]');
    expect(indicator.classes()).toContain('layer-td:rounded-sm');
    expect(indicator.classes()).toContain('layer-td:min-w-4');
    expect(indicator.classes()).toContain('custom-class');
  });
});
