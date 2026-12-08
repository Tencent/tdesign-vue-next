import { DOMWrapper, mount } from '@vue/test-utils';
import type { VueWrapper } from '@vue/test-utils';
import { defineComponent, inject, nextTick, provide, ref } from 'vue';

import { Popup } from '../../popup';
import Menu from '../menu';
import MenuGroup from '../menu-group';
import MenuItem from '../menu-item';
import Submenu from '../submenu';
import type { TdSubMenuInterface } from '../types';

import { cleanupMenuMounts, createMenuContext as createMenu, mountSubmenu } from './mount';
import '../style';

const openSubmenu = async (wrapper: VueWrapper) => {
  await wrapper.get('li').trigger('mouseenter');
  await vi.advanceTimersByTimeAsync(0);
  await nextTick();
};

const getTeleportedElement = (selector: string) => {
  const element = document.body.querySelector<HTMLElement>(selector);
  expect(element).not.toBeNull();
  return element as HTMLElement;
};

describe('Submenu', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanupMenuMounts();
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  describe('props', () => {
    it(':title[function] + :icon[function] + :default[slot]', () => {
      const { wrapper } = mountSubmenu(
        {
          icon: () => <i class="menu-icon" />,
          title: () => <strong>Settings</strong>,
          value: 'settings',
        },
        { slots: { default: () => <span class="child">Child</span> } },
      );

      expect(wrapper.get('li.t-submenu').classes()).not.toContain('t-is-opened');
      expect(wrapper.find('.menu-icon').exists()).toBe(true);
      expect(wrapper.get('.t-menu__content').text()).toBe('Settings');
      expect(wrapper.get('.t-menu__sub').isVisible()).toBe(false);
      expect(wrapper.find('.t-fake-arrow').exists()).toBe(true);
      expect(wrapper.get('.child').text()).toBe('Child');
    });

    it(':content[string/function]', () => {
      const text = mountSubmenu(
        { content: 'Text content', title: 'Text' },
        { slots: { icon: () => <i data-testid="text-icon" /> } },
      ).wrapper;
      const tNode = mountSubmenu(
        { content: () => <strong data-testid="content-function">TNode content</strong>, title: 'TNode' },
        { slots: { icon: () => <i data-testid="function-icon" /> } },
      ).wrapper;

      expect(text.get('.t-menu__sub').text()).toBe('Text content');
      expect(tNode.get('[data-testid="content-function"]').text()).toBe('TNode content');
    });

    it(':default[string/function]', () => {
      const text = mountSubmenu(
        { default: 'Default text', title: 'Text' },
        { slots: { icon: () => <i data-testid="text-icon" /> } },
      ).wrapper;
      const tNode = mountSubmenu(
        { default: () => <strong data-testid="default-function">Default TNode</strong>, title: 'TNode' },
        { slots: { icon: () => <i data-testid="function-icon" /> } },
      ).wrapper;

      expect(text.get('.t-menu__sub').text()).toBe('Default text');
      expect(tNode.get('[data-testid="default-function"]').text()).toBe('Default TNode');
    });

    it(':icon[slot]', () => {
      const { wrapper } = mountSubmenu(
        { title: 'Settings' },
        {
          slots: {
            default: () => <span>Child</span>,
            icon: () => <i data-testid="icon-slot" />,
          },
        },
      );

      expect(wrapper.find('[data-testid="icon-slot"]').exists()).toBe(true);
    });

    it(':title[string] + :value[string] + :disabled[boolean] + :theme[string]', async () => {
      const { menu } = createMenu({
        activeValues: ref(['settings']),
        expandValues: ref(['settings']),
        theme: ref('dark'),
      });
      const { setProps, wrapper } = mountSubmenu(
        { disabled: true, title: 'Settings', value: 'settings' },
        { menu, slots: { default: () => 'Child' } },
      );

      expect(wrapper.get('li').classes()).toEqual(expect.arrayContaining(['t-is-disabled', 't-is-opened']));
      expect(wrapper.get('.t-menu__item').classes()).toEqual(
        expect.arrayContaining(['t-is-active', 't-is-disabled', 't-is-opened']),
      );
      expect(wrapper.get('.t-menu__sub').isVisible()).toBe(true);
      expect(wrapper.get('.t-fake-arrow').classes()).toContain('t-fake-arrow--active');

      await setProps({ disabled: false });
      menu.activeValues.value = [];
      menu.expandValues.value = [];
      await nextTick();
      expect(wrapper.get('.t-menu__item').classes()).not.toContain('t-is-active');
      expect(wrapper.get('li').classes()).not.toContain('t-is-opened');
    });

    it(':value[number]', () => {
      const { menu } = createMenu({ activeValues: ref([0]), expandValues: ref([0]) });
      const { wrapper } = mountSubmenu(
        { title: 'Zero', value: 0 },
        { menu, slots: { default: () => <span>Child</span> } },
      );

      expect(wrapper.get('.t-menu__item').classes()).toEqual(expect.arrayContaining(['t-is-active', 't-is-opened']));
    });

    it('title click', async () => {
      const { menu } = createMenu();
      const enabled = mountSubmenu({ title: 'Enabled', value: 'enabled' }, { menu, slots: { default: () => 'Child' } });
      const disabled = mountSubmenu(
        { disabled: true, title: 'Disabled', value: 'disabled' },
        { menu, slots: { default: () => 'Child' } },
      );

      await enabled.wrapper.get('.t-menu__item').trigger('click');
      await disabled.wrapper.get('.t-menu__item').trigger('click');

      expect(menu.open).toHaveBeenCalledTimes(1);
      expect(menu.open).toHaveBeenCalledWith('enabled');
    });

    it(':title[undefined] + :default[undefined]', () => {
      const { wrapper } = mountSubmenu({ title: 'Ignored' });

      expect(wrapper.get('li').element.children).toHaveLength(0);
    });

    it(':value[string] (without expanded context)', () => {
      const { menu } = createMenu({ expandValues: undefined });
      const { wrapper } = mountSubmenu(
        { title: 'No expanded model', value: 'parent' },
        { menu, slots: { default: () => 'Child' } },
      );

      expect(wrapper.get('li').classes()).not.toContain('t-is-opened');
    });

    it(':expandType[normal] (head menu)', () => {
      const { menu } = createMenu({ isHead: true });
      const { wrapper } = mountSubmenu(
        { icon: () => <i class="head-icon" />, title: 'Products', value: 'products' },
        { menu, parentName: 'THeadMenu', slots: { default: () => <span class="product">One</span> } },
      );

      expect(wrapper.get('.t-menu__item').text()).toContain('Products');
      expect(wrapper.get('ul').attributes('style')).toContain('opacity: 0');
      expect(wrapper.get('.product').element).toBeInstanceOf(HTMLElement);
    });

    it(':value[string] (nested indentation)', () => {
      const wrapper = mount(
        <Menu>
          <Submenu title="Parent" value="parent">
            <Submenu title="Child" value="child">
              <MenuItem value="leaf">Leaf</MenuItem>
            </Submenu>
          </Submenu>
        </Menu>,
      );
      const items = wrapper.findAll('.t-menu__item');

      expect(getComputedStyle(items[1].element).paddingLeft).toBe('44px');
      expect(getComputedStyle(items[2].element).paddingLeft).toBe('60px');
      wrapper.unmount();
    });

    it('mount/unmount', () => {
      const { add, menu, remove } = createMenu();
      const parentSubmenu = { addMenuItem: vi.fn(), value: 'parent' };
      const { wrapper } = mountSubmenu(
        { title: 'Child', value: 'child' },
        { menu, parentSubmenu, slots: { default: () => 'Leaf' } },
      );

      expect(add).toHaveBeenCalledWith(expect.objectContaining({ parent: 'parent', value: 'child' }));
      wrapper.unmount();
      expect(remove).toHaveBeenCalledWith('child');
    });

    it('mount (nested items)', () => {
      let childContext: TdSubMenuInterface | undefined;
      // eslint-disable-next-line vue/one-component-per-file -- Local probe captures the nested submenu context.
      const ContextProbe = defineComponent({
        setup() {
          childContext = inject<TdSubMenuInterface>('TdSubmenu');
          return () => <span>Probe</span>;
        },
      });
      const parentSubmenu = { addMenuItem: vi.fn(), value: 'parent' };
      mountSubmenu({ title: 'Child', value: 'child' }, { parentSubmenu, slots: { default: () => <ContextProbe /> } });

      childContext?.addMenuItem?.({ label: 'Leaf', value: 'leaf' });

      expect(parentSubmenu.addMenuItem).toHaveBeenCalledWith({ label: 'Leaf', value: 'leaf' });
    });
  });

  describe('scenarios', () => {
    it.each([false, true])('restores the previous expanded state (%s) after a collapsed hover', async (expanded) => {
      const onExpand = vi.fn();
      const defaultExpanded = expanded ? ['parent'] : [];
      const wrapper = mount(Menu, {
        props: { defaultExpanded, onExpand },
        slots: {
          default: () => (
            <Submenu title="Parent" value="parent">
              <MenuItem value="leaf">Leaf</MenuItem>
            </Submenu>
          ),
        },
      });
      try {
        await wrapper.setProps({ collapsed: true });
        await openSubmenu(wrapper);
        expect(wrapper.getComponent(Popup).props('visible')).toBe(true);

        onExpand.mockClear();
        await wrapper.setProps({ collapsed: false });
        expect(wrapper.get('li.t-submenu').classes().includes('t-is-opened')).toBe(expanded);
        expect(onExpand.mock.calls).toEqual([[defaultExpanded]]);
      } finally {
        wrapper.unmount();
      }
    });

    it('renders and updates the arrow through a functional wrapper in a side menu', async () => {
      const FunctionalSubmenu = () => (
        <Submenu title="Parent" value="parent">
          <MenuItem value="leaf">Leaf</MenuItem>
        </Submenu>
      );
      const wrapper = mount(
        <Menu collapsed>
          <FunctionalSubmenu />
        </Menu>,
      );

      await openSubmenu(wrapper);

      expect(wrapper.get('.t-fake-arrow').classes()).toContain('t-fake-arrow--active');
      wrapper.unmount();
    });

    it('renders and updates the arrow through a functional wrapper in a head menu', async () => {
      const { menu } = createMenu({ isHead: true, mode: ref('popup') });
      const FunctionalSubmenu = () => (
        <Submenu title="Parent" value="parent">
          <MenuItem value="leaf">Leaf</MenuItem>
        </Submenu>
      );
      // eslint-disable-next-line vue/one-component-per-file -- Local host reproduces a functional HeadMenu child.
      const Host = defineComponent({
        name: 'THeadMenu',
        setup() {
          provide('TdMenu', menu);
          return () => <FunctionalSubmenu />;
        },
      });
      const wrapper = mount(Host);

      await openSubmenu(wrapper);

      expect(wrapper.get('.t-fake-arrow').classes()).toContain('t-fake-arrow--active');
      wrapper.unmount();
    });
  });

  describe('events', () => {
    it(':popupProps[object] + popup (side menu)', async () => {
      const customModifier = { name: 'custom' };
      const { submenu, wrapper } = mountSubmenu(
        {
          expandType: 'popup',
          popupProps: {
            overlayClassName: 'custom-overlay',
            overlayInnerClassName: 'custom-inner',
            popperOptions: { modifiers: [customModifier] },
          },
          title: 'Products',
          value: 'products',
        },
        { slots: { default: () => <span>Product</span> } },
      );
      const popup = submenu.findComponent(Popup);
      const props = popup.props();
      await openSubmenu(wrapper);

      expect(popup.props('placement')).toBe('right-top');
      expect(props.overlayInnerClassName).toEqual(
        expect.arrayContaining(['t-menu__popup', 't-is-vertical', 'custom-inner']),
      );
      expect(props.overlayClassName).toEqual(expect.arrayContaining(['t-menu--light', 'custom-overlay']));
      expect(getTeleportedElement('.t-menu__spacer').classList).toContain('t-menu__spacer--left');
      expect((props.popperOptions as { modifiers: object[] }).modifiers[1]).toBe(customModifier);
    });

    it('popup (head menu)', async () => {
      const { menu } = createMenu({ isHead: true });
      const { submenu, wrapper } = mountSubmenu(
        { expandType: 'popup', title: 'Products', value: 'products' },
        { menu, parentName: 'THeadMenu', slots: { default: () => 'Product' } },
      );
      const popup = submenu.findComponent(Popup);
      await openSubmenu(wrapper);

      expect(popup.props('placement')).toBe('bottom-left');
      expect(popup.props('overlayClassName')).toEqual(expect.arrayContaining(['t-is-head-menu']));
      expect(getTeleportedElement('.t-menu__popup-wrapper').classList).toContain('t-menu__popup-overflow');
      expect(getTeleportedElement('.t-menu__spacer').classList).not.toContain('t-menu__spacer--left');
    });

    it('mouseenter/mouseleave', async () => {
      const { menu } = createMenu({ mode: ref('popup') });
      const { submenu, wrapper } = mountSubmenu(
        { title: 'Products', value: 'products' },
        { menu, slots: { default: () => 'Product' } },
      );

      await wrapper.get('li').trigger('mouseenter');
      await vi.runOnlyPendingTimersAsync();
      await nextTick();

      expect(submenu.findComponent(Popup).props('visible')).toBe(true);
      expect(menu.open).toHaveBeenCalledWith('products');
      expect(menu.open).toHaveBeenCalledWith('products', 'add');

      await wrapper.get('li').trigger('mouseleave', { relatedTarget: null });
      await vi.advanceTimersByTimeAsync(100);
      await nextTick();
      expect(submenu.findComponent(Popup).props('visible')).toBe(false);
      expect(menu.open).toHaveBeenCalledWith('products', 'remove');
    });

    it('protects a diagonal across menu groups and switches to the clicked sibling', async () => {
      const onClick = vi.fn();
      const wrapper = mount(
        <Menu expandType="popup">
          <MenuGroup title="First group">
            <Submenu title="First" value="first">
              <MenuItem value="first-leaf">First leaf</MenuItem>
            </Submenu>
          </MenuGroup>
          <MenuGroup title="Second group">
            <Submenu title="Second" value="second">
              <MenuItem value="second-leaf">Second leaf</MenuItem>
            </Submenu>
          </MenuGroup>
        </Menu>,
        { attachTo: document.body },
      );

      try {
        const [first, second] = wrapper.findAll('li.t-submenu');
        const [firstPopup, secondPopup] = wrapper.findAllComponents(Popup);
        await first.trigger('mouseenter', { clientX: 100, clientY: 165 });
        await vi.advanceTimersByTimeAsync(0);
        const panel = getTeleportedElement('.t-menu__popup-wrapper');
        vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue({
          left: 200,
          right: 300,
          top: 100,
          bottom: 200,
          width: 100,
          height: 100,
        } as DOMRect);

        await first.trigger('mousemove', { clientX: 100, clientY: 110 });
        await first.trigger('mouseleave', { clientX: 130, clientY: 135, relatedTarget: second.element });
        await second.trigger('mouseenter', { clientX: 130, clientY: 135 });
        await vi.advanceTimersByTimeAsync(200);
        await second.trigger('mousemove', { clientX: 160, clientY: 160 });
        await vi.advanceTimersByTimeAsync(200);
        expect(firstPopup.props('visible')).toBe(true);
        expect(secondPopup.props('visible')).toBe(false);

        second.element.addEventListener('click', onClick, { once: true });
        await second.trigger('pointerdown', { clientX: 160, clientY: 160 });
        await second.trigger('click', { clientX: 160, clientY: 160 });
        await vi.advanceTimersByTimeAsync(0);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(firstPopup.props('visible')).toBe(false);
        expect(secondPopup.props('visible')).toBe(true);
      } finally {
        wrapper.unmount();
      }
    });

    it.each(['page', 'parent panel'])(
      'releases the nested hover path when the pointer turns onto the %s',
      async (destination) => {
        const wrapper = mount(
          <Menu expandType="popup">
            <Submenu title="Parent" value="parent">
              <Submenu title="Child" value="child" popupProps={{ overlayInnerClassName: 'child-panel' }}>
                <MenuItem value="leaf">Leaf</MenuItem>
              </Submenu>
            </Submenu>
          </Menu>,
          { attachTo: document.body },
        );

        try {
          await openSubmenu(wrapper);
          const parentPanel = new DOMWrapper(getTeleportedElement('.t-menu__spacer'));
          const child = parentPanel.get('li.t-submenu');
          await parentPanel.trigger('mouseenter');
          await child.trigger('mouseenter', { clientX: 100, clientY: 100 });
          await vi.advanceTimersByTimeAsync(0);
          const panel = getTeleportedElement('.child-panel .t-menu__popup-wrapper');
          vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue({
            left: 200,
            right: 300,
            top: 50,
            bottom: 150,
            width: 100,
            height: 100,
          } as DOMRect);

          const leave = { clientX: 130, clientY: 100, relatedTarget: document.body };
          await child.trigger('mouseleave', leave);
          await parentPanel.trigger('mouseleave', leave);
          const openPanels = () => document.querySelectorAll('.t-menu__popup.t-is-opened');
          await vi.advanceTimersByTimeAsync(150);
          expect(openPanels()).toHaveLength(2);

          const target = destination === 'page' ? new DOMWrapper(document.body) : parentPanel;
          await target.trigger('mousemove', { clientX: 132, clientY: 300 });
          await vi.advanceTimersByTimeAsync(100);
          expect(panel.closest('.child-panel').classList).not.toContain('t-is-opened');
          expect(openPanels()).toHaveLength(destination === 'page' ? 0 : 1);
        } finally {
          wrapper.unmount();
        }
      },
    );

    it('keeps a long submenu open across a sibling on return to the parent label', async () => {
      const onChange = vi.fn();
      const wrapper = mount(
        <Menu expandType="popup" onChange={onChange}>
          <Submenu title="Products" value="products">
            <Submenu title="Tools" value="tools" popupProps={{ overlayClassName: 'tools-popup' }}>
              {Array.from({ length: 40 }, (_, i) => (
                <MenuItem key={i} value={i + 1}>
                  Tool {i + 1}
                </MenuItem>
              ))}
            </Submenu>
            <Submenu title="Other" value="other">
              <MenuItem value="other-leaf">Other tool</MenuItem>
            </Submenu>
          </Submenu>
        </Menu>,
        { attachTo: document.body },
      );
      try {
        await openSubmenu(wrapper);
        const parentPanel = new DOMWrapper(getTeleportedElement('.t-menu__popup-wrapper'));
        const [tools, other] = parentPanel.findAll('li.t-submenu');
        await tools.trigger('mouseenter');
        await vi.advanceTimersByTimeAsync(0);
        const trigger = tools.get('.t-menu__item');
        vi.spyOn(trigger.element, 'getBoundingClientRect').mockReturnValue({
          left: 20,
          right: 170,
          top: 80,
          bottom: 110,
          width: 150,
          height: 30,
        } as DOMRect);
        const popup = new DOMWrapper(getTeleportedElement('.tools-popup'));
        popup.element.setAttribute('data-popper-placement', 'right-start');
        const spacer = popup.get('.t-menu__spacer');
        const leaves = spacer.findAll('li');
        const last = leaves[39];
        // From the last row (260, 400), cross the gap and the sibling toward the trigger center (95, 95).
        await spacer.trigger('mouseenter');
        await last.trigger('mousemove', { clientX: 260, clientY: 400 });
        await last.trigger('mouseout', { clientX: 251, clientY: 384, relatedTarget: leaves[38].element });
        await leaves[38].trigger('mousemove', { clientX: 245, clientY: 372 });
        await spacer.trigger('mouseleave', { clientX: 175, clientY: 244, relatedTarget: document.body });
        await new DOMWrapper(document.body).trigger('mousemove', { clientX: 165, clientY: 225 });
        await vi.advanceTimersByTimeAsync(150);
        expect(tools.classes()).toContain('t-is-opened');

        await other.trigger('mouseenter', { clientX: 115, clientY: 132 });
        await vi.advanceTimersByTimeAsync(200);
        expect(other.classes()).not.toContain('t-is-opened');
        await tools.trigger('mouseenter', { clientX: 95, clientY: 95 });
        await trigger.trigger('mousemove', { clientX: 95, clientY: 95 });
        await vi.advanceTimersByTimeAsync(350);
        expect(tools.classes()).toContain('t-is-opened');
        expect(other.classes()).not.toContain('t-is-opened');

        await spacer.trigger('mouseenter');
        const openPanels = () => document.querySelectorAll('.t-menu__popup.t-is-opened');
        expect(openPanels()).toHaveLength(2);
        await last.trigger('click');
        expect(onChange).toHaveBeenCalledExactlyOnceWith(40);
        await vi.advanceTimersByTimeAsync(100);
        expect(openPanels()).toHaveLength(0);
      } finally {
        wrapper.unmount();
      }
    });

    it('mouseenter (overlay)', async () => {
      const { menu } = createMenu({ mode: ref('popup') });
      const parentSubmenu = { cancelHideTimer: vi.fn() };
      const { submenu, wrapper } = mountSubmenu(
        { title: 'Products', value: 'products' },
        { menu, parentSubmenu, slots: { default: () => 'Product' } },
      );
      await wrapper.get('li').trigger('mouseenter');
      await vi.runOnlyPendingTimersAsync();
      await nextTick();

      const overlay = getTeleportedElement('.t-menu__spacer');
      const popupTarget = document.createElement('div');
      popupTarget.className = 't-menu__popup';

      await wrapper.get('li').trigger('mouseleave', { relatedTarget: null });
      await wrapper.get('li').trigger('mouseenter');
      await vi.advanceTimersByTimeAsync(0);

      await wrapper.get('li').trigger('mouseleave', { relatedTarget: null });
      overlay.dispatchEvent(new MouseEvent('mouseenter'));
      await wrapper.get('li').trigger('mouseleave', { relatedTarget: popupTarget });
      await vi.advanceTimersByTimeAsync(100);

      expect(submenu.findComponent(Popup).props('visible')).toBe(true);
      expect(parentSubmenu.cancelHideTimer).toHaveBeenCalled();
    });

    it('mouseenter (disabled)', async () => {
      const { menu } = createMenu({ mode: ref('popup') });
      const { submenu, wrapper } = mountSubmenu(
        { disabled: true, title: 'Products', value: 'products' },
        { menu, slots: { default: () => 'Product' } },
      );

      await wrapper.get('li').trigger('mouseenter');
      await vi.runOnlyPendingTimersAsync();

      expect(submenu.findComponent(Popup).props('visible')).toBe(false);
      expect(menu.open).not.toHaveBeenCalled();
    });

    it('popup placement', async () => {
      const { submenu, wrapper } = mountSubmenu(
        { expandType: 'popup', title: 'Products', value: 'products' },
        { slots: { default: () => 'Product' } },
      );
      const options = submenu.findComponent(Popup).props('popperOptions') as {
        modifiers: Array<{ fn?: (input: { state: { placement: string } }) => void }>;
      };
      const updatePlacement = options.modifiers[0].fn;
      await openSubmenu(wrapper);
      const spacer = getTeleportedElement('.t-menu__spacer');

      updatePlacement?.({ state: { placement: 'bottom-right' } });
      expect(spacer.classList).toContain('t-menu__spacer--bottom');
      expect(spacer.classList).not.toContain('t-menu__spacer--top');

      updatePlacement?.({ state: { placement: 'top-left' } });
      expect(spacer.classList).toContain('t-menu__spacer--top');
      expect(spacer.classList).not.toContain('t-menu__spacer--bottom');

      updatePlacement?.({ state: { placement: 'right-top' } });
      expect(spacer.classList).not.toContain('t-menu__spacer--top');
    });

    it('popup placement (before mount)', () => {
      const { submenu } = mountSubmenu(
        { expandType: 'popup', title: 'Products', value: 'products' },
        { slots: { default: () => 'Product' } },
      );
      const options = submenu.findComponent(Popup).props('popperOptions') as {
        modifiers: Array<{ fn?: (input: { state: { placement: string } }) => void }>;
      };

      expect(() => options.modifiers[0].fn?.({ state: { placement: 'top' } })).not.toThrow();
    });

    it('popup context', async () => {
      let childContext: TdSubMenuInterface | undefined;
      // eslint-disable-next-line vue/one-component-per-file -- Local probe exercises popup context callbacks.
      const ContextProbe = defineComponent({
        setup() {
          childContext = inject<TdSubMenuInterface>('TdSubmenu');
          return () => <span>Probe</span>;
        },
      });
      const parentSubmenu: TdSubMenuInterface = {
        cancelHideTimer: vi.fn(),
        closeParentPopup: vi.fn(),
        setSubPopup: vi.fn(),
        value: 'parent',
      };
      const { menu } = createMenu({ mode: ref('popup') });
      const { submenu, wrapper } = mountSubmenu(
        { title: 'Child', value: 'child' },
        { menu, parentSubmenu, slots: { default: () => <ContextProbe /> } },
      );

      await openSubmenu(wrapper);
      await nextTick();
      expect(parentSubmenu.setSubPopup).toHaveBeenCalledWith(expect.any(HTMLElement));
      expect(parentSubmenu.cancelHideTimer).toHaveBeenCalled();

      childContext?.closeParentPopup?.(new MouseEvent('mouseleave'));
      expect(parentSubmenu.closeParentPopup).toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(100);
      await nextTick();
      expect(submenu.findComponent(Popup).props('visible')).toBe(false);

      await wrapper.get('li').trigger('mouseenter');
      await vi.advanceTimersByTimeAsync(0);
      await nextTick();
      childContext?.closeParentPopup?.(new MouseEvent('mouseleave'));
      childContext?.cancelHideTimer?.();
      await vi.advanceTimersByTimeAsync(100);
      expect(submenu.findComponent(Popup).props('visible')).toBe(true);
    });

    it('mouseleave (outside)', async () => {
      const parentSubmenu = { closeParentPopup: vi.fn() };
      const { menu } = createMenu({ mode: ref('popup') });
      const { submenu, wrapper } = mountSubmenu(
        { title: 'Products', value: 'products' },
        { menu, parentSubmenu, slots: { default: () => 'Product' } },
      );
      await wrapper.get('li').trigger('mouseenter');
      await vi.runOnlyPendingTimersAsync();
      await nextTick();

      getTeleportedElement('.t-menu__spacer').dispatchEvent(
        new MouseEvent('mouseleave', { relatedTarget: document.body }),
      );
      expect(parentSubmenu.closeParentPopup).toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(100);
      await nextTick();
      expect(submenu.findComponent(Popup).props('visible')).toBe(false);
    });

    it('unmount', async () => {
      const { menu, remove, wrapper } = mountSubmenu(
        { expandType: 'popup', title: 'Products', value: 'products' },
        { slots: { default: () => <MenuItem value="child">Child</MenuItem> } },
      );
      await wrapper.get('li').trigger('mouseenter');
      wrapper.unmount();
      await vi.runOnlyPendingTimersAsync();

      expect(menu.open).not.toHaveBeenCalled();
      expect(remove).toHaveBeenCalledWith('products');
    });

    it('popup (nested head menu)', async () => {
      const { menu } = createMenu({ isHead: true, mode: ref('popup') });
      // eslint-disable-next-line vue/one-component-per-file -- Local host reproduces nested head-menu placement.
      const Host = defineComponent({
        name: 'THeadMenu',
        setup() {
          provide('TdMenu', menu);
          return () => (
            <Submenu expandType="popup" title="Parent" value="parent">
              <Submenu expandType="popup" title="Child" value="child">
                <MenuItem value="leaf">Leaf</MenuItem>
              </Submenu>
            </Submenu>
          );
        },
      });
      const wrapper = mount(Host);
      await nextTick();
      const popups = wrapper.findAllComponents(Popup);

      expect(popups[1].props('placement')).toBe('right-top');
      expect(popups[1].props('overlayClassName')).toEqual(
        expect.arrayContaining([expect.objectContaining({ 't-menu-is-nested': true })]),
      );
      expect(popups[1].find('.t-fake-arrow').attributes('style')).toContain('rotate(-90deg)');
      wrapper.unmount();
    });

    it('keeps nested side popups open on entry and closes the old branch on sibling hover', async () => {
      const closeParentPopup = vi.fn();
      const { menu } = createMenu({ mode: ref('popup') });
      // eslint-disable-next-line vue/one-component-per-file -- Local host reproduces nested side-menu behavior.
      const Host = defineComponent({
        name: 'TMenu',
        setup() {
          provide('TdMenu', menu);
          provide('TdSubmenu', { closeParentPopup, value: 'outside' });
          return () => (
            <ul>
              <Submenu title="Parent" value="parent">
                <Submenu title="Child" value="child">
                  <MenuItem value="leaf">Leaf</MenuItem>
                </Submenu>
              </Submenu>
              <Submenu title="Sibling" value="sibling">
                <MenuItem value="other">Other</MenuItem>
              </Submenu>
            </ul>
          );
        },
      });
      const wrapper = mount(Host);
      await nextTick();
      const popups = wrapper.findAllComponents(Popup);

      expect(popups.some((popup) => popup.find('.t-fake-arrow').attributes('style')?.includes('rotate(-90deg)'))).toBe(
        true,
      );

      await wrapper.get('li').trigger('mouseenter');
      await vi.advanceTimersByTimeAsync(0);
      await nextTick();

      const childSubmenu = getTeleportedElement('.t-menu__popup-wrapper li.t-submenu');
      childSubmenu.dispatchEvent(new MouseEvent('mouseenter'));
      await vi.advanceTimersByTimeAsync(0);
      await nextTick();

      const spacers = [...document.body.querySelectorAll<HTMLElement>('.t-menu__spacer')];
      expect(spacers.length).toBeGreaterThanOrEqual(2);
      spacers[0].dispatchEvent(new MouseEvent('mouseleave', { relatedTarget: spacers.at(-1) }));
      expect(closeParentPopup).not.toHaveBeenCalled();

      const openPanels = () => [...document.body.querySelectorAll('.t-menu__popup.t-is-opened')];
      expect(openPanels()).toHaveLength(2);
      const sibling = wrapper.findAll(':scope > li.t-submenu')[1];
      await sibling.trigger('mouseenter');
      await vi.advanceTimersByTimeAsync(301);
      expect(openPanels().map((panel) => panel.textContent.trim())).toEqual(['Other']);
      wrapper.unmount();
    });
  });
});
