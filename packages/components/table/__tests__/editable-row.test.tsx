import { flushPromises, mount } from '@vue/test-utils';
import { markRaw } from 'vue';
import { Input } from '../../input';
import { Table, type PrimaryTableInstanceFunctions } from '..';

describe('Table validateRowData', () => {
  it('rebuilds table errors for editable rows and skips rows without registered cells', async () => {
    const wrapper = mount(Table, {
      props: {
        data: [
          { id: 1, name: '' },
          { id: 2, name: '' },
        ],
        rowKey: 'id',
        editableRowKeys: [1],
        columns: [
          {
            colKey: 'name',
            edit: { component: markRaw(Input), rules: [{ required: true, message: '不能为空' }] },
          },
        ],
      },
    });
    const table = wrapper.vm as unknown as PrimaryTableInstanceFunctions;
    const { result } = await table.validateTableData();
    expect(Object.keys(result)).toEqual(['1__name']);
    expect(await table.validateRowData(2)).toEqual({ trigger: 'parent', result: [] });
    await flushPromises();
    expect(wrapper.find('.t-is-error').exists()).toBe(true);

    await wrapper.find('tbody input').setValue('张三');
    await flushPromises();
    expect(await table.validateTableData()).toEqual({ result: {} });
    await flushPromises();
    expect(wrapper.find('.t-is-error').exists()).toBe(false);
    wrapper.unmount();
  });

  it.each(['table', 'row'])('preserves other errors after %s validation and clears corrected cells', async (mode) => {
    const data = [
      { key: 'row__1', name: '' },
      { key: 'row', name: '' },
    ];
    const wrapper = mount(Table, {
      props: {
        data,
        rowKey: 'key',
        editableRowKeys: data.map((row) => row.key),
        columns: [
          {
            colKey: 'name',
            edit: {
              component: markRaw(Input),
              keepEditMode: true,
              rules: [{ required: true, message: '不能为空' }],
            },
          },
        ],
      },
    });
    const table = wrapper.vm as unknown as PrimaryTableInstanceFunctions;
    const errors = () => wrapper.findAll('tbody tr').map((row) => row.find('.t-is-error').exists());
    if (mode === 'table') {
      await table.validateTableData();
    } else {
      await table.validateRowData('row__1');
    }
    await flushPromises();
    expect(errors()).toEqual([true, mode === 'table']);

    const { result } = await table.validateRowData('row');
    await flushPromises();
    expect(result).toHaveLength(1);
    expect(errors()).toEqual([true, true]);

    await wrapper.findAll('tbody input')[1].setValue('张三');
    await flushPromises();
    expect((await table.validateRowData('row')).result).toEqual([]);
    await flushPromises();
    expect(errors()).toEqual([true, false]);
    wrapper.unmount();
  });
});
