import { mount } from '@vue/test-utils';
import type { ChatMessagesData } from '@tdesign/web-components-chat/chat-engine';
import { defineComponent, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { useChat, type UseChatReturn } from '../useChat';

const message = (id: string): ChatMessagesData => ({
  id,
  role: 'assistant',
  status: 'complete',
  content: [{ type: 'text', data: id }],
});

async function mountChat(initial?: number) {
  const limit = ref(initial);
  let chat: UseChatReturn;
  const wrapper = mount(
    defineComponent({
      setup() {
        chat = useChat({
          defaultMessages: ['a', 'b', 'c'].map(message),
          chatServiceConfig: { endpoint: '/chat' },
          get snapshotLimit() {
            return limit.value;
          },
        });
        return () => null;
      },
    }),
  );
  return vi.waitFor(() => {
    const engine = chat.chatEngine.value;
    if (!engine || !chat.messages.value.length) throw new Error('Waiting for initial messages');
    return { chat, engine, limit, wrapper };
  });
}

describe('useChat message snapshots', () => {
  it('limits snapshots while retaining engine history and the latest status', async () => {
    const { chat, engine, limit, wrapper } = await mountChat(2);
    try {
      const ids = () => chat.messages.value.map((item) => item.id);
      expect(ids()).toEqual(['b', 'c']);
      engine.setMessages([{ ...message('d'), status: 'streaming' }], 'append');
      await vi.waitFor(() => expect(ids()).toEqual(['c', 'd']));
      expect(chat.status.value).toBe('streaming');
      expect(engine.messages.map((item) => item.id)).toEqual(['a', 'b', 'c', 'd']);

      limit.value = 1;
      await nextTick();
      expect(ids()).toEqual(['d']);
      limit.value = undefined;
      await nextTick();
      expect(ids()).toEqual(['a', 'b', 'c', 'd']);
      engine.setMessages([], 'replace');
      await vi.waitFor(() => expect(ids()).toEqual([]));
      expect(chat.status.value).toBe('idle');
    } finally {
      wrapper.unmount();
    }
  });

  it('keeps activity data isolated across updates and expansion', async () => {
    const { chat, engine, limit, wrapper } = await mountChat(1);
    try {
      const activity = (title: string): ChatMessagesData => ({
        id: 'activity',
        role: 'assistant',
        content: [{ type: 'activity', data: { activityType: 'card', content: { title } } }],
      });
      engine.setMessages([message('first'), activity('one')], 'replace');
      await vi.waitFor(() => expect(chat.messages.value[0].id).toBe('activity'));
      const previous = chat.messages.value[0];
      expect(previous.content?.[0].data).not.toBe(engine.messages[1].content?.[0].data);
      engine.setMessages([message('first'), activity('two')], 'replace');
      await vi.waitFor(() => expect(chat.messages.value[0]).toMatchObject(activity('two')));
      expect(previous).toMatchObject(activity('one'));

      limit.value = 0;
      await nextTick();
      expect(chat.messages.value.map((item) => item.id)).toEqual(['first', 'activity']);
    } finally {
      wrapper.unmount();
    }
  });

  it('defaults to all messages and keeps snapshots separate from engine data', async () => {
    const { chat, engine, wrapper } = await mountChat();
    try {
      expect(chat.messages.value.map((item) => item.id)).toEqual(['a', 'b', 'c']);
      chat.messages.value[0].id = 'local';
      expect(engine.messages[0].id).toBe('a');
    } finally {
      wrapper.unmount();
    }
  });
});
