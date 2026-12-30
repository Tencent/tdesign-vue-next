import { mount } from '@vue/test-utils';
import { computed, defineComponent, h, nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { createRegistryManager } from '../createRegistry';
import { useRegistrationListener } from '../useRegistrationListener';

describe.each([
  ['activity-registered', 'activityType'],
  ['toolcall-registered', 'name'],
])('useRegistrationListener for %s', (eventName, eventDetailKey) => {
  function setup() {
    const registry = createRegistryManager<{ key: string; component: () => string }>({
      getKey: (config) => config.key,
      eventName,
      eventDetailKey,
    });
    const register = (key: string) => registry.register({ key, component: () => key });
    register('ready');
    const wrapper = mount(
      defineComponent({
        props: { name: { type: String, required: true } },
        setup(props) {
          const { MemoizedComponent } = useRegistrationListener({
            componentKey: computed(() => props.name),
            eventName,
            eventDetailKey,
            getRenderFunction: registry.getRenderFunction,
          });
          return () => (MemoizedComponent.value ? h(MemoizedComponent.value) : 'waiting');
        },
      }),
      { props: { name: 'pending' } },
    );
    return { register, wrapper };
  }

  it('checks the new key immediately and ignores later events for the old key', async () => {
    const { wrapper, register } = setup();
    try {
      await wrapper.setProps({ name: 'ready' });
      expect(wrapper.text()).toBe('ready');
      await wrapper.setProps({ name: 'next' });
      register('pending');
      await nextTick();
      expect(wrapper.text()).toBe('waiting');
      register('next');
      await nextTick();
      expect(wrapper.text()).toBe('next');
    } finally {
      wrapper.unmount();
    }
  });

  it('releases pending listeners after registration and unmount', async () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const { wrapper, register } = setup();
    try {
      const first = add.mock.calls.find(([type]) => type === eventName)?.[1];
      expect(first).toBeDefined();
      register('pending');
      await nextTick();
      expect(wrapper.text()).toBe('pending');
      expect(remove).toHaveBeenCalledWith(eventName, first);

      await wrapper.setProps({ name: 'other' });
      const second = add.mock.calls.filter(([type]) => type === eventName)[1]?.[1];
      expect(second).toBeDefined();
      wrapper.unmount();
      expect(remove).toHaveBeenCalledWith(eventName, second);
    } finally {
      if (wrapper.exists()) wrapper.unmount();
      add.mockRestore();
      remove.mockRestore();
    }
  });
});
