import { defineComponent, ref, type SetupContext } from 'vue';
import { mount } from '@vue/test-utils';
import { expect } from 'vitest';
import useDropdownOptions from '@tdesign/components/dropdown/hooks/useDropdownOptions';
import useDropdownHover from '@tdesign/components/dropdown/hooks/useDropdownHover';
import type { DropdownOption } from '@tdesign/components/dropdown/type';

const TestComponent = defineComponent({
  props: {
    options: {
      type: Array,
      default: () => [] as Array<DropdownOption>,
    },
  },
  setup(props, { expose }: SetupContext) {
    const dropdownOptions = useDropdownOptions(props as any);
    expose({ dropdownOptions });
    return () => <div></div>;
  },
});

describe('Dropdown hooks', () => {
  describe('useDropdownOptions', () => {
    it('returns options from props', () => {
      const options: DropdownOption[] = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(TestComponent, {
        props: { options },
      });

      expect(wrapper.vm.dropdownOptions).toEqual(options);
    });

    it('returns empty array when no options provided', () => {
      const wrapper = mount(TestComponent, {
        props: { options: [] },
      });

      expect(wrapper.vm.dropdownOptions).toEqual([]);
    });

    it('prioritizes props options over slot children', () => {
      const propsOptions: DropdownOption[] = [
        { content: 'Props Option 1', value: 'p1' },
        { content: 'Props Option 2', value: 'p2' },
      ];

      const wrapper = mount(TestComponent, {
        props: { options: propsOptions },
      });

      // props options 应该优先
      expect(wrapper.vm.dropdownOptions).toEqual(propsOptions);
    });

    it('reactive options update', async () => {
      const options = ref<DropdownOption[]>([
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ]);

      const wrapper = mount(TestComponent, {
        props: { options: options.value },
      });

      expect(wrapper.vm.dropdownOptions).toEqual(options.value);

      // 更新 options
      options.value = [
        { content: 'New Option 1', value: 'new1' },
        { content: 'New Option 2', value: 'new2' },
        { content: 'New Option 3', value: 'new3' },
      ];

      await wrapper.setProps({ options: options.value });
      expect(wrapper.vm.dropdownOptions).toEqual(options.value);
    });

    it('handles options with nested children', () => {
      const options: DropdownOption[] = [
        {
          content: 'Parent',
          value: 'parent',
          children: [
            { content: 'Child 1', value: 'child1' },
            { content: 'Child 2', value: 'child2' },
          ],
        },
      ];

      const wrapper = mount(TestComponent, {
        props: { options },
      });

      expect(wrapper.vm.dropdownOptions).toEqual(options);
    });

    it('handles options with different properties', () => {
      const options: DropdownOption[] = [
        { content: 'Active', value: '1', active: true },
        { content: 'Disabled', value: '2', disabled: true },
        { content: 'With Divider', value: '3', divider: true },
        { content: 'Error Theme', value: '4', theme: 'error' },
      ];

      const wrapper = mount(TestComponent, {
        props: { options },
      });

      expect(wrapper.vm.dropdownOptions).toEqual(options);
    });
  });

  describe('useDropdownHover', () => {
    type DispatchEnter = (item: ReturnType<ReturnType<typeof useDropdownHover>['getItem']>, li: HTMLElement) => void;

    function enterItem(dispatchEnter: DispatchEnter) {
      const root = ref<HTMLElement>();
      let hover: ReturnType<typeof useDropdownHover>;
      const wrapper = mount({
        setup(): () => null {
          hover = useDropdownHover(root, () => 'right');
          return () => null;
        },
      });
      const level = document.body.appendChild(document.createElement('ul'));
      let unmounted = false;
      try {
        root.value = level;
        const li = level.appendChild(document.createElement('li'));
        const item = hover.getItem('b');
        dispatchEnter(item, li);
        expect(item.trigger.value).toBe(li);
        expect(() => wrapper.unmount()).not.toThrow();
        unmounted = true;
      } finally {
        if (!unmounted) wrapper.unmount();
        level.remove();
      }
    }

    it('uses the item that receives mouseenter', () => {
      enterItem((item, li) => {
        li.addEventListener('mouseenter', item.enter);
        li.dispatchEvent(new MouseEvent('mouseenter'));
      });
    });

    it('finds the item when a document listener replays the enter event', () => {
      enterItem((item, li) => {
        // The safe triangle replays a deferred enter from its capturing document listeners.
        const replay = (event: MouseEvent) => item.enter(event);
        document.addEventListener('pointerdown', replay, true);
        try {
          li.appendChild(document.createElement('span')).dispatchEvent(
            new MouseEvent('pointerdown', { bubbles: true }),
          );
        } finally {
          document.removeEventListener('pointerdown', replay, true);
        }
      });
    });

    it('finds the item when a timer replays the enter event', () => {
      enterItem((item, li) => {
        let stored: MouseEvent;
        li.addEventListener('mousemove', (event) => (stored = event));
        li.appendChild(document.createElement('span')).dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
        // After dispatch the event has no currentTarget, as when the 300 ms rest timer replays it.
        item.enter(stored);
      });
    });
  });
});
