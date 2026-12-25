import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { expect, vi } from 'vitest';
import Slider from '@tdesign/components/slider';
import sliderProps from '@tdesign/components/slider/props';
import { formatLabel } from '@tdesign/common-js/slider/utils';

import type { SliderMarks, SliderProps, SliderValue } from '@tdesign/components/slider';

describe('Slider', () => {
  describe('props', () => {
    it(':disabled[boolean]', async () => {
      const wrapper = mount(<Slider />);
      expect(wrapper.find('.t-slider').classes('t-is-disabled')).toBe(false);

      const wrapperDisabled = mount(<Slider disabled />);
      expect(wrapperDisabled.find('.t-slider').classes('t-is-disabled')).toBe(true);

      const wrapperWithInputNumber = mount(<Slider disabled inputNumberProps />);
      await nextTick();
      expect(wrapperWithInputNumber.find('.t-input').classes('t-is-disabled')).toBe(true);
    });

    it(':disabled[boolean] overrides inputNumberProps.disabled', async () => {
      const basicValue = 50;
      const wrapper = mount(<Slider disabled inputNumberProps={{ disabled: false }} modelValue={basicValue} />);
      await nextTick();
      const inputEle = wrapper.find('.t-input__inner').element as HTMLInputElement;
      const increaseButtonEle = wrapper.find('.t-input-number__increase');

      await increaseButtonEle.trigger('click');
      expect(Number(inputEle.value) === basicValue).toBe(true);
    });

    it(':inputNumberProps[boolean/object]', async () => {
      const wrapper = mount(<Slider />);
      await nextTick();
      expect(wrapper.find('.t-input').exists()).toBe(false);

      const wrapperWithInput = mount(<Slider inputNumberProps />);
      await nextTick();
      expect(wrapperWithInput.find('.t-input').exists()).toBe(true);
    });

    describe(':inputNumberProps[boolean/object] behavior', () => {
      it('value can be covered by slider props', async () => {
        const testValue = Math.floor(Math.random() * 100);
        const wrapper = mount(<Slider inputNumberProps modelValue={testValue} />);
        await nextTick();
        const inputEle = wrapper.find('.t-input__inner').element as HTMLInputElement;
        expect(Number(inputEle.value) === testValue).toBe(true);
      });

      it('step can be covered by slider props', async () => {
        const sliderStep = 10;
        const inputStep = 20;
        const testValue = 28;
        const wrapper = mount(
          <Slider inputNumberProps={{ step: inputStep }} step={sliderStep} modelValue={testValue} />,
        );
        await nextTick();
        const inputEle = wrapper.find('.t-input__inner').element as HTMLInputElement;
        const increaseButtonEle = wrapper.find('.t-input-number__increase');
        const decreaseButtonEle = wrapper.find('.t-input-number__decrease');

        await increaseButtonEle.trigger('click');
        expect(Number(inputEle.value) === testValue + sliderStep).toBe(true);

        await decreaseButtonEle.trigger('click');
        expect(Number(inputEle.value) === testValue).toBe(true);
      });

      it('min/max can be covered by slider props', async () => {
        const sliderLimit = { max: 80, min: 40 };
        const inputNumberLimit = { max: 70, min: 50 };
        const testValue = 60;
        const wrapper = mount(
          <Slider inputNumberProps={inputNumberLimit} step={15} {...sliderLimit} modelValue={testValue} />,
        );
        await nextTick();
        const inputWrapper = wrapper.find('.t-input__inner');
        const inputEle = inputWrapper.element as HTMLInputElement;
        const increaseButtonEle = wrapper.find('.t-input-number__increase');
        const decreaseButtonEle = wrapper.find('.t-input-number__decrease');

        // case 1: increase by click button
        // test max limit 60 + 15 = 75
        await increaseButtonEle.trigger('click');
        expect(Number(inputEle.value) <= sliderLimit.max && Number(inputEle.value) > inputNumberLimit.max).toBe(true);

        // 75 + 15 = 90，大于 sliderLimit.max
        await increaseButtonEle.trigger('click');
        expect(Number(inputEle.value) < sliderLimit.max).toBe(false);

        // test min limit
        await decreaseButtonEle.trigger('click');
        await decreaseButtonEle.trigger('click');
        await decreaseButtonEle.trigger('click');
        expect(Number(inputEle.value) >= sliderLimit.min && Number(inputEle.value) < inputNumberLimit.min).toBe(true);

        // case 2: increase by input
        inputWrapper.setValue(43);
        await inputWrapper.trigger('blur');
        expect(Number(inputEle.value) >= sliderLimit.min && Number(inputEle.value) < inputNumberLimit.min).toBe(true);
      });

      it('callback event works', async () => {
        const sliderLimit = { max: 80, min: 40 };
        const onEnterFn = vi.fn();
        const onChangeFn = vi.fn();
        const inputNumberLimit = { max: 70, min: 50, onEnter: onEnterFn, onChange: onChangeFn };
        const testValue = 60;
        const wrapper = mount(
          <Slider inputNumberProps={inputNumberLimit} step={15} {...sliderLimit} modelValue={testValue} />,
        );
        await nextTick();
        const inputWrapper = wrapper.find('.t-input__inner');
        const increaseButtonEle = wrapper.find('.t-input-number__increase');

        inputWrapper.trigger('keydown.enter');
        expect(onEnterFn).toBeCalled();

        await increaseButtonEle.trigger('click');
        expect(onChangeFn).toBeCalled();
      });
    });

    it(':layout[string]', () => {
      const validator = sliderProps.layout.validator;
      expect(validator(undefined)).toBe(true);
      expect(validator(null)).toBe(true);
      // @ts-expect-error
      expect(validator('other')).toBe(false);

      const wrapper = mount(<Slider />);
      expect(wrapper.find('.is-vertical').exists()).toBe(false);

      const wrapperVertical = mount(<Slider layout="vertical" />);
      expect(wrapperVertical.find('.is-vertical').exists()).toBe(true);
    });

    it(':label[string/boolean]', () => {
      const testValue = Math.floor(Math.random() * 100);
      const wrapper = mount(<Slider modelValue={testValue} />, {
        attachTo: document.getElementById('#app'),
      });
      const sliderTooltipVm = wrapper.findComponent({ name: 'TTooltip' });
      sliderTooltipVm.trigger('mouseenter').then(() => {
        // @ts-expect-error
        const tooltipContent = sliderTooltipVm.componentVM.content;
        expect(String(tooltipContent) === String(testValue)).toBe(true);
      });
    });

    it(':label[string] without ${value}%', () => {
      const testLabel = 'test label';
      const wrapper = mount(<Slider label={testLabel} />, {
        attachTo: document.getElementById('#app'),
      });
      const sliderTooltipVm = wrapper.findComponent({ name: 'TTooltip' });
      sliderTooltipVm.trigger('mouseenter').then(() => {
        // @ts-expect-error
        const tooltipContent = sliderTooltipVm.componentVM.content;
        expect(String(tooltipContent) === String(testLabel)).toBe(true);
      });
    });

    it(':label[string] with ${value}%', () => {
      // eslint-disable-next-line no-template-curly-in-string
      const testLabel = 'label:${value}%';
      const testValue = Math.floor(Math.random() * 100);
      const wrapper = mount(<Slider modelValue={testValue} label={testLabel} />, {
        attachTo: document.getElementById('#app'),
      });
      const sliderTooltipVm = wrapper.findComponent({ name: 'TTooltip' });
      sliderTooltipVm.trigger('mouseenter').then(() => {
        // @ts-expect-error
        const tooltipContent = sliderTooltipVm.componentVM.content;
        const normalizeValue = formatLabel(testLabel, testValue);
        expect(String(tooltipContent) === String(normalizeValue)).toBe(true);
      });
    });

    it(':marks[array]', () => {
      const wrapper = mount(<Slider />);
      expect(wrapper.find('.t-slider__mark').exists()).toBe(false);

      const marksProp = [0, 20, 40, 60, 80, 100];
      const wrapperMarks = mount(<Slider marks={marksProp} />);
      expect(wrapperMarks.findAll('.t-slider__mark-text').length === marksProp.length).toBe(true);
    });

    it(':marks[object]', () => {
      const marksProp: SliderMarks = {
        0: '0°C',
        20: '20°C',
        40: '40°C',
        60: '60°C',
      };
      const wrapper = mount(<Slider marks={marksProp} />);
      expect(wrapper.findAll('.t-slider__mark-text').length === Object.keys(marksProp).length).toBe(true);
    });

    it(':range[boolean]', () => {
      const wrapper = mount(<Slider />);
      expect(wrapper.findAll('.t-slider__button-wrapper').length < 2).toBe(true);

      const wrapperRange = mount(<Slider range />);
      expect(wrapperRange.findAll('.t-slider__button-wrapper').length === 2).toBe(true);
    });

    it(':showStep[boolean]', async () => {
      const wrapper = mount(<Slider />);
      await nextTick();
      expect(wrapper.findAll('.t-slider__stop').length <= 0).toBe(true);

      const wrapperShowStep = mount(<Slider showStep />);
      await nextTick();
      expect(wrapperShowStep.findAll('.t-slider__stop').length > 0).toBe(true);
    });

    it(':tooltipProps[object]', async () => {
      const tooltipProps = { placement: 'bottom' as const, theme: 'light' as const };
      const wrapper = mount(<Slider modelValue={50} tooltipProps={tooltipProps} />);
      await nextTick();
      const tooltip = wrapper.findComponent({ name: 'TTooltip' });
      expect(tooltip.exists()).toBe(true);
    });
  });

  describe('events', () => {
    it('onChange: click inputNumber button', async () => {
      const basicValue = 50;
      let changeEventValue: SliderValue = 0;
      const changeEvent = (val: SliderValue) => {
        changeEventValue = val;
      };
      const wrapper = mount(<Slider onChange={changeEvent} inputNumberProps modelValue={basicValue} />);
      await nextTick();
      const increaseButtonEle = wrapper.find('.t-input-number__increase');

      await increaseButtonEle.trigger('click');
      expect(changeEventValue === basicValue + 1).toBe(true);
    });

    it('onChange: text inputNumber', async () => {
      const basicValue = 50;
      const inputTargetValue = 80;
      let changeEventValue: SliderValue = 0;
      const changeEvent = (val: SliderValue) => {
        changeEventValue = val;
      };
      const wrapper = mount(<Slider onChange={changeEvent} inputNumberProps modelValue={basicValue} />);
      await nextTick();
      const inputWrapper = wrapper.find('.t-input__inner');

      inputWrapper.setValue(inputTargetValue);
      await inputWrapper.trigger('blur');
      expect(changeEventValue === inputTargetValue).toBe(true);
    });

    it('onChange: keyboard navigation', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider modelValue={50} onChange={onChange} />);
      await nextTick();
      const button = wrapper.find('.t-slider__button-wrapper');

      await button.trigger('keydown', { code: 'ArrowRight' });
      await nextTick();
      expect(onChange).toHaveBeenCalled();
    });

    it('onChange: keyboard navigation respects step', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider modelValue={50} step={10} onChange={onChange} />);
      await nextTick();
      const button = wrapper.find('.t-slider__button-wrapper');
      await button.trigger('keydown', { code: 'ArrowRight' });
      await nextTick();
      expect(onChange).toHaveBeenCalled();
    });

    it('onChange: keyboard navigation disabled when slider is disabled', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider disabled modelValue={50} onChange={onChange} />);
      await nextTick();
      const button = wrapper.find('.t-slider__button-wrapper');
      await button.trigger('keydown', { code: 'ArrowRight' });
      await nextTick();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('onChange: click mark text', async () => {
      const marks = [0, 50, 100];
      const onChange = vi.fn();
      const wrapper = mount(<Slider marks={marks} onChange={onChange} />);
      await nextTick();
      const markText = wrapper.find('.t-slider__mark-text');
      await markText.trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenCalled();
    });

    it('onChange: mark click disabled when slider is disabled', async () => {
      const marks = [0, 50, 100];
      const onChange = vi.fn();
      const wrapper = mount(<Slider disabled marks={marks} onChange={onChange} />);
      await nextTick();
      const markText = wrapper.find('.t-slider__mark-text');
      await markText.trigger('click');
      await nextTick();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('onChange: click slider track', async () => {
      const onChange = vi.fn();
      const onChangeEnd = vi.fn();
      const wrapper = mount(<Slider modelValue={50} onChange={onChange} onChangeEnd={onChangeEnd} />);
      await nextTick();

      const sliderRail = wrapper.find('.t-slider__rail');
      Object.defineProperty(sliderRail.element, 'getBoundingClientRect', {
        value: () => ({ left: 100, top: 0, width: 200, height: 20, right: 300, bottom: 20 }),
      });

      await sliderRail.trigger('click', { clientX: 250, clientY: 10 });
      await nextTick();
      expect(onChange).toHaveBeenCalled();
      expect(onChangeEnd).toHaveBeenCalled();
    });

    it('onChange: click slider track does not work when disabled', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider disabled modelValue={50} onChange={onChange} />);
      await nextTick();

      const sliderRail = wrapper.find('.t-slider__rail');
      Object.defineProperty(sliderRail.element, 'getBoundingClientRect', {
        value: () => ({ left: 100, top: 0, width: 200, height: 20, right: 300, bottom: 20 }),
      });

      await sliderRail.trigger('click', { clientX: 250, clientY: 10 });
      await nextTick();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('onChange: drag button', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider modelValue={50} onChange={onChange} />);
      await nextTick();

      const button = wrapper.find('.t-slider__button-wrapper');
      const slider = wrapper.find('.t-slider');
      Object.defineProperty(slider.element, 'getBoundingClientRect', {
        value: () => ({ left: 0, top: 0, width: 200, height: 20, right: 200, bottom: 20 }),
      });

      await button.trigger('mousedown', { clientX: 100, clientY: 10 });
      await nextTick();

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 150, clientY: 10, bubbles: true }));
      await nextTick();

      window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
      await nextTick();

      expect(onChange).toHaveBeenCalled();
    });

    it('onChange: drag button disabled when slider is disabled', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider disabled modelValue={50} onChange={onChange} />);
      await nextTick();
      const button = wrapper.find('.t-slider__button-wrapper');
      await button.trigger('mousedown', { clientX: 100, clientY: 0 });
      await nextTick();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('onChange: touch drag', async () => {
      const onChange = vi.fn();
      const wrapper = mount(<Slider modelValue={50} onChange={onChange} />);
      await nextTick();

      const button = wrapper.find('.t-slider__button-wrapper');
      const slider = wrapper.find('.t-slider');
      Object.defineProperty(slider.element, 'getBoundingClientRect', {
        value: () => ({ left: 0, top: 0, width: 200, height: 20, right: 200, bottom: 20 }),
      });

      await button.trigger('touchstart', { touches: [{ clientX: 100, clientY: 10 }] });
      await nextTick();

      window.dispatchEvent(
        new TouchEvent('touchmove', { touches: [{ clientX: 150, clientY: 10 } as Touch], bubbles: true }),
      );
      await nextTick();

      window.dispatchEvent(new TouchEvent('touchend', { bubbles: true }));
      await nextTick();

      expect(onChange).toHaveBeenCalled();
    });

    it('onChangeEnd: drag end', async () => {
      const onChangeEnd = vi.fn();
      const wrapper = mount(<Slider modelValue={50} onChangeEnd={onChangeEnd} />);
      await nextTick();

      const button = wrapper.find('.t-slider__button-wrapper');
      const slider = wrapper.find('.t-slider');
      Object.defineProperty(slider.element, 'getBoundingClientRect', {
        value: () => ({ left: 0, top: 0, width: 200, height: 20, right: 200, bottom: 20 }),
      });

      await button.trigger('mousedown', { clientX: 100, clientY: 10 });
      await nextTick();

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 120, clientY: 10, bubbles: true }));
      await nextTick();

      window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
      await nextTick();
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(onChangeEnd).toHaveBeenCalled();
    });

    it('onChangeEnd: mark click', async () => {
      const marks = [0, 50, 100];
      const onChangeEnd = vi.fn();
      const wrapper = mount(<Slider marks={marks} onChangeEnd={onChangeEnd} />);
      await nextTick();
      const markText = wrapper.find('.t-slider__mark-text');
      await markText.trigger('click');
      await nextTick();
      expect(onChangeEnd).toHaveBeenCalled();
    });
  });

  describe('scenarios', () => {
    describe('dragging the selected range', () => {
      const setup = (props: SliderProps = {}) => {
        const onChange = vi.fn();
        const onChangeEnd = vi.fn();
        const wrapper = mount(
          <Slider
            range
            rangeDraggable
            defaultValue={[20, 40]}
            {...props}
            onChange={onChange}
            onChangeEnd={onChangeEnd}
          />,
        );
        const rail = wrapper.get('.t-slider__rail');
        const track = wrapper.get('.t-slider__track');
        Object.defineProperty(rail.element, 'clientWidth', { value: 100 });
        Object.defineProperty(rail.element, 'getBoundingClientRect', {
          value: () => ({ left: 0, width: 100, height: 100 }),
        });
        Object.defineProperty(track.element, 'setPointerCapture', { value: vi.fn() });
        const pointer = (event: string, position: number, pointerId = 1) =>
          track.trigger(event, { pointerId, button: 0, clientX: position, clientY: position });
        return { wrapper, track, pointer, onChange, onChangeEnd };
      };

      // Issue: https://github.com/Tencent/tdesign-vue-next/issues/7198
      it('moves both handles in steps and ignores the click following a drag', async () => {
        const { wrapper, track, pointer, onChange, onChangeEnd } = setup({
          min: 8,
          max: 18,
          step: 0.5,
          defaultValue: [9, 11],
        });
        await pointer('pointerdown', 20);
        await pointer('pointermove', 69);
        await pointer('pointermove', 71);
        expect(onChange).toHaveBeenCalledExactlyOnceWith([14, 16]);
        expect(onChangeEnd).not.toHaveBeenCalled();
        await pointer('pointerup', 71);
        await track.trigger('click', { clientX: 71 });
        expect(onChangeEnd).toHaveBeenCalledExactlyOnceWith([14, 16]);
        expect(onChange).toHaveBeenCalledTimes(1);
        wrapper.unmount();
      });

      it('clamps the entire vertical range at either bound without accumulating rounding errors', async () => {
        const { wrapper, pointer, onChange, onChangeEnd } = setup({
          layout: 'vertical',
          min: -1,
          max: 1,
          step: 0.1,
          defaultValue: [-0.4, 0.2],
        });
        await pointer('pointerdown', 55);
        await pointer('pointermove', -20);
        await pointer('pointermove', 160);
        await pointer('pointermove', 40);
        await pointer('pointerup', 40);
        expect(onChange.mock.calls).toEqual([[[0.4, 1]], [[-1, -0.4]], [[-0.1, 0.5]]]);
        expect(onChangeEnd).toHaveBeenCalledExactlyOnceWith([-0.1, 0.5]);
        wrapper.unmount();
      });

      it('keeps a track click available when the pointer did not drag', async () => {
        const { wrapper, track, pointer, onChangeEnd } = setup();
        await pointer('pointerdown', 25);
        await pointer('pointerup', 25);
        await track.trigger('click', { clientX: 25 });
        expect(onChangeEnd).toHaveBeenCalledExactlyOnceWith([25, 40]);
        wrapper.unmount();
      });

      it('does not commit a drag blocked by the range boundary', async () => {
        const { wrapper, track, pointer, onChange, onChangeEnd } = setup({ defaultValue: [0, 40] });
        await pointer('pointerdown', 20);
        await pointer('pointermove', 10);
        await pointer('pointerup', 10);
        await track.trigger('click', { clientX: 10 });
        expect(onChange).not.toHaveBeenCalled();
        expect(onChangeEnd).not.toHaveBeenCalled();
        wrapper.unmount();
      });

      it.each(['pointercancel', 'lostpointercapture'])(
        'ignores other pointers and stops tracking on %s',
        async (event) => {
          const { wrapper, pointer, onChange, onChangeEnd } = setup();
          await pointer('pointerdown', 30);
          await pointer('pointermove', 60, 2);
          await pointer('pointermove', 40);
          await pointer(event, 40);
          await pointer('pointermove', 50);
          await pointer('pointerup', 50);
          expect(onChange).toHaveBeenCalledExactlyOnceWith([30, 50]);
          expect(onChangeEnd).not.toHaveBeenCalled();
          wrapper.unmount();
        },
      );

      it('cancels a drag when range dragging is turned off', async () => {
        const { wrapper, pointer, onChange, onChangeEnd } = setup();
        await pointer('pointerdown', 30);
        await pointer('pointermove', 40);
        await wrapper.setProps({ rangeDraggable: false });
        await wrapper.setProps({ rangeDraggable: true });
        await pointer('pointermove', 60);
        await pointer('pointerup', 60);
        expect(onChange).toHaveBeenCalledExactlyOnceWith([30, 50]);
        expect(onChangeEnd).not.toHaveBeenCalled();
        wrapper.unmount();
      });

      it.each([{ rangeDraggable: false }, { disabled: true }, { range: false, defaultValue: 30 }])(
        'does not drag the track with %o',
        async (props) => {
          const { wrapper, pointer, onChange, onChangeEnd } = setup(props);
          await pointer('pointerdown', 30);
          await pointer('pointermove', 60);
          await pointer('pointerup', 60);
          expect(onChange).not.toHaveBeenCalled();
          expect(onChangeEnd).not.toHaveBeenCalled();
          wrapper.unmount();
        },
      );
    });

    // Issue: https://github.com/Tencent/tdesign-vue-next/issues/5832
    it.each([0, 50])('restores slider value %i after empty input on blur', async (value) => {
      const onChange = vi.fn();
      const onBlur = vi.fn();
      const wrapper = mount(<Slider defaultValue={value} inputNumberProps={{ onBlur }} onChange={onChange} />);
      await nextTick();
      const input = wrapper.find('input');
      await input.trigger('focus');
      await input.setValue('');
      await input.trigger('blur');
      expect((input.element as HTMLInputElement).value).toBe(String(value));
      expect(onBlur).toHaveBeenCalledExactlyOnceWith(undefined, { e: expect.any(FocusEvent) });
      expect(onChange).not.toHaveBeenCalled();
      wrapper.unmount();
    });

    // Issue: https://github.com/Tencent/tdesign-vue-next/issues/5832
    it.each([
      [0, 50],
      [50, 50],
    ])('restores each range input after empty input on blur (%i, %i)', async (first, second) => {
      const values = [first, second];
      const onChange = vi.fn();
      const wrapper = mount(<Slider range modelValue={values} inputNumberProps onChange={onChange} />);
      await nextTick();
      const inputs = wrapper.findAll('input');
      for (const input of inputs) {
        await input.trigger('focus');
        await input.setValue('');
        await input.trigger('blur');
        expect(inputs.map(({ element }) => (element as HTMLInputElement).value)).toEqual(values.map(String));
      }
      expect(onChange).not.toHaveBeenCalled();
      wrapper.unmount();
    });

    describe('showStep with step', () => {
      it.each([1, 2, 5, 10, 20, 25, 50, 100])('renders the expected tick count when step is %i', async (step) => {
        const wrapper = mount(<Slider showStep step={step} />);
        await nextTick();
        expect(wrapper.findAll('.t-slider__stop')).toHaveLength(100 / step - 1);
      });
    });
  });
});
