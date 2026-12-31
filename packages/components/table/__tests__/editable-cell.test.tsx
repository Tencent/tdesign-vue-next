import { nextTick, ref } from 'vue';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { Input, Table } from '@tdesign/components';
import type { PrimaryTableOnEditedContext, TableRowData } from '@tdesign/components';

describe('EditableCell', () => {
  let wrapper: VueWrapper<any>;

  afterEach(() => {
    wrapper?.unmount();
  });

  describe('scenarios', () => {
    describe('async validation', () => {
      // The name is checked asynchronously, for example by a server, the city is not
      const mountEditableTable = (keepEditMode = false) => {
        const data = ref<TableRowData[]>([{ id: 1, name: 'Alice', city: 'Paris' }]);
        let finishValidate: (valid: boolean) => void;
        const validator = () =>
          new Promise<boolean>((resolve) => {
            finishValidate = resolve;
          });
        // Updates the data in the same way as the editable cell demo
        const onEdited = vi.fn((context: PrimaryTableOnEditedContext<TableRowData>) => {
          data.value.splice(context.rowIndex, 1, context.newRowData);
        });
        const edit = { component: Input, onEdited, keepEditMode };
        const columns = [
          { colKey: 'name', title: 'name', edit: { ...edit, rules: [{ validator, message: 'taken' }] } },
          { colKey: 'city', title: 'city', edit },
        ];
        wrapper = mount(
          { render: () => <Table rowKey="id" data={data.value} columns={columns} /> },
          { attachTo: document.body },
        );
        const editCell = async (colIndex: number, value: string) => {
          const cell = wrapper.findAll('tbody td')[colIndex];
          if (!keepEditMode) await cell.find('.t-table__cell--editable').trigger('click');
          await cell.find('input').setValue(value);
        };
        const clickOutside = async () => {
          document.body.click();
          await flushPromises();
        };
        const finish = async (valid: boolean) => {
          finishValidate(valid);
          await flushPromises();
          await nextTick();
        };
        return { data, onEdited, editCell, clickOutside, finish };
      };

      it.each([false, true])(
        'keeps the edit of another cell saved in the meantime (keepEditMode: %s)',
        async (keepEditMode) => {
          const { data, onEdited, editCell, clickOutside, finish } = mountEditableTable(keepEditMode);
          await editCell(0, 'Anna');
          await editCell(1, 'Berlin');
          await clickOutside();
          expect(data.value[0]).toEqual({ id: 1, name: 'Alice', city: 'Berlin' });

          await finish(true);
          expect(onEdited).toHaveBeenCalledTimes(2);
          expect(onEdited.mock.calls[1][0]).toMatchObject({
            trigger: 'document',
            row: { name: 'Alice', city: 'Berlin' },
            newRowData: { name: 'Anna', city: 'Berlin' },
          });
          expect(data.value[0]).toEqual({ id: 1, name: 'Anna', city: 'Berlin' });
        },
      );

      it('does not save a value that fails the validation', async () => {
        const { data, onEdited, editCell, clickOutside, finish } = mountEditableTable();
        await editCell(0, 'Anna');
        await clickOutside();
        await finish(false);

        expect(onEdited).not.toHaveBeenCalled();
        expect(data.value[0].name).toBe('Alice');
      });
    });
  });
});
