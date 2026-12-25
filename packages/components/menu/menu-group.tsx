import { defineComponent } from 'vue';
import props from './menu-group-props';
import { useTNodeJSX, usePrefixClass } from '@tdesign/shared-hooks';

export default defineComponent({
  name: 'TMenuGroup',
  props,
  setup() {
    const classPrefix = usePrefixClass();
    const renderTNodeJSX = useTNodeJSX();

    return () => (
      <li class={`${classPrefix.value}-menu-group`}>
        <div class={`${classPrefix.value}-menu-group__title`}>{renderTNodeJSX('title', { silent: false })}</div>
        <ul class={`${classPrefix.value}-menu-group__content`}>{renderTNodeJSX('default')}</ul>
      </li>
    );
  },
});
