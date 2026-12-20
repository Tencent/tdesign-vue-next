import { defineComponent, h } from 'vue';
import { useContent, usePrefixClass } from '@tdesign/shared-hooks';
import props from './title-props';
import Ellipsis from './components/ellipsis';

export default defineComponent({
  name: 'TTypographyTitle',
  props,
  setup(props, { attrs }) {
    const COMPONENT_NAME = usePrefixClass('typography');
    const renderContent = useContent();

    return () => {
      const { level: Tag } = props;
      const content = renderContent('default', 'content');
      return props.ellipsis ? (
        // 标题标签作为省略容器根节点，保证 h1~h6 上的 .t-typography 标题样式生效；内容使用 span（h 标签内不允许 p 等块级内容）
        <Ellipsis tag={Tag} contentTag="span" ellipsis={props.ellipsis} class={COMPONENT_NAME.value}>
          {content}
        </Ellipsis>
      ) : (
        <>{h(Tag, { ...attrs, class: [COMPONENT_NAME.value, attrs.class] }, ...content)}</>
      );
    };
  },
});
