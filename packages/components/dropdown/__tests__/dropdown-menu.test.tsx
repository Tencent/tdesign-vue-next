import { mount } from '@vue/test-utils';
import { expect, vi } from 'vitest';
import { DropdownMenu } from '@tdesign/components';
import DropdownProps from '@tdesign/components/dropdown/props';
import { DropdownOption } from '@tdesign/components/dropdown/type';
import { ChevronRightIcon } from 'tdesign-icons-vue-next';

describe('DropdownMenu', () => {
  // 在每个测试后清理 DOM
  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('props', () => {
    it(':direction[string]', () => {
      const tempWrapper = mount(DropdownMenu, {
        props: { options: [{ content: 'Test', value: '1' }] },
        attachTo: document.body,
      });
      const validator = (tempWrapper.vm.$options.props as typeof DropdownProps)?.direction.validator;
      tempWrapper.unmount();
      expect(validator(undefined)).toBe(true);
      expect(validator(null)).toBe(true);
      expect(validator('left')).toBe(true);
      expect(validator('right')).toBe(true);
      // @ts-expect-error
      expect(validator('other')).toBe(false);

      const options = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          direction: 'right',
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__menu--right').exists()).toBe(true);

      wrapper.unmount();

      const wrapperLeft = mount(DropdownMenu, {
        props: {
          options,
          direction: 'left',
        },
        attachTo: document.body,
      });

      expect(wrapperLeft.find('.t-dropdown__menu--left').exists()).toBe(true);
      wrapperLeft.unmount();
    });

    it(':maxColumnWidth[string/number]', () => {
      const options = [{ content: 'Option 1', value: '1' }];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          maxColumnWidth: 200,
        },
        attachTo: document.body,
      });

      expect(wrapper.props('maxColumnWidth')).toBe(200);

      wrapper.unmount();

      const wrapperString = mount(DropdownMenu, {
        props: {
          options,
          maxColumnWidth: '300px',
        },
        attachTo: document.body,
      });

      expect(wrapperString.props('maxColumnWidth')).toBe('300px');
      wrapperString.unmount();
    });

    it(':maxHeight[number]', () => {
      const options = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          maxHeight: 400,
        },
        attachTo: document.body,
      });

      expect(wrapper.props('maxHeight')).toBe(400);
      const element = wrapper.element as HTMLElement;
      expect(element.style.maxHeight).toBe('400px');
      wrapper.unmount();
    });

    it(':minColumnWidth[string/number]', () => {
      const options = [{ content: 'Option 1', value: '1' }];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          minColumnWidth: 50,
        },
        attachTo: document.body,
      });

      expect(wrapper.props('minColumnWidth')).toBe(50);

      wrapper.unmount();

      const wrapperString = mount(DropdownMenu, {
        props: {
          options,
          minColumnWidth: '100px',
        },
        attachTo: document.body,
      });

      expect(wrapperString.props('minColumnWidth')).toBe('100px');
      wrapperString.unmount();
    });

    it(':options[array]', () => {
      const options = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
        { content: 'Option 3', value: '3' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.findAll('.t-dropdown__item').length).toBe(3);
      wrapper.unmount();
    });
  });

  describe('render', () => {
    it('renders correctly with options', () => {
      const options = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__menu').exists()).toBe(true);
      expect(wrapper.findAll('.t-dropdown__item').length).toBe(2);
      wrapper.unmount();
    });

    it('renders with slot children', () => {
      const wrapper = mount(DropdownMenu, {
        props: {
          options: [{ content: 'Option 1', value: '1' }],
        },
        attachTo: document.body,
      });

      expect(wrapper.exists()).toBe(true);
      wrapper.unmount();
    });

    it('renders empty menu when no options', () => {
      // 修复后，DropdownMenu 在没有选项时不会崩溃
      const wrapper = mount(DropdownMenu, {
        props: {
          options: [],
        },
        attachTo: document.body,
      });

      expect(wrapper.exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__menu').exists()).toBe(true);
      expect(wrapper.findAll('.t-dropdown__item').length).toBe(0);
      wrapper.unmount();
    });
  });

  describe('nested menu', () => {
    it('renders nested menu with children', () => {
      const options = [
        {
          content: 'Parent 1',
          value: 'parent1',
          children: [
            { content: 'Child 1-1', value: 'child1-1' },
            { content: 'Child 1-2', value: 'child1-2' },
          ],
        },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.exists()).toBe(true);
      // 父级菜单项应该有 suffix 类
      expect(wrapper.find('.t-dropdown__item--suffix').exists()).toBe(true);
      // 应该有 ChevronRightIcon
      expect(wrapper.findComponent(ChevronRightIcon).exists()).toBe(true);
      wrapper.unmount();
    });

    it('renders nested menu with correct direction', () => {
      const options = [
        {
          content: 'Parent',
          value: 'parent',
          children: [{ content: 'Child', value: 'child' }],
        },
      ];

      const wrapperRight = mount(DropdownMenu, {
        props: {
          options,
          direction: 'right',
        },
        attachTo: document.body,
      });

      expect(wrapperRight.find('.t-dropdown__submenu-wrapper--right').exists()).toBe(true);

      wrapperRight.unmount();

      const wrapperLeft = mount(DropdownMenu, {
        props: {
          options,
          direction: 'left',
        },
        attachTo: document.body,
      });

      expect(wrapperLeft.find('.t-dropdown__submenu-wrapper--left').exists()).toBe(true);
      wrapperLeft.unmount();
    });

    it('renders multi-level nested menu', () => {
      const options = [
        {
          content: 'Level 1',
          value: 'level1',
          children: [
            {
              content: 'Level 2',
              value: 'level2',
              children: [{ content: 'Level 3', value: 'level3' }],
            },
          ],
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__submenu').exists()).toBe(true);
      wrapper.unmount();
    });
  });

  describe('events', () => {
    it(':onClick', async () => {
      const onClick = vi.fn();
      const options = [
        { content: 'Option 1', value: '1' },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          onClick,
        },
        attachTo: document.body,
      });

      const firstItem = wrapper.findAll('.t-dropdown__item')[0];
      await firstItem.trigger('click');

      expect(onClick).toHaveBeenCalled();
      expect(onClick.mock.calls[0][0]).toMatchObject({ value: '1' });
      wrapper.unmount();
    });

    it(':onClick with nested menu', async () => {
      const onClick = vi.fn();
      const options = [
        {
          content: 'Parent',
          value: 'parent',
          children: [{ content: 'Child', value: 'child' }],
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          onClick,
        },
        attachTo: document.body,
      });

      // 点击父级菜单项不应该触发 onClick（因为它有 children）
      const parentItem = wrapper.find('.t-dropdown__item--suffix');
      await parentItem.trigger('click');

      // 父级菜单项不应该触发 onClick
      expect(onClick).not.toHaveBeenCalled();
      wrapper.unmount();
    });

    it(':onClick with disabled item', async () => {
      const onClick = vi.fn();
      const options = [
        { content: 'Option 1', value: '1', disabled: true },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          onClick,
        },
        attachTo: document.body,
      });

      const disabledItem = wrapper.findAll('.t-dropdown__item')[0];
      await disabledItem.trigger('click');

      // 禁用的选项不应该触发 onClick
      expect(onClick).not.toHaveBeenCalled();
      wrapper.unmount();
    });

    it('option onClick has higher priority', async () => {
      const menuOnClick = vi.fn();
      const optionOnClick = vi.fn();
      const options = [
        { content: 'Option 1', value: '1', onClick: optionOnClick },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          onClick: menuOnClick,
        },
        attachTo: document.body,
      });

      const firstItem = wrapper.findAll('.t-dropdown__item')[0];
      await firstItem.trigger('click');

      // 两个回调都应该被调用
      expect(optionOnClick).toHaveBeenCalled();
      expect(menuOnClick).toHaveBeenCalled();
      wrapper.unmount();
    });
  });

  describe('divider', () => {
    it('renders divider after option', () => {
      const options = [
        { content: 'Option 1', value: '1', divider: true },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.findComponent({ name: 'TDivider' }).exists()).toBe(true);
      wrapper.unmount();
    });

    it('renders multiple dividers', () => {
      const options = [
        { content: 'Option 1', value: '1', divider: true },
        { content: 'Option 2', value: '2', divider: true },
        { content: 'Option 3', value: '3' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.findAllComponents({ name: 'TDivider' }).length).toBe(2);
      wrapper.unmount();
    });
  });

  describe('theme', () => {
    it('renders options with different themes', () => {
      const options: Array<DropdownOption> = [
        { content: 'Default', value: '1', theme: 'default' },
        { content: 'Success', value: '2', theme: 'success' },
        { content: 'Warning', value: '3', theme: 'warning' },
        { content: 'Error', value: '4', theme: 'error' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__item--theme-default').exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__item--theme-success').exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__item--theme-warning').exists()).toBe(true);
      expect(wrapper.find('.t-dropdown__item--theme-error').exists()).toBe(true);
      wrapper.unmount();
    });
  });

  describe('active state', () => {
    it('renders active option', () => {
      const options = [
        { content: 'Option 1', value: '1', active: true },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__item--active').exists()).toBe(true);
      wrapper.unmount();
    });

    it('renders multiple active options', () => {
      const options = [
        { content: 'Option 1', value: '1', active: true },
        { content: 'Option 2', value: '2', active: true },
        { content: 'Option 3', value: '3' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.findAll('.t-dropdown__item--active').length).toBe(2);
      wrapper.unmount();
    });
  });

  describe('disabled state', () => {
    it('renders disabled option', () => {
      const options = [
        { content: 'Option 1', value: '1', disabled: true },
        { content: 'Option 2', value: '2' },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__item--disabled').exists()).toBe(true);
      wrapper.unmount();
    });

    it('renders disabled nested menu', () => {
      const options = [
        {
          content: 'Parent',
          value: 'parent',
          disabled: true,
          children: [{ content: 'Child', value: 'child' }],
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__submenu--disabled').exists()).toBe(true);
      wrapper.unmount();
    });
  });

  describe('prefixIcon', () => {
    it('renders option with prefixIcon', () => {
      const options = [
        {
          content: 'Option 1',
          value: '1',
          prefixIcon: () => <span class="custom-icon">Icon</span>,
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.t-dropdown__item-icon').exists()).toBe(true);
      expect(wrapper.find('.custom-icon').exists()).toBe(true);
      wrapper.unmount();
    });
  });

  describe('scroll', () => {
    it('applies overflow class when content exceeds maxHeight', () => {
      const options = Array.from({ length: 20 }, (_, i) => ({
        content: `Option ${i + 1}`,
        value: `${i + 1}`,
      }));

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
          maxHeight: 200,
        },
        attachTo: document.body,
      });

      // 由于 JSDOM 的限制，可能无法准确测试 overflow 状态
      // 但我们可以验证 maxHeight 样式被正确应用
      const element = wrapper.element as HTMLElement;
      expect(element.style.maxHeight).toBe('200px');

      wrapper.unmount();
    });
  });

  describe('custom style and class', () => {
    it('applies custom style to option', () => {
      const options = [
        {
          content: 'Option 1',
          value: '1',
          style: { color: 'red', fontSize: '16px' },
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      const item = wrapper.find('.t-dropdown__item').element as HTMLElement;
      expect(item.style.color).toBe('red');
      expect(item.style.fontSize).toBe('16px');
      wrapper.unmount();
    });

    it('applies custom class to option', () => {
      const options = [
        {
          content: 'Option 1',
          value: '1',
          class: 'custom-option-class',
        },
      ];

      const wrapper = mount(DropdownMenu, {
        props: {
          options,
        },
        attachTo: document.body,
      });

      expect(wrapper.find('.custom-option-class').exists()).toBe(true);
      wrapper.unmount();
    });
  });
  describe('scenarios', () => {
    describe('safe submenu paths', () => {
      beforeEach(() => vi.useFakeTimers());
      afterEach(() => vi.useRealTimers());

      function mountHoverMenu(direction: 'left' | 'right' = 'right') {
        const wrapper = mount(DropdownMenu, {
          attachTo: document.body,
          props: {
            direction,
            options: [
              { content: 'First', value: 'first', children: [{ content: 'Child', value: 'child' }] },
              { content: 'Second', value: 'second', children: [{ content: 'Other child', value: 'other' }] },
            ],
          },
        });
        const items = wrapper.findAll('.t-dropdown__menu > div > li');
        const panels = wrapper.findAll<HTMLElement>('.t-dropdown__submenu');
        const sign = direction === 'right' ? 1 : -1;
        panels.forEach((panel) => {
          vi.spyOn(panel.element, 'getBoundingClientRect').mockReturnValue({
            left: sign === 1 ? 200 : -300,
            right: sign === 1 ? 300 : -200,
            top: 0,
            bottom: 200,
            width: 100,
            height: 200,
          } as DOMRect);
        });
        const openPath = async () => {
          await items[0].trigger('mouseenter', { clientX: sign * 90, clientY: 20 });
          await items[0].trigger('mousemove', { clientX: sign * 90, clientY: 20 });
          await items[0].trigger('mouseleave', {
            clientX: sign * 110,
            clientY: 30,
            relatedTarget: items[1].element,
          });
          await items[1].trigger('mouseenter', { clientX: sign * 110, clientY: 30 });
        };
        return { wrapper, items, panels, openPath, sign };
      }

      it.each(['left', 'right'] as const)(
        'keeps the %s submenu open while moving diagonally across a sibling',
        async (direction) => {
          const { wrapper, items, panels, openPath, sign } = mountHoverMenu(direction);
          try {
            await openPath();
            expect(panels[0].element.style.display).toBe('flex');
            expect(panels[1].element.style.display).toBe('none');
            await items[1].trigger('mousemove', { clientX: sign * 150, clientY: 35 });
            vi.advanceTimersByTime(299);
            expect(panels[0].element.style.display).toBe('flex');
            await panels[0].find('li').trigger('mousemove', { clientX: sign * 220, clientY: 35 });
            vi.advanceTimersByTime(400);
            expect(panels[0].element.style.display).toBe('flex');
            expect(panels[1].element.style.display).toBe('none');
          } finally {
            wrapper.unmount();
          }
        },
      );

      it('switches to the pending sibling after resting for 300 ms', async () => {
        const { wrapper, items, panels, openPath } = mountHoverMenu();
        try {
          await openPath();
          await items[1].trigger('mousemove', { clientX: 150, clientY: 35 });
          vi.advanceTimersByTime(300);
          await wrapper.vm.$nextTick();
          expect(panels[0].element.style.display).toBe('none');
          expect(panels[1].element.style.display).toBe('flex');
        } finally {
          wrapper.unmount();
        }
      });

      it('closes the protected branch when the pointer leaves the corridor', async () => {
        const { wrapper, panels, openPath } = mountHoverMenu();
        try {
          await openPath();
          document.body.dispatchEvent(new MouseEvent('mousemove', { clientX: 150, clientY: 300, bubbles: true }));
          await wrapper.vm.$nextTick();
          expect(panels[0].element.style.display).toBe('none');
        } finally {
          wrapper.unmount();
        }
      });

      it.each(['left', 'right'] as const)(
        'keeps a third-level %s submenu open while crossing its trigger sibling',
        async (direction) => {
          const wrapper = mount(DropdownMenu, {
            attachTo: document.body,
            props: {
              direction,
              options: [
                {
                  content: 'Parent',
                  children: [{ content: 'Nested', children: [{ content: 'Leaf' }] }, { content: 'Sibling' }],
                },
              ],
            },
          });
          try {
            const sign = direction === 'right' ? 1 : -1;
            const parent = wrapper.find('.t-dropdown__menu > div > li');
            const panels = wrapper.findAll<HTMLElement>('.t-dropdown__submenu');
            const nested = panels[0].find(':scope > ul > div > li');
            const sibling = panels[0].findAll(':scope > ul > div > li')[1];
            vi.spyOn(panels[1].element, 'getBoundingClientRect').mockReturnValue({
              left: sign === 1 ? 500 : -700,
              right: sign === 1 ? 700 : -500,
              top: 0,
              bottom: 240,
              width: 200,
              height: 240,
            } as DOMRect);
            await parent.trigger('mouseenter');
            await nested.trigger('mouseenter', { clientX: sign * 390, clientY: 20 });
            await nested.trigger('mousemove', { clientX: sign * 390, clientY: 20 });
            await nested.trigger('mouseout', {
              clientX: sign * 410,
              clientY: 30,
              relatedTarget: sibling.element,
            });
            await nested.trigger('mouseleave', {
              clientX: sign * 410,
              clientY: 30,
              relatedTarget: sibling.element,
            });
            await sibling.trigger('mouseenter', { clientX: sign * 410, clientY: 30 });
            await sibling.trigger('mousemove', { clientX: sign * 450, clientY: 40 });
            expect(panels[1].element.style.display).toBe('flex');
            await panels[1].find('li').trigger('mousemove', { clientX: sign * 550, clientY: 60 });
            vi.advanceTimersByTime(400);
            await wrapper.vm.$nextTick();
            expect(panels[0].element.style.display).toBe('flex');
            expect(panels[1].element.style.display).toBe('flex');
          } finally {
            wrapper.unmount();
          }
        },
      );

      it.each(['left', 'right'] as const)('protects the return path from a nested %s panel', async (direction) => {
        const wrapper = mount(DropdownMenu, {
          attachTo: document.body,
          props: {
            direction,
            options: [
              {
                content: 'Parent',
                children: [{ content: 'Nested', children: [{ content: 'Leaf' }] }, { content: 'Sibling' }],
              },
            ],
          },
        });
        try {
          const sign = direction === 'right' ? 1 : -1;
          const parent = wrapper.find('.t-dropdown__menu > div > li');
          const panels = wrapper.findAll<HTMLElement>('.t-dropdown__submenu');
          const nested = panels[0].find(':scope > ul > div > li');
          const sibling = panels[0].findAll(':scope > ul > div > li')[1];
          vi.spyOn(nested.find('.t-dropdown__item-content').element, 'getBoundingClientRect').mockReturnValue({
            left: sign === 1 ? 200 : -400,
            right: sign === 1 ? 400 : -200,
            top: 0,
            bottom: 40,
            width: 200,
            height: 40,
          } as DOMRect);
          await parent.trigger('mouseenter');
          await nested.trigger('mouseenter');
          await panels[1].trigger('mousemove', { clientX: sign * 550, clientY: 20 });
          await panels[1].trigger('mouseleave', {
            clientX: sign * 480,
            clientY: 25,
            relatedTarget: sibling.element,
          });
          await sibling.trigger('mouseenter', { clientX: sign * 480, clientY: 25 });
          await sibling.trigger('mousemove', { clientX: sign * 460, clientY: 25 });
          expect(panels[1].element.style.display).toBe('flex');
          await nested.trigger('mousemove', { clientX: sign * 350, clientY: 20 });
          vi.advanceTimersByTime(400);
          expect(panels[0].element.style.display).toBe('flex');
          expect(panels[1].element.style.display).toBe('flex');
        } finally {
          wrapper.unmount();
        }
      });

      it.each(['left', 'right'] as const)(
        'keeps ancestors open when leaving the last %s item through empty space',
        async (direction) => {
          const wrapper = mount(DropdownMenu, {
            attachTo: document.body,
            props: {
              direction,
              options: [
                {
                  content: 'Parent',
                  children: [{ content: 'Last item', children: [{ content: 'Third-level leaf' }] }],
                },
              ],
            },
          });
          try {
            const sign = direction === 'right' ? 1 : -1;
            const parent = wrapper.find('.t-dropdown__menu > div > li');
            const panels = wrapper.findAll<HTMLElement>('.t-dropdown__submenu');
            const nested = panels[0].find(':scope > ul > div > li');
            panels.forEach((panel, index) => {
              const start = index ? 500 : 200;
              vi.spyOn(panel.element, 'getBoundingClientRect').mockReturnValue({
                left: sign === 1 ? start : -start - 200,
                right: sign === 1 ? start + 200 : -start,
                top: index ? 220 : 0,
                bottom: index ? 460 : 240,
                width: 200,
                height: 240,
              } as DOMRect);
            });
            await parent.trigger('mouseenter', { clientX: sign * 190, clientY: 20 });
            await nested.trigger('mouseenter', { clientX: sign * 390, clientY: 230 });
            await nested.trigger('mousemove', { clientX: sign * 390, clientY: 230 });
            const leave = { clientX: sign * 410, clientY: 250, relatedTarget: document.body };
            await nested.trigger('mouseleave', leave);
            await panels[0].trigger('mouseleave', leave);
            await parent.trigger('mouseleave', leave);
            document.body.dispatchEvent(
              new MouseEvent('mousemove', {
                clientX: sign * 450,
                clientY: 300,
                bubbles: true,
              }),
            );
            vi.advanceTimersByTime(500);
            await wrapper.vm.$nextTick();
            expect(panels[0].element.style.display).toBe('flex');
            expect(panels[1].element.style.display).toBe('flex');
            await panels[1].trigger('mouseenter', { clientX: sign * 520, clientY: 320 });
            await panels[1].find('li').trigger('mousemove', { clientX: sign * 550, clientY: 320 });
            expect(panels[1].element.style.display).toBe('flex');
          } finally {
            wrapper.unmount();
          }
        },
      );

      it('limits protection to the visible viewport of a scrolled long submenu', async () => {
        const { wrapper, panels, openPath } = mountHoverMenu();
        try {
          vi.spyOn(panels[0].find('ul').element, 'getBoundingClientRect').mockReturnValue({
            left: 200,
            right: 300,
            top: -800,
            bottom: 1200,
            width: 100,
            height: 2000,
          } as DOMRect);
          await openPath();
          document.body.dispatchEvent(new MouseEvent('mousemove', { clientX: 150, clientY: 300, bubbles: true }));
          await wrapper.vm.$nextTick();
          expect(panels[0].element.style.display).toBe('none');
        } finally {
          wrapper.unmount();
        }
      });

      it('closes open branches when options become disabled and allows reopening after enabling', async () => {
        const { wrapper, items, panels } = mountHoverMenu();
        try {
          await items[0].trigger('mouseenter');
          expect(panels[0].element.style.display).toBe('flex');
          await wrapper.setProps({ disabled: true });
          expect(panels[0].element.style.display).toBe('none');
          await items[0].trigger('mouseenter');
          expect(panels[0].element.style.display).toBe('none');
          await wrapper.setProps({ disabled: false });
          await items[0].trigger('mouseenter');
          expect(panels[0].element.style.display).toBe('flex');
        } finally {
          wrapper.unmount();
        }
      });

      it('discards pending hover work when unmounted', async () => {
        const { wrapper, items, openPath } = mountHoverMenu();
        await openPath();
        await items[1].trigger('mousemove', { clientX: 150, clientY: 35 });
        wrapper.unmount();
        expect(vi.getTimerCount()).toBe(0);
      });
    });
  });
});
