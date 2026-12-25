---
title: Changelog
docClass: timeline
toc: false
spline: explain
---

## 🌈 0.7.1 `2026-12-25`

> The lockfile updates `@tdesign/web-components-chat` from 1.3.3 to 1.3.5, covering changes in [1.3.4](https://github.com/TDesignOteam/tdesign-web-components/pull/443) and [1.3.5](https://github.com/TDesignOteam/tdesign-web-components/pull/448).

### 🚀 Features

- `ChatMessage`: Added SVG rendering in Markdown messages, including progressive drawing as responses stream in @RSS1102 ([WebC #445](https://github.com/TDesignOteam/tdesign-web-components/pull/445))
- `Chatbot`: Added SVG rendering in Markdown messages, including progressive drawing as responses stream in @RSS1102 ([WebC #445](https://github.com/TDesignOteam/tdesign-web-components/pull/445))
- `ChatEngine`: Added support for AG-UI Interrupts so conversations can pause for user input @LzhengH ([WebC #443](https://github.com/TDesignOteam/tdesign-web-components/pull/443))

### 🐞 Bug Fixes

- `ChatMessage`: Fixed SVGs in Markdown responses from GPT 6.3 Astra appearing blank or displaying the source of child elements @RSS1102 ([#7179](https://github.com/Tencent/tdesign-vue-next/pull/7179))
- `Chatbot`: Fixed SVGs in Markdown responses from GPT 6.3 Astra appearing blank or displaying the source of child elements @RSS1102 ([#7179](https://github.com/Tencent/tdesign-vue-next/pull/7179))
- `ChatEngine`: Fixed successful replies being marked as `error` after an earlier request failed in the same conversation @RSS1102 ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: Fixed exceptions when calling `destroy()` or `abortChat()` before `init()` @lnuxe ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: Fixed an issue where a batch request could cancel a later request when it finished or timed out @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: Fixed a leak caused by registering duplicate error listeners on successive batch requests @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: Fixed extra blank lines in the output of `getMessageContentForCopy` when messages contain segments that cannot be copied @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))
- `ChatEngine`: Fixed the connection state after a failed SSE handshake. It now changes to `ERROR` instead of remaining `CONNECTED` @LzhengH ([WebC #446](https://github.com/TDesignOteam/tdesign-web-components/pull/446))

## 🌈 0.7.0 `2026-09-09`

> Migrated from `tdesign-web-components@1.3.1-alpha.13` to `@tdesign/web-components-chat` 1.3.3. This includes changes from [1.3.2](https://github.com/TDesignOteam/tdesign-web-components/pull/438) and [1.3.3](https://github.com/TDesignOteam/tdesign-web-components/pull/439).

### 🚨 Breaking Changes

- The underlying Web Components dependencies were migrated to `@tdesign/web-components-chat`; tdesign-vue-next was set as a peerDependency to resolve issues such as style overrides @RSS1102 @LzhengH ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))

### 🚀 Features

- `ChatEngine`: Added generative UI capabilities, including native A2UI protocol support, Catalog, Registry, custom components, Action execution, and two-way data binding. Supports rendering and streaming updates of JSON-render schemas through AG-UI Activity. @RSS1102 @LzhengH @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `ChatMessage`: Added support for named slots to customize how text, Markdown, images, and other message segments render when `allowContentSegmentCustom` is enabled @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `ChatEngine`: Added support for updating multiple Markdown, reasoning, and Activity blocks in parallel within one AG-UI message using `messageId` @LzhengH ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))

### 🐞 Bug Fixes

- Fixed the issue where theme configurations were overridden by default settings @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `Chat`: Resolved the problem where the old callback continued to be invoked after the chat component was updated @engvuchen ([#6931](https://github.com/Tencent/tdesign-vue-next/pull/6931))
- `ChatMarkdown`: Fixed the issue with indentation styles in reference scenarios not matching expectations @RSS1102 ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))
- `ChatSender`: Improved component compatibility @uyarn ([#6839](https://github.com/Tencent/tdesign-vue-next/pull/6839))
- `Chatbot`: Fixed an issue where sending attachments froze external upload objects and prevented upload status updates @RSS1102 ([WebC #413](https://github.com/TDesignOteam/tdesign-web-components/pull/413)、[WebC #418](https://github.com/TDesignOteam/tdesign-web-components/pull/418))
- `Chatbot`: Fixed premature message submission when pressing Enter while composing Chinese text with an input method editor @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: Fixed the action bar and other dynamic content appearing only after the next update once a message was complete @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: Fixed send and stop callbacks configured through `senderProps` failing to fire @LzhengH ([WebC #422](https://github.com/TDesignOteam/tdesign-web-components/pull/422))
- `Chatbot`: Fixed production builds removing component registrations when importing components on demand @RSS1102 ([WebC #427](https://github.com/TDesignOteam/tdesign-web-components/pull/427))
- `Chatbot`: Fixed input focus failures and unexpected borders around the thinking and search sections after the package split @RSS1102 ([WebC #428](https://github.com/TDesignOteam/tdesign-web-components/pull/428))
- `Chat`: Fixed style variables not taking effect inside the shadow DOM @RSS1102 ([WebC #421](https://github.com/TDesignOteam/tdesign-web-components/pull/421))
- `Chat`: Aligned the type declarations for message content and actions with their runtime behavior @RSS1102 ([WebC #409](https://github.com/TDesignOteam/tdesign-web-components/pull/409))
- `ChatEngine`: Fixed parallel streams applying the first Activity block’s incremental updates or end event to the wrong block @liweijie0812 ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))
- `ChatEngine`: Fixed failures when reading or deep-cloning message state in Chrome 86 @RSS1102 ([WebC #433](https://github.com/TDesignOteam/tdesign-web-components/pull/433))
- `ChatEngine`: Fixed handling of AG-UI `TEXT_MESSAGE_CHUNK` and `TEXT_MESSAGE_END` events that omit `messageId` @LzhengH ([WebC #439](https://github.com/TDesignOteam/tdesign-web-components/pull/439))
- `ChatEngine`: Fixed compatibility issues in the A2UI adapter @LzhengH ([WebC #439](https://github.com/TDesignOteam/tdesign-web-components/pull/439))

### 📝 Documentation

- Added usage guides for generative UI, along with examples for json-render, A2UI, and external panels @uyarn ([#6957](https://github.com/Tencent/tdesign-vue-next/pull/6957))

## 🌈 0.6.0 `2026-07-16`

###  🚀 Features

- `ChatEngine`: Supports the latest AGUI protocol @lLzhengH

### 🐞 Bug Fixes

- `ChatMarkdown`: 
  - Fixed the issue of conflicts arising from the default global instance usage of markdown components @RSS1102 @uyarn ([#6791](https://github.com/Tencent/tdesign-vue-next/pull/6791))
- `ChatContent`: Fixed the XSS vulnerability in this component @uyarn ([#6698](https://github.com/Tencent/tdesign-vue-next/pull/6698))
- `ChatSender`: Fixed the problem where pressing Enter while using mixed input modes in the Safari browser would trigger sending immediately @goldjunkrat ([#6808](https://github.com/Tencent/tdesign-vue-next/pull/6808))

## 🌈 0.5.2 `2026-03-27`

### 🚀 Features

- `ChatSender`: Added `sendBtnDisabled` to control whether the send button is disabled @zydemail ([#6494](https://github.com/Tencent/tdesign-vue-next/pull/6494))

### 🐞 Bug Fixes

- Fixed an issue where component types were lost when using global imports @liweijie0812 ([#6470](https://github.com/Tencent/tdesign-vue-next/pull/6470))
- `ChatSender`:
  - The `suffix` parameter now supports configuration in the format `[{ name: 'uploadImage', uploadProps: {...} }]` @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))
  - Using `suffix` with `attachment` will be deprecated soon; it’s recommended to use `uploadAttachment` instead @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))
- `Chatbot`: The `input-prefix` setting in `senderProps` no longer takes effect @RSS1102 ([#6519](https://github.com/Tencent/tdesign-vue-next/pull/6519))

## 🌈 0.5.1 `2026-03-09`

### 🐞 Bug Fixes

- `Attachments`: Fixed an issue with the display of image attachments @uyarn ([#6472](https://github.com/Tencent/tdesign-vue-next/pull/6472))
- `ChatMarkdown`: Fixed an issue where linked URLs in Markdown did not open properly @uyarn ([#6472](https://github.com/Tencent/tdesign-vue-next/pull/6472))

## 🌈 0.5.0 `2026-03-05`

### 🚨 Breaking Changes

- `ChatAction`: Renamed to `ChatActionbar` for dialogue operations. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `Chat`: Renamed to `ChatList` @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))

### 🚀 New Features

- `Attachments`: Added a new `Attachments` component for displaying file attachments. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatEngine`: Added a headless enigne core `ChatEngine`. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatMarkdown`: Introduced a `ChatMarkdown` component for rendering Markdown content, supporting advanced streaming rendering capabilities including various formats like Mermaid. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatMessage`: Added a `ChatMessage` component for displaying individual messages in chat conversations. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `ChatThinking`: A component for representing thought processes, similar to the original `ChatReasoning` function. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))
- `Chatbot`: Added a `Chatbot` component for intelligent dialogue systems, useful for quickly integrating AI applications such as customer service and Q&A systems. @zydemail ([#6150](https://github.com/Tencent/tdesign-vue-next/pull/6150))

### 📝 Documentation

- All new components are implemented using Web Components. For style customization, refer to [Custom Styles](https://tdesign.tencent.com/chat/custom-style).
- If there is a need for multi-language configuration, it is recommended to continue using [version 0.4.x](https://0_4_6-tdesign-vue-next-chat.surge.sh/chat/getting-started)

## 🌈 0.4.6 `2025-09-12` 

### 🐞 Bug Fixes
- `ChatInput`: Fix the issue where reactive is invalid when `suffixIcon` value is not a slot @liweijie0812 ([#5905](https://github.com/Tencent/tdesign-vue-next/pull/5905))


## 🌈 0.4.5 `2025-07-31` 

### 🐞 Bug Fixes
- `Chat`: Fix the issue where multi-language functionality does not respond correctly to switching after version `0.4.3` @uyarn ([#5828](https://github.com/Tencent/tdesign-vue-next/pull/5828))

## 🌈 0.4.4 `2025-07-31` 

### 🐞 Bug Fixes
- `ChatContent`: Fix abnormal text display caused by incorrect variable usage @BelinChung ([#5817](https://github.com/Tencent/tdesign-vue-next/pull/5817))


## 🌈 0.4.3 `2025-07-18` 

### 🐞 Bug Fixes
- `ChatInput`: Fix the issue where the shift identifier is not canceled after the input box loses focus when using shortcuts containing shift @Lyan-u ([#5710](https://github.com/Tencent/tdesign-vue-next/pull/5710))
- `Locale`: Fix the reactive failure of multi-language switching @liweijie0812 ([#5704](https://github.com/Tencent/tdesign-vue-next/pull/5704))

## 🌈 0.4.2 `2025-07-03` 

### 🚀 Features
- Support type hints in `Volar` @liweijie0812 ([#5612](https://github.com/Tencent/tdesign-vue-next/pull/5612))

### 🐞 Bug Fixes
- `Chat`: Fix user message font style @Nero978  ([#5617](https://github.com/Tencent/tdesign-vue-next/pull/5617))
- `ChatSender`: 
  - Fix the issue where the shift function is not synchronized when using `shift + combination key` in Windows Chinese input method (Microsoft Pinyin) after releasing the shift key first and then releasing the combination key @verynong ([#5608](https://github.com/Tencent/tdesign-vue-next/pull/5608))

## 🌈 0.4.1 `2025-06-12` 

### 🚀 Features
- `ChatSender`: Add `loading` API for controlling button state, `stopDisabled` will be deprecated in future versions, please use `loading` instead as soon as possible ⚠️ @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))

### 🐞 Bug Fixes
- `ChatSender`: 
  - Fix the issue where directly modifying the `stopDisabled` value does not take effect immediately @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))
  - Fix the parameter passing issue of `header`, `innerHeader` and other slots @zydemail ([#5595](https://github.com/Tencent/tdesign-vue-next/pull/5595))


## 🌈 0.4.0 `2025-06-06` 
### 🚨 Breaking Change
- Optimize build output, remove redundant bundles or redundant content in non-redundant bundles. Please note this change if you are using bundle content that was not declared in the previous documentation ⚠️ @zhangpaopao0609 @uyarn ([#5568](https://github.com/Tencent/tdesign-vue-next/pull/5568))

### 🐞 Bug Fixes

- `ChatSender`: @zydemail  @dingJieWork ([#5471](https://github.com/Tencent/tdesign-vue-next/pull/5471))
   - Fix the issue where the send callback event is triggered when the input box has content and the upload is clicked
   - Fix the abnormal issue where the button is not displayed normally before the loading state ends when clicking the upload attachment button

###  🚧 Others

- `ChatSender`: Optimize the display effect of some examples


## 🌈 0.3.0 `2025-05-06`

### 🚀 Features

- `ChatSender`:
  - Add `fileSelect` callback for listening to image or file upload
  - Add `inner-header` and `header` slot functions for defining the top and outer top content of the input box
  - `suffix` default added support for upload image and upload attachment function buttons, support passing `renderPresets`, custom control of built-in upload image and upload attachment button combination order, callback function, please refer to the example code for details
- `ChatReasoning`: Add `collapsed` for defining the expand/collapse state, supports two-way binding

### 🐞 Bug Fixes

- `ConfigProvider`: Fix the warning and exception issues of global configuration when used with `tdesign-vue-next`, please refer to the documentation for specific usage
- `ChatReasoning`: Fix the issue of independent component usage

## 🌈 0.2.4 `2025-03-26`

### 🚀 Features

- `ChatSender`: Add a series of APIs such as `value`, `defaultValue`, `onChange` for handling input-related logic, consistent with `ChatInput`
- `Chat`: Add slots such as `name`, `avatar`, `datetime`, `content` to facilitate customization of the content of each conversation unit, please refer to the example for specific usage

### 🐞 Bug Fixes

- `ChatSender`: Fix the issue where some `textareaProps` functions are invalid

## 🌈 0.2.3 `2025-03-15`

### 🐞 Bug Fixes

- `ChatItem`: Fix the line break style issue on the user side of the conversation

## 🌈 0.2.2 `2025-03-12`

### 🚀 Features

- Add `ChatInstanceFunctions` type for defining instance methods in `TypeScript`

### 🐞 Bug Fixes

- Optimize the default rendering style of `ChatContent` and `ChatReasoning`

## 🌈 0.2.1 `2025-03-10`

### 🐞 Bug Fixes

- `ChatSender`: Fix the issue of reactive loss in `suffix`
- `ChatContent`: Fix the abnormal issue of default copy button
- `ChatContent`: Optimize the default rendering style of `ChatContent`

## 🌈 0.2.0 `2025-03-08`

### 🚀 Features

- Add `ChatReasoning`: Used for thinking process display and other functions, please refer to the documentation for specific usage
- Add `ChatSender`: Enhanced version of `ChatInput`, used for scenarios that require model switching, multi-modal input, etc., please refer to the documentation for specific usage
- Add `ChatLoading`: A brand new loading component, suitable for waiting feedback scenarios in ChatBot, please refer to the documentation for specific usage
- Add internationalization configuration support

### 🐞 Bug Fixes

- Fix the issue of missing partial styles when using individual components

## 🌈 0.1.4 `2024-11-26`

### 🚀 Features

- `t-chat-content` Add rich text related styles

## 🌈 0.1.3 `2024-10-10`

### 🚀 Features

- `t-chat-input` component adds `autofocus` and `autosize` properties

## 🌈 0.1.2 `2024-09-19`

### 🚀 Features

- `t-chat` Add `scroll` event callback
- `t-chat-input` component adds `v-model` support, adds `change` event
- `t-chat-input` Add `disabled` property
