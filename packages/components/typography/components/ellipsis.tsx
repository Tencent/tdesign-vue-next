import { defineComponent, computed, ref, h } from 'vue';
import { usePrefixClass, useConfig, useContent } from '@tdesign/shared-hooks';

import props from '../paragraph-props';
import TTooltip from '../../tooltip/index';

import type { TypographyEllipsis } from '../type';

export default defineComponent({
  name: 'TEllipsis',
  components: { TTooltip },
  props: {
    ...props,
    renderCopy: Function,
    /** 省略容器标签，Title 省略模式下为 h1~h6 */
    tag: {
      type: String,
      default: 'div',
    },
    /** 文本容器标签，Title 省略模式下为 span */
    contentTag: {
      type: String,
      default: 'p',
    },
  },
  setup(props) {
    const COMPONENT_NAME = usePrefixClass('typography');
    const { globalConfig } = useConfig('typography');
    const renderContent = useContent();

    const content = computed(() => renderContent('default', 'content'));

    const ellipsisState = computed((): TypographyEllipsis => {
      const ellipsis = typeof props.ellipsis === 'object' ? { ...props.ellipsis } : {};
      return {
        row: 1,
        expandable: false,
        ...{ ...ellipsis, placement: 'top-right' },
      };
    });

    const ellipsisStyles = computed((): any => {
      const ellipsis = ellipsisState.value;
      const def = {
        overflow: props.ellipsis ? 'hidden' : 'visible',
        textOverflow: props.ellipsis ? 'ellipsis' : 'initial',
        whiteSpace: props.ellipsis ? 'normal' : 'nowrap',
        display: '-webkit-box',
        WebkitLineClamp: ellipsis.row,
        WebkitBoxOrient: 'vertical',
        // 作为 flex 子项：清除 p/span 标签浏览器默认外边距，避免 align-items: flex-end 把复制/展开按钮顶到文字下一行
        margin: 0,
        // 展开后 overflow 变为 visible，防止长单词撑破容器（折叠态下 overflow: hidden 已使 flex 子项最小宽度为 0）
        minWidth: 0,
      };

      if (isExpand.value) {
        def.overflow = 'visible';
        def.whiteSpace = 'normal';
        def.display = 'block';
      }
      return def;
    });
    const isExpand = ref(false);

    const onExpand = () => {
      isExpand.value = true;
      if (typeof props.ellipsis === 'object') props.ellipsis.onExpand?.(true);
    };

    const onCollapse = () => {
      isExpand.value = false;
      if (typeof props.ellipsis === 'object') props.ellipsis.onExpand?.(false);
    };

    const renderEllipsisExpand = () => {
      const { suffix } = ellipsisState.value;
      const symbolStyle = {
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        flex: 1,
        marginRight: props.renderCopy ? '8px' : 0,
      };
      const moreNode = (
        <span class={`${COMPONENT_NAME.value}-ellipsis-symbol`} onClick={onExpand} style={symbolStyle}>
          {suffix || globalConfig.value.expandText}
        </span>
      );

      const { tooltipProps, expandable, collapsible } = ellipsisState.value;
      if (!isExpand.value && expandable) {
        return tooltipProps && tooltipProps.content ? (
          <TTooltip {...tooltipProps} content={tooltipProps.content}>
            {moreNode}
          </TTooltip>
        ) : (
          moreNode
        );
      }
      if (expandable && isExpand.value && collapsible) {
        return (
          <span class={`${COMPONENT_NAME.value}-ellipsis-symbol`} onClick={onCollapse} style={symbolStyle}>
            {globalConfig.value.collapseText}
          </span>
        );
      }
    };

    return () => {
      const { tooltipProps } = ellipsisState.value;
      return h(props.tag, { style: { display: 'flex', alignItems: 'flex-end' } }, [
        tooltipProps && <TTooltip {...tooltipProps}></TTooltip>,
        h(props.contentTag, { style: props.ellipsis ? ellipsisStyles.value : {} }, content.value),
        renderEllipsisExpand(),
        // 复制按钮（TButton）直接作为 flex 子项会被块级化，丢失行内布局的垂直对齐。
        // 这里包一层高度等于文本行高的容器，让按钮在其中垂直居中，从而与最后一行文本对齐，并与非省略模式的展示保持一致。
        // height 声明两次：旧浏览器不支持 lh 单位时回退为默认行高 token
        props.renderCopy &&
          h(
            'span',
            {
              class: `${COMPONENT_NAME.value}-ellipsis-copy`,
              style: 'display: flex; align-items: center; height: var(--td-line-height-body-medium); height: 1lh;',
            },
            [props.renderCopy()],
          ),
      ]);
    };
  },
});
