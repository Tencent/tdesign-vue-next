:: BASE_DOC ::

## API

### Grid Props

name | type | default | description | required
-- | -- | -- | -- | --
align | String | center | options: left/center | N
border | Boolean | false | \- | N
column | Number | 4 | \- | N
gutter | Number | - | \- | N
hover | Boolean | false | \- | N
itemWidth | Number | - | Fixed item width in pixels; must be a finite positive number. Omitted or invalid values retain the existing layout. With itemWidth alone, calculate at least one column from the available container width and gutter. An explicitly supplied positive integer column preserves both width and column count, with horizontal scrolling on overflow; column=0 uses automatic columns. Items remain left aligned without stretching. Icon and text sizes do not change with the column count in this mode | N
theme | String | default | options: default/card | N


### GridItem Props

name | type | default | description | required
-- | -- | -- | -- | --
badge | Object | null | Typescript: `BadgeProps`，[Badge API Documents](./badge?tab=api). [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/grid/type.ts) | N
description | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
icon | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
image | String / Object / Slot / Function | - | Typescript: `string \| TNode \| ImageProps`，[Image API Documents](./image?tab=api). [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts). [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/grid/type.ts) | N
layout | String | vertical | options: vertical/horizontal | N
text | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
-- | -- | --
--td-grid-bg-color | @bg-color-container | -
--td-grid-card-radius | @radius-large | -
--td-grid-item-bg-color | @bg-color-container | -
--td-grid-item-border-color | @component-stroke | -
--td-grid-item-description-color | @text-color-placeholder | -
--td-grid-item-description-font | @font-body-small | -
--td-grid-item-description-padding-top | 4px | -
--td-grid-item-horizontal-padding | 16px 0 | -
--td-grid-item-horizontal-text-description-top | 2px | -
--td-grid-item-horizontal-text-padding-left | 12px | -
--td-grid-item-hover-bg-color | @bg-color-secondarycontainer | -
--td-grid-item-image-bg-color | @bg-color-secondarycontainer | -
--td-grid-item-image-border-radius | @radius-default | -
--td-grid-item-image-middle-width | 40px | -
--td-grid-item-image-small-width | 32px | -
--td-grid-item-image-width | 48px | -
--td-grid-item-text-color | @text-color-primary | -
--td-grid-item-text-font | @font-body-medium | -
--td-grid-item-text-middle-font | @font-body-small | -
--td-grid-item-text-padding-top | 8px | -
--td-grid-item-text-small-font | @font-body-extraSmall | -
--td-grid-item-vertical-padding | 16px 0 12px | -
