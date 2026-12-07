:: BASE_DOC ::

## API

### Navbar Props

name | type | default | description | required
-- | -- | -- | -- | --
animation | Boolean | true | \- | N
capsule | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
fixed | Boolean | true | \- | N
left | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
leftArrow | Boolean | false | \- | N
placeholder | Boolean | false | `1.12.0` | N
right | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
safeAreaInsetTop | Boolean | true | \- | N
title | String / Slot / Function | - | page title. Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
titleMaxLength | Number | - | \- | N
visible | Boolean | true | \- | N
zIndex | Number | 1 | `1.12.0` | N
onLeftClick | Function |  | Typescript: `() => void`<br/> | N
onRightClick | Function |  | Typescript: `() => void`<br/> | N

### Navbar Events

name | params | description
-- | -- | --
left-click | \- | \-
right-click | \- | \-

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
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
