import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

import { Menu, MenuGroup, MenuItem, Submenu } from '..';

describe('MenuGroup', () => {
  describe('props', () => {
    it(':title[string] + :default[slot]', () => {
      const wrapper = mount(MenuGroup, {
        props: { title: 'Administration' },
        slots: { default: () => <div class="group-content">Users</div> },
      });

      expect(wrapper.classes()).toEqual(['t-menu-group']);
      expect(wrapper.get('.t-menu-group__title').text()).toBe('Administration');
      expect(wrapper.get('.group-content').text()).toBe('Users');
    });

    it(':title[function]', () => {
      const wrapper = mount(MenuGroup, {
        props: { title: () => <strong data-testid="title">Grouped title</strong> },
      });

      expect(wrapper.get('[data-testid="title"]').text()).toBe('Grouped title');
    });

    it(':title[string] takes priority over :title[slot]', () => {
      const wrapper = mount(MenuGroup, {
        props: { title: 'Title prop' },
        slots: { title: () => <span data-testid="slot-title">Slot title</span> },
      });

      expect(wrapper.get('.t-menu-group__title').text()).toBe('Title prop');
      expect(wrapper.find('[data-testid="slot-title"]').exists()).toBe(false);
    });

    it(':title[slot]', () => {
      const wrapper = mount(MenuGroup, {
        slots: { title: () => <span data-testid="slot-title">Slot title</span> },
      });

      expect(wrapper.get('.t-menu-group__title').text()).toBe('Slot title');
      expect(wrapper.find('[data-testid="slot-title"]').exists()).toBe(true);
    });
  });

  describe('scenarios', () => {
    describe('grouped menu lists', () => {
      // Issue: https://github.com/Tencent/tdesign-vue-next/issues/7136
      it.each(['light', 'dark'] as const)('preserves list semantics in the %s theme', (theme) => {
        const wrapper = mount(() => (
          <Menu theme={theme} defaultExpanded={['settings']}>
            <MenuGroup title="Administration">
              <MenuItem value="home">Home</MenuItem>
              <Submenu value="settings" title="Settings">
                <MenuItem value="account">Account</MenuItem>
              </Submenu>
            </MenuGroup>
            <MenuGroup v-slots={{ title: () => <span>Support</span> }}>
              <MenuItem value="help">Help</MenuItem>
            </MenuGroup>
          </Menu>
        ));

        wrapper.findAll('ul').forEach((list) => {
          expect(Array.from(list.element.children).every((child) => child.tagName === 'LI')).toBe(true);
        });
        wrapper.findAll('li').forEach((item) => {
          expect(item.element.parentElement.tagName).toBe('UL');
        });
        expect(wrapper.findAll('.t-menu-group__title').map((title) => title.text())).toEqual([
          'Administration',
          'Support',
        ]);
        wrapper.unmount();
      });

      // Issue: https://github.com/Tencent/tdesign-vue-next/issues/7136
      it('keeps selection and submenu expansion working inside a group', async () => {
        const onExpand = vi.fn();
        const onChange = vi.fn();
        const wrapper = mount(Menu, {
          props: { onExpand, onChange },
          slots: {
            default: () => (
              <MenuGroup title="Administration">
                <MenuItem value="home">Home</MenuItem>
                <Submenu value="settings" title="Settings">
                  <MenuItem value="account">Account</MenuItem>
                </Submenu>
                <MenuItem value="disabled" disabled>
                  Disabled
                </MenuItem>
              </MenuGroup>
            ),
          },
        });

        await wrapper.get('.t-submenu > .t-menu__item').trigger('click');
        expect(onExpand.mock.calls[0][0]).toEqual(['settings']);
        expect(wrapper.get('.t-menu__sub').isVisible()).toBe(true);
        await wrapper.get('.t-submenu__item').trigger('click');
        expect(onChange.mock.calls[0][0]).toBe('account');
        expect(wrapper.get('.t-submenu__item').classes()).toContain('t-is-active');
        await wrapper.get('.t-is-disabled').trigger('click');
        expect(onChange).toHaveBeenCalledTimes(1);
        await wrapper.get('.t-submenu > .t-menu__item').trigger('click');
        expect(onExpand.mock.calls[1][0]).toEqual([]);
        wrapper.unmount();
      });
    });
  });
});
