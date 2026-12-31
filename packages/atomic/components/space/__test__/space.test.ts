import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { Space } from '../index';

const children = () => [h('span', 'A'), h('span', 'B'), h('span', 'C')];
const getSeparators = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('[data-slot="space-separator"]');

describe('space', () => {
  it('renders children with default horizontal medium layout', () => {
    const wrapper = mount(Space, { slots: { default: children } });
    expect(wrapper.attributes('data-slot')).toBe('space');
    expect(wrapper.classes()).toContain('layer-td:inline-flex');
    expect(wrapper.classes()).toContain('layer-td:flex-row');
    expect(wrapper.classes()).toContain('layer-td:gap-4');
    expect(wrapper.text()).toContain('A');
    expect(wrapper.text()).toContain('B');
    expect(wrapper.text()).toContain('C');
  });

  it('applies direction classes', () => {
    const horizontal = mount(Space, {
      props: { direction: 'horizontal' },
      slots: { default: children },
    });
    expect(horizontal.classes()).toContain('layer-td:flex-row');
    expect(horizontal.classes()).not.toContain('layer-td:flex-col');

    const vertical = mount(Space, {
      props: { direction: 'vertical' },
      slots: { default: children },
    });
    expect(vertical.classes()).toContain('layer-td:flex-col');
    expect(vertical.classes()).toContain('layer-td:items-start');
  });

  it('applies size preset classes', () => {
    const small = mount(Space, { props: { size: 'small' }, slots: { default: children } });
    expect(small.classes()).toContain('layer-td:gap-2');

    const medium = mount(Space, { props: { size: 'medium' }, slots: { default: children } });
    expect(medium.classes()).toContain('layer-td:gap-4');

    const large = mount(Space, { props: { size: 'large' }, slots: { default: children } });
    expect(large.classes()).toContain('layer-td:gap-6');
    expect(small.attributes('style')).toBeUndefined();
  });

  it('applies numeric size as row and column gap', () => {
    const wrapper = mount(Space, { props: { size: 12 }, slots: { default: children } });
    const el = wrapper.element as HTMLElement;
    expect(el.style.rowGap).toBe('12px');
    expect(el.style.columnGap).toBe('12px');
  });

  it('applies two-element array size separately to row and column gap', () => {
    const wrapper = mount(Space, { props: { size: [8, 16] }, slots: { default: children } });
    const el = wrapper.element as HTMLElement;
    expect(el.style.rowGap).toBe('8px');
    expect(el.style.columnGap).toBe('16px');
  });

  it('applies align classes', () => {
    const cases = [
      ['start', 'layer-td:items-start'],
      ['end', 'layer-td:items-end'],
      ['center', 'layer-td:items-center'],
      ['baseline', 'layer-td:items-baseline'],
      ['stretch', 'layer-td:items-stretch'],
    ] as const;
    cases.forEach(([align, expectedClass]) => {
      const wrapper = mount(Space, {
        props: { align },
        slots: { default: children },
      });
      expect(wrapper.classes()).toContain(expectedClass);
    });
  });

  it('applies breakLine class only when enabled', () => {
    const withBreak = mount(Space, { props: { breakLine: true }, slots: { default: children } });
    expect(withBreak.classes()).toContain('layer-td:flex-wrap');

    const withoutBreak = mount(Space, { props: { breakLine: false }, slots: { default: children } });
    expect(withoutBreak.classes()).not.toContain('layer-td:flex-wrap');
  });

  it('renders separator slot and prop between children', () => {
    const slotWrapper = mount(Space, {
      slots: {
        default: children,
        separator: () => h('span', { 'data-testid': 'sep' }, '|'),
      },
    });
    expect(slotWrapper.findAll('[data-testid="sep"]')).toHaveLength(2);
    expect(getSeparators(slotWrapper)).toHaveLength(2);

    const propWrapper = mount(Space, {
      props: { separator: '|' },
      slots: { default: children },
    });
    const separators = getSeparators(propWrapper);
    expect(separators).toHaveLength(2);
    expect(separators.every((item) => item.text().trim() === '|')).toBe(true);
  });

  it('stretches separator width in vertical direction and omits separator without separator slot or prop', () => {
    const vertical = mount(Space, {
      props: { direction: 'vertical' },
      slots: {
        default: () => [h('span', 'A'), h('span', 'B')],
        separator: () => h('span', '|'),
      },
    });
    const separators = getSeparators(vertical);
    expect(separators).toHaveLength(1);
    expect((separators[0].element as HTMLElement).style.width).toBe('100%');

    const plain = mount(Space, { slots: { default: children } });
    expect(getSeparators(plain)).toHaveLength(0);
  });

  it('merges custom class and supports as prop', () => {
    const wrapper = mount(Space, {
      props: { as: 'section' },
      attrs: { class: 'custom-space' },
      slots: { default: children },
    });
    expect(wrapper.element.tagName).toBe('SECTION');
    expect(wrapper.classes()).toContain('custom-space');
  });
});
