import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { Descriptions, DescriptionsItem } from '../index';

function renderItems(props: Record<string, unknown>, items: Array<Record<string, unknown>>) {
  return mount(Descriptions, {
    props,
    slots: {
      default: () => items.map((item) => h(DescriptionsItem, item, () => String(item.content ?? ''))),
    },
  });
}

describe('descriptions', () => {
  it('renders root and title header', () => {
    const wrapper = mount(Descriptions, { props: { title: 'Shipping address' } });
    expect(wrapper.find('[data-slot="descriptions"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="descriptions-header"]').text()).toContain('Shipping address');
  });

  it('renders title slot', () => {
    const wrapper = mount(Descriptions, {
      slots: { title: () => h('span', { id: 'custom-title' }, 'CustomTitle') },
    });
    expect(wrapper.find('#custom-title').exists()).toBe(true);
    expect(wrapper.find('#custom-title').text()).toBe('CustomTitle');
  });

  it('applies bordered classes to body and cells', () => {
    const wrapper = renderItems({ bordered: true }, [{ label: 'Name', content: 'TDesign' }]);
    const body = wrapper.find('[data-slot="descriptions-body"]');
    expect(body.classes()).toContain('layer-td:border-l');
    expect(wrapper.find('[data-slot="descriptions-label"]').classes()).toContain('layer-td:border-r');
    expect(wrapper.find('[data-slot="descriptions-content"]').text()).toContain('TDesign');
  });

  it('shows default and custom colon text', () => {
    const withColon = renderItems({ colon: true }, [{ label: 'Name', content: 'Ted' }]);
    expect(withColon.text()).toContain('Name：');

    const custom = renderItems({ colon: true, colonText: ': ' }, [{ label: 'Name', content: 'Ted' }]);
    expect(custom.text()).toContain('Name: ');
  });

  it('renders independent label and content cells in horizontal itemLayout', () => {
    const wrapper = renderItems({ layout: 'horizontal', itemLayout: 'horizontal' }, [{ label: 'A', content: '1' }]);
    expect(wrapper.findAll('[data-slot="descriptions-label"]')).toHaveLength(1);
    expect(wrapper.findAll('[data-slot="descriptions-content"]')).toHaveLength(1);
    expect(wrapper.find('[data-slot="descriptions-cell"]').exists()).toBe(false);
  });

  it('renders single-column grid for layout=vertical', () => {
    const wrapper = mount(Descriptions, { props: { layout: 'vertical' } });
    const body = wrapper.find('[data-slot="descriptions-body"]').element as HTMLElement;
    expect(body.style.gridTemplateColumns).toContain('repeat(1');
  });

  it('renders label and content on separate rows for itemLayout=vertical', () => {
    const wrapper = renderItems({ layout: 'horizontal', itemLayout: 'vertical', column: 3 }, [
      { label: 'X', content: 'Y' },
      { label: 'Z', content: 'W' },
    ]);
    const labels = wrapper.findAll('[data-slot="descriptions-label"]');
    expect(labels[0].text()).toContain('X');
    expect(labels[1].text()).toContain('Z');
    expect(wrapper.find('[data-slot="descriptions-content"]').text()).toContain('Y');
    expect(labels[0].attributes('style')).toContain('grid-column: span 1');
    expect(labels[1].attributes('style')).toContain('grid-column: span 2');
  });

  it('renders flex cells when layout=vertical and itemLayout=horizontal', () => {
    const wrapper = renderItems({ layout: 'vertical', itemLayout: 'horizontal' }, [{ label: 'X', content: 'Y' }]);
    const cell = wrapper.find('[data-slot="descriptions-cell"]');
    expect(cell.exists()).toBe(true);
    expect(cell.classes()).toContain('layer-td:flex-row');
  });

  it('respects column count and clamps span', () => {
    const threeCols = renderItems({ column: 3 }, [
      { label: 'A', content: '1' },
      { label: 'B', content: '2' },
      { label: 'C', content: '3' },
    ]);
    const body = threeCols.find('[data-slot="descriptions-body"]').element as HTMLElement;
    expect(body.style.gridTemplateColumns).toBe('repeat(3, auto 1fr)');

    const clamped = renderItems({ column: 2 }, [{ label: 'A', span: 5, content: '1' }]);
    const content = clamped.find('[data-slot="descriptions-content"]').element as HTMLElement;
    expect(content.style.gridColumn).toBe('span 3');
  });

  it('fills remaining space into last item span of last row', () => {
    const wrapper = renderItems({ column: 3 }, [
      { label: 'A', content: '1' },
      { label: 'B', content: '2' },
    ]);
    const contents = wrapper.findAll('[data-slot="descriptions-content"]');
    expect((contents[0].element as HTMLElement).style.gridColumn).toBe('span 1');
    expect((contents[1].element as HTMLElement).style.gridColumn).toBe('span 3');
  });

  it('applies tableLayout fixed and auto grid templates', () => {
    const fixed = mount(Descriptions, { props: { tableLayout: 'fixed' } });
    expect((fixed.find('[data-slot="descriptions-body"]').element as HTMLElement).style.gridTemplateColumns).toContain(
      '1fr',
    );

    const auto = mount(Descriptions, { props: { tableLayout: 'auto' } });
    expect((auto.find('[data-slot="descriptions-body"]').element as HTMLElement).style.gridTemplateColumns).toContain(
      'auto',
    );
  });

  it('renders items prop and gives it priority over slot', () => {
    const propOnly = mount(Descriptions, {
      props: {
        items: [
          { label: 'A', content: '1' },
          { label: 'B', content: '2' },
        ],
      },
    });
    expect(propOnly.text()).toContain('A');
    expect(propOnly.text()).toContain('1');
    expect(propOnly.text()).toContain('B');
    expect(propOnly.text()).toContain('2');

    const both = mount(Descriptions, {
      props: { items: [{ label: 'Prop', content: 'PropVal' }] },
      slots: { default: () => h(DescriptionsItem, { label: 'Slot' }, () => 'SlotVal') },
    });
    expect(both.text()).toContain('PropVal');
    expect(both.text()).not.toContain('Slot');
  });

  it('applies labelStyle, contentStyle and size classes', () => {
    const wrapper = renderItems({ labelStyle: { color: 'red' }, contentStyle: { color: 'blue' }, size: 'small' }, [
      { label: 'L', content: 'C' },
    ]);
    const label = wrapper.find('[data-slot="descriptions-label"]');
    expect((label.element as HTMLElement).style.color).toBe('red');
    expect(label.classes()).toContain('layer-td:text-td-xs');
    const content = wrapper.find('[data-slot="descriptions-content"]');
    expect((content.element as HTMLElement).style.color).toBe('blue');
  });
});
