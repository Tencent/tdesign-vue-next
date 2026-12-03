import { config, mount } from '@vue/test-utils';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { ref } from 'vue';
import { CloseIcon } from 'tdesign-icons-vue-next';
import Popup from '../index';

config.global.stubs = {
  teleport: false,
};

describe('popup', () => {
  // test props api
  describe('props', () => {
    const onOpen = vi.fn();
    it(':visible', async () => {
      const wrapper = mount(Popup, {
        props: {
          visible: false,
          onOpen,
        },
      });

      // expect(wrapper.find('.t-popup').isVisible()).toBe(false);
      // expect(wrapper.find('.t-overlay').attributes('style')).toContain('display: none');
      // await wrapper.setProps({
      //   visible: true,
      // });
      // expect(wrapper.vm.currentVisible).toBe(true);
      // expect(wrapper.find('.t-popup').isVisible()).toBe(true);
      // expect(onOpen).toBeCalledTimes(1);
    });

    it(':closeBtn', async () => {
      const icon = () => <CloseIcon />;
      const wrapper = mount(Popup, {
        props: {
          closeBtn: true,
          visible: true,
        },
      });
      expect(wrapper.find('.t-popup__close').exists()).toBeTruthy();
      // closeBtn = true, 使用默认 CloseIcon
      expect(wrapper.findComponent(CloseIcon).exists()).toBeTruthy();

      await wrapper.setProps({
        closeBtn: false,
      });
      expect(wrapper.find('.t-popup__close').exists()).toBeFalsy();

      const temp = '取消';
      await wrapper.setProps({
        closeBtn: () => {
          return temp;
        },
      });
      // expect(wrapper.find('.t-popup__close').exists()).toBeTruthy();
      // expect(wrapper.find('.t-popup__close').text()).toEqual(temp);
    });

    it(':placement', async () => {
      const placementList = ['', 'top', 'left', 'right', 'bottom', 'center'];
      placementList.forEach((placement, index) => {
        const wrapper = mount(() => <Popup visible={true} placement={placement} />);
        const $popup = wrapper.find('.t-popup');
        if (placement) {
          expect($popup.classes()).toContain(`t-popup--${placement}`);
        }
      });
    });

    it(':zIndex', async () => {
      const wrapper = mount(Popup, {
        props: {
          zIndex: 15000,
          visible: true,
        },
      });
      expect(wrapper.find('.t-popup').attributes('style')).toContain('z-index: 15000');
      await wrapper.setProps({
        zIndex: 17000,
      });
      // expect(wrapper.find('.t-popup').attributes('style')).toContain('z-index: 17000');
    });

    it(': duration keeps the CSS animation in sync with the transition timer', async () => {
      // Transition 只等待 duration 毫秒就会移除过渡类，而过渡类里的 CSS 动画时长在样式表中是固定值，
      // 不一致时动画会被提前打断，元素在最后一帧跳回初始样式。
      const wrapper = mount(Popup, {
        props: {
          visible: true,
          duration: 240,
        },
        attachTo: document.body,
      });
      const style = document.body.querySelector('.t-popup').getAttribute('style');
      expect(style).toContain('animation-duration: 240ms');
      // 末帧保持由 common 的 _transition.less（animation ... both）提供，组件不再写内联 fill-mode
      expect(style).not.toContain('animation-fill-mode');
      expect(style).toContain('transition-duration: 240ms');

      wrapper.unmount();
    });

    it(': transitionName', async () => {
      const wrapper = mount(Popup, {
        props: {
          placement: 'top',
        },
      });
      // expect(wrapper.vm.contentTransitionName).toBe(`slide-${wrapper.vm.placement}`);
      // await wrapper.setProps({
      //   transitionName: 'slide-fade',
      // });
      // expect(wrapper.vm.contentTransitionName).toBe(wrapper.vm.transitionName);
    });
  });

  // test events
  describe('event', () => {
    it(': onVisibleChange', async () => {
      const onVisibleChange = vi.fn();
      const open = vi.fn();
      const opened = vi.fn();
      const close = vi.fn();
      const closed = vi.fn();
      const visible = ref(true);
      const wrapper = mount({
        render() {
          return (
            <Popup
              placement="bottom"
              transition-name="slide-fade"
              closeBtn={true}
              visible={visible.value}
              onVisibleChange={onVisibleChange}
              onOpen={open}
              onOpened={opened}
              onClose={close}
              onClosed={closed}
            />
          );
        },
      });

      const $popup = wrapper.find('.t-popup');
      const $overlay = wrapper.find('.t-overlay');
      const $closeBtn = wrapper.find('.t-popup__close');

      await $overlay.trigger('click');

      expect(onVisibleChange).toBeCalledTimes(1);
      expect(close).toBeCalledTimes(1);

      await $closeBtn.trigger('click');
      expect(onVisibleChange).toBeCalledTimes(2);
      expect(close).toBeCalledTimes(2);

      const $transition = wrapper.findAllComponents({ name: 'transition' }); // => 通过 `name` 找到 transition
      expect($transition).toHaveLength(2);

      expect($transition.at(0).exists()).toBeTruthy();
      expect($transition.at(1).exists()).toBeTruthy();

      // 理论上点击遮罩层，可以触发 transition 的 after-leave 事件，但在测试环境中并没有触发。
      // 手动触发 afterLeave
      // wrapper.findComponent(Popup).vm.afterLeave();
      // expect(closed).toBeCalledTimes(1);
    });
  });
});

describe('Popup maxWidth', () => {
  let wrapper;

  const render = (props = {}, attrs = {}) => {
    wrapper = mount(Popup, {
      props: { visible: true, ...props },
      attrs,
      global: { stubs: { teleport: false, transition: true } },
    });
    return wrapper.get('.t-popup');
  };

  afterEach(() => wrapper?.unmount());

  it('does not add a width limit when omitted', () => {
    const popup = render({ placement: 'bottom' }, { style: { width: '320px' } });
    expect(popup.element.style.maxWidth).toBe('');
    expect(popup.element.style.width).toBe('320px');
  });

  it.each(['top', 'bottom'])('supports updating and removing maxWidth for %s', async (placement) => {
    const popup = render({ placement, maxWidth: 600 });
    expect(popup.element.style.maxWidth).toBe('600px');
    expect(popup.attributes('maxwidth')).toBeUndefined();

    await wrapper.setProps({ maxWidth: '70vw' });
    expect(popup.element.style.maxWidth).toBe('70vw');

    await wrapper.setProps({ maxWidth: 'none' });
    expect(popup.element.style.maxWidth).toBe('none');

    await wrapper.setProps({ maxWidth: undefined });
    expect(popup.element.style.maxWidth).toBe('');
  });

  it('accepts zero as a numeric width', () => {
    const popup = render({ placement: 'bottom', maxWidth: 0 });
    expect(popup.element.style.maxWidth).toBe('0px');
  });

  it.each(['left', 'right', 'center'])('does not change %s popups', (placement) => {
    const popup = render({ placement, maxWidth: 100 });
    expect(popup.element.style.maxWidth).toBe('');
  });

  it('removes the limit when placement changes and restores it when changed back', async () => {
    const popup = render({ placement: 'bottom', maxWidth: 600 });
    await wrapper.setProps({ placement: 'left' });
    expect(popup.element.style.maxWidth).toBe('');
    await wrapper.setProps({ placement: 'top' });
    expect(popup.element.style.maxWidth).toBe('600px');
  });
});
