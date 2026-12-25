import { defineComponent, ref, Ref, toRefs, ComponentPublicInstance, provide } from 'vue';
import props from './props';
import { TdSideBarProps } from './type';
import { sideBarInjectionKey } from './constants';
import useVModel from '../hooks/useVModel';
import { useTNodeJSX } from '../hooks/tnode';
import { usePrefixClass } from '../hooks/useClass';

export default defineComponent({
  name: 'TSideBar',
  props,
  emits: ['update:value', 'update:modelValue', 'change'],
  setup(props, context) {
    const renderTNodeJSX = useTNodeJSX();
    const sideBarClass = usePrefixClass('side-bar');
    const { value, modelValue } = toRefs(props);
    const [currentValue, setCurrentValue] = useVModel(value, modelValue, props.defaultValue, props.onChange);

    const children: Ref<ComponentPublicInstance[]> = ref([]);

    const relation = (child: ComponentPublicInstance) => {
      child && children.value.push(child);
    };

    const removeRelation = (child: ComponentPublicInstance) => {
      children.value = children.value.filter((item) => item !== child);
    };

    const onClickItem = (cur: string | number, label: string) => {
      setCurrentValue(cur);
      props.onClick?.(cur, label);
    };

    provide(sideBarInjectionKey, {
      ...props,
      children,
      currentValue,
      relation,
      removeRelation,
      onClickItem,
    });

    return () => (
      <div class={`${sideBarClass.value}`}>
        {renderTNodeJSX('default')}
        <div class={`${sideBarClass.value}__padding`}></div>
      </div>
    );
  },
});
