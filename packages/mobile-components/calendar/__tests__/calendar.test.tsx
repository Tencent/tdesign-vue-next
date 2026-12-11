import { ref } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Button from '../../button/index';
import Calendar from '../calendar';
import type { TDate } from '../type';
import { sleep } from '../../shared/util';
import Popup from '../../popup';
import ConfigProvider from '../../config-provider';

enableAutoUnmount(afterEach);

const prefix = 't';
const name = `${prefix}-calendar`;

const raw = '日一二三四五六';
const year = 2022;
const month = 0;
const day = 15;
const minDate = new Date(year, month, 1);
const maxDate = new Date(year, month, 31);
const value = new Date(year, month, day);
const rangeValue = [new Date(year, month, day)];
const confirmBtn = 'confirmBtn';

const dayFormat = (date: Date | number | string | number[], character?: string) => {
  const D = new Date(date as string | number);
  const year = D.getFullYear();
  const month = D.getMonth() + 1;
  const dates = D.getDate();
  return [year, month, dates].join(character);
};

describe('Calendar', () => {
  // 等待弹层异步任务结束，由 enableAutoUnmount 卸载并清理 Teleport 节点。
  afterEach(async () => {
    await sleep(300);
  });

  describe('props', () => {
    it('allowSameDay[boolean]', async () => {
      const mountCalendar = (allowSameDay?: boolean) =>
        mount(<Calendar visible={true} type="range" allowSameDay={allowSameDay} minDate={minDate} maxDate={maxDate} />);

      // allowSameDay = true：起止可选择同一天，两次点击同一日期得到 start-end
      const wrapper = mountCalendar(true);
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      await $dates[2].trigger('click');
      await $dates[2].trigger('click');
      // 交互后内容已 teleport 到 body，从 document 查询
      const $startEnd = document.querySelector(`.${name}__dates-item--start-end`);
      expect($startEnd).not.toBeNull();
      expect($startEnd.textContent).toBe('3');
      wrapper.unmount();

      // 默认 allowSameDay = false：再次点击同一日期视为重新开始选择，仅保留 start
      const wrapper2 = mountCalendar();
      const $dates2 = wrapper2.findAll(`.${name}__dates-item`);
      await $dates2[2].trigger('click');
      await $dates2[2].trigger('click');
      expect(document.querySelector(`.${name}__dates-item--start-end`)).toBeNull();
      const $start = document.querySelector(`.${name}__dates-item--start`);
      expect($start).not.toBeNull();
      expect($start.textContent).toBe('3');
    });

    it('confirmBtn[string]', async () => {
      const wrapper = mount(<Calendar visible={true} value={value} confirmBtn={confirmBtn} />);
      const $confirmBtn = wrapper.find(`.${name}__footer`);
      expect($confirmBtn.text()).toEqual(confirmBtn);
    });

    it('confirmBtn[object]', async () => {
      const wrapper = mount(<Calendar visible={true} value={value} confirmBtn={{ content: '确定' }} />);
      const $confirmBtn = wrapper.find(`.${name}__footer`);
      expect($confirmBtn.text()).toEqual('确定');
    });

    it('confirmBtn[function]', async () => {
      const wrapper = mount(<Calendar visible={true} value={value} confirmBtn={(() => '确认完成') as any} />);
      const $confirmBtn = wrapper.find(`.${name}__footer`);
      expect($confirmBtn.text()).toEqual('确认完成');
    });

    // useTNodeJSX 将 null 转为 undefined，模板随后使用默认空字符串并渲染确认按钮。
    it.todo('confirmBtn[null]');
    it('confirmBtn[slot]', async () => {
      const wrapper = mount(<Calendar visible={true} value={value} />, {
        slots: {
          confirmBtn,
        },
      });
      const $confirmBtn = wrapper.find(`.${name}__footer`);
      expect($confirmBtn.text()).toEqual(confirmBtn);
    });

    it('firstDayOfWeek[number]', async () => {
      const firstDayOfWeek = 1;
      const wrapper = mount(<Calendar visible={true} value={value} firstDayOfWeek={firstDayOfWeek} />);
      const $firstDay = wrapper.find(`.${name}__days-item`);
      expect($firstDay.text()).toEqual(raw.split('')[firstDayOfWeek]);
    });

    it('format[function]', async () => {
      const suffix = '¥60'; // 每一个日期后均自定义 suffix = '¥60'
      const format = (day: TDate) => {
        day.suffix = suffix;
        return day;
      };
      const wrapper = mount(
        <Calendar visible={true} value={value} format={format} minDate={minDate} maxDate={maxDate} />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item-suffix`);
      expect($dates).toHaveLength(31);
      $dates.forEach((item) => {
        expect(item.text()).toEqual(suffix);
      });
    });

    it('maxDate[Date]', async () => {
      // minDate ~ maxDate 跨 1/2/3 三个月，平铺渲染 3 个完整月份
      const wrapper = mount(
        <Calendar visible={true} value={value} minDate={minDate} maxDate={new Date(2022, 2, 15)} />,
      );
      expect(wrapper.findAll(`.${name}__month`)).toHaveLength(3);
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      // 3 个整月：31 + 28 + 31
      expect($dates).toHaveLength(90);
      // maxDate 当天可选，次日及之后禁用
      expect($dates[31 + 28 + 14].classes()).not.toContain(`${name}__dates-item--disabled`);
      expect($dates[31 + 28 + 15].classes()).toContain(`${name}__dates-item--disabled`);
    });

    it('maxDate[number]', async () => {
      const wrapper = mount(
        <Calendar visible={true} value={value} minDate={minDate} maxDate={new Date(2022, 0, 20).getTime()} />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      expect($dates).toHaveLength(31);
      // 时间戳入参与 Date 入参一致：20 日（含）之前可选，之后禁用
      expect($dates[19].classes()).not.toContain(`${name}__dates-item--disabled`);
      expect($dates[20].classes()).toContain(`${name}__dates-item--disabled`);
    });

    it('minDate[Date]', async () => {
      const wrapper = mount(
        <Calendar visible={true} value={value} minDate={new Date(2022, 0, 10)} maxDate={maxDate} />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      // minDate 不裁剪当月渲染天数，仅影响可选范围：10 日（含）之前禁用
      expect($dates).toHaveLength(31);
      expect($dates[8].classes()).toContain(`${name}__dates-item--disabled`);
      expect($dates[9].classes()).not.toContain(`${name}__dates-item--disabled`);
    });

    it('minDate[number]', async () => {
      const wrapper = mount(
        <Calendar visible={true} value={value} minDate={new Date(2022, 0, 10).getTime()} maxDate={maxDate} />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      // 时间戳入参与 Date 入参一致：月初至 9 日均禁用
      expect($dates[0].classes()).toContain(`${name}__dates-item--disabled`);
      expect($dates[9].classes()).not.toContain(`${name}__dates-item--disabled`);
    });

    it('readonly[boolean]', async () => {
      const onSelect = vi.fn();
      const wrapper = mount(
        <Calendar visible={true} value={value} readonly minDate={minDate} maxDate={maxDate} onSelect={onSelect} />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      // 默认选中 2022/1/15
      expect($dates[day - 1].classes()).toContain(`${name}__dates-item--selected`);

      // 只读状态点击其它日期不改变选中值，也不触发 select
      await $dates[2].trigger('click');
      expect(onSelect).toHaveBeenCalledTimes(0);
      expect($dates[2].classes()).not.toContain(`${name}__dates-item--selected`);
      expect($dates[day - 1].classes()).toContain(`${name}__dates-item--selected`);
    });

    const switchMinDate = new Date(2021, 11, 1);
    const switchMaxDate = new Date(2022, 1, 28);

    it('switchMode[none]', () => {
      // none（默认）：平铺展示所有月份，无切换头部
      const wrapper = mount(<Calendar visible={true} value={value} minDate={switchMinDate} maxDate={switchMaxDate} />);
      expect(wrapper.find(`.${name}-header`).exists()).toBe(false);
      expect(wrapper.findAll(`.${name}__month`)).toHaveLength(3);
    });

    it('switchMode[month]', async () => {
      const onPanelChange = vi.fn();
      // 按月切换：仅上月/下月两个切换按钮，只展示单月日期区
      const wrapper = mount(
        <Calendar
          visible={true}
          value={value}
          switchMode="month"
          minDate={switchMinDate}
          maxDate={switchMaxDate}
          onPanelChange={onPanelChange}
        />,
      );
      expect(wrapper.find(`.${name}-header`).exists()).toBe(true);
      expect(wrapper.findAll(`.${name}-header__icon`)).toHaveLength(2);
      expect(wrapper.findAll(`.${name}__dates`)).toHaveLength(1);
      expect(wrapper.find(`.${name}-header__title`).text()).toContain('2022');

      // 切换到下一月，触发 panelChange 并展示新月份数据
      await wrapper.findAll(`.${name}-header__icon`)[1].trigger('click');
      expect(onPanelChange).toHaveBeenCalledWith({ year: 2022, month: 2 });
      // 交互后内容已 teleport 到 body，从 document 查询
      expect(document.querySelector(`.${name}-header__title`).textContent).toContain('2022 年 2');
    });

    it('switchMode[year-month]', () => {
      // 额外支持切年，共 4 个切换按钮
      const wrapper = mount(
        <Calendar
          visible={true}
          value={value}
          switchMode="year-month"
          minDate={switchMinDate}
          maxDate={switchMaxDate}
        />,
      );
      expect(wrapper.findAll(`.${name}-header__icon`)).toHaveLength(4);
    });

    it('title[string]', async () => {
      const title = '选择出发日期';
      const wrapper = mount(<Calendar title={title} />);
      const $title = wrapper.find(`.${name}__title`);
      expect($title.text()).toEqual(title);

      // 不传 title 时使用全局配置的默认标题
      const wrapper2 = mount(<Calendar />);
      expect(wrapper2.find(`.${name}__title`).text()).toEqual('请选择日期');
    });

    it('title[function]', async () => {
      const wrapper = mount(<Calendar title={() => '自定义标题'} />);
      const $title = wrapper.find(`.${name}__title`);
      expect($title.text()).toEqual('自定义标题');
    });

    it('title[slot]', () => {
      const wrapper = mount(Calendar, {
        props: { usePopup: false, minDate, maxDate },
        slots: { title: () => <span class="slot-title">插槽标题</span> },
      });
      expect(wrapper.find(`.${name}__title .slot-title`).text()).toBe('插槽标题');
    });

    it('type[single]', async () => {
      const wrapper = mount(Calendar, { props: { usePopup: false, value, minDate, maxDate } });
      await wrapper.findAll(`.${name}__dates-item`)[2].trigger('click');
      expect(wrapper.findAll(`.${name}__dates-item--selected`)).toHaveLength(1);
      expect(wrapper.find(`.${name}__dates-item--selected`).text()).toBe('3');
    });

    it('type[multiple]', async () => {
      const wrapper = mount(Calendar, {
        props: { usePopup: false, type: 'multiple', value: [value], minDate, maxDate },
      });
      await wrapper.findAll(`.${name}__dates-item`)[2].trigger('click');
      expect(wrapper.findAll(`.${name}__dates-item--selected`)).toHaveLength(2);
      await wrapper.findAll(`.${name}__dates-item`)[2].trigger('click');
      expect(wrapper.findAll(`.${name}__dates-item--selected`)).toHaveLength(1);
      expect(wrapper.find(`.${name}__dates-item--selected`).text()).toBe('15');
    });

    it('type[range]', async () => {
      // type = 'range'
      const onSelect = vi.fn();
      const time = ref('');
      const onConfirm = vi.fn((e) => {
        time.value = e;
      });
      const wrapper = mount(
        <Calendar
          visible={true}
          value={rangeValue}
          type="range"
          minDate={minDate}
          maxDate={maxDate}
          onConfirm={onConfirm}
          onSelect={onSelect}
        />,
      );
      const $dates = wrapper.findAll(`.t-calendar__dates-item`);
      expect($dates).toHaveLength(31);

      // 默认日期是2022/1/15， 模拟点选第2项(3号)，和第8项(9号)
      const selectFirstIndex = 2;
      const selectLastIndex = 8;
      await $dates[selectFirstIndex].trigger('click');
      await $dates[selectLastIndex].trigger('click');
      expect(onSelect).toHaveBeenCalledTimes(2);

      // confirm
      const $button = wrapper.findComponent(Button);
      await $button.trigger('click');

      expect(dayFormat(time.value[0])).toEqual(dayFormat([year, month + 1, selectFirstIndex + 1]));
      expect(dayFormat(time.value[1])).toEqual(dayFormat([year, month + 1, selectLastIndex + 1]));
    });

    it('usePopup[boolean]', async () => {
      const wrapper = mount(<Calendar usePopup={false} value={value} />);
      // 非弹窗模式直接渲染日历模板
      expect(wrapper.find(`.${name}`).exists()).toBeTruthy();
      expect(wrapper.findComponent({ name: 'TPopup' }).exists()).toBeFalsy();
    });

    it('value[number]', () => {
      const wrapper = mount(Calendar, { props: { usePopup: false, value: value.getTime(), minDate, maxDate } });
      expect(wrapper.find(`.${name}__dates-item--selected`).text()).toBe('15');
    });

    it('value[array]', () => {
      const wrapper = mount(Calendar, {
        props: {
          usePopup: false,
          type: 'multiple',
          value: [value, new Date(year, month, 20).getTime()],
          minDate,
          maxDate,
        },
      });
      expect(wrapper.findAll(`.${name}__dates-item--selected`).map((item) => item.text())).toEqual(['15', '20']);
    });

    it('value[Date]', async () => {
      const wrapper = mount(Calendar, { props: { usePopup: false, value, minDate, maxDate } });
      expect(wrapper.find(`.${name}__dates-item--selected`).text()).toBe('15');
      await wrapper.setProps({ value: new Date(year, month, 20) });
      expect(wrapper.find(`.${name}__dates-item--selected`).text()).toBe('20');
    });

    // calendar.tsx 和 template.tsx 仅消费 value，尚未接入受控属性 modelValue 的数字时间戳形式。
    it.todo('modelValue[number]');
    // 同上，multiple/range 场景的数组形式。
    it.todo('modelValue[array]');
    // 同上，Date 对象形式。
    it.todo('modelValue[Date]');
    // 组件尚未实现 defaultValue 非受控初值，选中值当前仅由 value 驱动。
    it.todo('defaultValue[number]');
    // 同上，multiple/range 场景的数组形式。
    it.todo('defaultValue[array]');
    // 同上，Date 对象形式。
    it.todo('defaultValue[Date]');

    it('visible[boolean]', async () => {
      const wrapper = mount(Calendar, {
        props: {
          visible: false,
        },
      });
      expect(wrapper.findComponent(Popup).props('visible')).toBe(false);
      await wrapper.setProps({
        visible: true,
      });
      expect(wrapper.findComponent(Popup).props('visible')).toBe(true);
    });
  });

  describe('events', () => {
    // confirmBtn=null 尚未透传到模板，主组件无法进入无确认按钮时的 change 分支。
    it.todo('change');

    it('close', async () => {
      const onClose = vi.fn();
      const wrapper = mount(Calendar, { props: { visible: true, minDate, maxDate, onClose } });
      await wrapper.find(`.${name}__close-btn`).trigger('click');
      expect(onClose).toHaveBeenCalledWith('close-btn');
    });

    it('panelChange', async () => {
      const onPanelChange = vi.fn();
      const wrapper = mount(Calendar, {
        props: { usePopup: false, switchMode: 'month', minDate, maxDate: new Date(year, 2, 31), value, onPanelChange },
      });
      await wrapper.findAll(`.${name}-header__icon`)[1].trigger('click');
      expect(onPanelChange).toHaveBeenCalledTimes(1);
      expect(onPanelChange).toHaveBeenCalledWith({ year, month: 2 });
    });

    it('scroll', async () => {
      const onScroll = vi.fn();
      const wrapper = mount(Calendar, { props: { usePopup: false, minDate, maxDate, onScroll } });
      await wrapper.find(`.${name}__months`).trigger('scroll');
      expect(onScroll).toHaveBeenCalledTimes(1);
      expect(onScroll).toHaveBeenCalledWith({ e: expect.any(Event) });
    });

    it('confirm', async () => {
      const time = ref('');
      const character = '-';
      const onClose = vi.fn();
      const onConfirm = vi.fn((e) => {
        time.value = dayFormat(e, character);
      });
      const wrapper = mount(<Calendar visible={true} value={value} onConfirm={onConfirm} onClose={onClose} />);
      const $button = wrapper.findComponent(Button);
      await $button.trigger('click');
      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(time.value).toEqual([year, month + 1, day].join(character));
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledWith('confirm-btn');
    });

    it('select', async () => {
      const time = ref('');
      const character = '-';
      const onConfirm = vi.fn((e) => {
        time.value = dayFormat(e, character);
      });

      const selectTime = ref('');
      const onSelect = vi.fn((e) => {
        selectTime.value = dayFormat(e, character);
      });
      const wrapper = mount(
        <Calendar
          visible={true}
          value={value}
          minDate={minDate}
          maxDate={maxDate}
          onSelect={onSelect}
          onConfirm={onConfirm}
        />,
      );
      const $dates = wrapper.findAll(`.${name}__dates-item`);
      expect($dates).toHaveLength(31);

      // 默认日期是2022/1/15， 模拟点选第2项，触发 onSelect 事件，此时选中日期为2022/1/3
      const selectIndex = 2;
      await $dates[selectIndex].trigger('click');
      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(selectTime.value).toEqual([year, month + 1, selectIndex + 1].join(character));
      const $button = wrapper.findComponent(Button);
      await $button.trigger('click');
      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(selectTime).toEqual(time);
    });
  });

  describe('globalConfig', () => {
    it('calendar', () => {
      const wrapper = mount(
        <ConfigProvider globalConfig={{ calendar: { title: '选择出行日期', confirm: '好滴' } }}>
          <Calendar visible value={value} minDate={minDate} maxDate={maxDate} />
        </ConfigProvider>,
      );
      expect(wrapper.find(`.${name}__title`).text()).toBe('选择出行日期');
      expect(wrapper.findComponent(Button).text()).toBe('好滴');
    });
  });
});
