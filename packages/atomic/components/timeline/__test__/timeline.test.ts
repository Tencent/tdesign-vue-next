import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import { Timeline, TimelineItem } from '../index';

function buildItems(items?: Record<string, unknown>[]) {
  return {
    default: () => (items ?? [{ content: 'Item 1' }]).map((props) => h(TimelineItem, props)),
  };
}

describe('timeline', () => {
  it('renders root, items and indicators with data-slot attributes', () => {
    const wrapper = mount(Timeline, {
      slots: buildItems([{ content: 'Item 1' }, { content: 'Item 2' }]),
    });
    expect(wrapper.find('[data-slot="timeline"]').exists()).toBe(true);
    expect(wrapper.find('ul[data-slot="timeline-root"]').exists()).toBe(true);
    expect(wrapper.findAll('li[data-slot="timeline-item"]')).toHaveLength(2);
    expect(wrapper.findAll('[data-slot="timeline-indicator"]')).toHaveLength(2);
  });

  it('applies vertical and horizontal layout classes', () => {
    const vertical = mount(Timeline, {
      props: { layout: 'vertical' },
      slots: buildItems(),
    });
    expect(vertical.find('[data-slot="timeline-root"]').classes()).toContain('layer-td:flex-col');
    expect(vertical.find('[data-slot="timeline-item"]').classes()).toContain('layer-td:min-h-[72px]');

    const horizontal = mount(Timeline, {
      props: { layout: 'horizontal' },
      slots: buildItems(),
    });
    expect(horizontal.find('[data-slot="timeline-root"]').classes()).toContain('layer-td:flex-row');
  });

  it('places label inside content for mode=same and before wrapper for alternate', () => {
    const same = mount(Timeline, {
      props: { mode: 'same' },
      slots: buildItems([{ label: '2024-01-01', content: 'Event 1' }]),
    });
    expect(same.find('[data-slot="timeline-content"] [data-slot="timeline-label"]').exists()).toBe(true);

    const alternate = mount(Timeline, {
      props: { mode: 'alternate' },
      slots: buildItems([{ label: '2024-01-01', content: 'Event 1' }]),
    });
    const item = alternate.find('[data-slot="timeline-item"]');
    expect(item.element.children[0].getAttribute('data-slot')).toBe('timeline-label');
  });

  it('computes positions for labelAlign left, right and alternate', async () => {
    const left = mount(Timeline, {
      props: { mode: 'same', labelAlign: 'left' },
      slots: buildItems(),
    });
    expect(left.find('[data-slot="timeline-item"]').attributes('data-position')).toBe('left');

    const right = mount(Timeline, {
      props: { mode: 'same', labelAlign: 'right' },
      slots: buildItems(),
    });
    expect(right.find('[data-slot="timeline-item"]').attributes('data-position')).toBe('right');

    const alternate = mount(Timeline, {
      props: { mode: 'same', labelAlign: 'alternate' },
      slots: buildItems([{ content: 'Item 1' }, { content: 'Item 2' }]),
    });
    await nextTick();
    const items = alternate.findAll('[data-slot="timeline-item"]');
    expect(items[0].attributes('data-position')).toBe('left');
    expect(items[1].attributes('data-position')).toBe('right');
  });

  it('resolves labelAlign smart default by layout', () => {
    const vertical = mount(Timeline, { props: { layout: 'vertical' }, slots: buildItems() });
    expect(vertical.find('[data-slot="timeline-root"]').attributes('data-label-align')).toBe('left');

    const horizontal = mount(Timeline, {
      props: { layout: 'horizontal' },
      slots: buildItems(),
    });
    expect(horizontal.find('[data-slot="timeline-root"]').attributes('data-label-align')).toBe('top');
  });

  it('warns and remaps foreign labelAlign values by position', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const vertical = mount(Timeline, {
      props: { layout: 'vertical', labelAlign: 'bottom' },
      slots: buildItems(),
    });
    expect(warnSpy).toHaveBeenCalledWith(
      'Timeline',
      'If layout is vertical, align should be "left","alternate" or "right"',
    );
    expect(vertical.find('[data-slot="timeline-root"]').attributes('data-label-align')).toBe('right');

    const horizontal = mount(Timeline, {
      props: { layout: 'horizontal', labelAlign: 'right' },
      slots: buildItems(),
    });
    expect(horizontal.find('[data-slot="timeline-root"]').attributes('data-label-align')).toBe('bottom');
    expect(horizontal.find('[data-slot="timeline-item"]').attributes('data-position')).toBe('bottom');
    warnSpy.mockRestore();
  });

  it('remaps TimelineItem.labelAlign and lets it override root labelAlign', () => {
    const remapped = mount(Timeline, {
      props: { layout: 'horizontal' },
      slots: buildItems([{ content: 'Item 1', labelAlign: 'right' }]),
    });
    expect(remapped.find('[data-slot="timeline-item"]').attributes('data-position')).toBe('bottom');

    const overridden = mount(Timeline, {
      props: { labelAlign: 'left' },
      slots: buildItems([{ content: 'Item 1', labelAlign: 'right' }]),
    });
    expect(overridden.find('[data-slot="timeline-item"]').attributes('data-position')).toBe('right');
  });

  it('supports reverse with reversed alternate positions', async () => {
    const wrapper = mount(Timeline, {
      props: { reverse: true, labelAlign: 'alternate' },
      slots: buildItems([{ content: 'Item 0' }, { content: 'Item 1' }, { content: 'Item 2' }, { content: 'Item 3' }]),
    });
    await nextTick();
    expect(wrapper.find('[data-slot="timeline-root"]').attributes('data-reverse')).toBe('true');
    expect(wrapper.find('[data-slot="timeline-root"]').classes()).toContain('layer-td:flex-col-reverse');
    const items = wrapper.findAll('[data-slot="timeline-item"]');
    expect(items[0].attributes('data-position')).toBe('right');
    expect(items[1].attributes('data-position')).toBe('left');
    expect(items[2].attributes('data-position')).toBe('right');
    expect(items[3].attributes('data-position')).toBe('left');
  });

  it('applies solid and dashed line classes by theme', () => {
    const solid = mount(Timeline, { props: { theme: 'default' }, slots: buildItems() });
    expect(solid.find('[data-slot="timeline-line"]').classes()).not.toContain('layer-td:border-dashed');

    const dotted = mount(Timeline, { props: { theme: 'dot' }, slots: buildItems() });
    expect(dotted.find('[data-slot="timeline-line"]').classes()).toContain('layer-td:border-dashed');
  });

  it('renders built-in and custom dot colors', () => {
    const builtIn = mount(Timeline, {
      slots: buildItems([{ content: 'Item 1', dotColor: 'error' }]),
    });
    const indicator = builtIn.find('[data-slot="timeline-indicator"]');
    expect(indicator.attributes('data-dot-color')).toBe('error');
    expect(indicator.classes()).toContain('layer-td:border-error');

    const custom = mount(Timeline, {
      slots: buildItems([{ content: 'Item 1', dotColor: '#ff0000' }]),
    });
    const customIndicator = custom.find('[data-slot="timeline-indicator"]');
    expect(customIndicator.attributes('data-dot-color')).toBeUndefined();
    expect(customIndicator.attributes('style')).toContain('border-color');
  });

  it('renders custom dot prop and dot slot', () => {
    const withProp = mount(Timeline, {
      slots: buildItems([{ content: 'Item 1', dot: h('span', { 'data-testid': 'custom-dot' }, '★') }]),
    });
    expect(withProp.find('[data-testid="custom-dot"]').exists()).toBe(true);
    expect(withProp.find('[data-slot="timeline-indicator"]').classes()).toContain('layer-td:border-none');

    const withSlot = mount(Timeline, {
      slots: {
        default: () =>
          h(
            TimelineItem,
            { content: 'Item 1', dot: h('span', { 'data-testid': 'dot-prop' }, 'prop') },
            { dot: () => h('span', { 'data-testid': 'dot-slot' }, 'slot') },
          ),
      },
    });
    expect(withSlot.find('[data-testid="dot-slot"]').exists()).toBe(true);
    expect(withSlot.find('[data-testid="dot-prop"]').exists()).toBe(false);
  });

  it('renders loading spinner and triggers item click callback', async () => {
    const onClick = vi.fn();
    const wrapper = mount(Timeline, {
      slots: buildItems([{ content: 'Item 1', loading: true, onClick }]),
    });
    expect(wrapper.find('[data-slot="spinner"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="timeline-indicator"]').classes()).toContain('layer-td:border-none');

    await wrapper.find('[data-slot="timeline-item"]').trigger('click');
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ e: expect.any(MouseEvent), item: expect.any(Object) }),
    );
  });
});
