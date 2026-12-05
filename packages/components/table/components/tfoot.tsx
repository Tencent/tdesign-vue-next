import { SetupContext, h, defineComponent, PropType, toRefs, ref, onMounted, onUpdated } from 'vue';
import { get, isString, isFunction } from 'lodash-es';
import { useResizeObserver, useTNodeJSX } from '@tdesign/shared-hooks';

import { BaseTableCellParams, RowspanColspan, TableRowData, TdBaseTableProps } from '../type';
import { formatRowAttributes, formatRowClassNames } from '../utils';
import { getColumnFixedStyles } from '../hooks/useFixed';
import useRowspanAndColspan, { getCellKey } from '../hooks/useRowspanAndColspan';
import { RowAndColFixedPosition } from '../types';
import useClassName from '../hooks/useClassName';
import { Styles } from '../../common';

export interface TFootProps {
  rowKey: string;
  // 是否固定表尾
  isFixedFooter: boolean;
  // 固定列 left/right 具体值
  rowAndColFixedPosition: RowAndColFixedPosition;
  footData: TdBaseTableProps['footData'];
  columns: TdBaseTableProps['columns'];
  rowAttributes: TdBaseTableProps['rowAttributes'];
  rowClassName: TdBaseTableProps['rowClassName'];
  // 表尾吸底内容宽度
  thWidthList?: { [colKey: string]: number };
  footerSummary?: TdBaseTableProps['footerSummary'];
  rowspanAndColspanInFooter: TdBaseTableProps['rowspanAndColspanInFooter'];

  // 是否虚拟滚动
  virtualScroll?: boolean;
  // 非固定表尾在虚拟列表完整内容末尾的位置
  virtualScrollHeight?: number;
}

export default defineComponent({
  name: 'TFoot',

  props: {
    rowKey: String,
    isFixedFooter: Boolean,
    rowAndColFixedPosition: Map as PropType<TFootProps['rowAndColFixedPosition']>,
    footData: Array as PropType<TFootProps['footData']>,
    columns: Array as PropType<TFootProps['columns']>,
    rowAttributes: [Array, Object, Function] as PropType<TFootProps['rowAttributes']>,
    rowClassName: [Array, String, Object, Function] as PropType<TFootProps['rowClassName']>,
    thWidthList: [Object] as PropType<TFootProps['thWidthList']>,
    footerSummary: [String, Function] as PropType<TFootProps['footerSummary']>,
    rowspanAndColspanInFooter: Function as PropType<TFootProps['rowspanAndColspanInFooter']>,
    virtualScroll: Boolean,
    virtualScrollHeight: Number,
  },

  // eslint-disable-next-line
  setup(props: TFootProps, context: SetupContext) {
    const footerRef = ref<HTMLTableSectionElement>();
    const spacerRef = ref<HTMLTableSectionElement>();
    const bodyRef = ref<HTMLElement>();
    const bodyHeight = ref(0);
    const updateBodyHeight = () => {
      if (props.virtualScrollHeight !== undefined) {
        bodyRef.value = (spacerRef.value || footerRef.value)?.previousElementSibling as HTMLElement;
        bodyHeight.value = bodyRef.value?.offsetHeight || 0;
      }
    };
    onMounted(updateBodyHeight);
    onUpdated(updateBodyHeight);
    useResizeObserver(bodyRef, updateBodyHeight);
    const renderTNode = useTNodeJSX();
    const classnames = useClassName();
    const { footData, columns, rowKey, rowspanAndColspanInFooter } = toRefs(props);
    const { skipSpansMap } = useRowspanAndColspan(footData, columns, rowKey, rowspanAndColspanInFooter);
    const renderTFootCell = (p: BaseTableCellParams<TableRowData>) => {
      const { col, row } = p;
      if (isFunction(col.foot)) {
        return col.foot(h, p);
      }
      if (isString(col.foot) && context.slots[col.foot]) {
        return context.slots[col.foot](p) || col.foot;
      }
      return col.foot || get(row, col.colKey);
    };

    return () => {
      if (!columns.value) return null;
      // 虚拟滚动情况下，不使用 sticky 定位，外部通过 affix 实现 footer
      const footerClasses = [
        classnames.tableFooterClasses.footer,
        { [classnames.tableFooterClasses.fixed]: props.isFixedFooter },
      ];
      const footerDomList = props.footData?.map((row, rowIndex) => {
        const trAttributes = formatRowAttributes(props.rowAttributes, { row, rowIndex, type: 'foot' });
        // 自定义行类名
        const customClasses = formatRowClassNames(
          props.rowClassName,
          { row, rowIndex, type: 'foot' },
          rowKey.value || 'id',
        );
        return (
          <tr {...trAttributes} key={rowIndex} class={customClasses}>
            {columns.value.map((col, colIndex) => {
              // 合并单元格过滤
              const cellSpans: RowspanColspan = {};
              let spanState = null;
              if (skipSpansMap.value.size) {
                const cellKey = getCellKey(row, rowKey.value, col.colKey, colIndex, rowIndex);
                spanState = skipSpansMap.value.get(cellKey) || {};
                spanState?.rowspan > 1 && (cellSpans.rowspan = spanState.rowspan);
                spanState?.colspan > 1 && (cellSpans.colspan = spanState.colspan);
                if (spanState.skipped) return null;
              }
              const tdStyles = getColumnFixedStyles(
                col,
                colIndex,
                props.rowAndColFixedPosition,
                classnames.tableColFixedClasses,
              );
              const style: Styles = { ...tdStyles.style };
              if (props.thWidthList?.[col.colKey]) {
                style.width = `${props.thWidthList[col.colKey]}px`;
              }
              return (
                <td {...{ key: col.colKey, ...cellSpans }} class={tdStyles.classes} style={style}>
                  {renderTFootCell({
                    row,
                    rowIndex,
                    col,
                    colIndex,
                  })}
                </td>
              );
            })}
          </tr>
        );
      });
      const footerSummary = renderTNode('footerSummary');
      // 都不存在，则不需要渲染 footer
      if (!footerSummary && (!props.footData || !props.footData.length)) return null;
      const footer = (
        <tfoot ref={footerRef} class={footerClasses} style={{ visibility: props.virtualScroll ? 'hidden' : 'visible' }}>
          {footerSummary && (
            <tr class={classnames.tableFullRowClasses.base}>
              <td colspan={columns.value.length}>
                <div class={classnames.tableFullRowClasses.innerFullElement}>{footerSummary}</div>
              </td>
            </tr>
          )}
          {footerDomList}
        </tfoot>
      );
      if (props.virtualScrollHeight === undefined) return footer;
      // 用实际表格占位补齐未渲染行的高度，确保非固定表尾位于完整虚拟列表末尾。
      return [
        <tbody ref={spacerRef} aria-hidden="true">
          <tr>
            <td
              colspan={columns.value.length}
              style={{
                height: `${Math.max(0, props.virtualScrollHeight - bodyHeight.value)}px`,
                padding: 0,
                border: 0,
              }}
            />
          </tr>
        </tbody>,
        footer,
      ];
    };
  },
});
