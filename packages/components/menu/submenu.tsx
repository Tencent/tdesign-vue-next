import {
  defineComponent,
  computed,
  inject,
  ref,
  provide,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  watch,
  Slots,
  toRefs,
  reactive,
  Transition,
} from 'vue';
import { isFunction } from 'lodash-es';
import {
  useRipple,
  useContent,
  useTNodeJSX,
  usePrefixClass,
  useCollapseAnimation,
  useKeepAnimation,
} from '@tdesign/shared-hooks';

import props from './submenu-props';
import { TdMenuInterface, TdSubMenuInterface, TdMenuItem } from './types';
import FakeArrow from '../common-components/fake-arrow';

import { Popup, PopupPlacement } from '../popup';

import { TdSubmenuProps } from './type';
import { createSafeTriangle } from './utils/safe-triangle';

const openBranches = new WeakMap<Element, { close: () => void; panel: () => HTMLElement }>();

export default defineComponent({
  name: 'TSubmenu',
  props: {
    ...props,
    expandType: String,
  },
  setup(
    props: TdSubmenuProps & {
      expandType?: string;
    },
    { slots },
  ) {
    const classPrefix = usePrefixClass();
    const renderTNodeJSX = useTNodeJSX();
    const renderContent = useContent();

    const instance = getCurrentInstance();
    const menu = inject<TdMenuInterface>('TdMenu');
    const { value } = toRefs(props);
    const { theme, activeValues, expandValues, isHead, open } = menu;

    const submenu = inject<TdSubMenuInterface>('TdSubmenu', {});
    const { setSubPopup, closeParentPopup, cancelHideTimer } = submenu;

    const mode = computed(() => props.expandType || menu.mode.value);

    const menuItems = ref([]); // 因composition-api的缺陷，不用reactive， 详见：https://github.com/vuejs/composition-api/issues/637
    const isActive = computed(() => activeValues.value.indexOf(props.value) > -1);
    const popupVisible = ref(false);
    const isCursorInPopup = ref(false);
    const rippleColor = computed(() => (theme.value === 'light' ? '#E7E7E7' : '#383838'));
    const isOpen = computed(() => {
      if (mode.value === 'popup') {
        return popupVisible.value;
      }
      return expandValues ? expandValues.value?.includes(props.value) : false;
    });
    const isNested = ref(false); // 是否嵌套

    const rootRef = ref<HTMLElement>();
    const panelRef = ref<HTMLElement>();
    const popupWrapperRef = ref<HTMLElement>();
    const subPopupRef = ref<HTMLElement>();
    const submenuRef = ref<HTMLElement>();
    const transitionClass = usePrefixClass('slide-down');
    const { keepExpand } = useKeepAnimation();
    const { beforeEnter, enter, afterEnter, beforeLeave, leave, afterLeave } = useCollapseAnimation();
    useRipple(submenuRef, rippleColor);

    const safeTriangle = createSafeTriangle(menu);
    let triggerPoint: MouseEvent;
    let isHoveringTrigger = false;
    let panelPoint: MouseEvent;
    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const clearTimers = () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };

    const closeBranch = () => {
      isHoveringTrigger = false;
      clearTimers();
      safeTriangle.cancel(rootRef.value);
      const group = rootRef.value?.parentElement;
      if (openBranches.get(group)?.close === closeBranch) openBranches.delete(group);
      isCursorInPopup.value = false;
      popupVisible.value = false;
    };

    const triggerNeighbors = () => ({ back: submenu.popupTrigger, forward: panelRef.value });
    const panelNeighbors = () => ({ back: submenuRef.value, forward: openBranches.get(panelRef.value)?.panel() });

    const updateTrianglePreview = () => {
      if (!popupVisible.value) return;
      if (isHoveringTrigger) safeTriangle.preview(rootRef.value, triggerNeighbors(), triggerPoint);
      else if (isCursorInPopup.value) safeTriangle.preview(rootRef.value, panelNeighbors(), panelPoint);
    };

    const scheduleClose = () => {
      clearTimers();
      hideTimer = setTimeout(closeBranch, 100);
    };

    const keepOpen = () => {
      clearTimeout(hideTimer);
      cancelHideTimer?.();
    };

    const handlePlacementChange = ({ placement }: { placement: string }) => {
      if (isHead && !isNested.value) return;
      const spacerEl = popupWrapperRef.value;
      if (!spacerEl) return;

      const prefixClassName = `${classPrefix.value}-menu__spacer`;
      const isBottom = placement.startsWith('bottom');
      const isTop = placement.startsWith('top');

      spacerEl.classList.toggle(`${prefixClassName}--bottom`, isBottom);
      spacerEl.classList.toggle(`${prefixClassName}--top`, isTop);
    };

    const classes = computed(() => [
      `${classPrefix.value}-submenu`,
      {
        [`${classPrefix.value}-is-disabled`]: props.disabled,
        [`${classPrefix.value}-is-opened`]: isOpen.value,
      },
    ]);
    const overlayInnerClassName = computed(() => [
      `${classPrefix.value}-menu__popup`,
      `${classPrefix.value}-is-${isHead ? 'horizontal' : 'vertical'}`,
      {
        [`${classPrefix.value}-is-opened`]: popupVisible.value,
      },
      props.popupProps?.overlayInnerClassName,
    ]);
    const overlayClassName = computed(() => [
      `${classPrefix.value}-menu--${theme.value}`,
      isHead && `${classPrefix.value}-is-head-menu`,
      { [`${classPrefix.value}-menu-is-nested`]: isNested.value },
      props.popupProps?.overlayClassName,
    ]);
    const submenuClass = computed(() => [
      `${classPrefix.value}-menu__item`,
      {
        [`${classPrefix.value}-is-disabled`]: props.disabled,
        [`${classPrefix.value}-is-opened`]: isOpen.value,
        [`${classPrefix.value}-is-active`]: isActive.value,
      },
    ]);
    const subClass = computed(() => [
      `${classPrefix.value}-menu__sub`,
      {
        [`${classPrefix.value}-is-opened`]: isOpen.value,
      },
    ]);
    const arrowClass = computed(() => [
      {
        [`${classPrefix.value}-fake-arrow--active`]: isOpen.value,
      },
    ]);

    const hasMenuParent = () => {
      let parent = instance?.parent;

      while (parent) {
        if (/^T(?:HeadMenu|Menu|Submenu)$/i.test(parent.type?.name ?? '')) {
          return true;
        }
        parent = parent.parent;
      }

      return false;
    };

    provide<TdSubMenuInterface>(
      'TdSubmenu',
      reactive({
        value,
        popupTrigger: computed(() => (mode.value === 'popup' ? submenuRef.value : submenu.popupTrigger)),
        popupVisible: computed(() => (mode.value === 'popup' ? popupVisible.value : submenu.popupVisible)),
        addMenuItem: (item: TdMenuItem) => {
          menuItems.value.push(item);
          if (submenu) {
            submenu.addMenuItem(item);
          }
        },
        setSubPopup: (ref: HTMLElement) => {
          subPopupRef.value = ref;
        },
        closeParentPopup: (event: MouseEvent) => {
          const node = (event.type === 'mouseleave' ? event.relatedTarget : event.target) as Node | null;
          if (popupWrapperRef.value?.contains(node) || rootRef.value?.contains(node)) return;
          scheduleClose();
          closeParentPopup?.(event);
        },
        cancelHideTimer: keepOpen,
      }),
    );

    const passSubPopupRefToParent = (val: HTMLElement) => {
      if (isFunction(setSubPopup)) {
        setSubPopup(val);
      }
    };

    const handleMouseEnter = (event: MouseEvent) => {
      if (props.disabled || submenu.popupVisible === false) return;
      triggerPoint = event;
      if (safeTriangle.defer(rootRef.value, event, handleMouseEnter)) return;
      isHoveringTrigger = true;
      safeTriangle.preparePreview(rootRef.value);

      clearTimers();
      keepOpen();
      showTimer = setTimeout(() => {
        if (submenu.popupVisible === false) return;
        const group = rootRef.value?.parentElement;
        if (group && openBranches.get(group)?.close !== closeBranch) {
          openBranches.get(group)?.close();
          openBranches.set(group, { close: closeBranch, panel: () => panelRef.value });
        }
        if (!popupVisible.value) open(props.value);
        popupVisible.value = true;
      }, 0);
    };

    const handleMouseLeave = (event: MouseEvent) => {
      isHoveringTrigger = false;
      if (isCursorInPopup.value || popupWrapperRef.value?.contains(event.relatedTarget as Node)) {
        safeTriangle.clearPreview(rootRef.value);
        return;
      }
      if (
        popupVisible.value &&
        safeTriangle.leave(
          rootRef.value,
          rootRef.value.parentElement,
          triggerNeighbors(),
          triggerPoint,
          event,
          scheduleClose,
        )
      ) {
        keepOpen();
        return;
      }
      safeTriangle.clearPreview(rootRef.value);
      scheduleClose();
    };

    const closeFromPopup = (event: MouseEvent) => {
      scheduleClose();
      closeParentPopup?.(event);
    };

    const handleMouseLeavePopup = (event: MouseEvent) => {
      const next = event.relatedTarget as Node | null;
      if (popupWrapperRef.value?.contains(next)) return;
      isCursorInPopup.value = false;
      if (subPopupRef.value?.contains(next)) return;
      if (rootRef.value?.contains(next)) return;
      if (
        popupVisible.value &&
        (safeTriangle.protectsChild(popupWrapperRef.value, event) ||
          safeTriangle.leave(rootRef.value, panelRef.value, panelNeighbors(), panelPoint, event, closeFromPopup))
      ) {
        keepOpen();
        return;
      }
      closeFromPopup(event);
    };

    const handleLeaveLeaf = (event: MouseEvent) => {
      const panel = panelRef.value;
      const leaf = (event.target as Element).closest('li');
      const next = event.relatedTarget as Node | null;
      if (!panel?.contains(next) || leaf?.parentElement !== panel || leaf.contains(next)) return;
      if (!leaf.classList.contains(`${classPrefix.value}-menu__item`) || safeTriangle.isActive()) return;
      safeTriangle.leave(rootRef.value, panel, { back: submenuRef.value }, panelPoint, event, (e) => {
        if (!panel.contains(e.target as Node)) closeFromPopup(e);
      });
    };

    const handleEnterPopup = (event: MouseEvent) => {
      if (!popupVisible.value) return;
      panelPoint = event;
      isCursorInPopup.value = true;
      keepOpen();
    };

    const handleSubmenuItemClick = () => {
      if (props.disabled) return;
      open(props.value);
    };

    const renderPopup = (triggerElement: Slots[]) => {
      let placement: PopupPlacement = 'right-top';
      if (!isNested.value && isHead) {
        placement = 'bottom-left';
      }

      const popupWrapper = (
        <div
          ref={popupWrapperRef}
          style={{ pointerEvents: 'none' }}
          class={[
            `${classPrefix.value}-menu__spacer`,
            {
              [`${classPrefix.value}-menu__spacer--left`]: isNested.value || !isHead,
            },
          ]}
          onMouseenter={handleEnterPopup}
          onMouseleave={handleMouseLeavePopup}
          onMousemove={(event: MouseEvent) => {
            panelPoint = event;
            updateTrianglePreview();
          }}
        >
          <ul
            ref={panelRef}
            onMouseout={handleLeaveLeaf}
            style={{ pointerEvents: popupVisible.value ? 'auto' : 'none' }}
            onMouseenter={() => safeTriangle.cancel(rootRef.value)}
            class={[
              `${classPrefix.value}-menu__popup-wrapper`,
              {
                [`${classPrefix.value}-menu__popup-overflow`]: isHead,
              },
            ]}
          >
            {renderContent('default', 'content')}
          </ul>
        </div>
      );

      const slots = {
        content: () => popupWrapper,
      };

      // 合并 popperOptions，保留原有的 modifiers
      const existingModifiers = (props.popupProps?.popperOptions as any)?.modifiers || [];
      const popperOptions = {
        ...props.popupProps?.popperOptions,
        modifiers: [
          {
            name: 'onPlacementChange',
            enabled: true,
            phase: 'main',
            fn: ({ state }: any) => {
              handlePlacementChange({ placement: state.placement });
            },
          },
          ...existingModifiers,
          {
            name: 'menuTrianglePreview',
            enabled: true,
            phase: 'afterWrite',
            fn: updateTrianglePreview,
          },
        ],
      };

      const realPopup = (
        <Popup
          {...(props.popupProps ?? {})}
          overlayInnerClassName={[...overlayInnerClassName.value]}
          overlayClassName={[...overlayClassName.value]}
          visible={popupVisible.value}
          placement={placement}
          popperOptions={popperOptions}
          v-slots={slots}
        >
          <div ref={submenuRef} class={submenuClass.value}>
            {triggerElement}
          </div>
        </Popup>
      );

      return realPopup;
    };

    const renderHeadSubmenu = () => {
      const icon = renderTNodeJSX('icon');
      const normalSubmenu = [
        <div ref={submenuRef} class={submenuClass.value} onClick={handleSubmenuItemClick}>
          {icon}
          <span class={[`${classPrefix.value}-menu__content`]}>{renderTNodeJSX('title', { silent: true })}</span>
        </div>,
        <ul style="opacity: 0; width: 0; height: 0; overflow: hidden">{renderContent('default', 'content')}</ul>,
      ];

      const needRotate = mode.value === 'popup' && isNested.value;

      const triggerElement = [
        icon,
        <span class={[`${classPrefix.value}-menu__content`]}>{renderTNodeJSX('title', { silent: true })}</span>,
        <FakeArrow
          overlayClassName={hasMenuParent() ? arrowClass.value : null}
          overlayStyle={{ transform: `rotate(${needRotate ? -90 : 0}deg)` }}
        />,
      ];

      return mode.value === 'normal' ? normalSubmenu : renderPopup(triggerElement);
    };

    const renderSubmenu = () => {
      const hasContent = slots.content || slots.default;
      const icon = renderTNodeJSX('icon');
      const child = renderContent('default', 'content');

      const needRotate = mode.value === 'popup' && isNested.value;

      const normalSubmenu = [
        <div ref={submenuRef} class={submenuClass.value} onClick={handleSubmenuItemClick}>
          {icon}
          <span class={[`${classPrefix.value}-menu__content`]}>{renderTNodeJSX('title', { silent: true })}</span>
          {hasContent && (
            <FakeArrow
              overlayClassName={arrowClass.value}
              overlayStyle={{ transform: `rotate(${needRotate ? -90 : 0}deg)` }}
            />
          )}
        </div>,
        <Transition
          name={transitionClass.value}
          css={keepExpand.value}
          onBeforeEnter={keepExpand.value ? beforeEnter : undefined}
          onEnter={keepExpand.value ? enter : undefined}
          onAfterEnter={keepExpand.value ? afterEnter : undefined}
          onBeforeLeave={keepExpand.value ? beforeLeave : undefined}
          onLeave={keepExpand.value ? leave : undefined}
          onAfterLeave={keepExpand.value ? afterLeave : undefined}
        >
          <ul v-show={isOpen.value} class={subClass.value}>
            {child}
          </ul>
        </Transition>,
      ];

      const triggerElement = [
        icon,
        <span class={[`${classPrefix.value}-menu__content`]}>{renderTNodeJSX('title', { silent: true })}</span>,
        <FakeArrow
          overlayClassName={hasMenuParent() ? arrowClass.value : null}
          overlayStyle={{ transform: `rotate(${needRotate ? -90 : 0}deg)`, 'margin-left': 'auto' }}
        />,
      ];

      return mode.value === 'normal' ? normalSubmenu : renderPopup(triggerElement);
    };

    watch(popupVisible, (visible) => {
      menu.open(props.value, visible ? 'add' : 'remove');
    });

    watch(popupWrapperRef, () => {
      // 第一次触发nextTick会取空值，导致subPopupRef拿不到对应的DOM
      passSubPopupRefToParent(popupWrapperRef.value);
    });

    watch(
      () => submenu.popupVisible,
      (visible) => {
        if (visible === false) closeBranch();
      },
    );

    watch(mode, () => closeBranch());

    onMounted(() => {
      menu?.vMenu?.add({ value: props.value, parent: submenu?.value, vnode: slots.default });
      let node = instance.parent;

      while (node && !/^t(head)?menu/i.test(node?.type.name)) {
        if (/submenu/i.test(node?.type.name)) {
          isNested.value = true;
          break;
        }
        node = node?.parent;
      }
    });

    // Cleanup timers on unmount to prevent memory leaks
    onBeforeUnmount(() => {
      closeBranch();
      menu?.vMenu?.remove(props.value);
    });

    return () => {
      let child = null;
      let events = {};
      let virtualChild;

      if (mode.value === 'popup') {
        events = {
          onMouseenter: handleMouseEnter,
          onMouseleave: handleMouseLeave,
          onMousemove: (event: MouseEvent) => {
            triggerPoint = event;
            updateTrianglePreview();
          },
        };
        // popup模式下且存在多层的特殊封装场景中，需要将子节点挂载进行计算高亮
        if (activeValues.value.length < 2)
          virtualChild = <div style="display:none">{renderContent('default', 'content')}</div>;
      }
      if (Object.keys(slots).length > 0) {
        child = isHead ? renderHeadSubmenu() : renderSubmenu();
      }

      return (
        <li ref={rootRef} class={classes.value} {...events}>
          {child}
          {virtualChild}
        </li>
      );
    };
  },
});
