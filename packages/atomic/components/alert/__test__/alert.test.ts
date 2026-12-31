import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import { Alert, AlertRoot, AlertTitle } from '../index';

const ACTIONS = '[data-slot="alert-actions"]';
const CONTENT = '[data-slot="alert-root"] > div';

const resizeCallbacks: ResizeObserverCallback[] = [];

class ResizeObserverStub {
  constructor(callback: ResizeObserverCallback) {
    resizeCallbacks.push(callback);
  }

  observe() {}

  unobserve() {}

  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;

function fireResize() {
  resizeCallbacks.forEach((callback) => callback([], {} as ResizeObserver));
}

function setWidth(element: Element | null, width: number) {
  if (!element) throw new Error('expected the element to be rendered');
  element.getBoundingClientRect = () =>
    ({
      width,
      height: 0,
      top: 0,
      left: 0,
      right: width,
      bottom: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect);
}

describe('alert', () => {
  beforeEach(() => {
    resizeCallbacks.length = 0;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders title, message and role=alert', () => {
    const wrapper = mount(Alert, { props: { title: 'Alert Title', message: 'Alert body' } });
    expect(wrapper.attributes('data-slot')).toBe('alert-root');
    expect(wrapper.attributes('role')).toBe('alert');
    expect(wrapper.find('[data-slot="alert-title"]').text()).toBe('Alert Title');
    expect(wrapper.text()).toContain('Alert body');
  });

  it('does not render title block without title', () => {
    const wrapper = mount(Alert, { props: { message: 'No title here' } });
    expect(wrapper.find('[data-slot="alert-title"]').exists()).toBe(false);
  });

  it('applies theme classes', () => {
    const info = mount(Alert, { props: { message: 'info' } });
    expect(info.classes()).toContain('layer-td:bg-brand-focus');

    const error = mount(Alert, { props: { message: 'error', theme: 'error' } });
    expect(error.classes()).toContain('layer-td:bg-error-focus');

    const success = mount(Alert, { props: { message: 'success', theme: 'success' } });
    expect(success.classes()).toContain('layer-td:bg-success-focus');

    const warning = mount(Alert, { props: { message: 'warning', theme: 'warning' } });
    expect(warning.classes()).toContain('layer-td:bg-warning-focus');
  });

  it('renders default icon, hides icon when false and supports custom icon', () => {
    const withIcon = mount(Alert, { props: { message: 'with icon' } });
    expect(withIcon.find('svg').exists()).toBe(true);

    const noIcon = mount(Alert, { props: { message: 'no icon', icon: false } });
    expect(noIcon.find('svg').exists()).toBe(false);

    const customIcon = mount(Alert, {
      props: { message: 'custom icon', icon: h('span', { class: 'custom-icon' }, '★') },
    });
    expect(customIcon.find('.custom-icon').exists()).toBe(true);
  });

  it('renders close button variants and triggers onClose', async () => {
    const onClose = vi.fn();
    const wrapper = mount(Alert, {
      props: { message: 'closeable', closeBtn: true, onClose },
    });
    const svgs = wrapper.findAll('svg');
    expect(svgs.length).toBeGreaterThanOrEqual(2);
    await svgs[svgs.length - 1].trigger('click');
    expect(onClose).toHaveBeenCalledWith(expect.objectContaining({ e: expect.any(MouseEvent) }));

    const custom = mount(Alert, {
      props: {
        message: 'custom close',
        closeBtn: () => h('span', { class: 'custom-close' }, '关闭'),
      },
    });
    expect(custom.find('.custom-close').exists()).toBe(true);
  });

  it('applies closing class and hides after opacity transitionend', async () => {
    const onClose = vi.fn();
    const onClosed = vi.fn();
    const wrapper = mount(Alert, {
      props: { message: 'closing', closeBtn: true, onClose, onClosed },
    });

    const svgs = wrapper.findAll('svg');
    await svgs[svgs.length - 1].trigger('click');
    expect(wrapper.classes()).toContain('layer-td:opacity-0');
    expect(onClose).toHaveBeenCalledTimes(1);

    const event = new Event('transitionend');
    Object.defineProperty(event, 'propertyName', { value: 'opacity' });
    wrapper.element.dispatchEvent(event);
    await nextTick();
    expect(onClosed).toHaveBeenCalledTimes(1);
    expect(wrapper.find('[data-slot="alert-root"]').exists()).toBe(false);
  });

  it('renders operation region and folds it based on measured width', async () => {
    const wrapper = mount(Alert, {
      props: { message: '两个长按钮', operation: h('button', '重新加载配置') },
    });

    expect(wrapper.find(ACTIONS).attributes('data-placement')).toBe('end');
    expect(wrapper.find(ACTIONS).classes()).not.toContain('layer-td:pt-2');

    setWidth(wrapper.find('[data-td-alert-actions-content]').element, 240);
    setWidth(wrapper.find(CONTENT).element, 300);
    fireResize();
    await nextTick();
    expect(wrapper.find(ACTIONS).attributes('data-placement')).toBe('bottom');
    expect(wrapper.find(ACTIONS).classes()).toContain('layer-td:pt-2');

    setWidth(wrapper.find('[data-td-alert-actions-content]').element, 299);
    setWidth(wrapper.find(CONTENT).element, 900);
    fireResize();
    await nextTick();
    expect(wrapper.find(ACTIONS).attributes('data-placement')).toBe('end');
    expect(wrapper.find(ACTIONS).classes()).not.toContain('layer-td:pt-2');
  });

  it('renders no actions region without operation or slot', () => {
    const wrapper = mount(Alert, { props: { message: 'plain' } });
    expect(wrapper.find(ACTIONS).exists()).toBe(false);
  });

  it('collapses long message arrays and toggles expand text', async () => {
    const wrapper = mount(Alert, {
      props: { message: ['line 1', 'line 2', 'line 3'], maxLine: 1 },
    });
    const button = wrapper.find('button');
    expect(button.exists()).toBe(true);
    expect(button.text().trim()).toBe('展开更多');
    await button.trigger('click');
    expect(wrapper.find('button').text().trim()).toBe('收起');

    const noCollapse = mount(Alert, {
      props: { message: ['line 1', 'line 2'], maxLine: 2 },
    });
    expect(noCollapse.find('button').exists()).toBe(false);
  });

  it('renders custom default slot and sub-components standalone', () => {
    const slotted = mount(Alert, {
      slots: { default: () => h('span', { class: 'custom-slot' }, 'slot content') },
    });
    expect(slotted.find('.custom-slot').exists()).toBe(true);
    expect(slotted.text()).toContain('slot content');

    const root = mount(AlertRoot, {
      props: { theme: 'success' },
      slots: { default: () => h('span', 'content') },
    });
    expect(root.attributes('role')).toBe('alert');
    expect(root.classes()).toContain('layer-td:bg-success-focus');

    const title = mount(AlertTitle, { slots: { default: () => 'My Title' } });
    expect(title.text()).toBe('My Title');
  });
});
