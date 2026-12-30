import { h, markRaw, ref, shallowRef } from 'vue';
import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Table, type PrimaryTableCol } from '@tdesign/components/table';
import { Input } from '@tdesign/components/input';
import { Tag } from '@tdesign/components/tag';
import { Tooltip } from '@tdesign/components/tooltip';

describe('virtual table ellipsis', () => {
  let wrapper: VueWrapper;
  const column = { colKey: 'value', ellipsis: true };
  const render = async (columns: PrimaryTableCol[], slots = {}, virtual = true) => {
    wrapper = mount(Table, {
      attachTo: document.body,
      props: {
        columns,
        rowKey: 'id',
        data: Array.from({ length: 6 }, (_, id) => ({ id, value: 'text' })),
        height: 200,
        scroll: virtual ? { type: 'virtual', threshold: 1, isFixedRowHeight: true } : undefined,
      },
      slots,
    });
    await vi.advanceTimersByTimeAsync(300);
    return wrapper.get('tbody tr').findAll('td');
  };

  const mockOverflow = (element: Element) => {
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
      ...document.body.getBoundingClientRect(),
      width: 100,
      height: 25,
    });
    Object.defineProperty(element, 'scrollWidth', { value: 120 });
  };

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    wrapper?.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('scenarios', () => {
    describe('dynamic ellipsis columns', () => {
      it('attaches delegation on demand and cancels pending hover when disabled', async () => {
        const plain = [{ colKey: 'value' }];
        await render(plain);
        const body = wrapper.get('tbody').element;
        const content = wrapper.get('.t-table__content').element;
        const add = vi.spyOn(body, 'addEventListener');
        const remove = vi.spyOn(body, 'removeEventListener');
        const offScroll = vi.spyOn(content, 'removeEventListener');

        await wrapper.setProps({ columns: [column] });
        const text = wrapper.get('tbody .t-table__ellipsis');
        mockOverflow(text.element);
        await text.trigger('mouseover');
        await wrapper.setProps({ columns: plain });
        for (const spy of [add, remove]) {
          expect(spy.mock.calls.map(([type]) => type)).toEqual(expect.arrayContaining(['mouseover', 'mouseout']));
        }
        expect(offScroll).toHaveBeenCalledWith('scroll', expect.any(Function));
        await wrapper.setProps({ columns: [column] });
        await vi.advanceTimersByTimeAsync(300);
        expect(wrapper.find('[data-ellipsis-trigger]').exists()).toBe(false);
      });
    });
  });

  it('shares one tooltip across overflowing text cells after sustained hover', async () => {
    const [cell, other] = await render([column, { colKey: 'id', ellipsis: true }]);
    const text = cell.get('.t-table__ellipsis');
    const tooltip = () => wrapper.get('tbody').findComponent(Tooltip);
    expect(tooltip().exists()).toBe(false);
    await text.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(300);
    expect(tooltip().exists()).toBe(false);

    mockOverflow(text.element);
    await text.trigger('mouseover');
    await text.trigger('mouseout');
    await vi.advanceTimersByTimeAsync(300);
    expect(tooltip().exists()).toBe(false);
    await text.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(300);
    expect(tooltip().props('visible')).toBe(true);
    expect(cell.get('.t-table__ellipsis').element).toBe(text.element);
    expect(wrapper.findAll('tbody [data-ellipsis-trigger]')).toHaveLength(1);
    const instance = tooltip().vm;
    expect(tooltip().props('placement')).toBe('top-left');
    await text.trigger('mouseleave');
    await vi.advanceTimersByTimeAsync(200);
    expect(tooltip().props('visible')).toBe(false);

    const next = other.get('.t-table__ellipsis');
    mockOverflow(next.element);
    await next.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(300);
    expect(tooltip().vm).toBe(instance);
    expect(tooltip().props('placement')).toBe('top-right');
    expect(tooltip().props('content')).toBe('0');
    expect(text.attributes('data-ellipsis-trigger')).toBeUndefined();
    await wrapper.get('.t-table__content').trigger('scroll');
    expect(tooltip().exists()).toBe(false);
  });

  it('ignores nested tables and cancels pending hover on scroll', async () => {
    const [cell] = await render([column]);
    const text = cell.get('.t-table__ellipsis');
    const nested = document.createElement('table');
    nested.innerHTML = '<tbody><tr><td><div data-ellipsis-placement="top">nested</div></td></tr></tbody>';
    cell.element.appendChild(nested);
    const inner = nested.querySelector('div');
    Object.defineProperty(inner, 'scrollWidth', { value: 120 });
    inner.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    await vi.advanceTimersByTimeAsync(300);
    expect(wrapper.get('tbody').findComponent(Tooltip).exists()).toBe(false);

    Object.defineProperty(text.element, 'scrollWidth', { value: 120 });
    await text.trigger('mouseover');
    await wrapper.get('.t-table__content').trigger('scroll');
    await vi.advanceTimersByTimeAsync(300);
    expect(wrapper.get('tbody').findComponent(Tooltip).exists()).toBe(false);
  });

  it('shares the tooltip between a nested Tag and text without remounting the original Tag', async () => {
    const label = ref('long text');
    const theme = ref<'success' | 'warning'>('success');
    const [cell, other] = await render([
      { ...column, cell: () => h(Tag, { theme: theme.value }, { default: () => label.value }) },
      { colKey: 'id', ellipsis: true },
    ]);
    const tag = cell.get('.t-tag');
    const trigger = cell.get('.t-table__ellipsis');
    const tooltip = () => wrapper.get('tbody').getComponent(Tooltip);
    expect(wrapper.get('tbody').findComponent(Tooltip).exists()).toBe(false);
    vi.spyOn(trigger.element, 'getBoundingClientRect').mockReturnValue({
      ...document.body.getBoundingClientRect(),
      width: 100,
      height: 25,
    });
    Object.defineProperty(trigger.element, 'scrollWidth', { get: () => (tag.text().length > 5 ? 120 : 0) });
    await tag.get('span').trigger('mouseover');
    await tag.get('span').trigger('mouseout', { relatedTarget: tag.element });
    await vi.advanceTimersByTimeAsync(300);
    expect(cell.get('.t-tag').element).toBe(tag.element);
    expect(tooltip().props('visible')).toBe(true);
    const instance = tooltip().vm;
    const overlay = () => wrapper.get('.t-table__ellipsis-content .t-tag');
    expect(overlay().text()).toBe('long text');
    expect(overlay().classes()).toContain('t-tag--success');
    theme.value = 'warning';
    label.value = 'longer text';
    await vi.advanceTimersByTimeAsync(1);
    expect(overlay().text()).toBe('longer text');
    expect(overlay().classes()).toContain('t-tag--warning');
    label.value = 'ok';
    await vi.advanceTimersByTimeAsync(1);
    expect(tooltip().props('visible')).toBe(false);

    const next = other.get('.t-table__ellipsis');
    mockOverflow(next.element);
    await next.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(300);
    expect(tooltip().vm).toBe(instance);
    expect(tooltip().props('content')).toBe('0');
    expect(cell.get('.t-tag').element).toBe(tag.element);
  });

  it('keeps the cell Tag ref when the overlay mounts and unmounts', async () => {
    const tagRef = shallowRef();
    const [cell] = await render([
      { ...column, cell: (_, { rowIndex }) => h(Tag, { ref: rowIndex === 0 ? tagRef : undefined }, () => 'tag') },
    ]);
    const original = tagRef.value;
    expect(original.$el).toBe(cell.get('.t-tag').element);
    const trigger = cell.get('.t-table__ellipsis');
    mockOverflow(trigger.element);
    await trigger.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(300);
    expect(wrapper.get('.t-table__ellipsis-content .t-tag').text()).toBe('tag');
    expect(tagRef.value === original).toBe(true);
    await wrapper.get('.t-table__content').trigger('scroll');
    expect(tagRef.value === original).toBe(true);
  });

  it('isolates identical columns across tables and releases a deleted hover target', async () => {
    const [first] = await render([{ ...column, cell: () => <Tag>first</Tag> }]);
    const firstTable = wrapper;
    try {
      const [second] = await render([{ ...column, cell: () => <Tag>second</Tag> }]);
      for (const cell of [first, second]) {
        const trigger = cell.get('.t-table__ellipsis');
        mockOverflow(trigger.element);
        await trigger.trigger('mouseover');
      }
      await vi.advanceTimersByTimeAsync(300);
      const firstTip = firstTable.get('tbody').getComponent(Tooltip);
      const secondTip = wrapper.get('tbody').getComponent(Tooltip);
      expect(firstTip.props('triggerElement')).not.toBe(secondTip.props('triggerElement'));
      expect(firstTable.get('.t-table__ellipsis-content .t-tag').text()).toBe('first');
      expect(wrapper.get('.t-table__ellipsis-content .t-tag').text()).toBe('second');
      await wrapper.setProps({ data: [{ id: 1 }, { id: 2 }] });
      await vi.advanceTimersByTimeAsync(300);
      expect(second.element.isConnected).toBe(false);
      expect(wrapper.find('[data-ellipsis-trigger]').exists()).toBe(false);
      expect(wrapper.find('.t-table__ellipsis-content').exists()).toBe(false);
      expect(firstTip.props('visible')).toBe(true);
    } finally {
      firstTable.unmount();
    }
  });

  it('only opens for the last target when hovering quickly across rows', async () => {
    await render([column]);
    const [first, second] = wrapper.findAll('tbody .t-table__ellipsis');
    mockOverflow(first.element);
    mockOverflow(second.element);
    await first.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(200);
    await first.trigger('mouseout');
    await second.trigger('mouseover');
    await vi.advanceTimersByTimeAsync(100);
    expect(wrapper.find('[data-ellipsis-trigger]').exists()).toBe(false);
    await vi.advanceTimersByTimeAsync(200);
    expect(wrapper.get('[data-ellipsis-trigger]').element).toBe(second.element);
  });

  it('updates a non-virtual slot when its value changes', async () => {
    const value = ref('before');
    const [cell] = await render([column], { value: () => <strong>{value.value}</strong> }, false);
    value.value = 'after';
    await vi.advanceTimersByTimeAsync(1);
    expect(cell.get('strong').text()).toBe('after');
    expect(cell.findComponent(Tooltip).exists()).toBe(true);
  });

  it('keeps Tag slots and custom Tag tooltip content inline', async () => {
    const [custom, hint] = await render([column, { colKey: 'id', ellipsis: true, cell: () => <Tag>value</Tag> }], {
      value: () => <Tag>slot</Tag>,
      'ellipsis-id': () => 'custom hint',
    });
    for (const cell of [custom, hint]) {
      expect(cell.findComponent(Tooltip).exists()).toBe(true);
      expect(cell.find('[data-ellipsis-placement]').exists()).toBe(false);
    }
  });

  it('keeps editable cells and custom slots on the inline tooltip path', async () => {
    const [edit, custom, hint, configured] = await render(
      [
        { ...column, edit: { component: markRaw(Input), keepEditMode: true } },
        { colKey: 'custom', ellipsis: true },
        { colKey: 'id', ellipsis: true },
        { colKey: 'other', ellipsis: { placement: 'bottom' } },
      ],
      { custom: () => <strong>slot</strong>, 'ellipsis-id': () => 'custom hint' },
    );
    expect(custom.get('strong').text()).toBe('slot');
    expect(custom.findComponent(Tooltip).exists()).toBe(true);
    const hintTrigger = hint.get('.t-table__ellipsis');
    Object.defineProperty(hintTrigger.element, 'scrollWidth', { value: 120 });
    await hintTrigger.trigger('mouseenter');
    await vi.advanceTimersByTimeAsync(100);
    const hintContent = hint.getComponent(Tooltip).props('content');
    expect(typeof hintContent).toBe('function');
    if (typeof hintContent === 'function') expect(hintContent(h)).toMatchObject([{ children: 'custom hint' }]);
    await hintTrigger.trigger('mouseleave');
    expect(configured.getComponent(Tooltip).props('placement')).toBe('bottom');
    expect(edit.findComponent(Tooltip).exists()).toBe(true);
    const input = edit.get('input');
    input.element.focus();
    await input.setValue('draft');
    const trigger = edit.get('.t-table__ellipsis');
    await trigger.trigger('mouseenter');
    await vi.advanceTimersByTimeAsync(300);
    expect(edit.get('input').element).toBe(input.element);
    expect(document.activeElement).toBe(input.element);
    expect(input.element.value).toBe('draft');
  });

  it('retains inline tooltips for non-virtual tables and global ellipsis slots', async () => {
    const [normal] = await render([column], {}, false);
    expect(normal.findComponent(Tooltip).exists()).toBe(true);
    wrapper.unmount();
    const [custom] = await render([column], { ellipsis: () => 'hint' });
    expect(custom.findComponent(Tooltip).exists()).toBe(true);
  });
});
