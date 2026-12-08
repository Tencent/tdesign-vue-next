import { defineComponent, ref, onMounted, h, reactive, withDirectives, watch, inject } from 'vue';
import { ChevronRightIcon as TdChevronRightIcon } from 'tdesign-icons-vue-next';
import DropdownItem from './dropdown-item';

import { DropdownOption } from './type';
import props from './props';
import useDropdownHover from './hooks/useDropdownHover';
import { dropdownHoverKey } from './constants';
import TDivider from '../divider';
import { useGlobalIcon, usePrefixClass, useTNodeJSX } from '@tdesign/shared-hooks';

import { TNode } from '../common';
import { isFunction } from 'lodash-es';

export default defineComponent({
  name: 'TDropdownMenu',
  props,
  setup(props) {
    const renderTNodeJSX = useTNodeJSX();
    const dropdownClass = usePrefixClass('dropdown');
    const dropdownMenuClass = usePrefixClass('dropdown__menu');
    const scrollTopMap = reactive<Record<string, number>>({});
    const itemHeight = ref(null);
    const menuRef = ref<HTMLElement>();
    const hover = useDropdownHover(menuRef, () => props.direction, inject(dropdownHoverKey, undefined));
    watch(() => [props.options, props.disabled, props.direction], hover.reset, { deep: true });
    const panelTopContentRef = ref<HTMLElement>();
    const topContentHeight = ref(0);
    const isOverMaxHeight = ref(false);
    const { ChevronRightIcon } = useGlobalIcon({
      ChevronRightIcon: TdChevronRightIcon,
    });

    const handleItemClick = (options: { data: DropdownOption; context: { e: MouseEvent } }) => {
      const { data, context } = options;
      data?.onClick?.(data, context);
      props.onClick?.(data, context);
    };

    const handleScroll = (e: MouseEvent, deep: number) => {
      const { scrollTop } = e.target as HTMLElement;
      scrollTopMap[deep] = scrollTop;
    };

    onMounted(() => {
      if (menuRef.value) {
        const menuHeight = parseInt(window?.getComputedStyle(menuRef.value).height, 10);
        if (menuHeight >= props.maxHeight) isOverMaxHeight.value = true;
      }
      const dropdownItem = document.querySelector(`.${dropdownClass.value}__item`);
      if (dropdownItem) {
        itemHeight.value = dropdownItem.scrollHeight + 2;
      }
      if (panelTopContentRef.value) {
        topContentHeight.value = panelTopContentRef.value.offsetHeight;
      }
    });

    const getContent = (content: string | TNode) => {
      if (isFunction(content)) {
        return content(h);
      }
      return content;
    };

    // 处理options渲染的场景
    const renderOptions = (data: Array<DropdownOption>, deep: number, parentKey?: string) => {
      const arr: Array<unknown> = [];
      let renderContent;
      data.forEach?.((menu, idx) => {
        const optionItem = { ...(menu as DropdownOption) };
        const key = `${parentKey ?? 'root'}-${idx}`;
        const hoverItem = hover.getItem(key, parentKey, props.disabled || optionItem.disabled);
        // 子菜单 top = 菜单项偏移(itemHeight * idx) + panelTopContent高度补偿(仅第一级) - 容器滚动距离(currentScrollTop)
        const currentScrollTop = scrollTopMap[deep] || 0;
        const submenuTop = idx * itemHeight.value + (deep === 0 ? topContentHeight.value : 0) - currentScrollTop;

        if (optionItem.children) {
          optionItem.children = renderOptions(optionItem.children, deep + 1, key);
          const item = (
            <DropdownItem
              style={optionItem.style}
              class={[`${dropdownClass.value}__item`, `${dropdownClass.value}__item--suffix`, optionItem.class]}
              value={optionItem.value}
              theme={optionItem.theme}
              active={optionItem.active}
              prefixIcon={optionItem.prefixIcon}
              disabled={optionItem.disabled}
              minColumnWidth={props.minColumnWidth}
              maxColumnWidth={props.maxColumnWidth}
              isSubmenu={true}
              {...{
                onMouseenter: hoverItem.enter,
                onMousemove: hoverItem.move,
                onMouseleave: hoverItem.leave,
              }}
            >
              <div
                ref={(element: HTMLElement) => {
                  hoverItem.content.value = element;
                }}
                class={`${dropdownClass.value}__item-content`}
              >
                <span class={`${dropdownClass.value}__item-text`}>{getContent(optionItem.content)}</span>
                <ChevronRightIcon class={`${dropdownClass.value}__item-direction`} size="16" />
              </div>
              <div
                class={[
                  `${dropdownClass.value}__submenu-wrapper`,
                  {
                    [`${dropdownClass.value}__submenu-wrapper--${props.direction}`]: props.direction,
                  },
                ]}
                style={{
                  position: 'absolute',
                  top: `${submenuTop}px`,
                }}
              >
                <div
                  class={[
                    `${dropdownClass.value}__submenu`,
                    {
                      [`${dropdownClass.value}__submenu--disabled`]: optionItem.disabled,
                    },
                  ]}
                  style={{
                    position: 'static',
                    display: hoverItem.opened.value ? 'flex' : 'none',
                    maxHeight: `${props.maxHeight}px`,
                  }}
                  ref={(element: HTMLElement) => {
                    hoverItem.panel.value = element?.querySelector('ul');
                  }}
                  onMouseenter={hoverItem.enterPanel}
                  onMousemove={hoverItem.movePanel}
                  onMouseleave={hoverItem.leavePanel}
                  onMouseout={hoverItem.leaveLeaf}
                  onScroll={(e: MouseEvent) => handleScroll(e, deep + 1)}
                >
                  <ul>{optionItem.children}</ul>
                </div>
              </div>
            </DropdownItem>
          );

          renderContent = (
            <div key={idx}>
              {Array.isArray(optionItem.directives) && optionItem.directives.length
                ? withDirectives(item, optionItem.directives)
                : item}
              {optionItem.divider ? <TDivider /> : null}
            </div>
          );
        } else {
          const item = (
            <DropdownItem
              style={optionItem.style}
              class={[`${dropdownClass.value}__item`, optionItem.class]}
              value={optionItem.value}
              theme={optionItem.theme}
              active={optionItem.active}
              prefixIcon={optionItem.prefixIcon}
              disabled={optionItem.disabled}
              minColumnWidth={props.minColumnWidth}
              maxColumnWidth={props.maxColumnWidth}
              {...{ onMouseenter: hoverItem.enter }}
              onClick={
                optionItem.disabled || optionItem.children
                  ? () => null
                  : (value: string | number | { [key: string]: any }, context: { e: MouseEvent }) =>
                      handleItemClick({ data: optionItem, context })
              }
            >
              <span class={`${dropdownClass.value}__item-text`}>{getContent(optionItem.content)}</span>
            </DropdownItem>
          );
          renderContent = (
            <div key={idx}>
              {optionItem.directives ? withDirectives(item, optionItem.directives) : item}
              {optionItem.divider ? <TDivider /> : null}
            </div>
          );
        }
        arr.push(renderContent);
      });
      return arr;
    };

    return () => {
      const panelTopContent = renderTNodeJSX('panelTopContent');
      const panelBottomContent = renderTNodeJSX('panelBottomContent');

      return (
        <div
          class={[
            dropdownMenuClass.value,
            `${dropdownMenuClass.value}--${props.direction}`,
            {
              [`${dropdownMenuClass.value}--overflow`]: isOverMaxHeight.value,
            },
          ]}
          style={{
            maxHeight: `${props.maxHeight}px`,
          }}
          ref={menuRef}
          onScroll={(e: MouseEvent) => handleScroll(e, 0)}
        >
          {panelTopContent ? (
            <div class={`${dropdownClass.value}__top-content`} ref={panelTopContentRef}>
              {panelTopContent}
            </div>
          ) : null}
          {renderOptions(props.options, 0)}
          {panelBottomContent ? <div class={`${dropdownClass.value}__bottom-content`}>{panelBottomContent}</div> : null}
        </div>
      );
    };
  },
});
