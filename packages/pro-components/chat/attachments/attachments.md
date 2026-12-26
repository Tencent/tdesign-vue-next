:: BASE_DOC ::

## API

### Attachments Props

名称 | 类型 | 默认值 | 说明 | 必传
-- | -- | -- | -- | --
imageViewer | Boolean | true | 图片预览开关 | N
items | `TdAttachmentItem[]` | - | 附件列表 | Y
overflow | 'wrap'/'scrollX'/'scrollY' | 'wrap' | 文件列表超出时样式 | N
removable | boolean | true | 是否显示删除按钮 | N
onRemove | Function | - | 点击移除按钮时触发，参数见下方 remove 事件 | N
onFileClick | Function | - | 点击附件时触发，参数见下方 fileClick 事件 | N

### Attachments Events

在 Vue 模板中使用 `@file-click` 和 `@remove` 监听事件，通过 `event.detail` 获取对应的附件。文件名较长时，可以在卡片外展示 `event.detail.name`，也可以像基础示例那样展开文件名列表。点击移除按钮后，需在事件处理函数中更新 `items`。

名称 | 参数 | 描述
-- | -- | --
remove | `(event: CustomEvent<TdAttachmentItem>) => void` | 点击移除按钮时触发
fileClick | `(event: CustomEvent<TdAttachmentItem>) => void` | 点击附件时触发