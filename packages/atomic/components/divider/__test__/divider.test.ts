import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { Divider, Separator, TDivider, TSeparator } from '../index';

describe('divider', () => {
  it('renders horizontal center divider by default', () => {
    const wrapper = mount(Divider);
    expect(wrapper.attributes('data-slot')).toBe('divider');
    expect(wrapper.classes()).toContain('layer-td:w-full');
    expect(wrapper.classes()).toContain('layer-td:my-6');
    expect(wrapper.classes()).toContain('layer-td:after:w-1/2');
  });

  it('renders vertical layout classes', () => {
    const wrapper = mount(Divider, { props: { layout: 'vertical' } });
    expect(wrapper.classes()).toContain('layer-td:inline-block');
    expect(wrapper.classes()).toContain('layer-td:w-0');
    expect(wrapper.classes()).toContain('layer-td:border-l');
  });

  it.each([
    ['left', 'layer-td:before:w-(--td-divider-left,5%)'],
    ['right', 'layer-td:after:w-(--td-divider-right,5%)'],
    ['center', 'layer-td:after:w-1/2'],
  ] as const)('applies align %s classes', (align, cls) => {
    const wrapper = mount(Divider, { props: { align } });
    expect(wrapper.classes()).toContain(cls);
  });

  it('applies dashed classes', () => {
    const wrapper = mount(Divider, { props: { dashed: true } });
    expect(wrapper.classes()).toContain('layer-td:border-dashed');
    expect(wrapper.classes()).toContain('layer-td:after:border-dashed');
  });

  it('renders slot content inside content wrapper', () => {
    const wrapper = mount(Divider, { slots: { default: () => 'TDesign' } });
    expect(wrapper.text()).toBe('TDesign');
    expect(wrapper.find('[data-slot="divider"]').text()).toContain('TDesign');
  });

  it('exports TDivider and Separator aliases', () => {
    expect(TSeparator).toBe(Divider);
    expect(Separator).toBe(Divider);
    expect(TDivider).toBe(Divider);
    expect(mount(Separator).attributes('data-slot')).toBe('divider');
  });
});
