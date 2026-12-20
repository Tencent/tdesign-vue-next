import { inject, computed, defineComponent, toRefs } from 'vue';
import { Check1Icon as TdCheck1Icon, CheckIcon as TdCheckIcon } from 'tdesign-icons-vue-next';
import props from './props';
import { radioGroupPropsInjectionKey, radioGroupValueInjectionKey, radioGroupChangeInjectionKey } from './constants';
import useVModel from '../hooks/useVModel';
import { useFormDisabled, useReadonly } from '../form/hooks';
import { usePrefixClass } from '../hooks/useClass';
import { useContent, useTNodeJSX } from '../hooks/tnode';

export default defineComponent({
  name: 'TRadio',
  props,
  emits: ['update:checked', 'update:modelValue', 'change'],
  setup(props, context) {
    const renderTNodeContent = useContent();
    const renderTNodeJSX = useTNodeJSX();
    const radioClass = usePrefixClass('radio');

    const { checked, modelValue } = toRefs(props);
    const [innerChecked, setInnerChecked] = useVModel(
      checked,
      modelValue,
      props.defaultChecked,
      props.onChange,
      'checked',
    );
    const rootGroupProps = inject(radioGroupPropsInjectionKey, {});
    const rootGroupValue = inject(radioGroupValueInjectionKey, undefined);
    const rootGroupChange = inject(radioGroupChangeInjectionKey, undefined);

    // extend radioGroup disabled props
    const groupDisabled = computed(() => rootGroupProps?.disabled);
    const isDisabled = useFormDisabled(groupDisabled);
    // extend radioGroup readonly props
    const groupReadonly = computed(() => rootGroupProps?.readonly);
    const isReadonly = useReadonly(groupReadonly);

    const radioChecked = computed(() =>
      rootGroupValue?.value !== undefined ? props.value === rootGroupValue?.value : innerChecked.value,
    );

    const finalBorderless = computed(() => {
      if (props.borderless == null && 'borderless' in rootGroupProps) return rootGroupProps.borderless;
      return props.borderless;
    });
    const finalPlacement = computed(() => {
      if (props.placement == null && 'placement' in rootGroupProps) return rootGroupProps.placement;
      return props.placement || 'left';
    });

    const finalAllowUncheck = computed(() => Boolean(props.allowUncheck || rootGroupProps?.allowUncheck));

    // input props attribute
    const inputProps = computed(() => ({
      name: rootGroupProps.name || props.name,
      checked: radioChecked.value,
      disabled: isDisabled.value,
      readonly: isReadonly.value,
      value: props.value,
    }));

    const radioClasses = computed(() => [
      `${radioClass.value}`,
      `${radioClass.value}--${finalPlacement.value}`,
      {
        [`${radioClass.value}--block`]: props.block,
        [`${radioClass.value}--${rootGroupProps.direction}`]: !!rootGroupProps.direction,
      },
    ]);

    const titleClasses = computed(() => [
      `${radioClass.value}__title`,
      {
        [`${radioClass.value}__title--disabled`]: isDisabled.value,
      },
    ]);

    const iconClass = computed(() => [
      `${radioClass.value}__icon`,
      `${radioClass.value}__icon--${finalPlacement.value}`,
      {
        [`${radioClass.value}__icon--checked`]: radioChecked.value,
        [`${radioClass.value}__icon--disabled`]: isDisabled.value,
      },
    ]);

    const radioContentChange = (e: Event) => {
      e.stopPropagation();
      if (props.contentDisabled) {
        return;
      }
      radioOrgChange(e);
    };

    const radioOrgChange = (e: Event) => {
      if (isDisabled.value || isReadonly.value) {
        return;
      }
      e.stopPropagation();
      if (rootGroupChange) {
        const value = finalAllowUncheck.value && radioChecked.value ? undefined : props.value;
        rootGroupChange(value, { e, name: props.name });
      } else {
        const value = finalAllowUncheck.value ? !radioChecked.value : true;
        setInnerChecked(value, { e });
      }
    };

    const renderIconContent = () => {
      if (Array.isArray(props.icon) && props.icon.length > 1) {
        return props.icon[radioChecked.value ? 0 : 1];
      }
      if (props.icon !== 'circle' && props.icon !== 'line' && props.icon !== 'dot') return null;

      if (props.icon === 'dot') {
        return (
          <div
            class={{
              [`${radioClass.value}__icon-dot`]: true,
              [`${radioClass.value}__icon-dot--checked`]: radioChecked.value,
              [`${radioClass.value}__icon-dot--disabled`]: isDisabled.value,
            }}
          >
            {radioChecked.value && <div class={`${radioClass.value}__icon-dot-inner`} />}
          </div>
        );
      }

      const shape = props.icon === 'line' ? 'line' : 'circle';
      const ActiveIcon = shape === 'line' ? TdCheckIcon : TdCheck1Icon;
      return (
        <div
          class={{
            [`${radioClass.value}__icon-${shape}`]: true,
            [`${radioClass.value}__icon-${shape}--checked`]: shape !== 'line' && radioChecked.value,
            [`${radioClass.value}__icon-${shape}--disabled`]: isDisabled.value,
          }}
        >
          {radioChecked.value && <ActiveIcon />}
        </div>
      );
    };

    return () => {
      const label = renderTNodeContent('default', 'label');
      const content = renderTNodeJSX('content');
      return (
        <div class={radioClasses.value} onClick={radioOrgChange}>
          <input type="radio" class={`${radioClass.value}__original`} {...inputProps.value} />
          <div class={iconClass.value}>{renderIconContent()}</div>
          <div class={`${radioClass.value}__content`} onClick={radioContentChange}>
            {label && (
              <div class={titleClasses.value} style={`-webkit-line-clamp: ${props.maxLabelRow}`}>
                {label}
              </div>
            )}
            {content && (
              <div
                class={[
                  `${radioClass.value}__description`,
                  { [`${radioClass.value}__description--disabled`]: isDisabled.value },
                ]}
                style={`-webkit-line-clamp: ${props.maxContentRow}`}
              >
                {content}
              </div>
            )}
          </div>
          {!finalBorderless.value && (
            <div class={`${radioClass.value}__border ${radioClass.value}__border--${finalPlacement.value}`} />
          )}
        </div>
      );
    };
  },
});
