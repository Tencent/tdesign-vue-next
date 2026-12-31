// @ts-nocheck
import { defineComponent, ref, nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import { PrimaryTable } from '@tdesign/components/table';

const COLUMNS = [
  { colKey: 'id', title: 'id' },
  { colKey: 'name', title: 'name' },
];

function createData(total: number) {
  return Array.from({ length: total }, (_, index) => ({ id: index + 1, name: `row-${index + 1}` }));
}

function mountTable(total: number, pagination?: Record<string, unknown>) {
  const data = ref(createData(total));
  const paginationRef = ref(pagination);

  const TableDemo = defineComponent({
    setup() {
      return () => <PrimaryTable rowKey="id" data={data.value} columns={COLUMNS} pagination={paginationRef.value} />;
    },
  });

  return { wrapper: mount(TableDemo), data, pagination: paginationRef };
}

const getRenderedIds = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('tbody tr').map((tr) => tr.findAll('td')[0].text());

describe('table data in-place update', () => {
  it('splice refreshes rows without pagination', async () => {
    const { wrapper, data } = mountTable(10);
    await nextTick();
    expect(getRenderedIds(wrapper).length).toBe(10);

    data.value.splice(0, 1);
    await nextTick();

    const ids = getRenderedIds(wrapper);
    expect(ids.length).toBe(9);
    expect(ids[0]).toBe('2');
  });

  it('splice refreshes rows with uncontrolled pagination', async () => {
    const { wrapper, data } = mountTable(100, { defaultPageSize: 20, defaultCurrent: 1, total: 100 });
    await nextTick();
    expect(getRenderedIds(wrapper)[0]).toBe('1');

    data.value.splice(0, 1);
    await nextTick();

    const ids = getRenderedIds(wrapper);
    expect(ids.length).toBe(20);
    expect(ids[0]).toBe('2');
  });

  it('splice refreshes rows with controlled pagination', async () => {
    const { wrapper, data } = mountTable(100, { current: 1, pageSize: 20, total: 100 });
    await nextTick();
    expect(getRenderedIds(wrapper)[0]).toBe('1');

    data.value.splice(0, 1);
    await nextTick();

    const ids = getRenderedIds(wrapper);
    expect(ids.length).toBe(20);
    expect(ids[0]).toBe('2');
  });
});
