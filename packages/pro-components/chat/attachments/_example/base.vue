<template>
  <div>
    <t-attachments :items="filesList" @file-click="handleFileClick" @remove="handleRemove" />
    <div style="overflow-wrap: anywhere">
      <p role="status">{{ selectedName || (filesList.length ? '点击附件查看完整文件名' : '暂无附件') }}</p>
      <details v-if="filesList.length">
        <summary>查看全部文件名（{{ filesList.length }}）</summary>
        <ul>
          <li v-for="file in filesList" :key="file.uid">{{ file.name }}</li>
        </ul>
      </details>
    </div>
  </div>
</template>

<script setup lang="js">
import { computed, ref } from 'vue';

const filesList = ref([
  {
    uid: '1',
    name: '华东区季度销售明细-门店及渠道汇总-2026年第四季度-待核对.xlsx',
    size: 111111,
  },
  {
    uid: '2',
    name: '华东区季度销售明细-门店及渠道汇总-2026年第四季度-已核对.docx',
    size: 222222,
  },
  {
    uid: '3',
    name: 'image-file.png',
    url: 'https://tdesign.gtimg.com/site/avatar.jpg',
    size: 333333,
  },
  {
    uid: '4',
    name: 'pdf-file.pdf',
    size: 444444,
  },
  {
    uid: '5',
    name: 'ppt-file.pptx',
    size: 555555,
  },
  {
    uid: '6',
    name: 'video-file.mp4',
    size: 666666,
  },
  {
    uid: '7',
    name: 'audio-file.mp3',
    size: 777777,
  },
  {
    uid: '8',
    name: 'zip-file.zip',
    size: 888888,
  },
  {
    uid: '9',
    name: 'markdown-file.md',
    size: 999999,
    description: 'Custom description',
  },
  {
    uid: '10',
    name: 'word-markdown-file.doc',
    size: 99899,
    status: 'progress',
    percent: '50',
  },
]);

const selectedUid = ref();
const selectedName = computed(() => filesList.value.find((file) => file.uid === selectedUid.value)?.name);

const handleFileClick = (event) => {
  selectedUid.value = event.detail.uid;
};

const handleRemove = (event) => {
  filesList.value = filesList.value.filter((file) => file.uid !== event.detail.uid);
};
</script>
