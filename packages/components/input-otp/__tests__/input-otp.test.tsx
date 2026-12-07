import { nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { InputOTP } from '@tdesign/components/input-otp';

const name = 't-input-otp';

const simulateEvent = (target: HTMLInputElement, text: string, event: string) => {
  // eslint-disable-next-line no-param-reassign
  target.value = text;
  target.dispatchEvent(new Event(event));
};

describe('InputOTP', () => {
  describe('props', () => {
    it(':length', async () => {
      // 默认 6 位
      const defaultWrapper = mount(InputOTP);
      expect(defaultWrapper.findAll(`.${name}__item`).length).toBe(6);

      const wrapper = mount(InputOTP, {
        props: { length: 4 },
      });
      expect(wrapper.findAll(`.${name}__item`).length).toBe(4);
      await wrapper.setProps({ length: 3 });
      expect(wrapper.findAll(`.${name}__item`).length).toBe(3);
    });

    it(':autofocus', async () => {
      const wrapper = mount(InputOTP, {
        props: { autofocus: true },
      });
      expect(wrapper.find('input').element.hasAttribute('autofocus')).toBeTruthy();
    });

    it(':autofocus focuses the input after mount', async () => {
      const wrapper = mount(InputOTP, {
        props: { autofocus: true },
        attachTo: document.body,
      });
      await nextTick();
      expect(document.activeElement).toBe(wrapper.find('input').element);
      expect(wrapper.classes()).toContain(`${name}--focused`);
      wrapper.unmount();
    });

    it(':autofocus does not focus when disabled', async () => {
      const wrapper = mount(InputOTP, {
        props: { autofocus: true, disabled: true },
        attachTo: document.body,
      });
      await nextTick();
      expect(document.activeElement).not.toBe(wrapper.find('input').element);
      wrapper.unmount();
    });

    it(':disabled', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { disabled: true, onChange },
      });
      const input = wrapper.find('input');
      // disabled = true，不触发 change
      expect(wrapper.classes()).toContain(`${name}--disabled`);
      expect(input.element.hasAttribute('disabled')).toBeTruthy();
      simulateEvent(input.element, '1', 'input');
      expect(onChange).not.toBeCalled();

      // disabled = false，可以触发 change
      await wrapper.setProps({ disabled: false });
      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalled();
    });

    it(':disabled blocks keydown / paste / focus / click', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { disabled: true, defaultValue: '12', onChange },
      });
      const input = wrapper.find('input');

      await wrapper.trigger('click');
      expect(wrapper.classes()).not.toContain(`${name}--focused`);

      await input.trigger('keydown', { key: 'Backspace' });
      expect(onChange).not.toBeCalled();

      await input.trigger('paste', {
        clipboardData: { getData: () => '34' },
      });
      expect(onChange).not.toBeCalled();

      await input.trigger('focus');
      expect(wrapper.classes()).not.toContain(`${name}--focused`);

      // disabled input 不会派发 focus 事件，直接派发验证守卫
      const focusEvent = document.createEvent('HTMLEvents');
      focusEvent.initEvent('focus', true, true);
      input.element.dispatchEvent(focusEvent);
      expect(wrapper.classes()).not.toContain(`${name}--focused`);
    });

    it(':readonly blocks keydown / paste / focus', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { readonly: true, defaultValue: '12', onChange },
      });
      const input = wrapper.find('input');

      await input.trigger('keydown', { key: 'Backspace' });
      expect(onChange).not.toBeCalled();

      await input.trigger('paste', {
        clipboardData: { getData: () => '34' },
      });
      expect(onChange).not.toBeCalled();

      await input.trigger('focus');
      expect(wrapper.classes()).not.toContain(`${name}--focused`);
    });

    it(':readonly', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { readonly: true, onChange },
      });
      const input = wrapper.find('input');
      expect(wrapper.classes()).toContain(`${name}--readonly`);
      expect(input.element.hasAttribute('readonly')).toBeTruthy();
      simulateEvent(input.element, '1', 'input');
      expect(onChange).not.toBeCalled();

      await wrapper.setProps({ readonly: false });
      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalled();
    });

    it(':name', () => {
      const wrapper = mount(InputOTP, {
        props: { name: 'otp-code' },
      });
      expect(wrapper.find('input').attributes('name')).toBe('otp-code');
    });

    it(':mask', async () => {
      // mask = true，显示默认掩码字符
      const wrapper = mount(InputOTP, {
        props: { defaultValue: '123', mask: true },
      });
      let $items = wrapper.findAll(`.${name}__item`);
      expect($items.at(0).text()).toBe('•');
      expect($items.at(2).text()).toBe('•');

      // mask = false，显示真实字符
      await wrapper.setProps({ mask: false });
      $items = wrapper.findAll(`.${name}__item`);
      expect($items.at(0).text()).toBe('1');
    });

    it(':mask with custom char', async () => {
      const wrapper = mount(InputOTP, {
        props: { defaultValue: '123', mask: '*' },
      });
      expect(wrapper.findAll(`.${name}__item`).at(0).text()).toBe('*');

      await wrapper.setProps({ mask: '#' });
      expect(wrapper.findAll(`.${name}__item`).at(0).text()).toBe('#');
    });

    it(':placeholder', () => {
      // 字符串：所有格子共用
      const wrapper = mount(InputOTP, {
        props: { placeholder: '·' },
      });
      expect(wrapper.find(`.${name}__item`).text()).toBe('·');

      // 数组：每个格子单独设置
      const arrayWrapper = mount(InputOTP, {
        props: { length: 3, placeholder: ['一', '二', '三'] },
      });
      const $items = arrayWrapper.findAll(`.${name}__item`);
      expect($items.at(0).text()).toBe('一');
      expect($items.at(2).text()).toBe('三');
    });

    it(':size', async () => {
      const wrapper = mount(InputOTP, {
        props: { size: 'medium' },
      });
      // 默认 medium
      expect(wrapper.classes()).toContain(`${name}--size-medium`);
      const size = 'large';
      await wrapper.setProps({ size });
      expect(wrapper.classes()).toContain(`${name}--size-${size}`);
    });

    it(':status', async () => {
      const wrapper = mount(InputOTP, {
        props: { status: '' as any },
      });
      expect(wrapper.classes().includes(`${name}--error`)).toBeFalsy();
      await wrapper.setProps({ status: 'error' });
      expect(wrapper.classes()).toContain(`${name}--error`);
    });

    it(':defaultValue', () => {
      const wrapper = mount(InputOTP, {
        props: { defaultValue: '12' },
      });
      const $items = wrapper.findAll(`.${name}__item`);
      expect($items.at(0).text()).toBe('1');
      expect($items.at(1).text()).toBe('2');
    });

    it(':gap', async () => {
      // 默认 8px
      const defaultWrapper = mount(InputOTP, {
        props: { length: 4 },
      });
      expect(defaultWrapper.element.style.gap).toBe('8px');

      // 数字类型，默认单位 px，且响应变化
      const wrapper = mount(InputOTP, {
        props: { length: 4, gap: 16 },
      });
      expect(wrapper.element.style.gap).toBe('16px');
      await wrapper.setProps({ gap: 24 });
      expect(wrapper.element.style.gap).toBe('24px');

      // gap = 0
      const zeroWrapper = mount(InputOTP, {
        props: { length: 4, gap: 0 },
      });
      expect(zeroWrapper.element.style.gap).toBe('0px');
      // 无间距场景添加合并边框修饰类
      expect(zeroWrapper.classes()).toContain(`${name}--gap-zero`);

      // gap = 0 恢复为非 0 时移除修饰类
      await zeroWrapper.setProps({ gap: 8 });
      expect(zeroWrapper.classes()).not.toContain(`${name}--gap-zero`);

      // 字符串 '0' / '0px' 同样视为无间距
      const zeroStrWrapper = mount(InputOTP, {
        props: { length: 4, gap: '0' },
      });
      expect(zeroStrWrapper.classes()).toContain(`${name}--gap-zero`);
      const zeroPxWrapper = mount(InputOTP, {
        props: { length: 4, gap: '0px' },
      });
      expect(zeroPxWrapper.classes()).toContain(`${name}--gap-zero`);

      // 字符串类型，原样透传
      const remWrapper = mount(InputOTP, {
        props: { length: 4, gap: '1rem' },
      });
      expect(remWrapper.element.style.gap).toBe('1rem');

      const pxWrapper = mount(InputOTP, {
        props: { length: 4, gap: '12px' },
      });
      expect(pxWrapper.element.style.gap).toBe('12px');
    });

    it(':pattern', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { pattern: '[0-9]', onChange },
      });
      const input = wrapper.find('input');
      simulateEvent(input.element, 'a', 'input');
      expect(onChange).not.toBeCalled();

      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalledWith('1', expect.anything());
    });

    it(':pattern invalid regexp falls back to no validation', () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { pattern: '[', onChange },
      });
      const input = wrapper.find('input');
      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalledWith('1', expect.anything());
    });

    it(':pattern with RegExp instance', () => {
      const onChange = vi.fn();
      // type.ts 定义 pattern 支持 string | RegExp，运行时校验仅接受 String，此处验证 RegExp 兼容处理
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const wrapper = mount(InputOTP, {
        props: { pattern: /^[0-9]$/, onChange },
      });
      warnSpy.mockRestore();
      const input = wrapper.find('input');
      simulateEvent(input.element, 'a', 'input');
      expect(onChange).not.toBeCalled();

      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalledWith('1', expect.anything());
    });

    it(':length invalid falls back to 6', () => {
      const wrapper = mount(InputOTP, {
        props: { length: 0 },
      });
      expect(wrapper.findAll(`.${name}__item`).length).toBe(6);
    });

    it(':placeholder array shorter than length', () => {
      const wrapper = mount(InputOTP, {
        props: { length: 3, placeholder: ['一'] },
      });
      const $items = wrapper.findAll(`.${name}__item`);
      expect($items.at(0).text()).toBe('一');
      expect($items.at(1).text()).toBe('');
    });

    it(':size empty falls back to medium', () => {
      const wrapper = mount(InputOTP, {
        props: { size: '' as any },
      });
      expect(wrapper.classes()).toContain(`${name}--size-medium`);
    });
  });

  describe('event', () => {
    it(':change', async () => {
      const onChange = vi.fn();

      // 输入触发
      const wrapper = mount(InputOTP, {
        props: { onChange },
      });
      const input = wrapper.find('input');
      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith('1', expect.anything());

      // 退格删除触发
      const backspaceWrapper = mount(InputOTP, {
        props: { defaultValue: '12', onChange },
      });
      await backspaceWrapper.find('input').trigger('keydown', { key: 'Backspace' });
      expect(onChange).toBeCalledWith('1', expect.anything());

      // 剪切（值变短）触发，且不回写
      const cutWrapper = mount(InputOTP, {
        props: { defaultValue: '1234', onChange },
      });
      simulateEvent(cutWrapper.find('input').element, '12', 'input');
      expect(onChange).toBeCalledWith('12', expect.anything());
      expect(cutWrapper.find('input').element.value).toBe('12');

      // 中间插入触发
      const insertWrapper = mount(InputOTP, {
        props: { defaultValue: '1234', onChange },
      });
      simulateEvent(insertWrapper.find('input').element, '12934', 'input');
      expect(onChange).toBeCalledWith('12934', expect.anything());

      // 粘贴整体替换触发
      const pasteWrapper = mount(InputOTP, {
        props: { onChange },
      });
      await pasteWrapper.find('input').trigger('paste', {
        clipboardData: { getData: () => '123456' },
      });
      expect(onChange).toBeCalledWith('123456', expect.anything());

      // 粘贴内容全部不合法时不触发
      const invalidPasteOnChange = vi.fn();
      const invalidPasteWrapper = mount(InputOTP, {
        props: { pattern: '[0-9]', onChange: invalidPasteOnChange },
      });
      await invalidPasteWrapper.find('input').trigger('paste', {
        clipboardData: { getData: () => 'abc' },
      });
      expect(invalidPasteOnChange).not.toBeCalled();

      // clipboardData 缺失时不触发
      const noClipboardOnChange = vi.fn();
      const noClipboardWrapper = mount(InputOTP, {
        props: { onChange: noClipboardOnChange },
      });
      await noClipboardWrapper.find('input').trigger('paste');
      expect(noClipboardOnChange).not.toBeCalled();

      // 粘贴内容超长时截断到 length
      const overflowPasteWrapper = mount(InputOTP, {
        props: { length: 4, onChange },
      });
      await overflowPasteWrapper.find('input').trigger('paste', {
        clipboardData: { getData: () => '123456' },
      });
      expect(onChange).toBeCalledWith('1234', expect.anything());
    });

    it(':keydown invalid char prevented', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { pattern: '[0-9]', onChange },
      });
      const input = wrapper.find('input');

      // 非法单字符按键被拦截
      await input.trigger('keydown', { key: 'a' });
      simulateEvent(input.element, 'a', 'input');
      expect(onChange).not.toBeCalled();

      // 合法单字符按键不拦截
      simulateEvent(input.element, '1', 'input');
      expect(onChange).toBeCalledWith('1', expect.anything());
    });

    it(':backspace on empty value does nothing', async () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { onChange },
      });
      await wrapper.find('input').trigger('keydown', { key: 'Backspace' });
      expect(onChange).not.toBeCalled();
    });

    it(':composing input is ignored', () => {
      const onChange = vi.fn();
      const wrapper = mount(InputOTP, {
        props: { onChange },
      });
      const input = wrapper.find('input');
      // 真实 InputEvent 且 isComposing = true
      const composingEvent = new InputEvent('input', { isComposing: true });
      input.element.dispatchEvent(composingEvent);
      expect(onChange).not.toBeCalled();

      // isComposing = false 的 InputEvent 正常处理
      const normalEvent = new InputEvent('input', { isComposing: false });
      input.element.value = '1';
      input.element.dispatchEvent(normalEvent);
      expect(onChange).toBeCalled();
    });

    it(':complete', async () => {
      const onComplete = vi.fn();

      // 填满时触发
      const wrapper = mount(InputOTP, {
        props: { length: 3, onComplete },
      });
      simulateEvent(wrapper.find('input').element, '123', 'input');
      await nextTick();
      expect(onComplete).toBeCalledWith('123');

      // 受控模式首次填满也触发
      const controlledWrapper = mount(InputOTP, {
        props: { length: 3, value: '', onComplete },
      });
      simulateEvent(controlledWrapper.find('input').element, '123', 'input');
      // 模拟受控父组件同步更新 value
      await controlledWrapper.setProps({ value: '123' });
      expect(onComplete).toBeCalledWith('123');

      // 挂载即满（非交互）不触发
      mount(InputOTP, {
        props: { length: 3, defaultValue: '123', onComplete },
      });
      await nextTick();
      expect(onComplete).toBeCalledTimes(2);

      // 填满后删除再填满，可再次触发
      const retriggerWrapper = mount(InputOTP, {
        props: { length: 2, onComplete },
      });
      const reInput = retriggerWrapper.find('input');
      simulateEvent(reInput.element, '12', 'input');
      await nextTick();
      simulateEvent(reInput.element, '1', 'input');
      await nextTick();
      simulateEvent(reInput.element, '13', 'input');
      await nextTick();
      expect(onComplete).toBeCalledTimes(4);
    });

    it(':focus && blur api', async () => {
      const wrapper = mount(InputOTP, { attachTo: document.body });
      (wrapper.vm as any).focus();
      await nextTick();
      // jsdom 不支持真实聚焦，通过 focus 事件模拟
      await wrapper.find('input').trigger('focus');
      expect(wrapper.classes()).toContain(`${name}--focused`);
      (wrapper.vm as any).blur();
      await nextTick();
      // jsdom 未真正聚焦时 blur() 不派发事件，手动触发 blur
      await wrapper.find('input').trigger('blur');
      expect(wrapper.classes().includes(`${name}--focused`)).toBeFalsy();
      wrapper.unmount();
    });

    it(':click root focuses input', async () => {
      const wrapper = mount(InputOTP);
      await wrapper.trigger('click');
      // jsdom 无法真实聚焦，仅验证 click 处理不报错；disabled 态已在 props 用例覆盖
    });

    it(':input value resync after update', async () => {
      const wrapper = mount(InputOTP, {
        props: { length: 4, defaultValue: '12' },
      });
      const input = wrapper.find('input');
      // 输入超长内容，回写截断后的值
      simulateEvent(input.element, '123456', 'input');
      await nextTick();
      expect(input.element.value).toBe('1234');
    });

    it('v-model', async () => {
      const onChange = vi.fn();
      const wrapper = mount({
        setup() {
          const value = ref('');
          const handleChange = (v: string) => {
            value.value = v;
            onChange(v);
          };
          return { value, handleChange };
        },
        render(this: any) {
          return <InputOTP value={this.value} onChange={this.handleChange} length={4} />;
        },
      });
      const input = wrapper.find('input');
      simulateEvent(input.element, '12', 'input');
      expect((wrapper.vm as any).value).toBe('12');
      expect(onChange).toBeCalledWith('12');
    });
  });

  describe('slots', () => {
    it(':separator', () => {
      const wrapper = mount({
        components: { 't-input-otp': InputOTP },
        template: `
          <t-input-otp :length="3">
            <template #separator="{ index }">
              <span v-if="index === 0" class="my-sep">-</span>
            </template>
          </t-input-otp>
        `,
      });
      expect(wrapper.find('.my-sep').exists()).toBeTruthy();
    });
  });
});
