import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, reactive } from 'vue';
import { TSpinner } from '../../spinner';
import { TButton } from '../index';

// jsdom 未实现 PointerEvent；波纹 handler 只消费 MouseEvent 级属性（e.button），
// 浏览器中 pointerdown 携带 PointerEvent（MouseEvent 子类）——优先真实类，回退 MouseEvent
function dispatchPointerdown(el: Element, button = 0): void {
  const Ctor = (globalThis as unknown as { PointerEvent?: typeof MouseEvent }).PointerEvent ?? MouseEvent;
  el.dispatchEvent(new Ctor('pointerdown', { button, bubbles: true }));
}

describe('button', () => {
  it('renders default slot content', () => {
    const wrapper = mount(TButton, { slots: { default: () => 'Click me' } });
    expect(wrapper.text()).toContain('Click me');
    expect(wrapper.attributes('data-slot')).toBe('button');
  });

  // --- content prop ---

  it('renders content prop when default slot is absent', () => {
    const wrapper = mount(TButton, { props: { content: 'From content' } });
    expect(wrapper.text()).toContain('From content');
  });

  it('renders VNode content prop when default slot is absent', () => {
    const wrapper = mount(TButton, {
      props: { content: h('span', { 'data-testid': 'content' }, 'VNode content') },
    });
    expect(wrapper.find('[data-testid="content"]').text()).toBe('VNode content');
  });

  it('default slot wins over content prop', () => {
    const wrapper = mount(TButton, {
      props: { content: 'Fallback content' },
      slots: { default: () => 'Slot content' },
    });
    expect(wrapper.text()).toContain('Slot content');
    expect(wrapper.text()).not.toContain('Fallback content');
  });

  // --- theme / variant ---

  it('base variant with no theme defaults to primary (bg-brand)', () => {
    const wrapper = mount(TButton, { slots: { default: () => 'Default' } });
    expect(wrapper.classes()).toContain('layer-td:bg-brand');
  });

  it.each([
    ['danger', 'layer-td:bg-error', 'layer-td:[--td-ripple-color:var(--td-ripple-color-error)]'],
    ['warning', 'layer-td:bg-warning', 'layer-td:[--td-ripple-color:var(--td-ripple-color-warning)]'],
    ['success', 'layer-td:bg-success', 'layer-td:[--td-ripple-color:var(--td-ripple-color-success)]'],
  ] as const)('base variant with theme=%s applies %s and its ripple color', (theme, bgCls, rippleCls) => {
    const wrapper = mount(TButton, { props: { theme }, slots: { default: () => theme } });
    expect(wrapper.classes()).toContain(bgCls);
    expect(wrapper.classes()).toContain('layer-td:text-font-white-1');
    expect(wrapper.classes()).toContain(rippleCls);
  });

  it('base variant with theme=default uses the neutral component surface', () => {
    const wrapper = mount(TButton, { props: { theme: 'default' }, slots: { default: () => 'Neutral' } });
    expect(wrapper.classes()).toContain('layer-td:bg-component');
    expect(wrapper.classes()).toContain('layer-td:text-text-primary');
  });

  it.each([
    ['danger', 'layer-td:text-error'],
    ['warning', 'layer-td:text-warning'],
    ['success', 'layer-td:text-success'],
  ] as const)('outline variant with theme=%s uses the matching text color', (theme, textCls) => {
    const wrapper = mount(TButton, { props: { variant: 'outline', theme }, slots: { default: () => theme } });
    expect(wrapper.classes()).toContain(textCls);
    expect(wrapper.classes()).toContain('layer-td:border-current');
  });

  it('outline variant with no theme defaults to default theme', () => {
    const wrapper = mount(TButton, { props: { variant: 'outline' }, slots: { default: () => 'Outline' } });
    expect(wrapper.classes()).toContain('layer-td:border-component-border');
  });

  it('dashed variant includes border-dashed', () => {
    const wrapper = mount(TButton, { props: { variant: 'dashed' }, slots: { default: () => 'Dashed' } });
    expect(wrapper.classes()).toContain('layer-td:border-dashed');
  });

  it('dashed variant with primary theme includes border and text-brand classes', () => {
    const wrapper = mount(TButton, {
      props: { variant: 'dashed', theme: 'primary' },
      slots: { default: () => 'Dashed Primary' },
    });
    expect(wrapper.classes()).toContain('layer-td:border-dashed');
    expect(wrapper.classes()).toContain('layer-td:border-current');
    expect(wrapper.classes()).toContain('layer-td:text-brand');
  });

  it('text variant uses the container ripple color for primary theme', () => {
    const wrapper = mount(TButton, {
      props: { variant: 'text', theme: 'primary' },
      slots: { default: () => 'Text Primary' },
    });
    expect(wrapper.classes()).toContain('layer-td:[--td-ripple-color:var(--td-ripple-color-container)]');
  });

  // --- ghost ---

  it.each(['base', 'outline', 'dashed', 'text'] as const)('ghost modifier composes with %s variant', (variant) => {
    const wrapper = mount(TButton, {
      props: { variant, ghost: true },
      slots: { default: () => `Ghost ${variant}` },
    });
    expect(wrapper.classes()).toContain('dark');
    expect(wrapper.classes()).toContain('layer-td:[--td-ripple-color:var(--td-ripple-color-gray)]');
    if (variant === 'outline' || variant === 'dashed') {
      expect(wrapper.classes()).toContain('layer-td:border-current');
    }
    if (variant === 'dashed') {
      expect(wrapper.classes()).toContain('layer-td:border-dashed');
    }
  });

  it('ghost uses the white ghost text color for the default theme', () => {
    const wrapper = mount(TButton, {
      props: { variant: 'outline', ghost: true },
      slots: { default: () => 'Ghost Default' },
    });
    expect(wrapper.classes()).toContain('layer-td:text-font-white-1');
    expect(wrapper.classes()).toContain('layer-td:hover:not-disabled:not-active:text-brand-hover');
  });

  it('ghost with primary theme uses the primary text color', () => {
    const wrapper = mount(TButton, {
      props: { variant: 'outline', theme: 'primary', ghost: true },
      slots: { default: () => 'Ghost Primary' },
    });
    expect(wrapper.classes()).toContain('layer-td:text-brand');
    expect(wrapper.classes()).not.toContain('layer-td:text-font-white-1');
  });

  it('variant="ghost" is not a styled variant and produces no ghost styles at runtime', () => {
    const wrapper = mount(TButton, {
      props: { variant: 'ghost' as never },
      slots: { default: () => 'Legacy Ghost' },
    });
    expect(wrapper.classes()).not.toContain('dark');
    expect(wrapper.classes().join(' ')).not.toContain('--td-ripple-color-gray');
  });

  // --- size / shape / block ---

  it.each([
    ['small', 'layer-td:h-6'],
    ['medium', 'layer-td:h-8'],
    ['large', 'layer-td:h-10'],
  ] as const)('size=%s applies the height class %s', (size, cls) => {
    const wrapper = mount(TButton, { props: { size }, slots: { default: () => size } });
    expect(wrapper.classes()).toContain(cls);
  });

  it.each(['round', 'circle'] as const)('shape=%s includes rounded-full', (shape) => {
    const wrapper = mount(TButton, { props: { shape }, slots: { default: () => shape } });
    expect(wrapper.classes()).toContain('layer-td:rounded-full');
  });

  it.each([
    ['small', 'layer-td1:size-6'],
    ['medium', 'layer-td1:size-8'],
    ['large', 'layer-td1:size-10'],
  ] as const)('shape=square + size=%s applies the icon-only size class', (size, cls) => {
    const wrapper = mount(TButton, { props: { shape: 'square', size }, slots: { default: () => 'S' } });
    expect(wrapper.classes()).toContain(cls);
  });

  it('block=true includes w-full', () => {
    const wrapper = mount(TButton, { props: { block: true }, slots: { default: () => 'Block' } });
    expect(wrapper.classes()).toContain('layer-td:w-full');
  });

  // --- type / form ---

  it('type=submit renders with type="submit"', () => {
    const wrapper = mount(TButton, { props: { type: 'submit' }, slots: { default: () => 'Submit' } });
    expect(wrapper.attributes('type')).toBe('submit');
  });

  it('type=reset renders with type="reset"', () => {
    const wrapper = mount(TButton, { props: { type: 'reset' }, slots: { default: () => 'Reset' } });
    expect(wrapper.attributes('type')).toBe('reset');
  });

  it('forwards form attribute to the rendered element', () => {
    const wrapper = mount(TButton, { props: { form: 'my-form' }, slots: { default: () => 'Form Button' } });
    expect(wrapper.attributes('form')).toBe('my-form');
  });

  // --- disabled ---

  it('disabled native button keeps the native disabled attribute and no aria-disabled/tabindex', () => {
    const wrapper = mount(TButton, { props: { disabled: true }, slots: { default: () => 'Disabled Native' } });
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.attributes('aria-disabled')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
  });

  it('disabled=false keeps the button enabled', () => {
    const wrapper = mount(TButton, { props: { disabled: false }, slots: { default: () => 'Enabled' } });
    expect(wrapper.attributes('disabled')).toBeUndefined();
  });

  it('does not create ripple when disabled', () => {
    const wrapper = mount(TButton, { props: { disabled: true }, slots: { default: () => 'Disabled Ripple' } });
    dispatchPointerdown(wrapper.element);
    expect(wrapper.find('[data-slot="ripple"]').exists()).toBe(false);
  });

  // --- loading ---

  it('loading renders the spinner and disables the button', () => {
    const wrapper = mount(TButton, { props: { loading: true }, slots: { default: () => 'Loading' } });
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.find('[data-slot="spinner"]').exists()).toBe(true);
  });

  it('non-native loading element sets disabled semantics and blocks clicks', async () => {
    const onClick = vi.fn();
    const wrapper = mount(TButton, {
      props: { tag: 'div', loading: true, onClick } as never,
      slots: { default: () => 'Loading Div' },
    });
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.find('[data-slot="spinner"]').exists()).toBe(true);
    await wrapper.trigger('click');
    expect(onClick).not.toHaveBeenCalled();
  });

  // --- icon / suffix slots ---

  it('renders icon slot and suffix slot content', () => {
    const wrapper = mount(TButton, {
      slots: {
        icon: () => h('i', { 'data-testid': 'icon' }),
        suffix: () => h('b', { 'data-testid': 'suffix' }),
      },
    });
    expect(wrapper.find('[data-testid="icon"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="suffix"]').exists()).toBe(true);
  });

  it('renders icon and suffix props as fallback content', () => {
    const wrapper = mount(TButton, {
      props: {
        icon: h('i', { 'data-testid': 'icon-prop' }),
        suffix: h('b', { 'data-testid': 'suffix-prop' }),
      },
      slots: { default: () => 'Props Fallback' },
    });
    expect(wrapper.find('[data-testid="icon-prop"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="suffix-prop"]').exists()).toBe(true);
  });

  it('icon-only button applies the icon-only size class', () => {
    const wrapper = mount(TButton, { slots: { icon: () => h('i', { 'data-testid': 'icon' }) } });
    expect(wrapper.classes()).toContain('layer-td1:size-8');
  });

  // --- tag / href / as / asChild ---

  it('renders tag="div" as a div element', () => {
    const wrapper = mount(TButton, { props: { tag: 'div' }, slots: { default: () => 'Div Button' } });
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders an anchor automatically when href is set', () => {
    const wrapper = mount(TButton, { props: { href: '/x' }, slots: { default: () => 'Link Button' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/x');
    expect(wrapper.attributes('type')).toBeUndefined();
  });

  it('does not forward href when rendered as a native button', () => {
    const wrapper = mount(TButton, {
      props: { tag: 'button', href: '/x' },
      slots: { default: () => 'Native Button' },
    });
    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.attributes('href')).toBeUndefined();
    expect(wrapper.attributes('type')).toBe('button');
  });

  it('tag wins over href, and explicit as wins over tag', () => {
    const tagWins = mount(TButton, { props: { tag: 'div', href: '/x' }, slots: { default: () => 'Div Wins' } });
    expect(tagWins.element.tagName).toBe('DIV');

    const asWins = mount(TButton, { props: { as: 'a', tag: 'div' }, slots: { default: () => 'As Wins' } });
    expect(asWins.element.tagName).toBe('A');
  });

  it('asChild wins over explicit as, tag and href', () => {
    const wrapper = mount(TButton, {
      props: { asChild: true, as: 'a', tag: 'div', href: '/x' },
      slots: { default: () => h('button', { type: 'button' }, 'Child Button') },
    });
    expect(wrapper.find('button').exists()).toBe(true);
    expect(wrapper.find('a').exists()).toBe(false);
  });

  it('non-native disabled element uses aria-disabled, tabindex=-1 and blocks clicks', async () => {
    const onClick = vi.fn();
    const wrapper = mount(TButton, {
      props: { href: '/x', disabled: true, onClick } as never,
      slots: { default: () => 'Disabled Link' },
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.attributes('disabled')).toBeUndefined();
    await wrapper.trigger('click');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('enabled non-native button still fires onClick', async () => {
    const onClick = vi.fn();
    const wrapper = mount(TButton, {
      props: { tag: 'div', onClick } as never,
      slots: { default: () => 'Clickable Div' },
    });
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('non-native disabled element blocks external click capture listeners', async () => {
    const onClickCapture = vi.fn();
    const wrapper = mount(TButton, {
      props: { href: '/x', disabled: true } as never,
      attrs: { onClickCapture },
      slots: { default: () => 'Disabled Link' },
    });
    await wrapper.trigger('click');
    expect(onClickCapture).not.toHaveBeenCalled();
  });

  it('forwards dynamically updated attrs to the root element', async () => {
    const attrsState = reactive<Record<string, string>>({});
    const Host = defineComponent({
      setup() {
        return () => h(TButton, attrsState, { default: () => 'Dynamic Button' });
      },
    });
    const wrapper = mount(Host);
    const button = wrapper.find('[data-slot="button"]');
    expect(button.attributes('title')).toBeUndefined();
    attrsState.title = 'hello';
    attrsState['data-x'] = '1';
    await nextTick();
    expect(button.attributes('title')).toBe('hello');
    expect(button.attributes('data-x')).toBe('1');
  });

  // --- ripple ---

  it('creates ripple container on pointerdown', () => {
    const wrapper = mount(TButton, { slots: { default: () => 'Ripple' } });
    dispatchPointerdown(wrapper.element);
    expect(wrapper.find('[data-slot="ripple"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="ripple-inner"]').exists()).toBe(true);
  });
});

describe('spinner', () => {
  it('renders status role with default label and data-slot=spinner', () => {
    const wrapper = mount(TSpinner);
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('Loading');
    expect(wrapper.attributes('data-slot')).toBe('spinner');
    expect(wrapper.find('[data-slot="spinner"]').exists()).toBe(true);
  });

  it('accepts a custom label', () => {
    const wrapper = mount(TSpinner, { props: { label: 'loading' } });
    expect(wrapper.attributes('aria-label')).toBe('loading');
  });
});
