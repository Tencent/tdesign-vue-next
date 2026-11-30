:: BASE_DOC ::

## API

### Collapse Props

name | type | default | description | required
-- | -- | -- | -- | --
defaultExpandAll | Boolean | false | \- | N
disabled | Boolean | - | \- | N
expandIcon | Boolean / Slot / Function | true | Typescript: `boolean \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
expandMutex | Boolean | false | \- | N
theme | String | default | options: default/card | N
value | Array | [] | `v-model` and `v-model:value` is supported. Typescript: `CollapseValue` `type CollapseValue = Array<string \| number>`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/collapse/type.ts) | N
defaultValue | Array | [] | uncontrolled property. Typescript: `CollapseValue` `type CollapseValue = Array<string \| number>`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/collapse/type.ts) | N
onChange | Function |  | Typescript: `(value: CollapseValue, context: { e: MouseEvent }) => void`<br/> | N

### Collapse Events

name | params | description
-- | -- | --
change | `(value: CollapseValue, context: { e: MouseEvent })` | \-


### CollapsePanel Props

name | type | default | description | required
-- | -- | -- | -- | --
content | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
default | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
destroyOnCollapse | Boolean | false | \- | N
disabled | Boolean | undefined | \- | N
expandIcon | Boolean / Slot / Function | undefined | Typescript: `boolean \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
header | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
headerLeftIcon | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
headerRightContent | String / Slot / Function | - | Typescript: `string \| TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
placement | String | bottom | options: bottom/top | N
value | String / Number | - | \- | N

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
-- | -- | --
--td-collapse-border-color | @component-stroke | -
--td-collapse-content-font | @font-body-medium | -
--td-collapse-content-padding | 16px | -
--td-collapse-content-text-color | @text-color-primary | -
--td-collapse-extra-font | @font-body-large | -
--td-collapse-header-text-color | @text-color-primary | -
--td-collapse-header-text-disabled-color | @text-color-disabled | -
--td-collapse-icon-color | @text-color-placeholder | -
--td-collapse-panel-bg-color | @bg-color-container | -
--td-collapse-title-font | @font-body-large | -
