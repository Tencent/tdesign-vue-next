:: BASE_DOC ::

## API

### Navbar Props

名称 | 类型 | 默认值 | 描述 | 必传
-- | -- | -- | -- | --
animation | Boolean | true | 是否添加动画效果 | N
capsule | Slot / Function | - | 左侧胶囊区域。TS 类型：`TNode`。[通用类型定义](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
fixed | Boolean | true | 是否固定在顶部 | N
left | Slot / Function | - | 左侧区域。TS 类型：`TNode`。[通用类型定义](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
leftArrow | Boolean | false | 是否展示左侧箭头 | N
placeholder | Boolean | false | `1.12.0`。固定在顶部时是否开启占位 | N
right | Slot / Function | - | 右侧区域。TS 类型：`TNode`。[通用类型定义](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
safeAreaInsetTop | Boolean | true | 是否开启顶部安全区适配 | N
title | String / Slot / Function | - | 页面标题。TS 类型：`string \| TNode`。[通用类型定义](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
titleMaxLength | Number | - | 标题文字最大长度，超出的范围使用 `...` 表示 | N
visible | Boolean | true | 是否显示 | N
zIndex | Number | 1 | `1.12.0`。导航条层级 | N
onLeftClick | Function |  | TS 类型：`() => void`<br/>点击左侧按钮时触发 | N
onRightClick | Function |  | TS 类型：`() => void`<br/>点击右侧图标时触发 | N

### Navbar Events

名称 | 参数 | 描述
-- | -- | --
left-click | \- | 点击左侧按钮时触发
right-click | \- | 点击右侧图标时触发

### CSS Variables

组件提供了下列 CSS 变量，可用于自定义样式。
名称 | 默认值 | 描述
-- | -- | --
--td-navbar-right | 95px | -
--td-navbar-bg-color | @bg-color-container | -
--td-navbar-capsule-border-color | @component-stroke | -
--td-navbar-capsule-border-radius | 16px | -
--td-navbar-capsule-height | 32px | -
--td-navbar-capsule-width | 88px | -
--td-navbar-color | @text-color-primary | -
--td-navbar-height | 48px | -
--td-navbar-left-arrow-size | 24px | -
--td-navbar-padding-top | 0 | -
--td-navbar-title-font | @font-title-large | -
