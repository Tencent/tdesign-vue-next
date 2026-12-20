import { provide, defineComponent, reactive, ComponentPublicInstance, computed, toRefs } from 'vue';
import props from './props';
import { TdStepsProps } from './type';
import { stepsInjectionKey } from './constants';
import type { StepsState } from './constants';
import useVModel from '../hooks/useVModel';
import { useTNodeJSX } from '../hooks/tnode';
import { usePrefixClass } from '../hooks/useClass';

export default defineComponent({
  name: 'TSteps',
  props,
  emits: ['update:current', 'update:modelValue', 'change'],
  setup(props, context) {
    const stepsClass = usePrefixClass('steps');
    const baseClass = computed(() => [
      stepsClass.value,
      `${stepsClass.value}--${props.layout}`,
      `${stepsClass.value}--${props.sequence}`,
      { [`${stepsClass.value}--readonly`]: props.readonly },
    ]);
    const renderTNodeJSX = useTNodeJSX();

    const { current, modelValue } = toRefs(props);
    const [innerCurrent, setInnerCurrent] = useVModel(
      current,
      modelValue,
      props.defaultCurrent,
      props.onChange,
      'current',
    );

    const state: StepsState = reactive({
      children: [],
    });

    const relation = (child: ComponentPublicInstance) => {
      child && state.children.push(child);
    };

    const removeRelation = (child: ComponentPublicInstance) => {
      state.children = state.children.filter((item) => item !== child);
    };

    const onClickItem = (cur: TdStepsProps['current'], prev: TdStepsProps['current'], e: MouseEvent) => {
      setInnerCurrent(cur, prev, { e });
    };

    provide(stepsInjectionKey, {
      ...props,
      state,
      current: innerCurrent,
      relation,
      removeRelation,
      onClickItem,
    });

    return () => {
      const renderContent = renderTNodeJSX('default') || null;
      return <div class={baseClass.value}>{renderContent}</div>;
    };
  },
});
