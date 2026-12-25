---
title: 更新日志
docClass: timeline
toc: false
spline: explain
---

## 🌈 0.7.1 `2026-12-25`

> `@tdesign/web-components-chat` 的锁定版本从 1.3.3 升至 1.3.5，涵盖 [1.3.4](https://github.com/TDesignOteam/tdesign-web-components/pull/443) 和 [1.3.5](https://github.com/TDesignOteam/tdesign-web-components/pull/448) 的变更。

### 🚀 Features

- `ChatMessage`: 支持 Markdown 中的 SVG 渲染及流式渐进绘制 @RSS1102 ([WebC #445](https://github.com/TDesignOteam/tdesign-web-components/pull/445))
- `Chatbot`: 支持 Markdown 中的 SVG 渲染及流式渐进绘制 @RSS1102 ([WebC #445](https://github.com/TDesignOteam/tdesign-web-components/pull/445))
- `ChatEngine`: 支持 AG-UI Interrupts，可在会话中处理需要用户介入的中断事件 @LzhengH ([WebC #443](https://github.com/TDesignOteam/tdesign-web-components/pull/443))

### 🐞 Bug Fixes

- `ChatMessage`: 完善 Markdown 消息中 SVG 元素各种场景的渲染效果，修复 GPT 6.3 Astra 模型返回该类型内容时出现空白及子标签源码外露的问题 @RSS1102 ([#7179](https://github.com/Tencent/tdesign-vue-next/pull/7179))
- `Chatbot`: 完善 Markdown 消息中 SVG 元素各种场景的渲染效果，修复 GPT 6.3 Astra 模型返回该类型内容时出现空白及子标签源码外露的问题 @RSS1102 ([#7179](https://github.com/Tencent/tdesign-vue-next/pull/7179))
- `ChatEngine`: 修复同一会话中一次请求失败后，后续正常回复仍被标记为 `error` 的问题 @RSS1102 ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: 修复在 `init()` 前调用 `destroy()` 或 `abortChat()` 时抛出异常的问题 @lnuxe ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: 修复旧批量请求结束或超时时可能误中止后续请求的问题 @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: 修复多次发起批量请求时错误监听器重复注册、无法释放的问题 @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: 修复 `getMessageContentForCopy` 复制含不可复制片段的消息时出现多余空行的问题 @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: 修复 SSE 握手失败后连接状态仍为 `CONNECTED` 的问题，失败时更新为 `ERROR` @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))

## 🌈 0.7.0 `2026-09-09`

> 从 `tdesign-web-components@1.3.1-alpha.13` 迁移到 `@tdesign/web-components-chat`，锁定版本为 1.3.3，涵盖 [1.3.2](https://github.com/TDesignOteam/tdesign-web-components/pull/438) 和 [1.3.3](https://github.com/TDesignOteam/tdesign-web-components/pull/439) 的变更。

### 🚨 Breaking Changes

- 底层 Web Components 依赖迁移至 `@tdesign/web-components-chat`，调整 tdesign-vue-next 为 peerDependency，解决覆盖样式等问题  @RSS1102 @LzhengH ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))

### 🚀 Features

- `ChatEngine`: 新增生成式 UI 能力，内置支持 A2UI 协议，支持 Catalog、Registry、自定义组件、Action 执行及数据双向绑定，支持通过 AG-UI Activity 渲染和流式更新 json-render Schema @RSS1102 @LzhengH @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `ChatMessage`: 开启 `allowContentSegmentCustom` 后，可通过命名插槽自定义文本、Markdown、图片等消息片段的渲染 @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `ChatEngine`: 支持按 `messageId` 并行更新同一条 AG-UI 消息中的多个 Markdown、推理和 Activity 内容块 @LzhengH ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))

### 🐞 Bug Fixes

- 修复主题配置被默认配置覆盖的问题 @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `Chat`: 修复聊天组件更新回调后仍调用旧回调的问题 @engvuchen ([#6931](https://github.com/Tencent/tdesign-vue-next/pull/6931))
- `ChatMarkdown`: 修复引用场景下的缩进样式不符合预期的问题 @RSS1102 ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `ChatSender`: 优化组件兼容性问题 @uyarn ([#6839](https://github.com/Tencent/tdesign-vue-next/pull/6839))
- `Chatbot`: 修复发送附件时外部上传对象被冻结、上传状态无法继续更新的问题 @RSS1102 ([WebC #413](https://github.com/TDesignOteam/tdesign-web-components/pull/413)、[WebC #418](https://github.com/TDesignOteam/tdesign-web-components/pull/418))
- `Chatbot`: 修复使用中文输入法时，在拼音组合阶段按 Enter 误发消息的问题 @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: 修复消息完成后操作栏等动态内容需要等到下一次更新才显示的问题 @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: 修复通过 `senderProps` 配置的发送和停止回调不触发的问题 @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: 修复按需引入时生产构建可能移除底层组件注册代码的问题 @RSS1102 ([WebC #427](https://github.com/TDesignOteam/tdesign-web-components/pull/427))
- `Chatbot`: 修复分包后输入框无法聚焦、思考和搜索区域出现多余边框的问题 @RSS1102 ([WebC #428](https://github.com/TDesignOteam/tdesign-web-components/pull/428))
- `Chat`: 修复部分样式变量在 Shadow DOM 内不生效的问题 @RSS1102 ([WebC #421](https://github.com/TDesignOteam/tdesign-web-components/pull/421))
- `Chat`: 修正上游消息内容和操作项的类型声明，使其与运行时行为一致 @RSS1102 ([WebC #409](https://github.com/TDesignOteam/tdesign-web-components/pull/409))
- `ChatEngine`: 修复并行流式输出时，首个 Activity 的增量或结束事件可能更新其他内容块的问题 @liweijie0812 ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))
- `ChatEngine`: 修复在 Chrome 86 中读取和深拷贝消息状态失败的问题 @RSS1102 ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))
- `ChatEngine`: 修复 AG-UI 的 `TEXT_MESSAGE_CHUNK` 和 `TEXT_MESSAGE_END` 事件省略 `messageId` 时无法正确处理的问题 @LzhengH ([WebC #439](https://github.com/TDesignOteam/tdesign-web-components/pull/439))
- `ChatEngine`: 修复 A2UI 协议适配中的兼容性问题 @LzhengH ([WebC #439](https://github.com/TDesignOteam/tdesign-web-components/pull/439))

### 📝 Documentation

- 新增生成式 UI 使用指南及 json-render、A2UI、外部面板等示例 @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))

## 🌈 0.6.0 `2026-07-16`

###  🚀 Features

- `ChatEngine`: 支持新版 AGUI 协议，同时兼容旧版 AGUI 协议 @lLzhengH

### 🐞 Bug Fixes

- `ChatMarkdown`: 
    - 修复 markdown 组件默认挂载全局实例冲突的缺陷 @RSS1102 @uyarn ([#6791](https://github.com/Tencent/tdesign-vue-next/pull/6791))
- `ChatContent`: 修复组件 XSS 漏洞的问题 @uyarn ([#6698](https://github.com/Tencent/tdesign-vue-next/pull/6698))
- `ChatSender`: 修复在 Safari 中混合输入时回车会直接触发发送的问题 @goldjunkrat ([#6808](https://github.com/Tencent/tdesign-vue-next/pull/6808))

## 🌈 0.5.2 `2026-03-27`

### 🚀 Features

- `ChatSender`: 新增 `sendBtnDisabled`, 用于控制发送按钮是否禁用 @zydemail ([#6494](https://github.com/Tencent/tdesign-vue-next/pull/6494))

### 🐞 Bug Fixes

- 修复全局引入方式，组件类型丢失的问题 @liweijie0812 ([#6470](https://github.com/Tencent/tdesign-vue-next/pull/6470))
- `ChatSender`: 
  - suffix 支持  `[{ name: 'uploadImage', uploadProps: {...} }]` 配置 @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))
  - suffix 配置 `attachment` 即将废弃，建议使用 `uploadAttachment` @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))
- `Chatbot`: `senderProps` 中配置 `input-prefix` 不生效问题 @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))

## 🌈 0.5.1 `2026-03-09`

### 🐞 Bug Fixes

- `Attachments`: 修复图片附件展示效果的问题 @uyarn ([#6472](https://github.com/Tencent/tdesign-vue-next/pull/6472))
- `ChatMarkdown`: 修复 Markdown 中存在跳转链接没有正常打开的问题 @uyarn ([#6472](https://github.com/Tencent/tdesign-vue-next/pull/6472))

## 🌈 0.5.0 `2026-03-05`

### 🚨 Breaking Changes

- `ChatAction`: 更名为 ChatActionbar 对话操作 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatList`: 更名为 ChatList 对话列表 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150)

### 🚀 Features
- `Attachments`: 新增 `Attachments` 文件附件组件，用于展示文件附件 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatEngine`: 新增 `ChatEngine` 底层对话引擎，提供灵活的 Hook API 用于深度定制 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatMarkdown`: 新增 `ChatMarkdown`内容渲染组件，内置支持完善的 Markdown 流式渲染能力，包括 mermaid 等多种格式的渲染 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatMessage`: 新增 `ChatMessage` 对话消息体组件、用于在聊天对话中显示单个消息项 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatThinking`: 思考过程组件，与原 ChatReasoning 功能一致 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `Chatbot`: 新增 `Chatbot` 智能对话组件，用于需要快速集成智能客服、问答系统等的 AI 应用 @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))

### 📝 Documentation

- 新组件均基于 Web Components 实现，样式覆盖方式请参考 [自定义样式](https://tdesign.tencent.com/chat/custom-style)
- 如果有多语言配置需求的场景，建议暂时继续使用 0.4.x 版本, 点击 [0.4.x](https://0_4_6-tdesign-vue-next-chat.surge.sh/chat/getting-started) 查看使用文档

## 🌈 0.5.0-alpha.11 `2026-03-03`

### 🚨 Breaking Change

- `ChatMarkdown`: 优化 Markdown 渲染相关依赖以减少默认体积，包括 Mermaid 在内调整为按需引入，如果存在 Mermaid 渲染需求具体使用方式请参考示例文档

### 🚀 Features

- `Chatbot`: 修复消息内容过长的样式问题
- `ChatEngine`: 新增支持 agui activity
- `ChatEngine`: 新增支持 eventbus
- `ChatThinking`: `content` 新增插槽支持，用于自定义渲染的场景

### 🐞 Bug Fixes

- `Chatbot`: 修复 unplugin 引入方式的组件异常问题
- `ChatEngine`: 修复 ToolCallRenderer 类型文件丢失导致的报错
- `ChatActionbar`: 兼容部分场景复制文本内容报错的问题
- `ChatThinking`: 修复控制台报错的问题

## 🌈 0.5.0-alpha.10 `2025-12-18`

### 🚀 Features

- 新增 `ChatEngine` 模块，暴露更多 Hooks 使用，展示相关 Chat Engine Hooks 的使用，具体请查看`ChatEngine` 使用示例

## 🌈 0.5.0-alpha.9 `2025-12-16`

### 🐞 Bug Fixes

- 修复全局注册没有注册旧版组件`t-chat`和`t-chat-action` 的问题
- `ChatSender`：
  - 修复 Mac 系统中文输入法下输入英文，回车触发 `enter` 的错误
  - 修复 input-prefix 插槽响应式的问题

## 🌈 0.5.0-alpha.8 `2025-12-14`

### 🐞 Bug Fixes

- 修复部分组件构建后丢失的问题
- 修复`SSEChunkData` 等类型丢失的问题

## 🌈 0.5.0-alpha.7 `2025-11-18`

- `Attachments`: 修复按需引用导出组件命名错误的问题
- `ChatSender`: 修复中文输入法回车触发 `enter` 的错误

## 🌈 0.5.0-alpha.6 `2025-11-12`

### 🚨 Breaking Change

- 组件新增：
  - `Chatbot` 智能对话组件，用于需要快速集成智能客服、问答系统等的 AI 应用
  - `ChatMessage` 对话消息体组件、用于在聊天对话中显示单个消息项
  - `ChatMarkdown` 内容渲染组件，内置支持完善的 Markdown 流式渲染能力，包括 mermaid 等多种格式的渲染
  - `Attachments` 文件附件组件，用于展示文件附件
  - `ChatThinking` 思考过程组件，与原 `ChatReasoning` 功能一致
  - 新组件均基于 Web Components 实现，样式覆盖方式请参考 [自定义样式](/cha/custom-style)
- 原组件更名：`Chat` 更名为 `ChatList` 对话列表，`ChatAction` 更名为 `ChatActionbar` 对话操作
- 旧组件移除：`ChatInput`、`ChatReasoning`、`ChatItem` 组件后续版本将移除，如果升级版本请尽量使用对应新组件 ⚠️
- 点击 [0.4.x](https://0_4_6-tdesign-vue-next-chat.surge.sh/chat/getting-started) 查看老版本 Chat 组件的使用文档

## 🌈 0.4.6 `2025-09-12`

### 🐞 Bug Fixes

- `ChatInput`: 修复 `suffixIcon` 传值不是插槽，响应式无效 @liweijie0812 ([#5905](https://github.com/Tencent/tdesign-vue-next/pull/5905))

## 🌈 0.4.5 `2025-07-31`

### 🐞 Bug Fixes

- `Chat`: 修复`0.4.3` 版本后多语言功能没有正确响应切换的问题 @uyarn ([#5828](https://github.com/Tencent/tdesign-vue-next/pull/5828))

## 🌈 0.4.4 `2025-07-31`

### 🐞 Bug Fixes

- `ChatContent`: 错误使用变量导致文案显示异常 @BelinChung ([#5817](https://github.com/Tencent/tdesign-vue-next/pull/5817))

## 🌈 0.4.3 `2025-07-18`

### 🐞 Bug Fixes

- `ChatInput`: 修复使用含 shift 的快捷键导致输入框失焦后，shift 标识未取消的问题 @Lyan-u ([#5710](https://github.com/Tencent/tdesign-vue-next/pull/5710))
- `Locale`: 修复多语言切换响应式失效 @liweijie0812 ([#5704](https://github.com/Tencent/tdesign-vue-next/pull/5704))

## 🌈 0.4.2 `2025-07-03`

### 🚀 Features

- 支持在`Volar`中提供类型提示 @liweijie0812 ([#5612](https://github.com/Tencent/tdesign-vue-next/pull/5612))

### 🐞 Bug Fixes

- `Chat`: 修复用户消息字体样式 @Nero978 ([#5617](https://github.com/Tencent/tdesign-vue-next/pull/5617))
- `ChatSender`:
  - 修复 windows 中文输入法（微软拼音）下使用 `shift +组合键` 先松开 shift 键再松开组合键之后，未同步取消 shift 功能的问题 @verynong ([#5608](https://github.com/Tencent/tdesign-vue-next/pull/5608))

## 🌈 0.4.1 `2025-06-12`

### 🚀 Features

- `ChatSender`: 新增 `loading` API，用于控制按钮状态, `stopDisabled` 将在未来版本废弃，请尽快使用 `loading` 替换 ⚠️ @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))

### 🐞 Bug Fixes

- `ChatSender`:
  - 修复 `stopDisabled` 直接修改值不立即生效的问题 @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))
  - 修复 `header`、`innerHeader` 等插槽的传参问题 @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))

## 🌈 0.4.0 `2025-06-06`

### 🚨 Breaking Change

- 优化产物内容，移除冗余的 bundle 或非冗余 bundle 中的冗余产物，若使用此前文档并未声明的 bundle 内容请注意此变更 ⚠️ @zhangpaopao0609 @uyarn ([#5568](https://github.com/Tencent/tdesign-vue-next/pull/5568))

### 🐞 Bug Fixes

- `ChatSender`: @zydemail @dingJieWork ([#5471](https://github.com/Tencent/tdesign-vue-next/pull/5471))
  - 修复输入框有内容点击上传触发 send 回调事件的问题
  - 修复点击上传附件按钮时，按钮在 loading 状态结束前不正常展示的异常问题

### 🚧 Others

- `ChatSender`: 优化部分示例的展示效果

## 🌈 0.3.0 `2025-05-06`

### 🚀 Features

- `ChatSender`:
  - 新增 `fileSelect` 回调，用于监听图片或者文件上传
  - 新增 `inner-header`，`header` 插槽功能，用于定义输入框顶部及顶部外层内容
  - `suffix` 默认新增支持上传图片和上传附件功能按钮，支持透传 `renderPresets`, 自定义控制内置的上传图片和上传附件按钮组合顺序，回调函数，具体请参考示例代码
- `ChatReasoning`: 增加`collapsed`, 用于定义展开收起状态，支持双向绑定

### 🐞 Bug Fixes

- `ConfigProvider`: 修复与 `tdesign-vue-next` 配合使用时，全局配置的告警和异常问题，具体使用参考文档
- `ChatReasoning`: 修复组件独立使用的问题

## 🌈 0.2.4 `2025-03-26`

### 🚀 Features

- `ChatSender`: 增加 `value`、`defaultValue` 、`onChange` 等一系列 API，用于处理输入相关的逻辑，与`ChatInput`保持一致
- `Chat`: 增加`name`、`avatar`、`datetime`、`content` 等插槽，方便自定义每个对话单元的内容，具体使用参考实例

### 🐞 Bug Fixes

- `ChatSender`: 修复部分`textareaProps` 功能失效的问题

## 🌈 0.2.3 `2025-03-15`

### 🐞 Bug Fixes

- `ChatItem`: 修复对话中用户侧的换行样式问题

## 🌈 0.2.2 `2025-03-12`

### 🚀 Features

- 新增`ChatInstanceFunctions`类型，用于 `TypeScript` 中定义实例方法

### 🐞 Bug Fixes

- 优化 `ChatContent` 和 `ChatReasoning`的默认渲染样式

## 🌈 0.2.1 `2025-03-10`

### 🐞 Bug Fixes

- `ChatSender`: 修复 `suffix` 响应式丢失的问题
- `ChatContent`: 修复默认复制按钮异常的问题
- `ChatContent`: 优化 `ChatContent` 的默认渲染样式

## 🌈 0.2.0 `2025-03-08`

### 🚀 Features

- 新增 `ChatReasoning`: 用于进行思考过程展示等功能，具体使用请参考文档
- 新增 `ChatSender`: 增强版本的`ChatInput`，用于需要配合模型切换、多模态输入等场景，具体使用请参考文档
- 新增 `ChatLoading`: 全新的加载组件，适用于 ChatBot 中的等待反馈场景，具体使用请参考文档
- 新增国际化配置支持

### 🐞 Bug Fixes

- 修复单个组件使用部分样式缺失的问题

## 🌈 0.1.4 `2024-11-26`

### 🚀 Features

- `t-chat-content` 增加富文本相关样式

## 🌈 0.1.3 `2024-10-10`

### 🚀 Features

- `t-chat-input` 组件添加 `autofocus` 及 `autosize` 属性

## 🌈 0.1.2 `2024-09-19`

### 🚀 Features

- `t-chat` 新增`scroll`事件回调
- `t-chat-input` 组件添加 `v-model`支持, 添加 `change` 事件
- `t-chat-input` 新增 `disabled` 属性



