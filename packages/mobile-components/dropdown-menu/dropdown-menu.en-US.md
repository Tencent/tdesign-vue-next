:: BASE_DOC ::

## API

### DropdownMenu Props

name | type | default | description | required
-- | -- | -- | -- | --
closeOnClickOverlay | Boolean | true | \- | N
direction | String | down | options: down/up | N
duration | String / Number | 200 | \- | N
showOverlay | Boolean | true | \- | N
zIndex | Number | - | \- | N


### DropdownItem Props

name | type | default | description | required
-- | -- | -- | -- | --
disabled | Boolean | false | \- | N
footer | Slot / Function | - | Typescript: `TNode`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
icon | Array / Slot / Function | undefined | Typescript: `TNode \| TNode[] \| undefined`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
keepLabelActive | Boolean | false | `1.17.0` | N
keys | Object | - | Typescript: `KeysType`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/common.ts) | N
label | String | - | \- | N
multiple | Boolean | false | \- | N
options | Array | [] | Typescript: `Array<DropdownOption>` `interface DropdownOption { label: string; disabled?: boolean; value: DropdownValue; }`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/dropdown-menu/type.ts) | N
optionsColumns | String / Number | 1 | \- | N
placement | String | left | options: left/right | N
value | String / Number / Array | undefined | `v-model` and `v-model:value` is supported. Typescript: `DropdownValue ` `type DropdownValue = string \| number \| Array<DropdownValue>;`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/dropdown-menu/type.ts) | N
defaultValue | String / Number / Array | undefined | uncontrolled property. Typescript: `DropdownValue ` `type DropdownValue = string \| number \| Array<DropdownValue>;`. [see more ts definition](https://github.com/Tencent/tdesign-vue-next/blob/develop/packages/mobile-components/dropdown-menu/type.ts) | N
onChange | Function |  | Typescript: `(value: DropdownValue) => void`<br/> | N
onClose | Function |  | Typescript: `() => void`<br/> | N
onClosed | Function |  | Typescript: `() => void`<br/> | N
onConfirm | Function |  | Typescript: `(value: DropdownValue) => void`<br/> | N
onOpen | Function |  | Typescript: `() => void`<br/> | N
onOpened | Function |  | Typescript: `() => void`<br/> | N
onReset | Function |  | Typescript: `(value: DropdownValue) => void`<br/> | N

### DropdownItem Events

name | params | description
-- | -- | --
change | `(value: DropdownValue)` | \-
close | \- | \-
closed | \- | \-
confirm | `(value: DropdownValue)` | \-
open | \- | \-
opened | \- | \-
reset | `(value: DropdownValue)` | \-

### CSS Variables

The component provides the following CSS variables, which can be used to customize styles.
Name | Default Value | Description
-- | -- | --
--td-dropdown-menu-active-color | @brand-color | -
--td-dropdown-menu-background | @bg-color-container | -
--td-dropdown-menu-color | @text-color-primary | -
--td-dropdown-menu-disabled-color | @text-color-disabled | -
--td-dropdown-menu-font | @font-body-medium | -
--td-dropdown-menu-icon-size | 24px | -
--td-dropdown-body-max-height | 280px | -
--td-dropdown-menu-bg-color | @bg-color-container | -
