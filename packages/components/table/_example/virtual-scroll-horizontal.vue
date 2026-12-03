<template>
  <!-- 表格外层需要限制宽度（如 width: 100%），保证表格内容区域出现横向滚动条，横向虚拟滚动才能生效 -->
  <div class="tdesign-demo-block-column" style="width: 100%">
    <t-space align="center" break-line>
      <t-checkbox v-model="horizontal">开启横向虚拟滚动</t-checkbox>
      <t-radio-group v-model="columnCount" variant="default-filled">
        <t-radio-button v-for="count in columnCountOptions" :key="count" :value="count">{{ count }} 列</t-radio-button>
      </t-radio-group>
      <t-button variant="outline" @click="scrollToColumn">滚动到第 {{ targetColumnIndex }} 列</t-button>
    </t-space>
    <div>
      当前共 {{ data.length }} 行 × {{ columns.length }} 列，表格内容区实际渲染单元格数量：<b>{{
        renderedCellCount
      }}</b>
    </div>
    <!--
      1. scroll.type 为 virtual 时，设置 scroll.horizontal 为 true 即可开启横向虚拟滚动（列虚拟滚动）
      2. 横向虚拟滚动依赖列宽计算列位置，请尽量为每一列设置数字或像素宽度
      3. 当列数量小于或等于 scroll.columnThreshold（默认 30）时，不会开启横向虚拟滚动
      4. scroll.columnBufferSize 表示可视区域左右两侧额外渲染的列数，默认 5
    -->
    <div ref="wrapperRef">
      <t-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :data="data"
        :height="400"
        :scroll="scroll"
        bordered
        @scroll="onScroll"
      />
    </div>
  </div>
</template>

<script lang="tsx" setup>
import { computed, onMounted, ref, watch } from 'vue';
import type { TableProps, TableInstanceFunctions } from 'tdesign-vue-next';

const columnCountOptions = [100, 300, 1000];
const horizontal = ref(true);
const columnCount = ref(300);
const tableRef = ref<TableInstanceFunctions>(null);
const wrapperRef = ref<HTMLDivElement>(null);
const renderedCellCount = ref(0);

const scroll = computed<TableProps['scroll']>(() => ({
  type: 'virtual',
  rowHeight: 47,
  bufferSize: 10,
  isFixedRowHeight: true,
  // 开启横向虚拟滚动
  horizontal: horizontal.value,
  columnBufferSize: 5,
}));

const columns = computed<TableProps['columns']>(() => {
  const list: TableProps['columns'] = [{ colKey: 'serial-number', title: '序号', width: 80, fixed: 'left' }];
  for (let i = 1; i <= columnCount.value; i++) {
    list.push({ colKey: `field${i}`, title: `字段 ${i}`, width: 120, ellipsis: true });
  }
  list.push({
    colKey: 'operation',
    title: '操作',
    width: 100,
    fixed: 'right',
    cell: () => <t-link theme="primary">查看</t-link>,
  });
  return list;
});

const data = computed<TableProps['data']>(() => {
  const list: TableProps['data'] = [];
  for (let i = 0; i < 1000; i++) {
    const row: TableProps['data'][number] = { id: i + 1 };
    for (let j = 1; j <= columnCount.value; j++) {
      row[`field${j}`] = `${i + 1}-${j}`;
    }
    list.push(row);
  }
  return list;
});

const targetColumnIndex = computed(() => Math.floor(columnCount.value / 2));

// 统计表格内容区真实渲染的单元格数量（不含横向虚拟滚动的占位单元格）
const updateRenderedCellCount = () => {
  renderedCellCount.value =
    wrapperRef.value?.querySelectorAll('.t-table__content tbody td:not([data-virtual-x-placeholder])').length ?? 0;
};

let timer: ReturnType<typeof setTimeout>;
const delayUpdateRenderedCellCount = () => {
  clearTimeout(timer);
  timer = setTimeout(updateRenderedCellCount, 200);
};

const onScroll: TableProps['onScroll'] = () => {
  delayUpdateRenderedCellCount();
};

const scrollToColumn = () => {
  tableRef.value.scrollColumnIntoView(`field${targetColumnIndex.value}`);
};

watch([horizontal, columnCount], delayUpdateRenderedCellCount, { flush: 'post' });

onMounted(delayUpdateRenderedCellCount);
</script>
