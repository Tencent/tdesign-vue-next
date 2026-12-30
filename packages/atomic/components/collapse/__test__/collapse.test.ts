import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { Accordion, Collapse, CollapsePanel, CollapseRoot, TCollapse } from '..';

function mountPanels(props: Record<string, unknown> = {}, extraPanels: ReturnType<typeof h>[] = []) {
  return mount(Collapse, {
    props,
    slots: {
      default: () => [
        h(TCollapse.Item, { value: 'item-1' }, () => [
          h(TCollapse.Trigger, () => 'Title 1'),
          h(TCollapse.Content, () => 'Content 1'),
        ]),
        h(TCollapse.Item, { value: 'item-2' }, () => [
          h(TCollapse.Trigger, () => 'Title 2'),
          h(TCollapse.Content, () => 'Content 2'),
        ]),
        ...extraPanels,
      ],
    },
  });
}

function triggersOf(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('button[data-slot="collapse-trigger"]');
}

describe('exports', () => {
  it('exposes Collapse parts and the TAccordion aka namespace', () => {
    expect(TCollapse.Root).toBe(CollapseRoot);
    expect(TCollapse.Item).toBeDefined();
    expect(TCollapse.Trigger).toBeDefined();
    expect(TCollapse.Content).toBeDefined();
    expect(Accordion).toBe(Collapse);
  });
});

describe('Collapse (facade)', () => {
  it('renders triggers and contents', () => {
    const wrapper = mountPanels();
    const triggers = triggersOf(wrapper);
    expect(triggers.length).toBe(2);
    expect(triggers[0]!.text()).toBe('Title 1');
    expect(wrapper.text()).toContain('Content 2');
    expect(wrapper.find('[data-slot="collapse-root"]').exists()).toBe(true);
  });

  it('expands item by defaultValue (uncontrolled, multiple)', () => {
    const wrapper = mountPanels({ defaultValue: ['item-1'] });
    const triggers = triggersOf(wrapper);
    expect(triggers[0]!.attributes('data-state')).toBe('open');
    expect(triggers[1]!.attributes('data-state')).toBe('closed');
  });

  it('toggles items in multiple mode and reports onChange', async () => {
    const onChange = vi.fn();
    const wrapper = mountPanels({ defaultValue: [], onChange });
    const triggers = triggersOf(wrapper);

    await triggers[0]!.trigger('click');
    expect(onChange).toHaveBeenLastCalledWith(['item-1']);
    expect(triggers[0]!.attributes('data-state')).toBe('open');

    await triggers[0]!.trigger('click');
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(triggers[0]!.attributes('data-state')).toBe('closed');
  });

  it('supports controlled modelValue and reacts to external updates', async () => {
    const modelValue = ref<string[]>(['item-2']);
    const host = defineComponent({
      setup: () => () =>
        h(
          Collapse,
          {
            modelValue: modelValue.value,
            'onUpdate:modelValue': (v: string[]) => {
              modelValue.value = v;
            },
          },
          {
            default: () => [
              h(TCollapse.Item, { value: 'item-1' }, () => [
                h(TCollapse.Trigger, () => 'Title 1'),
                h(TCollapse.Content, () => 'Content 1'),
              ]),
              h(TCollapse.Item, { value: 'item-2' }, () => [
                h(TCollapse.Trigger, () => 'Title 2'),
                h(TCollapse.Content, () => 'Content 2'),
              ]),
            ],
          },
        ),
    });
    const wrapper = mount(host);
    const triggers = triggersOf(wrapper);
    expect(triggers[0]!.attributes('data-state')).toBe('closed');
    expect(triggers[1]!.attributes('data-state')).toBe('open');

    await triggers[0]!.trigger('click');
    expect(modelValue.value).toContain('item-1');
    expect(modelValue.value).toContain('item-2');

    modelValue.value = ['item-1'];
    await nextTick();
    expect(triggers[0]!.attributes('data-state')).toBe('open');
    expect(triggers[1]!.attributes('data-state')).toBe('closed');
  });

  it('keeps only one panel open with expandMutex (single, collapsible)', async () => {
    const onChange = vi.fn();
    const wrapper = mountPanels({ expandMutex: true, defaultValue: [], onChange });
    const triggers = triggersOf(wrapper);

    await triggers[0]!.trigger('click');
    expect(onChange).toHaveBeenLastCalledWith(['item-1']);
    expect(triggers[0]!.attributes('data-state')).toBe('open');

    await triggers[1]!.trigger('click');
    expect(onChange).toHaveBeenLastCalledWith(['item-2']);
    expect(triggers[0]!.attributes('data-state')).toBe('closed');
    expect(triggers[1]!.attributes('data-state')).toBe('open');

    await triggers[1]!.trigger('click');
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('disables all panels when disabled=true at root', () => {
    const wrapper = mountPanels({ disabled: true });
    const triggers = triggersOf(wrapper);
    expect(triggers.length).toBeGreaterThan(0);
    for (const trigger of triggers) {
      expect(trigger.attributes('data-disabled')).toBeDefined();
    }
  });

  it('supports item-level disabled override', () => {
    const wrapper = mount(Collapse, {
      slots: {
        default: () => [
          h(CollapsePanel, { value: 'item-1', header: 'Disabled Panel', content: 'Content', disabled: true }),
          h(CollapsePanel, { value: 'item-2', header: 'Enabled Panel', content: 'Content' }),
        ],
      },
    });
    const triggers = triggersOf(wrapper);
    expect(triggers[0]!.attributes('data-disabled')).toBeDefined();
    expect(triggers[1]!.attributes('data-disabled')).toBeUndefined();
  });

  it('expands all panels with defaultExpandAll', async () => {
    const wrapper = mountPanels({ defaultExpandAll: true });
    await nextTick();
    const triggers = triggersOf(wrapper);
    expect(triggers[0]!.attributes('data-state')).toBe('open');
    expect(triggers[1]!.attributes('data-state')).toBe('open');
  });

  it('drops row-click expansion when expandOnRowClick=false', () => {
    const wrapper = mountPanels({ expandOnRowClick: false });
    const trigger = triggersOf(wrapper)[0]!;
    expect(trigger.classes()).toContain('layer-td:pointer-events-none');
  });
});

describe('CollapsePanel (facade)', () => {
  it('renders header/content/headerRightContent props', () => {
    const wrapper = mount(Collapse, {
      slots: {
        default: () => [
          h(CollapsePanel, {
            value: 'item-1',
            header: 'My Header',
            content: 'My Content',
            headerRightContent: 'Right',
          }),
        ],
      },
    });
    expect(wrapper.text()).toContain('My Header');
    expect(wrapper.text()).toContain('My Content');
    expect(wrapper.text()).toContain('Right');
  });

  it('applies disabled styling to open panel content', () => {
    const wrapper = mount(Collapse, {
      props: { defaultValue: ['item-1'] },
      slots: {
        default: () => [
          h(CollapsePanel, { value: 'item-1', header: 'Disabled Panel', content: 'Content', disabled: true }),
        ],
      },
    });
    const content = wrapper.find('[data-slot="collapse-content"]');
    expect(content.exists()).toBe(true);
    expect(content.attributes('data-disabled')).toBeDefined();
    expect(content.classes()).toContain('layer-td:[&[data-disabled]]:text-text-disabled');
  });

  it('supports panel-level expandIcon override with a VNode', () => {
    const CustomIcon = defineComponent({
      render: () => h('span', { class: 'custom-icon' }, 'ICON'),
    });
    const wrapper = mount(Collapse, {
      slots: {
        default: () => [
          h(CollapsePanel, {
            value: 'item-1',
            header: 'Custom Icon Panel',
            content: 'Content',
            expandIcon: h(CustomIcon),
          }),
        ],
      },
    });
    expect(wrapper.find('.custom-icon').exists()).toBe(true);
  });
});
