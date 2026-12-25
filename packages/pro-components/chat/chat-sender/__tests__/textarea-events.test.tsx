import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import ChatSender from '../chat-sender';

vi.mock('../../attachments', () => ({ default: { render: (): null => null } }));

describe('ChatSender', () => {
  describe('scenarios', () => {
    describe('textarea event forwarding', () => {
      // Issue: https://github.com/Tencent/tdesign-vue-next/issues/6583
      it('forwards textarea handlers and still sends the message on Enter', async () => {
        const onKeydown = vi.fn();
        const onFocus = vi.fn();
        const onBlur = vi.fn();
        const wrapper = mount(ChatSender, {
          props: { defaultValue: 'hello', textareaProps: { onKeydown, onFocus, onBlur } },
        });
        const textarea = wrapper.get('textarea');

        await textarea.trigger('focus');
        await textarea.trigger('keydown', { key: 'a' });
        await textarea.trigger('keydown', { key: 'Enter' });
        await textarea.trigger('blur');

        expect(onFocus).toHaveBeenCalledExactlyOnceWith('hello', { e: expect.any(FocusEvent) });
        expect(onKeydown).toHaveBeenCalledTimes(2);
        expect(onKeydown).toHaveBeenNthCalledWith(1, 'hello', { e: expect.objectContaining({ key: 'a' }) });
        expect(onKeydown).toHaveBeenNthCalledWith(2, 'hello', { e: expect.objectContaining({ key: 'Enter' }) });
        expect(onBlur).toHaveBeenCalledExactlyOnceWith('hello', { e: expect.any(FocusEvent) });
        expect(wrapper.emitted('focus')).toHaveLength(1);
        expect(wrapper.emitted('send')).toEqual([['hello', { e: expect.any(KeyboardEvent) }]]);
        expect(wrapper.emitted('blur')).toHaveLength(1);
        wrapper.unmount();
      });
    });
  });
});
