import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, ref } from 'vue';
import { getTagColorStyle } from '@tdesign/atomic-shared';
import { Tag, TagCheck, TagCheckGroup, TTag } from '..';

describe('exports', () => {
  it('exposes Tag components and the TTag parts namespace', () => {
    expect(TTag.Root).toBe(Tag);
    expect(TTag.Check).toBe(TagCheck);
    expect(TTag.CheckGroup).toBe(TagCheckGroup);
  });
});

describe('Tag', () => {
  it('renders default slot content with default classes', () => {
    const wrapper = mount(Tag, { slots: { default: () => 'tag text' } });
    expect(wrapper.attributes('data-slot')).toBe('tag');
    expect(wrapper.text()).toBe('tag text');
    expect(wrapper.classes()).toContain('layer-td:bg-component');
    expect(wrapper.classes()).toContain('layer-td:text-text-primary');
    expect(wrapper.classes()).toContain('layer-td:rounded-sm');
    expect(wrapper.classes()).toContain('layer-td:h-6');
  });

  it('renders content prop when the default slot is absent', () => {
    const wrapper = mount(Tag, { props: { content: 'from prop' } });
    expect(wrapper.text()).toBe('from prop');
  });

  it('renders content and default props including render functions', () => {
    const contentFn = mount(Tag, {
      props: { content: () => h('span', { class: 'custom-node' }, 'TNode') },
    });
    expect(contentFn.find('.custom-node').exists()).toBe(true);

    const defaultText = mount(Tag, { props: { default: 'Default Content' } });
    expect(defaultText.text()).toBe('Default Content');

    const defaultFn = mount(Tag, {
      props: { default: () => h('span', { class: 'custom-default-node' }, 'Default TNode') },
    });
    expect(defaultFn.find('.custom-default-node').exists()).toBe(true);
  });

  it('derives title from content or explicit title prop', () => {
    const bySlot = mount(Tag, { slots: { default: () => 'Default Title Content' } });
    expect(bySlot.find('[data-slot="tag-content"]').attributes('title')).toBe('Default Title Content');

    const byContentProp = mount(Tag, { props: { content: 'Default Title Content' } });
    expect(byContentProp.find('[data-slot="tag-content"]').attributes('title')).toBe('Default Title Content');

    const multipleNodes = mount(Tag, {
      slots: { default: () => [h('span', 'Content'), h('span', 'Text')] },
    });
    expect(multipleNodes.find('[data-slot="tag-content"]').attributes('title')).toBe('Content Text');

    const explicit = mount(Tag, { props: { title: 'This is a title', content: 'This is a content' } });
    expect(explicit.find('[data-slot="tag-content"]').attributes('title')).toBe('This is a title');

    const titleTrue = mount(Tag, { props: { title: true, content: 'Tag Content' } });
    expect(titleTrue.find('[data-slot="tag-content"]').attributes('title')).toBe('Tag Content');

    const titleFalse = mount(Tag, { props: { title: false, content: 'Tag Content' } });
    expect(titleFalse.find('[data-slot="tag-content"]').attributes('title')).toBeUndefined();
  });

  it.each([
    ['primary', 'layer-td:bg-brand', 'layer-td:text-font-white-1'],
    ['warning', 'layer-td:bg-warning', 'layer-td:text-font-white-1'],
    ['danger', 'layer-td:bg-error', 'layer-td:text-font-white-1'],
    ['success', 'layer-td:bg-success', 'layer-td:text-font-white-1'],
  ] as const)('theme=%s applies dark variant classes', (theme, bg, text) => {
    const wrapper = mount(Tag, { props: { theme }, slots: { default: () => theme } });
    expect(wrapper.classes()).toContain(bg);
    expect(wrapper.classes()).toContain(text);
  });

  it.each([
    ['dark', 'layer-td:bg-brand', 'layer-td:text-font-white-1'],
    ['light', 'layer-td:bg-brand-light', 'layer-td:text-brand'],
    ['outline', 'layer-td:text-brand', 'layer-td:border-brand'],
    ['light-outline', 'layer-td:bg-brand-light', 'layer-td:border-brand'],
  ] as const)('primary theme + variant=%s applies matching classes', (variant, clsA, clsB) => {
    const wrapper = mount(Tag, {
      props: { theme: 'primary', variant },
      slots: { default: () => variant },
    });
    expect(wrapper.classes()).toContain(clsA);
    expect(wrapper.classes()).toContain(clsB);
  });

  it.each([
    ['light', 'layer-td:bg-container-secondary', 'layer-td:text-text-primary', 'layer-td:border-transparent'],
    ['outline', 'layer-td:text-text-primary', 'layer-td:border-component', ''],
    ['light-outline', 'layer-td:bg-container-secondary', 'layer-td:text-text-primary', 'layer-td:border-component'],
  ] as const)('default theme + variant=%s applies matching classes', (variant, clsA, clsB, clsC) => {
    const wrapper = mount(Tag, { props: { variant }, slots: { default: () => variant } });
    expect(wrapper.classes()).toContain(clsA);
    expect(wrapper.classes()).toContain(clsB);
    if (clsC) expect(wrapper.classes()).toContain(clsC);
  });

  it.each([
    ['small', 'layer-td:h-5'],
    ['medium', 'layer-td:h-6'],
    ['large', 'layer-td:h-8'],
  ] as const)('size=%s applies height class %s', (size, cls) => {
    const wrapper = mount(Tag, { props: { size }, slots: { default: () => size } });
    expect(wrapper.classes()).toContain(cls);
  });

  it.each([
    ['square', 'layer-td:rounded-sm'],
    ['round', 'layer-td:rounded-full'],
    ['mark', 'layer-td:rounded-r-full'],
  ] as const)('shape=%s applies shape class %s', (shape, cls) => {
    const wrapper = mount(Tag, { props: { shape }, slots: { default: () => shape } });
    expect(wrapper.classes()).toContain(cls);
  });

  it('renders close icon only when closable and not disabled', () => {
    const defaultTag = mount(Tag, { slots: { default: () => 'x' } });
    expect(defaultTag.find('[data-slot="tag-close"]').exists()).toBe(false);
    expect(defaultTag.attributes('data-disabled')).toBeUndefined();

    const closableFalse = mount(Tag, {
      props: { closable: false },
      slots: { default: () => 'x' },
    });
    expect(closableFalse.find('[data-slot="tag-close"]').exists()).toBe(false);

    const closable = mount(Tag, { props: { closable: true }, slots: { default: () => 'x' } });
    expect(closable.find('[data-slot="tag-close"]').exists()).toBe(true);

    const disabled = mount(Tag, {
      props: { closable: true, disabled: true },
      slots: { default: () => 'x' },
    });
    expect(disabled.find('[data-slot="tag-close"]').exists()).toBe(false);
    expect(disabled.attributes('data-disabled')).toBe('');
  });

  it('emits close without bubbling click to the tag root', async () => {
    const onClick = vi.fn();
    const onClose = vi.fn();
    const wrapper = mount(Tag, {
      props: { closable: true, onClick, onClose },
      slots: { default: () => 'x' },
    });
    await wrapper.find('[data-slot="tag-close"]').trigger('click');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledWith({ e: expect.any(Object) });
    expect(onClick).not.toHaveBeenCalled();
  });

  it('emits click with the mouse event', async () => {
    const onClick = vi.fn();
    const wrapper = mount(Tag, { props: { onClick }, slots: { default: () => 'x' } });
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0][0]).toEqual({ e: expect.any(Object) });
  });

  it('does not emit click or close when disabled', async () => {
    const onClick = vi.fn();
    const onClose = vi.fn();
    const wrapper = mount(Tag, {
      props: { disabled: true, closable: true, onClick, onClose },
      slots: { default: () => 'x' },
    });
    await wrapper.trigger('click');
    expect(onClick).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('applies maxWidth truncation with normalized units', () => {
    const numeric = mount(Tag, {
      props: { maxWidth: 100 },
      slots: { default: () => 'long text' },
    });
    const numericContent = numeric.find('[data-slot="tag-content"]');
    expect(numericContent.classes()).toContain('layer-td:truncate');
    expect(numericContent.attributes('style')).toContain('max-width: 100px');
    expect(numericContent.attributes('title')).toBe('long text');

    const stringValue = mount(Tag, {
      props: { maxWidth: '150px' },
      slots: { default: () => 'long text' },
    });
    expect(stringValue.find('[data-slot="tag-content"]').attributes('style')).toContain('max-width: 150px');

    const plain = mount(Tag, { slots: { default: () => 'short' } });
    expect(plain.find('[data-slot="tag-content"]').classes()).not.toContain('layer-td:truncate');
  });

  it('applies custom color CSS variables and variant mappings', () => {
    const dark = mount(Tag, {
      props: { color: '#0052d9' },
      slots: { default: () => 'custom' },
    });
    const el = dark.element as HTMLElement;
    expect(el.style.getPropertyValue('--td-tag-color')).toBe('#0052d9');
    expect(el.style.getPropertyValue('--td-tag-color-light')).toBe('rgba(0, 82, 217, 0.1)');
    expect(el.style.getPropertyValue('--td-tag-color-contrast')).toBe('white');
    expect(getTagColorStyle('#0052d9', 'dark')).toEqual({
      '--td-tag-color': '#0052d9',
      '--td-tag-color-light': 'rgba(0, 82, 217, 0.1)',
      '--td-tag-color-contrast': 'white',
      backgroundColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color-contrast)',
    });

    const light = mount(Tag, {
      props: { color: '#0052d9', variant: 'light' },
      slots: { default: () => 'light' },
    });
    expect((light.element as HTMLElement).style.getPropertyValue('--td-tag-color')).toBe('#0052d9');
    expect(getTagColorStyle('#0052d9', 'light')?.backgroundColor).toBe('var(--td-tag-color-light)');

    const outline = mount(Tag, {
      props: { color: '#0052d9', variant: 'outline' },
      slots: { default: () => 'outline' },
    });
    expect((outline.element as HTMLElement).style.getPropertyValue('--td-tag-color')).toBe('#0052d9');
    const outlineStyle = getTagColorStyle('#0052d9', 'outline');
    expect(outlineStyle?.borderColor).toBe('var(--td-tag-color)');
    expect(outlineStyle?.backgroundColor).toBeUndefined();

    const lightOutlineStyle = getTagColorStyle('#0052d9', 'light-outline');
    expect(lightOutlineStyle).toMatchObject({
      backgroundColor: 'var(--td-tag-color-light)',
      borderColor: 'var(--td-tag-color)',
      color: 'var(--td-tag-color)',
    });
    expect(getTagColorStyle('#ffffff', 'dark')?.['--td-tag-color-contrast']).toBe('black');
    expect(getTagColorStyle('#000000', 'dark')?.['--td-tag-color-contrast']).toBe('white');
  });

  it('renders icon prop and custom icon slot', () => {
    const withProp = mount(Tag, {
      props: { icon: h('i', { 'data-testid': 'icon-prop' }, 'i') },
      slots: { default: () => 'x' },
    });
    expect(withProp.find('[data-testid="icon-prop"]').exists()).toBe(true);

    const withSlot = mount(Tag, {
      slots: {
        icon: () => h('i', { 'data-testid': 'icon-slot' }, 's'),
        default: () => 'x',
      },
    });
    expect(withSlot.find('[data-testid="icon-slot"]').exists()).toBe(true);
  });

  it('supports custom content, root and close slots', async () => {
    const contentSlot = mount(Tag, {
      slots: { content: () => h('b', { 'data-testid': 'content-slot' }, 'c') },
    });
    expect(contentSlot.find('[data-testid="content-slot"]').exists()).toBe(true);

    const onClose = vi.fn();
    const customClose = mount(Tag, {
      props: { closable: true, onClose },
      slots: {
        default: () => 'x',
        close: (slotProps: Record<string, any>) =>
          h(
            'button',
            {
              'data-testid': 'close-slot',
              onClick: () => slotProps.onClose(new MouseEvent('click')),
            },
            'x',
          ),
      },
    });
    await customClose.find('[data-testid="close-slot"]').trigger('click');
    expect(customClose.find('[data-testid="close-slot"]').exists()).toBe(true);
    expect(customClose.emitted('close')).toBeTruthy();

    const rootSlot = mount(Tag, {
      slots: { root: () => h('div', { 'data-testid': 'root-slot' }, 'root') },
    });
    expect(rootSlot.find('[data-testid="root-slot"]').exists()).toBe(true);
  });
});

describe('TagCheck', () => {
  it('toggles uncontrolled checked state and emits change context', async () => {
    const wrapper = mount(TagCheck, {
      props: { defaultChecked: false, value: 'a' },
      slots: { default: () => 'A' },
    });
    const el = wrapper.find('[data-slot="tag-check"]');
    expect(el.attributes('data-checked')).toBeUndefined();
    await el.trigger('click');
    expect(el.attributes('data-checked')).toBe('');
    expect(wrapper.emitted('change')?.[0]).toEqual([true, expect.objectContaining({ value: 'a' })]);
    await el.trigger('click');
    expect(el.attributes('data-checked')).toBeUndefined();
    expect(wrapper.emitted('change')?.[1]).toEqual([false, expect.objectContaining({ value: 'a' })]);
  });

  it('renders unchecked by default with tabindex=0 when enabled', () => {
    const wrapper = mount(TagCheck, {
      props: { defaultChecked: false },
      slots: { default: () => 'A' },
    });
    const el = wrapper.find('[data-slot="tag-check"]');
    expect(el.attributes('data-checked')).toBeUndefined();
    expect(el.attributes('tabindex')).toBe('0');
  });

  it('supports defaultChecked=true and initial modelValue states', () => {
    const defaultChecked = mount(TagCheck, {
      props: { defaultChecked: true },
      slots: { default: () => 'A' },
    });
    expect(defaultChecked.find('[data-slot="tag-check"]').attributes('data-checked')).toBe('');
    expect(defaultChecked.classes()).toContain('layer-td:bg-brand');

    const modelTrue = mount(TagCheck, {
      props: { modelValue: true },
      slots: { default: () => 'M' },
    });
    expect(modelTrue.find('[data-slot="tag-check"]').attributes('data-checked')).toBe('');

    const modelFalse = mount(TagCheck, {
      props: { modelValue: false },
      slots: { default: () => 'M' },
    });
    expect(modelFalse.find('[data-slot="tag-check"]').attributes('data-checked')).toBeUndefined();
  });

  it.each([
    ['small', 'layer-td:h-5'],
    ['medium', 'layer-td:h-6'],
    ['large', 'layer-td:h-8'],
  ] as const)('size=%s applies height class %s', (size, cls) => {
    const wrapper = mount(TagCheck, { props: { size }, slots: { default: () => size } });
    expect(wrapper.classes()).toContain(cls);
  });

  it('renders content and default props including render functions', () => {
    const contentText = mount(TagCheck, { props: { content: 'Check Content' } });
    expect(contentText.text()).toBe('Check Content');

    const contentNumber = mount(TagCheck, { props: { content: 123 } });
    expect(contentNumber.text()).toBe('123');

    const contentFn = mount(TagCheck, {
      props: { content: () => h('span', { class: 'custom-node' }, 'TNode') },
    });
    expect(contentFn.find('.custom-node').exists()).toBe(true);

    const defaultText = mount(TagCheck, { props: { default: 'Default Content' } });
    expect(defaultText.text()).toBe('Default Content');

    const defaultFn = mount(TagCheck, {
      props: { default: () => h('span', { class: 'custom-default-node' }, 'Default TNode') },
    });
    expect(defaultFn.find('.custom-default-node').exists()).toBe(true);
  });

  it('works as a controlled component with checked and onChange', async () => {
    const onChange = vi.fn();
    const wrapper = mount(TagCheck, {
      props: { checked: false, onChange, value: 'x' },
      slots: { default: () => 'X' },
    });
    const el = wrapper.find('[data-slot="tag-check"]');
    await el.trigger('click');
    expect(el.attributes('data-checked')).toBeUndefined();
    expect(onChange).toHaveBeenCalledWith(true, expect.objectContaining({ value: 'x' }));

    onChange.mockClear();
    const checkedWrapper = mount(TagCheck, {
      props: { checked: true, onChange, value: 'x' },
      slots: { default: () => 'X' },
    });
    await checkedWrapper.find('[data-slot="tag-check"]').trigger('click');
    expect(onChange).toHaveBeenCalledWith(false, expect.objectContaining({ value: 'x' }));
  });

  it('supports v-model updates', async () => {
    const Wrapper = defineComponent({
      components: { TagCheck },
      setup() {
        const checked = ref(false);
        return { checked };
      },
      template: `<TagCheck v-model="checked">Tag</TagCheck>`,
    });
    const wrapper = mount(Wrapper);
    await wrapper.find('[data-slot="tag-check"]').trigger('click');
    expect(wrapper.vm.checked).toBe(true);
  });

  it('does not toggle or emit when disabled', async () => {
    const onChange = vi.fn();
    const wrapper = mount(TagCheck, {
      props: { disabled: true, checked: false, onChange, value: 'a' },
      slots: { default: () => 'A' },
    });
    const el = wrapper.find('[data-slot="tag-check"]');
    expect(el.attributes('tabindex')).toBeUndefined();
    await el.trigger('click');
    expect(onChange).not.toHaveBeenCalled();
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('uses primary theme when checked and passes checked/unchecked props through', () => {
    const checked = mount(TagCheck, {
      props: { checked: true },
      slots: { default: () => 'C' },
    });
    expect(checked.classes()).toContain('layer-td:bg-brand');

    const unchecked = mount(TagCheck, {
      props: {
        checked: false,
        uncheckedProps: { theme: 'default', variant: 'outline' },
      },
      slots: { default: () => 'U' },
    });
    expect(unchecked.classes()).toContain('layer-td:border-component');

    const override = mount(TagCheck, {
      props: {
        checked: true,
        checkedProps: { theme: 'success', variant: 'outline' },
      },
      slots: { default: () => 'O' },
    });
    expect(override.classes()).toContain('layer-td:text-success');
  });

  it('renders content array according to checked state', () => {
    const checked = mount(TagCheck, {
      props: { checked: true, content: ['On', 'Off'] },
    });
    expect(checked.text()).toBe('On');

    const unchecked = mount(TagCheck, {
      props: { checked: false, content: ['On', 'Off'] },
    });
    expect(unchecked.text()).toBe('Off');
  });

  it('toggles with Enter and Space keys and emits click', async () => {
    const onClick = vi.fn();
    const wrapper = mount(TagCheck, {
      props: { onClick },
      slots: { default: () => 'A' },
    });
    const el = wrapper.find('[data-slot="tag-check"]');
    await el.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
    await el.trigger('keydown', { code: 'Enter' });
    expect(wrapper.emitted('change')).toHaveLength(2);
    expect(wrapper.emitted('change')?.[1][0]).toBe(false);

    await el.trigger('keydown', { code: 'Space', key: ' ' });
    expect(wrapper.emitted('change')).toHaveLength(3);
    expect(wrapper.emitted('change')?.[2][0]).toBe(true);
  });

  it('ignores keyboard toggle when disabled', async () => {
    const wrapper = mount(TagCheck, {
      props: { disabled: true },
      slots: { default: () => 'A' },
    });
    await wrapper.find('[data-slot="tag-check"]').trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('change')).toBeUndefined();
  });
});

describe('TagCheckGroup', () => {
  const options = [
    { label: 'A', value: 'a' },
    { label: 'B', value: 'b' },
    { label: 'C', value: 'c' },
  ];

  it('initialises selection from defaultValue in uncontrolled mode', () => {
    const wrapper = mount(TagCheckGroup, { props: { defaultValue: ['b'], options } });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    expect(tags[0].attributes('data-checked')).toBeUndefined();
    expect(tags[1].attributes('data-checked')).toBe('');
    expect(tags[2].attributes('data-checked')).toBeUndefined();
  });

  it('supports value prop alias for controlled selection', () => {
    const wrapper = mount(TagCheckGroup, {
      props: { value: ['b'], options },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    expect(tags[0].attributes('data-checked')).toBeUndefined();
    expect(tags[1].attributes('data-checked')).toBe('');
    expect(tags[2].attributes('data-checked')).toBeUndefined();
  });

  it('supports single selection and replaces the previous choice', async () => {
    const onChange = vi.fn();
    const wrapper = mount(TagCheckGroup, { props: { options, onChange } });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[0].trigger('click');
    expect(tags[0].attributes('data-checked')).toBe('');
    await tags[1].trigger('click');
    expect(tags[0].attributes('data-checked')).toBeUndefined();
    expect(tags[1].attributes('data-checked')).toBe('');
    expect(onChange).toHaveBeenLastCalledWith(['b'], expect.objectContaining({ type: 'check', value: 'b' }));
    expect(wrapper.emitted('change')?.[1]).toEqual([['b']]);

    await tags[1].trigger('click');
    expect(tags[1].attributes('data-checked')).toBeUndefined();
    expect(onChange).toHaveBeenLastCalledWith([], expect.objectContaining({ type: 'uncheck', value: 'b' }));
  });

  it('supports multiple selection add and remove', async () => {
    const wrapper = mount(TagCheckGroup, { props: { multiple: true, options } });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[0].trigger('click');
    await tags[2].trigger('click');
    expect(tags[0].attributes('data-checked')).toBe('');
    expect(tags[2].attributes('data-checked')).toBe('');
    await tags[0].trigger('click');
    expect(tags[0].attributes('data-checked')).toBeUndefined();
    expect(wrapper.emitted('change')?.[2]).toEqual([['c']]);
  });

  it('drives selection from modelValue in controlled mode', () => {
    const wrapper = mount(TagCheckGroup, {
      props: { modelValue: ['a', 'c'], options },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    expect(tags[0].attributes('data-checked')).toBe('');
    expect(tags[1].attributes('data-checked')).toBeUndefined();
    expect(tags[2].attributes('data-checked')).toBe('');
  });

  it('does not change controlled selection without parent update', async () => {
    const wrapper = mount(TagCheckGroup, {
      props: { modelValue: [], options },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[0].trigger('click');
    expect(tags[0].attributes('data-checked')).toBeUndefined();
  });

  it('supports v-model and onChange context for check/uncheck', async () => {
    const onChange = vi.fn();
    const numericOptions = [
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 },
    ];
    const Wrapper = defineComponent({
      components: { TagCheckGroup },
      setup() {
        const modelValue = ref<string[]>([]);
        return { modelValue, onChange, numericOptions };
      },
      template: `<TagCheckGroup v-model="modelValue" :options="numericOptions" :onChange="onChange" />`,
    });
    const wrapper = mount(Wrapper);
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[0].trigger('click');
    expect(wrapper.vm.modelValue).toEqual(['1']);
    expect(onChange).toHaveBeenLastCalledWith(
      ['1'],
      expect.objectContaining({ type: 'check', value: 1, e: expect.any(Object) }),
    );
    await tags[0].trigger('click');
    expect(wrapper.vm.modelValue).toEqual([]);
    expect(onChange).toHaveBeenLastCalledWith(
      [],
      expect.objectContaining({ type: 'uncheck', value: 1, e: expect.any(Object) }),
    );
  });

  it('renders option labels, sizes and legacy option content fields', () => {
    const wrapper = mount(TagCheckGroup, {
      props: {
        options: [
          { label: 'Plain', value: 1, size: 'small' },
          {
            label: h('span', { 'data-testid': 'vnode-label' }, 'VNode'),
            value: 2,
            size: 'large',
          },
          { content: () => h('span', { class: 'fn-content' }, 'Fn Content'), value: 3 } as never,
          { default: () => h('span', { class: 'fn-default' }, 'Fn Default'), value: 4 } as never,
          { value: 7 } as never,
        ],
      },
    });
    expect(wrapper.text()).toContain('Plain');
    expect(wrapper.find('[data-testid="vnode-label"]').exists()).toBe(true);
    expect(wrapper.find('.fn-content').exists()).toBe(true);
    expect(wrapper.find('.fn-default').exists()).toBe(true);
    expect(wrapper.text()).toContain('7');

    const tags = wrapper.findAll('[data-slot="tag-check"]');
    expect(tags[0].classes()).toContain('layer-td:h-5');
    expect(tags[1].classes()).toContain('layer-td:h-8');
  });

  it('supports label and option slots', () => {
    const labelSlot = mount(TagCheckGroup, {
      props: { options },
      slots: {
        label: (slotProps: { label: string; value: string }) =>
          h('em', { 'data-testid': 'label-slot' }, `${slotProps.label}-${slotProps.value}`),
      },
    });
    expect(labelSlot.findAll('[data-testid="label-slot"]')).toHaveLength(3);

    const optionSlot = mount(TagCheckGroup, {
      props: { options },
      slots: {
        option: () => h('strong', { 'data-testid': 'option-slot' }, 'custom'),
        label: () => h('em', { 'data-testid': 'label-slot' }, 'label'),
      },
    });
    expect(optionSlot.findAll('[data-testid="option-slot"]')).toHaveLength(3);
    expect(optionSlot.find('[data-testid="label-slot"]').exists()).toBe(false);
  });

  it('does not toggle a disabled option', async () => {
    const wrapper = mount(TagCheckGroup, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b', disabled: true },
        ],
      },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[1].trigger('click');
    expect(tags[1].attributes('data-checked')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('passes checkedProps and uncheckedProps to options', () => {
    const wrapper = mount(TagCheckGroup, {
      props: {
        defaultValue: ['a'],
        options,
        checkedProps: { theme: 'primary', variant: 'outline' },
        uncheckedProps: { theme: 'default', variant: 'outline' },
      },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    expect(tags[0].classes()).toContain('layer-td:text-brand');
    expect(tags[1].classes()).toContain('layer-td:border-component');
  });

  it('normalises numeric option values to string selection values', async () => {
    const wrapper = mount(TagCheckGroup, {
      props: {
        options: [
          { label: 'One', value: 1 },
          { label: 'Two', value: 2 },
        ],
      },
    });
    const tags = wrapper.findAll('[data-slot="tag-check"]');
    await tags[0].trigger('click');
    expect(tags[0].attributes('data-checked')).toBe('');
    expect(wrapper.emitted('change')?.[0]).toEqual([['1']]);
  });
});
