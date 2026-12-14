import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { Icon, AppIcon as TIconApp } from 'tdesign-icons-vue-next';
import Link from '../link';

enableAutoUnmount(afterEach);

describe('Link', () => {
  describe('props', () => {
    it('content[string]', () => {
      const wrapper = mount(() => <Link content="foo" />);
      expect(wrapper.get('.t-link__content').text()).toBe('foo');
    });

    it('content[function]', () => {
      const wrapper = mount(() => <Link content={() => <span class="fn-content">函数内容</span>} />);
      expect(wrapper.get('.t-link__content .fn-content').text()).toBe('函数内容');
    });

    it('content[slot]', () => {
      const wrapper = mount(Link, { slots: { content: () => <span class="slot-content">具名内容</span> } });
      expect(wrapper.get('.t-link__content .slot-content').text()).toBe('具名内容');
    });

    it('default[string]', () => {
      // default prop 与默认插槽同名，此处验证 prop 传入通道
      const wrapper = mount(Link, { props: { default: '默认内容' } });
      expect(wrapper.get('.t-link__content').text()).toBe('默认内容');
    });

    it('default[function]', () => {
      const wrapper = mount(Link, { props: { default: () => <span class="default-content">函数默认内容</span> } });
      expect(wrapper.get('.t-link__content .default-content').text()).toBe('函数默认内容');
    });

    it('default[slot]', () => {
      const wrapper = mount(Link, { slots: { default: () => <span>插槽内容</span> } });
      expect(wrapper.get('.t-link__content').text()).toBe('插槽内容');
    });

    it('disabled[boolean]', async () => {
      // 解除禁用后点击真实 href 会触发 jsdom 导航，阻止默认行为避免污染测试输出
      const onClick = vi.fn((e: MouseEvent) => e.preventDefault());
      const wrapper = mount(Link, {
        props: { disabled: true, href: 'https://tdesign.tencent.com', onClick },
        slots: { default: () => '链接' },
      });
      expect(wrapper.classes()).toContain('t-link--disabled');
      // 禁用时不输出 href，并以 aria-disabled 标识
      expect(wrapper.attributes('href')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      await wrapper.trigger('click');
      expect(onClick).not.toHaveBeenCalled();

      await wrapper.setProps({ disabled: false });
      expect(wrapper.classes()).not.toContain('t-link--disabled');
      expect(wrapper.attributes('href')).toBe('https://tdesign.tencent.com');
      expect(wrapper.attributes('aria-disabled')).toBe('false');
      await wrapper.trigger('click');
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('hover[boolean]', async () => {
      const wrapper = mount(Link, { props: { hover: true }, slots: { default: () => '链接' } });
      expect(wrapper.classes()).toContain('t-link--hover');

      // 禁用状态下关闭点击反馈
      await wrapper.setProps({ disabled: true });
      expect(wrapper.classes()).not.toContain('t-link--hover');
    });

    it('href[string]', () => {
      const wrapper = mount(Link, {
        props: { href: 'https://tdesign.tencent.com', target: '_blank' },
        slots: { default: () => '链接' },
      });
      expect(wrapper.element.tagName.toLowerCase()).toBe('a');
      expect(wrapper.attributes('href')).toBe('https://tdesign.tencent.com');
      expect(wrapper.attributes('target')).toBe('_blank');

      // 未设置 href 时不输出 href 属性
      expect(mount(Link, { slots: { default: () => '链接' } }).attributes('href')).toBeUndefined();
    });

    it('prefixIcon[function]', () => {
      const wrapper = mount(Link, { props: { prefixIcon: () => <Icon /> } });
      expect(wrapper.get('.t-link__prefix-icon').findComponent(Icon).exists()).toBe(true);
    });

    it('prefixIcon[slot]', () => {
      const wrapper = mount(Link, { slots: { prefixIcon: () => <Icon /> } });
      expect(wrapper.get('.t-link__prefix-icon').findComponent(Icon).exists()).toBe(true);
    });

    it.each(['small', 'medium', 'large'] as const)('size[%s]', (size) => {
      const wrapper = mount(Link, { props: { size }, slots: { default: () => '链接' } });
      expect(wrapper.classes()).toContain(`t-link--${size}`);
    });

    it('suffixIcon[function]', () => {
      const wrapper = mount(Link, { props: { suffixIcon: () => <Icon /> } });
      expect(wrapper.get('.t-link__suffix-icon').findComponent(Icon).exists()).toBe(true);
    });

    it('suffixIcon[slot]', () => {
      const wrapper = mount(Link, { slots: { suffixIcon: () => <TIconApp /> } });
      expect(wrapper.get('.t-link__suffix-icon').findComponent(TIconApp).exists()).toBe(true);
    });

    it('target[string]', () => {
      const wrapper = mount(Link, {
        props: { href: 'https://tdesign.tencent.com', target: '_self' },
        slots: { default: () => '链接' },
      });
      // target 透传给原生 a 元素
      expect(wrapper.attributes('target')).toBe('_self');
    });

    it.each(['default', 'primary', 'danger', 'warning', 'success'] as const)('theme[%s]', (theme) => {
      const wrapper = mount(Link, { props: { theme }, slots: { default: () => '链接' } });
      expect(wrapper.classes()).toContain(`t-link--${theme}`);
    });

    it('underline[boolean]', async () => {
      const wrapper = mount(Link, { slots: { default: () => '链接' } });
      expect(wrapper.classes()).not.toContain('t-link--underline');
      await wrapper.setProps({ underline: true });
      expect(wrapper.classes()).toContain('t-link--underline');
    });
  });

  describe('events', () => {
    it('click', async () => {
      const onClick = vi.fn();
      const wrapper = mount(Link, { props: { onClick }, slots: { default: () => '链接' } });
      await wrapper.trigger('click');
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenCalledWith(expect.any(MouseEvent));
      expect(wrapper.emitted('click')).toHaveLength(1);
    });
  });
});
